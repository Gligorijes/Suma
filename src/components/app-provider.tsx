"use client";

import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  EMPTY_PROGRESS,
  STORAGE_KEY,
  completeLesson,
  createEmptyProgress,
  effectiveStreak,
  mergeProgress,
  progressFingerprint,
  recordAnswerWithEvidence,
  recordCheckupEvidence,
  sanitizeProgress,
  toDayKey,
  type Progress,
} from "@/lib/progress";

export interface AccountUser {
  username: string;
}

export type SyncStatus = "local" | "syncing" | "synced" | "error";

export interface AccountResult {
  ok: boolean;
  error?: string;
}

interface AppContextValue {
  progress: Progress;
  ready: boolean;
  user: AccountUser | null;
  /** null while checking, true when sync is usable, false when unavailable. */
  accountAvailable: boolean | null;
  syncStatus: SyncStatus;
  today: string;
  /** Record a lesson answer: XP, streak, and (when tagged) skill evidence. */
  recordAnswer: (
    xpGained: number,
    evidence?: { skillId?: string | null; correct: boolean; firstTry: boolean },
  ) => void;
  /** Record a check-up probe: updates skill evidence and the daily streak, with no XP. */
  recordSkillCheck: (skillId: string, correct: boolean) => void;
  markLessonComplete: (lessonId: string, accuracy: number) => void;
  registerAccount: (username: string, password: string) => Promise<AccountResult>;
  loginAccount: (username: string, password: string) => Promise<AccountResult>;
  logoutAccount: () => Promise<void>;
  deleteAccount: (password: string) => Promise<AccountResult>;
}

const AppContext = createContext<AppContextValue | null>(null);

const SYNC_DEBOUNCE_MS = 700;
const SYNC_RETRY_MS = 5000;

function defaultProgress(): Progress {
  return EMPTY_PROGRESS;
}

function parseUser(value: unknown): AccountUser | null {
  if (
    typeof value === "object" &&
    value !== null &&
    "username" in value &&
    typeof (value as { username?: unknown }).username === "string"
  ) {
    return { username: (value as { username: string }).username };
  }
  return null;
}

async function readResponse(response: Response): Promise<Record<string, unknown>> {
  try {
    const data: unknown = await response.json();
    return typeof data === "object" && data !== null ? (data as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(defaultProgress);
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<AccountUser | null>(null);
  const [accountAvailable, setAccountAvailable] = useState<boolean | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("local");
  // Filled in after hydration; prerendering must not call new Date() here.
  const [today, setToday] = useState("");

  const progressRef = useRef<Progress>(progress);
  const userRef = useRef<AccountUser | null>(null);
  const lastWrittenRef = useRef<string | null>(null);
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const syncInFlightRef = useRef(false);
  const syncQueuedRef = useRef(false);
  const scheduleSyncRef = useRef<(delay?: number) => void>(() => undefined);
  const pushProgressRef = useRef<() => Promise<void>>(async () => undefined);

  const commitProgress = useCallback((next: Progress) => {
    progressRef.current = next;
    setProgress(next);
  }, []);

  const scheduleSync = useCallback((delay: number = SYNC_DEBOUNCE_MS) => {
    if (!userRef.current) return;
    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    syncTimerRef.current = setTimeout(() => {
      syncTimerRef.current = null;
      void pushProgressRef.current();
    }, delay);
  }, []);

  const pushProgress = useCallback(async () => {
    if (!userRef.current) return;
    if (syncInFlightRef.current) {
      syncQueuedRef.current = true;
      return;
    }

    syncInFlightRef.current = true;
    setSyncStatus("syncing");
    const snapshot = progressRef.current;

    try {
      const response = await fetch("/api/sync", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(snapshot),
        cache: "no-store",
      });

      if (!userRef.current) return;

      if (response.status === 401) {
        userRef.current = null;
        setUser(null);
        setSyncStatus("local");
        return;
      }
      if (!response.ok) throw new Error(`Sync failed with status ${response.status}`);

      const data = await readResponse(response);
      const saved = data.progress ? sanitizeProgress(data.progress) : snapshot;
      const reconciled = mergeProgress(progressRef.current, saved);
      const needsAnotherPush = progressFingerprint(reconciled) !== progressFingerprint(saved);

      if (progressFingerprint(reconciled) !== progressFingerprint(progressRef.current)) {
        commitProgress(reconciled);
      }

      if (needsAnotherPush) {
        syncQueuedRef.current = true;
        setSyncStatus("syncing");
      } else {
        setSyncStatus("synced");
      }
    } catch (error) {
      console.warn("Suma sync failed:", error);
      if (userRef.current) {
        setSyncStatus("error");
        if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
        syncTimerRef.current = setTimeout(() => {
          syncTimerRef.current = null;
          if (userRef.current) void pushProgressRef.current();
        }, SYNC_RETRY_MS);
      }
    } finally {
      syncInFlightRef.current = false;
      if (syncQueuedRef.current) {
        syncQueuedRef.current = false;
        if (userRef.current) scheduleSyncRef.current(250);
      }
    }
  }, [commitProgress]);

  // Keep the latest callbacks reachable from timers and async work.
  useEffect(() => {
    scheduleSyncRef.current = scheduleSync;
    pushProgressRef.current = pushProgress;
  }, [scheduleSync, pushProgress]);

  // Load local progress, then see whether this browser also has an account session.
  useEffect(() => {
    let cancelled = false;

    const hydrate = async () => {
      // Yield one microtask so hydration sees the same initial state as the server.
      await Promise.resolve();
      if (cancelled) return;

      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = sanitizeProgress(JSON.parse(raw) as unknown);
          progressRef.current = parsed;
          lastWrittenRef.current = JSON.stringify(parsed);
          setProgress(parsed);
        }
      } catch {
        // Private mode, disabled storage, or corrupt JSON: start fresh in memory.
      }
      setReady(true);
      setToday(toDayKey(new Date()));

      try {
        const response = await fetch("/api/auth/me", { cache: "no-store" });
        if (!response.ok) throw new Error(`Account check failed (${response.status})`);
        const data = await readResponse(response);
        if (cancelled) return;

        if (data.available !== true) {
          setAccountAvailable(false);
          return;
        }
        setAccountAvailable(true);

        const sessionUser = parseUser(data.user);
        if (!sessionUser) return;

        const remote = data.progress ? sanitizeProgress(data.progress) : createEmptyProgress();
        const merged = mergeProgress(progressRef.current, remote);
        userRef.current = sessionUser;
        setUser(sessionUser);

        if (progressFingerprint(merged) !== progressFingerprint(progressRef.current)) {
          commitProgress(merged);
        }
        if (progressFingerprint(merged) !== progressFingerprint(remote)) {
          setSyncStatus("syncing");
          scheduleSyncRef.current(50);
        } else {
          setSyncStatus("synced");
        }
      } catch {
        if (!cancelled) setAccountAvailable(false);
      }
    };
    void hydrate();

    // Keep multiple open tabs in step.
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY || !event.newValue) return;
      try {
        const incoming = sanitizeProgress(JSON.parse(event.newValue) as unknown);
        if (progressFingerprint(incoming) === progressFingerprint(progressRef.current)) return;
        const merged = mergeProgress(progressRef.current, incoming);
        commitProgress(merged);
        if (userRef.current) scheduleSyncRef.current(400);
      } catch {
        // Ignore corrupt writes from elsewhere.
      }
    };
    window.addEventListener("storage", onStorage);

    return () => {
      cancelled = true;
      window.removeEventListener("storage", onStorage);
    };
  }, [commitProgress]);

  // Persist every progress change locally.
  useEffect(() => {
    if (!ready) return;
    const serialized = JSON.stringify(progress);
    if (lastWrittenRef.current === serialized) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
      lastWrittenRef.current = serialized;
    } catch {
      // Storage may be unavailable; progress still lives in memory.
    }
  }, [progress, ready]);

  // Keep the "today" key fresh if the app stays open across midnight.
  useEffect(() => {
    const refresh = () => setToday(toDayKey(new Date()));
    const interval = window.setInterval(refresh, 60_000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  // Clean up pending timers if the provider ever unmounts.
  useEffect(() => {
    return () => {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    };
  }, []);

  const recordAnswer = useCallback(
    (
      xpGained: number,
      evidence?: { skillId?: string | null; correct: boolean; firstTry: boolean },
    ) => {
      const now = new Date();
      commitProgress(
        recordAnswerWithEvidence(
          progressRef.current,
          xpGained,
          toDayKey(now),
          evidence?.skillId,
          evidence?.correct ?? false,
          evidence?.firstTry ?? false,
          now.toISOString(),
        ),
      );
      scheduleSyncRef.current();
    },
    [commitProgress],
  );

  const recordSkillCheck = useCallback(
    (skillId: string, correct: boolean) => {
      const now = new Date();
      commitProgress(
        recordCheckupEvidence(
          progressRef.current,
          skillId,
          correct,
          toDayKey(now),
          now.toISOString(),
        ),
      );
      scheduleSyncRef.current();
    },
    [commitProgress],
  );

  const markLessonComplete = useCallback(
    (lessonId: string, accuracy: number) => {
      const now = new Date();
      commitProgress(completeLesson(progressRef.current, lessonId, accuracy, toDayKey(now), now.toISOString()));
      scheduleSyncRef.current();
    },
    [commitProgress],
  );

  const registerAccount = useCallback(
    async (username: string, password: string): Promise<AccountResult> => {
      try {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password, progress: progressRef.current }),
          cache: "no-store",
        });
        const data = await readResponse(response);
        const sessionUser = parseUser(data.user);
        if (!response.ok || !sessionUser) {
          return {
            ok: false,
            error:
              typeof data.error === "string"
                ? data.error
                : "We couldn't create your account right now. Please try again.",
          };
        }
        const nextProgress = data.progress
          ? sanitizeProgress(data.progress)
          : progressRef.current;
        userRef.current = sessionUser;
        setUser(sessionUser);
        setAccountAvailable(true);
        commitProgress(nextProgress);
        setSyncStatus("synced");
        return { ok: true };
      } catch {
        return {
          ok: false,
          error: "We couldn't reach the server. Check your connection and try again.",
        };
      }
    },
    [commitProgress],
  );

  const loginAccount = useCallback(
    async (username: string, password: string): Promise<AccountResult> => {
      try {
        const response = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
          cache: "no-store",
        });
        const data = await readResponse(response);
        const sessionUser = parseUser(data.user);
        if (!response.ok || !sessionUser) {
          return {
            ok: false,
            error:
              typeof data.error === "string"
                ? data.error
                : "We couldn't sign you in right now. Please try again.",
          };
        }
        const remote = data.progress ? sanitizeProgress(data.progress) : createEmptyProgress();
        const merged = mergeProgress(progressRef.current, remote);
        userRef.current = sessionUser;
        setUser(sessionUser);
        setAccountAvailable(true);
        commitProgress(merged);
        if (progressFingerprint(merged) !== progressFingerprint(remote)) {
          setSyncStatus("syncing");
          scheduleSyncRef.current(50);
        } else {
          setSyncStatus("synced");
        }
        return { ok: true };
      } catch {
        return {
          ok: false,
          error: "We couldn't reach the server. Check your connection and try again.",
        };
      }
    },
    [commitProgress],
  );

  const logoutAccount = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
        cache: "no-store",
      });
    } catch {
      // Clear locally regardless; the session will expire on its own.
    }
    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    syncQueuedRef.current = false;
    userRef.current = null;
    setUser(null);
    setAccountAvailable(true);
    setSyncStatus("local");
  }, []);

  const deleteAccount = useCallback(async (password: string): Promise<AccountResult> => {
    try {
      const response = await fetch("/api/account", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
        cache: "no-store",
      });
      const data = await readResponse(response);
      if (!response.ok) {
        return {
          ok: false,
          error:
            typeof data.error === "string"
              ? data.error
              : "We couldn't delete your account right now. Please try again.",
        };
      }
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
      syncQueuedRef.current = false;
      userRef.current = null;
      setUser(null);
      setAccountAvailable(true);
      setSyncStatus("local");
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: "We couldn't reach the server. Check your connection and try again.",
      };
    }
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      progress,
      ready,
      user,
      accountAvailable,
      syncStatus,
      today,
      recordAnswer,
      recordSkillCheck,
      markLessonComplete,
      registerAccount,
      loginAccount,
      logoutAccount,
      deleteAccount,
    }),
    [
      progress,
      ready,
      user,
      accountAvailable,
      syncStatus,
      today,
      recordAnswer,
      recordSkillCheck,
      markLessonComplete,
      registerAccount,
      loginAccount,
      logoutAccount,
      deleteAccount,
    ],
  );

  return <AppContext value={value}>{children}</AppContext>;
}

export function useApp(): AppContextValue {
  const context = use(AppContext);
  if (!context) throw new Error("useApp must be used inside <AppProvider>");
  return context;
}

/** Convenience selector for the displayed (today-aware) streak count. */
export function useDisplayStreak(): number {
  const { progress, today, ready } = useApp();
  if (!ready || !today) return 0;
  return effectiveStreak(progress.streak, today);
}
