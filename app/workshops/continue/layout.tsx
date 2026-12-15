import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ארגז הכלים ההורי: ממשיכים לצמוח | סדנת המשך להורים",
  description:
    "סדנת המשך קבוצתית להורים שכבר עברו תהליך הדרכת הורים בהנחיית מאיה פלטי. 12 מפגשים בזום, אחת לשבועיים, בשתי קבוצות גיל.",
  alternates: { canonical: "https://www.path-ly.com/workshops/continue" },
  openGraph: {
    title: "ארגז הכלים ההורי: ממשיכים לצמוח",
    description: "סדנת המשך קבוצתית להורים בהנחיית מאיה פלטי. נפתחה רשימת התעניינות.",
    url: "https://www.path-ly.com/workshops/continue",
  },
};

export default function ContinueWorkshopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
