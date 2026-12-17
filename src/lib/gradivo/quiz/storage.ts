/**
 * Local progress for the "Prove your knowledge" quizzes (Gradivo grades 1–8
 * and high-school years 1–4).
 *
 * Stored under its own key (`suma.gradivo.v1`) so the course progress
 * (`suma.progress.v1`) — XP, streaks, unlocks, account sync — is never touched.
 * Gradivo lessons use keys "5/slug"; high-school lessons use "s1/slug" …
 * "s4/slug". The shape already leaves room for `read: string[]` (read lessons).
 */

export const GRADIVO_STORAGE_KEY = "suma.gradivo.v1";

export interface GradivoQuizRecord {
  /** Best number of correct answers in a single attempt. */
  best: number;
  /** How many times the quiz was finished. */
  attempts: number;
}

export interface GradivoStore {
  version: 1;
  /** Lesson keys ("5/razlomci-i-decimale") the learner has read. Reserved for a later phase. */
  read: string[];
  quiz: Record<string, GradivoQuizRecord>;
}

export function createEmptyGradivoStore(): GradivoStore {
  return { version: 1, read: [], quiz: {} };
}

function isValidKey(value: string): boolean {
  // Gradivo grades 1–8 use "5/slug"; high-school years use "s1/slug" … "s4/slug".
  return value.trim().length > 0 && value.length <= 120 && /^(?:\d+|s[1-4])\/[a-z0-9-]+$/.test(value);
}

function sanitizeRecord(value: unknown): GradivoQuizRecord | null {
  if (typeof value !== "object" || value === null) return null;
  const record = value as { best?: unknown; attempts?: unknown };
  const best = record.best;
  const attempts = record.attempts;
  if (typeof best !== "number" || !Number.isInteger(best) || best < 0 || best > 100) return null;
  if (typeof attempts !== "number" || !Number.isInteger(attempts) || attempts < 0 || attempts > 1_000_000) {
    return null;
  }
  return { best, attempts };
}

/** Parse untrusted JSON from localStorage into a safe store. Never throws. */
export function parseGradivoStore(raw: string | null): GradivoStore {
  const empty = createEmptyGradivoStore();
  if (!raw) return empty;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return empty;
  }
  if (typeof parsed !== "object" || parsed === null) return empty;
  const source = parsed as { read?: unknown; quiz?: unknown };

  const store = createEmptyGradivoStore();
  if (Array.isArray(source.read)) {
    const seen = new Set<string>();
    for (const item of source.read) {
      if (typeof item !== "string") continue;
      const key = item.trim();
      if (!isValidKey(key) || seen.has(key)) continue;
      seen.add(key);
      store.read.push(key);
      if (store.read.length >= 500) break;
    }
  }
  if (typeof source.quiz === "object" && source.quiz !== null && !Array.isArray(source.quiz)) {
    for (const [key, value] of Object.entries(source.quiz as Record<string, unknown>)) {
      if (!isValidKey(key)) continue;
      const record = sanitizeRecord(value);
      if (record) store.quiz[key] = record;
    }
  }
  return store;
}

/**
 * Record a finished quiz attempt. `correct` is clamped to 0..total and the best
 * raw score is kept. Returns a new store; never mutates the input.
 */
export function recordGradivoQuizResult(
  store: GradivoStore,
  lessonKey: string,
  correct: number,
  total: number,
): GradivoStore {
  if (!isValidKey(lessonKey)) return store;
  const safeTotal = Math.max(1, Math.round(total));
  const safeCorrect = Math.min(safeTotal, Math.max(0, Math.round(correct)));
  const previous = store.quiz[lessonKey];
  const next: GradivoQuizRecord = {
    best: Math.max(previous?.best ?? 0, safeCorrect),
    attempts: (previous?.attempts ?? 0) + 1,
  };
  return {
    ...store,
    quiz: { ...store.quiz, [lessonKey]: next },
  };
}

export function loadGradivoStore(): GradivoStore {
  if (typeof window === "undefined") return createEmptyGradivoStore();
  try {
    return parseGradivoStore(window.localStorage.getItem(GRADIVO_STORAGE_KEY));
  } catch {
    return createEmptyGradivoStore();
  }
}

export function saveGradivoStore(store: GradivoStore): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(GRADIVO_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Storage can be full or blocked (private mode); the quiz still works without saving.
  }
}
