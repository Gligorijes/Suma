"use client";

import { QuizRunner } from "@/components/quiz-runner";
import {
  GRADIVO_PRACTICE_QUESTIONS_PER_LESSON,
  generateGradivoPracticeQuiz,
} from "@/lib/gradivo/quiz/generator";
import type { GradivoQuizPlan } from "@/lib/gradivo/quiz/types";

/**
 * 10-question practice round for a Gradivo lesson. Uses the lesson quiz plan
 * doubled (fresh numbers every round), stores its best score under
 * `store.practice[lessonKey]` and never touches the 5-question quiz record,
 * dashboard progress or XP.
 */
export function GradivoPractice({ lessonKey, plan }: { lessonKey: string; plan: GradivoQuizPlan }) {
  return (
    <QuizRunner
      lessonKey={lessonKey}
      total={GRADIVO_PRACTICE_QUESTIONS_PER_LESSON}
      mode="practice"
      createQuestions={(seed) => generateGradivoPracticeQuiz(plan, seed, lessonKey)}
    />
  );
}
