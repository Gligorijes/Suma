"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Check, MousePointerClick, RefreshCw, RotateCcw, Sparkles, X } from "lucide-react";
import { MathText } from "@/components/math-text";
import { generateDemoQuestion } from "@/lib/engine/generator";
import type { Question } from "@/lib/engine/types";

export function HeroDemo() {
  const [question, setQuestion] = useState<Question | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [attempted, setAttempted] = useState(false);
  const [correct, setCorrect] = useState(false);

  useEffect(() => {
    // Generate after hydration so the server and first client render match.
    const timer = window.setTimeout(() => setQuestion(generateDemoQuestion()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  function choose(option: string) {
    if (!question || attempted) return;
    setSelected(option);
    setAttempted(true);
    setCorrect(option === question.answer);
  }

  function tryAnother() {
    setQuestion(generateDemoQuestion());
    setSelected(null);
    setAttempted(false);
    setCorrect(false);
  }

  return (
    <div className="hero-stage relative mx-auto w-full max-w-[540px]">
      {/* Backdrop shapes */}
      <div
        className="pointer-events-none absolute -right-2 -top-9 h-24 w-24 rounded-full border-2 border-ink bg-sun sm:-right-5 sm:h-28 sm:w-28"
        aria-hidden="true"
        style={{ boxShadow: "5px 5px 0 var(--color-ink)" }}
      />
      <div
        className="pointer-events-none absolute -left-3 top-24 hidden h-24 w-24 text-cobalt/35 bg-dots sm:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-3 right-4 hidden h-16 w-16 rotate-12 rounded-2xl border-2 border-ink bg-lilac hard-sm lg:block"
        aria-hidden="true"
      />

      <div className="demo-card relative z-10">
        <div
          className="tape -left-5 -top-4 -rotate-6 sm:-left-7"
          aria-hidden="true"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow text-cobalt-deep">
            <span className="eyebrow-dot" aria-hidden="true" />
            Try one now
          </span>
          <span className="chip border-ink/25 bg-paper text-[10px] text-ink-soft">
            <Sparkles size={12} aria-hidden="true" />
            A real generated question
          </span>
        </div>

        {question ? (
          <>
            <h2 className="mt-5 pr-2 font-display text-[1.75rem] font-extrabold leading-[1.14] tracking-[-0.035em] text-ink sm:text-[2.05rem]">
              <MathText text={question.prompt} />
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-3" role="group" aria-label="Answer choices">
              {question.options?.map((option, index) => {
                const state = !attempted
                  ? undefined
                  : option === question.answer
                    ? "correct"
                    : option === selected
                      ? "wrong"
                      : "muted";
                return (
                  <button
                    key={option}
                    type="button"
                    className="demo-option"
                    data-state={state}
                    disabled={attempted}
                    onClick={() => choose(option)}
                    aria-label={`Answer ${String.fromCharCode(65 + index)}: ${option.replace("/", " over ")}`}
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

            {attempted ? (
              <div
                className={`animate-pop mt-4 rounded-2xl border-2 border-ink p-4 ${
                  correct ? "bg-mint-soft" : "bg-rose"
                }`}
                aria-live="polite"
              >
                <p className="font-display text-lg font-extrabold leading-tight text-ink">
                  {correct ? (
                    "Yep, that's it!"
                  ) : (
                    <>
                      Not quite—it&apos;s <MathText text={question.answer} />.
                    </>
                  )}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
                  <MathText text={question.explanation} inline />
                </p>
                <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-3">
                  <button
                    type="button"
                    onClick={tryAnother}
                    className="inline-flex min-h-[2.55rem] items-center gap-1.5 rounded-xl border-2 border-ink bg-cream px-3.5 py-2 font-display text-sm font-bold text-ink shadow-[2px_2px_0_0_var(--color-ink)] transition-transform hover:-translate-y-0.5"
                  >
                    <RefreshCw size={14} aria-hidden="true" />
                    Try another
                  </button>
                  <Link
                    href="/learn/arithmetic/addition-warm-up"
                    className="inline-flex items-center gap-1 text-sm font-bold text-cobalt-deep underline decoration-2 underline-offset-4 hover:text-ink"
                  >
                    Start a real lesson
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : (
              <p className="mt-4 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                <MousePointerClick size={14} aria-hidden="true" />
                Tap an answer. No sign-up, no catch.
              </p>
            )}
          </>
        ) : (
          <DemoSkeleton />
        )}
      </div>

      <div
        className="floating-note floaty absolute -top-7 right-1 z-20 hidden items-center gap-2 bg-sun px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] sm:flex"
        style={{ "--rot": "4deg" } as React.CSSProperties}
        aria-hidden="true"
      >
        <Sparkles size={14} />
        +10 XP
      </div>

      <div className="floating-note absolute bottom-0 left-1 z-20 flex max-w-[255px] -rotate-2 items-center gap-3 bg-cream px-3.5 py-2.5 sm:left-0">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border-2 border-ink bg-coral-soft text-ink">
          <RotateCcw size={17} strokeWidth={2.4} aria-hidden="true" />
        </span>
        <span className="text-xs leading-snug text-ink-soft">
          <strong className="block font-display text-[0.92rem] font-bold leading-tight text-ink">
            Missed it? It comes back.
          </strong>
          A few questions later, so it sticks.
        </span>
      </div>
    </div>
  );
}

function DemoSkeleton() {
  return (
    <div aria-hidden="true" className="soft-pulse">
      <div className="mt-7 h-9 w-3/4 rounded-xl bg-ink/10" />
      <div className="mt-5 h-3.5 w-1/2 rounded-full bg-ink/8" />
      <div className="mt-6 grid grid-cols-2 gap-3">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="h-[3.35rem] rounded-2xl border-2 border-ink/10 bg-paper" />
        ))}
      </div>
      <div className="mt-4 h-4 w-2/3 rounded-full bg-ink/8" />
    </div>
  );
}
