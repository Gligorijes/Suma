import { describe, expect, it } from "vitest";
import { ALL_LESSONS, ALL_LESSON_IDS } from "@/lib/courses";
import {
  EMPTY_PROGRESS,
  completeLesson,
  createEmptyProgress,
  effectiveStreak,
  getCourseState,
  getLessonStatus,
  getNextLearningStep,
  getTopicAction,
  isValidDayKey,
  mergeProgress,
  progressFingerprint,
  recordPractice,
  sanitizeProgress,
  shiftDayKey,
  toDayKey,
  type Progress,
} from "./progress";

const firstLesson = ALL_LESSONS[0].lesson.id;
const secondLesson = ALL_LESSONS[1].lesson.id;
const firstFractionLesson = ALL_LESSONS[6].lesson.id;

function withCompleted(ids: string[], base: Progress = createEmptyProgress()): Progress {
  return {
    ...base,
    lessons: Object.fromEntries(
      ids.map((id) => [
        id,
        { completed: true, bestAccuracy: 90, completions: 1, completedAt: "2026-01-01T10:00:00.000Z" },
      ]),
    ),
  };
}

describe("local dates and streaks", () => {
  it("formats local days and shifts them safely", () => {
    expect(toDayKey(new Date(2026, 11, 17, 23, 30))).toBe("2026-12-17");
    expect(shiftDayKey("2026-03-01", -1)).toBe("2026-02-28");
    expect(shiftDayKey("2028-03-01", -1)).toBe("2028-02-29"); // leap year
    expect(shiftDayKey("2026-12-31", 1)).toBe("2027-01-01");
    expect(isValidDayKey("2026-02-31")).toBe(false);
    expect(isValidDayKey("2026-12-17")).toBe(true);
  });

  it("keeps a streak alive across consecutive days and resets after a gap", () => {
    let progress = createEmptyProgress();
    progress = recordPractice(progress, 10, "2026-12-15", "2026-12-15T09:00:00.000Z");
    expect(progress.streak).toMatchObject({ current: 1, best: 1, lastActiveDate: "2026-12-15" });

    // Same day: no double count.
    progress = recordPractice(progress, 10, "2026-12-15", "2026-12-15T10:00:00.000Z");
    expect(progress.streak.current).toBe(1);
    expect(progress.xp).toBe(20);

    progress = recordPractice(progress, 4, "2026-12-16", "2026-12-16T08:00:00.000Z");
    expect(progress.streak).toMatchObject({ current: 2, best: 2, lastActiveDate: "2026-12-16" });

    // Missing the 17th breaks the run when practicing on the 18th.
    expect(effectiveStreak(progress.streak, "2026-12-17")).toBe(2);
    expect(effectiveStreak(progress.streak, "2026-12-18")).toBe(0);
    progress = recordPractice(progress, 0, "2026-12-18", "2026-12-18T08:00:00.000Z");
    expect(progress.streak).toMatchObject({ current: 1, best: 2, lastActiveDate: "2026-12-18" });
  });

  it("counts wrong answers as daily practice and never subtracts XP", () => {
    const progress = recordPractice(createEmptyProgress(), 0, "2026-12-17");
    expect(progress.streak.current).toBe(1);
    const negative = recordPractice(progress, -50, "2026-12-17");
    expect(negative.xp).toBe(0);
  });
});

describe("completing lessons", () => {
  it("records completion, keeps the best accuracy, and counts replays", () => {
    let progress = createEmptyProgress();
    progress = completeLesson(progress, firstLesson, 70, "2026-12-17", "2026-12-17T10:00:00.000Z");
    expect(progress.lessons[firstLesson]).toMatchObject({
      completed: true,
      bestAccuracy: 70,
      completions: 1,
    });
    progress = completeLesson(progress, firstLesson, 100, "2026-12-18", "2026-12-18T10:00:00.000Z");
    expect(progress.lessons[firstLesson]).toMatchObject({
      completed: true,
      bestAccuracy: 100,
      completions: 2,
      completedAt: "2026-12-17T10:00:00.000Z",
    });
    progress = completeLesson(progress, firstLesson, 40, "2026-12-19", "2026-12-19T10:00:00.000Z");
    expect(progress.lessons[firstLesson].bestAccuracy).toBe(100);
    expect(progress.streak.current).toBe(3);
  });
});

describe("unlocking course content", () => {
  it("starts with only lesson one unlocked", () => {
    const state = getCourseState(EMPTY_PROGRESS);
    expect(state.completedCount).toBe(0);
    expect(state.totalCount).toBe(12);
    expect(state.lessons[0].unlocked).toBe(true);
    expect(state.lessons[0].isNext).toBe(true);
    expect(state.lessons[1].unlocked).toBe(false);
    expect(state.lessons[1].lockReason).toBe("lesson");
    expect(state.lessons[6].lockReason).toBe("topic");
    expect(state.nextLesson?.entry.lesson.id).toBe(firstLesson);
    expect(getNextLearningStep(EMPTY_PROGRESS).label).toBe("Start with addition");
  });

  it("unlocks lessons in order and keeps completed lessons replayable", () => {
    const progress = completeLesson(createEmptyProgress(), firstLesson, 90, "2026-12-17");
    const state = getCourseState(progress);
    expect(state.lessons[0]).toMatchObject({ unlocked: true, completed: true });
    expect(state.lessons[1]).toMatchObject({ unlocked: true, isNext: true });
    expect(state.lessons[2].unlocked).toBe(false);
    expect(state.nextLesson?.entry.lesson.id).toBe(secondLesson);
    expect(getNextLearningStep(progress).label).toBe(`Continue: ${ALL_LESSONS[1].lesson.title}`);
  });

  it("keeps Fractions locked until all of Arithmetic is complete", () => {
    const arithmeticOnly = ALL_LESSONS.slice(0, 5).map((entry) => entry.lesson.id);
    const almost = withCompleted(arithmeticOnly);
    expect(getLessonStatus(almost, firstFractionLesson)?.unlocked).toBe(false);
    expect(getLessonStatus(almost, firstFractionLesson)?.lockReason).toBe("topic");
    expect(getTopicAction(almost, "fractions")).toMatchObject({
      kind: "locked",
      label: "Continue Arithmetic",
      href: `/learn/arithmetic/${ALL_LESSONS[5].lesson.slug}`,
    });

    const arithmeticDone = withCompleted(ALL_LESSONS.slice(0, 6).map((entry) => entry.lesson.id));
    expect(getLessonStatus(arithmeticDone, firstFractionLesson)?.unlocked).toBe(true);
    expect(getLessonStatus(arithmeticDone, firstFractionLesson)?.isNext).toBe(true);
    expect(getLessonStatus(arithmeticDone, ALL_LESSONS[7].lesson.id)?.unlocked).toBe(false);
    expect(getTopicAction(arithmeticDone, "fractions")).toMatchObject({
      kind: "start",
      label: "Start Fractions",
    });
    expect(getTopicAction(arithmeticDone, "arithmetic")).toMatchObject({
      kind: "review",
      label: "Practice Arithmetic again",
    });
  });

  it("reports a fully finished course", () => {
    const allDone = withCompleted(ALL_LESSON_IDS);
    const state = getCourseState(allDone);
    expect(state.allComplete).toBe(true);
    expect(state.nextLesson).toBeNull();
    expect(state.completedCount).toBe(12);
    expect(getNextLearningStep(allDone)).toMatchObject({ href: "/learn", allComplete: true });
    expect(getTopicAction(allDone, "arithmetic")?.kind).toBe("review");
  });

  it("still lets a learner replay a completed lesson if progress has a gap", () => {
    const weird = createEmptyProgress();
    // e.g. imported data marks lesson 3 done while lesson 1 is not.
    const progress = withCompleted([ALL_LESSONS[2].lesson.id], weird);
    expect(getLessonStatus(progress, ALL_LESSONS[2].lesson.id)?.unlocked).toBe(true);
    expect(getLessonStatus(progress, ALL_LESSONS[1].lesson.id)?.unlocked).toBe(false);
    expect(getCourseState(progress).nextLesson?.entry.lesson.id).toBe(firstLesson);
  });
});

describe("sanitizing and merging progress", () => {
  it("returns safe defaults for junk input", () => {
    expect(sanitizeProgress(null)).toEqual(createEmptyProgress());
    expect(sanitizeProgress("nope")).toEqual(createEmptyProgress());
    expect(sanitizeProgress({ xp: -500, streak: { current: "lots", best: 3 }, lessons: [] })).toMatchObject({
      xp: 0,
      streak: { current: 0, best: 3, lastActiveDate: null },
      lessons: {},
    });
  });

  it("clamps values, drops unknown lessons, and cleans fields", () => {
    const clean = sanitizeProgress({
      version: 1,
      xp: 999_999_999_999,
      streak: { current: 4.6, best: 2, lastActiveDate: "2026-12-17" },
      lessons: {
        [firstLesson]: {
          completed: true,
          bestAccuracy: 120,
          completions: -4,
          completedAt: "2026-12-17T10:00:00.000Z",
        },
        "made/up": { completed: true, bestAccuracy: 100, completions: 99, completedAt: null },
        __proto__: { completed: true },
      },
      updatedAt: "not a date",
    });
    expect(clean.xp).toBe(100_000_000);
    expect(clean.streak).toEqual({ current: 5, best: 5, lastActiveDate: "2026-12-17" });
    expect(Object.keys(clean.lessons)).toEqual([firstLesson]);
    expect(clean.lessons[firstLesson]).toMatchObject({
      completed: true,
      bestAccuracy: 100,
      completions: 0,
    });
    expect(clean.updatedAt).toBe("1970-01-01T00:00:00.000Z");
  });

  it("merges local and remote snapshots without double-counting", () => {
    const local: Progress = {
      version: 1,
      xp: 120,
      streak: { current: 2, best: 4, lastActiveDate: "2026-12-16" },
      lessons: {
        [firstLesson]: { completed: true, bestAccuracy: 80, completions: 2, completedAt: "2026-12-15T10:00:00.000Z" },
        [secondLesson]: { completed: true, bestAccuracy: 70, completions: 1, completedAt: "2026-12-16T10:00:00.000Z" },
      },
      updatedAt: "2026-12-16T10:00:00.000Z",
    };
    const remote: Progress = {
      version: 1,
      xp: 250,
      streak: { current: 5, best: 5, lastActiveDate: "2026-12-17" },
      lessons: {
        [firstLesson]: { completed: true, bestAccuracy: 100, completions: 1, completedAt: "2026-12-14T10:00:00.000Z" },
        [ALL_LESSONS[2].lesson.id]: { completed: true, bestAccuracy: 60, completions: 1, completedAt: "2026-12-17T10:00:00.000Z" },
      },
      updatedAt: "2026-12-17T10:00:00.000Z",
    };
    const merged = mergeProgress(local, remote);
    expect(merged.xp).toBe(250);
    expect(merged.streak).toEqual({ current: 5, best: 5, lastActiveDate: "2026-12-17" });
    expect(merged.lessons[firstLesson]).toMatchObject({
      completed: true,
      bestAccuracy: 100,
      completions: 2,
      completedAt: "2026-12-14T10:00:00.000Z",
    });
    expect(merged.lessons[secondLesson].completed).toBe(true);
    expect(merged.lessons[ALL_LESSONS[2].lesson.id].completed).toBe(true);
    expect(merged.updatedAt).toBe("2026-12-17T10:00:00.000Z");

    // Merging is idempotent and symmetric in content.
    const again = mergeProgress(merged, remote);
    expect(progressFingerprint(again)).toBe(progressFingerprint(merged));
    expect(progressFingerprint(mergeProgress(remote, local))).toBe(progressFingerprint(merged));
  });
});
