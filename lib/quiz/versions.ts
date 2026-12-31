import type { QuizItem } from "./types";
import { ADHD_PARENTS_ITEMS } from "./adhd-parents";
import { ADHD_PROFESSIONALS_ITEMS } from "./adhd-professionals";

export const QUIZ_BASE = "/library/adhdquiz";
export const QUIZ_TITLE = "בחן את עצמך: הפרעת קשב, בין מיתוסים למחקר";
export const QUIZ_DISCLAIMER = "זהו שאלון ידע לימודי, לא כלי אבחון ולא ייעוץ אישי.";

export type Audience = "parents" | "professionals";

export interface QuizVersion {
  audience: Audience;
  path: string;
  breadcrumb: string;
  subtitle: string;
  opening: string;
  cardTitle: string;
  cardText: string;
  cardButton: string;
  seoTitle: string;
  seoDescription: string;
  items: QuizItem[];
  /** Links offered after the results */
  next: { href: string; label: string }[];
}

export const QUIZ_VERSIONS: Record<Audience, QuizVersion> = {
  parents: {
    audience: "parents",
    path: `${QUIZ_BASE}/parents`,
    breadcrumb: "להורים",
    subtitle: "שאלון ידע להורים",
    opening:
      "יש הרבה מידע על הפרעת קשב, ולא כולו מדויק. מה אנחנו באמת יודעים, ומה עדיין נמצא בבדיקה? ענו לפי הידע שלכם, בלי לחץ. בסוף תוכלו לקרוא את ההסברים ולגלות גם דברים שאולי יפתיעו אתכם.",
    cardTitle: "להורים",
    cardText: "20 היגדים על קשב, התנהגות, אבחון וכלים יומיומיים.",
    cardButton: "לשאלון להורים",
    seoTitle: "הפרעת קשב, מיתוסים ומחקר: שאלון ידע להורים",
    seoDescription:
      "20 היגדים על קשב, התנהגות, אבחון וכלים יומיומיים. שאלון ידע לימודי להורים, עם הסברים ומקורות מחקריים בסיום. אינו כלי אבחון.",
    items: ADHD_PARENTS_ITEMS,
    next: [
      { href: "/library/supporting-attention-at-home", label: "למאמר: עקרונות מעשיים להתנהלות בבית" },
      { href: "/model", label: "לארגז הכלים ההורי" },
    ],
  },
  professionals: {
    audience: "professionals",
    path: `${QUIZ_BASE}/professionals`,
    breadcrumb: "לאנשי מקצוע",
    subtitle: "שאלון ידע לאנשי מקצוע",
    opening:
      "כלי לרענון ידע מקצועי ולהבחנה בין ממצאים מחקריים, השערות ופרשנויות קליניות. סמנו את עמדתכם ואת מידת הביטחון בה. בתום השאלון יוצגו תשובות, מקורות ומגבלות הראיות.",
    cardTitle: "לאנשי מקצוע",
    cardText: "25 היגדים על פסיכודיאגנוסטיקה, נוירוביולוגיה, אפידמיולוגיה וטיפול. כולל מקורות והסתייגויות מחקריות.",
    cardButton: "לשאלון המקצועי",
    seoTitle: "הפרעת קשב, מיתוסים ומחקר: שאלון ידע לאנשי מקצוע",
    seoDescription:
      "25 היגדים על פסיכודיאגנוסטיקה, נוירוביולוגיה, אפידמיולוגיה וטיפול ב ADHD. שאלון לימודי לאנשי מקצוע, עם מקורות, חוזק ראיות ומגבלות. אינו מבחן מתוקף.",
    items: ADHD_PROFESSIONALS_ITEMS,
    next: [
      { href: "/research", label: "לעמוד המחקר" },
      { href: "/services#professional-training", label: "להכשרות לאנשי מקצוע" },
    ],
  },
};
