import type { Choice, QuizItem, QuizResponses } from "./types";

export type Outcome = "sure-correct" | "sure-wrong" | "lean-correct" | "lean-wrong" | "skipped";

export const isLean = (choice?: Choice) => choice === "lean-true" || choice === "lean-false";

export function outcomeOf(item: QuizItem, choice?: Choice): Outcome {
  if (!choice) return "skipped";
  const saidTrue = choice === "true" || choice === "lean-true";
  const correct = saidTrue === item.answer;
  if (isLean(choice)) return correct ? "lean-correct" : "lean-wrong";
  return correct ? "sure-correct" : "sure-wrong";
}

/** Worth another look: mistakes, hedged answers and skipped statements */
export const isWorthReview = (o: Outcome) => o !== "sure-correct";

/** Hedging never costs or earns points; skipped statements are left out of the total. */
export function scoreQuiz(items: QuizItem[], responses: QuizResponses) {
  const counts: Record<Outcome, number> = {
    "sure-correct": 0, "sure-wrong": 0, "lean-correct": 0, "lean-wrong": 0, skipped: 0,
  };
  for (const item of items) counts[outcomeOf(item, responses[item.id]?.choice)]++;
  return {
    counts,
    answered: items.length - counts.skipped,
    correct: counts["sure-correct"] + counts["lean-correct"],
  };
}
