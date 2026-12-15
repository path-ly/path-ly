"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SiteIcon from "@/components/SiteIcon";
import { EyeInEyeIcon, GrowthRulerIcon, FocusGoodIcon, CooperationIcon, PlantFromRockIcon } from "@/components/ToolIcons";
import { TOOLS } from "@/lib/tools-data";

/*
 * ארגז הכלים ההורי: ממשיכים לצמוח
 * Landing page for the continuation workshop. All copy below comes from
 * Maya's approved text ("ממשיכים לצמוח דף נחיתה.docx"); do not edit the
 * professional content or the workshop details without her approval.
 * Shareable links: /workshops/continue, /workshops/continue?group=young#join,
 * /workshops/continue?group=teen#join
 */

type Group = "" | "young" | "teen";

const GROUP_LABELS: Record<Exclude<Group, "">, string> = {
  young: "קבוצת הגיל הרך והילדות המוקדמת",
  teen: "קבוצת גיל ההתבגרות",
};

function ToolIconEl({ icon, size = 22 }: { icon: string; size?: number }) {
  if (icon === "eye")   return <EyeInEyeIcon size={size} />;
  if (icon === "ruler") return <GrowthRulerIcon size={size} />;
  if (icon === "focus") return <FocusGoodIcon size={size} />;
  if (icon === "coop")  return <CooperationIcon size={size} />;
  if (icon === "plant") return <PlantFromRockIcon size={size} />;
  return <SiteIcon name={icon} size={size} />;
}

/* Sessions 2–11 follow the ten tools in order (01–10) */
const SESSIONS: { n: number; label: string; toolNum?: string; icon?: string }[] = [
  { n: 1,  label: "פתיחה, התבוננות בתהליך שעברנו והגדרת מטרות אישיות להמשך", icon: "flag" },
  { n: 2,  label: "חמלה הורית וחמלה עצמית", toolNum: "01" },
  { n: 3,  label: "רפלקטיביות", toolNum: "02" },
  { n: 4,  label: "משחקיות", toolNum: "03" },
  { n: 5,  label: "מודלינג", toolNum: "04" },
  { n: 6,  label: "התאמה התפתחותית", toolNum: "05" },
  { n: 7,  label: "נבואה חיובית", toolNum: "06" },
  { n: 8,  label: "ממאבק לשיתוף פעולה", toolNum: "07" },
  { n: 9,  label: "חוסן רגשי", toolNum: "08" },
  { n: 10, label: "זמן קסם", toolNum: "09" },
  { n: 11, label: "צמיחה מחוזקות", toolNum: "10" },
  { n: 12, label: "סיכום, אינטגרציה ובניית תוכנית אישית להמשך", icon: "sprout" },
];

const FACTS = [
  { icon: "calendar", title: "12 מפגשים, אחת לשבועיים", sub: "כדי לאפשר התנסות והטמעה של הכלים בחיי המשפחה" },
  { icon: "video",    title: "90 דקות בזום", sub: "21:30 עד 23:00, שעון ישראל" },
  { icon: "users",    title: "6 עד 10 משפחות, עד 12 משתתפים", sub: "כדי לשמור על מרחב אישי ואפשרות לעבודה משמעותית" },
  { icon: "wallet",   title: "1,200 ₪ למשפחה", sub: "עבור הסדרה כולה" },
];

const FORMSPREE_URL = "https://formspree.io/f/mnjgjjav";

export default function ContinueWorkshopPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", group: "" as Group, message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Allow links such as ?group=teen to arrive with the age group preselected
  useEffect(() => {
    const g = new URLSearchParams(window.location.search).get("group");
    if (g === "young" || g === "teen") setForm(f => ({ ...f, group: g }));
  }, []);

  const goToForm = (group?: Exclude<Group, "">) => {
    if (group) setForm(f => ({ ...f, group }));
    document.getElementById("join")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.group) {
      setError("נא לבחור קבוצת גיל.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const groupLabel = GROUP_LABELS[form.group];
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          service: "סדנת המשך: ממשיכים לצמוח",
          group: groupLabel,
          message: form.message,
          _subject: `הבעת עניין בסדנת ממשיכים לצמוח (${groupLabel}) מ-${form.name} · PATH-LY`,
        }),
      });
      if (res.ok) setSubmitted(true);
      else setError("שגיאה בשליחה. נסו שוב או פנו בוואטסאפ.");
    } catch {
      setError("שגיאה בשליחה. נסו שוב או פנו בוואטסאפ.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* ═══ 1. HERO ═══ */}
      <section className="cw-hero" style={{ background: "linear-gradient(150deg, #E8F2F0 0%, #F9F7F2 55%, #F8ECEE 100%)" }}>
        <div className="cw-hero-grid">
          <div>
            <span className="cw-badge">
              <span className="cw-badge-dot" aria-hidden="true" />
              נפתחה רשימת התעניינות
            </span>
            <h1 className="cw-h1">ארגז הכלים ההורי: ממשיכים לצמוח</h1>
            <p className="cw-hero-sub">סדנת המשך קבוצתית להורים בהנחיית מאיה פלטי</p>
            <p className="cw-hero-note">
              <SiteIcon name="info" size={16} />
              <span>הסדנה מיועדת באופן בלעדי להורים שכבר השלימו תהליך הדרכת הורים פרטנית בהנחייתי.</span>
            </p>
          </div>
          {/* Photos: Helena Lopes and Judy Beth Morris on Unsplash (Unsplash License) */}
          <div className="cw-hero-art" aria-hidden="true">
            <div className="cw-hero-img cw-hero-img-main">
              <Image src="/workshop-hero-young.webp" alt="" fill priority sizes="(max-width:768px) 80vw, 420px" style={{ objectFit: "cover", objectPosition: "45% center" }} />
            </div>
            <div className="cw-hero-img cw-hero-img-side">
              <Image src="/workshop-hero-teen.webp" alt="" fill sizes="(max-width:768px) 40vw, 220px" style={{ objectFit: "cover", objectPosition: "40% center" }} />
            </div>
          </div>
        </div>

        {/* ═══ 2. PRACTICAL DETAILS ═══ */}
        <div className="cw-facts">
          {FACTS.map(f => (
            <div key={f.icon} className="cw-fact">
              <div className="cw-fact-icon"><SiteIcon name={f.icon} size={22} /></div>
              <p className="cw-fact-title">{f.title}</p>
              <p className="cw-fact-sub">{f.sub}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "36px" }}>
          <a href="#join" className="btn-terra cw-cta" onClick={e => { e.preventDefault(); goToForm(); }}>
            אני רוצה להצטרף לסדנה
          </a>
        </div>
      </section>

      {/* ═══ 3. AGE GROUPS ═══ */}
      <section className="cw-sec" style={{ background: "var(--paper)" }}>
        <div className="cw-wrap">
          <h2 className="cw-h2">שתי קבוצות, בהתאם לשלב ההתפתחותי של ילדיכם</h2>
          <div className="divider-accent-center" style={{ marginBottom: "40px" }} />
          <div className="cw-groups">
            <div className="cw-group-card">
              <div className="cw-group-img">
                {/* Photo: Vitaly Gariev on Unsplash (Unsplash License) */}
                <Image src="/workshop-group-young.webp" alt="הורה משחק עם ילד צעיר בבית" fill sizes="(max-width:768px) 100vw, 520px" style={{ objectFit: "cover", objectPosition: "center 35%" }} />
              </div>
              <div className="cw-group-body">
                <span className="tag-sage" style={{ alignSelf: "flex-start" }}>עד גיל 7</span>
                <h3 className="cw-h3">הגיל הרך והילדות המוקדמת</h3>
                <p className="cw-text">
                  להורים לילדים עד גיל 7. נתמקד בין היתר בהתפתחות מיומנויות ויסות, משחקיות, עצמאות, התמודדות עם תסכול, הצבת גבולות ויצירת שיתוף פעולה בשגרת היום.
                </p>
                <button type="button" className="btn-primary cw-group-btn" onClick={() => goToForm("young")}>
                  להצטרפות לקבוצת הגיל הרך
                </button>
              </div>
            </div>

            <div className="cw-group-card">
              <div className="cw-group-img">
                {/* Photo: Vitaly Gariev on Unsplash (Unsplash License) */}
                <Image src="/workshop-group-teen.webp" alt="אם קולעת את שיערה של בתה המתבגרת" fill sizes="(max-width:768px) 100vw, 520px" style={{ objectFit: "cover", objectPosition: "center 30%" }} />
              </div>
              <div className="cw-group-body">
                <span className="tag-terra" style={{ alignSelf: "flex-start" }}>מגיל 10 ומעלה</span>
                <h3 className="cw-h3">גיל ההתבגרות</h3>
                <p className="cw-text">
                  להורים לילדים מגיל 10 ומעלה. נתמקד בין היתר בטיפוח קרבה ותקשורת, איזון בין אוטונומיה לסמכות הורית, אחריות, מוטיבציה, חוסן רגשי והתמודדות עם אתגרי גיל ההתבגרות.
                </p>
                <button type="button" className="btn-terra cw-group-btn" onClick={() => goToForm("teen")}>
                  להצטרפות לקבוצת גיל ההתבגרות
                </button>
              </div>
            </div>
          </div>
          <p className="cw-group-note">
            <SiteIcon name="info" size={16} />
            <span>הורים לילדים בגילאי 8 ו־9 מוזמנים לבחור את הקבוצה המתאימה להם בהתאם לצרכים ההתפתחותיים של ילדיהם ולסוגיות ההוריות המעסיקות אותם.</span>
          </p>
        </div>
      </section>

      {/* ═══ 4. ABOUT THE WORKSHOP ═══ */}
      <section className="cw-sec" style={{ background: "var(--linen)" }}>
        <div className="cw-wrap cw-about">
          <div>
            <p className="cw-text cw-lead">
              סיימתם תהליך הדרכת הורים, רכשתם כלים חדשים, התנסיתם בשינוי דפוסי תגובה ותקשורת ואולי גם גיליתם דברים חדשים על עצמכם כהורים.
            </p>
            <p className="cw-text">
              אבל ההורות ממשיכה להציב בפנינו אתגרים, הילדים גדלים, הצרכים משתנים, ולפעמים אנחנו מוצאים את עצמנו חוזרים לדפוסים שכבר רצינו לשנות.
            </p>
            <p className="cw-text">
              סדנת ״ממשיכים לצמוח״ נועדה לאפשר לכם להמשיך להעמיק, לתרגל ולבסס את הכלים שרכשתם, במסגרת מקצועית, אינטימית ומתמשכת, לצד הורים נוספים המכירים את השפה והגישה של ארגז הכלים ההורי.
            </p>
          </div>
          <div className="cw-about-card">
            <h2 className="cw-h3" style={{ marginBottom: "14px" }}>מה נעשה בסדנה?</h2>
            <p className="cw-text">
              במהלך 12 מפגשים נעמיק באופן שיטתי בכל אחד מעשרת הכלים של ארגז הכלים ההורי, נרחיב את אפשרויות השימוש בהם ונבחן את התאמתם לאתגרים המשתנים בחיי המשפחה.
            </p>
            <p className="cw-text">
              בכל מפגש נשלב למידה מקצועית עם עבודה על דילמות ומקרים שתביאו מהבית, חשיבה משותפת ותרגול מעשי בין המפגשים.
            </p>
            <p className="cw-text" style={{ marginBottom: 0 }}>
              ההיכרות המוקדמת של המשתתפים עם המודל מאפשרת לנו להתחיל מנקודת מוצא משותפת ולהקדיש יותר זמן לדיוק, להעמקה וליישום אישי.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ 5. 12-SESSION PLAN ═══ */}
      <section className="cw-sec" style={{ background: "var(--paper)" }}>
        <div className="cw-wrap">
          <h2 className="cw-h2">מבנה הסדנה</h2>
          <div className="divider-accent-center" style={{ marginBottom: "40px" }} />
          <ol className="cw-sessions">
            {SESSIONS.map(s => {
              const tool = s.toolNum ? TOOLS.find(t => t.num === s.toolNum) : undefined;
              const inner = (
                <>
                  <span className="cw-session-num">{s.n}</span>
                  <span className="cw-session-icon">
                    {tool ? <ToolIconEl icon={tool.icon} /> : <SiteIcon name={s.icon ?? "dot"} size={22} />}
                  </span>
                  <span className="cw-session-label">{s.label}</span>
                  {tool && <SiteIcon name="chevron-right" size={16} className="cw-session-arrow" />}
                </>
              );
              return (
                <li key={s.n} className={tool ? "" : "cw-session-wide"}>
                  {tool ? (
                    <Link href={`/model/${tool.slug}`} className="cw-session cw-session-link" title={`לעמוד הכלי: ${tool.title}`}>
                      {inner}
                    </Link>
                  ) : (
                    <div className="cw-session cw-session-frame">{inner}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ═══ 6. FACILITATOR + WHO + WHEN ═══ */}
      <section className="cw-sec" style={{ background: "var(--linen)" }}>
        <div className="cw-wrap cw-info">
          <div className="cw-facilitator">
            <div className="cw-facilitator-photo">
              <Image src="/maya-photo.webp" alt="מאיה פלטי" fill sizes="120px" style={{ objectFit: "cover", objectPosition: "center 20%" }} />
            </div>
            <div>
              <p className="cw-kicker">הנחיה</p>
              <p className="cw-text" style={{ marginBottom: "10px" }}>
                <strong>מאיה פלטי</strong>, פסיכולוגית חינוכית מומחית מדריכה, מדריכת הורים ומפתחת מודל ארגז הכלים ההורי.
              </p>
              <Link href="/about" className="cw-text-link">עוד על מאיה</Link>
            </div>
          </div>

          <div className="cw-info-cards">
            <div className="cw-info-card">
              <h2 className="cw-h3"><SiteIcon name="heart-hands" size={20} /> למי הסדנה מתאימה?</h2>
              <p className="cw-text">
                הסדנה מיועדת באופן בלעדי להורים שכבר השלימו תהליך הדרכת הורים פרטנית בהנחייתי, באופן פרטי או במסגרת מימון של מועצה אזורית או גוף אחר.
              </p>
              <p className="cw-text" style={{ marginBottom: 0 }}>
                הסדנה מתאימה להורים המעוניינים להמשיך להתפתח בהורות שלהם, להרחיב את ארגז הכלים האישי שלהם ולבסס את השינויים שהחלו במסגרת ההדרכה הפרטנית.
              </p>
            </div>
            <div className="cw-info-card">
              <h2 className="cw-h3"><SiteIcon name="calendar" size={20} /> מתי מתחילים?</h2>
              <p className="cw-text">בימים אלו מתגבשות קבוצות ההמשך הראשונות.</p>
              <p className="cw-text" style={{ marginBottom: 0 }}>
                מועד הפתיחה ייקבע עם גיבוש הקבוצה המתאימה. מילוי טופס הבעת העניין אינו כרוך בתשלום או בהתחייבות. לאחר קבלת הפרטים אצור עמכם קשר אישי להשלמת ההצטרפות.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 7. INTEREST FORM ═══ */}
      <section id="join" className="cw-sec cw-join" style={{ background: "linear-gradient(160deg, #F8ECEE 0%, #F9F7F2 60%)" }}>
        <div className="cw-form-wrap">
          <h2 className="cw-h2">רוצים להמשיך לצמוח?</h2>
          <p className="cw-text" style={{ textAlign: "center", marginBottom: "28px" }}>
            מלאו את טופס הבעת העניין ובחרו את קבוצת הגיל המתאימה לכם.
          </p>

          {submitted ? (
            <div className="cw-form-card" style={{ textAlign: "center", background: "linear-gradient(135deg, var(--sage-faint), #FFFFFF)" }}>
              <div style={{ marginBottom: "16px", color: "var(--sage)" }}><SiteIcon name="flower" size={52} /></div>
              <h3 className="cw-h3" style={{ justifyContent: "center" }}>תודה! הפרטים התקבלו.</h3>
              <p className="cw-text" style={{ marginBottom: 0 }}>לאחר קבלת הפרטים אצור עמכם קשר אישי להשלמת ההצטרפות.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="cw-form-card">
              <fieldset className="cw-fieldset">
                <legend className="form-label">קבוצת גיל *</legend>
                <div className="cw-radio-row">
                  {(["young", "teen"] as const).map(g => (
                    <label key={g} className={`cw-radio ${form.group === g ? "cw-radio-on" : ""}`}>
                      <input type="radio" name="group" value={g} checked={form.group === g} onChange={handleChange} required />
                      <span className="cw-radio-title">{g === "young" ? "הגיל הרך והילדות המוקדמת" : "גיל ההתבגרות"}</span>
                      <span className="cw-radio-sub">{g === "young" ? "להורים לילדים עד גיל 7" : "להורים לילדים מגיל 10 ומעלה"}</span>
                    </label>
                  ))}
                </div>
                <p className="cw-small">הורים לילדים בגילאי 8 ו־9 מוזמנים לבחור את הקבוצה המתאימה להם.</p>
              </fieldset>

              <label htmlFor="cw-name" className="form-label">שם מלא *</label>
              <input id="cw-name" className="form-input" type="text" name="name" required autoComplete="name" value={form.name} onChange={handleChange} placeholder="שם ושם משפחה" />

              <div className="cw-form-row">
                <div>
                  <label htmlFor="cw-phone" className="form-label">טלפון *</label>
                  <input id="cw-phone" className="form-input" type="tel" name="phone" required autoComplete="tel" value={form.phone} onChange={handleChange} placeholder="050-0000000" style={{ direction: "ltr", textAlign: "right" }} />
                </div>
                <div>
                  <label htmlFor="cw-email" className="form-label">אימייל *</label>
                  <input id="cw-email" className="form-input" type="email" name="email" required autoComplete="email" value={form.email} onChange={handleChange} placeholder="email@example.com" style={{ direction: "ltr", textAlign: "right" }} />
                </div>
              </div>

              <label htmlFor="cw-message" className="form-label">הערות (לא חובה)</label>
              <textarea id="cw-message" className="form-input" name="message" rows={3} value={form.message} onChange={handleChange} style={{ resize: "vertical" }} />

              <p className="cw-small" style={{ marginBottom: "20px" }}>
                מילוי טופס הבעת העניין אינו כרוך בתשלום או בהתחייבות.
              </p>

              <button type="submit" disabled={submitting} className="btn-terra" style={{ width: "100%", justifyContent: "center", opacity: submitting ? 0.7 : 1, cursor: submitting ? "wait" : "pointer" }}>
                {submitting ? "שולח..." : "שליחת הבעת עניין"}
              </button>

              {error && (
                <p role="alert" style={{ fontFamily: "var(--font-hebrew)", fontSize: "14px", color: "#c0392b", marginTop: "12px", textAlign: "center" }}>
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </section>
    </>
  );
}
