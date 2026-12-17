import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, LockKeyhole } from "lucide-react";
import { TopicAction } from "@/components/topic-action";
import { TopicCard } from "@/components/topic-card";
import { topics } from "@/lib/courses";
import { OG_IMAGE, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

const TOPICS_TITLE = "Math topics — Arithmetic, Fractions, Pre-Algebra, Quadratics";
const TOPICS_DESCRIPTION =
  "Free, game-like practice across six math topics: arithmetic, fractions, decimals & percents, pre-algebra, algebra bridge, and quadratics. Short lessons, ten questions each, and instant explanations.";

export const metadata: Metadata = {
  title: TOPICS_TITLE,
  description:
    "Browse every Suma math topic. Start with basic arithmetic, move through fractions, decimals & percents, pre-algebra, the Algebra bridge to factoring and first limits, and finish with quadratic equations. Each lesson has ten freshly generated questions and plain-English explanations. Free, with no account required.",
  alternates: { canonical: "/topics" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${TOPICS_TITLE} · Suma`,
    description: TOPICS_DESCRIPTION,
    url: "/topics",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TOPICS_TITLE,
    description: TOPICS_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function TopicsPage() {
  return (
    <main>
      <section className="bg-grid relative overflow-hidden border-b-2 border-ink">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sun/45 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-6 sm:px-6 sm:pb-16 sm:pt-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink" aria-current="page">Topics</span>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="eyebrow text-cobalt-deep">
                <span className="eyebrow-dot" aria-hidden="true" />
                The course library
              </p>
              <h1 className="mt-4 font-display text-[2.9rem] font-extrabold leading-[0.93] tracking-[-0.052em] text-ink sm:text-6xl">
                Six topics.
                <br />
                From numbers to quadratics.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
                Every Suma topic is a short, focused course with ten questions per lesson and an
                explanation for every answer. Start at the top and work down—six topics and 28
                lessons take you from place value to factoring, quadratic equations, and your first
                limits.
              </p>
            </div>

            <div className="hard hidden max-w-[230px] rotate-1 rounded-2xl border-2 border-ink bg-cream p-5 lg:block">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                How unlocking works
              </p>
              <div className="mt-4 space-y-2.5">
                {topics.map((topic, index) => (
                  <div key={topic.id} className="flex items-center gap-3">
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink font-mono text-[11px] font-bold ${
                        ["bg-sun", "bg-coral-soft", "bg-sun", "bg-lilac", "bg-mint-soft", "bg-[#FCE0EC]"][index] ?? "bg-paper"
                      }`}
                    >
                      {topic.number}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold leading-tight">{topic.title}</p>
                      <p className="text-[11px] text-ink-soft">
                        {index === 0 ? "Open from the start" : `After ${topics[index - 1].title}`}
                      </p>
                    </div>
                    {index === 0 ? (
                      <Check size={16} className="ml-auto text-mint-deep" aria-hidden="true" />
                    ) : (
                      <LockKeyhole size={14} className="ml-auto text-ink-soft" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b-2 border-ink bg-paper py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow text-cobalt-deep">
              <span className="eyebrow-dot" aria-hidden="true" />
              Why this order?
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.045em] text-ink sm:text-[2.8rem]">
              Each topic makes the next one click.
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-soft">
              Finding 3/4 of 20 asks you to multiply and divide, so Arithmetic comes first.
              Decimals and percents extend those same ideas; signed numbers, exponents, and
              equations in Pre-Algebra are the tools behind factoring; and Algebra bridge leads
              directly into quadratic equations. Every topic ends with a checkpoint and unlocks
              the next.
            </p>
            <div className="mt-7">
              <TopicAction topicSlug="arithmetic" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                step: "Step 1",
                title: "Finish lesson one",
                body: "It opens straight away. Your first ten addition questions are waiting.",
                tone: "bg-sun",
              },
              {
                step: "Step 2",
                title: "Unlock as you go",
                body: "Each completed lesson opens the next one in the topic. Replays are always allowed.",
                tone: "bg-cobalt-soft",
              },
              {
                step: "Step 3",
                title: "Finish a topic, open the next",
                body: "Arithmetic → Fractions → Decimals & percents → Pre-Algebra → Algebra bridge → Quadratics. Each completed topic unlocks the next one, ending with quadratic equations.",
                tone: "bg-coral-soft",
              },
              {
                step: "Step 4",
                title: "Keep what you learn",
                body: "XP, streak, lessons, and skill mastery save in this browser. Add a username and password to sync them across devices.",
                tone: "bg-mint-soft",
              },
            ].map((item) => (
              <article key={item.step} className="hard-sm rounded-2xl border-2 border-ink bg-paper p-5">
                <span className={`inline-flex rounded-lg border-[1.5px] border-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] ${item.tone}`}>
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-extrabold tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-2 border-ink bg-ink text-paper">
        <div className="bg-grid-light mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-sun">
              <span className="h-2 w-2 rounded-full bg-sun" aria-hidden="true" />
              No account required
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">
              Pick a topic and start.
            </h2>
            <p className="mt-2 max-w-xl text-paper/70">{SITE_DESCRIPTION}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/learn" className="btn btn-sun">
              Open the course map
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/checkup" className="btn border-paper bg-transparent text-paper shadow-[4px_4px_0_0_rgba(255,251,243,0.35)] hover:bg-paper/10">
              Try the limits check-up
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
