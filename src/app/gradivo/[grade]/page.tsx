import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronRight,
} from "lucide-react";
import { GradivoText } from "@/components/gradivo-text";
import {
  GRADES,
  getGradeTheme,
  getGradivoEntries,
  getGradivoGrade,
  gradivoGradeHref,
  gradivoLessonHref,
  stripGradivoMarkup,
} from "@/lib/gradivo";
import { OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GRADES.map((grade) => ({ grade: String(grade.grade) }));
}

function parseGrade(value: string): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) ? parsed : NaN;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ grade: string }>;
}): Promise<Metadata> {
  const { grade: gradeParam } = await params;
  const grade = getGradivoGrade(parseGrade(gradeParam));
  if (!grade) return {};

  const title = `${grade.title} matematika — gradivo, lekcije i primeri`;
  const description = stripGradivoMarkup(`${grade.intro} ${grade.lessons.length} detaljnih lekcija sa pravilima, rešenim primerima i čestim greškama.`);

  return {
    title,
    description,
    keywords: [
      `matematika ${grade.grade} razred`,
      `gradivo ${grade.grade} razred`,
      `lekcije matematike ${grade.grade} razred`,
      "osnovna škola matematika",
    ],
    alternates: { canonical: gradivoGradeHref(grade.grade) },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: `${title} · Suma`,
      description,
      url: gradivoGradeHref(grade.grade),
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

export default async function GradivoGradePage({
  params,
}: {
  params: Promise<{ grade: string }>;
}) {
  const { grade: gradeParam } = await params;
  const grade = getGradivoGrade(parseGrade(gradeParam));
  if (!grade) notFound();

  const theme = getGradeTheme(grade.grade);
  const entries = getGradivoEntries(grade.grade);
  const previousGrade = GRADES.find((item) => item.grade === grade.grade - 1);
  const nextGrade = GRADES.find((item) => item.grade === grade.grade + 1);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${grade.title} — matematika`,
        description: grade.intro,
        url: absoluteUrl(gradivoGradeHref(grade.grade)),
        inLanguage: "sr",
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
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
        ],
      },
    ],
  };

  const shellStyle = {
    "--grade-color": theme.accent,
    "--grade-deep": theme.accentDeep,
    "--grade-soft": theme.soft,
  } as CSSProperties;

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
              background: `radial-gradient(60% 80% at 85% 0%, ${theme.soft} 0%, transparent 70%)`,
            }}
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:pb-14 sm:pt-8">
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
              <span className="text-ink" aria-current="page">
                {grade.title}
              </span>
            </nav>

            <div className="mt-9 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-3xl">
                <p className="eyebrow text-ink-soft">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-ink"
                    style={{ background: theme.accent }}
                    aria-hidden="true"
                  />
                  Gradivo · {grade.title}
                </p>
                <h1 className="mt-4 font-display text-[3rem] font-extrabold leading-[0.92] tracking-[-0.055em] text-ink sm:text-[4.2rem]">
                  {grade.title}
                </h1>
                <p
                  className="mt-3 font-display text-xl font-bold tracking-[-0.02em] sm:text-2xl"
                  style={{ color: theme.accentDeep }}
                >
                  {grade.tagline}
                </p>
                <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-ink-soft">
                  <GradivoText text={grade.intro} />
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="chip border-ink bg-cream">{grade.lessons.length} lekcija</span>
                  <span className="chip border-ink bg-cream">{grade.units.length} tematskih celina</span>
                  <span className="chip border-ink bg-cream">prosto objašnjeno</span>
                  <span className="chip border-ink bg-cream">rešeni primeri</span>
                </div>
              </div>

              <div
                className="hard hidden max-w-[260px] rotate-1 rounded-[1.5rem] border-2 border-ink bg-cream p-5 lg:block"
                style={{ boxShadow: `5px 5px 0 0 var(--color-ink)` }}
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  U ovom razredu
                </p>
                <div className="mt-4 space-y-2">
                  {grade.units.map((unit, index) => (
                    <a
                      key={unit.id}
                      href={`#${unit.id}`}
                      className="flex items-center gap-2.5 text-sm font-semibold leading-snug text-ink hover:underline"
                    >
                      <span
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink font-mono text-[10px] font-bold"
                        style={{ backgroundColor: theme.soft }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {unit.title}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Units & lessons */}
        <section className="border-b-2 border-ink bg-paper py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            {grade.units.map((unit, unitIndex) => {
              const unitEntries = entries.filter((entry) => entry.lesson.unitId === unit.id);
              const firstLesson = unitEntries[0];
              return (
                <div key={unit.id} id={unit.id} className="mb-12 scroll-mt-24 last:mb-0">
                  <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-ink pb-4">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                        Celina {String(unitIndex + 1).padStart(2, "0")}
                      </p>
                      <h2 className="mt-1.5 font-display text-[1.8rem] font-extrabold leading-tight tracking-[-0.035em] text-ink sm:text-[2.1rem]">
                        {unit.title}
                      </h2>
                    </div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                      {unitEntries.length} {unitEntries.length === 1 ? "lekcija" : unitEntries.length <= 4 ? "lekcije" : "lekcija"}
                    </p>
                  </div>

                  <div className="mt-5 grid items-stretch gap-4 md:grid-cols-2">
                    {unitEntries.map((entry) => {
                      const lesson = entry.lesson;
                      const firstParagraph = stripGradivoMarkup(lesson.plainTalk);
                      return (
                        <Link
                          key={lesson.slug}
                          href={entry.href}
                          className="group hard-sm flex gap-4 rounded-[1.35rem] border-2 border-ink bg-cream p-4 transition-transform hover:-translate-y-0.5 sm:p-5"
                        >
                          <span
                            className="hard-sm mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink font-mono text-xs font-bold text-ink"
                            style={{ backgroundColor: theme.soft }}
                          >
                            {String(entry.numberInGrade).padStart(2, "0")}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-start justify-between gap-2">
                              <span className="font-display text-[1.18rem] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                                {lesson.title}
                              </span>
                              <ArrowRight
                                size={17}
                                strokeWidth={2.6}
                                className="mt-1 shrink-0 text-ink-soft transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                                aria-hidden="true"
                              />
                            </span>
                            <span className="mt-1.5 block text-sm leading-relaxed text-ink-soft">
                              {lesson.summary}
                            </span>
                            <span className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-ink-soft">
                              <span className="inline-flex items-center gap-1">
                                <BookOpen size={12} strokeWidth={2.5} aria-hidden="true" />
                                {lesson.notes.length} pravila
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{lesson.examples.length} rešena primera</span>
                              {lesson.practice?.length ? (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span
                                    className="inline-flex items-center gap-1 rounded-full border border-ink/15 px-2 py-0.5"
                                    style={{ color: theme.accentDeep }}
                                  >
                                    <Check size={11} strokeWidth={3} aria-hidden="true" />
                                    ima vežbu
                                  </span>
                                </>
                              ) : null}
                            </span>
                            <span className="sr-only">{firstParagraph}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>

                  {firstLesson ? (
                    <div className="mt-4">
                      <Link
                        href={gradivoLessonHref(grade.grade, firstLesson.lesson.slug)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/25 decoration-2 underline-offset-4 hover:decoration-ink"
                      >
                        Počni prvu lekciju ove celine
                        <ChevronRight size={15} strokeWidth={2.6} aria-hidden="true" />
                      </Link>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>

        {/* Prev / next grade */}
        <section className="bg-cream py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {previousGrade ? (
                <Link
                  href={gradivoGradeHref(previousGrade.grade)}
                  className="hard-sm group flex items-center gap-4 rounded-2xl border-2 border-ink bg-paper p-4 transition-transform hover:-translate-y-0.5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-cream">
                    <ArrowLeft size={18} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                      Prethodni razred
                    </span>
                    <span className="block font-display text-lg font-extrabold tracking-[-0.02em] text-ink">
                      {previousGrade.title}
                    </span>
                  </span>
                </Link>
              ) : (
                <Link
                  href="/gradivo"
                  className="hard-sm flex items-center gap-4 rounded-2xl border-2 border-ink bg-paper p-4"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-cream">
                    <ArrowLeft size={18} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="font-display text-lg font-extrabold tracking-[-0.02em] text-ink">
                    Svi razredi
                  </span>
                </Link>
              )}

              {nextGrade ? (
                <Link
                  href={gradivoGradeHref(nextGrade.grade)}
                  className="hard-sm group flex items-center justify-between gap-4 rounded-2xl border-2 border-ink bg-paper p-4 text-right transition-transform hover:-translate-y-0.5"
                >
                  <span>
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                      Sledeći razred
                    </span>
                    <span className="block font-display text-lg font-extrabold tracking-[-0.02em] text-ink">
                      {nextGrade.title}
                    </span>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun">
                    <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                </Link>
              ) : (
                <Link
                  href="/learn"
                  className="hard-sm flex items-center justify-between gap-4 rounded-2xl border-2 border-ink bg-ink p-4 text-left text-cream"
                >
                  <span>
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-cream/60">
                      Sledeći korak
                    </span>
                    <span className="block font-display text-lg font-extrabold tracking-[-0.02em]">
                      Vežbaj u kursu
                    </span>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun text-ink">
                    <ArrowUpRight size={18} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                </Link>
              )}
            </div>
            <p className="mt-6 text-center text-sm text-ink-soft">
              <Link href="/gradivo" className="font-semibold text-ink underline underline-offset-2">
                Nazad na sve razrede
              </Link>{" "}
              ·{" "}
              <Link href="/learn" className="font-semibold text-ink underline underline-offset-2">
                Otvori kurs za vežbanje
              </Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
