import { checkAnswer } from "./check-answer";
import type { Question } from "./types";

export const FIRST_TRY_XP = 10;
export const COMEBACK_XP = 4;
/** How many other questions appear before a missed question returns. */
export const COMEBACK_GAP = 3;

export interface LessonItem extends Question {
  /** Id of the original question this item came from. */
  sourceId: string;
  /** 0 for the first appearance, 1+ for comeback copies. */
  copyIndex: number;
  isComeback: boolean;
}

export interface LessonFeedback {
  item: LessonItem;
  correct: boolean;
  correctAnswer: string;
  explanation: string;
  xpGained: number;
  isComeback: boolean;
  /** True when this was the very first time seeing this question. */
  firstAttempt: boolean;
}

export interface LessonState {
  status: "answering" | "feedback" | "complete";
  /** Pending questions. During feedback this already holds what comes next. */
  queue: LessonItem[];
  feedback: LessonFeedback | null;
  /** Source ids that have been answered correctly. */
  mastered: string[];
  /** Only set after the first attempt at each source question. */
  firstTry: Record<string, boolean>;
  attempts: Record<string, number>;
  totalInitial: number;
  firstTryCorrect: number;
  xpEarned: number;
  /** Total number of wrong submissions. */
  retries: number;
}

export type SubmitOutcome = "correct" | "incorrect" | "invalid";

export function createLessonSession(questions: Question[]): LessonState {
  if (questions.length === 0) throw new Error("Cannot start a lesson without questions");
  const queue: LessonItem[] = questions.map((question) => ({
    ...question,
    sourceId: question.id,
    copyIndex: 0,
    isComeback: false,
  }));
  return {
    status: "answering",
    queue,
    feedback: null,
    mastered: [],
    firstTry: {},
    attempts: {},
    totalInitial: questions.length,
    firstTryCorrect: 0,
    xpEarned: 0,
    retries: 0,
  };
}

export function submitAnswer(
  state: LessonState,
  rawAnswer: string,
): { state: LessonState; outcome: SubmitOutcome; xpGained: number } {
  if (state.status !== "answering" || state.queue.length === 0) {
    return { state, outcome: "invalid", xpGained: 0 };
  }

  const current = state.queue[0];
  const sourceId = current.sourceId;
  const firstAttempt = !(sourceId in state.firstTry);
  const correct = checkAnswer(current, rawAnswer);
  const nextAttempts = { ...state.attempts, [sourceId]: (state.attempts[sourceId] ?? 0) + 1 };
  const rest = state.queue.slice(1);
  let nextQueue: LessonItem[];
  let mastered = state.mastered;
  let firstTry = state.firstTry;
  let firstTryCorrect = state.firstTryCorrect;
  let xpEarned = state.xpEarned;
  let retries = state.retries;
  let xpGained = 0;

  if (correct) {
    xpGained = firstAttempt ? FIRST_TRY_XP : COMEBACK_XP;
    xpEarned += xpGained;
    if (!mastered.includes(sourceId)) mastered = [...mastered, sourceId];
    if (firstAttempt) {
      firstTry = { ...state.firstTry, [sourceId]: true };
      firstTryCorrect += 1;
    }
    nextQueue = rest;
  } else {
    if (firstAttempt) firstTry = { ...state.firstTry, [sourceId]: false };
    retries += 1;
    const copyNumber = (nextAttempts[sourceId] ?? 1) + 1;
    const comeback: LessonItem = {
      ...current,
      id: `${sourceId}~r${copyNumber}`,
      copyIndex: current.copyIndex + 1,
      isComeback: true,
    };
    const insertAt = Math.min(COMEBACK_GAP, rest.length);
    nextQueue = [...rest.slice(0, insertAt), comeback, ...rest.slice(insertAt)];
  }

  const feedback: LessonFeedback = {
    item: current,
    correct,
    correctAnswer: current.answer,
    explanation: current.explanation,
    xpGained,
    isComeback: current.isComeback,
    firstAttempt,
  };

  return {
    state: {
      ...state,
      status: "feedback",
      queue: nextQueue,
      feedback,
      mastered,
      firstTry,
      attempts: nextAttempts,
      firstTryCorrect,
      xpEarned,
      retries,
    },
    outcome: correct ? "correct" : "incorrect",
    xpGained,
  };
}

export function continueLesson(state: LessonState): LessonState {
  if (state.status !== "feedback") return state;
  if (state.queue.length === 0) {
    return { ...state, status: "complete", feedback: null };
  }
  return { ...state, status: "answering", feedback: null };
}

/** The question currently awaiting an answer, if any. */
export function currentItem(state: LessonState): LessonItem | null {
  if (state.status !== "answering") return null;
  return state.queue[0] ?? null;
}

export function lessonAccuracy(state: LessonState): number {
  if (state.totalInitial === 0) return 0;
  return Math.round((state.firstTryCorrect / state.totalInitial) * 100);
}

/** Number of original questions that needed a comeback. */
export function missedCount(state: LessonState): number {
  return Object.values(state.firstTry).filter((firstTryCorrect) => !firstTryCorrect).length;
}

export function masteredSet(state: LessonState): Set<string> {
  return new Set(state.mastered);
}
