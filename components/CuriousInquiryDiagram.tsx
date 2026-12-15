/**
 * "ארבעה שלבים של חקירה סקרנית" — vertical diagram for the library article
 * curious-parenting-questions. Text and design follow Maya's brief verbatim:
 * five rounded boxes joined by vertical arrows; steps 1–4 each get a distinct
 * pastel tint and icon, the fifth ("בחירה מודעת") gets a bold brand-colored frame.
 */

type IconName = "speech" | "waves" | "brain" | "compass";

const STEPS: { num: string; title: string; question: string; bg: string; ink: string; icon: IconName }[] = [
  { num: "1", title: "החוויה", question: "מה קרה? איך אתה מבין את מה שקרה?", bg: "#E3F1FA", ink: "#2F6E93", icon: "speech" },
  { num: "2", title: "ההשפעה", question: "איך זה משפיע עליך ועל אחרים?", bg: "#E6F4E4", ink: "#3D7A3A", icon: "waves" },
  { num: "3", title: "העמדה", question: "מה אתה חושב על זה?", bg: "#FBF3D6", ink: "#8A6A12", icon: "brain" },
  { num: "4", title: "הערכים", question: "מה חשוב לך ולמה?", bg: "#EFE8F7", ink: "#6A4D92", icon: "compass" },
];

function StepIcon({ name, color }: { name: IconName; color: string }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "speech":
      return (
        <svg {...common}>
          <path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V16.5H4A1.5 1.5 0 0 1 2.5 15V7A1.5 1.5 0 0 1 4 5.5z" />
          <path d="M7 10h10M7 13h6" />
        </svg>
      );
    case "waves":
      return (
        <svg {...common}>
          <path d="M2.5 8c2-2 3.5-2 5.5 0s3.5 2 5.5 0 3.5-2 5.5 0 2 1.5 2.5 1.5" />
          <path d="M2.5 12.5c2-2 3.5-2 5.5 0s3.5 2 5.5 0 3.5-2 5.5 0 2 1.5 2.5 1.5" />
          <path d="M2.5 17c2-2 3.5-2 5.5 0s3.5 2 5.5 0 3.5-2 5.5 0 2 1.5 2.5 1.5" />
        </svg>
      );
    case "brain":
      return (
        <svg {...common}>
          <path d="M12 4.5v15" />
          <path d="M12 6a3 3 0 0 0-5.6-1.3A3 3 0 0 0 4 8.6a3.2 3.2 0 0 0 .3 5.6A3 3 0 0 0 7 19a3 3 0 0 0 5-1" />
          <path d="M12 6a3 3 0 0 1 5.6-1.3A3 3 0 0 1 20 8.6a3.2 3.2 0 0 1-.3 5.6A3 3 0 0 1 17 19a3 3 0 0 1-5-1" />
          <path d="M8.5 10.5c1 0 1.8.6 2 1.5M15.5 10.5c-1 0-1.8.6-2 1.5" />
        </svg>
      );
    case "compass":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M15.5 8.5l-2 5-5 2 2-5z" />
        </svg>
      );
  }
}

function Arrow() {
  return (
    <div aria-hidden="true" style={{ display: "flex", justifyContent: "center", padding: "6px 0" }}>
      <svg width="22" height="28" viewBox="0 0 22 28" fill="none" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 2v22M4 17l7 7 7-7" />
      </svg>
    </div>
  );
}

const boxBase = {
  borderRadius: "var(--radius-card)",
  padding: "16px 18px",
  display: "flex",
  alignItems: "center",
  gap: "14px",
} as const;

const titleStyle = {
  fontFamily: "var(--font-hebrew)",
  fontSize: "17px",
  fontWeight: 700,
  color: "var(--charcoal)",
  margin: "0 0 2px",
  lineHeight: 1.4,
} as const;

const questionStyle = {
  fontFamily: "var(--font-hebrew)",
  fontSize: "15px",
  color: "var(--charcoal-soft)",
  margin: 0,
  lineHeight: 1.6,
} as const;

export default function CuriousInquiryDiagram() {
  return (
    <figure
      dir="rtl"
      aria-label="ארבעה שלבים של חקירה סקרנית"
      style={{ margin: "28px auto 4px", maxWidth: "440px", width: "100%" }}
    >
      <p
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(18px, 4.6vw, 21px)",
          fontWeight: 600,
          color: "var(--charcoal)",
          textAlign: "center",
          margin: "0 0 18px",
          lineHeight: 1.35,
        }}
      >
        ארבעה שלבים של חקירה סקרנית
      </p>

      <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {STEPS.map((s) => (
          <li key={s.num}>
            <div style={{ ...boxBase, background: s.bg, border: `1px solid ${s.ink}26` }}>
              <span
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 1px 4px rgba(45,45,45,0.08)",
                }}
              >
                <StepIcon name={s.icon} color={s.ink} />
              </span>
              <div style={{ minWidth: 0 }}>
                <p style={titleStyle}>
                  <span style={{ color: s.ink }}>{s.num}.</span> {s.title}
                </p>
                <p style={questionStyle}>{s.question}</p>
              </div>
            </div>
            <Arrow />
          </li>
        ))}
        <li>
          <div
            style={{
              ...boxBase,
              justifyContent: "center",
              textAlign: "center",
              background: "var(--sage-faint)",
              border: "2.5px solid var(--sage)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div>
              <p style={{ ...titleStyle, color: "var(--sage-dark)", fontSize: "18px" }}>בחירה מודעת</p>
              <p style={questionStyle}>איך היית רוצה לפעול?</p>
            </div>
          </div>
        </li>
      </ol>

      <figcaption
        style={{
          fontFamily: "var(--font-hebrew)",
          fontSize: "13px",
          fontStyle: "italic",
          color: "var(--charcoal-muted)",
          textAlign: "center",
          margin: "16px 0 0",
          lineHeight: 1.6,
        }}
      >
        עיבוד להורות בהשראת מפת נקיטת העמדה של מייקל וייט (<span dir="ltr">White, 2007</span>).
      </figcaption>
    </figure>
  );
}
