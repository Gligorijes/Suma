import type { GradivoLesson, GradivoUnit } from "@/lib/gradivo/types";

/**
 * „Srednja škola“ — complete Serbian high-school mathematics (grades 1–4).
 *
 * Lessons reuse the exact `GradivoLesson` shape and renderer as grades 1–8,
 * but live in their own module/route tree (`/ucenje/srednja-skola/...`) so the
 * tested elementary-school dataset (`GRADES`, 88 lessons) stays untouched.
 *
 * Each high-school lesson carries its own five-question „Proveri znanje“ quiz
 * (`quiz`). The quiz is stored in the same local `suma.gradivo.v1` store under
 * the key `s<year>/<slug>` (for example `s1/skupovi-i-operacije-sa-skupovima`).
 */

export type SrednjaInputKind = "integer" | "decimal" | "fraction";

export interface SrednjaQuizItem {
  prompt: string;
  /**
   * Canonical answer. For choice questions it must be one of `options`.
   * For input questions use ASCII digits: "42", "-5", "0.75", "3/4".
   */
  answer: string;
  /**
   * Choice options (exactly 4, unique, including the answer). Omit for typed
   * input questions and set `kind` instead.
   */
  options?: string[];
  /** Typed input kind. Must be omitted when `options` are provided. */
  kind?: SrednjaInputKind;
  explanation: string;
  /** At least two worked steps, shown under „Korak po korak“. */
  steps: [string, string, ...string[]];
}

export interface SrednjaLesson extends GradivoLesson {
  /** Five „Proveri znanje“ questions for this lesson. */
  quiz: SrednjaQuizItem[];
}

export interface SrednjaYear {
  year: 1 | 2 | 3 | 4;
  /** e.g. "1. razred srednje škole" */
  title: string;
  tagline: string;
  intro: string;
  units: GradivoUnit[];
  lessons: SrednjaLesson[];
}

export interface SrednjaLessonEntry {
  year: SrednjaYear;
  unit: GradivoUnit;
  lesson: SrednjaLesson;
  /** Zero-based position inside the year. */
  indexInYear: number;
  /** One-based lesson number inside the year. */
  numberInYear: number;
  /** Quiz store key shaped "s1/slug" … "s4/slug". */
  quizKey: string;
  href: string;
  /** 5 extra practice questions for this lesson (combined with quiz into a 10-question practice round). */
  practice: SrednjaQuizItem[];
}

export interface SrednjaLessonContext extends SrednjaLessonEntry {
  previous: SrednjaLessonEntry | null;
  next: SrednjaLessonEntry | null;
}
