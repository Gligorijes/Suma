/**
 * Local progress for the Prijemni module (FTN / PMF entrance preparation).
 *
 * Kept under its own localStorage key (`suma.prijemni.v1`) so it never touches
 * `suma.gradivo.v1` (quizzes/practice), `suma.progress.v1` (course XP/skills)
 * or account sync. Stores topic-set and simulation records, the error notebook
 * (wrong answers) and a short attempt history.
 */

export const PRIJEMNI_STORAGE_KEY = "suma.prijemni.v1";
export const PRIJEMNI_HISTORY_LIMIT = 60;

export type PrijemniAttemptKind = "topic" | "simulation";

export interface PrijemniTopicRecord {
  attempts: number;
  /** Best number of correct answers in one attempt. */
  best: number;
  lastScore: number;
  total: number;
  lastAt: string;
}

export interface PrijemniSimulationRecord {
  attempts: number;
  best: number;
  lastScore: number;
  total: number;
  lastDurationSec: number;
  lastAt: string;
}

export interface PrijemniErrorRecord {
  taskId: string;
  areaId: string;
  wrongCount: number;
  lastWrongAt: string;
  resolved: boolean;
}

export interface PrijemniHistoryEntry {
  kind: PrijemniAttemptKind;
  refId: string;
  score: number;
  total: number;
  durationSec: number;
  finishedAt: string;
}

export interface PrijemniStore {
  version: 1;
  topics: Record<string, PrijemniTopicRecord>;
  simulations: Record<string, PrijemniSimulationRecord>;
  errors: Record<string, PrijemniErrorRecord>;
  history: PrijemniHistoryEntry[];
}

export interface PrijemniAnswerInput {
  taskId: string;
  areaId: string;
  correct: boolean;
  /** False when the question was left unanswered (e.g. time ran out in a simulation). */
  answered: boolean;
}

export interface PrijemniAttemptInput {
  kind: PrijemniAttemptKind;
  refId: string;
  total: number;
  durationSec: number;
  finishedAt: string;
  answers: PrijemniAnswerInput[];
}

export function createEmptyPrijemniStore(): PrijemniStore {
  return { version: 1, topics: {}, simulations: {}, errors: {}, history: [] };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function safeKey(value: unknown, maxLength = 100): string | null {
  if (typeof value !== "string") return null;
  const key = value.trim();
  if (!key || key.length > maxLength || !/^[a-z0-9][a-z0-9-]*$/.test(key)) return null;
  return key;
}

function safeText(value: unknown, maxLength = 80): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (!text || text.length > maxLength) return null;
  return text;
}

function safeInt(value: unknown, min: number, max: number): number | null {
  if (typeof value !== "number" || !Number.isInteger(value)) return null;
  if (value < min || value > max) return null;
  return value;
}

const MAX_TOPIC_KEYS = 100;
const MAX_SIMULATION_KEYS = 100;
const MAX_ERROR_KEYS = 500;
const MAX_HISTORY_PARSE = 100;

/** Parse untrusted JSON from localStorage into a safe store. Never throws. */
export function parsePrijemniStore(raw: string | null): PrijemniStore {
  const empty = createEmptyPrijemniStore();
  if (!raw) return empty;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return empty;
  }
  if (!isPlainObject(parsed)) return empty;

  const store = createEmptyPrijemniStore();

  if (isPlainObject(parsed.topics)) {
    for (const [rawKey, rawRecord] of Object.entries(parsed.topics)) {
      if (Object.keys(store.topics).length >= MAX_TOPIC_KEYS) break;
      const key = safeKey(rawKey);
      if (!key || !isPlainObject(rawRecord)) continue;
      const attempts = safeInt(rawRecord.attempts, 0, 1_000_000);
      const total = safeInt(rawRecord.total, 1, 1000);
      const best = safeInt(rawRecord.best, 0, 1000);
      const lastScore = safeInt(rawRecord.lastScore, 0, 1000);
      const lastAt = safeText(rawRecord.lastAt, 40);
      if (attempts === null || total === null || best === null || lastScore === null || lastAt === null) continue;
      if (best > total || lastScore > total) continue;
      store.topics[key] = { attempts, best, lastScore, total, lastAt };
    }
  }

  if (isPlainObject(parsed.simulations)) {
    for (const [rawKey, rawRecord] of Object.entries(parsed.simulations)) {
      if (Object.keys(store.simulations).length >= MAX_SIMULATION_KEYS) break;
      const key = safeKey(rawKey);
      if (!key || !isPlainObject(rawRecord)) continue;
      const attempts = safeInt(rawRecord.attempts, 0, 1_000_000);
      const total = safeInt(rawRecord.total, 1, 1000);
      const best = safeInt(rawRecord.best, 0, 1000);
      const lastScore = safeInt(rawRecord.lastScore, 0, 1000);
      const lastDurationSec = safeInt(rawRecord.lastDurationSec, 0, 1_000_000_000);
      const lastAt = safeText(rawRecord.lastAt, 40);
      if (
        attempts === null ||
        total === null ||
        best === null ||
        lastScore === null ||
        lastDurationSec === null ||
        lastAt === null
      ) {
        continue;
      }
      if (best > total || lastScore > total) continue;
      store.simulations[key] = { attempts, best, lastScore, total, lastDurationSec, lastAt };
    }
  }

  if (isPlainObject(parsed.errors)) {
    for (const [rawKey, rawRecord] of Object.entries(parsed.errors)) {
      if (Object.keys(store.errors).length >= MAX_ERROR_KEYS) break;
      const key = safeKey(rawKey);
      if (!key || !isPlainObject(rawRecord)) continue;
      const taskId = safeKey(rawRecord.taskId);
      const areaId = safeKey(rawRecord.areaId);
      const wrongCount = safeInt(rawRecord.wrongCount, 1, 1_000_000);
      const lastWrongAt = safeText(rawRecord.lastWrongAt, 40);
      const resolved = rawRecord.resolved;
      if (taskId !== key || !areaId || wrongCount === null || lastWrongAt === null || typeof resolved !== "boolean") {
        continue;
      }
      store.errors[key] = { taskId, areaId, wrongCount, lastWrongAt, resolved };
    }
  }

  if (Array.isArray(parsed.history)) {
    for (const rawEntry of parsed.history) {
      if (store.history.length >= MAX_HISTORY_PARSE) break;
      if (!isPlainObject(rawEntry)) continue;
      const kind = rawEntry.kind;
      if (kind !== "topic" && kind !== "simulation") continue;
      const refId = safeKey(rawEntry.refId);
      const total = safeInt(rawEntry.total, 1, 1000);
      const score = safeInt(rawEntry.score, 0, 1000);
      const durationSec = safeInt(rawEntry.durationSec, 0, 1_000_000_000);
      const finishedAt = safeText(rawEntry.finishedAt, 40);
      if (!refId || total === null || score === null || score > total || durationSec === null || !finishedAt) continue;
      store.history.push({ kind, refId, score, total, durationSec, finishedAt });
    }
  }

  return store;
}

function sanitizeAnswers(input: PrijemniAnswerInput[]): PrijemniAnswerInput[] {
  const answers: PrijemniAnswerInput[] = [];
  for (const raw of input) {
    if (!isPlainObject(raw)) continue;
    const taskId = safeKey(raw.taskId);
    const areaId = safeKey(raw.areaId);
    if (!taskId || !areaId) continue;
    answers.push({ taskId, areaId, correct: raw.correct === true, answered: raw.answered === true });
  }
  return answers;
}

/**
 * Record a finished topic set or simulation: update best/attempts, log history,
 * and update the error notebook (wrong answers are added/reopened; a correct
 * answer to a previously wrong task marks that error resolved).
 */
export function recordPrijemniAttempt(store: PrijemniStore, input: PrijemniAttemptInput): PrijemniStore {
  const refId = safeKey(input.refId);
  const finishedAt = safeText(input.finishedAt, 40);
  if (!refId || !finishedAt) return store;
  const total = Math.max(1, Math.min(1000, Math.round(input.total)));
  const durationSec = Math.max(0, Math.round(Number.isFinite(input.durationSec) ? input.durationSec : 0));
  const answers = sanitizeAnswers(input.answers);
  const score = answers.reduce((sum, answer) => sum + (answer.correct ? 1 : 0), 0);

  let topics = store.topics;
  let simulations = store.simulations;
  if (input.kind === "topic") {
    const previous = store.topics[refId];
    topics = {
      ...store.topics,
      [refId]: {
        attempts: (previous?.attempts ?? 0) + 1,
        best: Math.max(previous?.best ?? 0, score),
        lastScore: score,
        total,
        lastAt: finishedAt,
      },
    };
  } else {
    const previous = store.simulations[refId];
    simulations = {
      ...store.simulations,
      [refId]: {
        attempts: (previous?.attempts ?? 0) + 1,
        best: Math.max(previous?.best ?? 0, score),
        lastScore: score,
        total,
        lastDurationSec: durationSec,
        lastAt: finishedAt,
      },
    };
  }

  const errors = { ...store.errors };
  for (const answer of answers) {
    const previous = errors[answer.taskId];
    if (!answer.correct) {
      errors[answer.taskId] = {
        taskId: answer.taskId,
        areaId: answer.areaId,
        wrongCount: (previous?.wrongCount ?? 0) + 1,
        lastWrongAt: finishedAt,
        resolved: false,
      };
    } else if (previous) {
      errors[answer.taskId] = { ...previous, resolved: true };
    }
  }

  const historyEntry: PrijemniHistoryEntry = {
    kind: input.kind,
    refId,
    score,
    total,
    durationSec,
    finishedAt,
  };

  return {
    version: 1,
    topics,
    simulations,
    errors,
    history: [historyEntry, ...store.history].slice(0, PRIJEMNI_HISTORY_LIMIT),
  };
}

export function resolvePrijemniError(store: PrijemniStore, taskId: string, resolved = true): PrijemniStore {
  const previous = store.errors[taskId];
  if (!previous) return store;
  return { ...store, errors: { ...store.errors, [taskId]: { ...previous, resolved } } };
}

export function removePrijemniError(store: PrijemniStore, taskId: string): PrijemniStore {
  if (!store.errors[taskId]) return store;
  const errors = { ...store.errors };
  delete errors[taskId];
  return { ...store, errors };
}

export function clearPrijemniErrors(store: PrijemniStore): PrijemniStore {
  if (Object.keys(store.errors).length === 0) return store;
  return { ...store, errors: {} };
}

export function loadPrijemniStore(): PrijemniStore {
  if (typeof window === "undefined") return createEmptyPrijemniStore();
  try {
    return parsePrijemniStore(window.localStorage.getItem(PRIJEMNI_STORAGE_KEY));
  } catch {
    return createEmptyPrijemniStore();
  }
}

export function savePrijemniStore(store: PrijemniStore): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PRIJEMNI_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Storage can be full or blocked (private mode); the module still works without saving.
  }
}
