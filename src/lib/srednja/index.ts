import type { GradivoTheme, GradivoUnit } from "@/lib/gradivo/types";
import type {
  SrednjaLesson,
  SrednjaLessonContext,
  SrednjaLessonEntry,
  SrednjaQuizItem,
  SrednjaYear,
} from "./types";
import { year1 } from "./year1";
import { year2 } from "./year2";
import { year3 } from "./year3";
import { year4 } from "./year4";
import { getSrednjaPractice } from "./practice";

export * from "./types";
export {
  SREDNJA_PRACTICE_ITEM_COUNT,
  SREDNJA_PRACTICE_BY_YEAR,
  getSrednjaPractice,
} from "./practice";
export { stripGradivoMarkup } from "@/lib/gradivo";

/** All four high-school years, in order. */
export const SREDNJA_YEARS: SrednjaYear[] = [year1, year2, year3, year4];

/** Year accent colours, tuned to sit next to the eight Gradivo grade colours. */
export const SREDNJA_THEMES: Record<number, GradivoTheme> = {
  1: { accent: "#2847E0", accentDeep: "#1B31A6", soft: "#DCE4FF", mid: "#9FB3FF" },
  2: { accent: "#7A4DE8", accentDeep: "#5330B0", soft: "#E9E1FF", mid: "#C6B4FF" },
  3: { accent: "#C43D7C", accentDeep: "#8C2456", soft: "#FCE0EC", mid: "#F5A9C8" },
  4: { accent: "#0E8A6B", accentDeep: "#0A6350", soft: "#D6F2E5", mid: "#8FDCC2" },
};

export function srednjaYearHref(year: number): string {
  return `/ucenje/srednja-skola/${year}`;
}

export function srednjaLessonHref(year: number, slug: string): string {
  return `/ucenje/srednja-skola/${year}/${slug}`;
}

/** Quiz-store key for a high-school lesson, e.g. "s1/skupovi-i-operacije-sa-skupovima". */
export function srednjaQuizKey(year: number, slug: string): string {
  return `s${year}/${slug}`;
}

function unitForLesson(year: SrednjaYear, lesson: SrednjaLesson): GradivoUnit {
  const unit = year.units.find((item) => item.id === lesson.unitId);
  if (!unit) {
    throw new Error(`Srednja lesson ${year.year}/${lesson.slug} references unknown unit ${lesson.unitId}`);
  }
  return unit;
}

const entriesByYear = new Map<number, SrednjaLessonEntry[]>();

for (const year of SREDNJA_YEARS) {
  const entries: SrednjaLessonEntry[] = year.lessons.map((lesson, index) => ({
    year,
    unit: unitForLesson(year, lesson),
    lesson,
    indexInYear: index,
    numberInYear: index + 1,
    quizKey: srednjaQuizKey(year.year, lesson.slug),
    href: srednjaLessonHref(year.year, lesson.slug),
    practice: getSrednjaPractice(year.year, lesson.slug),
  }));
  entriesByYear.set(year.year, entries);
}

export const ALL_SREDNJA_LESSONS: SrednjaLessonEntry[] = SREDNJA_YEARS.flatMap(
  (year) => entriesByYear.get(year.year) ?? [],
);

export const SREDNJA_LESSON_COUNT = ALL_SREDNJA_LESSONS.length;
export const SREDNJA_MODULE_COUNT = SREDNJA_YEARS.reduce((sum, year) => sum + year.units.length, 0);
export const SREDNJA_QUIZ_ITEM_COUNT = ALL_SREDNJA_LESSONS.reduce(
  (sum, entry) => sum + entry.lesson.quiz.length,
  0,
);

export function getSrednjaYear(year: number): SrednjaYear | undefined {
  return SREDNJA_YEARS.find((item) => item.year === year);
}

export function getSrednjaEntries(year: number): SrednjaLessonEntry[] {
  return entriesByYear.get(year) ?? [];
}

export function getSrednjaLessonContext(yearNumber: number, slug: string): SrednjaLessonContext | undefined {
  const entries = entriesByYear.get(yearNumber);
  if (!entries) return undefined;
  const index = entries.findIndex((entry) => entry.lesson.slug === slug);
  if (index < 0) return undefined;
  return {
    ...entries[index],
    previous: index > 0 ? entries[index - 1] : null,
    next: index < entries.length - 1 ? entries[index + 1] : null,
  };
}

export function getSrednjaTheme(year: number): GradivoTheme {
  return SREDNJA_THEMES[year] ?? SREDNJA_THEMES[1];
}

/** Total quiz items for one lesson (always 5 when the dataset is valid). */
export function srednjaQuizCount(lesson: SrednjaLesson): number {
  return lesson.quiz.length;
}

/** Type guard re-exported for pages that accept raw quiz items. */
export type { SrednjaQuizItem };
