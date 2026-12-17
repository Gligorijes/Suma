import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Lightbulb,
  ListChecks,
  PencilLine,
  TriangleAlert,
} from "lucide-react";
import {
  GRADES,
  GRADIVO_LESSON_COUNT,
  GRADIVO_UNIT_COUNT,
  getGradeTheme,
  gradivoGradeHref,
} from "@/lib/gradivo";
import { OG_IMAGE, SITE_NAME } from "@/lib/site";

const TITLE = "Gradivo — kompletna matematika za 1–8. razred";
const DESCRIPTION =
  "Kompletno gradivo matematike za osnovnu školu: 8 razreda, sve teme i detaljne lekcije sa prostim objašnjenjem, pravilima, rešenim primerima i čestim greškama.";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "Sve što se uči iz matematike od 1. do 8. razreda na jednom mestu. Svaka lekcija ima prosto objašnjenje, odgovor čemu služi, pravila i formule, rešene primere korak po korak i česte greške. Besplatno, bez naloga.",
  keywords: [
    "gradivo matematike",
    "matematika 1 razred",
    "matematika 8 razred",
    "osnovna škola matematika",
    "lekcije matematike",
    "prijemni ispit matematika",
    "besplatno učenje matematike",
  ],
  alternates: { canonical: "/gradivo" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${TITLE} · Suma`,
    description: DESCRIPTION,
    url: "/gradivo",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} · Suma`,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const lessonParts = [
  {
    icon: Lightbulb,
    tone: "bg-sun-soft",
    title: "Prosto objašnjenje",
    body: "Kao za dete od pet godina: svakodnevna slika i najprostije reči, bez straha od matematike.",
  },
  {
    icon: Compass,
    tone: "bg-mint-soft",
    title: "Čemu ovo služi?",
    body: "Jedna jasna rečenica i tri konkretna primera iz života — da nikad ne moraš da pitaš „a šta će mi ovo“.",
  },
  {
    icon: ListChecks,
    tone: "bg-cobalt-soft",
    title: "Pojmovi i pravila",
    body: "Sve definicije, pravila i formule izvučene na jednom mestu, sa važnim formulama u posebnim okvirima.",
  },
  {
    icon: PencilLine,
    tone: "bg-coral-soft",
    title: "Rešeni primeri",
    body: "Postupak korak po korak, sa objašnjenjem svakog reda i konačnim odgovorom — kao da ti neko rešava na tabli.",
  },
  {
    icon: TriangleAlert,
    tone: "bg-rose",
    title: "Pazi!",
    body: "Najčešće greške i zamke koje đaci prave u zadacima iz te oblasti.",
  },
  {
    icon: Check,
    tone: "bg-lilac",
    title: "Zapamti",
    body: "Kratak rezime na kraju lekcije, da brzo ponoviš sve najvažnije pre zadataka ili testa.",
  },
];

export default function GradivoPage() {
  const groups = [
    { label: "Razredna nastava", range: "1–4. razred", grades: GRADES.filter((g) => g.grade <= 4) },
    { label: "Predmetna nastava", range: "5–8. razred", grades: GRADES.filter((g) => g.grade >= 5) },
  ];

  return (
    <main>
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
              Gradivo
            </span>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div className="max-w-3xl">
              <p className="eyebrow text-ink-soft">
                <span className="eyebrow-dot bg-sun" aria-hidden="true" />
                Gradivo · od 1. do 8. razreda
              </p>
              <h1 className="mt-4 font-display text-[2.9rem] font-extrabold leading-[0.93] tracking-[-0.052em] text-ink sm:text-6xl">
                Sve gradivo osnovne škole.
                <br />
                Objašnjeno jednostavno.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
                Kompletna matematika za sve razrede osnovne škole, po razredima i temama. Svaka
                lekcija počinje najprostijim objašnjenjem i odgovorom čemu služi, a zatim slede
                pravila, formule, rešeni primeri korak po korak i najčešće greške. Na kraju svake
                lekcije čeka i kratak kviz „Proveri znanje“ sa objašnjenjima i koracima.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="chip border-ink bg-cream">8 razreda</span>
                <span className="chip border-ink bg-cream">{GRADIVO_LESSON_COUNT} lekcija</span>
                <span className="chip border-ink bg-cream">{GRADIVO_UNIT_COUNT} tematskih celina</span>
                <span className="chip border-ink bg-cream">besplatno</span>
              </div>
            </div>

            <div className="hard hidden rotate-1 rounded-[1.5rem] border-2 border-ink bg-cream p-5 lg:block">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                Kako izgleda jedna lekcija
              </p>
              <div className="mt-4 space-y-2.5">
                {[
                  ["01", "Prosto objašnjenje", "bg-sun-soft"],
                  ["02", "Čemu ovo služi?", "bg-mint-soft"],
                  ["03", "Pojmovi i pravila", "bg-cobalt-soft"],
                  ["04", "Rešeni primeri", "bg-coral-soft"],
                  ["05", "Pazi! i Zapamti", "bg-lilac"],
                  ["06", "Proveri znanje (kviz)", "bg-mint-soft"],
                ].map(([number, label, tone]) => (
                  <div key={number} className="flex items-center gap-3">
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink font-mono text-[11px] font-bold ${tone}`}
                    >
                      {number}
                    </span>
                    <span className="font-display text-sm font-bold leading-tight text-ink">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grades */}
      <section className="border-b-2 border-ink bg-paper py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {groups.map((group) => (
            <div key={group.label} className="mb-14 last:mb-0">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="eyebrow text-ink-soft">
                    <span className="eyebrow-dot bg-coral" aria-hidden="true" />
                    {group.label}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-4xl">
                    {group.range}
                  </h2>
                </div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  {group.grades.reduce((sum, g) => sum + g.lessons.length, 0)} lekcija
                </p>
              </div>

              <div className="mt-6 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {group.grades.map((grade) => {
                  const theme = getGradeTheme(grade.grade);
                  return (
                    <Link
                      key={grade.grade}
                      href={gradivoGradeHref(grade.grade)}
                      className="group hard flex flex-col overflow-hidden rounded-[1.5rem] border-2 border-ink bg-cream transition-transform hover:-translate-y-0.5"
                      style={
                        {
                          "--grade-soft": theme.soft,
                          "--grade-color": theme.accent,
                          "--grade-deep": theme.accentDeep,
                        } as CSSProperties
                      }
                    >
                      <div
                        className="bg-grid-fine flex items-center justify-between border-b-2 border-ink px-5 py-4"
                        style={{ backgroundColor: theme.soft }}
                      >
                        <span className="hard-sm grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink bg-cream font-display text-2xl font-extrabold text-ink">
                          {grade.grade}
                        </span>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink/70">
                          {grade.lessons.length} lekcija · {grade.units.length} celine
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="font-display text-[1.55rem] font-extrabold leading-none tracking-[-0.035em] text-ink">
                          {grade.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{grade.tagline}</p>
                        <ul className="mt-4 space-y-1.5">
                          {grade.units.slice(0, 3).map((unit) => (
                            <li
                              key={unit.id}
                              className="flex items-start gap-2 text-[0.82rem] leading-snug text-ink/75"
                            >
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: theme.accent }}
                                aria-hidden="true"
                              />
                              <span>{unit.title}</span>
                            </li>
                          ))}
                          {grade.units.length > 3 ? (
                            <li className="pl-3.5 text-[0.8rem] text-ink-soft">
                              + još {grade.units.length - 3} celine
                            </li>
                          ) : null}
                        </ul>
                        <span
                          className="mt-auto inline-flex items-center gap-1.5 pt-5 font-display text-sm font-bold"
                          style={{ color: theme.accentDeep }}
                        >
                          Otvori razred
                          <ArrowRight
                            size={15}
                            strokeWidth={2.6}
                            className="transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What every lesson contains */}
      <section className="border-b-2 border-ink bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-ink-soft">
              <span className="eyebrow-dot bg-sun" aria-hidden="true" />
              Kako je napisano
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.045em] text-ink sm:text-[2.8rem]">
              Svaka lekcija je kompletna priča.
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-soft">
              Ne moraš ništa da tražiš po internetu ni da pogađaš šta je važno. Redosled je uvek
              isti: prvo razumeš, pa vidiš pravila, pa pogledaš rešene primere i na kraju zapamtiš
              najvažnije.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {lessonParts.map((part) => {
              const Icon = part.icon;
              return (
                <article key={part.title} className="hard-sm rounded-[1.25rem] border-2 border-ink bg-paper p-5">
                  <span
                    className={`hard-sm grid h-10 w-10 place-items-center rounded-xl border-2 border-ink ${part.tone}`}
                    aria-hidden="true"
                  >
                    <Icon size={19} strokeWidth={2.5} />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-extrabold tracking-[-0.025em] text-ink">
                    {part.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{part.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-paper">
        <div className="bg-grid-light mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-sun">
              <span className="h-2 w-2 rounded-full bg-sun" aria-hidden="true" />
              Pročitaj, razumi, pa vežbaj
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">
              Kreni od prvog razreda ili otvori temu koja ti treba.
            </h2>
            <p className="mt-2 max-w-xl text-paper/70">
              Gradivo je raspoređeno tačno onako kako se uči u školi. Svaka lekcija se završava
              kvizom „Proveri znanje“ sa 5 pitanja, objašnjenjima i rešenjima korak po korak, a
              lekcije koje imaju odgovarajuću vežbu u kursu nude i direktan link za vežbanje.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/gradivo/1" className="btn btn-sun">
              Počni od 1. razreda
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              href="/learn"
              className="btn border-paper bg-transparent text-paper shadow-[4px_4px_0_0_rgba(255,251,243,0.35)] hover:bg-paper/10"
            >
              Otvori kurs
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
