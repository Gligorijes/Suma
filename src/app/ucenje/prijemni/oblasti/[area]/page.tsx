import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ListChecks, Sparkles } from "lucide-react";
import { PrijemniPlayer } from "@/components/prijemni-player";
import {
  PRIJEMNI_AREAS,
  PRIJEMNI_DIFFICULTY_LABELS,
  PRIJEMNI_ERRORS_HREF,
  getPrijemniArea,
  getPrijemniTasksByArea,
  prijemniAreaHref,
  prijemniSimulationHref,
} from "@/lib/prijemni";
import { OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRIJEMNI_AREAS.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ area: string }>;
}): Promise<Metadata> {
  const { area: areaParam } = await params;
  const area = getPrijemniArea(areaParam);
  if (!area) return {};
  const tasks = getPrijemniTasksByArea(area.id);
  const description = `${area.description} ${tasks.length} prijemnih zadataka sa postupkom korak po korak, pomoći pre odgovora i beležnikom grešaka.`.slice(0, 158);
  const title = `${area.title} — prijemni za FTN i PMF`;
  return {
    title,
    description,
    keywords: [
      area.title.toLowerCase(),
      "prijemni matematika",
      "prijemni FTN",
      "prijemni PMF",
      "prijemni zadaci sa rešenjima",
      "generalno učenje",
    ],
    alternates: { canonical: prijemniAreaHref(area.id) },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title: `${title} · Suma`,
      description,
      url: prijemniAreaHref(area.id),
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

export default async function PrijemniAreaPage({ params }: { params: Promise<{ area: string }> }) {
  const { area: areaParam } = await params;
  const area = getPrijemniArea(areaParam);
  if (!area) notFound();
  const tasks = getPrijemniTasksByArea(area.id);
  const areaIndex = PRIJEMNI_AREAS.findIndex((item) => item.id === area.id);
  const nextArea = PRIJEMNI_AREAS[(areaIndex + 1) % PRIJEMNI_AREAS.length];
  const areaTitles = { [area.id]: area.title };

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        name: `${area.title} — prijemni zadaci`,
        description: area.description,
        url: absoluteUrl(prijemniAreaHref(area.id)),
        inLanguage: "sr",
        isAccessibleForFree: true,
        educationalLevel: "Priprema za prijemni (FTN i PMF)",
        learningResourceType: "Tematska zbirka zadataka",
        teaches: area.topics,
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
          { "@type": "ListItem", position: 4, name: area.title, item: absoluteUrl(prijemniAreaHref(area.id)) },
        ],
      },
    ],
  };

  const totalMinutesHint = Math.max(8, tasks.length * 2);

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
            style={{ background: "radial-gradient(60% 85% at 88% 0%, var(--color-coral-soft) 0%, transparent 70%)" }}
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
                {area.title}
              </span>
            </nav>

            <div className="mt-8 max-w-3xl">
              <p className="eyebrow text-ink-soft">
                <span className="eyebrow-dot bg-coral" aria-hidden="true" />
                Prijemni · Tematska zbirka {String(areaIndex + 1).padStart(2, "0")} / {String(PRIJEMNI_AREAS.length).padStart(2, "0")}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.3rem,6.5vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
                {area.title}
              </h1>
              <p className="mt-4 text-[1.06rem] leading-relaxed text-ink-soft">{area.intro}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="chip border-ink bg-cream">{tasks.length} prijemnih zadataka</span>
                <span className="chip border-ink bg-cream">bez vremenskog ograničenja</span>
                <span className="chip border-ink bg-cream">pomoć + ceo postupak</span>
                <span className="chip border-ink bg-cream">beležnik grešaka</span>
                <a
                  href="#zadaci"
                  className="chip border-ink bg-sun text-ink transition-colors hover:bg-sun-soft"
                >
                  Idi na zadatke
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
                    icon={<Sparkles size={20} strokeWidth={2.5} aria-hidden="true" />}
                    tone="bg-sun"
                    label="Tematska zbirka"
                    title={`Zadaci: ${area.title}`}
                  />
                  <div className="mt-5">
                    <PrijemniPlayer
                      mode="topic"
                      refId={area.id}
                      title={area.title}
                      subtitle={area.description}
                      tasks={tasks}
                      areaTitles={areaTitles}
                    />
                  </div>
                </section>

                <section className="hard-sm rounded-[1.4rem] border-2 border-ink bg-cream p-5 sm:p-6">
                  <p className="eyebrow text-ink-soft">
                    <span className="eyebrow-dot bg-sun" aria-hidden="true" />
                    Kako da izvučeš najviše iz ove zbirke
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <h2 className="font-display text-lg font-extrabold tracking-[-0.02em] text-ink">Predlog reda rada</h2>
                      <ol className="mt-2 space-y-2 text-sm leading-relaxed text-ink-soft">
                        <li>1. Prvo prođi bez pomoći; ako zapneš, otvori samo „Pomoć: prvi korak“.</li>
                        <li>2. Ceo postupak otvori tek kada zaista ne vidiš put — i označi ga kao pomoć.</li>
                        <li>3. Posle zbirke otvori beležnik grešaka i pročitaj postupke netačnih zadataka.</li>
                        <li>4. Ponovi zbirku dok skor ne bude najmanje 7/8, pa idi na simulaciju.</li>
                      </ol>
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-extrabold tracking-[-0.02em] text-ink">Gde dalje</h2>
                      <div className="mt-3 flex flex-col gap-2.5">
                        <Link href={prijemniSimulationHref("sim-ftn")} className="btn btn-primary w-full">
                          Simulacija: FTN
                          <ArrowRight size={16} strokeWidth={2.6} aria-hidden="true" />
                        </Link>
                        <Link href={prijemniAreaHref(nextArea.id)} className="btn btn-secondary w-full">
                          Sledeća oblast: {nextArea.shortTitle}
                          <ArrowRight size={16} strokeWidth={2.6} aria-hidden="true" />
                        </Link>
                        <Link href={PRIJEMNI_ERRORS_HREF} className="btn btn-secondary w-full">
                          <ListChecks size={16} strokeWidth={2.6} aria-hidden="true" />
                          Beležnik grešaka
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
                    Ova zbirka obično traje oko {totalMinutesHint}–{totalMinutesHint + 8} minuta bez žurbe.
                  </span>
                </nav>
              </div>

              <aside className="hidden lg:block" aria-label="O oblasti">
                <div className="sticky top-24 space-y-4">
                  <div className="hard-sm rounded-[1.4rem] border-2 border-ink bg-cream p-4">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                      Prijemni · oblast
                    </p>
                    <p className="mt-1 font-display text-lg font-extrabold leading-tight tracking-[-0.02em] text-ink">
                      {area.shortTitle}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {area.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2 text-[0.86rem] font-semibold leading-snug text-ink/85">
                          <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-sun-soft" aria-hidden="true">
                            <Check size={9} strokeWidth={3.2} />
                          </span>
                          <span className="min-w-0">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="hard-sm rounded-[1.4rem] border-2 border-ink bg-cream p-4">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                      {tasks.length} zadataka u zbirci
                    </p>
                    <ol className="mt-3 space-y-1.5">
                      {tasks.map((task, index) => (
                        <li key={task.id} className="flex items-start gap-2 text-[0.83rem] leading-snug text-ink/80">
                          <span className="mt-0.5 font-mono text-[10px] font-bold text-ink/40">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="min-w-0 flex-1">{task.title}</span>
                          <span className="shrink-0 font-mono text-[9px] font-bold uppercase tracking-[0.06em] text-ink-soft">
                            {PRIJEMNI_DIFFICULTY_LABELS[task.difficulty]}
                          </span>
                        </li>
                      ))}
                    </ol>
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
