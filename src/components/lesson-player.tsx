"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Lightbulb,
  ListChecks,
  LockKeyhole,
  RotateCcw,
  Sparkles,
  TriangleAlert,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import clsx from "clsx";
import { useApp } from "@/components/app-provider";
import { FractionBar } from "@/components/fraction-bar";
import { MathText } from "@/components/math-text";
import { getLessonById, getNextLesson, getPreviousTopic, lessonHref } from "@/lib/courses";
import { getLessonMethod, type LessonMethod } from "@/lib/methods";
import { hasAnswerInput, sanitizeTypedAnswer } from "@/lib/engine/check-answer";
import { generateLessonQuestions } from "@/lib/engine/generator";
import {
  continueLesson,
  createLessonSession,
  currentItem,
  lessonAccuracy,
  missedCount,
  submitAnswer,
  type LessonFeedback,
  type LessonItem,
  type LessonState,
} from "@/lib/engine/session";
import { getLessonStatus, type LessonStatus } from "@/lib/progress";

export function LessonPlayer({ lessonId }: { lessonId: string }) {
  const context = getLessonById(lessonId);
  const { progress, ready, user, recordAnswer, markLessonComplete } = useApp();

  const [session, setSession] = useState<LessonState | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [methodOpen, setMethodOpen] = useState(true);
  const completedRef = useRef(false);
  const continueButtonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const startButtonRef = useRef<HTMLButtonElement>(null);
  const solutionRef = useRef<HTMLElement>(null);
  const feedbackBarRef = useRef<HTMLDivElement>(null);
  const submitRef = useRef<() => void>(() => {});

  const status = context ? getLessonStatus(progress, lessonId) : null;
  const unlocked = status?.unlocked ?? false;
  const method = context ? getLessonMethod(context.lesson.id) : null;

  // Build a fresh set of questions once this lesson is known to be unlocked.
  useEffect(() => {
    if (!context || !ready || !unlocked || session !== null) return;
    const timer = window.setTimeout(() => {
      setSession(
        (existing) => existing ?? createLessonSession(generateLessonQuestions(context.lesson)),
      );
    }, 0);
    return () => window.clearTimeout(timer);
  }, [context, ready, unlocked, session]);

  // Persist completion exactly once per lesson attempt.
  useEffect(() => {
    if (!context || !session || session.status !== "complete" || completedRef.current) return;
    completedRef.current = true;
    markLessonComplete(context.lesson.id, lessonAccuracy(session));
  }, [context, session, markLessonComplete]);

  const current = session && session.status === "answering" ? currentItem(session) : null;
  const feedback = session?.status === "feedback" ? session.feedback : null;
  const answeringId = current?.id ?? null;
  const showMethodView =
    ready && unlocked && methodOpen && method !== null && session?.status !== "complete";
  const feedbackKey = feedback
    ? `${feedback.item.id}:${feedback.correct ? "correct" : "wrong"}`
    : null;

  // Focus the method's primary button when the briefing opens so keyboard users can start quickly.
  useEffect(() => {
    if (showMethodView) startButtonRef.current?.focus({ preventScroll: true });
  }, [showMethodView]);

  // When a detailed solution appears under the question, bring it into view above the fixed bar.
  useEffect(() => {
    if (!feedbackKey) return;
    const card = solutionRef.current;
    const bar = feedbackBarRef.current;
    if (!card || !bar) return;
    const frame = window.requestAnimationFrame(() => {
      const cardRect = card.getBoundingClientRect();
      const barTop = bar.getBoundingClientRect().top;
      const hiddenBelow = cardRect.bottom - (barTop - 14);
      if (hiddenBelow <= 0) return;
      const roomAbove = cardRect.top - 80;
      const delta = Math.min(hiddenBelow, Math.max(0, roomAbove));
      if (delta <= 0) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollBy({ top: delta, behavior: reduceMotion ? "auto" : "smooth" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [feedbackKey]);

  function handleContinue() {
    if (!session || session.status !== "feedback") return;
    setSession(continueLesson(session));
    setSelected(null);
    setInput("");
  }

  function submit() {
    if (!session || session.status !== "answering") return;
    const item = currentItem(session);
    if (!item) return;
    const raw = item.format === "choice" ? (selected ?? "") : input;
    if (!raw.trim() || !hasAnswerInput(item, raw)) return;

    const outcome = submitAnswer(session, raw);
    if (outcome.outcome === "invalid") return;

    // XP (0 for a miss), today's streak, and skill evidence are recorded immediately.
    const result = outcome.state.feedback;
    recordAnswer(
      outcome.xpGained,
      result
        ? {
            skillId: result.item.skillId,
            correct: result.correct,
            firstTry: result.firstAttempt,
          }
        : undefined,
    );
    setSession(outcome.state);
  }

  // Keep the keyboard handler pointing at the latest submit closure without re-binding listeners.
  useEffect(() => {
    submitRef.current = submit;
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submit();
  }

  // Move focus after feedback appears and when a new question begins.
  const statusKey = session?.status ?? "idle";
  useEffect(() => {
    if (statusKey === "feedback") {
      continueButtonRef.current?.focus({ preventScroll: true });
    }
  }, [statusKey]);

  useEffect(() => {
    if (!answeringId) return;
    window.scrollTo({ top: 0 });
    const isTyped = current?.format === "input";
    const timer = window.setTimeout(() => {
      if (isTyped) inputRef.current?.focus({ preventScroll: true });
    }, 90);
    return () => window.clearTimeout(timer);
  }, [answeringId, current]);

  // Number keys pick an option; Enter checks a selected option.
  useEffect(() => {
    if (!session || session.status !== "answering" || !current || current.format !== "choice") {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      const optionIndex = ["1", "2", "3", "4"].indexOf(event.key);
      if (optionIndex >= 0 && current.options && optionIndex < current.options.length) {
        event.preventDefault();
        setSelected(current.options[optionIndex]);
        return;
      }
      if (event.key === "Enter" && selected !== null && !target?.closest("button, a")) {
        event.preventDefault();
        submitRef.current();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [session, current, selected]);

  if (!context) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper px-4">
        <div className="card p-8 text-center">
          <h1 className="font-display text-2xl font-extrabold">We couldn&apos;t find that lesson.</h1>
          <Link href="/learn" className="btn btn-primary mt-5">
            Back to course map
          </Link>
        </div>
      </div>
    );
  }

  const { topic, lesson } = context;
  const nextLesson = getNextLesson(lesson.id);
  const displayItem = feedback?.item ?? current;
  const segmentIds = Array.from(
    { length: session?.totalInitial ?? 10 },
    (_, index) => `${lesson.id}:${index}`,
  );
  const masteredSet = new Set(session?.mastered ?? []);

  const shellStyle = {
    "--topic-color": topic.theme.accent,
    "--topic-color-deep": topic.theme.accentDeep,
  } as CSSProperties;

  const showLoading = !ready || (unlocked && !session && !showMethodView);
  const showLocked = ready && !unlocked;
  const showComplete = ready && session?.status === "complete";
  const showQuestion =
    !showMethodView && ready && session && session.status !== "complete" && (current || feedback);
  const hasProgress = Boolean(session && (session.mastered.length > 0 || session.retries > 0));

  return (
    <div className="lesson-shell relative flex min-h-screen flex-col bg-paper bg-grid" style={shellStyle}>
      {/* Lesson top bar */}
      <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex h-[66px] max-w-3xl items-center gap-3 px-4 sm:px-6">
          <Link href="/learn" className="icon-btn" aria-label="Exit lesson and return to course map" title="Exit lesson">
            <X size={19} strokeWidth={2.5} aria-hidden="true" />
          </Link>

          <div className="min-w-0 flex-1">
            <div
              className="flex gap-1.5"
              role="progressbar"
              aria-label="Lesson progress"
              aria-valuemin={0}
              aria-valuemax={session?.totalInitial ?? 10}
              aria-valuenow={masteredSet.size}
            >
              {segmentIds.map((id) => (
                <span
                  key={id}
                  className="segment"
                  data-filled={masteredSet.has(id) ? "true" : "false"}
                />
              ))}
            </div>
            <p className="mt-1.5 hidden font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft sm:block">
              {showMethodView
                ? "The method · read first"
                : session
                  ? `${masteredSet.size} of ${session.totalInitial} mastered`
                  : "Lesson progress"}
            </p>
          </div>

          {ready && unlocked && method && session?.status !== "complete" ? (
            <button
              type="button"
              onClick={() => setMethodOpen((open) => !open)}
              className="icon-btn shrink-0"
              style={showMethodView ? { background: "var(--color-sun)" } : undefined}
              aria-label={showMethodView ? "Back to practice" : "Show the method"}
              aria-pressed={showMethodView}
              title={showMethodView ? "Back to practice" : "Show the method"}
            >
              <BookOpen size={18} strokeWidth={2.5} aria-hidden="true" />
            </button>
          ) : null}

          <div
            className="hard-sm flex h-10 shrink-0 items-center gap-1.5 rounded-full border-2 border-ink bg-cream px-3 font-mono text-xs font-bold text-ink"
            title="XP earned in this lesson"
          >
            <Zap size={14} strokeWidth={2.6} className="fill-sun text-ink" aria-hidden="true" />
            <span>{session?.xpEarned ?? 0} XP</span>
          </div>
        </div>
      </header>

      {showLoading ? <LoadingView topicTitle={topic.title} /> : null}

      {showLocked && status ? (
        <LockedView topicSlug={topic.slug} status={status} lessonTitle={lesson.title} />
      ) : null}

      {showComplete && session ? (
        <CompletionView
          session={session}
          context={context}
          nextLesson={nextLesson}
          username={user?.username ?? null}
        />
      ) : null}

      {showMethodView && method ? (
        <MethodBriefing
          topic={topic}
          lessonNumber={lesson.number}
          method={method}
          hasProgress={hasProgress}
          startRef={startButtonRef}
          onStart={() => setMethodOpen(false)}
        />
      ) : null}

      {showQuestion && session ? (
        <>
          <main
            className={clsx(
              "mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 pt-8 sm:px-6 sm:pt-12",
              feedback ? "pb-[21rem] sm:pb-72" : "pb-44 sm:pb-36",
            )}
          >
            {displayItem ? (
              <QuestionView
                key={displayItem.id}
                item={displayItem}
                feedback={feedback}
                topicTitle={topic.title}
                lessonNumber={lesson.number}
                selected={selected}
                input={input}
                inputRef={inputRef}
                onSelect={setSelected}
                onInput={setInput}
                onSubmit={handleSubmit}
              />
            ) : null}

            {feedback?.item.steps && feedback.item.steps.length > 1 ? (
              <StepSolution
                steps={feedback.item.steps}
                correct={feedback.correct}
                cardRef={solutionRef}
              />
            ) : null}
          </main>

          {feedback && session.status === "feedback" ? (
            <FeedbackBar
              feedback={feedback}
              willComplete={session.queue.length === 0}
              continueRef={continueButtonRef}
              barRef={feedbackBarRef}
              onContinue={handleContinue}
            />
          ) : (
            <AnswerBar
              current={current}
              selected={selected}
              input={input}
              mastered={masteredSet.size}
              total={session.totalInitial}
              onSubmit={submit}
            />
          )}
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Loading and locked states                                           */
/* ------------------------------------------------------------------ */

function LoadingView({ topicTitle }: { topicTitle: string }) {
  return (
    <main
      className="mx-auto w-full max-w-3xl flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14"
      aria-busy="true"
      aria-label={`Preparing your ${topicTitle} questions`}
    >
      <div className="soft-pulse">
        <div className="h-4 w-44 rounded-full bg-ink/10" />
        <div className="mt-6 h-12 w-[85%] rounded-2xl bg-ink/10" />
        <div className="mt-3 h-12 w-1/2 rounded-2xl bg-ink/10" />
        <div className="mt-9 grid grid-cols-1 gap-3 min-[560px]:grid-cols-2">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="h-[4.55rem] rounded-[1.15rem] border-2 border-ink/10 bg-cream" />
          ))}
        </div>
      </div>
      <p className="mt-8 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
        Building ten fresh questions…
      </p>
    </main>
  );
}

function LockedView({
  topicSlug,
  status,
  lessonTitle,
}: {
  topicSlug: string;
  status: LessonStatus;
  lessonTitle: string;
}) {
  const required = status.requiredEntry;
  const blockingTopic = getPreviousTopic(topicSlug) ?? required?.topic ?? null;
  const requiredHref = required
    ? lessonHref(required.topic.slug, required.lesson.slug)
    : "/learn";

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-12 sm:px-6">
      <div className="hard-lg animate-pop rounded-[2rem] border-2 border-ink bg-cream p-6 text-center sm:p-10">
        <span className="hard-sm mx-auto grid h-16 w-16 place-items-center rounded-2xl border-2 border-ink bg-sun">
          <LockKeyhole size={28} strokeWidth={2.3} aria-hidden="true" />
        </span>
        <p className="eyebrow mt-6 justify-center text-ink-soft">Not yet unlocked</p>
        <h1 className="mt-3 font-display text-[2.15rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-ink sm:text-[2.6rem]">
          This lesson is a little further down the trail.
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-ink-soft">
          {required ? (
            status.lockReason === "topic" ? (
              <>
                This topic opens after you finish{" "}
                <strong className="font-semibold text-ink">
                  {blockingTopic?.title ?? required.topic.title}
                </strong>
                . Your next step is{" "}
                <strong className="font-semibold text-ink">“{required.lesson.title}”</strong> in{" "}
                {required.topic.title}—keep going, then{" "}
                <strong className="font-semibold text-ink">“{lessonTitle}”</strong> will be ready.
              </>
            ) : (
              <>
                Lessons unlock in order. Finish{" "}
                <strong className="font-semibold text-ink">“{required.lesson.title}”</strong> in{" "}
                {required.topic.title} first, then{" "}
                <strong className="font-semibold text-ink">“{lessonTitle}”</strong> will be waiting.
              </>
            )
          ) : (
            "Lessons unlock in order. Head back to the course map to see what comes next."
          )}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href={requiredHref} className="btn btn-primary">
            {required ? `Go to lesson ${required.lesson.number}` : "Open your next lesson"}
            <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
          </Link>
          <Link href={`/topics/${topicSlug}`} className="btn btn-secondary">
            About this topic
          </Link>
        </div>
      </div>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* Method briefing                                                     */
/* ------------------------------------------------------------------ */

function MethodBriefing({
  topic,
  lessonNumber,
  method,
  hasProgress,
  startRef,
  onStart,
}: {
  topic: NonNullable<ReturnType<typeof getLessonById>>["topic"];
  lessonNumber: string;
  method: LessonMethod;
  hasProgress: boolean;
  startRef: React.RefObject<HTMLButtonElement | null>;
  onStart: () => void;
}) {
  const actionLabel = hasProgress ? "Back to practice" : "Start practice · 10 questions";

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      <div className="animate-fade-up">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="eyebrow text-ink-soft">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-ink"
              style={{ background: "var(--topic-color)" }}
              aria-hidden="true"
            />
            {topic.title} · Lesson {lessonNumber} · The method
          </p>
          <button
            type="button"
            onClick={onStart}
            className="inline-flex min-h-[2.25rem] items-center gap-1.5 rounded-full px-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft underline decoration-ink/25 decoration-2 underline-offset-4 transition-colors hover:text-ink"
          >
            {hasProgress ? "Back to practice" : "Skip to practice"}
            <ArrowRight size={13} strokeWidth={2.6} aria-hidden="true" />
          </button>
        </div>

        <h1 className="mt-4 font-display text-[clamp(2.1rem,6vw,3.1rem)] font-extrabold leading-[1.04] tracking-[-0.048em] text-ink">
          {method.title}
        </h1>
      </div>

      <div className="mt-7 grid gap-5 md:grid-cols-2 lg:gap-6">
        <section
          aria-labelledby="method-plain-heading"
          className="hard animate-fade-up flex flex-col rounded-[1.6rem] border-2 border-ink bg-sun-soft p-5 sm:p-6"
        >
          <div className="flex items-center gap-3">
            <span className="hard-sm grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-sun">
              <Lightbulb size={19} strokeWidth={2.5} aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                Start here
              </p>
              <h2
                id="method-plain-heading"
                className="font-display text-[1.35rem] font-extrabold leading-tight tracking-[-0.025em] text-ink"
              >
                In plain words
              </h2>
            </div>
          </div>
          <p className="mt-4 text-[1.06rem] leading-relaxed text-ink/85">
            <MathText text={method.plainTalk} />
          </p>
        </section>

        <section
          aria-labelledby="method-why-heading"
          className="hard animate-fade-up flex flex-col rounded-[1.6rem] border-2 border-ink bg-cream p-5 sm:p-6"
        >
          <div className="flex items-center gap-3">
            <span className="hard-sm grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-mint-soft">
              <Compass size={19} strokeWidth={2.5} aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                What is it for?
              </p>
              <h2
                id="method-why-heading"
                className="font-display text-[1.35rem] font-extrabold leading-tight tracking-[-0.025em] text-ink"
              >
                Why you&apos;ll use it
              </h2>
            </div>
          </div>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-ink/85">
            <MathText text={method.why} />
          </p>
          <ul className="mt-4 space-y-2.5">
            {method.uses.map((use) => (
              <li
                key={use}
                className="flex items-start gap-2.5 text-[0.94rem] leading-snug text-ink/85"
              >
                <span
                  className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-mint-soft"
                  aria-hidden="true"
                >
                  <Check size={11} strokeWidth={3.2} />
                </span>
                <span className="min-w-0">
                  <MathText text={use} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.03fr_0.97fr] lg:items-start lg:gap-6">
        <section
          aria-labelledby="method-recipe-heading"
          className="hard animate-fade-up rounded-[1.6rem] border-2 border-ink bg-cream p-5 sm:p-6"
        >
          <div className="flex items-center gap-3">
            <span className="hard-sm grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-sun">
              <ListChecks size={19} strokeWidth={2.5} aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                The recipe
              </p>
              <h2
                id="method-recipe-heading"
                className="font-display text-[1.35rem] font-extrabold leading-tight tracking-[-0.025em] text-ink"
              >
                How to do it, step by step
              </h2>
            </div>
          </div>
          <p className="mt-4 rounded-2xl border-2 border-ink/10 bg-paper/70 px-4 py-3 text-[0.93rem] leading-relaxed text-ink-soft">
            <span className="mr-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink/55">
              The big idea ·
            </span>
            <MathText text={method.idea} />
          </p>
          <ol className="mt-5 space-y-4">
            {method.steps.map((step, index) => (
              <li key={index} className="flex gap-3.5">
                <span className="hard-sm mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper font-mono text-[11px] font-bold text-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[1.04rem] font-bold leading-snug tracking-[-0.01em] text-ink">
                    {step.title}
                  </p>
                  <p className="mt-1 text-[0.94rem] leading-relaxed text-ink-soft">
                    <MathText text={step.detail} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="animate-fade-up space-y-5">
          <section
            aria-labelledby="method-example-heading"
            className="hard overflow-hidden rounded-[1.6rem] border-2 border-ink bg-cream"
          >
            <div
              className="bg-grid-fine border-b-2 border-ink px-5 py-4 sm:px-6"
              style={{ backgroundColor: topic.theme.soft }}
            >
              <p className="eyebrow" style={{ color: topic.theme.accentDeep }}>
                <span className="eyebrow-dot" aria-hidden="true" />
                Worked example
              </p>
              <h2
                id="method-example-heading"
                className="mt-2 font-display text-[1.4rem] font-extrabold leading-snug tracking-[-0.03em] text-ink"
              >
                <MathText text={method.example.problem} />
              </h2>
            </div>
            <div className="px-5 py-5 sm:px-6">
              <ol className="space-y-4">
                {method.example.lines.map((line, index) => (
                  <li key={index} className="grid grid-cols-[1.35rem_1fr] gap-x-2">
                    <span
                      className="pt-1 font-mono text-[10px] font-bold text-ink/40"
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                    <div className="min-w-0 border-l-2 border-ink/10 pl-3">
                      <p className="font-display text-[1.1rem] font-bold leading-snug tracking-[-0.01em] text-ink">
                        <MathText text={line.work} />
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                        <MathText text={line.note} />
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="hard-sm mt-5 flex items-center justify-between gap-3 rounded-2xl border-2 border-ink bg-ink px-4 py-3 text-cream">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-cream/65">
                  Answer
                </span>
                <span className="text-right font-display text-lg font-extrabold leading-tight text-sun">
                  <MathText text={method.example.answer} />
                </span>
              </div>
            </div>
          </section>

          <aside className="hard-sm flex gap-3 rounded-[1.4rem] border-2 border-ink bg-coral-soft p-4 sm:p-5">
            <span
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-cream"
              aria-hidden="true"
            >
              <TriangleAlert size={16} strokeWidth={2.6} />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                Watch out
              </p>
              <p className="mt-1 text-[0.93rem] leading-relaxed text-ink/80">
                <MathText text={method.watchOut} />
              </p>
            </div>
          </aside>
        </div>
      </div>

      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-center text-sm leading-relaxed text-ink-soft sm:text-left">
          You can reopen the method any time during practice. Tap the book icon in the top bar.
        </p>
        <button
          ref={startRef}
          type="button"
          onClick={onStart}
          className="btn btn-primary btn-lg w-full shrink-0 sm:w-auto"
        >
          {actionLabel}
          <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
        </button>
      </div>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* Detailed step-by-step solution                                      */
/* ------------------------------------------------------------------ */

function StepSolution({
  steps,
  correct,
  cardRef,
}: {
  steps: string[];
  correct: boolean;
  cardRef: React.RefObject<HTMLElement | null>;
}) {
  return (
    <section
      ref={cardRef}
      aria-label="Step-by-step solution"
      className="hard animate-fade-up mt-7 scroll-mt-24 rounded-[1.5rem] border-2 border-ink bg-cream p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={clsx(
              "hard-sm grid h-9 w-9 shrink-0 place-items-center rounded-xl border-2 border-ink",
              correct ? "bg-mint-soft" : "bg-coral-soft",
            )}
            aria-hidden="true"
          >
            <ListChecks size={17} strokeWidth={2.6} />
          </span>
          <h2 className="font-display text-xl font-extrabold tracking-[-0.025em] text-ink">
            Step-by-step solution
          </h2>
        </div>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
          {steps.length} steps
        </span>
      </div>
      <ol className="mt-4 space-y-3">
        {steps.map((step, index) => (
          <li key={index} className="flex gap-3">
            <span className="hard-sm mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun font-mono text-[11px] font-bold text-ink">
              {index + 1}
            </span>
            <p className="min-w-0 pt-0.5 text-[0.96rem] leading-relaxed text-ink/85">
              <MathText text={step} />
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Question view                                                       */
/* ------------------------------------------------------------------ */

function QuestionView({
  item,
  feedback,
  topicTitle,
  lessonNumber,
  selected,
  input,
  inputRef,
  onSelect,
  onInput,
  onSubmit,
}: {
  item: LessonItem;
  feedback: LessonFeedback | null;
  topicTitle: string;
  lessonNumber: string;
  selected: string | null;
  input: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onSelect: (value: string) => void;
  onInput: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const kindLabel =
    item.format === "choice"
      ? "Pick one answer"
      : item.answerKind === "fraction"
        ? "Type a fraction"
        : item.answerKind === "decimal"
          ? "Type a decimal"
          : item.inputMode === "text"
            ? "Type an integer"
            : "Type the answer";
  const inputMode =
    item.inputMode ?? (item.answerKind === "integer" ? "numeric" : "text");
  const placeholder =
    item.placeholder ??
    (item.answerKind === "fraction"
      ? "3/4"
      : item.answerKind === "decimal"
        ? "0.75"
        : inputMode === "text"
          ? "-7"
          : "42");

  return (
    <div className="animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="eyebrow text-ink-soft">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-ink"
            style={{ background: "var(--topic-color)" }}
            aria-hidden="true"
          />
          {topicTitle} · Lesson {lessonNumber} · {kindLabel}
        </p>
        {item.isComeback ? (
          <span className="animate-pop inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-coral-soft px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink">
            <RotateCcw size={13} strokeWidth={2.6} aria-hidden="true" />
            Comeback
          </span>
        ) : null}
      </div>

      <h1 className="mt-5 font-display text-[clamp(2rem,5.8vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.042em] text-ink">
        <MathText text={item.prompt} />
      </h1>

      {item.visual?.kind === "bar" ? (
        <FractionBar parts={item.visual.parts} filled={item.visual.filled} />
      ) : null}

      <div className="mt-7 sm:mt-8">
        {item.format === "choice" && item.options ? (
          <ChoiceOptions
            item={item}
            selected={selected}
            feedback={feedback}
            onSelect={onSelect}
          />
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <label htmlFor="answer-input" className="sr-only">
              Your answer
            </label>
            <input
              ref={inputRef}
              id="answer-input"
              name="answer"
              type="text"
              value={input}
              onChange={(event) => onInput(sanitizeTypedAnswer(item, event.target.value))}
              disabled={feedback !== null}
              inputMode={inputMode}
              pattern={item.answerKind === "integer" && inputMode === "numeric" ? "[0-9]*" : undefined}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              enterKeyHint="done"
              maxLength={item.answerKind === "integer" ? 8 : item.answerKind === "fraction" ? 11 : 10}
              placeholder={placeholder}
              className="answer-input"
              aria-describedby="answer-hint"
              aria-invalid={feedback ? !feedback.correct : undefined}
            />
            <p id="answer-hint" className="mx-auto mt-3.5 max-w-md text-center text-sm leading-relaxed text-ink-soft">
              {item.answerKind === "fraction" ? (
                <>
                  Write a fraction with a slash, like <strong className="font-semibold text-ink">3/4</strong>.
                  {" "}Equivalent fractions are accepted unless the question asks for simplest form.
                </>
              ) : item.answerKind === "decimal" ? (
                <>
                  Type a decimal, like <strong className="font-semibold text-ink">0.75</strong>.
                </>
              ) : inputMode === "text" ? (
                "Type an integer. Negative numbers are allowed."
              ) : (
                "Type a whole number."
              )}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

function ChoiceOptions({
  item,
  selected,
  feedback,
  onSelect,
}: {
  item: LessonItem;
  selected: string | null;
  feedback: LessonFeedback | null;
  onSelect: (value: string) => void;
}) {
  const options = item.options ?? [];
  const isSymbolSet = options.every((option) => ["<", ">", "="].includes(option));
  const locked = feedback !== null;
  const columns = isSymbolSet
    ? "grid-cols-3"
    : options.length === 2
      ? "grid-cols-2"
      : "grid-cols-1 min-[560px]:grid-cols-2";

  return (
    <div className={clsx("grid gap-3", columns)} role="group" aria-label="Answer choices">
      {options.map((option, index) => {
        let state: "correct" | "wrong" | "muted" | undefined;
        if (feedback) {
          if (option === feedback.correctAnswer) state = "correct";
          else if (option === selected) state = "wrong";
          else state = "muted";
        }

        return (
          <button
            key={option}
            type="button"
            className="option-btn"
            data-selected={selected === option ? "true" : "false"}
            data-state={state}
            disabled={locked}
            aria-pressed={selected === option}
            onClick={() => {
              if (!locked) onSelect(option);
            }}
          >
            <span className="option-key" aria-hidden="true">
              {String.fromCharCode(65 + index)}
            </span>
            <span className={clsx("flex-1", isSymbolSet && "option-symbol")}>
              <MathText text={option} />
            </span>
            {state === "correct" ? (
              <Check
                size={21}
                strokeWidth={3}
                className="shrink-0 text-mint-deep"
                aria-hidden="true"
              />
            ) : null}
            {state === "wrong" ? (
              <X size={21} strokeWidth={3} className="shrink-0 text-danger" aria-hidden="true" />
            ) : null}
            {feedback && option === feedback.correctAnswer ? (
              <span className="sr-only">Correct answer</span>
            ) : null}
            {feedback && state === "wrong" ? (
              <span className="sr-only">Your answer, incorrect</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bottom bars                                                         */
/* ------------------------------------------------------------------ */

function AnswerBar({
  current,
  selected,
  input,
  mastered,
  total,
  onSubmit,
}: {
  current: LessonItem | null;
  selected: string | null;
  input: string;
  mastered: number;
  total: number;
  onSubmit: () => void;
}) {
  const canSubmit = Boolean(
    current &&
      (current.format === "choice"
        ? selected !== null
        : input.trim().length > 0 && hasAnswerInput(current, input)),
  );

  const hint = !current
    ? ""
    : current.format === "choice"
      ? selected
        ? "Ready when you are. Check your answer."
        : "Pick the answer that fits."
      : current.answerKind === "fraction"
        ? "Enter to check · use a slash for fractions"
        : "Enter to check";

  return (
    <div className="lesson-action-bar fixed inset-x-0 bottom-0 z-30">
      <div className="mx-auto flex max-w-3xl flex-col gap-2.5 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="hidden text-sm text-ink-soft sm:block" aria-live="polite">
          {hint}
        </p>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
          <span className="text-center font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft sm:hidden">
            {mastered} of {total} mastered
          </span>
          <button
            type="button"
            onClick={onSubmit}
            disabled={!canSubmit}
            className="btn btn-primary w-full sm:w-auto sm:min-w-[190px]"
          >
            Check answer
            <Check size={18} strokeWidth={2.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

function FeedbackBar({
  feedback,
  willComplete,
  continueRef,
  barRef,
  onContinue,
}: {
  feedback: LessonFeedback;
  willComplete: boolean;
  continueRef: React.RefObject<HTMLButtonElement | null>;
  barRef: React.RefObject<HTMLDivElement | null>;
  onContinue: () => void;
}) {
  return (
    <div
      ref={barRef}
      className={clsx(
        "feedback-bar animate-fade-up fixed inset-x-0 bottom-0 z-40",
        feedback.correct ? "bg-mint-soft" : "bg-rose",
      )}
      role="status"
      aria-live="polite"
    >
      <div className="mx-auto max-w-3xl px-4 pt-4 sm:px-6 sm:pt-5">
        <div className="flex items-start gap-3.5">
          <span
            className={clsx(
              "grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink",
              feedback.correct ? "bg-mint text-cream" : "bg-coral text-ink",
            )}
            aria-hidden="true"
          >
            {feedback.correct ? (
              <Check size={21} strokeWidth={3} />
            ) : (
              <X size={21} strokeWidth={3} />
            )}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <p className="font-display text-[1.35rem] font-extrabold leading-tight tracking-[-0.025em] text-ink">
                {feedbackHeading(feedback)}
              </p>
              {feedback.correct && feedback.xpGained > 0 ? (
                <span className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-ink bg-cream px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink">
                  <Zap size={11} strokeWidth={2.6} className="fill-sun text-ink" aria-hidden="true" />
                  +{feedback.xpGained} XP
                </span>
              ) : null}
            </div>

            {!feedback.correct ? (
              <p className="mt-1 font-display text-[1.05rem] font-bold leading-snug text-ink">
                Correct answer: <MathText text={feedback.correctAnswer} />
              </p>
            ) : null}

            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink/80">
              <MathText text={feedback.explanation} inline />
            </p>

            {!feedback.correct ? (
              <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium leading-snug text-ink-soft">
                <RotateCcw size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                We&apos;ll bring a question like this back before you finish.
              </p>
            ) : null}
          </div>
        </div>

        <button
          ref={continueRef}
          type="button"
          onClick={onContinue}
          className="btn btn-primary mt-4 w-full"
        >
          {willComplete ? "See my results" : "Continue"}
          <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function feedbackHeading(feedback: LessonFeedback): string {
  let hash = 0;
  for (let index = 0; index < feedback.item.id.length; index++) {
    hash = (hash * 31 + feedback.item.id.charCodeAt(index)) % 9973;
  }
  if (!feedback.correct) {
    return ["Not quite—yet.", "Almost there.", "Good try. Let's fix it."][hash % 3];
  }
  if (feedback.firstAttempt) {
    return ["Nailed it!", "Exactly right!", "That's it!"][hash % 3];
  }
  return ["Comeback complete!", "Fixed it—nice.", "See? It sticks."][hash % 3];
}

/* ------------------------------------------------------------------ */
/* Completion                                                          */
/* ------------------------------------------------------------------ */

function CompletionView({
  session,
  context,
  nextLesson,
  username,
}: {
  session: LessonState;
  context: NonNullable<ReturnType<typeof getLessonById>>;
  nextLesson: ReturnType<typeof getNextLesson>;
  username: string | null;
}) {
  const accuracy = lessonAccuracy(session);
  const missed = missedCount(session);
  const cleanSweep = missed === 0;
  const newTopicUnlocked =
    nextLesson && nextLesson.topic.slug !== context.topic.slug ? nextLesson.topic : null;

  return (
    <main className="relative mx-auto w-full max-w-2xl flex-1 px-4 pb-16 pt-9 sm:px-6 sm:pt-14">
      <div className="hard-lg relative overflow-hidden rounded-[2rem] border-2 border-ink bg-cream">
        <Confetti />

        <div
          className="bg-grid-fine relative border-b-2 border-ink px-6 py-8 text-center sm:px-10 sm:py-10"
          style={{ backgroundColor: context.topic.theme.soft }}
        >
          <div className="animate-pop hard mx-auto grid h-20 w-20 place-items-center rounded-full border-2 border-ink bg-sun text-ink">
            <Trophy size={34} strokeWidth={2.2} aria-hidden="true" />
          </div>
          <p
            className="eyebrow mt-6 justify-center"
            style={{ color: context.topic.theme.accentDeep }}
          >
            <span className="eyebrow-dot" aria-hidden="true" />
            {context.topic.title} · Lesson {context.lesson.number} complete
          </p>
          <h1 className="mt-2 font-display text-[2.6rem] font-extrabold leading-[0.94] tracking-[-0.05em] text-ink sm:text-[3.35rem]">
            {cleanSweep ? "Clean sweep!" : "You stuck with it."}
          </h1>
          <p className="mx-auto mt-3.5 max-w-md text-[1rem] leading-relaxed text-ink/75">
            {cleanSweep ? (
              <>
                Ten first-try answers in {context.topic.title.toLowerCase()}. That&apos;s a strong
                sign this idea is clicking.
              </>
            ) : (
              <>
                Every question answered correctly in the end—including{" "}
                {missed === 1 ? "one you fixed on a comeback" : `${missed} you fixed on comebacks`}.
                That&apos;s how it sticks.
              </>
            )}
          </p>
          {newTopicUnlocked ? (
            <div className="hard-sm mt-5 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink">
              <Sparkles size={14} strokeWidth={2.5} aria-hidden="true" />
              New topic unlocked: {newTopicUnlocked.title}
            </div>
          ) : null}
        </div>

        <div className="relative p-5 sm:p-9">
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
            <ResultStat
              value={`+${session.xpEarned}`}
              label="XP earned"
              tone="bg-sun"
              icon={<Zap size={16} strokeWidth={2.6} aria-hidden="true" />}
            />
            <ResultStat
              value={`${session.firstTryCorrect}/${session.totalInitial}`}
              label="First-try correct"
              tone="bg-mint-soft"
              icon={<Check size={17} strokeWidth={2.8} aria-hidden="true" />}
            />
            <ResultStat
              value={String(missed)}
              label={missed === 1 ? "Comeback fixed" : "Comebacks fixed"}
              tone="bg-coral-soft"
              icon={<RotateCcw size={16} strokeWidth={2.5} aria-hidden="true" />}
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm text-ink-soft">
            <span>
              First-try accuracy: <strong className="font-semibold text-ink">{accuracy}%</strong>
            </span>
            <span aria-hidden="true" className="text-ink/25">
              ·
            </span>
            <span>
              {session.retries === 0
                ? "No retries needed"
                : `${session.retries} retr${session.retries === 1 ? "y" : "ies"} before it clicked`}
            </span>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            {nextLesson ? (
              <Link
                href={lessonHref(nextLesson.topic.slug, nextLesson.lesson.slug)}
                className="btn btn-primary flex-1"
              >
                Next: {nextLesson.lesson.title}
                <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
              </Link>
            ) : (
              <Link href="/learn" className="btn btn-primary flex-1">
                You finished every lesson!
                <Sparkles size={18} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            )}
            <Link href="/learn" className="btn btn-secondary">
              Course map
            </Link>
          </div>

          <p className="mt-5 text-center text-xs leading-relaxed text-ink-soft">
            {username ? (
              <>
                Synced to <strong className="font-semibold text-ink">@{username}</strong>. Your
                streak is safe across devices.
              </>
            ) : (
              <>
                Saved in this browser. Want your streak on every device?{" "}
                <Link
                  href="/account"
                  className="font-semibold text-ink underline underline-offset-2 hover:text-cobalt-deep"
                >
                  Add a free account
                </Link>
                —no email needed.
              </>
            )}
          </p>
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-ink-soft">
        Want different numbers? Replay this lesson from the course map any time.{" "}
        <Link
          href="/skills"
          className="font-semibold text-ink underline underline-offset-2 hover:text-cobalt-deep"
        >
          See how it moved your skill map
        </Link>
        .
      </p>
    </main>
  );
}

function ResultStat({
  value,
  label,
  tone,
  icon,
}: {
  value: string;
  label: string;
  tone: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="hard-sm rounded-2xl border-2 border-ink bg-cream p-3 text-center sm:p-4">
      <span className={`mx-auto grid h-8 w-8 place-items-center rounded-lg border-[1.5px] border-ink ${tone}`}>
        {icon}
      </span>
      <p className="mt-2.5 font-display text-[1.65rem] font-extrabold leading-none tracking-[-0.035em] text-ink sm:text-[2rem]">
        {value}
      </p>
      <p className="mt-1.5 font-mono text-[9px] font-semibold uppercase leading-tight tracking-[0.08em] text-ink-soft sm:text-[10px]">
        {label}
      </p>
    </div>
  );
}

function Confetti() {
  const colors = [
    "var(--color-sun)",
    "var(--color-coral)",
    "var(--color-cobalt)",
    "var(--color-mint)",
    "var(--color-lilac)",
  ];
  const pieces = Array.from({ length: 20 }, (_, index) => ({
    left: (index * 47 + 9) % 96,
    delay: (index % 7) * 0.09,
    duration: 2.3 + (index % 5) * 0.32,
    drift: (index % 2 === 0 ? 1 : -1) * (((index * 37) % 90) + 20),
    spin: 320 + (index % 4) * 160,
    color: colors[index % colors.length],
    round: index % 4 === 0,
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
      {pieces.map((piece, index) => (
        <span
          key={index}
          className={clsx("confetti-piece", piece.round && "rounded-full")}
          style={
            {
              left: `${piece.left}%`,
              animationDelay: `${piece.delay}s`,
              animationDuration: `${piece.duration}s`,
              background: piece.color,
              "--drift": `${piece.drift}px`,
              "--spin": `${piece.spin}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
