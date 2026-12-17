import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { UcenjeDashboard } from "@/components/ucenje-dashboard";
import { GRADIVO_LESSON_COUNT } from "@/lib/gradivo";
import {
  SREDNJA_LESSON_COUNT,
  SREDNJA_MODULE_COUNT,
  SREDNJA_YEARS,
  getSrednjaEntries,
  srednjaYearHref,
} from "@/lib/srednja";
import {
  PRIJEMNI_AREA_COUNT,
  PRIJEMNI_ERRORS_HREF,
  PRIJEMNI_SIMULATION_COUNT,
  PRIJEMNI_TASK_COUNT,
} from "@/lib/prijemni";
import { buildUcenjeLevelMeta } from "@/lib/ucenje/meta";
import {
  CORE_GOALS,
  FACULTY_TRACKS,
  HIGH_SCHOOL_YEARS,
  STUDY_METHOD,
  UCENJE_STAGES,
} from "@/lib/ucenje/roadmap";
import { OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

const TITLE = "Generalno učenje — od 1. razreda do prijemnog za FTN i PMF";
const DESCRIPTION =
  "Kompletan put učenja matematike: 88 lekcija i kvizova za 1–8. razred, 89 lekcija i kvizova za sve 4 godine srednje škole i prijemni modul za FTN i PMF sa 40 prijemnih zadataka, 3 simulacije pod vremenom i beležnikom grešaka.";
const UCENJE_LESSON_COUNT = GRADIVO_LESSON_COUNT + SREDNJA_LESSON_COUNT;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "generalno učenje",
    "priprema za prijemni",
    "prijemni matematika FTN",
    "prijemni matematika PMF",
    "matematika srednja škola",
    "učenje matematike online",
    "gradivo matematike",
    "besplatno učenje matematike",
  ],
  alternates: { canonical: "/ucenje" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${TITLE} · Suma`,
    description: DESCRIPTION,
    url: "/ucenje",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} · Suma`,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function UcenjePage() {
  const levelMeta = buildUcenjeLevelMeta();

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: TITLE,
        description: DESCRIPTION,
        url: absoluteUrl("/ucenje"),
        inLanguage: "sr",
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
        hasPart: UCENJE_STAGES.map((stage) => ({
          "@type": "LearningResource",
          name: `${stage.title} (${stage.range})`,
          description: stage.summary,
          inLanguage: "sr",
          isAccessibleForFree: true,
          learningResourceType: "Program učenja",
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Generalno učenje", item: absoluteUrl("/ucenje") },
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
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lilac/60 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 top-40 h-64 w-64 rounded-full bg-sun/35 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-6 sm:px-6 sm:pb-16 sm:pt-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-soft"
          >
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink" aria-current="page">
              Generalno učenje
            </span>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div className="max-w-3xl">
              <p className="eyebrow text-ink-soft">
                <span className="eyebrow-dot bg-sun" aria-hidden="true" />
                Generalno učenje · put od 1. razreda do fakulteta
              </p>
              <h1 className="mt-4 font-display text-[2.75rem] font-extrabold leading-[0.94] tracking-[-0.052em] text-ink sm:text-[3.6rem]">
                Od prvog sabiranja do prijemnog za FTN i PMF.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
                Jedan jasan put učenja matematike: cela osnovna škola sa 88 lekcija i kvizova, zatim
                cela srednja škola u četiri razreda sa 89 lekcija i kvizova, pa završna priprema za
                prijemni. Cilj je ekstremno predznanje — da svaki zadatak na prijemnom postane rutina,
                bez praznina i bez pogađanja. Svaka lekcija ima kviz od 5 pitanja, vežbu od 10 pitanja sa
                postupkom i dijagram gde vizual pomaže.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="chip border-ink bg-cream">{GRADIVO_LESSON_COUNT} lekcija osnovne škole</span>
                <span className="chip border-ink bg-cream">{SREDNJA_LESSON_COUNT} lekcija srednje škole</span>
                <span className="chip border-ink bg-cream">{UCENJE_LESSON_COUNT} lekcija i kvizova</span>
                <span className="chip border-ink bg-cream">vežba: 10 pitanja po lekciji</span>
                <span className="chip border-ink bg-cream">dijagrami + postupci</span>
                <span className="chip border-ink bg-cream">FTN + PMF priprema</span>
                <span className="chip border-ink bg-cream">besplatno, bez naloga</span>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="#napredak" className="btn btn-primary btn-lg">
                  Nastavi učenje
                  <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
                </Link>
                <Link href="/ucenje/srednja-skola" className="btn btn-secondary btn-lg">
                  Otvori srednju školu
                  <ArrowUpRight size={18} strokeWidth={2.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="hard hidden rotate-1 rounded-[1.6rem] border-2 border-ink bg-cream p-5 lg:block">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                Put učenja · 3 faze
              </p>
              <ol className="mt-4 space-y-3">
                {UCENJE_STAGES.map((stage) => (
                  <li key={stage.id} className="flex items-start gap-3">
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink font-mono text-[11px] font-bold ${
                        stage.status === "available" ? "bg-mint-soft" : "bg-paper"
                      }`}
                    >
                      {stage.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-sm font-bold leading-tight text-ink">
                          {stage.title}
                        </span>
                        <span
                          className={`rounded-full border-[1.5px] border-ink px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.08em] ${
                            stage.status === "available" ? "bg-mint-soft" : "bg-sun-soft"
                          }`}
                        >
                          {stage.status === "available" ? "Dostupno" : "U pripremi"}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-snug text-ink-soft">{stage.range}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-xl border-2 border-ink/10 bg-paper/70 px-3 py-2 text-xs leading-relaxed text-ink-soft">
                Cilj: ekstremno predznanje iz matematike za FTN, PMF i srodne tehničke i prirodne
                fakultete — bez praznina i bez pogađanja.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stage 1 — progress dashboard + grade cards */}
      <section
        id="napredak"
        aria-labelledby="napredak-heading"
        className="scroll-mt-24 border-b-2 border-ink bg-paper py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="eyebrow text-ink-soft">
                <span className="eyebrow-dot bg-coral" aria-hidden="true" />
                Faza 1 i 2 · Osnovna i srednja škola · Dostupno
              </p>
              <h2
                id="napredak-heading"
                className="mt-2 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.04em] text-ink sm:text-[2.5rem]"
              >
                Kreni odakle ti treba — ili nastavi gde si stao.
              </h2>
              <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-soft">
                Cela osnovna i cela srednja škola su već tu: {GRADIVO_LESSON_COUNT} +{" "}
                {SREDNJA_LESSON_COUNT} = {UCENJE_LESSON_COUNT} lekcija i isto toliko kvizova „Proveri
                znanje“, po redu kako se uči u školi. Napredak ispod računa se iz završenih kvizova u
                ovom pregledaču (ključ{" "}
                <code className="rounded bg-paper-deep px-1.5 py-0.5 font-mono text-[11px] text-ink">
                  suma.gradivo.v1
                </code>
                ) i ništa se ne šalje na server.
              </p>
            </div>
            <div className="flex w-full flex-wrap gap-2 sm:w-auto">
              <Link href="/gradivo" className="btn btn-secondary">
                Osnovna škola
              </Link>
              <Link href="/gradivo/1" className="btn btn-primary">
                Kreni od 1. razreda
                <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <UcenjeDashboard levelMeta={levelMeta} />
        </div>
      </section>

      {/* Study loop */}
      <section aria-labelledby="kako-heading" className="border-b-2 border-ink bg-cream py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-ink-soft">
              <span className="eyebrow-dot bg-sun" aria-hidden="true" />
              Metod · kako se uči ovde
            </p>
            <h2
              id="kako-heading"
              className="mt-3 font-display text-[2.1rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-ink sm:text-[2.6rem]"
            >
              Pet koraka od nerazumevanja do rutine.
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-soft">
              Generalno učenje nije samo lista lekcija. Svaki deo gradiva prolazi kroz isti krug:
              razumeš ideju, proveriš se odmah, pa je onda koristiš u težim zadacima — sve dok ne
              postane automatska.
            </p>
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STUDY_METHOD.map((step) => (
              <li key={step.number} className="hard-sm flex flex-col rounded-[1.25rem] border-2 border-ink bg-paper p-5">
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-sun font-mono text-[11px] font-bold text-ink">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-extrabold leading-tight tracking-[-0.025em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stage 2 — high school (available) */}
      <section
        id="srednja-skola"
        aria-labelledby="srednja-heading"
        className="scroll-mt-24 border-b-2 border-ink bg-paper py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="eyebrow text-ink-soft">
                <span className="eyebrow-dot bg-coral" aria-hidden="true" />
                Faza 2 · Srednja škola 1–4. razred · Dostupno
              </p>
              <h2
                id="srednja-heading"
                className="mt-2 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.04em] text-ink sm:text-[2.5rem]"
              >
                Gimnazijska matematika u četiri razreda.
              </h2>
              <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-soft">
                Cela srednja škola je već tu: {SREDNJA_YEARS.length} razreda, {SREDNJA_MODULE_COUNT} modula i{" "}
                {SREDNJA_LESSON_COUNT} tematskih lekcija sa istim formatom kao Gradivo — prosto
                objašnjenje, pravila i formule, rešeni primeri korak po korak i kviz „Proveri znanje“ od 5
                pitanja. Od realnih brojeva i polinoma do trigonometrije, izvoda, integrala, kompleksnih
                brojeva, matrica i prijemnog intenziva.
              </p>
            </div>
            <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
              <span className="chip border-ink bg-mint-soft">
                Dostupno · {SREDNJA_LESSON_COUNT} lekcija
              </span>
              <Link href="/ucenje/srednja-skola" className="btn btn-primary">
                Svi razredi srednje škole
                <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-2">
            {SREDNJA_YEARS.map((year) => {
              const entries = getSrednjaEntries(year.year);
              const roadmapYear = HIGH_SCHOOL_YEARS.find((item) => item.year === year.year);
              return (
                <article
                  key={year.year}
                  className="hard flex min-w-0 flex-col rounded-[1.6rem] border-2 border-ink bg-cream p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="hard-sm grid h-11 w-11 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-sun font-display text-xl font-extrabold leading-none text-ink">
                        {year.year}
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                          {year.units.length} modula · {entries.length} lekcija · {entries.length} kvizova
                        </p>
                        <h3 className="font-display text-xl font-extrabold leading-tight tracking-[-0.025em] text-ink">
                          <Link href={srednjaYearHref(year.year)} className="hover:underline">
                            {year.title}
                          </Link>
                        </h3>
                      </div>
                    </div>
                    <Link
                      href={srednjaYearHref(year.year)}
                      aria-label={`Otvori ${year.title}`}
                      className="hard-sm grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun text-ink transition-transform hover:-translate-y-0.5"
                    >
                      <ArrowUpRight size={16} strokeWidth={2.6} aria-hidden="true" />
                    </Link>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{year.tagline}</p>
                  <div className="mt-4 space-y-2">
                    {year.units.map((unit) => {
                      const unitEntries = entries.filter((entry) => entry.lesson.unitId === unit.id);
                      const unitSummary = roadmapYear?.modules.find((item) => item.id === unit.id)?.summary;
                      return (
                        <details
                          key={unit.id}
                          className="group rounded-xl border-2 border-ink/15 bg-paper/70 px-3.5 py-2.5 open:border-ink/40 open:bg-paper"
                        >
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
                            <span className="min-w-0">
                              <span className="block font-display text-[0.98rem] font-bold leading-snug text-ink">
                                {unit.title}
                              </span>
                              <span className="mt-0.5 block text-[11px] leading-snug text-ink-soft">
                                {unitEntries.length} lekcija
                              </span>
                            </span>
                            <span
                              className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-cream font-mono text-xs font-bold text-ink transition-transform group-open:rotate-45"
                              aria-hidden="true"
                            >
                              +
                            </span>
                          </summary>
                          <div className="mt-3 border-t border-ink/10 pt-3">
                            {unitSummary ? (
                              <p className="text-xs leading-relaxed text-ink-soft">{unitSummary}</p>
                            ) : null}
                            <ul className="mt-2.5 space-y-1.5">
                              {unitEntries.map((entry) => (
                                <li
                                  key={entry.lesson.slug}
                                  className="flex items-start gap-2 text-[0.86rem] leading-snug text-ink/85"
                                >
                                  <span
                                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral"
                                    aria-hidden="true"
                                  />
                                  <Link
                                    href={entry.href}
                                    className="min-w-0 font-semibold hover:text-cobalt-deep hover:underline"
                                  >
                                    {entry.lesson.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </details>
                      );
                    })}
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
                    <Link
                      href={srednjaYearHref(year.year)}
                      className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-cobalt-deep hover:underline"
                    >
                      Otvori {year.year}. razred
                      <ArrowRight size={15} strokeWidth={2.6} aria-hidden="true" />
                    </Link>
                    {entries[0] ? (
                      <Link
                        href={entries[0].href}
                        className="text-xs font-semibold text-ink-soft hover:text-ink"
                      >
                        Prva lekcija: {entries[0].lesson.title}
                      </Link>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stage 3 — faculty entrance prep */}
      <section
        id="prijemni"
        aria-labelledby="prijemni-heading"
        className="scroll-mt-24 border-b-2 border-ink bg-ink py-14 text-paper sm:py-20"
      >
        <div className="bg-grid-light">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="eyebrow text-sun">
                <span className="h-2 w-2 rounded-full bg-sun" aria-hidden="true" />
                Faza 3 · Prijemni za FTN i PMF · Dostupno
              </p>
              <h2
                id="prijemni-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.04em] text-cream sm:text-[2.6rem]"
              >
                Prijemni za FTN i PMF — kao rutina, ne kao stres.
              </h2>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-paper/75">
                Prijemni modul je tu: {PRIJEMNI_AREA_COUNT} tematskih oblasti sa {PRIJEMNI_TASK_COUNT} prijemnih
                zadataka i postupcima, {PRIJEMNI_SIMULATION_COUNT} simulacije pod vremenom (FTN, PMF i završna proba),
                beležnik grešaka i individualni plan ponavljanja. Sve se čuva lokalno u pregledaču — da na prijemnom
                već znaš svaki tip zadatka, kojim redom da ih rešavaš i da ti ostane vremena za proveru.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="chip border-paper/40 bg-transparent text-paper">{PRIJEMNI_AREA_COUNT} oblasti · {PRIJEMNI_TASK_COUNT} zadataka</span>
                <span className="chip border-paper/40 bg-transparent text-paper">{PRIJEMNI_SIMULATION_COUNT} simulacije pod vremenom</span>
                <span className="chip border-paper/40 bg-transparent text-paper">Beležnik grešaka</span>
                <span className="chip border-paper/40 bg-transparent text-paper">Individualni plan ponavljanja</span>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/ucenje/prijemni" className="btn btn-sun">
                  Otvori prijemni modul
                  <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
                </Link>
                <Link href={PRIJEMNI_ERRORS_HREF} className="btn btn-secondary">
                  Beležnik grešaka
                  <ArrowUpRight size={18} strokeWidth={2.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="mt-9 grid gap-5 lg:grid-cols-2">
              {FACULTY_TRACKS.map((track) => (
                <article
                  key={track.id}
                  className="flex min-w-0 flex-col rounded-[1.6rem] border-2 border-paper/25 bg-paper/[0.06] p-5 sm:p-6"
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-sun">
                    {track.id === "ftn" ? "Tehnički smer" : "Prirodno-matematički smer"}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-[-0.03em] text-cream">
                    {track.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-paper/55">{track.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-paper/80">{track.description}</p>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-sun">
                        Fokus prijemnog
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {track.examFocus.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[0.86rem] leading-snug text-paper/85">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sun" aria-hidden="true" />
                            <span className="min-w-0">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-sun">
                        Naš cilj
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {track.goals.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[0.86rem] leading-snug text-paper/85">
                            <span
                              className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border-[1.5px] border-paper/50"
                              aria-hidden="true"
                            >
                              <Check size={9} strokeWidth={3.2} />
                            </span>
                            <span className="min-w-0">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-5 rounded-[1.6rem] border-2 border-paper/20 bg-paper/[0.04] p-5 sm:p-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-sun">
                Zajednička osnova za svaki tehnički i prirodni fakultet
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {CORE_GOALS.map((goal) => (
                  <li key={goal} className="flex items-start gap-2 text-sm leading-snug text-paper/85">
                    <Check size={14} strokeWidth={2.8} className="mt-0.5 shrink-0 text-sun" aria-hidden="true" />
                    <span className="min-w-0">{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-paper py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="hard-lg flex flex-col gap-6 rounded-[2rem] border-2 border-ink bg-sun p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow text-ink-soft">
                <span className="eyebrow-dot" aria-hidden="true" />
                Počni odmah
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.04em] text-ink sm:text-4xl">
                Osnovna, srednja škola i prijemni — sve na jednom mestu.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/75">
                Kreni od 1. razreda, pređi na srednju školu ili sedi na prijemni modul — svaka celina te vodi ka
                ekstremnom predznanju i mirnoj glavi na prijemnom.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link href="/ucenje/prijemni" className="btn btn-primary">
                Prijemni modul
                <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
              </Link>
              <Link href="/gradivo/1" className="btn btn-secondary">
                Kreni od 1. razreda
                <ArrowUpRight size={18} strokeWidth={2.6} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
