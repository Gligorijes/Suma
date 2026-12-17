import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { GradivoText } from "@/components/gradivo-text";
import { GRADIVO_LESSON_COUNT } from "@/lib/gradivo";
import {
  SREDNJA_LESSON_COUNT,
  SREDNJA_MODULE_COUNT,
  SREDNJA_QUIZ_ITEM_COUNT,
  SREDNJA_YEARS,
  getSrednjaEntries,
  getSrednjaTheme,
  srednjaYearHref,
} from "@/lib/srednja";
import { OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

const TITLE = "Srednja škola — matematika 1–4. razred";
const DESCRIPTION =
  "Kompletno gradivo matematike za srednju školu: sva 4 razreda, 19 modula i 89 detaljnih lekcija sa pravilima, rešenim primerima i kvizom od 5 pitanja posle svake lekcije.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "matematika srednja škola",
    "gradivo srednje škole matematika",
    "matematika 1 razred srednje",
    "matematika 4 razred srednje",
    "gimnazija matematika",
    "prijemni FTN PMF",
    "generalno učenje",
    "lekcije matematike online",
  ],
  alternates: { canonical: "/ucenje/srednja-skola" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${TITLE} · Suma`,
    description: DESCRIPTION,
    url: "/ucenje/srednja-skola",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} · Suma`,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function SrednjaSkolaPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: TITLE,
        description: DESCRIPTION,
        url: absoluteUrl("/ucenje/srednja-skola"),
        inLanguage: "sr",
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
        hasPart: SREDNJA_YEARS.map((year) => ({
          "@type": "CollectionPage",
          name: year.title,
          description: year.tagline,
          url: absoluteUrl(srednjaYearHref(year.year)),
          inLanguage: "sr",
        })),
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
        ],
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <section className="bg-grid relative overflow-hidden border-b-2 border-ink">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cobalt-soft blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 top-40 h-64 w-64 rounded-full bg-sun/35 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-6 sm:px-6 sm:pb-16 sm:pt-8">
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
            <span className="text-ink" aria-current="page">
              Srednja škola
            </span>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div className="max-w-3xl">
              <p className="eyebrow text-ink-soft">
                <span className="eyebrow-dot bg-cobalt" aria-hidden="true" />
                Srednja škola · 1–4. razred · Dostupno
              </p>
              <h1 className="mt-4 font-display text-[2.75rem] font-extrabold leading-[0.94] tracking-[-0.052em] text-ink sm:text-[3.6rem]">
                Cela gimnazijska matematika.
                <br />
                U četiri razreda.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
                Kompletan program srednje škole u {SREDNJA_LESSON_COUNT} detaljnih lekcija: od skupova,
                realnih brojeva i polinoma preko trigonometrije, analitičke geometrije i stereometrije,
                do nizova, izvoda, integrala, kompleksnih brojeva, verovatnoće i matrica. Svaka lekcija
                ima pravila i formule, rešene primere korak po korak i kviz „Proveri znanje“ od 5
                pitanja.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="chip border-ink bg-cream">4 razreda</span>
                <span className="chip border-ink bg-cream">{SREDNJA_MODULE_COUNT} modula</span>
                <span className="chip border-ink bg-cream">{SREDNJA_LESSON_COUNT} lekcija</span>
                <span className="chip border-ink bg-cream">{SREDNJA_LESSON_COUNT} kvizova</span>
                <span className="chip border-ink bg-cream">besplatno, bez naloga</span>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href={srednjaYearHref(1)} className="btn btn-primary btn-lg">
                  Kreni od 1. razreda
                  <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
                </Link>
                <Link href="/ucenje" className="btn btn-secondary btn-lg">
                  Generalno učenje
                  <ArrowUpRight size={18} strokeWidth={2.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="hard hidden rotate-1 rounded-[1.6rem] border-2 border-ink bg-cream p-5 lg:block">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                Šta te čeka u svakoj lekciji
              </p>
              <ol className="mt-4 space-y-3">
                {[
                  ["01", "Prosto objašnjenje", "Ideja ispričana jasno, bez praznih definicija."],
                  ["02", "Pravila i formule", "Sve što treba da znaš, izdvojeno na jednom mestu."],
                  ["03", "Rešeni primeri", "Postupak korak po korak, kao na tabli."],
                  ["04", "Pazi i zapamti", "Najčešće greške i kratak rezime pred zadatke."],
                  ["05", "Kviz od 5 pitanja", "Odmah vidiš tačan odgovor i ceo postupak."],
                ].map(([number, title, body]) => (
                  <li key={number} className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-cobalt-soft font-mono text-[11px] font-bold text-ink">
                      {number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm font-bold leading-tight text-ink">{title}</p>
                      <p className="mt-0.5 text-xs leading-snug text-ink-soft">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-xl border-2 border-ink/10 bg-paper/70 px-3 py-2 text-xs leading-relaxed text-ink-soft">
                {SREDNJA_QUIZ_ITEM_COUNT} pitanja sa objašnjenjima i koracima — napredak se čuva lokalno
                u pregledaču, zajedno sa osnovnom školom.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Years */}
      <section aria-labelledby="razredi-heading" className="border-b-2 border-ink bg-paper py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="eyebrow text-ink-soft">
              <span className="eyebrow-dot bg-coral" aria-hidden="true" />
              Put kroz srednju školu
            </p>
            <h2
              id="razredi-heading"
              className="mt-3 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.04em] text-ink sm:text-[2.5rem]"
            >
              Četiri razreda, {SREDNJA_MODULE_COUNT} modula, {SREDNJA_LESSON_COUNT} lekcija.
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-soft">
              Redosled prati gimnazijski program: svaki razred se nadovezuje na prethodni, a svaka
              lekcija se završava kvizom koji odmah pokaže gde si siguran, a gde treba još vežbe.
            </p>
          </div>

          <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-2">
            {SREDNJA_YEARS.map((year) => {
              const theme = getSrednjaTheme(year.year);
              const entries = getSrednjaEntries(year.year);
              return (
                <article
                  key={year.year}
                  className="group hard flex min-w-0 flex-col overflow-hidden rounded-[1.6rem] border-2 border-ink bg-cream"
                  style={
                    {
                      "--year-soft": theme.soft,
                      "--year-color": theme.accent,
                      "--year-deep": theme.accentDeep,
                    } as CSSProperties
                  }
                >
                  <div
                    className="bg-grid-fine flex items-center justify-between gap-3 border-b-2 border-ink px-5 py-4 sm:px-6"
                    style={{ backgroundColor: theme.soft }}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="hard-sm grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-cream font-display text-2xl font-extrabold text-ink">
                        {year.year}
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink/70">
                          {year.units.length} modula · {entries.length} lekcija · {entries.length} kvizova
                        </p>
                        <h3 className="font-display text-xl font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-2xl">
                          {year.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="font-display text-[1.02rem] font-bold leading-snug text-ink">
                      {year.tagline}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                      <GradivoText text={year.intro} />
                    </p>
                    <ul className="mt-4 space-y-2">
                      {year.units.map((unit) => {
                        const unitEntries = entries.filter((entry) => entry.lesson.unitId === unit.id);
                        return (
                          <li
                            key={unit.id}
                            className="flex items-start justify-between gap-3 rounded-xl border-2 border-ink/10 bg-paper/60 px-3 py-2"
                          >
                            <span className="flex min-w-0 items-start gap-2 text-[0.9rem] font-semibold leading-snug text-ink">
                              <span
                                className="mt-1.5 h-2 w-2 shrink-0 rounded-full border border-ink"
                                style={{ backgroundColor: theme.accent }}
                                aria-hidden="true"
                              />
                              <span className="min-w-0">{unit.title}</span>
                            </span>
                            <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-ink-soft">
                              {unitEntries.length} lek.
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
                      <Link
                        href={srednjaYearHref(year.year)}
                        className="inline-flex items-center gap-1.5 font-display text-base font-extrabold text-cobalt-deep hover:underline"
                      >
                        Otvori {year.year}. razred
                        <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
                      </Link>
                      {entries[0] ? (
                        <Link
                          href={entries[0].href}
                          className="text-sm font-semibold text-ink-soft hover:text-ink"
                        >
                          Prva lekcija: {entries[0].lesson.title}
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* After high school */}
      <section className="border-b-2 border-ink bg-ink py-14 text-paper sm:py-16">
        <div className="bg-grid-light">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="hard-lg flex flex-col gap-6 rounded-[2rem] border-2 border-paper/30 bg-paper/[0.06] p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow text-sun">
                  <Sparkles size={13} strokeWidth={2.6} aria-hidden="true" />
                  Sledeći korak posle srednje škole
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.04em] text-cream sm:text-4xl">
                  Prijemni za FTN i PMF — kada gradivo već stoji.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-paper/75">
                  Kad prođeš svih {SREDNJA_LESSON_COUNT} lekcija i kvizova, sledi prijemni modul:
                  40 tematskih prijemnih zadataka sa postupcima, 3 simulacije pod vremenom i beležnik
                  grešaka. Na stranici Generalno učenje vidiš ceo put i svoj napredak.
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper/80">
                  {["Bez praznina u gradivu", "Svaki tip zadatka kao rutina", "Mirna glava pod vremenom"].map(
                    (item) => (
                      <li key={item} className="inline-flex items-center gap-2">
                        <Check size={14} strokeWidth={2.8} className="text-sun" aria-hidden="true" />
                        {item}
                      </li>
                    ),
                  )}
                </ul>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Link href="/ucenje/prijemni" className="btn btn-sun">
                  Otvori prijemni modul
                  <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
                </Link>
                <Link href="/ucenje" className="btn btn-secondary">
                  Moj napredak
                  <ArrowUpRight size={18} strokeWidth={2.6} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-paper py-8">
        <p className="mx-auto max-w-6xl px-4 text-center text-sm text-ink-soft sm:px-6">
          Ukupno u Generalnom učenju:{" "}
          <Link href="/gradivo" className="font-semibold text-ink underline underline-offset-2">
            {GRADIVO_LESSON_COUNT} lekcija osnovne škole
          </Link>{" "}
          + {SREDNJA_LESSON_COUNT} lekcija srednje škole ={" "}
          <strong className="font-semibold text-ink">
            {GRADIVO_LESSON_COUNT + SREDNJA_LESSON_COUNT} lekcija i kvizova
          </strong>
          .
        </p>
      </div>
    </main>
  );
}
