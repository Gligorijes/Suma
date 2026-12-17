"use client";

import { QuizRunner } from "@/components/quiz-runner";
import { generateGradivoQuiz, gradivoQuizQuestionCount } from "@/lib/gradivo/quiz/generator";
import type { GradivoQuizPlan } from "@/lib/gradivo/quiz/types";

/**
 * „Proveri znanje“ quiz for a Gradivo lesson (grades 1–8). Each attempt builds
 * a fresh 5-question quiz from the lesson plan; the generic UI and local
 * best-score logic live in `QuizRunner`.
 */
export function GradivoQuiz({ lessonKey, plan }: { lessonKey: string; plan: GradivoQuizPlan }) {
  return (
    <QuizRunner
      lessonKey={lessonKey}
      total={gradivoQuizQuestionCount(plan)}
      mode="quiz"
      createQuestions={(seed) => generateGradivoQuiz(plan, seed, lessonKey)}
    />
  );
}
