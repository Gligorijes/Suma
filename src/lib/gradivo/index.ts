import { grade1 } from "./grade1";
import { grade2 } from "./grade2";
import { grade3 } from "./grade3";
import { grade4 } from "./grade4";
import { grade5 } from "./grade5";
import { grade6 } from "./grade6";
import { grade7 } from "./grade7";
import { grade8 } from "./grade8";
import type {
  GradivoGrade,
  GradivoLesson,
  GradivoTheme,
  GradivoUnit,
} from "./types";

export * from "./types";

export const GRADES: GradivoGrade[] = [
  grade1,
  grade2,
  grade3,
  grade4,
  grade5,
  grade6,
  grade7,
  grade8,
];

export const GRADIVO_THEMES: Record<number, GradivoTheme> = {
  1: { accent: "#D98A00", accentDeep: "#875400", soft: "#FFF0C8", mid: "#FFD776" },
  2: { accent: "#EE5B38", accentDeep: "#B83A1E", soft: "#FFE2D8", mid: "#FFB59F" },
  3: { accent: "#2847E0", accentDeep: "#1B31A6", soft: "#DCE4FF", mid: "#9FB3FF" },
  4: { accent: "#0E8A6B", accentDeep: "#0A6350", soft: "#D6F2E5", mid: "#8FDCC2" },
  5: { accent: "#7A4DE8", accentDeep: "#5330B0", soft: "#E9E1FF", mid: "#C6B4FF" },
  6: { accent: "#C43D7C", accentDeep: "#8C2456", soft: "#FCE0EC", mid: "#F5A9C8" },
  7: { accent: "#0E7DA8", accentDeep: "#0A5878", soft: "#D9EEF8", mid: "#96D3EC" },
  8: { accent: "#4E8B1F", accentDeep: "#355F14", soft: "#E4F2D2", mid: "#B9DE8C" },
};

export interface GradivoLessonEntry {
  grade: GradivoGrade;
  unit: GradivoUnit;
  lesson: GradivoLesson;
  /** Zero-based position inside the grade. */
  indexInGrade: number;
  /** One-based lesson number inside the grade. */
  numberInGrade: number;
  href: string;
}

export interface GradivoLessonContext extends GradivoLessonEntry {
  previous: GradivoLessonEntry | null;
  next: GradivoLessonEntry | null;
}

function unitForLesson(grade: GradivoGrade, lesson: GradivoLesson): GradivoUnit {
  const unit = grade.units.find((item) => item.id === lesson.unitId);
  if (!unit) {
    throw new Error(`Gradivo lesson ${grade.grade}/${lesson.slug} references unknown unit ${lesson.unitId}`);
  }
  return unit;
}

export function gradivoGradeHref(grade: number): string {
  return `/gradivo/${grade}`;
}

export function gradivoLessonHref(grade: number, slug: string): string {
  return `/gradivo/${grade}/${slug}`;
}

const entriesByGrade = new Map<number, GradivoLessonEntry[]>();

for (const grade of GRADES) {
  const entries: GradivoLessonEntry[] = grade.lessons.map((lesson, index) => ({
    grade,
    unit: unitForLesson(grade, lesson),
    lesson,
    indexInGrade: index,
    numberInGrade: index + 1,
    href: gradivoLessonHref(grade.grade, lesson.slug),
  }));
  entriesByGrade.set(grade.grade, entries);
}

export const ALL_GRADIVO_LESSONS: GradivoLessonEntry[] = GRADES.flatMap(
  (grade) => entriesByGrade.get(grade.grade) ?? [],
);

export const GRADIVO_LESSON_COUNT = ALL_GRADIVO_LESSONS.length;
export const GRADIVO_UNIT_COUNT = GRADES.reduce((sum, grade) => sum + grade.units.length, 0);

export function getGradivoGrade(grade: number): GradivoGrade | undefined {
  return GRADES.find((item) => item.grade === grade);
}

export function getGradivoEntries(grade: number): GradivoLessonEntry[] {
  return entriesByGrade.get(grade) ?? [];
}

export function getGradivoLessonContext(
  gradeNumber: number,
  slug: string,
): GradivoLessonContext | undefined {
  const entries = entriesByGrade.get(gradeNumber);
  if (!entries) return undefined;
  const index = entries.findIndex((entry) => entry.lesson.slug === slug);
  if (index < 0) return undefined;
  return {
    ...entries[index],
    previous: index > 0 ? entries[index - 1] : null,
    next: index < entries.length - 1 ? entries[index + 1] : null,
  };
}

export function getGradeTheme(grade: number): GradivoTheme {
  return GRADIVO_THEMES[grade] ?? GRADIVO_THEMES[1];
}

/** Remove the [[a/b]] stacked-fraction markers for plain-text contexts such as meta tags. */
export function stripGradivoMarkup(text: string): string {
  return text.replace(/\[\[([^\]/]+)\/([^\]]+)\]\]/g, "$1/$2").replace(/\s+/g, " ").trim();
}
