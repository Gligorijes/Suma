import type { CSSProperties } from "react";
import { FractionBar } from "@/components/fraction-bar";
import { MathText } from "@/components/math-text";
import type { TopicDef } from "@/lib/courses";

const operations = [
  { symbol: "+", label: "add", tone: "bg-sun" },
  { symbol: "−", label: "subtract", tone: "bg-cobalt-soft" },
  { symbol: "×", label: "multiply", tone: "bg-coral-soft" },
  { symbol: "÷", label: "divide", tone: "bg-mint-soft" },
];

/** Decorative, server-rendered topic artwork used on public topic pages. */
export function TopicPoster({ topic }: { topic: TopicDef }) {
  const isFractions = topic.slug === "fractions";
  const isDecimals = topic.slug === "decimals-percents";
  const isPreAlgebra = topic.slug === "pre-algebra";
  const isAlgebra = topic.slug === "algebra";
  const isQuadratics = topic.slug === "quadratics";
  const tapeColor = isFractions
    ? "var(--color-coral)"
    : isAlgebra
      ? "var(--color-sun)"
      : isPreAlgebra
        ? "var(--color-lilac)"
        : isQuadratics
          ? "var(--color-coral)"
          : "var(--color-sun)";

  return (
    <div
      className="relative mx-auto w-full max-w-[440px] pb-7 pr-1 pl-1"
      style={{ "--topic-color": topic.theme.accent } as CSSProperties}
    >
      <div
        className="pointer-events-none absolute -right-3 -top-5 h-24 w-24 rounded-full border-2 border-ink bg-sun"
        style={{ boxShadow: "4px 4px 0 var(--color-ink)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-2 right-6 hidden h-16 w-16 rotate-12 rounded-2xl border-2 border-ink bg-lilac hard-sm sm:block"
        aria-hidden="true"
      />

      <div className="hard-lg relative rotate-[1.2deg] rounded-[2rem] border-2 border-ink bg-cream p-5 sm:p-6">
        <div
          className="tape -left-4 -top-4 -rotate-6"
          style={{ background: tapeColor }}
          aria-hidden="true"
        />

        <div className="flex items-center justify-between gap-3">
          <span className="eyebrow" style={{ color: topic.theme.accentDeep }}>
            Topic {topic.number} · {topic.kicker}
          </span>
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-ink/20" />
            <span className="h-2 w-2 rounded-full bg-ink/20" />
            <span className="h-2 w-2 rounded-full bg-ink/20" />
          </span>
        </div>

        {isFractions ? (
          <>
            <div
              className="mt-5 rounded-[1.5rem] border-2 border-ink p-5 sm:p-6"
              style={{ backgroundColor: topic.theme.soft }}
            >
              <div className="flex items-end justify-between gap-4">
                <p className="font-display text-[4.9rem] font-extrabold leading-[0.8] tracking-[-0.05em] text-ink">
                  <MathText text="3/4" />
                </p>
                <span className="mb-1 rounded-full border-2 border-ink bg-cream px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em]">
                  three quarters
                </span>
              </div>
              <div className="mt-7">
                <FractionBar parts={4} filled={3} compact />
              </div>
              <p className="mt-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                3 shaded parts · 4 equal parts
              </p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { value: "1/4", tone: "bg-cream" },
                { value: "2/4", tone: "bg-coral-soft" },
                { value: "3/4", tone: "bg-sun" },
              ].map((item) => (
                <div
                  key={item.value}
                  className={`hard-sm flex h-16 items-center justify-center rounded-2xl border-2 border-ink font-display text-2xl font-extrabold ${item.tone}`}
                >
                  <MathText text={item.value} />
                </div>
              ))}
            </div>
            <p className="mt-4 text-center font-display text-sm font-semibold text-ink-soft">
              Different numbers. Same amount.
            </p>
          </>
        ) : isDecimals ? (
          <>
            <div
              className="mt-5 rounded-[1.5rem] border-2 border-ink p-5 sm:p-6"
              style={{ backgroundColor: topic.theme.soft }}
            >
              <div className="flex items-end justify-between gap-4">
                <p className="font-display text-[4.4rem] font-extrabold leading-[0.8] tracking-[-0.05em] text-ink">
                  75<span className="text-[2rem]">%</span>
                </p>
                <span className="mb-1 rounded-full border-2 border-ink bg-cream px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em]">
                  three quarters
                </span>
              </div>
              <div className="mt-5 h-4 overflow-hidden rounded-full border-2 border-ink bg-cream">
                <div className="h-full w-3/4 border-r-2 border-ink bg-[#FFC947]" />
              </div>
              <p className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                0.75 = 3/4 = 75%
              </p>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { value: "0.75", tone: "bg-cream" },
                { value: "3/4", tone: "bg-sun" },
                { value: "75%", tone: "bg-coral-soft" },
              ].map((item) => (
                <div
                  key={item.value}
                  className={`hard-sm flex h-16 items-center justify-center rounded-2xl border-2 border-ink font-display text-2xl font-extrabold ${item.tone}`}
                >
                  {item.value === "3/4" ? <MathText text={item.value} /> : item.value}
                </div>
              ))}
            </div>
            <p className="mt-4 text-center font-display text-sm font-semibold text-ink-soft">
              Same amount, three outfits.
            </p>
          </>
        ) : isPreAlgebra ? (
          <>
            <div
              className="mt-5 rounded-[1.5rem] border-2 border-ink p-5 sm:p-6"
              style={{ backgroundColor: topic.theme.soft }}
            >
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                Solve for x
              </p>
              <p className="mt-3 font-display text-[2rem] font-extrabold leading-none tracking-[-0.03em] text-ink">
                2x + 5 = 17
              </p>
              <div className="mt-4 space-y-2 font-mono text-[11px] font-semibold">
                <div className="hard-sm flex items-center justify-between rounded-xl border-2 border-ink bg-cream px-3 py-2">
                  <span className="text-ink-soft">subtract 5</span>
                  <span>2x = 12</span>
                </div>
                <div className="hard-sm flex items-center justify-between rounded-xl border-2 border-ink bg-ink px-3 py-2 text-cream">
                  <span className="text-cream/65">divide by 2</span>
                  <span className="font-display text-base font-extrabold text-sun">x = 6</span>
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { top: "−3 × −4", bottom: "12", tone: "bg-cream" },
                { top: "(−3)²", bottom: "9", tone: "bg-sun" },
                { top: "√49", bottom: "7", tone: "bg-coral-soft" },
              ].map((item) => (
                <div
                  key={item.top}
                  className={`hard-sm flex h-16 flex-col items-center justify-center rounded-2xl border-2 border-ink ${item.tone}`}
                >
                  <span className="font-display text-[1.05rem] font-extrabold leading-none">{item.top}</span>
                  <span className="mt-1 font-mono text-[10px] font-bold text-ink-soft">= {item.bottom}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-center font-display text-sm font-semibold text-ink-soft">
              Signs, powers, and equations.
            </p>
          </>
        ) : isAlgebra ? (
          <>
            <div
              className="mt-5 rounded-[1.5rem] border-2 border-ink p-5 sm:p-6"
              style={{ backgroundColor: topic.theme.soft }}
            >
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                Calculus preview · 23.1
              </p>
              <p className="mt-3 font-display text-[1.6rem] font-extrabold leading-tight tracking-[-0.02em] text-ink">
                lim<sub className="text-[0.6em]">x→3</sub> (x² − 9)/(x − 3)
              </p>
              <div className="mt-4 space-y-2 font-mono text-[11px] font-semibold">
                <div className="hard-sm flex items-center justify-between gap-2 rounded-xl border-2 border-ink bg-cream px-3 py-2">
                  <span className="text-ink-soft">1 · factor</span>
                  <span>(x − 3)(x + 3)</span>
                </div>
                <div className="hard-sm flex items-center justify-between gap-2 rounded-xl border-2 border-ink bg-cream px-3 py-2">
                  <span className="text-ink-soft">2 · cancel</span>
                  <span>x + 3</span>
                </div>
                <div className="hard-sm flex items-center justify-between gap-2 rounded-xl border-2 border-ink bg-ink px-3 py-2 text-cream">
                  <span className="text-cream/65">3 · substitute</span>
                  <span className="font-display text-base font-extrabold text-sun">= 6</span>
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { value: "x² − 9", tone: "bg-cream" },
                { value: "a ≠ 1", tone: "bg-coral-soft" },
                { value: "0/0", tone: "bg-sun" },
              ].map((item) => (
                <div
                  key={item.value}
                  className={`hard-sm flex h-14 items-center justify-center rounded-2xl border-2 border-ink font-display text-[1.05rem] font-extrabold ${item.tone}`}
                >
                  {item.value}
                </div>
              ))}
            </div>
            <p className="mt-4 text-center font-display text-sm font-semibold text-ink-soft">
              The algebra unlocks the limit.
            </p>
          </>
        ) : isQuadratics ? (
          <>
            <div
              className="mt-5 rounded-[1.5rem] border-2 border-ink p-5 sm:p-6"
              style={{ backgroundColor: topic.theme.soft }}
            >
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                Solve · Module 10
              </p>
              <p className="mt-3 font-display text-[1.75rem] font-extrabold leading-tight tracking-[-0.03em] text-ink">
                x² − 5x + 6 = 0
              </p>
              <div className="mt-4 space-y-2 font-mono text-[11px] font-semibold">
                <div className="hard-sm flex items-center justify-between gap-2 rounded-xl border-2 border-ink bg-cream px-3 py-2">
                  <span className="text-ink-soft">factor</span>
                  <span>(x − 2)(x − 3) = 0</span>
                </div>
                <div className="hard-sm flex items-center justify-between gap-2 rounded-xl border-2 border-ink bg-ink px-3 py-2 text-cream">
                  <span className="text-cream/65">zero product</span>
                  <span className="font-display text-base font-extrabold text-sun">x = 2 or x = 3</span>
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { value: "D = b² − 4ac", tone: "bg-cream" },
                { value: "(x + h)²", tone: "bg-sun" },
                { value: "(x − 2)(x − 3)", tone: "bg-coral-soft" },
              ].map((item) => (
                <div
                  key={item.value}
                  className={`hard-sm flex h-14 items-center justify-center rounded-2xl border-2 border-ink px-1 text-center font-display text-[0.92rem] font-extrabold ${item.tone}`}
                >
                  {item.value}
                </div>
              ))}
            </div>
            <p className="mt-4 text-center font-display text-sm font-semibold text-ink-soft">
              Factor. Complete. Solve.
            </p>
          </>
        ) : (
          <>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {operations.map((item) => (
                <div
                  key={item.symbol}
                  className={`hard-sm relative flex h-[6.4rem] flex-col items-center justify-center rounded-2xl border-2 border-ink ${item.tone}`}
                >
                  <span className="font-display text-[3.2rem] font-extrabold leading-none text-ink">
                    {item.symbol}
                  </span>
                  <span className="mt-2 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border-2 border-ink bg-ink px-4 py-3.5 font-mono text-sm font-bold text-cream">
              <span>24 + 37</span>
              <span className="text-sun">= 61</span>
              <span className="rounded-full border border-cream/25 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-cream/70">
                fresh every time
              </span>
            </div>
          </>
        )}
      </div>

      <div className="floating-note absolute bottom-0 left-5 z-10 flex -rotate-2 items-center gap-2 bg-cream px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.09em]">
        <span
          className="h-2 w-2 rounded-full"
          style={{ background: topic.theme.accent }}
          aria-hidden="true"
        />
        Free forever · no account
      </div>
    </div>
  );
}
