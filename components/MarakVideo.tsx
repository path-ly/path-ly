import YouTubeShort from "@/components/YouTubeShort";
import SiteIcon from "@/components/SiteIcon";

/**
 * Maya's "מר״ק" video. Set MARAK_VIDEO_ID (the YouTube id) once the video is uploaded —
 * it then appears on the tool page AND in the article, right after the technique explanation.
 */
export const MARAK_VIDEO_ID: string | null = null;
export const MARAK_VIDEO_TITLE = "טכניקת מר״ק";

export default function MarakVideo() {
  if (!MARAK_VIDEO_ID) return null;
  return (
    <div style={{ marginTop: "28px" }}>
      <p style={{ fontFamily: "var(--font-hebrew)", fontSize: "15px", fontWeight: 700, color: "var(--charcoal)", margin: "0 0 18px", display: "flex", alignItems: "center", gap: "8px" }}>
        <SiteIcon name="video" size={18} /> סרטון של מאיה: {MARAK_VIDEO_TITLE}
      </p>
      <YouTubeShort id={MARAK_VIDEO_ID} title={MARAK_VIDEO_TITLE} maxWidth={300} />
    </div>
  );
}
