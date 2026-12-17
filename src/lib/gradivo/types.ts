/**
 * Gradivo — complete Serbian elementary-school math (grades 1–8).
 *
 * Every lesson is a self-contained written lesson: a kid-simple explanation
 * ("Prosto objašnjenje"), what it is for, definitions and rules, worked
 * examples with steps, common mistakes, and a short recap. Practice links
 * point at matching lessons in the game-like course.
 */

export interface GradivoNote {
  title: string;
  /** Explanation in plain Serbian. Use [[a/b]] for a stacked fraction. */
  text: string;
  /** Optional standalone formula or rule shown in a highlighted box. */
  formula?: string;
}

export interface GradivoStep {
  work: string;
  note?: string;
}

export interface GradivoExample {
  problem: string;
  steps: GradivoStep[];
  answer: string;
}

export interface GradivoPracticeLink {
  /** Lesson id from src/lib/courses.ts, e.g. "arithmetic/addition-warm-up". */
  lessonId: string;
  /** Serbian label shown next to the link. */
  label: string;
}

export interface GradivoLesson {
  slug: string;
  unitId: string;
  title: string;
  /** One sentence for cards, lists, and meta descriptions. No math markup. */
  summary: string;
  plainTalk: string;
  why: string;
  uses: string[];
  notes: GradivoNote[];
  examples: GradivoExample[];
  watchOut: string[];
  keyPoints: string[];
  practice?: GradivoPracticeLink[];
}

export interface GradivoUnit {
  id: string;
  title: string;
}

export interface GradivoGrade {
  grade: number;
  title: string;
  tagline: string;
  intro: string;
  units: GradivoUnit[];
  lessons: GradivoLesson[];
}

export interface GradivoTheme {
  accent: string;
  accentDeep: string;
  soft: string;
  mid: string;
}
