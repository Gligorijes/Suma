"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, ArrowUpRight, Check, RotateCcw, Sparkles } from "lucide-react";
import {
  createEmptyGradivoStore,
  loadGradivoStore,
  type GradivoStore,
} from "@/lib/gradivo/quiz/storage";
import {
  computeUcenjeStats,
  QUIZ_MAX_SCORE,
  type UcenjeLevelMeta,
  type UcenjeLevelProgress,
} from "@/lib/ucenje/progress";

/**
 * Live progress dashboard for „Generalno učenje“. Reads the local quiz store
 * (`suma.gradivo.v1`) after hydration, derives overall progress across the
 * eight elementary grades and four high-school years, and always points to the
 * next unfinished lesson.
 */
export function UcenjeDashboard({ levelMeta }: { levelMeta: UcenjeLevelMeta[] }) {
  const [store, setStore] = useState<GradivoStore>(() => createEmptyGradivoStore());

  useEffect(() => {
    let cancelled = false;
    const hydrate = async () => {
      // Yield one microtask so the first client render matches the server markup.
      await Promise.resolve();
      if (cancelled) return;
      setStore(loadGradivoStore());
    };
    void hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = computeUcenjeStats(levelMeta, store);
  const overallPct = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);
  const averagePct =
    stats.averageBest === null ? null : Math.round((stats.averageBest / QUIZ_MAX_SCORE) * 100);
  const next = stats.nextLesson;
  const nextLevel = next
    ? levelMeta.find((level) => level.stage === next.stage && level.year === next.year)
    : null;
  const weakest = stats.weakestLesson;
  const osnovnaLevels = stats.levels.filter((level) => level.stage === "osnovna");
  const srednjaLevels = stats.levels.filter((level) => level.stage === "srednja");
  const osnovnaStats = summariseStage(osnovnaLevels);
  const srednjaStats = summariseStage(srednjaLevels);

  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Overall progress */}
        <section
          aria-labelledby="ucenje-progress-heading"
          className="hard rounded-[1.6rem] border-2 border-ink bg-cream p-5 sm:p-6"
        >
          <p className="eyebrow text-ink-soft">
            <span className="eyebrow-dot bg-sun" aria-hidden="true" />
            Tvoj napredak · čuva se u ovom pregledaču
          </p>
          <h2
            id="ucenje-progress-heading"
            className="mt-2 font-display text-[1.5rem] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[1.8rem]"
          >
            Moj put kroz gradivo
          </h2>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-display text-[clamp(2.4rem,8vw,3.2rem)] font-extrabold leading-none tracking-[-0.05em] text-ink">
              {stats.completed}
              <span className="text-ink/30"> / {stats.total}</span>
            </span>
            <span className="text-sm font-semibold text-ink-soft">završenih kvizova</span>
          </p>
          <div
            className="mt-4 h-3 overflow-hidden rounded-full border-2 border-ink bg-paper"
            role="progressbar"
            aria-label="Ukupan napredak kroz sve kvizove"
            aria-valuemin={0}
            aria-valuemax={stats.total}
            aria-valuenow={stats.completed}
          >
            <span
              className="block h-full bg-cobalt transition-[width] duration-500"
              style={{ width: `${overallPct}%` }}
            />
          </div>
          <dl className="mt-5 grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border-2 border-ink/12 bg-paper/70 px-3 py-2.5">
              <dt className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                Prosečan najbolji
              </dt>
              <dd className="mt-1 font-display text-xl font-extrabold leading-none text-ink">
                {averagePct === null ? "—" : `${averagePct}%`}
              </dd>
            </div>
            <div className="rounded-xl border-2 border-ink/12 bg-paper/70 px-3 py-2.5">
              <dt className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                Pokušaji
              </dt>
              <dd className="mt-1 font-display text-xl font-extrabold leading-none text-ink">
                {stats.attempts}
              </dd>
            </div>
            <div className="rounded-xl border-2 border-ink/12 bg-paper/70 px-3 py-2.5">
              <dt className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                Još do kraja
              </dt>
              <dd className="mt-1 font-display text-xl font-extrabold leading-none text-ink">
                {stats.total - stats.completed}
              </dd>
            </div>
          </dl>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <p className="rounded-xl border-2 border-ink/10 bg-paper/60 px-3 py-2 text-xs leading-relaxed text-ink-soft">
              <span className="font-bold text-ink">Osnovna škola:</span>{" "}
              {osnovnaStats.completed}/{osnovnaStats.total} kvizova
              {osnovnaStats.averageBest === null ? "" : ` · prosek ${Math.round((osnovnaStats.averageBest / QUIZ_MAX_SCORE) * 100)}%`}
            </p>
            <p className="rounded-xl border-2 border-ink/10 bg-paper/60 px-3 py-2 text-xs leading-relaxed text-ink-soft">
              <span className="font-bold text-ink">Srednja škola:</span>{" "}
              {srednjaStats.completed}/{srednjaStats.total} kvizova
              {srednjaStats.averageBest === null ? "" : ` · prosek ${Math.round((srednjaStats.averageBest / QUIZ_MAX_SCORE) * 100)}%`}
            </p>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-soft">
            Kviz na dnu svake lekcije ima 5 pitanja i možeš ga ponavljati koliko god puta želiš — računa
            se najbolji skor. Pored kviza svaka lekcija ima i vežbu od 10 pitanja sa postupkom koja ne
            menja ovaj napredak. Sve ostaje samo u ovom pregledaču i ne utiče na XP u kursu.
          </p>
        </section>

        {/* Next step */}
        <section
          aria-labelledby="ucenje-next-heading"
          className="hard relative overflow-hidden rounded-[1.6rem] border-2 border-ink bg-ink p-5 text-cream sm:p-6"
        >
          <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="relative flex h-full flex-col">
            <p className="eyebrow text-sun">
              <Sparkles size={13} strokeWidth={2.6} aria-hidden="true" />
              Sledeći korak
            </p>
            {next ? (
              <>
                <h2
                  id="ucenje-next-heading"
                  className="mt-3 font-display text-[1.6rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-cream sm:text-[1.9rem]"
                >
                  Nastavi: {next.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-paper/75">
                  {nextLevel?.title ?? `${next.year}. razred`} · kviz „Proveri znanje“ te čeka na dnu
                  lekcije. Ako ti nešto nije jasno, prvo prođi pravila i rešene primere, pa onda kviz.
                </p>
                <div className="mt-auto pt-5">
                  <Link href={next.href} className="btn btn-sun w-full sm:w-auto">
                    Nastavi učenje
                    <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
                  </Link>
                </div>
              </>
            ) : weakest ? (
              <>
                <h2
                  id="ucenje-next-heading"
                  className="mt-3 font-display text-[1.6rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-cream sm:text-[1.9rem]"
                >
                  Obnovi najslabiju lekciju
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-paper/75">
                  Sve lekcije su prošle kroz kviz. Najniži najbolji skor je u lekciji „{weakest.title}“
                  ({weakest.best}/{QUIZ_MAX_SCORE}). Jedan kratak osvežavajući krug i taj skor ide gore.
                </p>
                <div className="mt-auto pt-5">
                  <Link href={weakest.href} className="btn btn-sun w-full sm:w-auto">
                    <RotateCcw size={17} strokeWidth={2.6} aria-hidden="true" />
                    Ponovi lekciju
                  </Link>
                </div>
              </>
            ) : (
              <>
                <h2
                  id="ucenje-next-heading"
                  className="mt-3 font-display text-[1.6rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-cream sm:text-[1.9rem]"
                >
                  Sve lekcije su savladane sa 5/5!
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-paper/75">
                  I osnovna i cela srednja škola su prošle sa savršenim skorom. Sledeći korak je prijemni
                  modul — tematske zbirke, simulacije pod vremenom i beležnik grešaka za FTN, PMF i srodne
                  fakultete.
                </p>
                <div className="mt-auto pt-5">
                  <Link href="#prijemni" className="btn btn-sun w-full sm:w-auto">
                    Otvori prijemni modul
                    <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
                  </Link>
                </div>
              </>
            )}
          </div>
        </section>
      </div>

      {/* Elementary grades */}
      <div className="mt-8">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="eyebrow text-ink-soft">
              <span className="eyebrow-dot bg-sun" aria-hidden="true" />
              Osnovna škola · 1–8. razred
            </p>
            <h3 className="mt-1.5 font-display text-xl font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-2xl">
              Osam razreda, 88 lekcija
            </h3>
          </div>
          <Link
            href="/gradivo"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/25 decoration-2 underline-offset-4 hover:decoration-ink"
          >
            Otvori Gradivo
            <ArrowUpRight size={15} strokeWidth={2.6} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {osnovnaLevels.map((level) => (
            <LevelCard key={level.id} level={level} tone="sun" />
          ))}
        </div>
      </div>

      {/* High-school years */}
      <div className="mt-9">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="eyebrow text-ink-soft">
              <span className="eyebrow-dot bg-coral" aria-hidden="true" />
              Srednja škola · 1–4. razred · Dostupno
            </p>
            <h3 className="mt-1.5 font-display text-xl font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-2xl">
              Gimnazijska matematika u četiri razreda
            </h3>
          </div>
          <Link
            href="/ucenje/srednja-skola"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/25 decoration-2 underline-offset-4 hover:decoration-ink"
          >
            Sve lekcije srednje škole
            <ArrowUpRight size={15} strokeWidth={2.6} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {srednjaLevels.map((level) => (
            <LevelCard key={level.id} level={level} tone="cobalt" />
          ))}
        </div>
      </div>
    </div>
  );
}

function summariseStage(levels: UcenjeLevelProgress[]): {
  total: number;
  completed: number;
  averageBest: number | null;
} {
  let total = 0;
  let completed = 0;
  let bestSum = 0;
  for (const level of levels) {
    total += level.total;
    completed += level.completed;
    if (level.averageBest !== null) bestSum += level.averageBest * level.completed;
  }
  return {
    total,
    completed,
    averageBest: completed > 0 ? Math.round((bestSum / completed + Number.EPSILON) * 100) / 100 : null,
  };
}

function LevelCard({ level, tone }: { level: UcenjeLevelProgress; tone: "sun" | "cobalt" }) {
  const pct = level.total === 0 ? 0 : Math.round((level.completed / level.total) * 100);
  const averagePct =
    level.averageBest === null ? null : Math.round((level.averageBest / QUIZ_MAX_SCORE) * 100);
  const allDone = level.completed === level.total;
  return (
    <article className="hard-sm flex min-w-0 flex-col rounded-[1.3rem] border-2 border-ink bg-cream p-4">
      <div className="flex items-center justify-between gap-2">
        <Link
          href={level.href}
          aria-label={`${level.title} — sve lekcije`}
          className={clsx(
            "hard-sm grid h-10 w-10 place-items-center rounded-xl border-2 border-ink font-display text-lg font-extrabold leading-none",
            tone === "sun" ? "bg-sun text-ink" : "bg-cobalt text-cream",
          )}
        >
          {level.year}
        </Link>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
          {level.completed}/{level.total} kvizova
        </span>
      </div>
      <h4 className="mt-3 font-display text-lg font-extrabold leading-tight tracking-[-0.02em] text-ink">
        <Link href={level.href} className="hover:underline">
          {level.title}
        </Link>
      </h4>
      <div
        className="mt-2 h-2.5 overflow-hidden rounded-full border-2 border-ink bg-paper"
        role="progressbar"
        aria-label={`${level.title}: ${level.completed} od ${level.total} završenih kvizova`}
        aria-valuemin={0}
        aria-valuemax={level.total}
        aria-valuenow={level.completed}
      >
        <span
          className={clsx("block h-full", allDone ? "bg-mint" : tone === "sun" ? "bg-sun" : "bg-cobalt")}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-2 min-h-[2.4rem] text-xs leading-relaxed text-ink-soft">
        {level.completed === 0 ? (
          "Još nema završenih kvizova."
        ) : allDone ? (
          averagePct === 100 ? (
            "Sve lekcije savladane — 5/5!"
          ) : (
            `Svi kvizovi završeni · prosek ${averagePct}%`
          )
        ) : level.nextLesson ? (
          <>
            Sledeće: <span className="font-semibold text-ink">{level.nextLesson.title}</span>
          </>
        ) : null}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-3">
        {level.nextLesson ? (
          <Link
            href={level.nextLesson.href}
            className="inline-flex items-center gap-1 font-display text-sm font-bold text-cobalt-deep hover:underline"
          >
            Nastavi
            <ArrowRight size={14} strokeWidth={2.6} aria-hidden="true" />
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1 font-display text-sm font-bold text-mint-deep">
            <Check size={14} strokeWidth={3} aria-hidden="true" />
            Završeno
          </span>
        )}
        <Link href={level.href} className="text-xs font-semibold text-ink-soft hover:text-ink">
          Sve lekcije razreda
        </Link>
      </div>
    </article>
  );
}
