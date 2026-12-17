"use client";

import { QuizRunner } from "@/components/quiz-runner";
import { buildSrednjaQuizQuestions, SREDNJA_QUIZ_QUESTIONS } from "@/lib/srednja/quiz";
import type { SrednjaQuizItem } from "@/lib/srednja/types";

/**
 * „Proveri znanje“ quiz for a high-school lesson. Receives the five authored
 * items from the server page and shuffles their order and options on every
 * attempt; progress is saved under `s<year>/<slug>` in `suma.gradivo.v1`.
 */
export function SrednjaQuiz({ lessonKey, items }: { lessonKey: string; items: SrednjaQuizItem[] }) {
  return (
    <QuizRunner
      lessonKey={lessonKey}
      total={Math.min(SREDNJA_QUIZ_QUESTIONS, items.length)}
      mode="quiz"
      createQuestions={(seed) => buildSrednjaQuizQuestions(lessonKey, items, seed)}
    />
  );
}
