import type { GradivoStore } from "@/lib/gradivo/quiz/storage";

/**
 * Pure helpers for the „Generalno učenje“ dashboard. The client component
 * reads quiz records from `suma.gradivo.v1` and computes progress locally —
 * nothing is sent to a server and the course progress key is never touched.
 *
 * Levels cover the eight elementary grades ("1/slug" … "8/slug") and the four
 * high-school years ("s1/slug" … "s4/slug"). Every quiz has 5 questions.
 */

/** Every lesson quiz (Gradivo and high school) has 5 questions. */
export const QUIZ_MAX_SCORE = 5;

export type UcenjeStage = "osnovna" | "srednja";

export interface UcenjeLessonRef {
  stage: UcenjeStage;
  /** 1–8 for elementary school, 1–4 for high school. */
  year: number;
  /** Quiz-store key, e.g. "5/stepeni" or "s1/skupovi-i-operacije-sa-skupovima". */
  quizKey: string;
  slug: string;
  title: string;
  href: string;
}

export interface UcenjeLevelMeta {
  /** Unique id, e.g. "osnovna-5" or "srednja-1". */
  id: string;
  stage: UcenjeStage;
  year: number;
  title: string;
  href: string;
  lessons: UcenjeLessonRef[];
}

export interface UcenjeLevelProgress {
  id: string;
  stage: UcenjeStage;
  year: number;
  title: string;
  href: string;
  total: number;
  completed: number;
  attempts: number;
  /** Average best score (out of 5) across completed quizzes, 2 decimals; null when none. */
  averageBest: number | null;
  /** First lesson in this level without a finished quiz. */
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
  levels: UcenjeLevelProgress[];
  /** First lesson in level order without a finished quiz. */
  nextLesson: UcenjeLessonRef | null;
  /** Completed quiz with the lowest best score (< 5), if any. */
  weakestLesson: WeakLesson | null;
}

/** Quiz-store key for a lesson, e.g. ("osnovna", 5, "stepeni") → "5/stepeni". */
export function lessonKey(stage: UcenjeStage, year: number, slug: string): string {
  return stage === "srednja" ? `s${year}/${slug}` : `${year}/${slug}`;
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function computeUcenjeStats(levelMeta: UcenjeLevelMeta[], store: GradivoStore): UcenjeStats {
  let total = 0;
  let completed = 0;
  let attempts = 0;
  let bestSum = 0;
  let nextLesson: UcenjeLessonRef | null = null;
  let weakestLesson: WeakLesson | null = null;

  const levels: UcenjeLevelProgress[] = levelMeta.map((level) => {
    let levelCompleted = 0;
    let levelAttempts = 0;
    let levelBestSum = 0;
    let levelNext: UcenjeLessonRef | null = null;

    for (const lesson of level.lessons) {
      total += 1;
      const record = store.quiz[lesson.quizKey];
      const isCompleted = Boolean(record && record.attempts > 0);
      if (record) {
        attempts += record.attempts;
        levelAttempts += record.attempts;
      }
      if (isCompleted && record) {
        completed += 1;
        levelCompleted += 1;
        bestSum += record.best;
        levelBestSum += record.best;
        if (record.best < QUIZ_MAX_SCORE) {
          if (!weakestLesson || record.best < weakestLesson.best) {
            weakestLesson = { ...lesson, best: record.best };
          }
        }
      } else {
        if (!levelNext) levelNext = lesson;
        if (!nextLesson) nextLesson = lesson;
      }
    }

    return {
      id: level.id,
      stage: level.stage,
      year: level.year,
      title: level.title,
      href: level.href,
      total: level.lessons.length,
      completed: levelCompleted,
      attempts: levelAttempts,
      averageBest: levelCompleted > 0 ? round2(levelBestSum / levelCompleted) : null,
      nextLesson: levelNext,
    };
  });

  return {
    total,
    completed,
    attempts,
    averageBest: completed > 0 ? round2(bestSum / completed) : null,
    levels,
    nextLesson,
    weakestLesson,
  };
}
