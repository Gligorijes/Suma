import { describe, expect, it } from "vitest";
import { GRADIVO_QUIZ_PLANS } from "@/lib/gradivo/quiz/plans";
import { gradivoQuizQuestionCount } from "@/lib/gradivo/quiz/generator";
import {
  createEmptyGradivoStore,
  recordGradivoQuizResult,
  type GradivoStore,
} from "@/lib/gradivo/quiz/storage";
import { buildUcenjeGradeMeta } from "./meta";
import {
  computeUcenjeStats,
  lessonKey,
  QUIZ_MAX_SCORE,
  type UcenjeGradeMeta,
} from "./progress";
import {
  CORE_GOALS,
  FACULTY_TRACKS,
  HIGH_SCHOOL_LESSON_COUNT,
  HIGH_SCHOOL_MODULE_COUNT,
  HIGH_SCHOOL_YEARS,
  STUDY_METHOD,
  UCENJE_STAGES,
} from "./roadmap";

const FAKE_GRADES: UcenjeGradeMeta[] = [
  {
    grade: 1,
    title: "1. razred",
    href: "/gradivo/1",
    lessons: [
      { grade: 1, slug: "a", title: "Lekcija A", href: "/gradivo/1/a" },
      { grade: 1, slug: "b", title: "Lekcija B", href: "/gradivo/1/b" },
      { grade: 1, slug: "c", title: "Lekcija C", href: "/gradivo/1/c" },
    ],
  },
  {
    grade: 2,
    title: "2. razred",
    href: "/gradivo/2",
    lessons: [
      { grade: 2, slug: "d", title: "Lekcija D", href: "/gradivo/2/d" },
      { grade: 2, slug: "e", title: "Lekcija E", href: "/gradivo/2/e" },
    ],
  },
];

describe("Generalno učenje roadmap", () => {
  it("defines three stages, four high-school years, faculty tracks and the study loop", () => {
    expect(UCENJE_STAGES.map((stage) => stage.id)).toEqual(["osnovna", "srednja", "prijemni"]);
    expect(UCENJE_STAGES[0].status).toBe("available");
    expect(UCENJE_STAGES[1].status).toBe("planned");
    expect(UCENJE_STAGES[2].status).toBe("planned");

    expect(HIGH_SCHOOL_YEARS.map((year) => year.year)).toEqual([1, 2, 3, 4]);
    const moduleIds = new Set<string>();
    const lessonTitles = new Set<string>();
    for (const year of HIGH_SCHOOL_YEARS) {
      expect(year.title).toContain(`${year.year}. razred`);
      expect(year.tagline.length).toBeGreaterThan(30);
      expect(year.modules.length).toBeGreaterThanOrEqual(4);
      for (const unit of year.modules) {
        expect(unit.id).toMatch(/^s[1-4]-[a-z0-9-]+$/);
        expect(moduleIds.has(unit.id), `duplicate module id ${unit.id}`).toBe(false);
        moduleIds.add(unit.id);
        expect(unit.summary.length).toBeGreaterThan(30);
        expect(unit.lessons.length).toBeGreaterThanOrEqual(4);
        for (const lesson of unit.lessons) {
          expect(lesson.trim().length).toBeGreaterThan(5);
          expect(lessonTitles.has(`${unit.id}:${lesson}`)).toBe(false);
          lessonTitles.add(`${unit.id}:${lesson}`);
        }
      }
    }
    expect(moduleIds.size).toBe(19);
    expect(HIGH_SCHOOL_MODULE_COUNT).toBe(19);
    expect(HIGH_SCHOOL_LESSON_COUNT).toBe(89);
    expect(lessonTitles.size).toBe(89);

    expect(FACULTY_TRACKS.map((track) => track.id)).toEqual(["ftn", "pmf"]);
    for (const track of FACULTY_TRACKS) {
      expect(track.name.length).toBeGreaterThan(10);
      expect(track.description.length).toBeGreaterThan(60);
      expect(track.examFocus.length).toBeGreaterThanOrEqual(4);
      expect(track.goals.length).toBeGreaterThanOrEqual(4);
      for (const item of [...track.examFocus, ...track.goals]) expect(item.trim().length).toBeGreaterThan(10);
    }
    expect(CORE_GOALS.length).toBeGreaterThanOrEqual(5);
    expect(STUDY_METHOD.map((step) => step.number)).toEqual(["01", "02", "03", "04", "05"]);
    for (const step of STUDY_METHOD) {
      expect(step.title.length).toBeGreaterThan(3);
      expect(step.text.length).toBeGreaterThan(50);
    }
  });

  it("contains no placeholder or broken text", () => {
    const haystack = JSON.stringify({
      UCENJE_STAGES,
      HIGH_SCHOOL_YEARS,
      FACULTY_TRACKS,
      CORE_GOALS,
      STUDY_METHOD,
    });
    expect(haystack).not.toMatch(/TODO|undefined|NaN|\uFFFD/);
  });
});

describe("Generalno učenje progress", () => {
  it("tracks completed quizzes, best-score average, attempts and the next lesson", () => {
    const empty = createEmptyGradivoStore();
    const start = computeUcenjeStats(FAKE_GRADES, empty);
    expect(start).toMatchObject({
      total: 5,
      completed: 0,
      attempts: 0,
      averageBest: null,
      nextLesson: { grade: 1, slug: "a" },
      weakestLesson: null,
    });
    expect(start.grades.every((grade) => grade.averageBest === null && grade.completed === 0)).toBe(true);

    let store = createEmptyGradivoStore();
    store = recordGradivoQuizResult(store, lessonKey(1, "a"), 4, 5);
    store = recordGradivoQuizResult(store, lessonKey(1, "b"), 5, 5);
    store = recordGradivoQuizResult(store, lessonKey(2, "d"), 2, 5);
    const partial = computeUcenjeStats(FAKE_GRADES, store);
    expect(partial.total).toBe(5);
    expect(partial.completed).toBe(3);
    expect(partial.attempts).toBe(3);
    expect(partial.averageBest).toBeCloseTo(3.67, 2);
    expect(partial.nextLesson).toEqual({ grade: 1, slug: "c", title: "Lekcija C", href: "/gradivo/1/c" });
    expect(partial.weakestLesson).toMatchObject({ grade: 2, slug: "d", best: 2 });
    expect(partial.grades[0]).toMatchObject({
      grade: 1,
      total: 3,
      completed: 2,
      attempts: 2,
      nextLesson: { slug: "c" },
    });
    expect(partial.grades[0].averageBest).toBe(4.5);
    expect(partial.grades[1]).toMatchObject({ grade: 2, total: 2, completed: 1, nextLesson: { slug: "e" } });

    // Replays increase attempts but keep the best score.
    store = recordGradivoQuizResult(store, lessonKey(1, "a"), 5, 5);
    store = recordGradivoQuizResult(store, lessonKey(1, "a"), 1, 5);
    const replayed = computeUcenjeStats(FAKE_GRADES, store);
    expect(replayed.attempts).toBe(5);
    expect(replayed.completed).toBe(3);
    expect(replayed.grades[0].attempts).toBe(4);
    expect(replayed.grades[0].averageBest).toBe(5);
    expect(replayed.weakestLesson).toMatchObject({ grade: 2, slug: "d", best: 2 });
  });

  it("handles unfinished records, full completion and a perfect run", () => {
    const storeWithZeroAttempts: GradivoStore = {
      version: 1,
      read: [],
      quiz: { "1/a": { best: 3, attempts: 0 } },
    };
    const zero = computeUcenjeStats(FAKE_GRADES, storeWithZeroAttempts);
    expect(zero.completed).toBe(0);
    expect(zero.attempts).toBe(0);
    expect(zero.averageBest).toBeNull();
    expect(zero.nextLesson).toMatchObject({ slug: "a" });

    let store = createEmptyGradivoStore();
    for (const grade of FAKE_GRADES) {
      for (const lesson of grade.lessons) {
        store = recordGradivoQuizResult(store, lessonKey(grade.grade, lesson.slug), QUIZ_MAX_SCORE, QUIZ_MAX_SCORE);
      }
    }
    const perfect = computeUcenjeStats(FAKE_GRADES, store);
    expect(perfect.completed).toBe(5);
    expect(perfect.nextLesson).toBeNull();
    expect(perfect.weakestLesson).toBeNull();
    expect(perfect.averageBest).toBe(5);
    expect(perfect.grades.every((grade) => grade.nextLesson === null)).toBe(true);

    // Replaying a finished lesson with a lower score keeps the best score at 5.
    const replayed = computeUcenjeStats(FAKE_GRADES, recordGradivoQuizResult(store, lessonKey(2, "e"), 4, 5));
    expect(replayed.completed).toBe(5);
    expect(replayed.nextLesson).toBeNull();
    expect(replayed.weakestLesson).toBeNull();
    expect(replayed.grades[1].averageBest).toBe(5);

    let almostStore = createEmptyGradivoStore();
    for (const grade of FAKE_GRADES) {
      for (const lesson of grade.lessons) {
        const score = grade.grade === 2 && lesson.slug === "e" ? 4 : QUIZ_MAX_SCORE;
        almostStore = recordGradivoQuizResult(almostStore, lessonKey(grade.grade, lesson.slug), score, QUIZ_MAX_SCORE);
      }
    }
    const almost = computeUcenjeStats(FAKE_GRADES, almostStore);
    expect(almost.completed).toBe(5);
    expect(almost.nextLesson).toBeNull();
    expect(almost.weakestLesson).toMatchObject({ grade: 2, slug: "e", best: 4 });
    expect(almost.grades[1].averageBest).toBe(4.5);
  });
});

describe("Generalno učenje metadata for the real Gradivo", () => {
  it("covers all 8 grades / 88 lessons and matches the 5-question quiz plans", () => {
    const meta = buildUcenjeGradeMeta();
    expect(meta.map((grade) => grade.grade)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    const lessons = meta.flatMap((grade) => grade.lessons);
    expect(lessons).toHaveLength(88);
    expect(lessons[0]).toEqual({
      grade: 1,
      slug: "odnosi-u-prostoru",
      title: "Predmeti, bića i odnosi",
      href: "/gradivo/1/odnosi-u-prostoru",
    });
    for (const lesson of lessons) {
      const plan = GRADIVO_QUIZ_PLANS[lessonKey(lesson.grade, lesson.slug)];
      expect(plan, `missing quiz plan for ${lesson.grade}/${lesson.slug}`).toBeDefined();
      expect(gradivoQuizQuestionCount(plan)).toBe(QUIZ_MAX_SCORE);
      expect(lesson.href).toBe(`/gradivo/${lesson.grade}/${lesson.slug}`);
    }

    const start = computeUcenjeStats(meta, createEmptyGradivoStore());
    expect(start.total).toBe(88);
    expect(start.nextLesson?.href).toBe("/gradivo/1/odnosi-u-prostoru");

    const afterOne = computeUcenjeStats(
      meta,
      recordGradivoQuizResult(createEmptyGradivoStore(), "1/odnosi-u-prostoru", 5, 5),
    );
    expect(afterOne.completed).toBe(1);
    expect(afterOne.nextLesson?.href).toBe("/gradivo/1/skupovi");
    expect(afterOne.weakestLesson).toBeNull();
  });
});
