import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MathText } from "@/components/math-text";
import type { TopicDef } from "@/lib/courses";

export function TopicCard({ topic }: { topic: TopicDef }) {
  return (
    <article className="hard group relative flex flex-col overflow-hidden rounded-[2rem] border-2 border-ink bg-cream transition-transform duration-200 hover:-translate-y-1">
      <div
        className="bg-grid-fine relative overflow-hidden border-b-2 border-ink px-6 pb-6 pt-5 sm:px-7"
        style={{ backgroundColor: topic.theme.soft }}
      >
        <div className="flex items-start justify-between gap-4">
          <span
            className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]"
            style={{ color: topic.theme.accentDeep }}
          >
            Topic {topic.number} · {topic.kicker}
          </span>
          <span
            className="hard-sm grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-cream font-display text-2xl font-extrabold"
            style={{ color: topic.theme.accentDeep }}
            aria-hidden="true"
          >
            {topic.slug === "fractions" ? (
              <MathText text="3/4" />
            ) : topic.slug === "decimals-percents" ? (
              "%"
            ) : topic.slug === "pre-algebra" ? (
              "x"
            ) : topic.slug === "algebra" ? (
              "lim"
            ) : topic.slug === "quadratics" ? (
              "x²"
            ) : (
              "+"
            )}
          </span>
        </div>
        <h3 className="mt-5 font-display text-[2.35rem] font-extrabold leading-none tracking-[-0.045em] text-ink sm:text-[2.65rem]">
          {topic.title}
        </h3>
        <p
          className="mt-2 font-display text-lg font-semibold leading-snug"
          style={{ color: topic.theme.accentDeep }}
        >
          {topic.tagline}
        </p>
        <div
          className="pointer-events-none absolute -bottom-10 -right-4 select-none font-display text-[9rem] font-extrabold leading-none opacity-[0.13]"
          style={{ color: topic.theme.accentDeep }}
          aria-hidden="true"
        >
          {topic.number}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-[0.98rem] leading-relaxed text-ink-soft">{topic.description}</p>

        <ol className="mt-5 space-y-2.5">
          {topic.lessons.map((lesson) => (
            <li key={lesson.id} className="flex items-start gap-3 text-[0.95rem]">
              <span className="pt-0.5 font-mono text-[11px] font-bold text-ink-soft">{lesson.number}</span>
              <span className="font-semibold leading-snug text-ink">{lesson.title}</span>
            </li>
          ))}
        </ol>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink/15 pt-5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
            {topic.lessons.length} lessons · {topic.lessons.length * 10} questions
          </span>
          <Link href={`/topics/${topic.slug}`} className="btn btn-secondary min-h-[2.75rem] rounded-xl px-4 py-2 text-sm">
            Explore {topic.title}
            <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
