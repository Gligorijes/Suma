import type { GradivoStore } from "@/lib/gradivo/quiz/storage";

/**
 * Pure helpers for the „Generalno učenje“ dashboard. The client component
 * reads quiz records from `suma.gradivo.v1` and computes progress locally —
 * nothing is sent to a server and the course progress key is never touched.
 */

/** Every Gradivo lesson quiz has 5 questions (see GRADIVO_QUIZ_QUESTIONS_PER_LESSON). */
export const QUIZ_MAX_SCORE = 5;

export interface UcenjeLessonRef {
  grade: number;
  slug: string;
  title: string;
  href: string;
}

export interface UcenjeGradeMeta {
  grade: number;
  title: string;
  href: string;
  lessons: UcenjeLessonRef[];
}

export interface UcenjeGradeProgress {
  grade: number;
  title: string;
  href: string;
  total: number;
  completed: number;
  attempts: number;
  /** Average best score (out of 5) across completed quizzes, 2 decimals; null when none. */
  averageBest: number | null;
  /** First lesson in this grade without a finished quiz. */
  nextLesson: UcenjeLessonRef | null;
}

export interface WeakLesson extends UcenjeLessonRef {
  best: number;
}

export interface UcenjeStats {
  total: number;
  completed: number;
  attempts: number;
  averageBest: number | null;
  grades: UcenjeGradeProgress[];
  /** First lesson in grade order without a finished quiz. */
  nextLesson: UcenjeLessonRef | null;
  /** Completed quiz with the lowest best score (< 5), if any. */
  weakestLesson: WeakLesson | null;
}

export function lessonKey(grade: number, slug: string): string {
  return `${grade}/${slug}`;
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function computeUcenjeStats(gradeMeta: UcenjeGradeMeta[], store: GradivoStore): UcenjeStats {
  let total = 0;
  let completed = 0;
  let attempts = 0;
  let bestSum = 0;
  let nextLesson: UcenjeLessonRef | null = null;
  let weakestLesson: WeakLesson | null = null;

  const grades: UcenjeGradeProgress[] = gradeMeta.map((grade) => {
    let gradeCompleted = 0;
    let gradeAttempts = 0;
    let gradeBestSum = 0;
    let gradeNext: UcenjeLessonRef | null = null;

    for (const lesson of grade.lessons) {
      total += 1;
      const record = store.quiz[lessonKey(grade.grade, lesson.slug)];
      const isCompleted = Boolean(record && record.attempts > 0);
      if (record) {
        attempts += record.attempts;
        gradeAttempts += record.attempts;
      }
      if (isCompleted && record) {
        completed += 1;
        gradeCompleted += 1;
        bestSum += record.best;
        gradeBestSum += record.best;
        if (record.best < QUIZ_MAX_SCORE) {
          if (!weakestLesson || record.best < weakestLesson.best) {
            weakestLesson = { ...lesson, best: record.best };
          }
        }
      } else {
        if (!gradeNext) gradeNext = lesson;
        if (!nextLesson) nextLesson = lesson;
      }
    }

    return {
      grade: grade.grade,
      title: grade.title,
      href: grade.href,
      total: grade.lessons.length,
      completed: gradeCompleted,
      attempts: gradeAttempts,
      averageBest: gradeCompleted > 0 ? round2(gradeBestSum / gradeCompleted) : null,
      nextLesson: gradeNext,
    };
  });

  return {
    total,
    completed,
    attempts,
    averageBest: completed > 0 ? round2(bestSum / completed) : null,
    grades,
    nextLesson,
    weakestLesson,
  };
}
