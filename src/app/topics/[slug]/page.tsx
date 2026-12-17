import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock,
  List,
  Plus,
  RefreshCw,
  Sparkles,
  Zap,
} from "lucide-react";
import { MathText } from "@/components/math-text";
import { TopicAction } from "@/components/topic-action";
import { TopicPoster } from "@/components/topic-poster";
import { getTopicBySlug, lessonHref, topics } from "@/lib/courses";
import { OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

// Only the known topics exist; any other slug is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) return {};

  const title = `${topic.title} — Free ${topic.title.toLowerCase()} lessons & practice`;
  const description = `${topic.description} Free forever, no account required.`;

  return {
    title,
    description,
    keywords: [
      `${topic.title.toLowerCase()} practice`,
      `learn ${topic.title.toLowerCase()} free`,
      `${topic.title.toLowerCase()} lessons`,
      "free math practice",
      "game-like math",
    ],
    alternates: { canonical: `/topics/${topic.slug}` },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: `${title} · Suma`,
      description,
      url: `/topics/${topic.slug}`,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Suma`,
      description,
      images: [OG_IMAGE],
    },
  };
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) notFound();

  const totalMinutes = topic.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);
  const lessonCountWord =
    topic.lessons.length === 3
      ? "Three"
      : topic.lessons.length === 4
        ? "Four"
        : topic.lessons.length === 5
          ? "Five"
          : topic.lessons.length === 6
            ? "Six"
            : String(topic.lessons.length);
  const otherTopic = topics.find((item) => item.slug !== topic.slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: `${topic.title} — free math lessons`,
        description: topic.description,
        url: absoluteUrl(`/topics/${topic.slug}`),
        inLanguage: "en",
        isAccessibleForFree: true,
        provider: {
          "@type": "Organization",
          name: "Suma",
          url: absoluteUrl("/"),
        },
        teaches: topic.objectives,
        hasCourseInstance: [
          {
            "@type": "CourseInstance",
            courseMode: "online",
            courseWorkload: `PT${totalMinutes}M`,
          },
        ],
        syllabusSections: topic.lessons.map((lesson) => ({
          "@type": "Syllabus",
          name: lesson.title,
          description: lesson.blurb,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Topics", item: absoluteUrl("/topics") },
          {
            "@type": "ListItem",
            position: 3,
            name: topic.title,
            item: absoluteUrl(`/topics/${topic.slug}`),
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: topic.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* Topic hero */}
      <section
        className="bg-grid relative overflow-hidden border-b-2 border-ink"
        style={{ backgroundColor: topic.theme.soft }}
      >
        <div
          className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full opacity-70 blur-3xl"
          style={{ backgroundColor: topic.theme.mid }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-6 sm:px-6 sm:pb-18 sm:pt-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft"
          >
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link href="/topics" className="hover:text-ink">
              Topics
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span className="text-ink" aria-current="page">
              {topic.title}
            </span>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div className="relative z-10">
              <p className="eyebrow" style={{ color: topic.theme.accentDeep }}>
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-ink"
                  style={{ background: topic.theme.accent }}
                  aria-hidden="true"
                />
                Topic {topic.number} · {topic.kicker}
              </p>
              <h1 className="mt-4 font-display text-[clamp(3.1rem,8vw,5.3rem)] font-extrabold leading-[0.9] tracking-[-0.058em] text-ink">
                {topic.title}
              </h1>
              <p
                className="mt-3 font-display text-[1.55rem] font-bold leading-tight tracking-[-0.025em]"
                style={{ color: topic.theme.accentDeep }}
              >
                {topic.tagline}
              </p>
              <p className="mt-5 max-w-xl text-[1.06rem] leading-relaxed text-ink/80 sm:text-[1.12rem]">
                {topic.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                <span className="chip bg-cream">
                  <List size={13} aria-hidden="true" />{topic.lessons.length} lessons
                </span>
                <span className="chip bg-cream">
                  <Sparkles size={13} aria-hidden="true" />10 questions each
                </span>
                <span className="chip bg-cream">
                  <Clock size={13} aria-hidden="true" />About {totalMinutes} minutes
                </span>
              </div>

              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <TopicAction topicSlug={topic.slug} />
                <Link href="/learn" className="btn btn-lg btn-secondary">
                  Open course map
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <TopicPoster topic={topic} />
          </div>
        </div>
      </section>

      {/* What you'll learn */}
      <section className="border-b-2 border-ink bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <p className="eyebrow text-cobalt-deep">
                <span className="eyebrow-dot" aria-hidden="true" />
                What you&apos;ll learn
              </p>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.97] tracking-[-0.045em] text-ink sm:text-[2.8rem]">
                By the end, these feel automatic.
              </h2>
              <div className="mt-5 space-y-4 text-[1.02rem] leading-relaxed text-ink-soft">
                {topic.longDescription.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {topic.objectives.map((objective, index) => (
                <article
                  key={objective}
                  className="hard-sm flex flex-col rounded-2xl border-2 border-ink bg-cream p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink"
                      style={{ backgroundColor: topic.theme.soft }}
                    >
                      <Check size={18} strokeWidth={2.8} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-bold text-ink-soft">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-4 font-display text-[1.15rem] font-bold leading-snug tracking-[-0.015em] text-ink">
                    {objective}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lesson plan */}
      <section className="bg-grid border-b-2 border-ink bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow" style={{ color: topic.theme.accentDeep }}>
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-ink"
                  style={{ background: topic.theme.accent }}
                  aria-hidden="true"
                />
                Lesson plan
              </p>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.97] tracking-[-0.045em] text-ink sm:text-[2.8rem]">
                {lessonCountWord} lessons, in this order.
              </h2>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-soft">
                Each lesson takes about 5–8 minutes and ends with a mixed check of what you just
                practised. Click a lesson to jump in—or start from the top.
              </p>
            </div>
            <span className="chip hidden shrink-0 bg-paper md:inline-flex">
              {topic.lessons.length} lessons · {topic.lessons.length * 10} questions
            </span>
          </div>

          <ol className="mt-10 space-y-4">
            {topic.lessons.map((lesson) => (
              <li key={lesson.id}>
                <Link
                  href={lessonHref(topic.slug, lesson.slug)}
                  className="hard-sm group flex flex-col gap-4 rounded-2xl border-2 border-ink bg-cream p-5 transition-transform duration-150 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:p-6"
                >
                  <span
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-ink font-display text-xl font-extrabold"
                    style={{
                      backgroundColor: topic.theme.soft,
                      color: topic.theme.accentDeep,
                    }}
                  >
                    {lesson.number}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1.35rem] font-extrabold leading-tight tracking-[-0.025em] text-ink">
                      {lesson.title}
                    </span>
                    <span className="mt-1 block text-[0.97rem] leading-relaxed text-ink-soft">
                      {lesson.blurb}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-1.5">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
                      {lesson.minutes} min · 10 questions
                    </span>
                    <span className="inline-flex items-center gap-1 font-display text-sm font-bold text-ink transition-colors group-hover:text-cobalt-deep">
                      Open lesson
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <p className="mt-6 flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft">
            <Check size={16} className="mt-0.5 shrink-0 text-mint-deep" aria-hidden="true" />
            <span>
              Lessons unlock in order: <strong className="font-semibold text-ink">Lesson 01</strong>{" "}
              is open now, and finishing a lesson opens the next one. You can replay any completed
              lesson whenever you like.
            </span>
          </p>
        </div>
      </section>

      {/* Sample question + how it works */}
      <section className="border-b-2 border-ink bg-paper py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12">
          <div className="hard-lg overflow-hidden rounded-[2rem] border-2 border-ink bg-cream">
            <div
              className="flex items-center justify-between gap-3 border-b-2 border-ink px-6 py-4"
              style={{ backgroundColor: topic.theme.soft }}
            >
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: topic.theme.accentDeep }}>
                A taste of {topic.title}
              </span>
              <span className="chip bg-cream text-[10px]">Worked example</span>
            </div>
            <div className="p-6 sm:p-8">
              <p className="font-display text-[2rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-ink sm:text-[2.35rem]">
                <MathText text={topic.sample.prompt} />
              </p>
              <div className="mt-6 rounded-2xl border-2 border-ink/12 bg-paper p-4 sm:p-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  One way to solve it
                </p>
                <p className="mt-2 text-[1.02rem] leading-relaxed text-ink/85">
                  <MathText text={topic.sample.work} inline />
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  Answer
                </span>
                <span
                  className="hard-sm inline-flex min-w-[5rem] items-center justify-center rounded-xl border-2 border-ink px-4 py-2 font-display text-2xl font-extrabold"
                  style={{ backgroundColor: topic.theme.soft }}
                >
                  <MathText text={topic.sample.answer} />
                </span>
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow text-cobalt-deep">
              <span className="eyebrow-dot" aria-hidden="true" />
              Inside every lesson
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.97] tracking-[-0.045em] text-ink sm:text-[2.8rem]">
              Short questions.
              <br />
              Real explanations.
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-soft">
              No walls of text, no timed pressure, and no penalty that stops you from practising.
              Just a tight loop that helps each idea stick.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                {
                  icon: <Sparkles size={19} aria-hidden="true" />,
                  title: "Questions are generated, not copied",
                  body: "Every lesson builds ten questions from templates with fresh random numbers and calculates the answers itself.",
                },
                {
                  icon: <RefreshCw size={19} aria-hidden="true" />,
                  title: "Mistakes loop back around",
                  body: "A missed question returns a few turns later. You finish when every question has been answered correctly.",
                },
                {
                  icon: <Zap size={19} aria-hidden="true" />,
                  title: "XP and streaks without limits",
                  body: "Earn 10 XP for a first-try answer and 4 XP when you fix a comeback. No hearts, no energy, no paywall—ever.",
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink bg-cream hard-sm"
                    style={{ backgroundColor: topic.theme.soft }}
                  >
                    {item.icon}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.15rem] font-extrabold tracking-[-0.015em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[0.97rem] leading-relaxed text-ink-soft">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b-2 border-ink bg-cream py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <div>
            <p className="eyebrow text-cobalt-deep">
              <span className="eyebrow-dot" aria-hidden="true" />
              Common questions
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.97] tracking-[-0.045em] text-ink sm:text-[2.6rem]">
              Good to know before you start.
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-soft">
              Still curious? Every lesson is free to try, and you never need an account to begin.
            </p>
          </div>

          <div className="space-y-3">
            {topic.faqs.map((faq) => (
              <details
                key={faq.question}
                className="hard-sm group rounded-2xl border-2 border-ink bg-paper px-5 py-1 open:bg-paper"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-[1.15rem] font-bold tracking-[-0.015em] text-ink [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-cream transition-transform duration-200 group-open:rotate-45">
                    <Plus size={16} strokeWidth={2.6} aria-hidden="true" />
                  </span>
                </summary>
                <p className="pb-5 pr-10 text-[0.98rem] leading-relaxed text-ink-soft">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            className="hard-lg relative overflow-hidden rounded-[2rem] border-2 border-ink p-7 sm:p-10"
            style={{ backgroundColor: topic.theme.soft }}
          >
            <div
              className="pointer-events-none absolute -bottom-12 -right-6 select-none font-display text-[13rem] font-extrabold leading-none opacity-[0.12]"
              style={{ color: topic.theme.accentDeep }}
              aria-hidden="true"
            >
              {topic.number}
            </div>
            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="eyebrow" style={{ color: topic.theme.accentDeep }}>
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-ink"
                    style={{ background: topic.theme.accent }}
                    aria-hidden="true"
                  />
                  Ready when you are
                </p>
                <h2 className="mt-3 font-display text-[2.4rem] font-extrabold leading-[0.95] tracking-[-0.045em] text-ink sm:text-[3rem]">
                  Give {topic.title.toLowerCase()} five minutes.
                </h2>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-ink/75">
                  Ten questions, instant feedback, and a streak that starts with a single answer.
                  No sign-up needed.
                </p>
                {otherTopic ? (
                  <p className="mt-4 text-sm text-ink/70">
                    Also explore{" "}
                    <Link
                      href={`/topics/${otherTopic.slug}`}
                      className="font-bold text-ink underline decoration-2 underline-offset-4 hover:text-cobalt-deep"
                    >
                      {otherTopic.title}
                    </Link>
                    .
                  </p>
                ) : null}
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <TopicAction topicSlug={topic.slug} />
                <Link href="/topics" className="btn btn-lg btn-secondary">
                  All topics
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
