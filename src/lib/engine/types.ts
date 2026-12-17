export type QuestionFormat = "choice" | "input";

export type AnswerKind = "choice" | "integer" | "fraction" | "decimal";

export interface FractionVisual {
  kind: "bar";
  parts: number;
  filled: number;
}

export interface Question {
  /** Unique id for this generated copy, e.g. "arithmetic/addition-warm-up:3". */
  id: string;
  /** Template that produced this question. */
  templateId: string;
  /** Skill this question provides evidence for. Added by the generator from the template registry. */
  skillId?: string;
  prompt: string;
  format: QuestionFormat;
  answerKind: AnswerKind;
  /** Canonical answer. For choice questions, this is the exact option text. */
  answer: string;
  options?: string[];
  /** Short one-line takeaway shown in the feedback bar. */
  explanation: string;
  /**
   * Numbered worked solution for multi-step procedures. When present, the
   * lesson player shows the full breakdown under the question after answering.
   */
  steps?: string[];
  visual?: FractionVisual;
  inputMode?: "numeric" | "text" | "decimal";
  placeholder?: string;
  /** When true, equivalent-but-unsimplified fractions are not accepted. */
  requireSimplified?: boolean;
}

/** What a question template returns. The generator adds `id` and `templateId`. */
export type QuestionDraft = Omit<Question, "id" | "templateId">;

export type TemplateBuilder = (rng: import("./rng").Rng, format: QuestionFormat) => QuestionDraft;

export interface QuestionTemplate {
  id: string;
  /** Skill graph node assessed by this template. */
  skillId: string;
  /** Formats this template can produce. */
  formats: readonly QuestionFormat[];
  build: TemplateBuilder;
}
