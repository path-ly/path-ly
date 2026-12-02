import Link from "next/link";
import MarakCard from "@/components/MarakCard";
import MarakVideo from "@/components/MarakVideo";

/**
 * "מר״ק" practice technique (active listening) — Maya's approved text, verbatim.
 * Rendered on the tool page (magic-time), in the practice area right after the tips.
 * The article uses the same MarakCard + MarakVideo with its own text.
 */

const P = {
  fontFamily: "var(--font-hebrew)",
  fontSize: "16px",
  color: "var(--charcoal-soft)",
  lineHeight: 1.9,
  margin: "0 0 14px",
} as const;

const LI = { ...P, margin: "0 0 10px" } as const;

export default function MarakTechnique({
  headingAs = "h2",
  crossLink,
}: {
  headingAs?: "h2" | "h3";
  /** internal link shown under the technique (tool page → article, article → tool page) */
  crossLink?: { href: string; label: string };
}) {
  return (
    <section id="marak" aria-label="טכניקת מר״ק" style={{ scrollMarginTop: "96px" }}>
      <MarakCard headingAs={headingAs} />

      <div style={{ marginTop: "28px" }}>
        <p style={P}>
          אחת הדרכים לתרגל הקשבה פעילה לקוחה דווקא מעולם תיאטרון הפלייבק, שבו השחקנים מקשיבים לסיפור אישי במטרה להדהד את החוויה של המספר.
        </p>
        <p style={P}>
          בזמן שהילד שלכם משתף אתכם בחוויה, נסו להכין מר״ק. כלומר, להקשיב לסיפור תוך ניסיון לזהות בו אחד משלושת המרכיבים הבאים:
        </p>
        <ul style={{ paddingInlineStart: "22px", margin: "0 0 14px" }}>
          <li style={LI}><strong>מ׳ | מטאפורה:</strong> איזו תמונה או דימוי יכולים לבטא את החוויה שהוא מתאר?</li>
          <li style={LI}><strong>ר׳ | רגש:</strong> איזה רגש נוכח בסיפור, גם אם הילד לא נתן לו שם?</li>
          <li style={LI}><strong>ק׳ | קונפליקט:</strong> בין אילו רצונות, צרכים או תחושות הילד מתלבט?</li>
        </ul>
        <p style={P}>
          לאחר שהילד סיים לשתף, נסו להדהד את אחד המרכיבים שזיהיתם בתגובה משקפת, סקרנית ולא שיפוטית.
        </p>

        <div
          style={{
            background: "var(--sage-faint)",
            border: "1px solid rgba(42,122,110,0.2)",
            borderRadius: "var(--radius-card)",
            padding: "20px 22px",
            margin: "20px 0",
          }}
        >
          <p style={P}>למשל, הילדה שלכם מספרת:</p>
          <blockquote style={{ ...P, fontWeight: 500, color: "var(--charcoal)", margin: "0 0 14px", paddingInlineStart: "14px", borderInlineStart: "3px solid var(--sage)" }}>
            ״כולם כבר התארגנו בקבוצות לעבודה ורק אני נשארתי בלי קבוצה. בסוף המורה פשוט שיבצה אותי.״
          </blockquote>
          <p style={P}>אפשר להגיב באמצעות:</p>
          <ul style={{ paddingInlineStart: "22px", margin: 0 }}>
            <li style={LI}><strong>מטאפורה:</strong> ״זה קצת כמו להישאר בחוץ כשכולם כבר בפנים?״</li>
            <li style={LI}><strong>רגש:</strong> ״נשמע שזה היה רגע די מביך ואולי גם מעליב.״</li>
            <li style={{ ...LI, margin: 0 }}><strong>קונפליקט:</strong> ״אולי מצד אחד רצית שיזמינו אותך להצטרף, ומצד שני לא רצית שתצטרכי לבקש?״</li>
          </ul>
        </div>

        <p style={P}>
          אין צורך לזהות את כל שלושת המרכיבים, ואין צורך לדייק בכל תגובה. הילד יכול לתקן אתכם, להרחיב או לספר לכם שחווה את הדברים אחרת. גם זו הזדמנות לקרבה.
        </p>
        <p style={P}>
          הכנת מר״ק נותנת לנו, ההורים, משימה בזמן ההקשבה: להתעניין בחוויה של הילד, במקום להתארגן לקראת מתן עצה, פתרון, ביקורת או תגובה מתוך בהלה.
        </p>
        <p style={{ ...P, margin: 0 }}>
          המטרה אינה למצוא את התגובה המושלמת, אלא לאפשר לילד להרגיש שהחוויה שלו קיבלה מקום
        </p>
      </div>

      <MarakVideo />

      {crossLink && (
        <p style={{ ...P, margin: "24px 0 0", fontWeight: 600 }}>
          <Link href={crossLink.href} style={{ color: "var(--sage-dark)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
            {crossLink.label} ←
          </Link>
        </p>
      )}
    </section>
  );
}
