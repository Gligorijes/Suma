import { describe, expect, it } from "vitest";
import {
  createEmptyGradivoStore,
  recordGradivoQuizResult,
  type GradivoStore,
} from "@/lib/gradivo/quiz/storage";
import { buildUcenjeLevelMeta } from "./meta";
import {
  computeUcenjeStats,
  QUIZ_MAX_SCORE,
  type UcenjeLevelMeta,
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

const FAKE_LEVELS: UcenjeLevelMeta[] = [
  {
    id: "osnovna-1",
    stage: "osnovna",
    year: 1,
    title: "1. razred",
    href: "/gradivo/1",
    lessons: [
      { stage: "osnovna", year: 1, quizKey: "1/a", slug: "a", title: "Lekcija A", href: "/gradivo/1/a" },
      { stage: "osnovna", year: 1, quizKey: "1/b", slug: "b", title: "Lekcija B", href: "/gradivo/1/b" },
      { stage: "osnovna", year: 1, quizKey: "1/c", slug: "c", title: "Lekcija C", href: "/gradivo/1/c" },
    ],
  },
  {
    id: "osnovna-2",
    stage: "osnovna",
    year: 2,
    title: "2. razred",
    href: "/gradivo/2",
    lessons: [
      { stage: "osnovna", year: 2, quizKey: "2/d", slug: "d", title: "Lekcija D", href: "/gradivo/2/d" },
      { stage: "osnovna", year: 2, quizKey: "2/e", slug: "e", title: "Lekcija E", href: "/gradivo/2/e" },
    ],
  },
  {
    id: "srednja-1",
    stage: "srednja",
    year: 1,
    title: "1. razred srednje škole",
    href: "/ucenje/srednja-skola/1",
    lessons: [
      {
        stage: "srednja",
        year: 1,
        quizKey: "s1/f",
        slug: "f",
        title: "Lekcija F",
        href: "/ucenje/srednja-skola/1/f",
      },
      {
        stage: "srednja",
        year: 1,
        quizKey: "s1/g",
        slug: "g",
        title: "Lekcija G",
        href: "/ucenje/srednja-skola/1/g",
      },
    ],
  },
  {
    id: "srednja-2",
    stage: "srednja",
    year: 2,
    title: "2. razred srednje škole",
    href: "/ucenje/srednja-skola/2",
    lessons: [
      {
        stage: "srednja",
        year: 2,
        quizKey: "s2/h",
        slug: "h",
        title: "Lekcija H",
        href: "/ucenje/srednja-skola/2/h",
      },
    ],
  },
];

const FAKE_KEYS = FAKE_LEVELS.flatMap((level) => level.lessons.map((lesson) => lesson.quizKey));

describe("Generalno učenje roadmap", () => {
  it("defines three stages, four high-school years, faculty tracks and the study loop", () => {
    expect(UCENJE_STAGES.map((stage) => stage.id)).toEqual(["osnovna", "srednja", "prijemni"]);
    expect(UCENJE_STAGES.map((stage) => stage.status)).toEqual(["available", "available", "available"]);
    expect(UCENJE_STAGES.map((stage) => stage.statusLabel)).toEqual(["Dostupno", "Dostupno", "Dostupno"]);
    expect(UCENJE_STAGES[1].range).toBe("1–4. razred");
    expect(UCENJE_STAGES[1].summary).toContain("89 lekcija");
    expect(UCENJE_STAGES[0].summary).toContain("88");
    expect(UCENJE_STAGES[2].summary).toContain("40 prijemnih zadataka");
    expect(UCENJE_STAGES[2].summary).toContain("3 simulacije");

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
  it("tracks completed quizzes across elementary and high-school levels", () => {
    const empty = createEmptyGradivoStore();
    const start = computeUcenjeStats(FAKE_LEVELS, empty);
    expect(start).toMatchObject({
      total: 8,
      completed: 0,
      attempts: 0,
      averageBest: null,
      weakestLesson: null,
    });
    expect(start.nextLesson).toEqual(FAKE_LEVELS[0].lessons[0]);
    expect(start.levels.map((level) => level.id)).toEqual([
      "osnovna-1",
      "osnovna-2",
      "srednja-1",
      "srednja-2",
    ]);
    expect(start.levels.every((level) => level.averageBest === null && level.completed === 0)).toBe(true);

    let store = createEmptyGradivoStore();
    store = recordGradivoQuizResult(store, "1/a", 4, 5);
    store = recordGradivoQuizResult(store, "1/b", 5, 5);
    store = recordGradivoQuizResult(store, "2/d", 2, 5);
    store = recordGradivoQuizResult(store, "s1/f", 3, 5);
    const partial = computeUcenjeStats(FAKE_LEVELS, store);
    expect(partial.total).toBe(8);
    expect(partial.completed).toBe(4);
    expect(partial.attempts).toBe(4);
    expect(partial.averageBest).toBe(3.5);
    expect(partial.nextLesson).toEqual(FAKE_LEVELS[0].lessons[2]);
    expect(partial.weakestLesson).toMatchObject({ stage: "osnovna", quizKey: "2/d", best: 2 });
    expect(partial.levels[0]).toMatchObject({
      id: "osnovna-1",
      stage: "osnovna",
      year: 1,
      total: 3,
      completed: 2,
      attempts: 2,
      nextLesson: { slug: "c" },
    });
    expect(partial.levels[0].averageBest).toBe(4.5);
    expect(partial.levels[1]).toMatchObject({ id: "osnovna-2", total: 2, completed: 1, nextLesson: { slug: "e" } });
    expect(partial.levels[2]).toMatchObject({
      id: "srednja-1",
      stage: "srednja",
      total: 2,
      completed: 1,
      attempts: 1,
      averageBest: 3,
      nextLesson: { slug: "g" },
    });
    expect(partial.levels[3]).toMatchObject({ id: "srednja-2", total: 1, completed: 0, nextLesson: { slug: "h" } });

    // Replays increase attempts but keep the best score.
    store = recordGradivoQuizResult(store, "1/a", 5, 5);
    store = recordGradivoQuizResult(store, "1/a", 1, 5);
    store = recordGradivoQuizResult(store, "s1/f", 5, 5);
    const replayed = computeUcenjeStats(FAKE_LEVELS, store);
    expect(replayed.attempts).toBe(7);
    expect(replayed.completed).toBe(4);
    expect(replayed.levels[0].attempts).toBe(4);
    expect(replayed.levels[0].averageBest).toBe(5);
    expect(replayed.levels[2].attempts).toBe(2);
    expect(replayed.levels[2].averageBest).toBe(5);
    expect(replayed.weakestLesson).toMatchObject({ quizKey: "2/d", best: 2 });
  });

  it("handles unfinished records, high-school next steps, full completion and a perfect run", () => {
    const storeWithZeroAttempts: GradivoStore = {
      version: 1,
      read: [],
      quiz: { "1/a": { best: 3, attempts: 0 }, "s1/f": { best: 5, attempts: 0 } },
      practice: {},
    };
    const zero = computeUcenjeStats(FAKE_LEVELS, storeWithZeroAttempts);
    expect(zero.completed).toBe(0);
    expect(zero.attempts).toBe(0);
    expect(zero.averageBest).toBeNull();
    expect(zero.nextLesson).toMatchObject({ quizKey: "1/a" });

    // Finishing all elementary lessons moves the next step to high school.
    let elementaryDone = createEmptyGradivoStore();
    for (const level of FAKE_LEVELS.filter((item) => item.stage === "osnovna")) {
      for (const lesson of level.lessons) {
        elementaryDone = recordGradivoQuizResult(elementaryDone, lesson.quizKey, QUIZ_MAX_SCORE, QUIZ_MAX_SCORE);
      }
    }
    const afterElementary = computeUcenjeStats(FAKE_LEVELS, elementaryDone);
    expect(afterElementary.completed).toBe(5);
    expect(afterElementary.nextLesson).toEqual(FAKE_LEVELS[2].lessons[0]);
    expect(afterElementary.weakestLesson).toBeNull();

    let store = createEmptyGradivoStore();
    for (const key of FAKE_KEYS) {
      store = recordGradivoQuizResult(store, key, QUIZ_MAX_SCORE, QUIZ_MAX_SCORE);
    }
    const perfect = computeUcenjeStats(FAKE_LEVELS, store);
    expect(perfect.completed).toBe(8);
    expect(perfect.nextLesson).toBeNull();
    expect(perfect.weakestLesson).toBeNull();
    expect(perfect.averageBest).toBe(5);
    expect(perfect.levels.every((level) => level.nextLesson === null && level.completed === level.total)).toBe(true);

    // Replaying a finished lesson with a lower score keeps the best score at 5.
    const replayed = computeUcenjeStats(FAKE_LEVELS, recordGradivoQuizResult(store, "s1/g", 4, 5));
    expect(replayed.completed).toBe(8);
    expect(replayed.nextLesson).toBeNull();
    expect(replayed.weakestLesson).toBeNull();
    expect(replayed.levels[2].averageBest).toBe(5);

    let almostStore = createEmptyGradivoStore();
    for (const key of FAKE_KEYS) {
      const score = key === "s1/g" ? 4 : QUIZ_MAX_SCORE;
      almostStore = recordGradivoQuizResult(almostStore, key, score, QUIZ_MAX_SCORE);
    }
    const almost = computeUcenjeStats(FAKE_LEVELS, almostStore);
    expect(almost.completed).toBe(8);
    expect(almost.nextLesson).toBeNull();
    expect(almost.weakestLesson).toMatchObject({ stage: "srednja", quizKey: "s1/g", best: 4 });
    expect(almost.levels[2].averageBest).toBe(4.5);
  });
});

describe("Generalno učenje metadata for the real Gradivo and high school", () => {
  it("covers 8 elementary grades (88 lessons) and 4 high-school years (89 lessons)", () => {
    const meta = buildUcenjeLevelMeta();
    expect(meta).toHaveLength(12);
    expect(meta.filter((level) => level.stage === "osnovna").map((level) => level.year)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(meta.filter((level) => level.stage === "srednja").map((level) => level.year)).toEqual([1, 2, 3, 4]);

    const lessons = meta.flatMap((level) => level.lessons);
    expect(lessons).toHaveLength(177);
    expect(meta.slice(0, 8).reduce((sum, level) => sum + level.lessons.length, 0)).toBe(88);
    expect(meta.slice(8).reduce((sum, level) => sum + level.lessons.length, 0)).toBe(89);
    expect(meta.map((level) => level.lessons.length)).toEqual([10, 10, 11, 10, 12, 11, 12, 12, 27, 22, 22, 18]);

    expect(lessons[0]).toEqual({
      stage: "osnovna",
      year: 1,
      quizKey: "1/odnosi-u-prostoru",
      slug: "odnosi-u-prostoru",
      title: "Predmeti, bića i odnosi",
      href: "/gradivo/1/odnosi-u-prostoru",
    });
    expect(meta[8]).toMatchObject({
      id: "srednja-1",
      stage: "srednja",
      year: 1,
      title: "1. razred srednje škole",
      href: "/ucenje/srednja-skola/1",
    });
    expect(meta[8].lessons[0]).toEqual({
      stage: "srednja",
      year: 1,
      quizKey: "s1/skupovi-i-operacije-sa-skupovima",
      slug: "skupovi-i-operacije-sa-skupovima",
      title: "Skupovi i operacije sa skupovima",
      href: "/ucenje/srednja-skola/1/skupovi-i-operacije-sa-skupovima",
    });

    const keys = lessons.map((lesson) => lesson.quizKey);
    expect(new Set(keys).size).toBe(177);
    for (const lesson of lessons) {
      expect(lesson.quizKey).toMatch(/^(?:\d+|s[1-4])\/[a-z0-9-]+$/);
      expect(lesson.href.length).toBeGreaterThan(10);
    }

    const start = computeUcenjeStats(meta, createEmptyGradivoStore());
    expect(start.total).toBe(177);
    expect(start.nextLesson?.href).toBe("/gradivo/1/odnosi-u-prostoru");
    expect(start.levels).toHaveLength(12);

    const afterOne = computeUcenjeStats(
      meta,
      recordGradivoQuizResult(createEmptyGradivoStore(), "1/odnosi-u-prostoru", 5, 5),
    );
    expect(afterOne.completed).toBe(1);
    expect(afterOne.nextLesson?.href).toBe("/gradivo/1/skupovi");
    expect(afterOne.weakestLesson).toBeNull();

    // All 88 elementary quizzes done → next step is the first high-school lesson.
    let elementaryDone = createEmptyGradivoStore();
    for (const level of meta.slice(0, 8)) {
      for (const lesson of level.lessons) {
        elementaryDone = recordGradivoQuizResult(elementaryDone, lesson.quizKey, QUIZ_MAX_SCORE, QUIZ_MAX_SCORE);
      }
    }
    const afterElementary = computeUcenjeStats(meta, elementaryDone);
    expect(afterElementary.completed).toBe(88);
    expect(afterElementary.levels.slice(0, 8).every((level) => level.nextLesson === null)).toBe(true);
    expect(afterElementary.nextLesson).toMatchObject({
      stage: "srednja",
      year: 1,
      quizKey: "s1/skupovi-i-operacije-sa-skupovima",
      href: "/ucenje/srednja-skola/1/skupovi-i-operacije-sa-skupovima",
    });

    // Finishing everything, including the high-school keys ("s1/…" … "s4/…"), completes the path.
    let allDone = createEmptyGradivoStore();
    for (const level of meta) {
      for (const lesson of level.lessons) {
        allDone = recordGradivoQuizResult(allDone, lesson.quizKey, QUIZ_MAX_SCORE, QUIZ_MAX_SCORE);
      }
    }
    const finished = computeUcenjeStats(meta, allDone);
    expect(finished.completed).toBe(177);
    expect(finished.total).toBe(177);
    expect(finished.averageBest).toBe(5);
    expect(finished.nextLesson).toBeNull();
    expect(finished.weakestLesson).toBeNull();
  });
});
