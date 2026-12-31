export interface QuizSource {
  label: string;
  url: string;
  /** ISO date on which the source content was checked, or null if still pending */
  checked: string | null;
}

export interface QuizItem {
  id: string;
  statement: string;
  answer: boolean;
  explanation: string;
  /** Qualitative strength of evidence (professionals version only) */
  evidence?: string;
  sourceIds: string[];
}

/** The four answers: two confident, two hedged ("not sure, leaning to…") */
export type Choice = "true" | "false" | "lean-true" | "lean-false";

export interface QuizResponse {
  choice?: Choice;
  note?: string;
}

/** Keyed by QuizItem.id. Lives in component state only: never stored or sent. */
export type QuizResponses = Record<string, QuizResponse>;
