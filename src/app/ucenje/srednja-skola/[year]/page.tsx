import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ChevronRight, Sparkles } from "lucide-react";
import { GradivoText } from "@/components/gradivo-text";
import {
  ALL_SREDNJA_LESSONS,
  SREDNJA_YEARS,
  getSrednjaEntries,
  getSrednjaTheme,
  getSrednjaYear,
  srednjaYearHref,
  stripGradivoMarkup,
} from "@/lib/srednja";
import { HIGH_SCHOOL_YEARS } from "@/lib/ucenje/roadmap";
import { OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return SREDNJA_YEARS.map((year) => ({ year: String(year.year) }));
}

function parseYear(value: string): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) ? parsed : NaN;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string }>;
}): Promise<Metadata> {
  const { year: yearParam } = await params;
  const year = getSrednjaYear(parseYear(yearParam));
  if (!year) return {};

  const entries = getSrednjaEntries(year.year);
  const description = stripGradivoMarkup(
    `${year.intro} ${entries.length} detaljnih lekcija sa pravilima, rešenim primerima i kvizom od 5 pitanja.`,
  ).slice(0, 158);
  const title = `${year.year}. razred srednje škole — matematika, lekcije i primeri`;

  return {
    title,
    description,
    keywords: [
      `matematika ${year.year} razred srednje škole`,
      `gradivo matematike ${year.year} razred srednje`,
      `lekcije matematike ${year.year} razred`,
      "srednja škola matematika",
      "gimnazija matematika",
      "prijemni FTN PMF",
    ],
    alternates: { canonical: srednjaYearHref(year.year) },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: `${title} · Suma`,
      description,
      url: srednjaYearHref(year.year),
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

export default async function SrednjaYearPage({ params }: { params: Promise<{ year: string }> }) {
  const { year: yearParam } = await params;
  const year = getSrednjaYear(parseYear(yearParam));
  if (!year) notFound();

  const theme = getSrednjaTheme(year.year);
  const entries = getSrednjaEntries(year.year);
  const previousYear = SREDNJA_YEARS.find((item) => item.year === year.year - 1);
  const nextYear = SREDNJA_YEARS.find((item) => item.year === year.year + 1);
  const roadmapYear = HIGH_SCHOOL_YEARS.find((item) => item.year === year.year);
  const firstEntry = entries[0];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${year.title} — matematika`,
        description: stripGradivoMarkup(year.intro),
        url: absoluteUrl(srednjaYearHref(year.year)),
        inLanguage: "sr",
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Generalno učenje", item: absoluteUrl("/ucenje") },
          {
            "@type": "ListItem",
            position: 3,
            name: "Srednja škola",
            item: absoluteUrl("/ucenje/srednja-skola"),
          },
          {
            "@type": "ListItem",
            position: 4,
            name: year.title,
            item: absoluteUrl(srednjaYearHref(year.year)),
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
              <Link href="/ucenje" className="hover:text-ink">
                Generalno učenje
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/ucenje/srednja-skola" className="hover:text-ink">
                Srednja škola
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink" aria-current="page">
                {year.year}. razred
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
                  Srednja škola · {year.units.length} modula · {entries.length} lekcija
                </p>
                <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,4.2rem)] font-extrabold leading-[0.93] tracking-[-0.055em] text-ink">
                  {year.year}. razred srednje škole
                </h1>
                <p
                  className="mt-3 font-display text-xl font-bold tracking-[-0.02em] sm:text-2xl"
                  style={{ color: theme.accentDeep }}
                >
                  {year.tagline}
                </p>
                <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-ink-soft">
                  <GradivoText text={year.intro} />
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="chip border-ink bg-cream">{entries.length} lekcija</span>
                  <span className="chip border-ink bg-cream">{year.units.length} modula</span>
                  <span className="chip border-ink bg-cream">{entries.length} kvizova po 5 pitanja</span>
                  <span className="chip border-ink bg-cream">rešeni primeri korak po korak</span>
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  {firstEntry ? (
                    <Link href={firstEntry.href} className="btn btn-primary">
                      Počni prvu lekciju
                      <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
                    </Link>
                  ) : null}
                  <Link href="/ucenje/srednja-skola" className="btn btn-secondary">
                    Svi razredi srednje škole
                  </Link>
                </div>
              </div>

              <div
                className="hard hidden max-w-[280px] rotate-1 rounded-[1.5rem] border-2 border-ink bg-cream p-5 lg:block"
                style={{ boxShadow: `5px 5px 0 0 var(--color-ink)` }}
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  U ovom razredu
                </p>
                <div className="mt-4 space-y-2">
                  {year.units.map((unit, index) => (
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
            {year.units.map((unit, unitIndex) => {
              const unitEntries = entries.filter((entry) => entry.lesson.unitId === unit.id);
              const firstLesson = unitEntries[0];
              const moduleSummary = roadmapYear?.modules.find((item) => item.id === unit.id)?.summary;
              return (
                <div key={unit.id} id={unit.id} className="mb-12 scroll-mt-24 last:mb-0">
                  <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-ink pb-4">
                    <div className="max-w-3xl">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                        Modul {String(unitIndex + 1).padStart(2, "0")}
                      </p>
                      <h2 className="mt-1.5 font-display text-[1.8rem] font-extrabold leading-tight tracking-[-0.035em] text-ink sm:text-[2.1rem]">
                        {unit.title}
                      </h2>
                      {moduleSummary ? (
                        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{moduleSummary}</p>
                      ) : null}
                    </div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                      {unitEntries.length}{" "}
                      {unitEntries.length === 1 ? "lekcija" : unitEntries.length <= 4 ? "lekcije" : "lekcija"}
                    </p>
                  </div>

                  <div className="mt-5 grid items-stretch gap-4 md:grid-cols-2">
                    {unitEntries.map((entry) => {
                      const lesson = entry.lesson;
                      return (
                        <Link
                          key={lesson.slug}
                          href={entry.href}
                          className="group hard-sm flex min-w-0 gap-4 rounded-[1.35rem] border-2 border-ink bg-cream p-4 transition-transform hover:-translate-y-0.5 sm:p-5"
                        >
                          <span
                            className="hard-sm mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink font-mono text-xs font-bold text-ink"
                            style={{ backgroundColor: theme.soft }}
                          >
                            {String(entry.numberInYear).padStart(2, "0")}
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
                              <span aria-hidden="true">·</span>
                              <span
                                className="inline-flex items-center gap-1 rounded-full border border-ink/15 px-2 py-0.5"
                                style={{ color: theme.accentDeep }}
                              >
                                <Sparkles size={11} strokeWidth={2.6} aria-hidden="true" />
                                kviz: {lesson.quiz.length} pitanja
                              </span>
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>

                  {firstLesson ? (
                    <div className="mt-4">
                      <Link
                        href={firstLesson.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/25 decoration-2 underline-offset-4 hover:decoration-ink"
                      >
                        Počni prvu lekciju ovog modula
                        <ChevronRight size={15} strokeWidth={2.6} aria-hidden="true" />
                      </Link>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>

        {/* Prev / next year */}
        <section className="bg-cream py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {previousYear ? (
                <Link
                  href={srednjaYearHref(previousYear.year)}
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
                      {previousYear.title}
                    </span>
                  </span>
                </Link>
              ) : (
                <Link
                  href="/ucenje/srednja-skola"
                  className="hard-sm flex items-center gap-4 rounded-2xl border-2 border-ink bg-paper p-4"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-cream">
                    <ArrowLeft size={18} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="font-display text-lg font-extrabold tracking-[-0.02em] text-ink">
                    Svi razredi srednje škole
                  </span>
                </Link>
              )}

              {nextYear ? (
                <Link
                  href={srednjaYearHref(nextYear.year)}
                  className="hard-sm group flex items-center justify-between gap-4 rounded-2xl border-2 border-ink bg-paper p-4 text-right transition-transform hover:-translate-y-0.5"
                >
                  <span>
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                      Sledeći razred
                    </span>
                    <span className="block font-display text-lg font-extrabold tracking-[-0.02em] text-ink">
                      {nextYear.title}
                    </span>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun">
                    <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                </Link>
              ) : (
                <Link
                  href="/ucenje/prijemni"
                  className="hard-sm flex items-center justify-between gap-4 rounded-2xl border-2 border-ink bg-ink p-4 text-left text-cream"
                >
                  <span>
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-cream/60">
                      Sledeći korak
                    </span>
                    <span className="block font-display text-lg font-extrabold tracking-[-0.02em]">
                      Prijemni za FTN i PMF
                    </span>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun text-ink">
                    <ArrowUpRight size={18} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                </Link>
              )}
            </div>
            <p className="mt-6 text-center text-sm text-ink-soft">
              <Link href="/ucenje/srednja-skola" className="font-semibold text-ink underline underline-offset-2">
                Svi razredi srednje škole
              </Link>{" "}
              ·{" "}
              <Link href="/ucenje#napredak" className="font-semibold text-ink underline underline-offset-2">
                Moj napredak u Generalnom učenju
              </Link>{" "}
              ·{" "}
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
                {ALL_SREDNJA_LESSONS.length} lekcija ukupno
              </span>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
