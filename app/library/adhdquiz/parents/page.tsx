import QuizPageShell, { quizMetadata } from "@/components/QuizPageShell";
import { QUIZ_VERSIONS } from "@/lib/quiz/versions";

const v = QUIZ_VERSIONS.parents;

export const metadata = quizMetadata(v.seoTitle, v.seoDescription, v.path);

export default function Page() {
  return <QuizPageShell audience="parents" />;
}
