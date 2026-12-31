import Link from "next/link";
import SiteIcon from "@/components/SiteIcon";
import { QuizBreadcrumb, QuizJsonLd, quizMetadata } from "@/components/QuizPageShell";
import { QUIZ_BASE, QUIZ_DISCLAIMER, QUIZ_TITLE, QUIZ_VERSIONS } from "@/lib/quiz/versions";

const TITLE = "בחן את עצמך: מה באמת ידוע על הפרעת קשב?";
const DESCRIPTION =
  "שאלון ידע לימודי בשתי גרסאות, להורים ולאנשי מקצוע, שעוזר להבחין בין מיתוסים על הפרעת קשב לבין מידע מחקרי. אינו כלי אבחון.";

export const metadata = quizMetadata(TITLE, DESCRIPTION, QUIZ_BASE);

export default function AdhdQuizHub() {
  const { parents, professionals } = QUIZ_VERSIONS;
  return (
    <>
      <QuizJsonLd name={TITLE} description={DESCRIPTION} path={QUIZ_BASE} />
      <section className="kq-hero">
        <div className="kq-hero-inner">
          <QuizBreadcrumb />
          <h1 className="kq-h1">{QUIZ_TITLE}</h1>
          <p className="kq-subtitle">בחרו את הגרסה שמתאימה לכם</p>
        </div>
      </section>
      <section className="kq-section">
        <div className="kq-hub">
          {[parents, professionals].map((v) => (
            <div key={v.audience} className="kq-card kq-hub-card">
              <span className="kq-hub-icon"><SiteIcon name={v.audience === "parents" ? "house" : "brain"} size={26} /></span>
              <h2 className="kq-h2">{v.cardTitle}</h2>
              <p className="kq-text">{v.cardText}</p>
              <Link href={v.path} className="btn-primary">{v.cardButton}</Link>
            </div>
          ))}
        </div>
        <p className="kq-disclaimer kq-center">{QUIZ_DISCLAIMER}</p>
        <p className="kq-center"><Link href="/library" className="kq-link">חזרה לספרייה</Link></p>
      </section>
    </>
  );
}
