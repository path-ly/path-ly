/**
 * The "מר״ק" technique card — ONE shared visual, used everywhere the technique appears
 * (tool page practice area + the standalone library article). Edit it here only.
 * Layout follows Maya's reference card: title, three ingredients, soup bowl, subtitle.
 */
type HeadingTag = "h2" | "h3" | "p";

const GOLD = "#C9A45C";

const INGREDIENTS = [
  { letter: "מ׳", label: "מטאפורה", color: "var(--sage-light)" },
  { letter: "ר׳", label: "רגש", color: "var(--terra-light)" },
  { letter: "ק׳", label: "קונפליקט", color: GOLD },
];

export const MARAK_TITLE = "הילד משתף? הכינו מר״ק!";
export const MARAK_SUBTITLE = "פחות עסוקים בתגובה, יותר קשובים לחוויה";

function SoupBowl() {
  return (
    <svg
      viewBox="0 0 240 118"
      role="img"
      aria-label="קערת מרק — הקשבה שמקרבת"
      style={{ display: "block", width: "100%", maxWidth: "260px", height: "auto", margin: "0 auto" }}
    >
      {/* spoon */}
      <path d="M150 34 L192 4" stroke="#8A6A4A" strokeWidth="7" strokeLinecap="round" />
      {/* soup surface */}
      <ellipse cx="120" cy="36" rx="104" ry="13" fill="var(--linen)" stroke="var(--sage-dark)" strokeWidth="2.5" />
      {/* bowl */}
      <path d="M16 36 C16 82 62 104 120 104 C178 104 224 82 224 36" fill="var(--sage)" stroke="var(--sage-dark)" strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="120" cy="36" rx="104" ry="13" fill="none" stroke="var(--sage-dark)" strokeWidth="2.5" />
      {/* base */}
      <path d="M92 104 L96 113 L144 113 L148 104" fill="var(--sage-dark)" stroke="var(--sage-dark)" strokeWidth="2.5" strokeLinejoin="round" />
      <text
        x="120"
        y="72"
        textAnchor="middle"
        direction="rtl"
        fill="#FFFFFF"
        style={{ fontFamily: "var(--font-hebrew)", fontSize: "19px", fontWeight: 700 }}
      >
        הקשבה שמקרבת
      </text>
    </svg>
  );
}

export default function MarakCard({ headingAs = "h2" }: { headingAs?: HeadingTag }) {
  const Heading = headingAs;
  return (
    <div
      className="marak-card"
      dir="rtl"
      style={{
        background: "#FFFFFF",
        borderRadius: "var(--radius-card-lg)",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow-card)",
        padding: "28px 20px",
        textAlign: "center",
        maxWidth: "460px",
        margin: "0 auto",
      }}
    >
      <Heading
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(21px, 5vw, 26px)",
          fontWeight: 600,
          color: "var(--charcoal)",
          margin: "0 0 20px",
          lineHeight: 1.3,
        }}
      >
        {MARAK_TITLE}
      </Heading>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: "0 0 18px",
          display: "flex",
          justifyContent: "center",
          gap: "clamp(18px, 7vw, 40px)",
        }}
      >
        {INGREDIENTS.map((ing) => (
          <li
            key={ing.label}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}
          >
            <span
              style={{
                width: "clamp(52px, 14vw, 64px)",
                height: "clamp(52px, 14vw, 64px)",
                borderRadius: "50%",
                background: ing.color,
                color: "var(--charcoal)",
                fontFamily: "var(--font-hebrew)",
                fontWeight: 700,
                fontSize: "clamp(22px, 6vw, 26px)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {ing.letter}
            </span>
            <span style={{ fontFamily: "var(--font-hebrew)", fontSize: "15px", color: "var(--charcoal-soft)" }}>
              {ing.label}
            </span>
          </li>
        ))}
      </ul>

      <SoupBowl />

      <p
        style={{
          fontFamily: "var(--font-hebrew)",
          fontSize: "15px",
          color: "var(--charcoal-muted)",
          margin: "16px 0 0",
          lineHeight: 1.6,
        }}
      >
        {MARAK_SUBTITLE}
      </p>
    </div>
  );
}
