import { assertValidQuestion } from "@/lib/engine/generator";
import { createRandomSeed, Rng } from "@/lib/engine/rng";
import type { Question } from "@/lib/engine/types";
import type { SrednjaQuizItem } from "./types";

/**
 * Five-question quiz builder for high-school lessons. The questions and their
 * solutions are authored with each lesson; every attempt shuffles the question
 * order and the choice options, and the same seed always gives the same quiz.
 * Kept separate from `@/lib/srednja` content modules so the client quiz never
 * bundles lesson text.
 */
export const SREDNJA_QUIZ_QUESTIONS = 5;

function itemToQuestion(item: SrednjaQuizItem, rng: Rng, id: string): Question {
  const isChoice = Array.isArray(item.options) && item.options.length > 0;
  if (isChoice) {
    return assertValidQuestion({
      id,
      templateId: "srednja",
      prompt: item.prompt,
      format: "choice",
      answerKind: "choice",
      answer: item.answer,
      options: rng.shuffle(item.options ?? []),
      explanation: item.explanation,
      steps: item.steps,
    });
  }

  const kind = item.kind ?? "integer";
  const negative = item.answer.trim().startsWith("-");
  return assertValidQuestion({
    id,
    templateId: "srednja",
    prompt: item.prompt,
    format: "input",
    answerKind: kind,
    answer: item.answer,
    explanation: item.explanation,
    steps: item.steps,
    inputMode:
      kind === "integer" ? (negative ? "text" : "numeric") : kind === "decimal" ? (negative ? "text" : "decimal") : "text",
    placeholder:
      kind === "integer" ? (negative ? "−7" : "42") : kind === "decimal" ? "0,75" : negative ? "−3/4" : "3/4",
  });
}

/** Build a fresh, shuffled 5-question quiz from a lesson's authored items. */
export function buildSrednjaQuizQuestions(
  lessonKey: string,
  items: SrednjaQuizItem[],
  seed: number = createRandomSeed(),
): Question[] {
  if (items.length < SREDNJA_QUIZ_QUESTIONS) {
    throw new Error(`Srednja lesson ${lessonKey} needs at least ${SREDNJA_QUIZ_QUESTIONS} quiz items`);
  }
  const rng = new Rng(seed);
  const chosen = rng.shuffle(items.map((item, index) => ({ item, index }))).slice(0, SREDNJA_QUIZ_QUESTIONS);
  return chosen.map(({ item }, questionIndex) =>
    itemToQuestion(item, rng, `${lessonKey}:${questionIndex}`),
  );
}
