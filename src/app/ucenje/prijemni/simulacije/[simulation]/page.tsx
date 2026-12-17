import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ListChecks, Trophy } from "lucide-react";
import { PrijemniPlayer } from "@/components/prijemni-player";
import {
  PRIJEMNI_AREAS,
  PRIJEMNI_ERRORS_HREF,
  PRIJEMNI_SIMULATIONS,
  getPrijemniSimulation,
  getPrijemniSimulationTasks,
  prijemniSimulationHref,
} from "@/lib/prijemni";
import { formatDurationLabel } from "@/lib/prijemni/progress";
import { OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRIJEMNI_SIMULATIONS.map((simulation) => ({ simulation: simulation.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ simulation: string }>;
}): Promise<Metadata> {
  const { simulation: simParam } = await params;
  const simulation = getPrijemniSimulation(simParam);
  if (!simulation) return {};
  const count = simulation.taskIds.length;
  const description = `${simulation.description} ${count} zadataka, ${simulation.durationMinutes} minuta, rezultat po oblastima, pregled postupaka i beležnik grešaka.`.slice(0, 158);
  const title = `${simulation.title} — simulacija prijemnog (${simulation.durationMinutes} min)`;
  return {
    title,
    description,
    keywords: [
      "simulacija prijemnog",
      "prijemni matematika FTN",
      "prijemni matematika PMF",
      simulation.trackLabel.toLowerCase(),
      "generalno učenje",
    ],
    alternates: { canonical: prijemniSimulationHref(simulation.id) },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title: `${title} · Suma`,
      description,
      url: prijemniSimulationHref(simulation.id),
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

export default async function PrijemniSimulationPage({
  params,
}: {
  params: Promise<{ simulation: string }>;
}) {
  const { simulation: simParam } = await params;
  const simulation = getPrijemniSimulation(simParam);
  if (!simulation) notFound();
  const tasks = getPrijemniSimulationTasks(simulation);
  const durationSec = simulation.durationMinutes * 60;
  const areaTitles = Object.fromEntries(PRIJEMNI_AREAS.map((area) => [area.id, area.title]));

  const areaCounts = PRIJEMNI_AREAS.map((area) => ({
    id: area.id,
    title: area.shortTitle,
    count: tasks.filter((task) => task.areaId === area.id).length,
  })).filter((item) => item.count > 0);

  const simIndex = PRIJEMNI_SIMULATIONS.findIndex((item) => item.id === simulation.id);
  const nextSimulation = PRIJEMNI_SIMULATIONS[(simIndex + 1) % PRIJEMNI_SIMULATIONS.length];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        name: simulation.title,
        description: simulation.description,
        url: absoluteUrl(prijemniSimulationHref(simulation.id)),
        inLanguage: "sr",
        isAccessibleForFree: true,
        educationalLevel: "Priprema za prijemni (FTN i PMF)",
        learningResourceType: "Simulacija prijemnog ispita",
        timeRequired: `PT${simulation.durationMinutes}M`,
        isPartOf: {
          "@type": "CollectionPage",
          name: "Prijemni za FTN i PMF",
          url: absoluteUrl("/ucenje/prijemni"),
        },
        provider: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Generalno učenje", item: absoluteUrl("/ucenje") },
          { "@type": "ListItem", position: 3, name: "Prijemni", item: absoluteUrl("/ucenje/prijemni") },
          {
            "@type": "ListItem",
            position: 4,
            name: simulation.title,
            item: absoluteUrl(prijemniSimulationHref(simulation.id)),
          },
        ],
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <main>
        {/* Hero */}
        <section className="bg-grid relative overflow-hidden border-b-2 border-ink">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-full opacity-70"
            style={{ background: "radial-gradient(60% 85% at 88% 0%, var(--color-cobalt-soft) 0%, transparent 70%)" }}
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
              <Link href="/ucenje" className="hover:text-ink">
                Generalno učenje
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/ucenje/prijemni" className="hover:text-ink">
                Prijemni
              </Link>
              <span aria-hidden="true">/</span>
              <span className="max-w-[16rem] truncate text-ink sm:max-w-none" aria-current="page">
                {simulation.title}
              </span>
            </nav>

            <div className="mt-8 max-w-3xl">
              <p className="eyebrow text-ink-soft">
                <span className="eyebrow-dot bg-cobalt" aria-hidden="true" />
                Prijemni · Simulacija pod vremenom · {simulation.trackLabel}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.3rem,6.5vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
                {simulation.title}
              </h1>
              <p className="mt-4 text-[1.06rem] leading-relaxed text-ink-soft">{simulation.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="chip border-ink bg-cream">{tasks.length} zadataka</span>
                <span className="chip border-ink bg-cream">{formatDurationLabel(durationSec)}</span>
                <span className="chip border-ink bg-cream">bez pomoći do kraja</span>
                <span className="chip border-ink bg-cream">automatsko predavanje</span>
                <a href="#zadaci" className="chip border-ink bg-sun text-ink transition-colors hover:bg-sun-soft">
                  Idi na simulaciju
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="border-b-2 border-ink bg-paper py-10 sm:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-start">
              <div className="min-w-0 space-y-8">
                <section id="zadaci" className="scroll-mt-24" aria-labelledby="zadaci-heading">
                  <SectionHeading
                    id="zadaci-heading"
                    icon={<Trophy size={20} strokeWidth={2.5} aria-hidden="true" />}
                    tone="bg-cobalt-soft"
                    label="Simulacija prijemnog"
                    title={`${simulation.title}: ${tasks.length} zadataka / ${formatDurationLabel(durationSec)}`}
                  />
                  <div className="mt-5">
                    <PrijemniPlayer
                      mode="simulation"
                      refId={simulation.id}
                      title={simulation.title}
                      subtitle={simulation.description}
                      tasks={tasks}
                      durationSec={durationSec}
                      areaTitles={areaTitles}
                    />
                  </div>
                </section>

                <section className="hard-sm rounded-[1.4rem] border-2 border-ink bg-cream p-5 sm:p-6">
                  <p className="eyebrow text-ink-soft">
                    <span className="eyebrow-dot bg-sun" aria-hidden="true" />
                    Posle simulacije
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <h2 className="font-display text-lg font-extrabold tracking-[-0.02em] text-ink">Šta dobijaš na kraju</h2>
                      <ul className="mt-2 space-y-2 text-sm leading-relaxed text-ink-soft">
                        {[
                          "Skor i procenat, vreme rada i najbolji lični rezultat.",
                          "Rezultat po oblastima — odmah vidiš gde gubiš poene.",
                          "Pregled svih zadataka sa tačnim odgovorima i postupcima.",
                          "Automatski upis grešaka i neodgovorenih zadataka u beležnik.",
                        ].map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-sun-soft" aria-hidden="true">
                              <Check size={9} strokeWidth={3.2} />
                            </span>
                            <span className="min-w-0">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-extrabold tracking-[-0.02em] text-ink">Preporuka posle pokušaja</h2>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        Otvori beležnik grešaka, prođi postupke za svaki netačan ili neodgovoren zadatak, pa ponovi
                        tematske zbirke iz najslabijih oblasti. Tek onda sedi na sledeću simulaciju.
                      </p>
                      <div className="mt-3 flex flex-col gap-2.5">
                        <Link href={PRIJEMNI_ERRORS_HREF} className="btn btn-secondary w-full">
                          <ListChecks size={16} strokeWidth={2.6} aria-hidden="true" />
                          Beležnik grešaka
                        </Link>
                        <Link href={prijemniSimulationHref(nextSimulation.id)} className="btn btn-primary w-full">
                          Sledeća simulacija: {nextSimulation.shortTitle}
                          <ArrowRight size={16} strokeWidth={2.6} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </section>

                <nav aria-label="Nazad na prijemni" className="flex flex-wrap items-center justify-between gap-3">
                  <Link href="/ucenje/prijemni" className="hard-sm inline-flex items-center gap-2 rounded-2xl border-2 border-ink bg-cream px-4 py-3 font-display text-sm font-bold text-ink transition-transform hover:-translate-y-0.5">
                    <ArrowLeft size={16} strokeWidth={2.6} aria-hidden="true" />
                    Svi prijemni sadržaji
                  </Link>
                  <span className="text-xs leading-relaxed text-ink-soft">
                    Saveti za tempo: prvo lakši zadaci, svaki zadatak jedan krug, na kraj provera.
                  </span>
                </nav>
              </div>

              <aside className="hidden lg:block" aria-label="Sastav simulacije">
                <div className="sticky top-24 space-y-4">
                  <div className="hard-sm rounded-[1.4rem] border-2 border-ink bg-cream p-4">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                      {simulation.trackLabel}
                    </p>
                    <p className="mt-1 font-display text-lg font-extrabold leading-tight tracking-[-0.02em] text-ink">
                      {simulation.shortTitle}
                    </p>
                    <dl className="mt-3 space-y-2">
                      <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-ink/10 bg-paper/70 px-3 py-2">
                        <dt className="text-xs font-semibold text-ink-soft">Zadataka</dt>
                        <dd className="font-display text-base font-extrabold text-ink">{tasks.length}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-ink/10 bg-paper/70 px-3 py-2">
                        <dt className="text-xs font-semibold text-ink-soft">Vreme</dt>
                        <dd className="font-display text-base font-extrabold text-ink">{simulation.durationMinutes} min</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-ink/10 bg-paper/70 px-3 py-2">
                        <dt className="text-xs font-semibold text-ink-soft">Bodovanje</dt>
                        <dd className="font-display text-sm font-extrabold text-ink">1 bod / zadatak</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="hard-sm rounded-[1.4rem] border-2 border-ink bg-cream p-4">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                      Sastav po oblastima
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {areaCounts.map((item) => (
                        <li key={item.id} className="flex items-start justify-between gap-2 text-[0.85rem] leading-snug text-ink/85">
                          <span className="min-w-0">{item.title}</span>
                          <span className="shrink-0 font-mono text-[10px] font-bold text-ink-soft">{item.count} zad.</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs leading-relaxed text-ink-soft">
                      U simulaciji nema pomoći ni postupka do kraja. Ako ostaviš zadatak bez odgovora, računa se kao
                      netačan i ide u beležnik grešaka.
                    </p>
                  </div>
                  <Link href="/ucenje/prijemni" className="btn btn-secondary w-full">
                    Nazad na prijemni
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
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
      <span className={`hard-sm grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink ${tone}`} aria-hidden="true">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">{label}</p>
        <h2 id={id} className="font-display text-[1.65rem] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[1.9rem]">
          {title}
        </h2>
      </div>
    </div>
  );
}
