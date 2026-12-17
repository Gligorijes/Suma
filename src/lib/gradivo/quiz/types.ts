import type { QuestionFormat, TemplateBuilder } from "@/lib/engine/types";

/**
 * Gradivo quiz engine — a separate template registry from the English course.
 *
 * Gradivo lessons (grades 1–8) each get a short "Prove your knowledge" quiz
 * generated fresh from these templates. Keeping it separate from
 * `src/lib/engine/templates.ts` means the course blueprint (28 lessons / 102
 * templates / skill graph) is untouched, while the quiz still reuses the same
 * `Question` shape, `checkAnswer`, and validation rules.
 */

export interface GradivoQuizPlanItem {
  template: string;
  format: QuestionFormat;
  count: number;
}

export interface GradivoQuizPlan {
  templates: GradivoQuizPlanItem[];
}

export interface GradivoQuizTemplate {
  id: string;
  /** Formats this template can produce. */
  formats: readonly QuestionFormat[];
  build: TemplateBuilder;
}

/** One hand-written multiple-choice fact for a pool template. */
export interface GradivoPoolItem {
  prompt: string;
  answer: string;
  wrong: string[];
  explanation: string;
  steps: string[];
  /** Number of options to show, including the answer. Defaults to 4. */
  count?: number;
}
