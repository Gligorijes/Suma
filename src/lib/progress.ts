import {
  ALL_LESSONS,
  ALL_LESSON_IDS,
  getPreviousTopic,
  getTopicBySlug,
  lessonHref,
  topics,
  type LessonDef,
  type LessonWithContext,
  type TopicDef,
} from "@/lib/courses";
import { SKILL_IDS, type CheckupResult } from "@/lib/skills";

export const STORAGE_KEY = "suma.progress.v1";
export const EPOCH = "1970-01-01T00:00:00.000Z";
export const MAX_XP = 100_000_000;

export interface LessonProgress {
  completed: boolean;
  bestAccuracy: number;
  completions: number;
  completedAt: string | null;
}

export interface StreakState {
  current: number;
  best: number;
  lastActiveDate: string | null;
}

export interface SkillProgress {
  attempts: number;
  correct: number;
  /** 0..100 evidence score. Three first-try correct answers reach "strong". */
  mastery: number;
  lastPracticedAt: string | null;
  /** Latest adaptive check-up verdict, if this skill has been probed. */
  checkupResult: CheckupResult | null;
  checkupAt: string | null;
}

export interface Progress {
  version: 1;
  xp: number;
  streak: StreakState;
  lessons: Record<string, LessonProgress>;
  skills: Record<string, SkillProgress>;
  updatedAt: string;
}

export type SkillEvidenceSource = "lesson" | "checkup";

export const EMPTY_SKILL_PROGRESS: SkillProgress = {
  attempts: 0,
  correct: 0,
  mastery: 0,
  lastPracticedAt: null,
  checkupResult: null,
  checkupAt: null,
};

export const EMPTY_PROGRESS: Progress = {
  version: 1,
  xp: 0,
  streak: { current: 0, best: 0, lastActiveDate: null },
  lessons: {},
  skills: {},
  updatedAt: EPOCH,
};

export function createEmptyProgress(): Progress {
  return {
    version: 1,
    xp: 0,
    streak: { current: 0, best: 0, lastActiveDate: null },
    lessons: {},
    skills: {},
    updatedAt: EPOCH,
  };
}

/* ------------------------------------------------------------------ */
/* Local calendar days                                                 */
/* ------------------------------------------------------------------ */

/** Local calendar day as YYYY-MM-DD (not UTC, so streaks follow the learner's day). */
export function toDayKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isValidDayKey(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const probe = new Date(Date.UTC(y, m - 1, d, 12));
  return (
    probe.getUTCFullYear() === y &&
    probe.getUTCMonth() === m - 1 &&
    probe.getUTCDate() === d
  );
}

/** Shift a YYYY-MM-DD key by whole days without timezone surprises. */
export function shiftDayKey(dayKey: string, days: number): string {
  const [y, m, d] = dayKey.split("-").map(Number);
  const probe = new Date(Date.UTC(y, m - 1, d + days, 12));
  const year = probe.getUTCFullYear();
  const month = String(probe.getUTCMonth() + 1).padStart(2, "0");
  const day = String(probe.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** The streak as it should be displayed today (it drops to 0 after a missed day). */
export function effectiveStreak(streak: StreakState, today: string): number {
  if (!streak.lastActiveDate) return 0;
  if (streak.lastActiveDate === today) return streak.current;
  if (streak.lastActiveDate === shiftDayKey(today, -1)) return streak.current;
  if (streak.lastActiveDate > today) return streak.current; // clock moved backwards; don't punish
  return 0;
}

function practiceOnDay(streak: StreakState, today: string): StreakState {
  const bestBefore = Math.max(streak.current, streak.best);
  if (streak.lastActiveDate === today) {
    const current = Math.max(streak.current, 1);
    return { current, best: Math.max(bestBefore, current), lastActiveDate: today };
  }
  if (streak.lastActiveDate && streak.lastActiveDate > today) {
    return { ...streak, best: Math.max(streak.best, streak.current) };
  }
  const current = effectiveStreak(streak, today) + 1;
  return { current, best: Math.max(bestBefore, current), lastActiveDate: today };
}

/* ------------------------------------------------------------------ */
/* Progress updates (pure)                                             */
/* ------------------------------------------------------------------ */

/**
 * Record that the learner answered a question today. Works for right and wrong
 * answers alike, so a streak reflects practice rather than perfection.
 */
export function recordPractice(
  progress: Progress,
  xpGained: number,
  today: string,
  nowIso: string = new Date().toISOString(),
): Progress {
  const safeXp = Number.isFinite(xpGained) ? Math.min(MAX_XP, Math.max(0, Math.floor(xpGained))) : 0;
  return {
    ...progress,
    xp: Math.min(MAX_XP, progress.xp + safeXp),
    streak: practiceOnDay(progress.streak, today),
    updatedAt: nowIso,
  };
}

/** Mark a lesson as completed and update its personal best. */
export function completeLesson(
  progress: Progress,
  lessonId: string,
  accuracy: number,
  today: string,
  nowIso: string = new Date().toISOString(),
): Progress {
  const clampedAccuracy = Number.isFinite(accuracy)
    ? Math.min(100, Math.max(0, Math.round(accuracy)))
    : 0;
  const previous = progress.lessons[lessonId];
  const nextLesson: LessonProgress = {
    completed: true,
    bestAccuracy: Math.max(previous?.bestAccuracy ?? 0, clampedAccuracy),
    completions: (previous?.completions ?? 0) + 1,
    completedAt: previous?.completedAt ?? nowIso,
  };
  return {
    ...progress,
    streak: practiceOnDay(progress.streak, today),
    lessons: { ...progress.lessons, [lessonId]: nextLesson },
    updatedAt: nowIso,
  };
}

export const SKILL_FIRST_TRY_GAIN = 25;
export const SKILL_RETRY_GAIN = 12;
export const SKILL_MISS_LOSS = 20;

/**
 * Add evidence about one skill. Lesson answers move the mastery score gently
 * (+25 first-try correct, +12 for fixing a comeback, −20 for a miss). Answers
 * inside the adaptive check-up also stamp `checkupResult`, which is what the
 * check-up summary reads.
 */
export function applySkillEvidence(
  progress: Progress,
  skillId: string,
  correct: boolean,
  firstTry: boolean,
  source: SkillEvidenceSource,
  nowIso: string = new Date().toISOString(),
): Progress {
  if (!SKILL_IDS.has(skillId)) return progress;
  const previous = progress.skills[skillId] ?? EMPTY_SKILL_PROGRESS;
  const delta = correct ? (firstTry ? SKILL_FIRST_TRY_GAIN : SKILL_RETRY_GAIN) : -SKILL_MISS_LOSS;
  const nextSkill: SkillProgress = {
    attempts: Math.min(100_000, previous.attempts + 1),
    correct: Math.min(100_000, previous.correct + (correct ? 1 : 0)),
    mastery: Math.min(100, Math.max(0, previous.mastery + delta)),
    lastPracticedAt: nowIso,
    checkupResult: source === "checkup" ? (correct ? "strong" : "gap") : previous.checkupResult,
    checkupAt: source === "checkup" ? nowIso : previous.checkupAt,
  };
  return {
    ...progress,
    skills: { ...progress.skills, [skillId]: nextSkill },
    updatedAt: nowIso,
  };
}

/** Practice plus skill evidence in one pure step (used for lesson answers). */
export function recordAnswerWithEvidence(
  progress: Progress,
  xpGained: number,
  today: string,
  skillId: string | null | undefined,
  correct: boolean,
  firstTry: boolean,
  nowIso: string = new Date().toISOString(),
): Progress {
  let next = recordPractice(progress, xpGained, today, nowIso);
  if (skillId) {
    next = applySkillEvidence(next, skillId, correct, firstTry, "lesson", nowIso);
  }
  return next;
}

/** Check-up answers count as daily practice (streak) but do not award XP. */
export function recordCheckupEvidence(
  progress: Progress,
  skillId: string,
  correct: boolean,
  today: string,
  nowIso: string = new Date().toISOString(),
): Progress {
  const withStreak = recordPractice(progress, 0, today, nowIso);
  return applySkillEvidence(withStreak, skillId, correct, true, "checkup", nowIso);
}

/* ------------------------------------------------------------------ */
/* Validation and merging                                              */
/* ------------------------------------------------------------------ */

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function clampInt(value: unknown, min: number, max: number, fallback = 0): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.round(value)));
}

function validIsoOrNull(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 40) return null;
  const time = Date.parse(value);
  if (Number.isNaN(time)) return null;
  return new Date(time).toISOString();
}

/**
 * Turn unknown JSON (localStorage, an API payload, an old snapshot) into a
 * safe, bounded Progress object. Unknown lesson ids are dropped.
 */
export function sanitizeProgress(raw: unknown): Progress {
  if (!isRecord(raw)) return createEmptyProgress();

  const streakRaw = isRecord(raw.streak) ? raw.streak : {};
  const lastActiveDate = isValidDayKey(streakRaw.lastActiveDate)
    ? streakRaw.lastActiveDate
    : null;
  const currentRaw = clampInt(streakRaw.current, 0, 1_000_000);
  const bestRaw = clampInt(streakRaw.best, 0, 1_000_000);
  const streak: StreakState = {
    current: lastActiveDate ? currentRaw : 0,
    best: Math.max(bestRaw, lastActiveDate ? currentRaw : 0),
    lastActiveDate,
  };

  const lessons: Record<string, LessonProgress> = {};
  if (isRecord(raw.lessons)) {
    const validIds = new Set(ALL_LESSON_IDS);
    for (const [lessonId, value] of Object.entries(raw.lessons)) {
      if (!validIds.has(lessonId) || !isRecord(value)) continue;
      const completed = value.completed === true;
      lessons[lessonId] = {
        completed,
        bestAccuracy: clampInt(value.bestAccuracy, 0, 100),
        completions: clampInt(value.completions, 0, 100_000),
        completedAt: validIsoOrNull(value.completedAt),
      };
    }
  }

  const skills: Record<string, SkillProgress> = {};
  if (isRecord(raw.skills)) {
    for (const [skillId, value] of Object.entries(raw.skills)) {
      if (!SKILL_IDS.has(skillId) || !isRecord(value)) continue;
      const attempts = clampInt(value.attempts, 0, 100_000);
      skills[skillId] = {
        attempts,
        correct: Math.min(attempts, clampInt(value.correct, 0, 100_000)),
        mastery: clampInt(value.mastery, 0, 100),
        lastPracticedAt: validIsoOrNull(value.lastPracticedAt),
        checkupResult:
          value.checkupResult === "strong" || value.checkupResult === "gap"
            ? value.checkupResult
            : null,
        checkupAt: validIsoOrNull(value.checkupAt),
      };
    }
  }

  const updatedAt = validIsoOrNull(raw.updatedAt) ?? EPOCH;
  return {
    version: 1,
    xp: clampInt(raw.xp, 0, MAX_XP),
    streak,
    lessons,
    skills,
    updatedAt,
  };
}

/**
 * Merge two snapshots of the same learner's progress. Designed to be safe when
 * a browser's local progress meets an account's server copy:
 * - XP and best accuracy take the higher value (never double-counted).
 * - Completed lessons are unioned.
 * - The streak with the most recent active day wins.
 */
export function mergeProgress(local: Progress, remote: Progress): Progress {
  const lessons: Record<string, LessonProgress> = {};
  const ids = new Set([...Object.keys(local.lessons), ...Object.keys(remote.lessons)]);
  for (const id of ids) {
    const a = local.lessons[id];
    const b = remote.lessons[id];
    if (!a && !b) continue;
    const completed = Boolean(a?.completed || b?.completed);
    const completionDates = [a?.completedAt, b?.completedAt]
      .filter((value): value is string => Boolean(value))
      .sort();
    lessons[id] = {
      completed,
      bestAccuracy: Math.max(a?.bestAccuracy ?? 0, b?.bestAccuracy ?? 0),
      completions: Math.max(a?.completions ?? 0, b?.completions ?? 0),
      completedAt: completionDates[0] ?? null,
    };
  }

  const skills: Record<string, SkillProgress> = {};
  const skillIds = new Set([...Object.keys(local.skills), ...Object.keys(remote.skills)]);
  for (const id of skillIds) {
    const a = local.skills[id];
    const b = remote.skills[id];
    if (!a && !b) continue;
    if (!a) {
      skills[id] = b;
      continue;
    }
    if (!b) {
      skills[id] = a;
      continue;
    }
    const lastPracticedAt =
      (a.lastPracticedAt ?? "") >= (b.lastPracticedAt ?? "")
        ? a.lastPracticedAt
        : b.lastPracticedAt;
    const aCheckup = a.checkupAt ?? "";
    const bCheckup = b.checkupAt ?? "";
    const latestCheckup = aCheckup >= bCheckup ? a : b;
    skills[id] = {
      attempts: Math.max(a.attempts, b.attempts),
      correct: Math.max(a.correct, b.correct),
      mastery: Math.max(a.mastery, b.mastery),
      lastPracticedAt,
      checkupResult:
        aCheckup || bCheckup
          ? latestCheckup.checkupResult
          : (a.checkupResult ?? b.checkupResult),
      checkupAt: latestCheckup.checkupAt,
    };
  }

  const best = Math.max(local.streak.best, remote.streak.best, local.streak.current, remote.streak.current);
  let streak: StreakState;
  const localDay = local.streak.lastActiveDate;
  const remoteDay = remote.streak.lastActiveDate;
  if (!localDay && !remoteDay) {
    streak = { current: 0, best, lastActiveDate: null };
  } else if (localDay && (!remoteDay || localDay > remoteDay)) {
    streak = { ...local.streak, best, lastActiveDate: localDay };
  } else if (remoteDay && (!localDay || remoteDay > localDay)) {
    streak = { ...remote.streak, best, lastActiveDate: remoteDay };
  } else {
    const current = Math.max(local.streak.current, remote.streak.current);
    streak = { current, best, lastActiveDate: localDay ?? remoteDay };
  }

  return {
    version: 1,
    xp: Math.max(local.xp, remote.xp),
    streak,
    lessons,
    skills,
    updatedAt: local.updatedAt >= remote.updatedAt ? local.updatedAt : remote.updatedAt,
  };
}

/** Structural equality for progress snapshots, ignoring object key order. */
export function progressFingerprint(progress: Progress): string {
  const lessonIds = Object.keys(progress.lessons).sort();
  const lessons = lessonIds.map((id) => [id, progress.lessons[id]]);
  const skillIds = Object.keys(progress.skills).sort();
  const skills = skillIds.map((id) => [id, progress.skills[id]]);
  return JSON.stringify([
    progress.xp,
    progress.streak.current,
    progress.streak.best,
    progress.streak.lastActiveDate,
    lessons,
    skills,
  ]);
}

/* ------------------------------------------------------------------ */
/* Course access and navigation                                        */
/* ------------------------------------------------------------------ */

export interface LessonStatus {
  entry: LessonWithContext;
  unlocked: boolean;
  completed: boolean;
  bestAccuracy: number | null;
  isNext: boolean;
  lockReason: "lesson" | "topic" | null;
  requiredEntry: LessonWithContext | null;
}

export interface CourseState {
  lessons: LessonStatus[];
  completedCount: number;
  totalCount: number;
  nextLesson: LessonStatus | null;
  allComplete: boolean;
}

export function getCourseState(progress: Progress): CourseState {
  const topicDone = new Map<string, boolean>();
  const topicStarted = new Map<string, boolean>();
  for (const topic of topics) {
    const ids = topic.lessons.map((item) => item.id);
    topicDone.set(topic.slug, ids.every((id) => Boolean(progress.lessons[id]?.completed)));
    topicStarted.set(topic.slug, ids.some((id) => Boolean(progress.lessons[id]?.completed)));
  }

  const statuses: LessonStatus[] = [];
  let currentTopicSlug: string | null = null;
  let priorInTopicComplete = true;
  let firstIncompleteGlobal: LessonWithContext | null = null;

  for (const entry of ALL_LESSONS) {
    const { topic } = entry;
    if (topic.slug !== currentTopicSlug) {
      currentTopicSlug = topic.slug;
      priorInTopicComplete = true;
    }

    const allPriorTopicsComplete = topics
      .filter((item) => item.order < topic.order)
      .every((item) => topicDone.get(item.slug) === true);
    // A topic that was already started stays open. That keeps saved progress
    // valid if new topics are inserted earlier in the map in a later release.
    const topicUnlocked =
      topic.order === 1 ||
      allPriorTopicsComplete ||
      topicStarted.get(topic.slug) === true;

    const saved = progress.lessons[entry.lesson.id];
    const completed = Boolean(saved?.completed);
    const unlocked = completed || (topicUnlocked && priorInTopicComplete);
    const isNext = !completed && unlocked && priorInTopicComplete;
    const lockReason: LessonStatus["lockReason"] = unlocked
      ? null
      : topicUnlocked
        ? "lesson"
        : "topic";

    statuses.push({
      entry,
      unlocked,
      completed,
      bestAccuracy: saved ? saved.bestAccuracy : null,
      isNext,
      lockReason,
      requiredEntry: unlocked ? null : firstIncompleteGlobal,
    });

    if (!completed && firstIncompleteGlobal === null) {
      firstIncompleteGlobal = entry;
    }
    if (!completed) priorInTopicComplete = false;
  }

  const completedCount = statuses.filter((status) => status.completed).length;
  return {
    lessons: statuses,
    completedCount,
    totalCount: statuses.length,
    nextLesson: statuses.find((status) => status.isNext) ?? null,
    allComplete: completedCount === statuses.length && statuses.length > 0,
  };
}

export function getLessonStatus(progress: Progress, lessonId: string): LessonStatus | null {
  return getCourseState(progress).lessons.find((status) => status.entry.lesson.id === lessonId) ?? null;
}

export interface TopicAction {
  kind: "locked" | "start" | "continue" | "review";
  label: string;
  href: string;
  note: string | null;
  lockedByTopic: TopicDef | null;
}

export function getTopicAction(progress: Progress, topicSlug: string): TopicAction | null {
  const topic = getTopicBySlug(topicSlug);
  if (!topic) return null;
  const state = getCourseState(progress);
  const topicStatuses = state.lessons.filter((status) => status.entry.topic.slug === topicSlug);
  const firstStatus = topicStatuses[0];
  if (!firstStatus) return null;

  const topicOpen = topicStatuses.some((status) => status.unlocked);
  if (!topicOpen) {
    const required = firstStatus.requiredEntry ?? state.nextLesson?.entry ?? null;
    const blockingTopic = getPreviousTopic(topicSlug) ?? required?.topic ?? null;
    if (!required) {
      return {
        kind: "locked",
        label: "Continue learning",
        href: "/learn",
        note: blockingTopic ? `Unlocks after you finish ${blockingTopic.title}` : null,
        lockedByTopic: blockingTopic,
      };
    }
    return {
      kind: "locked",
      label: `Continue ${required.topic.title}`,
      href: lessonHref(required.topic.slug, required.lesson.slug),
      note: blockingTopic ? `Unlocks after you finish ${blockingTopic.title}` : null,
      lockedByTopic: blockingTopic,
    };
  }

  const nextInTopic =
    topicStatuses.find((status) => !status.completed && status.unlocked) ??
    topicStatuses.find((status) => !status.completed);
  if (nextInTopic) {
    const started = topicStatuses.some((status) => status.completed);
    return {
      kind: started ? "continue" : "start",
      label: started ? `Continue ${topic.title}` : `Start ${topic.title}`,
      href: lessonHref(nextInTopic.entry.topic.slug, nextInTopic.entry.lesson.slug),
      note: null,
      lockedByTopic: null,
    };
  }

  return {
    kind: "review",
    label: `Practice ${topic.title} again`,
    href: lessonHref(topic.slug, topicStatuses[0].entry.lesson.slug),
    note: null,
    lockedByTopic: null,
  };
}

/** Where the main "keep learning" button should point. */
export function getNextLearningStep(progress: Progress): {
  href: string;
  label: string;
  lesson: LessonDef | null;
  topic: TopicDef | null;
  allComplete: boolean;
} {
  const state = getCourseState(progress);
  if (state.nextLesson) {
    const { entry } = state.nextLesson;
    const started = progress.xp > 0 || state.completedCount > 0;
    return {
      href: lessonHref(entry.topic.slug, entry.lesson.slug),
      label: started ? `Continue: ${entry.lesson.title}` : "Start with addition",
      lesson: entry.lesson,
      topic: entry.topic,
      allComplete: false,
    };
  }
  const first = ALL_LESSONS[0];
  return {
    href: "/learn",
    label: "Review your lessons",
    lesson: first?.lesson ?? null,
    topic: first?.topic ?? null,
    allComplete: state.allComplete,
  };
}
