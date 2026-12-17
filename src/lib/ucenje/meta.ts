import { GRADES, getGradivoEntries, gradivoGradeHref } from "@/lib/gradivo";
import type { UcenjeGradeMeta } from "./progress";

/**
 * Lightweight grade/lesson metadata for the „Generalno učenje“ dashboard.
 * Kept separate from the full Gradivo lesson text so the client bundle only
 * receives slugs, titles and hrefs.
 */
export function buildUcenjeGradeMeta(): UcenjeGradeMeta[] {
  return GRADES.map((grade) => ({
    grade: grade.grade,
    title: grade.title,
    href: gradivoGradeHref(grade.grade),
    lessons: getGradivoEntries(grade.grade).map((entry) => ({
      grade: grade.grade,
      slug: entry.lesson.slug,
      title: entry.lesson.title,
      href: entry.href,
    })),
  }));
}
