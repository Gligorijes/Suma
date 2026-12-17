"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  LockKeyhole,
  RotateCcw,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import clsx from "clsx";
import { useApp } from "@/components/app-provider";
import { MathText } from "@/components/math-text";
import {
  CHECKUP_STEPS,
  advanceCheckup,
  createCheckupSession,
  describeRootGap,
  submitCheckupAnswer,
  summarizeCheckup,
  type CheckupRecord,
  type CheckupState,
  type CheckupSummary,
} from "@/lib/checkup";
import { getLessonById, getPreviousTopic, lessonHref } from "@/lib/courses";
import { hasAnswerInput } from "@/lib/engine/check-answer";
import { createRandomSeed } from "@/lib/engine/rng";
import type { Question } from "@/lib/engine/types";
import { getLessonStatus, getNextLearningStep, type Progress } from "@/lib/progress";
import { SKILL_MAP } from "@/lib/skills";

const MAX_QUESTIONS = 8;

type Phase =
  | { name: "intro" }
  | { name: "active"; state: CheckupState }
  | { name: "results"; summary: CheckupSummary };

function isFoundationStep(stepId: string | null | undefined): boolean {
  return stepId === "probe-fraction-add" || stepId === "probe-order-ops";
}

export function CheckupPlayer() {
  const { progress, ready, recordSkillCheck } = useApp();
  const [phase, setPhase] = useState<Phase>({ name: "intro" });
  const [selected, setSelected] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const continueRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const activeTopRef = useRef<HTMLDivElement>(null);
  const resultsTopRef = useRef<HTMLDivElement>(null);

  const state = phase.name === "active" ? phase.state : null;
  const feedback = state?.status === "feedback" ? state.feedback : null;
  const current = state?.status === "question" ? state.current : null;
  const question = current?.question ?? null;
  const questionId = question?.id ?? null;

  const start = useCallback(() => {
    setPhase({ name: "active", state: createCheckupSession(createRandomSeed()) });
    setSelected(null);
    setInput("");
  }, []);

  const submit = useCallback(
    (raw: string | null) => {
      if (phase.name !== "active" || phase.state.status !== "question") return;
      const result = submitCheckupAnswer(phase.state, raw);
      if (!result.record) return;
      recordSkillCheck(result.record.skillId, result.record.correct);
      setPhase({ name: "active", state: result.state });
    },
    [phase, recordSkillCheck],
  );

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!current) return;
      submit(current.question.format === "choice" ? selected : input);
    },
    [current, selected, input, submit],
  );

  const advance = useCallback(() => {
    if (phase.name !== "active" || phase.state.status !== "feedback") return;
    const next = advanceCheckup(phase.state);
    setSelected(null);
    setInput("");
    if (next.status === "complete") {
      setPhase({ name: "results", summary: summarizeCheckup(next.records) });
    } else {
      setPhase({ name: "active", state: next });
    }
  }, [phase]);

  // Focus the continue button once feedback is showing; this also scrolls it into view if needed.
  const feedbackCount =
    phase.name === "active" && phase.state.status === "feedback"
      ? phase.state.records.length
      : null;
  useEffect(() => {
    if (feedbackCount !== null) continueRef.current?.focus();
  }, [feedbackCount]);

  // Bring each fresh question (or the results) into view, and focus typed inputs.
  useEffect(() => {
    if (!questionId || !question) return;
    activeTopRef.current?.scrollIntoView({ block: "start" });
    if (question.format !== "input") return;
    const timer = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 90);
    return () => window.clearTimeout(timer);
  }, [questionId, question]);

  const showingResults = phase.name === "results";
  useEffect(() => {
    if (showingResults) resultsTopRef.current?.scrollIntoView({ block: "start" });
  }, [showingResults]);

  // Number keys 1–4 select an option in choice probes.
  useEffect(() => {
    if (!current || current.question.format !== "choice" || !current.question.options) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      const index = ["1", "2", "3", "4"].indexOf(event.key);
      if (index >= 0 && current.question.options && index < current.question.options.length) {
        event.preventDefault();
        setSelected(current.question.options[index]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [current]);

  if (phase.name === "intro") {
    return <CheckupIntro onStart={start} hasTakenBefore={hasCheckupHistory(progress)} />;
  }

  if (phase.name === "results") {
    return (
      <div ref={resultsTopRef} className="scroll-mt-24">
        <CheckupResults
          summary={phase.summary}
          progress={progress}
          ready={ready}
          onRetake={start}
          onBackToIntro={() => setPhase({ name: "intro" })}
        />
      </div>
    );
  }

  if (!state) return null;

  return (
    <div ref={activeTopRef} className="scroll-mt-24">
      {/* Adaptive progress indicators */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow text-cobalt-deep">
            <span className="eyebrow-dot" aria-hidden="true" />
            Adaptive check-up
          </p>
          <p className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
            Question {state.asked} · 4–8 questions total
          </p>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: MAX_QUESTIONS }, (_, index) => {
            const record = state.records[index];
            const isCurrent = index === state.asked - 1;
            return (
              <span
                key={index}
                className={clsx(
                  "h-2.5 w-5 rounded-full border-[1.5px] border-ink transition-colors",
                  record
                    ? record.correct
                      ? "bg-mint"
                      : "bg-coral"
                    : isCurrent
                      ? "bg-sun"
                      : "bg-ink/10",
                )}
              />
            );
          })}
        </div>
      </div>

      <section className="hard-lg relative overflow-hidden rounded-[2rem] border-2 border-ink bg-cream">
        <div className="bg-grid-fine border-b-2 border-ink bg-sun-soft px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="eyebrow text-ink-soft">
              <Sparkles size={13} aria-hidden="true" />
              Limits &amp; the algebra underneath
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
              No XP changes · counts for today&apos;s streak
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-8">
          {feedback ? (
            <FeedbackBlock
              feedback={feedback}
              onContinue={advance}
              continueRef={continueRef}
              selected={selected}
              input={input}
              question={state.current?.question ?? null}
            />
          ) : question && current ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="chip bg-paper text-[10px]">
                  {question.format === "choice"
                    ? "Pick one"
                    : question.answerKind === "fraction"
                      ? "Type a fraction"
                      : "Type the answer"}
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
                  Progress saved automatically
                </span>
              </div>

              <h2 className="mt-5 font-display text-[clamp(1.85rem,5.2vw,2.65rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink">
                <MathText text={question.prompt} />
              </h2>

              <div className="mt-7">
                {question.format === "choice" && question.options ? (
                  <div className="grid grid-cols-1 gap-3 min-[560px]:grid-cols-2" role="group" aria-label="Answer choices">
                    {question.options.map((option, index) => (
                      <button
                        key={option}
                        type="button"
                        className="option-btn"
                        data-selected={selected === option ? "true" : "false"}
                        aria-pressed={selected === option}
                        onClick={() => setSelected(option)}
                      >
                        <span className="option-key" aria-hidden="true">
                          {String.fromCharCode(65 + index)}
                        </span>
                        <span className="flex-1">
                          <MathText text={option} />
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <label htmlFor="checkup-answer" className="sr-only">
                      Your answer
                    </label>
                    <input
                      ref={inputRef}
                      id="checkup-answer"
                      name="checkup-answer"
                      type="text"
                      value={input}
                      onChange={(event) => {
                        if (question.answerKind === "integer") {
                          setInput(event.target.value.replace(/[^\d]/g, "").slice(0, 7));
                        } else {
                          setInput(event.target.value.replace(/[^\d/\s]/g, "").slice(0, 11));
                        }
                      }}
                      inputMode={question.answerKind === "integer" ? "numeric" : "text"}
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="off"
                      spellCheck={false}
                      enterKeyHint="done"
                      placeholder={question.answerKind === "fraction" ? "1/2" : "42"}
                      className="answer-input"
                      aria-describedby="checkup-answer-hint"
                    />
                    <p id="checkup-answer-hint" className="mt-3 text-center text-sm text-ink-soft">
                      {question.answerKind === "fraction"
                        ? "Type a fraction with a slash, like 1/2."
                        : "Type a whole number."}
                    </p>
                  </form>
                )}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => submit(question.format === "choice" ? selected : input)}
                  disabled={
                    question.format === "choice"
                      ? selected === null
                      : !input.trim() || !hasAnswerInput(question, input)
                  }
                  className="btn btn-primary w-full sm:w-auto sm:min-w-[200px]"
                >
                  Check answer
                  <Check size={18} strokeWidth={2.8} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => submit(null)}
                  className="inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-xl px-3 py-2 font-display text-sm font-bold text-ink-soft underline decoration-ink/25 decoration-2 underline-offset-4 transition-colors hover:text-ink"
                >
                  <CircleHelp size={16} aria-hidden="true" />
                  I don&apos;t know yet
                </button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink-soft">
                Guessing is fine; saying &quot;I don&apos;t know yet&quot; is better. A skip counts
                as a gap and shows the worked explanation, without costing XP.
              </p>
            </>
          ) : null}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Intro                                                               */
/* ------------------------------------------------------------------ */

function hasCheckupHistory(progress: Progress): boolean {
  return Object.values(progress.skills).some((skill) => Boolean(skill.checkupAt));
}

function CheckupIntro({
  onStart,
  hasTakenBefore,
}: {
  onStart: () => void;
  hasTakenBefore: boolean;
}) {
  return (
    <div className="hard-lg overflow-hidden rounded-[2rem] border-2 border-ink bg-cream">
      <div className="bg-grid-fine border-b-2 border-ink bg-sun-soft p-6 sm:p-8">
        <span className="chip bg-cream">
          <Target size={13} strokeWidth={2.4} aria-hidden="true" />
          {MAX_QUESTIONS - 4}–{MAX_QUESTIONS} adaptive questions
        </span>
        <h2 className="mt-5 max-w-xl font-display text-[2.1rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-ink sm:text-[2.6rem]">
          Miss a limit? Find the algebra underneath it.
        </h2>
        <p className="mt-3.5 max-w-xl text-[1.02rem] leading-relaxed text-ink/80">
          This check-up starts with two limit questions. If one slips, it asks a couple of
          easier prerequisite questions to work out whether the gap is factoring, rational
          expressions, radicals, or the limit step itself.
        </p>
      </div>

      <div className="p-6 sm:p-8">
        <ol className="grid gap-3.5 sm:grid-cols-3">
          {[
            {
              step: "01",
              title: "Two gateway limits",
              body: "One limit that needs factoring, one that needs a conjugate. You can skip either.",
              tone: "bg-cobalt-soft",
            },
            {
              step: "02",
              title: "Prerequisite probes",
              body: "A miss branches to the exact upstream skills: difference of squares, rational simplifying, rationalizing, or radicals.",
              tone: "bg-coral-soft",
            },
            {
              step: "03",
              title: "Your root gaps",
              body: "At the end you get the deepest gaps, the lessons that fix them, and an updated skill map.",
              tone: "bg-mint-soft",
            },
          ].map((item) => (
            <li key={item.step} className="rounded-2xl border-2 border-ink bg-paper p-4">
              <span
                className={`grid h-9 w-9 place-items-center rounded-xl border-2 border-ink font-mono text-[11px] font-bold ${item.tone}`}
              >
                {item.step}
              </span>
              <h3 className="mt-4 font-display text-[1.12rem] font-extrabold leading-tight tracking-[-0.02em] text-ink">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <button type="button" onClick={onStart} className="btn btn-primary btn-lg">
              {hasTakenBefore ? "Retake the check-up" : "Start the check-up"}
              <ArrowRight size={19} strokeWidth={2.5} aria-hidden="true" />
            </button>
            <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">
              About 3 minutes · no sign-up · no XP changes · counts toward today&apos;s streak
            </p>
          </div>
          <Link href="/skills" className="btn btn-secondary">
            View skill map
            <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </div>

        {hasTakenBefore ? (
          <p className="mt-5 rounded-2xl border-2 border-dashed border-ink/20 bg-paper px-4 py-3 text-sm leading-relaxed text-ink-soft">
            You&apos;ve taken the check-up before. Taking it again refreshes the verdict for each
            probed skill and can surface a different root gap.
          </p>
        ) : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Question + feedback                                                 */
/* ------------------------------------------------------------------ */

function feedbackHeading(record: CheckupRecord): string {
  if (record.correct) return "Solid. That link in the chain holds.";
  if (record.skipped) return "No problem — now we know.";
  return "Not quite. That tells us something useful.";
}

function FeedbackBlock({
  feedback,
  onContinue,
  continueRef,
  selected,
  input,
  question,
}: {
  feedback: NonNullable<CheckupState["feedback"]>;
  onContinue: () => void;
  continueRef: React.RefObject<HTMLButtonElement | null>;
  selected: string | null;
  input: string;
  question: Question | null;
}) {
  const record = feedback.record;
  const nextStepId = feedback.nextStepId;
  const nextStep = nextStepId ? CHECKUP_STEPS[nextStepId] : null;

  let nextNote: string;
  if (!nextStepId) {
    nextNote = "That was the last question. Your root gaps are ready.";
  } else if (nextStepId === "limit-rationalize") {
    nextNote = "Next up: the second limit question — the one with a square root.";
  } else if (isFoundationStep(nextStepId)) {
    nextNote = "Next up: a quick foundation check — fractions and order of operations.";
  } else {
    nextNote = `Next up: a quick prerequisite probe — ${nextStep?.label ?? "one more skill"}.`;
  }

  // The current question is still in state during feedback, so keep it visible with option states.
  const options = question?.format === "choice" ? (question.options ?? []) : [];

  return (
    <div className="animate-fade-up">
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip bg-paper text-[10px]">Probe: {record.stepLabel}</span>
        {record.skipped ? (
          <span className="chip bg-paper text-[10px] text-ink-soft">Skipped</span>
        ) : null}
      </div>

      <h2 className="mt-5 font-display text-[clamp(1.75rem,4.8vw,2.4rem)] font-extrabold leading-[1.1] tracking-[-0.035em] text-ink">
        <MathText text={record.prompt} />
      </h2>

      {options.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-3 min-[560px]:grid-cols-2" role="group" aria-label="Answer choices">
          {options.map((option, index) => {
            let state: "correct" | "wrong" | "muted";
            if (option === record.correctAnswer) state = "correct";
            else if (option === selected) state = "wrong";
            else state = "muted";
            return (
              <button
                key={option}
                type="button"
                className="option-btn"
                data-state={state}
                disabled
              >
                <span className="option-key" aria-hidden="true">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1">
                  <MathText text={option} />
                </span>
                {state === "correct" ? (
                  <Check size={20} strokeWidth={3} className="shrink-0 text-mint-deep" aria-hidden="true" />
                ) : null}
                {state === "wrong" ? (
                  <X size={20} strokeWidth={3} className="shrink-0 text-danger" aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : question?.format === "input" ? (
        <div className="mt-6">
          <div className="answer-input pointer-events-none opacity-70" aria-hidden="true">
            {record.skipped ? "—" : (input || selected || "—")}
          </div>
        </div>
      ) : null}

      <div
        className={clsx(
          "animate-pop mt-6 rounded-2xl border-2 border-ink p-4 sm:p-5",
          record.correct ? "bg-mint-soft" : "bg-rose",
        )}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <span
            className={clsx(
              "grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink",
              record.correct ? "bg-mint text-cream" : "bg-coral text-ink",
            )}
            aria-hidden="true"
          >
            {record.correct ? (
              <Check size={19} strokeWidth={3} />
            ) : (
              <X size={19} strokeWidth={3} />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-[1.25rem] font-extrabold leading-tight tracking-[-0.02em] text-ink">
              {feedbackHeading(record)}
            </p>
            {!record.correct ? (
              <p className="mt-1.5 font-display text-[1.02rem] font-bold leading-snug text-ink">
                Correct answer: <MathText text={record.correctAnswer} />
              </p>
            ) : null}
            <p className="mt-1.5 text-[0.94rem] leading-relaxed text-ink/80">
              <MathText text={record.explanation} inline />
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border-2 border-ink/12 bg-cream px-3.5 py-2.5 text-sm font-medium leading-snug text-ink/80">
          {nextNote}
        </div>

        <button
          ref={continueRef}
          type="button"
          onClick={onContinue}
          className="btn btn-primary mt-4 w-full"
        >
          {nextStepId ? "Next question" : "See my results"}
          <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Results                                                             */
/* ------------------------------------------------------------------ */

function CheckupResults({
  summary,
  progress,
  ready,
  onRetake,
  onBackToIntro,
}: {
  summary: CheckupSummary;
  progress: Progress;
  ready: boolean;
  onRetake: () => void;
  onBackToIntro: () => void;
}) {
  const recommendations = summary.recommendedLessonIds
    .map((lessonId) => getLessonById(lessonId))
    .filter((entry): entry is NonNullable<ReturnType<typeof getLessonById>> => Boolean(entry));

  const primaryRec = recommendations[0] ?? null;
  const primaryStatus = primaryRec && ready ? getLessonStatus(progress, primaryRec.lesson.id) : null;
  const primaryUnlocked = primaryStatus?.unlocked ?? true;
  const blockingTopic =
    primaryRec && primaryStatus && !primaryStatus.unlocked
      ? getPreviousTopic(primaryRec.topic.slug)
      : null;
  const nextStep = getNextLearningStep(progress);

  const factor = summary.gateway.factor;
  const rationalize = summary.gateway.rationalize;
  const bothGatewayStrong = Boolean(factor?.record.correct && rationalize?.record.correct);

  const headline = summary.allCheckedStrong
    ? "Limits-ready. The foundations held."
    : bothGatewayStrong
      ? "Both limits held. A couple of foundations need a look."
      : factor?.record.correct && !rationalize?.record.correct
        ? "Factoring limits are solid. The conjugate trail has a gap."
        : !factor?.record.correct && rationalize?.record.correct
          ? "Conjugate limits are solid. The factoring trail has a gap."
          : "We found where the limit breaks.";

  const subcopy = summary.allCheckedStrong
    ? `You worked through ${summary.results.length} questions and every probe held: both limits, plus the fraction and order-of-operations checks. Your skill map now reflects that evidence.`
    : `You worked through ${summary.results.length} questions. The deepest gaps are below, in the order to fix them. Every answer already updated your skill map.`;

  const primaryRecLocked = primaryRec !== null && !primaryUnlocked;

  return (
    <div className="hard-lg overflow-hidden rounded-[2rem] border-2 border-ink bg-cream">
      <div className="bg-grid-fine border-b-2 border-ink bg-sun-soft p-6 sm:p-8">
        <p className="eyebrow text-cobalt-deep">
          <span className="eyebrow-dot" aria-hidden="true" />
          Check-up results
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-[2.2rem] font-extrabold leading-[0.96] tracking-[-0.045em] text-ink sm:text-[2.9rem]">
          {headline}
        </h2>
        <p className="mt-3.5 max-w-2xl text-[1.02rem] leading-relaxed text-ink/80">{subcopy}</p>
      </div>

      <div className="space-y-8 p-5 sm:p-8">
        {/* Gateway verdicts */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          <GatewayCard
            title="Limit by factoring"
            result={factor}
            description="Factor, cancel, then substitute."
          />
          <GatewayCard
            title="Limit with a conjugate"
            result={rationalize}
            description="Multiply by the conjugate to clear the radical."
          />
        </div>

        {/* Root gaps */}
        {summary.rootGapSkillIds.length > 0 ? (
          <section aria-labelledby="root-gaps-heading">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-coral-deep">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  Start here
                </p>
                <h3
                  id="root-gaps-heading"
                  className="mt-2 font-display text-[1.75rem] font-extrabold leading-none tracking-[-0.035em] text-ink"
                >
                  {summary.rootGapSkillIds.length === 1
                    ? "The root gap"
                    : "The root gaps"}
                </h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ink-soft">
                Downstream misses are dropped when an earlier prerequisite is also a gap. Fix
                these first; the rest usually follows.
              </p>
            </div>

            <div className="mt-4 space-y-3">
              {summary.rootGapSkillIds.map((skillId) => {
                const skill = SKILL_MAP[skillId];
                const entry =
                  recommendations.find((item) => item.lesson.id === skill?.lessonId) ?? null;
                if (!skill) return null;
                const isLimitItself =
                  skillId === "calc.limit.factor" || skillId === "calc.limit.rationalize";
                const status = entry && ready ? getLessonStatus(progress, entry.lesson.id) : null;
                const blocking =
                  entry && status && !status.unlocked ? getPreviousTopic(entry.topic.slug) : null;

                return (
                  <article
                    key={skillId}
                    className="hard-sm rounded-2xl border-2 border-ink bg-paper p-4 sm:p-5"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-coral-deep">
                          {isLimitItself ? "The limit move itself" : "Prerequisite gap"}
                        </p>
                        <h4 className="mt-1.5 font-display text-[1.35rem] font-extrabold leading-tight tracking-[-0.025em] text-ink">
                          {describeRootGap(skillId)}
                        </h4>
                        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-soft">
                          {isLimitItself
                            ? "The algebra probes passed, so the prerequisite chain is solid. This gap is the limit step itself—one focused lesson should close it."
                            : skill.summary}
                        </p>
                      </div>
                      {entry ? (
                        <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
                          <Link
                            href={lessonHref(entry.topic.slug, entry.lesson.slug)}
                            className="btn btn-primary min-h-[2.9rem] px-4 py-2 text-sm"
                          >
                            Practice: {entry.lesson.title}
                            <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
                          </Link>
                          {blocking ? (
                            <span className="inline-flex items-center gap-1.5 text-xs text-ink-soft">
                              <LockKeyhole size={12} aria-hidden="true" />
                              Opens after you finish {blocking.title}
                            </span>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ) : (
          <section className="rounded-2xl border-2 border-ink bg-mint-soft p-5 sm:p-6">
            <p className="eyebrow text-mint-deep">
              <Check size={13} strokeWidth={3} aria-hidden="true" />
              No root gaps found
            </p>
            <h3 className="mt-2 font-display text-[1.6rem] font-extrabold leading-tight tracking-[-0.03em] text-ink">
              Everything you were asked held up.
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/80">
              You don&apos;t need repair work right now. Keep going in your course, or come back
              and retake this check-up in a few weeks to see whether it still feels easy.
            </p>
          </section>
        )}

        {/* Every probe */}
        <section aria-labelledby="all-probes-heading">
          <h3
            id="all-probes-heading"
            className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft"
          >
            Every probe, in order
          </h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {summary.results.map(({ skill, record }) => (
              <li
                key={record.stepId}
                className="flex items-center justify-between gap-3 rounded-xl border-2 border-ink/12 bg-paper px-3.5 py-2.5"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={clsx(
                      "grid h-6 w-6 shrink-0 place-items-center rounded-full border-[1.5px] border-ink",
                      record.correct ? "bg-mint-soft" : "bg-coral-soft",
                    )}
                    aria-hidden="true"
                  >
                    {record.correct ? (
                      <Check size={13} strokeWidth={3} />
                    ) : (
                      <X size={13} strokeWidth={3} />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-display text-sm font-bold text-ink">
                      {skill.title}
                    </span>
                    <span className="block truncate text-[11px] text-ink-soft">
                      {record.stepLabel.toLowerCase() !== skill.title.toLowerCase()
                        ? `${record.stepLabel} · `
                        : ""}
                      {record.skipped ? "skipped" : record.correct ? "first try correct" : "missed"}
                    </span>
                  </span>
                </span>
                <span
                  className={clsx(
                    "shrink-0 rounded-full border-[1.5px] border-ink px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.08em]",
                    record.correct ? "bg-mint-soft" : "bg-coral-soft",
                  )}
                >
                  {record.correct ? "Solid" : record.skipped ? "Not yet" : "Gap"}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Actions */}
        <div className="border-t-2 border-dashed border-ink/15 pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {primaryRec && !primaryRecLocked ? (
              <Link
                href={lessonHref(primaryRec.topic.slug, primaryRec.lesson.slug)}
                className="btn btn-primary btn-lg"
              >
                Fix the gap: {primaryRec.lesson.title}
                <ArrowRight size={19} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            ) : (
              <Link href={nextStep.href} className="btn btn-primary btn-lg">
                {nextStep.allComplete ? "Review your lessons" : nextStep.label}
                <ArrowRight size={19} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            )}
            <button type="button" onClick={onRetake} className="btn btn-secondary btn-lg">
              <RotateCcw size={17} strokeWidth={2.5} aria-hidden="true" />
              Retake check-up
            </button>
            <Link href="/skills" className="btn btn-secondary btn-lg">
              Skill map
              <ArrowUpRight size={18} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>

          {primaryRec && primaryRecLocked ? (
            <p className="mt-3.5 flex items-start gap-2 text-sm leading-relaxed text-ink-soft">
              <LockKeyhole size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                Your first recommended lesson, <strong className="font-semibold text-ink">{primaryRec.lesson.title}</strong>,
                is in {primaryRec.topic.title}
                {blockingTopic ? ` and opens after you finish ${blockingTopic.title}` : " and is still locked"}.
                Keep going from your next unlocked lesson and it will be ready when you get there.
              </span>
            </p>
          ) : null}

          {primaryRec ? (
            <p className="mt-3.5 text-sm text-ink-soft">
              Prefer the whole topic?{" "}
              <Link
                href={`/topics/${primaryRec.topic.slug}`}
                className="font-bold text-ink underline decoration-2 underline-offset-4 hover:text-cobalt-deep"
              >
                Explore {primaryRec.topic.title}
              </Link>
              .
            </p>
          ) : null}

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={13} aria-hidden="true" />
              Check-up answers count toward today&apos;s streak, but never change XP.
            </span>
            <button
              type="button"
              onClick={onBackToIntro}
              className="font-semibold underline decoration-ink/25 underline-offset-2 hover:text-ink"
            >
              Back to check-up overview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function GatewayCard({
  title,
  result,
  description,
}: {
  title: string;
  result: CheckupSummary["gateway"]["factor"];
  description: string;
}) {
  if (!result) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-ink/20 bg-paper p-4">
        <p className="font-display text-[1.15rem] font-extrabold tracking-[-0.02em] text-ink">{title}</p>
        <p className="mt-1 text-sm text-ink-soft">Not reached in this run.</p>
      </div>
    );
  }
  const correct = result.record.correct;
  return (
    <div
      className={clsx(
        "hard-sm rounded-2xl border-2 border-ink p-4",
        correct ? "bg-mint-soft" : "bg-cream",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-display text-[1.2rem] font-extrabold leading-tight tracking-[-0.025em] text-ink">
          {title}
        </p>
        <span
          className={clsx(
            "inline-flex shrink-0 items-center gap-1 rounded-full border-[1.5px] border-ink px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.08em]",
            correct ? "bg-cream" : "bg-coral-soft",
          )}
        >
          {correct ? (
            <Check size={12} strokeWidth={3} aria-hidden="true" />
          ) : (
            <X size={12} strokeWidth={3} aria-hidden="true" />
          )}
          {correct ? "Solid" : result.record.skipped ? "Skipped" : "Gap"}
        </span>
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{description}</p>
    </div>
  );
}
