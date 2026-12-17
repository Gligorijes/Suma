"use client";

import { QuizRunner } from "@/components/quiz-runner";
import { buildSrednjaPracticeQuestions, SREDNJA_PRACTICE_QUESTIONS } from "@/lib/srednja/quiz";
import type { SrednjaQuizItem } from "@/lib/srednja/types";

/**
 * 10-question practice round for a high-school lesson: the 5 quiz items plus
 * 5 extra authored practice items, shuffled together. Best score is stored
 * under `store.practice[lessonKey]` and never touches the quiz record,
 * dashboard progress or XP.
 */
export function SrednjaPractice({ lessonKey, items }: { lessonKey: string; items: SrednjaQuizItem[] }) {
  return (
    <QuizRunner
      lessonKey={lessonKey}
      total={Math.min(SREDNJA_PRACTICE_QUESTIONS, items.length)}
      mode="practice"
      createQuestions={(seed) => buildSrednjaPracticeQuestions(lessonKey, items, seed)}
    />
  );
}
