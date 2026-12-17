"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Check, ListChecks, RotateCcw, Sparkles, Trophy } from "lucide-react";
import {
  PRIJEMNI_ERRORS_HREF,
  prijemniAreaHref,
  prijemniSimulationHref,
} from "@/lib/prijemni/paths";
import {
  buildRevisionPlan,
  computePrijemniStats,
  formatDurationLabel,
  type PrijemniSimulationRef,
  type PrijemniTopicRef,
} from "@/lib/prijemni/progress";
import {
  createEmptyPrijemniStore,
  loadPrijemniStore,
  type PrijemniStore,
} from "@/lib/prijemni/storage";

export interface PrijemniOverviewArea extends PrijemniTopicRef {
  description: string;
  topics: string[];
}

export interface PrijemniOverviewSimulation extends PrijemniSimulationRef {
  trackLabel: string;
  description: string;
}

/**
 * Live progress + navigation for the Prijemni module. Reads `suma.prijemni.v1`
 * after hydration and never touches `suma.gradivo.v1` or `suma.progress.v1`.
 */
export function PrijemniOverview({
  areas,
  simulations,
}: {
  areas: PrijemniOverviewArea[];
  simulations: PrijemniOverviewSimulation[];
}) {
  const [store, setStore] = useState<PrijemniStore>(() => createEmptyPrijemniStore());

  useEffect(() => {
    let cancelled = false;
    const hydrate = async () => {
      await Promise.resolve();
      if (cancelled) return;
      setStore(loadPrijemniStore());
    };
    void hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = computePrijemniStats(store, areas, simulations);
  const plan = buildRevisionPlan(store, areas, simulations);
  const completedUnits = stats.topicsCompleted + stats.simulationsCompleted;
  const totalUnits = stats.topicsTotal + stats.simulationsTotal;
  const completionPct = totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0;
  const areaTitles = new Map(areas.map((area) => [area.id, area.title]));
  const simulationTitles = new Map(simulations.map((simulation) => [simulation.id, simulation.title]));

  return (
    <div className="space-y-8">
      {/* Progress + dynamic revision plan */}
      <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <section aria-labelledby="prijemni-progress-heading" className="hard rounded-[1.6rem] border-2 border-ink bg-cream p-5 sm:p-6">
          <p className="eyebrow text-ink-soft">
            <span className="eyebrow-dot bg-sun" aria-hidden="true" />
            Tvoj prijemni napredak · čuva se u ovom pregledaču
          </p>
          <h2 id="prijemni-progress-heading" className="mt-2 font-display text-[1.5rem] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[1.8rem]">
            Priprema za FTN i PMF
          </h2>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-display text-[clamp(2.4rem,8vw,3.2rem)] font-extrabold leading-none tracking-[-0.05em] text-ink">
              {completedUnits}
              <span className="text-ink/30"> / {totalUnits}</span>
            </span>
            <span className="text-sm font-semibold text-ink-soft">završenih celina pripreme</span>
          </p>
          <div
            className="mt-4 h-3 overflow-hidden rounded-full border-2 border-ink bg-paper"
            role="progressbar"
            aria-label="Napredak kroz tematske zbirke i simulacije"
            aria-valuemin={0}
            aria-valuemax={totalUnits}
            aria-valuenow={completedUnits}
          >
            <span className="block h-full bg-cobalt transition-[width] duration-500" style={{ width: `${completionPct}%` }} />
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-xl border-2 border-ink/12 bg-paper/70 px-3 py-2.5">
              <dt className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink-soft">Zbirke</dt>
              <dd className="mt-1 font-display text-xl font-extrabold leading-none text-ink">
                {stats.topicsCompleted}/{stats.topicsTotal}
              </dd>
            </div>
            <div className="rounded-xl border-2 border-ink/12 bg-paper/70 px-3 py-2.5">
              <dt className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink-soft">Simulacije</dt>
              <dd className="mt-1 font-display text-xl font-extrabold leading-none text-ink">
                {stats.simulationsCompleted}/{stats.simulationsTotal}
              </dd>
            </div>
            <div className="rounded-xl border-2 border-ink/12 bg-paper/70 px-3 py-2.5">
              <dt className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink-soft">Prosečan skor</dt>
              <dd className="mt-1 font-display text-xl font-extrabold leading-none text-ink">
                {stats.averagePercent === null ? "—" : `${stats.averagePercent}%`}
              </dd>
            </div>
            <div className="rounded-xl border-2 border-ink/12 bg-paper/70 px-3 py-2.5">
              <dt className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink-soft">Greške</dt>
              <dd className="mt-1 font-display text-xl font-extrabold leading-none text-ink">
                {stats.unresolvedErrors > 0 ? (
                  <span className="text-coral-deep">{stats.unresolvedErrors}</span>
                ) : (
                  <span className="text-mint-deep">0</span>
                )}
              </dd>
            </div>
          </dl>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-ink/10 bg-paper/60 px-3.5 py-3">
            <p className="min-w-0 text-xs leading-relaxed text-ink-soft">
              <span className="font-bold text-ink">Beležnik grešaka:</span>{" "}
              {stats.unresolvedErrors === 0
                ? stats.trackedErrors === 0
                  ? "još nema zabeleženih grešaka — pojaviće se kada uradiš prvu zbirku ili simulaciju."
                  : "nema nerešenih grešaka. Sve zabeležene greške su označene kao savladane."
                : `${stats.unresolvedErrors} ${stats.unresolvedErrors === 1 ? "nerešena greška čeka" : "nerešenih grešaka čeka"} na ponavljanje.`}
            </p>
            <Link href={PRIJEMNI_ERRORS_HREF} className="btn btn-secondary shrink-0">
              Otvori beležnik
            </Link>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-soft">
            Napredak prijemnog se čuva posebno (ključ <code className="rounded bg-paper-deep px-1.5 py-0.5 font-mono text-[10px] text-ink">suma.prijemni.v1</code>) i ne
            utiče na XP u kursu, kvizove Gradiva ni napredak osnovne i srednje škole.
          </p>
        </section>

        <section aria-labelledby="prijemni-plan-heading" className="hard relative overflow-hidden rounded-[1.6rem] border-2 border-ink bg-ink p-5 text-cream sm:p-6">
          <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="relative flex h-full flex-col">
            <p className="eyebrow text-sun">
              <Sparkles size={13} strokeWidth={2.6} aria-hidden="true" />
              Individualni plan ponavljanja
            </p>
            <h2 id="prijemni-plan-heading" className="mt-3 font-display text-[1.55rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-cream sm:text-[1.8rem]">
              Šta dalje — na osnovu tvojih rezultata
            </h2>
            <ol className="mt-4 space-y-3">
              {plan.map((item, index) => (
                <li key={item.id} className="rounded-xl border-2 border-paper/20 bg-paper/[0.06] p-3.5">
                  <div className="flex items-start gap-3">
                    <span
                      className={clsx(
                        "hard-sm mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink font-mono text-[10px] font-bold text-ink",
                        item.priority === 1 ? "bg-coral text-ink" : item.priority === 2 ? "bg-sun" : "bg-cobalt-soft",
                      )}
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-[0.98rem] font-bold leading-snug text-cream">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-paper/75">{item.body}</p>
                      {item.href && item.actionLabel ? (
                        <Link
                          href={item.href}
                          className="mt-2 inline-flex items-center gap-1 font-display text-xs font-bold text-sun hover:underline"
                        >
                          {item.actionLabel}
                          <ArrowRight size={13} strokeWidth={2.6} aria-hidden="true" />
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-auto pt-4 text-xs leading-relaxed text-paper/60">
              Plan se automatski menja posle svake zbirke i simulacije: prioritet dobijaju nerešene greške i najslabije oblasti.
            </p>
          </div>
        </section>
      </div>

      {/* Thematic problem sets */}
      <section id="oblasti" aria-labelledby="prijemni-oblasti-heading" className="scroll-mt-24">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-3xl">
            <p className="eyebrow text-ink-soft">
              <span className="eyebrow-dot bg-coral" aria-hidden="true" />
              Tematske zbirke · 5 oblasti · 40 zadataka
            </p>
            <h2 id="prijemni-oblasti-heading" className="mt-2 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[2.2rem]">
              Prvo razumevanje, pa brzina.
            </h2>
            <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-soft">
              Svaka oblast ima 8 tipičnih prijemnih zadataka sa postupkom korak po korak, pomoći pre odgovora i beležnikom grešaka.
            </p>
          </div>
        </div>
        <div className="grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
          {areas.map((area, index) => {
            const progress = stats.areas.find((item) => item.id === area.id);
            const href = prijemniAreaHref(area.id);
            return (
              <article key={area.id} className="hard-sm flex min-w-0 flex-col rounded-[1.35rem] border-2 border-ink bg-cream p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="hard-sm grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-sun font-mono text-xs font-bold text-ink" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                    {area.total} zadataka · {progress?.completed ? `${progress.best}/${area.total}` : "nije urađeno"}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-[1.25rem] font-extrabold leading-tight tracking-[-0.025em] text-ink">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{area.description}</p>
                <ul className="mt-3 space-y-1.5">
                  {area.topics.slice(0, 3).map((topic) => (
                    <li key={topic} className="flex items-start gap-2 text-xs leading-snug text-ink/75">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" aria-hidden="true" />
                      <span className="min-w-0">{topic}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
                  {progress?.unresolvedErrors ? (
                    <Link
                      href={PRIJEMNI_ERRORS_HREF}
                      className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-coral-soft px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-ink"
                    >
                      Greške: {progress.unresolvedErrors}
                    </Link>
                  ) : progress?.completed ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-mint-deep">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                      {progress.percent}%
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-ink-soft">Preporučeno za start</span>
                  )}
                  <Link href={href} className="inline-flex items-center gap-1 font-display text-sm font-bold text-cobalt-deep hover:underline">
                    {progress?.completed ? "Ponovi zbirku" : "Otvori zbirku"}
                    <ArrowRight size={14} strokeWidth={2.6} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
          <article className="hard-sm flex min-w-0 flex-col justify-between rounded-[1.35rem] border-2 border-ink bg-coral-soft p-5">
            <div>
              <span className="hard-sm grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-cream" aria-hidden="true">
                <ListChecks size={16} strokeWidth={2.6} />
              </span>
              <h3 className="mt-3 font-display text-[1.25rem] font-extrabold leading-tight tracking-[-0.025em] text-ink">Beležnik grešaka</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                Svaki netačan odgovor iz zbirki i simulacija automatski stiže ovde sa tačnim postupkom. Označi grešku kao rešenu kada je savladaš.
              </p>
            </div>
            <Link href={PRIJEMNI_ERRORS_HREF} className="btn btn-secondary mt-5 w-full sm:w-auto">
              Otvori beležnik grešaka
              <ArrowRight size={16} strokeWidth={2.6} aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>

      {/* Simulations */}
      <section id="simulacije" aria-labelledby="prijemni-simulacije-heading" className="scroll-mt-24">
        <div className="mb-4 max-w-3xl">
          <p className="eyebrow text-ink-soft">
            <span className="eyebrow-dot bg-coral" aria-hidden="true" />
            Simulacije pod vremenom · 3 roka
          </p>
          <h2 id="prijemni-simulacije-heading" className="mt-2 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[2.2rem]">
            Kao na prijemnom — sat, papir i bez pomoći.
          </h2>
          <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-soft">
            U simulaciji nema postupka ni povratne informacije do kraja. Kada vreme istekne, odgovori se automatski predaju, a posle dobijaš rezultat po oblastima i pregled svih postupaka.
          </p>
        </div>
        <div className="grid items-stretch gap-4 lg:grid-cols-3">
          {simulations.map((simulation) => {
            const progress = stats.simulations.find((item) => item.id === simulation.id);
            const href = prijemniSimulationHref(simulation.id);
            return (
              <article key={simulation.id} className="hard-sm flex min-w-0 flex-col rounded-[1.35rem] border-2 border-ink bg-cream p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border-[1.5px] border-ink bg-sun-soft px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-ink">
                    {simulation.trackLabel}
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                    {simulation.total} zadataka · {simulation.durationMinutes} min
                  </span>
                </div>
                <h3 className="mt-3 font-display text-[1.25rem] font-extrabold leading-tight tracking-[-0.025em] text-ink">{simulation.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{simulation.description}</p>
                <div className="mt-4 rounded-xl border-2 border-ink/10 bg-paper/70 px-3.5 py-2.5 text-xs leading-relaxed text-ink-soft">
                  {progress?.completed ? (
                    <>
                      <span className="font-bold text-ink">Najbolji skor: {progress.best}/{simulation.total} ({progress.percent}%)</span>
                      {" · "}
                      {progress.attempts === 1 ? "1 pokušaj" : `${progress.attempts} pokušaja`}
                      {progress.lastDurationSec !== null ? ` · poslednji put ${formatDurationLabel(progress.lastDurationSec)}` : ""}
                    </>
                  ) : (
                    "Još nije urađena. Preporuka: prvo tematske zbirke, pa simulacija."
                  )}
                </div>
                <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                  <Link href={href} className="inline-flex items-center gap-1 font-display text-sm font-bold text-cobalt-deep hover:underline">
                    {progress?.completed ? "Nova simulacija" : "Otvori simulaciju"}
                    <ArrowRight size={14} strokeWidth={2.6} aria-hidden="true" />
                  </Link>
                  {progress?.completed ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-ink-soft">
                      <Trophy size={12} strokeWidth={2.6} aria-hidden="true" />
                      {progress.percent}%
                    </span>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Recent attempts */}
      <section aria-labelledby="prijemni-history-heading" className="hard-sm rounded-[1.4rem] border-2 border-ink bg-cream p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow text-ink-soft">
              <span className="eyebrow-dot bg-sun" aria-hidden="true" />
              Poslednji rezultati
            </p>
            <h2 id="prijemni-history-heading" className="mt-1.5 font-display text-xl font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-2xl">
              Istorija pokušaja
            </h2>
          </div>
          <Link href={`${PRIJEMNI_ERRORS_HREF}`} className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-cobalt-deep hover:underline">
            <RotateCcw size={14} strokeWidth={2.6} aria-hidden="true" />
            Ponovi greške
          </Link>
        </div>
        {store.history.length === 0 ? (
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Još nema završenih zbirki ni simulacija. Kada završiš prvu, ovde će se pojaviti skor, vreme i najbolji rezultat.
          </p>
        ) : (
          <ul className="mt-4 divide-y-2 divide-ink/10">
            {store.history.slice(0, 6).map((entry, index) => {
              const title =
                entry.kind === "topic"
                  ? (areaTitles.get(entry.refId) ?? entry.refId)
                  : (simulationTitles.get(entry.refId) ?? entry.refId);
              const label = entry.kind === "topic" ? "Zbirka" : "Simulacija";
              const percent = entry.total > 0 ? Math.round((entry.score / entry.total) * 100) : 0;
              return (
                <li key={`${entry.finishedAt}-${index}`} className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">{label}</p>
                    <p className="font-display text-sm font-bold leading-snug text-ink">{title}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-ink-soft">{formatDurationLabel(entry.durationSec)}</span>
                    <span className="rounded-full border-[1.5px] border-ink bg-paper px-2.5 py-1 font-display text-xs font-extrabold text-ink">
                      {entry.score}/{entry.total} · {percent}%
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
