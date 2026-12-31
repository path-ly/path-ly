"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import SiteIcon from "@/components/SiteIcon";
import { isLean, isWorthReview, outcomeOf, scoreQuiz, type Outcome } from "@/lib/quiz/score";
import type { Choice, QuizItem, QuizResponse, QuizResponses, QuizSource } from "@/lib/quiz/types";
import { QUIZ_DISCLAIMER, type Audience } from "@/lib/quiz/versions";

/*
 * Shared quiz engine. Privacy by design: answers and notes live in React state
 * only. Nothing is sent, stored, or put in the URL, and a refresh clears it.
 * Correct answers are rendered only after the explicit "finish" click.
 */

const NOTE_MAX = 300;

const CHOICES: { value: Choice; label: string }[] = [
  { value: "true", label: "נכון" },
  { value: "false", label: "לא נכון" },
  { value: "lean-true", label: "לא בטוח/ה, נוטה לנכון" },
  { value: "lean-false", label: "לא בטוח/ה, נוטה ללא נכון" },
];
const choiceLabel = (c?: Choice) => CHOICES.find((x) => x.value === c)?.label ?? "לא נענה";

const OUTCOMES: Record<Outcome, { label: string; count: string; icon: string; tone: string }> = {
  "sure-correct": { label: "תשובה נכונה", count: "תשובות בטוחות ונכונות", icon: "check-circle", tone: "good" },
  "lean-correct": { label: "הסתייגות בכיוון הנכון", count: "תשובות מסויגות בכיוון הנכון", icon: "check", tone: "good" },
  "sure-wrong": { label: "תשובה שגויה", count: "תשובות בטוחות ושגויות", icon: "x", tone: "review" },
  "lean-wrong": { label: "הסתייגות בכיוון השגוי", count: "תשובות מסויגות בכיוון השגוי", icon: "x", tone: "review" },
  skipped: { label: "לא נענה", count: "היגדים שלא נענו", icon: "dot", tone: "skip" },
};
const OUTCOME_ORDER: Outcome[] = ["sure-correct", "sure-wrong", "lean-correct", "lean-wrong", "skipped"];

type Phase = "intro" | "question" | "review" | "results";

interface Props {
  audience: Audience;
  items: QuizItem[];
  opening: string;
  path: string;
  next: { href: string; label: string }[];
  sources: Record<string, QuizSource>;
  frameworkSourceIds: string[];
}

export default function KnowledgeQuiz({ audience, items, opening, path, next, sources, frameworkSourceIds }: Props) {
  const isPro = audience === "professionals";
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [responses, setResponses] = useState<QuizResponses>({});
  const [noteOpen, setNoteOpen] = useState(false);
  const [onlyReview, setOnlyReview] = useState(false);
  const [confirmRestart, setConfirmRestart] = useState(false);
  const [copied, setCopied] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  // Move focus to the new heading on every screen change (not on first load)
  useEffect(() => {
    if (!started.current) return;
    headingRef.current?.focus({ preventScroll: true });
    topRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [phase, index]);

  const go = (p: Phase, i = index) => {
    started.current = true;
    setNoteOpen(false);
    setConfirmRestart(false);
    setIndex(i);
    setPhase(p);
  };

  const update = (id: string, patch: QuizResponse) =>
    setResponses((r) => ({ ...r, [id]: { ...r[id], ...patch } }));

  const restart = () => {
    setResponses({});
    setOnlyReview(false);
    go("intro", 0);
  };

  const share = async () => {
    try {
      await navigator.clipboard.writeText(`https://www.path-ly.com${path}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch { /* clipboard blocked: the address bar still holds the link */ }
  };

  const shareButton = (
    <button type="button" className="kq-text-btn" onClick={share}>
      <SiteIcon name="external-link" size={14} />
      <span aria-live="polite">{copied ? "הקישור הועתק" : "העתקת קישור לשאלון"}</span>
    </button>
  );

  const restartControl = confirmRestart ? (
    <div className="kq-confirm" role="group" aria-label="אישור התחלה מחדש">
      <span>להתחיל מחדש? כל התשובות וההערות יימחקו.</span>
      <button type="button" className="kq-btn-small" autoFocus onClick={restart}>כן, להתחיל מחדש</button>
      <button type="button" className="kq-btn-small" onClick={() => setConfirmRestart(false)}>ביטול</button>
    </div>
  ) : (
    <button type="button" className="kq-text-btn" onClick={() => setConfirmRestart(true)}>התחלה מחדש</button>
  );

  const answeredCount = items.filter((i) => responses[i.id]?.choice).length;

  let screen: React.ReactNode;

  if (phase === "intro") {
    screen = (
      <div className="kq-card">
        <h2 className="kq-sr" ref={headingRef} tabIndex={-1}>פתיחה</h2>
        <p className="kq-text kq-lead">{opening}</p>
        <p className="kq-disclaimer"><SiteIcon name="info" size={16} /> <span>{QUIZ_DISCLAIMER}</span></p>
        <ul className="kq-list">
          <li>{items.length} היגדים, אחד בכל מסך. אפשר לחזור אחורה, לשנות תשובה או לדלג.</li>
          <li>התשובות והמקורות מוצגים רק בסיום.</li>
          <li>התשובות וההערות נשארות בדפדפן שלכם ואינן נשלחות או נשמרות. רענון העמוד ימחק אותן.</li>
          <li>אם תוסיפו הערות, אל תכללו בהן מידע מזהה על ילדים, לקוחות או מטופלים.</li>
        </ul>
        <div className="kq-actions">
          <button type="button" className="btn-primary" onClick={() => go("question", 0)}>התחלת השאלון</button>
          {shareButton}
        </div>
      </div>
    );
  } else if (phase === "question") {
    const item = items[index];
    const response = responses[item.id] ?? {};
    const lean = isLean(response.choice);
    const showNote = lean || (isPro && !!response.choice && (noteOpen || !!response.note));
    const last = index === items.length - 1;
    const forward = () => (last ? go("review") : go("question", index + 1));

    screen = (
      <div className="kq-card">
        <div className="kq-progress-row">
          <span>היגד {index + 1} מתוך {items.length}</span>
          <span>{answeredCount} נענו</span>
        </div>
        <div className="kq-progress" role="progressbar" aria-label="התקדמות בשאלון" aria-valuemin={1} aria-valuemax={items.length} aria-valuenow={index + 1}>
          <span style={{ width: `${((index + 1) / items.length) * 100}%` }} />
        </div>
        <h2 className="kq-statement" id="kq-statement" ref={headingRef} tabIndex={-1}>{item.statement}</h2>
        <div role="radiogroup" aria-labelledby="kq-statement" className="kq-choices" key={item.id}>
          {CHOICES.map((c) => (
            <label key={c.value} className={`kq-choice${response.choice === c.value ? " kq-choice-on" : ""}`}>
              <input
                type="radio"
                name={`kq-${item.id}`}
                value={c.value}
                checked={response.choice === c.value}
                onChange={() => update(item.id, { choice: c.value })}
              />
              <span>{c.label}</span>
            </label>
          ))}
        </div>

        {isPro && response.choice && !showNote && (
          <button type="button" className="kq-text-btn" onClick={() => setNoteOpen(true)}>
            <SiteIcon name="pencil" size={14} /> הוספת הערה
          </button>
        )}
        {showNote && (
          <div className="kq-note">
            <label htmlFor="kq-note">{lean ? "מה מעורר אצלך ספק או הסתייגות?" : "הערה"} <span>(לא חובה)</span></label>
            <input
              id="kq-note"
              type="text"
              autoComplete="off"
              maxLength={NOTE_MAX}
              value={response.note ?? ""}
              aria-describedby="kq-note-help"
              onChange={(e) => update(item.id, { note: e.target.value })}
            />
            <p id="kq-note-help">עד {NOTE_MAX} תווים. בלי מידע מזהה על ילדים, לקוחות או מטופלים.</p>
          </div>
        )}

        <div className="kq-nav">
          <button type="button" className="btn-primary" onClick={forward}>
            {response.choice ? (last ? "לסיכום" : "להיגד הבא") : "דילוג"}
          </button>
          {index > 0 && (
            <button type="button" className="btn-outline" onClick={() => go("question", index - 1)}>להיגד הקודם</button>
          )}
        </div>
        <div className="kq-minor">
          {response.choice && (
            <button type="button" className="kq-text-btn" onClick={() => update(item.id, { choice: undefined, note: undefined })}>ניקוי הבחירה</button>
          )}
          {!last && <button type="button" className="kq-text-btn" onClick={() => go("review")}>מעבר לסיכום</button>}
          {restartControl}
        </div>
      </div>
    );
  } else if (phase === "review") {
    const missing = items.map((it, i) => ({ it, i })).filter(({ it }) => !responses[it.id]?.choice);
    screen = (
      <div className="kq-card">
        <h2 className="kq-h2" ref={headingRef} tabIndex={-1}>לפני שרואים את התשובות</h2>
        <p className="kq-text">
          {missing.length === 0
            ? `עניתם על כל ${items.length} ההיגדים.`
            : `עניתם על ${answeredCount} מתוך ${items.length} היגדים. מספר ההיגדים שלא נענו: ${missing.length}. אפשר לחזור אליהם או לעבור לתשובות. היגד שלא נענה אינו נחשב טעות.`}
        </p>
        {missing.length > 0 && (
          <ul className="kq-missing" aria-label="היגדים שלא נענו">
            {missing.map(({ it, i }) => (
              <li key={it.id}>
                <button type="button" onClick={() => go("question", i)} aria-label={`חזרה להיגד ${i + 1}: ${it.statement}`}>{i + 1}</button>
              </li>
            ))}
          </ul>
        )}
        <div className="kq-nav">
          <button type="button" className="btn-primary" onClick={() => go("results")}>סיום וצפייה בתשובות</button>
          <button type="button" className="btn-outline" onClick={() => go("question", missing[0]?.i ?? items.length - 1)}>
            {missing.length ? "חזרה להיגדים שלא נענו" : "חזרה להיגדים"}
          </button>
        </div>
        <div className="kq-minor">{restartControl}</div>
      </div>
    );
  } else {
    const { counts, answered, correct } = scoreQuiz(items, responses);
    const rows = items
      .map((item, i) => ({ item, n: i + 1, response: responses[item.id] ?? {}, outcome: outcomeOf(item, responses[item.id]?.choice) }))
      .filter((r) => !onlyReview || isWorthReview(r.outcome));

    screen = (
      <div className="kq-results">
        <div className="kq-card">
          <h2 className="kq-h2" ref={headingRef} tabIndex={-1}>התשובות שלכם</h2>
          <p className="kq-score">
            {answered === 0
              ? "לא סומנו תשובות. אפשר לקרוא כאן את כל ההסברים."
              : <>תשובות נכונות: <strong>{correct}</strong> מתוך <strong>{answered}</strong> שנענו</>}
          </p>
          <dl className="kq-counts">
            {OUTCOME_ORDER.map((o) => (
              <div key={o}><dt>{OUTCOMES[o].count}</dt><dd>{counts[o]}</dd></div>
            ))}
          </dl>
          <p className="kq-disclaimer"><SiteIcon name="info" size={16} /> <span>{QUIZ_DISCLAIMER} התוצאה אינה מעידה על רמת מומחיות או על איכות ההורות.</span></p>
          {isPro && <p className="kq-fine">חוזק הראיות הוא דירוג איכותני ואינו דירוג GRADE.</p>}
          <div className="kq-toolbar">
            <div role="group" aria-label="סינון התוצאות" className="kq-filter">
              <button type="button" aria-pressed={!onlyReview} onClick={() => setOnlyReview(false)}>הכל ({items.length})</button>
              <button type="button" aria-pressed={onlyReview} onClick={() => setOnlyReview(true)}>כדאי להעמיק ({items.length - counts["sure-correct"]})</button>
            </div>
            <button type="button" className="kq-text-btn" onClick={() => window.print()}><SiteIcon name="clipboard" size={14} /> הדפסת התוצאות</button>
          </div>
        </div>

        {rows.length === 0 && <p className="kq-card kq-text">אין היגדים להעמקה. כל התשובות היו בטוחות ונכונות.</p>}
        <ol className="kq-answers">
          {rows.map(({ item, n, response, outcome }) => {
            const o = OUTCOMES[outcome];
            return (
              <li key={item.id} className="kq-card kq-answer">
                <p className={`kq-outcome kq-${o.tone}`}><SiteIcon name={o.icon} size={16} /> {o.label}</p>
                <h3 className="kq-answer-title">{n}. {item.statement}</h3>
                <p className="kq-row"><strong>התשובה שבחרתם:</strong> {choiceLabel(response.choice)}</p>
                {response.note?.trim() && (isPro || isLean(response.choice)) && (
                  <p className="kq-row kq-user-note"><strong>ההערה שלכם:</strong> {response.note}</p>
                )}
                <p className="kq-row"><strong>תשובת המחקר:</strong> {item.answer ? "נכון" : "לא נכון"}</p>
                <p className="kq-text">{item.explanation}</p>
                {item.evidence && <p className="kq-row"><strong>חוזק ראיות:</strong> {item.evidence}</p>}
                <SourceList ids={item.sourceIds} sources={sources} />
              </li>
            );
          })}
        </ol>

        {frameworkSourceIds.length > 0 && (
          <div className="kq-card">
            <h2 className="kq-h2">מקורות מסגרת</h2>
            <SourceList ids={frameworkSourceIds} sources={sources} heading={false} />
          </div>
        )}

        <div className="kq-card kq-next">
          <h2 className="kq-h2">להמשך קריאה</h2>
          <ul>
            {next.map((l) => <li key={l.href}><Link href={l.href} className="kq-link">{l.label}</Link></li>)}
            <li><Link href="/library" className="kq-link">חזרה לספרייה</Link></li>
          </ul>
          <div className="kq-minor">{shareButton}{restartControl}</div>
        </div>
      </div>
    );
  }

  return <div className="kq-wrap" ref={topRef}>{screen}</div>;
}

function SourceList({ ids, sources, heading = true }: { ids: string[]; sources: Record<string, QuizSource>; heading?: boolean }) {
  return (
    <div className="kq-sources">
      {heading && <strong>{ids.length > 1 ? "מקורות:" : "מקור:"}</strong>}
      <ul>
        {ids.map((id) => {
          const s = sources[id];
          return (
            <li key={id}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="kq-link">
                <bdi dir={/[\u0590-\u05FF]/.test(s.label) ? "rtl" : "ltr"}>{s.label}</bdi><span className="kq-sr"> (נפתח בלשונית חדשה)</span>
              </a>
              {s.checked && <span className="kq-checked"> נבדק: {s.checked.split("-").reverse().join(".")}</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
