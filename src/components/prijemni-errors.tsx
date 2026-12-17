"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Check, ListChecks, RotateCcw, X } from "lucide-react";
import { GradivoText } from "@/components/gradivo-text";
import { getPrijemniArea, getPrijemniTask } from "@/lib/prijemni";
import { PRIJEMNI_BASE, prijemniAreaHref } from "@/lib/prijemni/paths";
import {
  clearPrijemniErrors,
  createEmptyPrijemniStore,
  loadPrijemniStore,
  removePrijemniError,
  resolvePrijemniError,
  savePrijemniStore,
  type PrijemniStore,
} from "@/lib/prijemni/storage";

/**
 * Error notebook: every wrong or unanswered task from topic sets and
 * simulations is collected here with its correct answer and worked procedure.
 * All actions persist locally under `suma.prijemni.v1`.
 */
export function PrijemniErrors() {
  const [store, setStore] = useState<PrijemniStore>(() => createEmptyPrijemniStore());
  const [showAll, setShowAll] = useState(false);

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

  function apply(next: PrijemniStore) {
    setStore(next);
    savePrijemniStore(next);
  }

  const allErrors = Object.values(store.errors).sort((a, b) => {
    if (a.resolved !== b.resolved) return a.resolved ? 1 : -1;
    if (a.wrongCount !== b.wrongCount) return b.wrongCount - a.wrongCount;
    return b.lastWrongAt.localeCompare(a.lastWrongAt);
  });
  const unresolvedCount = allErrors.filter((error) => !error.resolved).length;
  const resolvedCount = allErrors.length - unresolvedCount;
  const visibleErrors = showAll ? allErrors : allErrors.filter((error) => !error.resolved);

  if (allErrors.length === 0) {
    return (
      <div className="hard rounded-[1.6rem] border-2 border-ink bg-cream p-6 text-center sm:p-8">
        <span className="hard-sm mx-auto grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink bg-mint-soft" aria-hidden="true">
          <Check size={26} strokeWidth={2.8} />
        </span>
        <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-[-0.03em] text-ink">
          Beležnik grešaka je prazan.
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
          Kada u tematskoj zbirci ili simulaciji pogrešiš neki zadatak (ili ga ostaviš bez odgovora), on se automatski
          pojavljuje ovde zajedno sa tačnim odgovorom i postupkom korak po korak.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row">
          <Link href={`${PRIJEMNI_BASE}#oblasti`} className="btn btn-primary">
            Otvori tematske zbirke
            <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
          </Link>
          <Link href={`${PRIJEMNI_BASE}#simulacije`} className="btn btn-secondary">
            Simulacije pod vremenom
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="hard-sm flex flex-col gap-4 rounded-[1.4rem] border-2 border-ink bg-cream p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow text-ink-soft">
            <span className="eyebrow-dot bg-coral" aria-hidden="true" />
            Stanje beležnika
          </p>
          <p className="mt-2 font-display text-xl font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-2xl">
            {unresolvedCount === 0 ? "Sve zabeležene greške su rešene." : `${unresolvedCount} ${unresolvedCount === 1 ? "greška čeka" : "grešaka čeka"} ponavljanje.`}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
            Ukupno zabeleženo: {allErrors.length} · nerešeno: {unresolvedCount} · rešeno: {resolvedCount}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAll(false)}
            aria-pressed={!showAll}
            className={clsx(
              "rounded-full border-2 border-ink px-3.5 py-1.5 font-display text-xs font-bold transition-colors",
              !showAll ? "bg-sun text-ink" : "bg-paper text-ink hover:bg-sun-soft",
            )}
          >
            Nerešene ({unresolvedCount})
          </button>
          <button
            type="button"
            onClick={() => setShowAll(true)}
            aria-pressed={showAll}
            className={clsx(
              "rounded-full border-2 border-ink px-3.5 py-1.5 font-display text-xs font-bold transition-colors",
              showAll ? "bg-sun text-ink" : "bg-paper text-ink hover:bg-sun-soft",
            )}
          >
            Sve ({allErrors.length})
          </button>
          <button
            type="button"
            onClick={() => apply(clearPrijemniErrors(store))}
            className="rounded-full border-2 border-ink bg-coral-soft px-3.5 py-1.5 font-display text-xs font-bold text-ink transition-colors hover:bg-coral"
          >
            Obriši sve greške
          </button>
        </div>
      </div>

      {visibleErrors.length === 0 ? (
        <div className="hard-sm rounded-[1.4rem] border-2 border-ink bg-mint-soft p-5 text-center sm:p-6">
          <p className="font-display text-lg font-extrabold tracking-[-0.02em] text-ink">Nema nerešenih grešaka!</p>
          <p className="mx-auto mt-1.5 max-w-xl text-sm leading-relaxed text-ink/80">
            Sve zabeležene greške su označene kao savladane. Možeš da prikažeš sve greške i obnoviš postupke ili da
            nastaviš sa novim tematskim zbirkama i simulacijama.
          </p>
          <div className="mt-4 flex flex-col justify-center gap-2.5 sm:flex-row">
            <button type="button" onClick={() => setShowAll(true)} className="btn btn-secondary">
              Prikaži sve greške
            </button>
            <Link href={`${PRIJEMNI_BASE}#simulacije`} className="btn btn-primary">
              Nova simulacija
              <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleErrors.map((error) => {
            const task = getPrijemniTask(error.taskId);
            const area = getPrijemniArea(error.areaId);
            if (!task) return null;
            return (
              <details
                key={error.taskId}
                className={clsx(
                  "group hard-sm rounded-[1.35rem] border-2 border-ink bg-cream p-0 open:bg-cream",
                  error.resolved && "opacity-80",
                )}
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-4 sm:px-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 items-start gap-3">
                    <span
                      className={clsx(
                        "hard-sm mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border-2 border-ink",
                        error.resolved ? "bg-mint-soft" : "bg-coral-soft",
                      )}
                      aria-hidden="true"
                    >
                      {error.resolved ? <Check size={17} strokeWidth={3} /> : <X size={17} strokeWidth={3} />}
                    </span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                        <span>{area?.title ?? error.areaId}</span>
                        <span aria-hidden="true">·</span>
                        <span className={error.resolved ? "text-mint-deep" : "text-coral-deep"}>
                          {error.resolved ? "Rešeno" : "Za ponavljanje"}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{error.wrongCount === 1 ? "1 greška" : `${error.wrongCount} grešaka`}</span>
                      </span>
                      <span className="mt-1 block font-display text-[1.1rem] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                        {task.title}
                      </span>
                      <span className="mt-1 block text-sm leading-snug text-ink-soft">
                        <GradivoText text={task.prompt} />
                      </span>
                    </span>
                  </span>
                  <span
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-sun font-mono text-xs font-bold text-ink transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <div className="border-t-2 border-ink/10 px-4 pb-5 pt-4 sm:px-5">
                  <p className="text-[0.96rem] leading-relaxed text-ink/85">
                    Tačan odgovor:{" "}
                    <strong className="font-display text-ink">
                      <GradivoText text={task.answer} />
                    </strong>
                  </p>
                  <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-soft">
                    <GradivoText text={task.explanation} />
                  </p>
                  <div className="mt-3 rounded-xl border-2 border-ink/10 bg-paper/70 p-3.5 sm:p-4">
                    <div className="flex items-center gap-2">
                      <span className="hard-sm grid h-7 w-7 shrink-0 place-items-center rounded-lg border-2 border-ink bg-sun" aria-hidden="true">
                        <ListChecks size={14} strokeWidth={2.6} />
                      </span>
                      <p className="font-display text-sm font-extrabold tracking-[-0.01em] text-ink">Postupak · korak po korak</p>
                    </div>
                    <ol className="mt-3 space-y-2">
                      {task.steps.map((step, stepIndex) => (
                        <li key={stepIndex} className="flex gap-2.5">
                          <span className="hard-sm mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun font-mono text-[10px] font-bold text-ink" aria-hidden="true">
                            {stepIndex + 1}
                          </span>
                          <p className="min-w-0 pt-0.5 text-[0.92rem] leading-relaxed text-ink/85">
                            <GradivoText text={step} />
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {error.resolved ? (
                      <button
                        type="button"
                        onClick={() => apply(resolvePrijemniError(store, error.taskId, false))}
                        className="btn btn-secondary"
                      >
                        <RotateCcw size={15} strokeWidth={2.6} aria-hidden="true" />
                        Vrati u greške
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => apply(resolvePrijemniError(store, error.taskId, true))}
                        className="btn btn-primary"
                      >
                        <Check size={16} strokeWidth={2.8} aria-hidden="true" />
                        Označi kao rešeno
                      </button>
                    )}
                    <Link href={prijemniAreaHref(error.areaId)} className="btn btn-secondary">
                      Ponovi oblast
                      <ArrowRight size={15} strokeWidth={2.6} aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => apply(removePrijemniError(store, error.taskId))}
                      className="rounded-full border-2 border-ink bg-paper px-3.5 py-1.5 font-display text-xs font-bold text-ink transition-colors hover:bg-coral-soft"
                    >
                      Ukloni iz beležnika
                    </button>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      )}
    </div>
  );
}
