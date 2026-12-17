import { assertValidQuestion } from "@/lib/engine/generator";
import { createRandomSeed, Rng } from "@/lib/engine/rng";
import type { Question } from "@/lib/engine/types";
import type { SrednjaQuizItem } from "./types";

/**
 * Quiz and practice builders for high-school lessons. Questions and their
 * solutions are authored with each lesson; every attempt shuffles the question
 * order and the choice options, and the same seed always gives the same quiz.
 * Kept separate from `@/lib/srednja` content modules so the client quiz never
 * bundles lesson text.
 */
export const SREDNJA_QUIZ_QUESTIONS = 5;
export const SREDNJA_PRACTICE_QUESTIONS = 10;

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

function buildQuestions(
  lessonKey: string,
  items: SrednjaQuizItem[],
  count: number,
  seed: number,
  label: "quiz" | "practice",
): Question[] {
  if (items.length < count) {
    throw new Error(`Srednja lesson ${lessonKey} needs at least ${count} ${label} items`);
  }
  const rng = new Rng(seed);
  const chosen = rng.shuffle(items.map((item, index) => ({ item, index }))).slice(0, count);
  return chosen.map(({ item }, questionIndex) =>
    itemToQuestion(item, rng, `${lessonKey}:${questionIndex}`),
  );
}

/** Build a fresh, shuffled 5-question quiz from a lesson's authored items. */
export function buildSrednjaQuizQuestions(
  lessonKey: string,
  items: SrednjaQuizItem[],
  seed: number = createRandomSeed(),
): Question[] {
  return buildQuestions(lessonKey, items, SREDNJA_QUIZ_QUESTIONS, seed, "quiz");
}

/** Build a shuffled 10-question practice round from the quiz + extra practice items. */
export function buildSrednjaPracticeQuestions(
  lessonKey: string,
  items: SrednjaQuizItem[],
  seed: number = createRandomSeed(),
): Question[] {
  return buildQuestions(lessonKey, items, SREDNJA_PRACTICE_QUESTIONS, seed, "practice");
}
