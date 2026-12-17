import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import clsx from "clsx";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Lightbulb,
  ListChecks,
  PencilLine,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import { GradivoPractice } from "@/components/gradivo-practice";
import { GradivoQuiz } from "@/components/gradivo-quiz";
import { GradivoText } from "@/components/gradivo-text";
import { LessonDiagram } from "@/components/lesson-diagram";
import { getLessonById, lessonHref } from "@/lib/courses";
import { getGradivoDiagram } from "@/lib/diagrams/lesson-map";
import {
  getGradivoQuizPlan,
  gradivoQuizQuestionCount,
  GRADIVO_PRACTICE_QUESTIONS_PER_LESSON,
} from "@/lib/gradivo/quiz/generator";
import {
  ALL_GRADIVO_LESSONS,
  getGradeTheme,
  getGradivoEntries,
  getGradivoLessonContext,
  gradivoGradeHref,
  stripGradivoMarkup,
} from "@/lib/gradivo";
import { OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_GRADIVO_LESSONS.map((entry) => ({
    grade: String(entry.grade.grade),
    lesson: entry.lesson.slug,
  }));
}

function parseGrade(value: string): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) ? parsed : NaN;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ grade: string; lesson: string }>;
}): Promise<Metadata> {
  const { grade: gradeParam, lesson: lessonSlug } = await params;
  const context = getGradivoLessonContext(parseGrade(gradeParam), lessonSlug);
  if (!context) return {};

  const { grade, lesson, unit } = context;
  const plain = stripGradivoMarkup(lesson.plainTalk);
  const description = `${lesson.summary} ${plain}`.slice(0, 158).trim();
  const title = `${lesson.title} — ${grade.title} matematika`;

  return {
    title,
    description,
    keywords: [
      lesson.title.toLowerCase(),
      `${grade.title} matematika`,
      unit.title.toLowerCase(),
      "gradivo matematike",
      "rešeni primeri",
    ],
    alternates: { canonical: context.href },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title: `${title} · Suma`,
      description,
      url: context.href,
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

export default async function GradivoLessonPage({
  params,
}: {
  params: Promise<{ grade: string; lesson: string }>;
}) {
  const { grade: gradeParam, lesson: lessonSlug } = await params;
  const context = getGradivoLessonContext(parseGrade(gradeParam), lessonSlug);
  if (!context) notFound();

  const { grade, unit, lesson, previous, next, numberInGrade } = context;
  const theme = getGradeTheme(grade.grade);
  const entries = getGradivoEntries(grade.grade);

  const practiceLinks = (lesson.practice ?? []).flatMap((link) => {
    const found = getLessonById(link.lessonId);
    return found
      ? [{ ...link, href: lessonHref(found.topic.slug, found.lesson.slug), lessonTitle: found.lesson.title }]
      : [];
  });
  const quizPlan = getGradivoQuizPlan(grade.grade, lesson.slug);
  const quizCount = quizPlan ? gradivoQuizQuestionCount(quizPlan) : 0;
  const diagram = getGradivoDiagram(grade.grade, lesson.slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        name: lesson.title,
        description: lesson.summary,
        url: absoluteUrl(context.href),
        inLanguage: "sr",
        isAccessibleForFree: true,
        educationalLevel: grade.title,
        learningResourceType: "Lekcija",
        teaches: lesson.keyPoints,
        isPartOf: {
          "@type": "CollectionPage",
          name: `${grade.title} — matematika`,
          url: absoluteUrl(gradivoGradeHref(grade.grade)),
        },
        provider: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Gradivo", item: absoluteUrl("/gradivo") },
          {
            "@type": "ListItem",
            position: 3,
            name: grade.title,
            item: absoluteUrl(gradivoGradeHref(grade.grade)),
          },
          { "@type": "ListItem", position: 4, name: lesson.title, item: absoluteUrl(context.href) },
        ],
      },
    ],
  };

  const shellStyle = {
    "--grade-color": theme.accent,
    "--grade-deep": theme.accentDeep,
    "--grade-soft": theme.soft,
  } as CSSProperties;

  const jumpLinks = [
    { href: "#prosto", label: "Prosto objašnjenje" },
    { href: "#cemu", label: "Čemu služi?" },
    { href: "#pravila", label: "Pravila" },
    { href: "#primeri", label: "Rešeni primeri" },
    { href: "#zapamti", label: "Zapamti" },
    ...(diagram ? [{ href: "#dijagram", label: "Dijagram" }] : []),
    ...(quizPlan
      ? [
          { href: "#proveri", label: "Proveri znanje" },
          { href: "#vezba", label: "Vežba" },
        ]
      : []),
  ];

  return (
    <div style={shellStyle}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <main>
        {/* Hero */}
        <section className="bg-grid relative overflow-hidden border-b-2 border-ink">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-full opacity-70"
            style={{
              background: `radial-gradient(55% 85% at 88% 0%, ${theme.soft} 0%, transparent 70%)`,
            }}
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 sm:pb-12 sm:pt-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft"
            >
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/gradivo" className="hover:text-ink">
                Gradivo
              </Link>
              <span aria-hidden="true">/</span>
              <Link href={gradivoGradeHref(grade.grade)} className="hover:text-ink">
                {grade.title}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="max-w-[16rem] truncate text-ink sm:max-w-none" aria-current="page">
                {lesson.title}
              </span>
            </nav>

            <div className="mt-8 max-w-3xl">
              <p className="eyebrow text-ink-soft">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-ink"
                  style={{ background: theme.accent }}
                  aria-hidden="true"
                />
                {grade.title} · {unit.title}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.3rem,6.5vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
                {lesson.title}
              </h1>
              <p className="mt-4 text-[1.08rem] leading-relaxed text-ink-soft">{lesson.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="chip border-ink bg-cream">
                  Lekcija {numberInGrade} od {entries.length}
                </span>
                {jumpLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="chip border-ink/20 bg-cream/70 text-ink transition-colors hover:border-ink hover:bg-cream"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-start">
            <article className="min-w-0 space-y-9">
              {/* Plain words + why */}
              <div className="grid gap-5 md:grid-cols-2">
                <section
                  id="prosto"
                  aria-labelledby="prosto-heading"
                  className="hard scroll-mt-24 rounded-[1.6rem] border-2 border-ink bg-sun-soft p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="hard-sm grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-sun">
                      <Lightbulb size={19} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                        Počni ovde
                      </p>
                      <h2
                        id="prosto-heading"
                        className="font-display text-[1.4rem] font-extrabold leading-tight tracking-[-0.025em] text-ink"
                      >
                        Prosto objašnjenje
                      </h2>
                    </div>
                  </div>
                  <p className="mt-4 text-[1.06rem] leading-relaxed text-ink/85">
                    <GradivoText text={lesson.plainTalk} />
                  </p>
                </section>

                <section
                  id="cemu"
                  aria-labelledby="cemu-heading"
                  className="hard scroll-mt-24 rounded-[1.6rem] border-2 border-ink bg-cream p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="hard-sm grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-mint-soft">
                      <Compass size={19} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                        Čemu ovo služi?
                      </p>
                      <h2
                        id="cemu-heading"
                        className="font-display text-[1.4rem] font-extrabold leading-tight tracking-[-0.025em] text-ink"
                      >
                        Zašto ti ovo treba
                      </h2>
                    </div>
                  </div>
                  <p className="mt-4 text-[0.99rem] leading-relaxed text-ink/85">
                    <GradivoText text={lesson.why} />
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {lesson.uses.map((use) => (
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
                          <GradivoText text={use} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Diagram */}
              {diagram ? (
                <section id="dijagram" aria-labelledby="dijagram-heading" className="scroll-mt-24">
                  <SectionHeading
                    id="dijagram-heading"
                    icon={<Compass size={20} strokeWidth={2.5} aria-hidden="true" />}
                    tone="bg-lilac"
                    label="Grafički prikaz"
                    title="Dijagram koji objašnjava pojam"
                  />
                  <div className="mt-5">
                    <LessonDiagram spec={diagram} id={`gradivo-${grade.grade}-${lesson.slug}`} />
                  </div>
                </section>
              ) : null}

              {/* Rules */}
              <section id="pravila" aria-labelledby="pravila-heading" className="scroll-mt-24">
                <SectionHeading
                  id="pravila-heading"
                  icon={<ListChecks size={20} strokeWidth={2.5} aria-hidden="true" />}
                  tone="bg-cobalt-soft"
                  label="Pojmovi i pravila"
                  title="Sve što treba da znaš"
                />
                <div className="mt-5 columns-1 gap-5 lg:columns-2">
                  {lesson.notes.map((note, index) => (
                    <div
                      key={note.title}
                      className="hard-sm mb-5 break-inside-avoid rounded-[1.35rem] border-2 border-ink bg-cream p-5"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className="hard-sm mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink font-mono text-[10px] font-bold text-ink"
                          style={{ backgroundColor: theme.soft }}
                          aria-hidden="true"
                        >
                          {index + 1}
                        </span>
                        <h3 className="font-display text-[1.16rem] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                          {note.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
                        <GradivoText text={note.text} />
                      </p>
                      {note.formula ? (
                        <div className="mt-3.5 overflow-x-auto rounded-xl border-2 border-ink bg-ink px-4 py-3 font-display text-[0.98rem] font-bold leading-relaxed text-sun">
                          <GradivoText text={note.formula} />
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>

              {/* Worked examples */}
              <section id="primeri" aria-labelledby="primeri-heading" className="scroll-mt-24">
                <SectionHeading
                  id="primeri-heading"
                  icon={<PencilLine size={20} strokeWidth={2.5} aria-hidden="true" />}
                  tone="bg-coral-soft"
                  label="Rešeni primeri"
                  title="Kako se radi, korak po korak"
                />
                <div className="mt-5 space-y-5">
                  {lesson.examples.map((example, index) => (
                    <div
                      key={example.problem}
                      className="hard overflow-hidden rounded-[1.6rem] border-2 border-ink bg-cream"
                    >
                      <div
                        className="bg-grid-fine border-b-2 border-ink px-5 py-4 sm:px-6"
                        style={{ backgroundColor: theme.soft }}
                      >
                        <p className="eyebrow" style={{ color: theme.accentDeep }}>
                          <span className="eyebrow-dot" aria-hidden="true" />
                          Primer {index + 1}
                        </p>
                        <h3 className="mt-2 font-display text-[1.22rem] font-extrabold leading-snug tracking-[-0.025em] text-ink">
                          <GradivoText text={example.problem} />
                        </h3>
                      </div>
                      <div className="px-5 py-5 sm:px-6">
                        <ol className="space-y-4">
                          {example.steps.map((step, stepIndex) => (
                            <li key={stepIndex} className="grid grid-cols-[1.5rem_1fr] gap-x-2">
                              <span
                                className="pt-1 font-mono text-[10px] font-bold text-ink/40"
                                aria-hidden="true"
                              >
                                {stepIndex + 1}
                              </span>
                              <div className="min-w-0 border-l-2 border-ink/10 pl-3">
                                <p className="font-display text-[1.06rem] font-bold leading-snug tracking-[-0.01em] text-ink">
                                  <GradivoText text={step.work} />
                                </p>
                                {step.note ? (
                                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                                    <GradivoText text={step.note} />
                                  </p>
                                ) : null}
                              </div>
                            </li>
                          ))}
                        </ol>
                        <div className="hard-sm mt-5 flex items-center justify-between gap-3 rounded-2xl border-2 border-ink bg-ink px-4 py-3 text-cream">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-cream/65">
                            Odgovor
                          </span>
                          <span className="text-right font-display text-lg font-extrabold leading-tight text-sun">
                            <GradivoText text={example.answer} />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Watch out + remember */}
              <div className="grid gap-5 md:grid-cols-2">
                <section
                  id="pazi"
                  aria-labelledby="pazi-heading"
                  className="hard-sm scroll-mt-24 rounded-[1.4rem] border-2 border-ink bg-coral-soft p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="hard-sm grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-cream">
                      <TriangleAlert size={19} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <h2
                      id="pazi-heading"
                      className="font-display text-[1.4rem] font-extrabold leading-tight tracking-[-0.025em] text-ink"
                    >
                      Pazi!
                    </h2>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {lesson.watchOut.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[0.94rem] leading-relaxed text-ink/85">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                        <span className="min-w-0">
                          <GradivoText text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section
                  id="zapamti"
                  aria-labelledby="zapamti-heading"
                  className="hard-sm scroll-mt-24 rounded-[1.4rem] border-2 border-ink bg-mint-soft p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="hard-sm grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-cream">
                      <Check size={19} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <h2
                      id="zapamti-heading"
                      className="font-display text-[1.4rem] font-extrabold leading-tight tracking-[-0.025em] text-ink"
                    >
                      Zapamti
                    </h2>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {lesson.keyPoints.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[0.94rem] leading-relaxed text-ink/85">
                        <span
                          className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-cream"
                          aria-hidden="true"
                        >
                          <Check size={11} strokeWidth={3.2} />
                        </span>
                        <span className="min-w-0">
                          <GradivoText text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Practice */}
              {practiceLinks.length > 0 ? (
                <section className="hard-sm rounded-[1.4rem] border-2 border-ink bg-cream p-5 sm:p-6">
                  <p className="eyebrow text-ink-soft">
                    <span className="eyebrow-dot bg-sun" aria-hidden="true" />
                    Vežba u kursu
                  </p>
                  <h2 className="mt-2 font-display text-[1.4rem] font-extrabold tracking-[-0.025em] text-ink">
                    Proveri znanje kroz igru
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Kratka vežba sa 10 pitanja, objašnjenjima i rešenjima korak po korak. Ako je
                    lekcija još zaključana, kurs će ti pokazati šta prvo treba da završiš.
                  </p>
                  <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                    {practiceLinks.map((link) => (
                      <Link key={link.lessonId} href={link.href} className="btn btn-primary">
                        Vežbaj: {link.label}
                        <ArrowUpRight size={17} strokeWidth={2.6} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </section>
              ) : null}

              {/* Prove your knowledge quiz */}
              {quizPlan ? (
                <section id="proveri" aria-labelledby="proveri-heading" className="scroll-mt-24">
                  <SectionHeading
                    id="proveri-heading"
                    icon={<Sparkles size={20} strokeWidth={2.5} aria-hidden="true" />}
                    tone="bg-sun"
                    label="Proveri znanje"
                    title={`Kviz: ${quizCount} pitanja za ovu lekciju`}
                  />
                  <div className="mt-5">
                    <GradivoQuiz lessonKey={`${grade.grade}/${lesson.slug}`} plan={quizPlan} />
                  </div>
                </section>
              ) : null}

              {/* 10-question practice round with fresh numbers */}
              {quizPlan ? (
                <section id="vezba" aria-labelledby="vezba-heading" className="scroll-mt-24">
                  <SectionHeading
                    id="vezba-heading"
                    icon={<Sparkles size={20} strokeWidth={2.5} aria-hidden="true" />}
                    tone="bg-cobalt-soft"
                    label="Uvežbavanje"
                    title={`Vežba: ${GRADIVO_PRACTICE_QUESTIONS_PER_LESSON} pitanja sa postupkom`}
                  />
                  <div className="mt-5">
                    <GradivoPractice lessonKey={`${grade.grade}/${lesson.slug}`} plan={quizPlan} />
                  </div>
                </section>
              ) : null}

              {/* Prev / next lesson */}
              <nav
                aria-label="Prethodna i sledeća lekcija"
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {previous ? (
                  <Link
                    href={previous.href}
                    className="hard-sm group flex min-w-0 items-center gap-3.5 rounded-2xl border-2 border-ink bg-cream p-4 transition-transform hover:-translate-y-0.5"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper">
                      <ArrowLeft size={18} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                        Prethodna lekcija
                      </span>
                      <span className="block truncate font-display text-base font-extrabold tracking-[-0.02em] text-ink">
                        {previous.lesson.title}
                      </span>
                    </span>
                  </Link>
                ) : (
                  <Link
                    href={gradivoGradeHref(grade.grade)}
                    className="hard-sm flex min-w-0 items-center gap-3.5 rounded-2xl border-2 border-ink bg-cream p-4"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper">
                      <ArrowLeft size={18} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 font-display text-base font-extrabold tracking-[-0.02em] text-ink">
                      Sve lekcije: {grade.title}
                    </span>
                  </Link>
                )}

                {next ? (
                  <Link
                    href={next.href}
                    className="hard-sm group flex min-w-0 items-center justify-between gap-3.5 rounded-2xl border-2 border-ink bg-ink p-4 text-right text-cream transition-transform hover:-translate-y-0.5"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-cream/60">
                        Sledeća lekcija
                      </span>
                      <span className="block truncate font-display text-base font-extrabold tracking-[-0.02em]">
                        {next.lesson.title}
                      </span>
                    </span>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun text-ink">
                      <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                  </Link>
                ) : (
                  <Link
                    href={gradivoGradeHref(grade.grade)}
                    className="hard-sm flex min-w-0 items-center justify-between gap-3.5 rounded-2xl border-2 border-ink bg-ink p-4 text-cream"
                  >
                    <span className="min-w-0 font-display text-base font-extrabold tracking-[-0.02em]">
                      Ponovi sve lekcije: {grade.title}
                    </span>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun text-ink">
                      <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                  </Link>
                )}
              </nav>
            </article>

            {/* Sidebar */}
            <aside className="hidden lg:block" aria-label="Lekcije u razredu">
              <div className="sticky top-24 space-y-4">
                <div className="hard-sm rounded-[1.4rem] border-2 border-ink bg-cream p-4">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                    Gradivo · {grade.title}
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold leading-tight tracking-[-0.02em] text-ink">
                    Sve lekcije u razredu
                  </p>
                  <div className="mt-3 max-h-[calc(100vh-15rem)] space-y-4 overflow-y-auto pr-1">
                    {grade.units.map((sidebarUnit) => {
                      const unitEntries = entries.filter(
                        (entry) => entry.lesson.unitId === sidebarUnit.id,
                      );
                      return (
                        <div key={sidebarUnit.id}>
                          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                            {sidebarUnit.title}
                          </p>
                          <ul className="mt-1.5 space-y-0.5">
                            {unitEntries.map((entry) => {
                              const active = entry.lesson.slug === lesson.slug;
                              return (
                                <li key={entry.lesson.slug}>
                                  <Link
                                    href={entry.href}
                                    aria-current={active ? "page" : undefined}
                                    className={clsx(
                                      "flex items-start gap-2 rounded-lg px-2 py-1.5 text-[0.83rem] font-semibold leading-snug transition-colors",
                                      active
                                        ? "border-2 border-ink bg-sun-soft text-ink"
                                        : "text-ink-soft hover:bg-paper hover:text-ink",
                                    )}
                                  >
                                    <span className="pt-0.5 font-mono text-[9px] font-bold text-ink/40">
                                      {String(entry.numberInGrade).padStart(2, "0")}
                                    </span>
                                    <span className="min-w-0">{entry.lesson.title}</span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <Link href={gradivoGradeHref(grade.grade)} className="btn btn-secondary w-full">
                  Nazad na {grade.title}
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}

function SectionHeading({
  id,
  icon,
  tone,
  label,
  title,
}: {
  id: string;
  icon: ReactNode;
  tone: string;
  label: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`hard-sm grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink ${tone}`}
        aria-hidden="true"
      >
        {icon}
      </span>
      <div>
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
          {label}
        </p>
        <h2
          id={id}
          className="font-display text-[1.65rem] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[1.9rem]"
        >
          {title}
        </h2>
      </div>
    </div>
  );
}
