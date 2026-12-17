"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Cloud,
  CloudOff,
  Eye,
  EyeOff,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Trash2,
  UserRound,
  Zap,
  Flame,
} from "lucide-react";
import { useApp } from "@/components/app-provider";
import { effectiveStreak, getCourseState } from "@/lib/progress";

type Mode = "signup" | "login";

const USERNAME_PATTERN = /^[A-Za-z0-9_]+$/;

export function AccountPanel() {
  const {
    progress,
    ready,
    user,
    accountAvailable,
    syncStatus,
    today,
    registerAccount,
    loginAccount,
    logoutAccount,
    deleteAccount,
  } = useApp();

  const [mode, setMode] = useState<Mode>("signup");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [signingOut, setSigningOut] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const streak = ready && today ? effectiveStreak(progress.streak, today) : 0;
  const courseState = getCourseState(progress);
  const completed = courseState.completedCount;
  const totalLessons = courseState.totalCount;
  const hasLocalProgress =
    progress.xp > 0 || progress.streak.current > 0 || Object.keys(progress.lessons).length > 0;

  function switchMode(next: Mode) {
    setMode(next);
    setError(null);
    setPassword("");
    setShowPassword(false);
  }

  async function handleAuthSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setError(null);
    setNotice(null);

    const cleanUsername = username.trim();
    if (cleanUsername.length < 3 || cleanUsername.length > 20) {
      setError("Use 3–20 characters for your username.");
      return;
    }
    if (!USERNAME_PATTERN.test(cleanUsername)) {
      setError("Usernames can use letters, numbers, and underscores only.");
      return;
    }
    if (mode === "signup" && password.length < 8) {
      setError("Use at least 8 characters for your password.");
      return;
    }
    if (password.length === 0) {
      setError("Enter your password.");
      return;
    }

    setSubmitting(true);
    const result =
      mode === "signup"
        ? await registerAccount(cleanUsername, password)
        : await loginAccount(cleanUsername, password);
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error ?? "Something went wrong. Please try again.");
      return;
    }
    setPassword("");
    setUsername("");
    setShowPassword(false);
    setNotice(
      mode === "signup"
        ? "Account created. Your progress is now synced."
        : "Signed in. Your progress is now synced.",
    );
  }

  async function handleLogout() {
    if (signingOut) return;
    setSigningOut(true);
    await logoutAccount();
    setSigningOut(false);
    setDeleteOpen(false);
    setDeletePassword("");
    setDeleteError(null);
    setNotice("Signed out. Your progress still lives in this browser.");
  }

  async function handleDelete(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (deleting) return;
    setDeleteError(null);
    if (!deletePassword) {
      setDeleteError("Enter your password to confirm.");
      return;
    }
    setDeleting(true);
    const result = await deleteAccount(deletePassword);
    setDeleting(false);
    if (!result.ok) {
      setDeleteError(result.error ?? "We couldn't delete your account. Please try again.");
      return;
    }
    setDeleteOpen(false);
    setDeletePassword("");
    setNotice("Account deleted from the server. Progress saved in this browser remains.");
  }

  if (!ready || accountAvailable === null) {
    return (
      <div className="card-lg p-7 sm:p-8" aria-busy="true">
        <div className="soft-pulse">
          <div className="h-11 w-40 rounded-xl bg-ink/10" />
          <div className="mt-6 h-12 w-full rounded-xl bg-ink/10" />
          <div className="mt-3 h-12 w-full rounded-xl bg-ink/10" />
          <div className="mt-6 h-12 w-full rounded-xl bg-ink/10" />
        </div>
        <p className="mt-5 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
          Checking your account status…
        </p>
      </div>
    );
  }

  if (user) {
    const syncLabel =
      syncStatus === "syncing"
        ? "Syncing your latest changes…"
        : syncStatus === "error"
          ? "Sync paused. We'll retry automatically."
          : syncStatus === "synced"
            ? "All changes synced"
            : "Saved on this device";

    return (
      <div className="card-lg overflow-hidden">
        <div className="flex flex-col gap-4 border-b-2 border-ink bg-mint-soft px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-4">
            <span className="hard-sm grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-ink bg-cream font-display text-xl font-extrabold uppercase">
              {user.username.slice(0, 1)}
            </span>
            <div>
              <p className="eyebrow text-mint-deep">
                <span className="eyebrow-dot" aria-hidden="true" />
                Signed in
              </p>
              <h2 className="mt-1 font-display text-[1.85rem] font-extrabold leading-none tracking-[-0.035em]">
                @{user.username}
              </h2>
            </div>
          </div>
          <span
            className="chip w-fit bg-cream"
            role="status"
            aria-live="polite"
          >
            {syncStatus === "syncing" ? (
              <RefreshCw size={13} className="soft-pulse" aria-hidden="true" />
            ) : syncStatus === "error" ? (
              <CloudOff size={13} aria-hidden="true" />
            ) : (
              <Cloud size={13} aria-hidden="true" />
            )}
            {syncStatus === "synced" ? "Synced" : syncStatus === "syncing" ? "Syncing" : syncStatus === "error" ? "Retrying" : "Local"}
          </span>
        </div>

        <div className="p-6 sm:p-8">
          {notice ? (
            <div className="mb-5 flex items-start gap-2.5 rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-sm font-medium" role="status">
              <Check size={17} className="mt-0.5 shrink-0 text-mint-deep" aria-hidden="true" />
              {notice}
            </div>
          ) : null}

          <p className="text-[0.98rem] leading-relaxed text-ink-soft">{syncLabel}</p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <SignedInStat
              icon={<Flame size={15} strokeWidth={2.6} aria-hidden="true" />}
              value={String(streak)}
              label="Day streak"
              tone="bg-coral-soft"
            />
            <SignedInStat
              icon={<Zap size={15} strokeWidth={2.6} aria-hidden="true" />}
              value={String(progress.xp)}
              label="XP earned"
              tone="bg-sun"
            />
            <SignedInStat
              icon={<Check size={16} strokeWidth={3} aria-hidden="true" />}
              value={`${completed}/${totalLessons}`}
              label="Lessons done"
              tone="bg-cobalt-soft"
            />
          </div>

          <dl className="mt-7 divide-y-2 divide-dashed divide-ink/12 rounded-2xl border-2 border-ink/12 bg-paper px-4 text-sm">
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-ink-soft">Username</dt>
              <dd className="font-semibold text-ink">@{user.username}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-ink-soft">Password</dt>
              <dd className="font-semibold text-ink">Stored as a one-way hash</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-ink-soft">Email or phone</dt>
              <dd className="font-semibold text-ink">Not collected</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/learn" className="btn btn-primary flex-1">
              Keep learning
              <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              disabled={signingOut}
              className="btn btn-secondary"
            >
              {signingOut ? (
                <Loader2 size={17} className="animate-spin" aria-hidden="true" />
              ) : (
                <LogOut size={17} aria-hidden="true" />
              )}
              Sign out
            </button>
          </div>

          {/* Danger zone */}
          <div className="mt-8 border-t-2 border-dashed border-ink/15 pt-6">
            {!deleteOpen ? (
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-ink-soft">
                  Deleting removes your account and synced copy for good. Local browser progress stays.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDeleteOpen(true);
                    setDeleteError(null);
                  }}
                  className="shrink-0 self-start text-sm font-bold text-danger underline decoration-2 underline-offset-4 hover:text-ink sm:self-auto"
                >
                  Delete account
                </button>
              </div>
            ) : (
              <form onSubmit={handleDelete} className="rounded-2xl border-2 border-danger/40 bg-rose p-4 sm:p-5">
                <h3 className="flex items-center gap-2 font-display text-lg font-extrabold tracking-[-0.02em] text-ink">
                  <Trash2 size={18} aria-hidden="true" />
                  Delete @{user.username}?
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
                  This permanently removes your username, password hash, sessions, and synced
                  progress from the server. It cannot be undone. Progress saved in this browser
                  stays on this device.
                </p>
                {deleteError ? (
                  <p className="mt-3 flex items-start gap-2 rounded-xl border-2 border-danger/40 bg-cream px-3 py-2 text-sm font-medium text-ink" role="alert">
                    <CloudOff size={15} className="mt-0.5 shrink-0 text-danger" aria-hidden="true" />
                    {deleteError}
                  </p>
                ) : null}
                <label htmlFor="delete-password" className="field-label mt-4">
                  Confirm with your password
                </label>
                <input
                  id="delete-password"
                  name="delete-password"
                  type="password"
                  value={deletePassword}
                  onChange={(event) => setDeletePassword(event.target.value)}
                  className="field-input"
                  autoComplete="current-password"
                  placeholder="Your password"
                />
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <button type="submit" disabled={deleting} className="btn min-h-[2.9rem] border-danger bg-danger px-4 py-2 text-sm text-cream [box-shadow:3px_3px_0_0_var(--color-ink)]">
                    {deleting ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Trash2 size={16} aria-hidden="true" />}
                    Delete permanently
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeleteOpen(false);
                      setDeletePassword("");
                      setDeleteError(null);
                    }}
                    className="btn btn-secondary min-h-[2.9rem] px-4 py-2 text-sm"
                  >
                    Keep my account
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (!accountAvailable) {
    return (
      <div className="card-lg overflow-hidden">
        <div className="border-b-2 border-ink bg-sun-soft px-6 py-5 sm:px-8">
          <p className="eyebrow text-ink-soft">
            <span className="eyebrow-dot" aria-hidden="true" />
            Optional sync
          </p>
          <h2 className="mt-2 font-display text-[1.9rem] font-extrabold leading-none tracking-[-0.035em]">
            Sync isn&apos;t switched on here yet.
          </h2>
        </div>
        <div className="p-6 sm:p-8">
          {notice ? (
            <div className="mb-5 flex items-start gap-2.5 rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-sm font-medium" role="status">
              <Check size={17} className="mt-0.5 shrink-0 text-mint-deep" aria-hidden="true" />
              {notice}
            </div>
          ) : null}
          <p className="text-[0.98rem] leading-relaxed text-ink-soft">
            Everything else in Suma still works—and your XP, streak, and unlocked lessons are saved
            right here in this browser. Account sync simply needs a PostgreSQL database connected
            to this deployment before it can be used.
          </p>
          <div className="mt-5 rounded-2xl border-2 border-ink/12 bg-paper p-4">
            <p className="flex items-center gap-2 font-display text-[1.02rem] font-bold text-ink">
              <ShieldCheck size={18} aria-hidden="true" />
              What you keep without an account
            </p>
            <ul className="mt-2.5 space-y-1.5 text-sm text-ink-soft">
              <li>· Every lesson, question generator, explanation, and comeback question</li>
              <li>· XP, daily streak, and best scores saved locally</li>
              <li>· All 28 lessons across all six topics</li>
            </ul>
          </div>
          <Link href="/learn" className="btn btn-primary mt-6">
            Go to your course map
            <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="card-lg overflow-hidden">
      <div className="p-6 sm:p-8">
        {notice ? (
          <div className="mb-5 flex items-start gap-2.5 rounded-2xl border-2 border-ink bg-mint-soft px-4 py-3 text-sm font-medium" role="status">
            <Check size={17} className="mt-0.5 shrink-0 text-mint-deep" aria-hidden="true" />
            {notice}
          </div>
        ) : null}

        <div className="tab-switch" role="tablist" aria-label="Account options">
          <button
            type="button"
            role="tab"
            id="tab-signup"
            aria-selected={mode === "signup"}
            aria-controls="auth-form"
            data-active={mode === "signup" ? "true" : "false"}
            onClick={() => switchMode("signup")}
          >
            Create account
          </button>
          <button
            type="button"
            role="tab"
            id="tab-login"
            aria-selected={mode === "login"}
            aria-controls="auth-form"
            data-active={mode === "login" ? "true" : "false"}
            onClick={() => switchMode("login")}
          >
            Sign in
          </button>
        </div>

        <div className="mt-6">
          <h2 className="font-display text-[1.9rem] font-extrabold leading-[1.02] tracking-[-0.035em]">
            {mode === "signup" ? "Keep your progress on every device." : "Welcome back."}
          </h2>
          <p className="mt-2.5 text-[0.97rem] leading-relaxed text-ink-soft">
            {mode === "signup" ? (
              hasLocalProgress ? (
                <>
                  Your local progress—<strong className="font-semibold text-ink">{progress.xp} XP</strong>,{" "}
                  <strong className="font-semibold text-ink">
                    {streak} day{streak === 1 ? "" : "s"}
                  </strong>{" "}
                  of streak, and completed lessons—comes with you. No email needed.
                </>
              ) : (
                "Pick a username and password. Your XP, streak, and unlocked lessons will sync wherever you sign in."
              )
            ) : (
              "Sign in with your username and password. Progress saved on this device is merged with your account automatically."
            )}
          </p>

          <form id="auth-form" onSubmit={handleAuthSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="account-username" className="field-label">
                Username
              </label>
              <input
                id="account-username"
                name="username"
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="field-input"
                placeholder="e.g. number_ninja"
                autoComplete="username"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                maxLength={20}
                aria-describedby="username-hint"
                required
              />
              <p id="username-hint" className="mt-1.5 text-xs text-ink-soft">
                3–20 characters: letters, numbers, or underscores.
              </p>
            </div>

            <div>
              <label htmlFor="account-password" className="field-label">
                Password
              </label>
              <div className="relative">
                <input
                  id="account-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="field-input pr-12"
                  placeholder={mode === "signup" ? "At least 8 characters" : "Your password"}
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  maxLength={128}
                  aria-describedby={mode === "signup" ? "password-hint" : undefined}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-ink-soft transition-colors hover:bg-paper hover:text-ink"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
              {mode === "signup" ? (
                <p id="password-hint" className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                  At least 8 characters. No email is collected, so there is no password reset—store
                  it in a password manager.
                </p>
              ) : null}
            </div>

            {error ? (
              <p
                className="flex items-start gap-2 rounded-xl border-2 border-danger/40 bg-rose px-3.5 py-2.5 text-sm font-medium text-ink"
                role="alert"
              >
                <CloudOff size={16} className="mt-0.5 shrink-0 text-danger" aria-hidden="true" />
                {error}
              </p>
            ) : null}

            <button type="submit" disabled={submitting} className="btn btn-primary w-full">
              {submitting ? (
                <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              ) : mode === "signup" ? (
                <UserRound size={18} aria-hidden="true" />
              ) : (
                <ArrowRight size={18} aria-hidden="true" />
              )}
              {submitting ? "One moment…" : mode === "signup" ? "Create free account" : "Sign in"}
            </button>
          </form>

          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
            <ShieldCheck size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              No email, no phone number, no ads. By continuing you agree to keep your password
              private. Read the{" "}
              <Link href="/privacy" className="font-semibold text-ink underline underline-offset-2 hover:text-cobalt-deep">
                plain-English privacy note
              </Link>
              .
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

function SignedInStat({
  icon,
  value,
  label,
  tone,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  tone: string;
}) {
  return (
    <div className="hard-sm rounded-2xl border-2 border-ink bg-cream p-3">
      <span className={`grid h-8 w-8 place-items-center rounded-lg border-[1.5px] border-ink ${tone}`}>
        {icon}
      </span>
      <p className="mt-2.5 font-display text-[1.7rem] font-extrabold leading-none tracking-[-0.035em]">
        {value}
      </p>
      <p className="mt-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-ink-soft">
        {label}
      </p>
    </div>
  );
}
