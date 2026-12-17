import { GRADES, getGradivoEntries, gradivoGradeHref } from "@/lib/gradivo";
import { getSrednjaEntries, SREDNJA_YEARS, srednjaYearHref } from "@/lib/srednja";
import type { UcenjeLevelMeta } from "./progress";

/**
 * Lightweight level/lesson metadata for the „Generalno učenje“ dashboard.
 * Kept separate from the full lesson text so the client bundle only receives
 * slugs, titles, quiz keys and hrefs — for all 8 elementary grades (88 lessons)
 * and all 4 high-school years (89 lessons).
 */
export function buildUcenjeLevelMeta(): UcenjeLevelMeta[] {
  const osnovna: UcenjeLevelMeta[] = GRADES.map((grade) => ({
    id: `osnovna-${grade.grade}`,
    stage: "osnovna",
    year: grade.grade,
    title: grade.title,
    href: gradivoGradeHref(grade.grade),
    lessons: getGradivoEntries(grade.grade).map((entry) => ({
      stage: "osnovna" as const,
      year: grade.grade,
      quizKey: `${grade.grade}/${entry.lesson.slug}`,
      slug: entry.lesson.slug,
      title: entry.lesson.title,
      href: entry.href,
    })),
  }));

  const srednja: UcenjeLevelMeta[] = SREDNJA_YEARS.map((year) => ({
    id: `srednja-${year.year}`,
    stage: "srednja",
    year: year.year,
    title: year.title,
    href: srednjaYearHref(year.year),
    lessons: getSrednjaEntries(year.year).map((entry) => ({
      stage: "srednja" as const,
      year: year.year,
      quizKey: entry.quizKey,
      slug: entry.lesson.slug,
      title: entry.lesson.title,
      href: entry.href,
    })),
  }));

  return [...osnovna, ...srednja];
}
