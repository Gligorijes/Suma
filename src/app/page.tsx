import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { HeroDemo } from "@/components/home/hero-demo";
import { HomeCta } from "@/components/home/home-cta";
import { TopicCard } from "@/components/topic-card";
import { topics } from "@/lib/courses";
import { GRADES, GRADIVO_LESSON_COUNT, gradivoGradeHref } from "@/lib/gradivo";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Suma — Free, game-like math lessons" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Suma — Math makes more sense when you play with it",
    description: SITE_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suma — Free, game-like math lessons",
    description: SITE_DESCRIPTION,
  },
};

const stats = [
  { value: "28", label: "short lessons" },
  { value: "53", label: "skills in the graph" },
  { value: "∞", label: "retries, no lives" },
  { value: "0", label: "ads, paywalls, limits" },
];

const steps = [
  {
    number: "01",
    title: "A fresh set",
    body: "Ten questions built on the spot from templates. Replay a lesson and you get new numbers.",
    tone: "bg-cobalt-soft",
  },
  {
    number: "02",
    title: "Pick or type",
    body: "Choose from four options or type the answer. No timer, no pressure, no trick wording.",
    tone: "bg-sun-soft",
  },
  {
    number: "03",
    title: "See the steps",
    body: "Every lesson starts with a kid-simple explanation and what it's actually for, then the method and a worked example. Each answer comes with clear steps.",
    tone: "bg-coral-soft",
  },
  {
    number: "04",
    title: "Meet it again",
    body: "A missed question quietly returns a few turns later. Keep going until every idea is mastered.",
    tone: "bg-mint-soft",
  },
  {
    number: "05",
    title: "Finish, not fail",
    body: "No hearts to run out of. You finish a lesson when every question has been answered correctly.",
    tone: "bg-lilac",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="bg-grid relative border-b-2 border-ink">
        <div
          className="pointer-events-none absolute -left-28 top-16 h-80 w-80 rounded-full bg-sun/35 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-coral/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:pb-24 lg:pt-20">
          <div className="relative z-10">
            <p className="eyebrow text-cobalt-deep">
              <span className="eyebrow-dot" aria-hidden="true" />
              Free math practice · no account needed
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.9rem,8.4vw,5.15rem)] font-extrabold leading-[0.93] tracking-[-0.058em] text-ink">
              Math makes more sense when you{" "}
              <span className="relative inline-block whitespace-nowrap text-cobalt">
                play
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-coral"
                  viewBox="0 0 130 14"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9 C 24 2, 38 13, 62 7 S 104 2, 127 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              with it.
            </h1>
            <p className="mt-7 max-w-xl text-[1.08rem] leading-relaxed text-ink-soft sm:text-[1.17rem]">
              Short, game-like lessons that take you from arithmetic and fractions through
              decimals, pre-algebra, factoring and first limits, and quadratics. Ten questions
              at a time, explained simply—and whenever you slip up, that question comes back
              until it sticks.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <HomeCta />
              <Link href="/learn" className="btn btn-secondary btn-lg">
                See the course map
                <ArrowRight size={19} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-ink-soft">
              {["No ads, ever", "No paywall or lives", "Skill map + check-up built in"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full border-[1.5px] border-ink bg-mint-soft">
                    <Check size={11} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <HeroDemo />
        </div>
      </section>

      {/* Stats ribbon */}
      <section aria-label="Suma at a glance" className="border-b-2 border-ink bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-paper/15 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-ink px-5 py-6 sm:px-7 sm:py-8">
              <p className="font-display text-4xl font-extrabold leading-none tracking-[-0.04em] text-sun sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-paper/65">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why it works */}
      <section className="border-b-2 border-ink bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-cobalt-deep">
              <span className="eyebrow-dot" aria-hidden="true" />
              Built to make it stick
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.045em] text-ink sm:text-5xl">
              Not a worksheet.
              <br />
              Not a gimmick.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Every piece of Suma points at one thing: helping a new idea survive the trip from
              your short-term memory to your long-term one.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            <article className="hard-lg relative flex flex-col overflow-hidden rounded-[2rem] border-2 border-ink bg-cobalt p-7 text-cream sm:p-9 lg:col-span-7">
              <div
                className="pointer-events-none absolute -right-8 -top-10 select-none font-display text-[15rem] font-extrabold leading-none text-cream/[0.07]"
                aria-hidden="true"
              >
                +
              </div>
              <p className="eyebrow relative text-sun">
                <span className="h-2 w-2 rounded-full bg-sun" aria-hidden="true" />
                Fresh numbers, every time
              </p>
              <h3 className="relative mt-5 max-w-md font-display text-[2.1rem] font-extrabold leading-[1.03] tracking-[-0.04em] sm:text-[2.55rem]">
                No two lessons are quite the same.
              </h3>
              <p className="relative mt-4 max-w-lg text-[1.02rem] leading-relaxed text-cream/80">
                Questions are built from templates with random numbers, and the app calculates
                each answer on the spot. That means unlimited practice—not a fixed deck of
                flashcards.
              </p>
              <div className="relative mt-8 flex flex-wrap items-center gap-2.5 font-mono text-sm">
                <span className="hard-sm rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 font-bold text-ink">
                  24 + 37
                </span>
                <ArrowRight size={18} className="text-sun" aria-hidden="true" />
                <span className="hard-sm rounded-xl border-2 border-ink bg-sun px-3.5 py-2.5 font-bold text-ink">
                  = 61
                </span>
                <span className="ml-1 rounded-full border border-cream/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-cream/70">
                  computed, not copied
                </span>
              </div>
            </article>

            <article className="hard relative flex flex-col rounded-[2rem] border-2 border-ink bg-coral-soft p-7 lg:col-span-5">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink bg-cream hard-sm">
                <RefreshCw size={22} strokeWidth={2.4} aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-[2.05rem] font-extrabold leading-[0.98] tracking-[-0.04em]">
                Mistakes come back.
              </h3>
              <p className="mt-3.5 leading-relaxed text-ink/80">
                Get a question wrong and it quietly rejoins the queue a few questions later. No
                shame and no red pen—just another go while the explanation is still fresh.
              </p>
              <div className="mt-auto flex items-center gap-2 pt-7" aria-hidden="true">
                {["✓", "✓", "↺", "✓", "✓"].map((mark, index) => (
                  <span
                    key={index}
                    className={`grid h-10 w-10 place-items-center rounded-xl border-2 border-ink font-mono text-sm font-bold hard-sm ${
                      index === 2 ? "rotate-[-4deg] bg-coral" : "bg-cream"
                    }`}
                  >
                    {mark}
                  </span>
                ))}
                <span className="ml-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  back in 3
                </span>
              </div>
            </article>

            <article className="hard relative flex flex-col rounded-[2rem] border-2 border-ink bg-sun p-7 lg:col-span-5">
              <span className="hard-sm grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink bg-cream">
                <Zap size={22} strokeWidth={2.4} aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-[2.05rem] font-extrabold leading-[0.98] tracking-[-0.04em]">
                No energy meter.
                <br />
                No upsell.
              </h3>
              <p className="mt-3.5 leading-relaxed text-ink/80">
                Learn for two minutes or two hours. There are no hearts to lose, no waiting for a
                refill, and nothing to buy. XP and streaks cheer you on—they never gate the next
                lesson.
              </p>
            </article>

            <article className="hard relative flex flex-col rounded-[2rem] border-2 border-ink bg-mint-soft p-7 sm:p-9 lg:col-span-7">
              <span className="hard-sm grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink bg-cream">
                <ShieldCheck size={22} strokeWidth={2.4} aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-[2.05rem] font-extrabold leading-[0.98] tracking-[-0.04em]">
                Your progress. Your call.
              </h3>
              <p className="mt-3.5 max-w-xl leading-relaxed text-ink/80">
                Start instantly—your XP, streak, and unlocked lessons are saved right in this
                browser. Want them on your phone and laptop too? Add a username and password.
                No email, no phone number, no third-party trackers. And when a limit slips, the{" "}
                <strong className="font-semibold text-ink">skill map</strong> and{" "}
                <strong className="font-semibold text-ink">check-up</strong> trace it to the exact
                prerequisite that needs another look.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <Link
                  href="/skills"
                  className="inline-flex w-fit items-center gap-1.5 font-display text-[0.98rem] font-bold text-ink underline decoration-2 underline-offset-4 hover:text-cobalt-deep"
                >
                  Explore the skill map
                  <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
                </Link>
                <Link
                  href="/checkup"
                  className="inline-flex w-fit items-center gap-1.5 font-display text-[0.98rem] font-bold text-ink underline decoration-2 underline-offset-4 hover:text-cobalt-deep"
                >
                  Take the limits check-up
                  <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="bg-grid border-b-2 border-ink bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-cobalt-deep">
                <span className="eyebrow-dot" aria-hidden="true" />
                The courses
              </p>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.045em] text-ink sm:text-5xl">
                Start with numbers.
                <br />
                Reach quadratics and limits.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                Six focused topics, 28 lessons total: Arithmetic, Fractions, Decimals &amp;
                percents, Pre-Algebra, Algebra bridge, and Quadratics. Topics and lessons unlock
                in order, so each step builds on the one before it.
              </p>
            </div>
            <Link
              href="/topics"
              className="btn btn-secondary hidden shrink-0 sm:inline-flex"
            >
              Browse all topics
              <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-11 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>

          <p className="mt-7 flex max-w-3xl items-start gap-2.5 text-sm leading-relaxed text-ink-soft">
            <Sparkles size={16} className="mt-0.5 shrink-0 text-coral" aria-hidden="true" />
            <span>
              Each topic unlocks when you finish the one before it: Arithmetic → Fractions →
              Decimals &amp; percents → Pre-Algebra → Algebra bridge → Quadratics. Inside each
              topic, the next lesson opens as soon as you complete the previous one. Completed
              lessons are always yours to replay.
            </span>
          </p>
        </div>
      </section>

      {/* Gradivo */}
      <section className="border-b-2 border-ink bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="hard-lg relative overflow-hidden rounded-[2rem] border-2 border-ink bg-lilac p-7 sm:p-10">
            <div className="bg-grid-fine pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
            <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <p className="eyebrow text-ink-soft">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  Gradivo · 1–8. razred
                </p>
                <h2 className="mt-3 font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.045em] text-ink sm:text-5xl">
                  Kompletno gradivo osnovne škole.
                  <br />
                  Objašnjeno jednostavno.
                </h2>
                <p className="mt-4 max-w-xl leading-relaxed text-ink/80">
                  Svih 8 razreda i {GRADIVO_LESSON_COUNT} detaljnih lekcija na srpskom: prosto
                  objašnjenje, čemu služi, pravila i formule, rešeni primeri korak po korak i
                  najčešće greške — po redu kako se uči u školi. Svaka lekcija se završava kvizom
                  „Proveri znanje“, a Generalno učenje povezuje osnovnu i celu srednju školu (1–4.
                  razred) sa pripremom za prijemni za FTN i PMF.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/gradivo" className="btn btn-primary">
                    Otvori gradivo
                    <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
                  </Link>
                  <Link href="/ucenje" className="btn btn-secondary">
                    Generalno učenje
                  </Link>
                  <Link href="/ucenje/srednja-skola" className="btn btn-secondary">
                    Srednja škola
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                {GRADES.map((grade) => (
                  <Link
                    key={grade.grade}
                    href={gradivoGradeHref(grade.grade)}
                    className="hard-sm flex flex-col items-center justify-center rounded-2xl border-2 border-ink bg-cream px-2 py-3.5 text-center transition-transform hover:-translate-y-0.5"
                  >
                    <span className="font-display text-2xl font-extrabold leading-none text-ink">
                      {grade.grade}
                    </span>
                    <span className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                      razred
                    </span>
                    <span className="mt-1 text-[10px] leading-none text-ink-soft">
                      {grade.lessons.length} lekcija
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How a lesson works */}
      <section id="how-it-works" className="scroll-mt-24 border-b-2 border-ink bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center text-cobalt-deep">
              <span className="eyebrow-dot" aria-hidden="true" />
              Inside a lesson
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.045em] text-ink sm:text-5xl">
              Ten questions.
              <br />
              One calm loop.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Each lesson takes about five minutes. Here is exactly what happens from the first
              question to the last.
            </p>
          </div>

          <ol className="relative mt-12 grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {steps.map((step) => (
              <li
                key={step.number}
                className="hard-sm flex flex-col rounded-2xl border-2 border-ink bg-cream p-5"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-xl border-2 border-ink font-mono text-xs font-bold ${step.tone}`}
                  >
                    {step.number}
                  </span>
                  <span className="flex gap-1" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
                    <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
                    <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-cobalt text-cream">
        <div className="bg-grid-light absolute inset-0 opacity-80" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border-2 border-ink bg-sun"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-16 right-44 hidden h-32 w-32 rotate-12 rounded-[2rem] border-2 border-ink bg-coral lg:block"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-6xl gap-9 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="eyebrow text-sun">
              <span className="h-2 w-2 rounded-full bg-sun" aria-hidden="true" />
              No sign-up. No card. No catch.
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-[2.9rem] font-extrabold leading-[0.93] tracking-[-0.052em] sm:text-6xl">
              Ready when you are.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream/80">
              Start with one addition question. Stay for the moment it clicks.
            </p>
          </div>
          <div className="relative z-10 flex flex-col gap-3 sm:flex-row lg:flex-col">
            <HomeCta tone="sun" />
            <Link href="/topics" className="btn btn-secondary btn-lg">
              Explore the topics
              <ArrowUpRight size={19} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
