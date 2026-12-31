import Link from "next/link";
import type { Metadata } from "next";
import KnowledgeQuiz from "@/components/KnowledgeQuiz";
import { QUIZ_BASE, QUIZ_TITLE, QUIZ_VERSIONS, type Audience } from "@/lib/quiz/versions";
import { ADHD_FRAMEWORK_SOURCE_IDS, ADHD_SOURCES } from "@/lib/quiz/adhd-sources";

const SITE = "https://www.path-ly.com";

export function quizMetadata(title: string, description: string, path: string): Metadata {
  const url = `${SITE}${path}`;
  return {
    // absolute: the site-wide title template contains a dash
    title: { absolute: `${title} | מאיה פלטי` },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", locale: "he_IL" },
    twitter: { card: "summary", title, description },
  };
}

/** Educational content only: no FAQ or quiz schema, so answers are never exposed to search engines. */
export function QuizJsonLd({ name, description, path, audience }: { name: string; description: string; path: string; audience?: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name,
    description,
    url: `${SITE}${path}`,
    inLanguage: "he-IL",
    learningResourceType: "שאלון ידע לימודי",
    isAccessibleForFree: true,
    ...(audience && { audience: { "@type": "Audience", audienceType: audience } }),
    publisher: { "@type": "Organization", name: "PATH-LY", url: SITE },
    isPartOf: { "@type": "CreativeWork", name: "הספרייה", url: `${SITE}/library` },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}

export function QuizBreadcrumb({ current }: { current?: string }) {
  return (
    <nav aria-label="breadcrumb" className="kq-breadcrumb">
      <Link href="/">בית</Link>
      {" / "}
      <Link href="/library">הספרייה</Link>
      {" / "}
      {current ? (
        <>
          <Link href={QUIZ_BASE}>שאלון הפרעת קשב</Link>
          {" / "}
          <span aria-current="page">{current}</span>
        </>
      ) : (
        <span aria-current="page">שאלון הפרעת קשב</span>
      )}
    </nav>
  );
}

export default function QuizPageShell({ audience }: { audience: Audience }) {
  const v = QUIZ_VERSIONS[audience];
  return (
    <>
      <QuizJsonLd name={v.seoTitle} description={v.seoDescription} path={v.path} audience={v.breadcrumb} />
      <section className="kq-hero">
        <div className="kq-hero-inner">
          <QuizBreadcrumb current={v.breadcrumb} />
          <h1 className="kq-h1">{QUIZ_TITLE}</h1>
          <p className="kq-subtitle">{v.subtitle}</p>
        </div>
      </section>
      <section className="kq-section">
        <KnowledgeQuiz
          audience={audience}
          items={v.items}
          opening={v.opening}
          path={v.path}
          next={v.next}
          sources={ADHD_SOURCES}
          frameworkSourceIds={audience === "professionals" ? ADHD_FRAMEWORK_SOURCE_IDS : []}
        />
      </section>
    </>
  );
}
