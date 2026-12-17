import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { PrijemniOverview } from "@/components/prijemni-overview";
import {
  PRIJEMNI_AREAS,
  PRIJEMNI_AREA_COUNT,
  PRIJEMNI_SIMULATIONS,
  PRIJEMNI_SIMULATION_COUNT,
  PRIJEMNI_TASK_COUNT,
  PRIJEMNI_ERRORS_HREF,
  getPrijemniAreaTaskCount,
  prijemniAreaHref,
  prijemniSimulationHref,
} from "@/lib/prijemni";
import { FACULTY_TRACKS } from "@/lib/ucenje/roadmap";
import { OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

const TITLE = "Prijemni za FTN i PMF — tematske zbirke, simulacije i beležnik grešaka";
const DESCRIPTION =
  "Priprema za prijemni iz matematike za FTN i PMF: 5 tematskih oblasti sa 40 prijemnih zadataka i postupcima, 3 simulacije pod vremenom, beležnik grešaka i individualni plan ponavljanja.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "prijemni matematika FTN",
    "prijemni matematika PMF",
    "priprema za prijemni",
    "prijemni zadaci sa rešenjima",
    "simulacija prijemnog",
    "beležnik grešaka",
    "generalno učenje",
    "matematika za fakultet",
  ],
  alternates: { canonical: "/ucenje/prijemni" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${TITLE} · Suma`,
    description: DESCRIPTION,
    url: "/ucenje/prijemni",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} · Suma`,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const HOW_IT_WORKS = [
  {
    number: "01",
    title: "Tematske zbirke",
    text: `${PRIJEMNI_AREA_COUNT} oblasti, ${PRIJEMNI_TASK_COUNT} tipičnih prijemnih zadataka — bez vremenskog ograničenja, sa pomoći i postupkom.`,
  },
  {
    number: "02",
    title: "Postupak pre i posle",
    text: "Prvi korak ili ceo postupak dostupni su pre odgovora, a posle svakog zadatka sledi objašnjenje korak po korak.",
  },
  {
    number: "03",
    title: "Simulacije pod vremenom",
    text: `${PRIJEMNI_SIMULATION_COUNT} simulacije (FTN, PMF i završna proba) sa satom, bez pomoći i sa automatskim predavanjem.`,
  },
  {
    number: "04",
    title: "Beležnik grešaka",
    text: "Svaki netačan ili neodgovoren zadatak automatski stiže u beležnik sa tačnim postupkom — dok ne bude savladan.",
  },
  {
    number: "05",
    title: "Individualni plan",
    text: "Plan ponavljanja se sam menja na osnovu rezultata: prvo nerešene greške i najslabije oblasti, pa simulacije.",
  },
];

export default function PrijemniPage() {
  const overviewAreas = PRIJEMNI_AREAS.map((area) => ({
    id: area.id,
    title: area.title,
    total: getPrijemniAreaTaskCount(area.id),
    description: area.description,
    topics: area.topics,
  }));
  const overviewSimulations = PRIJEMNI_SIMULATIONS.map((simulation) => ({
    id: simulation.id,
    title: simulation.title,
    total: simulation.taskIds.length,
    durationMinutes: simulation.durationMinutes,
    trackLabel: simulation.trackLabel,
    description: simulation.description,
  }));

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: TITLE,
        description: DESCRIPTION,
        url: absoluteUrl("/ucenje/prijemni"),
        inLanguage: "sr",
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
        hasPart: [
          ...PRIJEMNI_AREAS.map((area) => ({
            "@type": "LearningResource",
            name: area.title,
            description: area.description,
            url: absoluteUrl(prijemniAreaHref(area.id)),
            inLanguage: "sr",
            isAccessibleForFree: true,
            learningResourceType: "Tematska zbirka zadataka",
          })),
          ...PRIJEMNI_SIMULATIONS.map((simulation) => ({
            "@type": "LearningResource",
            name: simulation.title,
            description: simulation.description,
            url: absoluteUrl(prijemniSimulationHref(simulation.id)),
            inLanguage: "sr",
            isAccessibleForFree: true,
            learningResourceType: "Simulacija prijemnog ispita",
          })),
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Generalno učenje", item: absoluteUrl("/ucenje") },
          { "@type": "ListItem", position: 3, name: "Prijemni", item: absoluteUrl("/ucenje/prijemni") },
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
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-coral-soft blur-3xl"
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
              Prijemni
            </span>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div className="max-w-3xl">
              <p className="eyebrow text-ink-soft">
                <span className="eyebrow-dot bg-coral" aria-hidden="true" />
                Faza 3 · Prijemni za FTN i PMF · Dostupno
              </p>
              <h1 className="mt-4 font-display text-[2.75rem] font-extrabold leading-[0.94] tracking-[-0.052em] text-ink sm:text-[3.6rem]">
                Prijemni za FTN i PMF — kao rutina, ne kao stres.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
                Završna priprema posle cele osnovne i srednje škole: {PRIJEMNI_AREA_COUNT} tematskih oblasti sa{" "}
                {PRIJEMNI_TASK_COUNT} prijemnih zadataka i postupcima, {PRIJEMNI_SIMULATION_COUNT} simulacije pod
                vremenom, beležnik grešaka i individualni plan ponavljanja. Bez naloga, sve se čuva u ovom pregledaču.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="chip border-ink bg-cream">{PRIJEMNI_AREA_COUNT} tematskih oblasti</span>
                <span className="chip border-ink bg-cream">{PRIJEMNI_TASK_COUNT} prijemnih zadataka</span>
                <span className="chip border-ink bg-cream">{PRIJEMNI_SIMULATION_COUNT} simulacije pod vremenom</span>
                <span className="chip border-ink bg-cream">beležnik grešaka</span>
                <span className="chip border-ink bg-cream">plan ponavljanja</span>
                <span className="chip border-ink bg-cream">besplatno, bez naloga</span>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="#oblasti" className="btn btn-primary btn-lg">
                  Kreni sa tematskim zbirkama
                  <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
                </Link>
                <Link href={prijemniSimulationHref(PRIJEMNI_SIMULATIONS[0].id)} className="btn btn-secondary btn-lg">
                  Prva simulacija
                  <ArrowUpRight size={18} strokeWidth={2.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="hard hidden rotate-1 rounded-[1.6rem] border-2 border-ink bg-cream p-5 lg:block">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                Kako izgleda priprema
              </p>
              <ol className="mt-4 space-y-3">
                {HOW_IT_WORKS.map((step) => (
                  <li key={step.number} className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-coral-soft font-mono text-[11px] font-bold text-ink">
                      {step.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm font-bold leading-tight text-ink">{step.title}</p>
                      <p className="mt-0.5 text-xs leading-snug text-ink-soft">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-xl border-2 border-ink/10 bg-paper/70 px-3 py-2 text-xs leading-relaxed text-ink-soft">
                Cilj: da na prijemnom svaki tip zadatka prepoznaš odmah, znaš kojim redom da ih rešavaš i da ti ostane
                vremena za proveru.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Progress, plan, areas, simulations, history */}
      <section className="border-b-2 border-ink bg-paper py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <PrijemniOverview areas={overviewAreas} simulations={overviewSimulations} />
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/ucenje" className="btn btn-secondary">
              Generalno učenje
            </Link>
            <Link href={PRIJEMNI_ERRORS_HREF} className="btn btn-secondary">
              Beležnik grešaka
            </Link>
            <span className="text-xs leading-relaxed text-ink-soft">
              Preporuka: prvo tematske zbirke, zatim simulacije, pa ponavljanje iz beležnika grešaka.
            </span>
          </div>
        </div>
      </section>

      {/* Faculty tracks */}
      <section id="smerovi" aria-labelledby="smerovi-heading" className="scroll-mt-24 border-b-2 border-ink bg-ink py-14 text-paper sm:py-18">
        <div className="bg-grid-light">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="eyebrow text-sun">
                <Sparkles size={13} strokeWidth={2.6} aria-hidden="true" />
                Za koga je priprema
              </p>
              <h2
                id="smerovi-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.04em] text-cream sm:text-[2.6rem]"
              >
                Isti temelji, različit fokus prijemnog.
              </h2>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-paper/75">
                Zajednička osnova je algebra, funkcije, trigonometrija, geometrija i analiza. FTN profil naglašava tempo
                i sigurne transformacije, a PMF profil dublje razumevanje, dokaze i višekoračne zadatke.
              </p>
            </div>
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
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
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-sun">Fokus prijemnog</p>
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
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-sun">Naš cilj</p>
                      <ul className="mt-2 space-y-1.5">
                        {track.goals.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[0.86rem] leading-snug text-paper/85">
                            <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border-[1.5px] border-paper/50" aria-hidden="true">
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
                Gradivo je cela osnova. Sada je red na prijemnom.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/75">
                Uradi prvu tematsku zbirku, vidi gde si, očisti greške iz beležnika i onda sedi na simulaciju sa satom —
                kao na pravom prijemnom.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link href={prijemniAreaHref(PRIJEMNI_AREAS[0].id)} className="btn btn-primary">
                Prva oblast
                <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
              </Link>
              <Link href="/ucenje" className="btn btn-secondary">
                Generalno učenje
                <ArrowUpRight size={18} strokeWidth={2.6} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
