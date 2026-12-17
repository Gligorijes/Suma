"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import Link from "next/link";
import clsx from "clsx";
import {
  ArrowRight,
  Check,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { GradivoText } from "@/components/gradivo-text";
import { checkAnswer, hasAnswerInput, sanitizeTypedAnswer } from "@/lib/engine/check-answer";
import { createRandomSeed } from "@/lib/engine/rng";
import type { Question } from "@/lib/engine/types";
import { PRIJEMNI_BASE, PRIJEMNI_ERRORS_HREF, prijemniAreaHref } from "@/lib/prijemni/paths";
import { formatClock, formatDurationLabel } from "@/lib/prijemni/progress";
import { buildPrijemniQuestions } from "@/lib/prijemni/quiz";
import {
  createEmptyPrijemniStore,
  loadPrijemniStore,
  recordPrijemniAttempt,
  savePrijemniStore,
  type PrijemniStore,
} from "@/lib/prijemni/storage";
import type { PrijemniTask } from "@/lib/prijemni/types";

type PlayerMode = "topic" | "simulation";
type Phase = "idle" | "playing" | "finished";

interface AnswerLog {
  taskId: string;
  areaId: string;
  raw: string;
  correct: boolean;
  answered: boolean;
  assisted: boolean;
}

function answerHint(question: Question): string {
  if (question.answerKind === "fraction") {
    return "Upiši razlomak sa kosom crtom, npr. 3/4. Ekvivalentni razlomci su prihvaćeni (osim kada se traži nesvodljivi oblik).";
  }
  if (question.answerKind === "decimal") {
    return "Upiši decimalni broj, npr. 0,75 ili 0.75.";
  }
  if (question.inputMode === "text") {
    return "Upiši ceo broj. Negativni brojevi su dozvoljeni (npr. -7).";
  }
  return "Upiši broj.";
}

function answerPlaceholder(question: Question): string {
  if (question.placeholder) return question.placeholder;
  if (question.answerKind === "fraction") return "3/4";
  if (question.answerKind === "decimal") return "0,75";
  return "42";
}

function resultMessage(percent: number, simulation: boolean): { title: string; body: string } {
  if (percent === 100) {
    return {
      title: "Savršeno! Svi zadaci su tačni.",
      body: simulation
        ? "Ovo je nivo koji želiš na prijemnom: tačno, sigurno i u zadatom vremenu. Proveri postupke u pregledu ispod i održi tempo."
        : "Sve tačno iz ove oblasti. Pređi na sledeću oblast ili zaigraj simulaciju pod vremenom.",
    };
  }
  if (percent >= 75) {
    return {
      title: "Vrlo dobro! Još malo do maksimuma.",
      body: simulation
        ? "Tempo i znanje su na dobrom nivou. Pogledaj greške u pregledu ispod, upiši ih u beležnik i ponovi oblast pre sledeće simulacije."
        : "Oblast ti dobro stoji. Prođi postupke kod netačnih zadataka i ponovi zbirku da učvrstiš sigurnost.",
    };
  }
  if (percent >= 50) {
    return {
      title: "Solidna osnova — treba još vežbe.",
      body: simulation
        ? "Ima još prostora za napredak. Otvori pregled postupaka, pronađi oblasti sa najviše grešaka i vrati se na tematske zbirke pre nove simulacije."
        : "Deo gradiva stoji, ali greške pokazuju gde treba još rada. Pročitaj postupke ispod, pa ponovi zbirku.",
    };
  }
  return {
    title: "Vreme je za temeljno ponavljanje.",
    body: simulation
      ? "Ne brini — ovo je dijagnostika, ne ocena. Prođi pregled svih postupaka ispod, očisti beležnik grešaka i prvo savladaj tematske zbirke, pa ponovi simulaciju."
      : "Ništa strašno: pogledaj objašnjenja i postupke ispod, upiši greške u beležnik i pokušaj ponovo. Svaki krug te približava sigurnosti.",
  };
}

export function PrijemniPlayer({
  mode,
  refId,
  title,
  subtitle,
  tasks,
  durationSec,
  areaTitles,
}: {
  mode: PlayerMode;
  refId: string;
  title: string;
  subtitle: string;
  tasks: PrijemniTask[];
  /** Time limit in seconds; used only in simulation mode. */
  durationSec?: number;
  /** Short area titles for the per-area breakdown and task labels. */
  areaTitles?: Record<string, string>;
}) {
  const isSimulation = mode === "simulation";
  const total = tasks.length;
  const limitSec = isSimulation ? Math.max(1, durationSec ?? total * 60) : 0;

  const [phase, setPhase] = useState<Phase>("idle");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<{ correct: boolean } | null>(null);
  const [answers, setAnswers] = useState<AnswerLog[]>([]);
  const [helpLevel, setHelpLevel] = useState<0 | 1 | 2>(0);
  const [store, setStore] = useState<PrijemniStore>(() => createEmptyPrijemniStore());
  const [remainingSec, setRemainingSec] = useState(limitSec);
  const [durationUsedSec, setDurationUsedSec] = useState(0);

  const storeRef = useRef<PrijemniStore>(store);
  const cardRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const feedbackButtonRef = useRef<HTMLButtonElement>(null);
  const submitRef = useRef<() => void>(() => {});
  const finishRef = useRef<() => void>(() => {});
  const finishGuardRef = useRef(false);
  const startedAtRef = useRef(0);
  const deadlineRef = useRef(0);

  // Local store (suma.prijemni.v1) is read after hydration; nothing is sent to a server.
  useEffect(() => {
    let cancelled = false;
    const hydrate = async () => {
      await Promise.resolve();
      if (cancelled) return;
      const loaded = loadPrijemniStore();
      storeRef.current = loaded;
      setStore(loaded);
    };
    void hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  const question = phase === "playing" ? (questions[index] ?? null) : null;
  const task = phase === "playing" ? (tasks[index] ?? null) : null;
  const record = isSimulation ? store.simulations[refId] : store.topics[refId];
  const rawAnswer = question ? (question.format === "choice" ? (selected ?? "") : input) : "";
  const canSubmit = question ? rawAnswer.trim().length > 0 && hasAnswerInput(question, rawAnswer) : false;
  const procedureSteps = question
    ? question.steps && question.steps.length > 1
      ? question.steps
      : [question.explanation]
    : [];

  useEffect(() => {
    if (phase !== "playing" || !question) return;
    if (!isSimulation && feedback !== null) return;
    const timer = window.setTimeout(() => {
      if (question.format === "input") inputRef.current?.focus({ preventScroll: true });
      else promptRef.current?.focus({ preventScroll: true });
    }, 90);
    return () => window.clearTimeout(timer);
  }, [phase, feedback, question, index, isSimulation]);

  useEffect(() => {
    if (!feedback) return;
    feedbackButtonRef.current?.focus({ preventScroll: true });
  }, [feedback]);

  // Countdown timer for simulations: based on an absolute deadline, auto-submits at 0.
  useEffect(() => {
    if (!isSimulation || phase !== "playing") return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000));
      setRemainingSec(left);
      if (left <= 0) finishRef.current();
    }, 250);
    return () => window.clearInterval(timer);
  }, [isSimulation, phase]);

  function scrollCardToTop() {
    const card = cardRef.current;
    if (!card) return;
    const target = card.closest("section#zadaci") ?? card;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
  }

  function startRound() {
    const fresh = buildPrijemniQuestions(tasks, createRandomSeed());
    finishGuardRef.current = false;
    startedAtRef.current = Date.now();
    deadlineRef.current = Date.now() + limitSec * 1000;
    setQuestions(fresh);
    setIndex(0);
    setSelected(null);
    setInput("");
    setFeedback(null);
    setAnswers([]);
    setHelpLevel(0);
    setDurationUsedSec(0);
    setRemainingSec(limitSec);
    setPhase("playing");
    window.requestAnimationFrame(scrollCardToTop);
  }

  function finishAttempt(confirmed: AnswerLog[]) {
    if (finishGuardRef.current) return;
    finishGuardRef.current = true;
    const usedSec =
      isSimulation
        ? Math.min(limitSec, Math.max(0, limitSec - Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000))))
        : Math.max(0, Math.round((Date.now() - startedAtRef.current) / 1000));
    const complete: AnswerLog[] = tasks.map((item, itemIndex) => {
      const log = confirmed[itemIndex];
      if (log) return log;
      return { taskId: item.id, areaId: item.areaId, raw: "", correct: false, answered: false, assisted: false };
    });
    const finishedAt = new Date().toISOString();
    const nextStore = recordPrijemniAttempt(storeRef.current, {
      kind: isSimulation ? "simulation" : "topic",
      refId,
      total,
      durationSec: usedSec,
      finishedAt,
      answers: complete.map((log) => ({
        taskId: log.taskId,
        areaId: log.areaId,
        correct: log.correct,
        answered: log.answered,
      })),
    });
    storeRef.current = nextStore;
    setStore(nextStore);
    savePrijemniStore(nextStore);
    setAnswers(complete);
    setDurationUsedSec(usedSec);
    setRemainingSec(isSimulation ? Math.max(0, limitSec - usedSec) : 0);
    setFeedback(null);
    setHelpLevel(0);
    setPhase("finished");
    window.requestAnimationFrame(scrollCardToTop);
  }

  // Keep refs pointing to the latest closures for keyboard and timer handlers.
  useEffect(() => {
    finishRef.current = () => finishAttempt(answers);
  });

  function submit() {
    if (phase !== "playing" || !question || !task) return;
    if (!isSimulation && feedback !== null) return;
    const raw = question.format === "choice" ? (selected ?? "") : input;
    if (!raw.trim() || !hasAnswerInput(question, raw)) return;
    const correct = checkAnswer(question, raw);
    const log: AnswerLog = {
      taskId: task.id,
      areaId: task.areaId,
      raw,
      correct,
      answered: true,
      assisted: !isSimulation && helpLevel > 0,
    };
    const nextAnswers = [...answers, log];
    setAnswers(nextAnswers);
    if (isSimulation) {
      if (index >= total - 1) {
        finishAttempt(nextAnswers);
      } else {
        setIndex((current) => current + 1);
        setSelected(null);
        setInput("");
        setHelpLevel(0);
      }
    } else {
      setFeedback({ correct });
    }
  }

  useEffect(() => {
    submitRef.current = submit;
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submit();
  }

  function handleNextTopic() {
    if (phase !== "playing" || !question) return;
    if (index >= questions.length - 1) {
      finishAttempt(answers);
    } else {
      setIndex((current) => current + 1);
      setSelected(null);
      setInput("");
      setFeedback(null);
      setHelpLevel(0);
    }
    window.requestAnimationFrame(scrollCardToTop);
  }

  // Number keys pick a choice option; Enter checks/submits.
  useEffect(() => {
    if (phase !== "playing" || !question || question.format !== "choice") return;
    if (!isSimulation && feedback !== null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      const optionIndex = ["1", "2", "3", "4"].indexOf(event.key);
      if (optionIndex >= 0 && question.options && optionIndex < question.options.length) {
        event.preventDefault();
        setSelected(question.options[optionIndex]);
        return;
      }
      if (event.key === "Enter" && selected !== null && !target?.closest("button, a")) {
        event.preventDefault();
        submitRef.current();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, feedback, question, selected, isSimulation]);

  /* ---------------------------------- IDLE ---------------------------------- */
  if (phase === "idle") {
    const rules = isSimulation
      ? [
          `Vreme: ${formatClock(limitSec)} (${formatDurationLabel(limitSec)}). Timer kreće kada klikneš „Počni simulaciju“.`,
          "Nema pomoći, postupka ni povratne informacije do kraja — kao na pravom prijemnom.",
          "Odgovori se potvrđuju jedan po jedan i ne mogu da se menjaju. Kada vreme istekne, simulacija se automatski predaje.",
          "Posle dobijaš rezultat po oblastima, pregled svih postupaka i greške se upisuju u beležnik.",
        ]
      : [
          `${total} prijemnih zadataka iz ove oblasti, bez vremenskog ograničenja.`,
          "Pre odgovora možeš da otvoriš „Pomoć: prvi korak“ ili „Prikaži ceo postupak“.",
          "Posle svakog odgovora vidiš tačno rešenje, objašnjenje i korake; na kraju pregled svih postupaka.",
          "Netačni odgovori se automatski beleže u beležnik grešaka, a tačni odgovori ih mogu označiti kao rešene.",
        ];
    return (
      <div ref={cardRef} className="hard scroll-mt-28 rounded-[1.6rem] border-2 border-ink bg-cream p-5 sm:p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0 max-w-2xl">
            <p className="eyebrow text-ink-soft">
              <span className="eyebrow-dot bg-sun" aria-hidden="true" />
              {isSimulation ? "Simulacija pod vremenom" : "Tematska zbirka"} · {total} {total === 1 ? "zadatak" : total <= 4 ? "zadataka" : "zadataka"}
            </p>
            <h3 className="mt-2 font-display text-[1.5rem] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[1.8rem]">
              {isSimulation ? `Spreman za simulaciju: ${title}?` : `Zbirka: ${title}`}
            </h3>
            <p className="mt-2 text-[0.97rem] leading-relaxed text-ink-soft">{subtitle}</p>
            <ul className="mt-4 space-y-2">
              {rules.map((rule) => (
                <li key={rule} className="flex items-start gap-2 text-sm leading-snug text-ink/85">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" aria-hidden="true" />
                  <span className="min-w-0">{rule}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {isSimulation ? (
                <span className="chip border-ink bg-sun-soft">Vreme: {formatDurationLabel(limitSec)}</span>
              ) : null}
              {record ? (
                <>
                  <span className="chip border-ink bg-sun-soft">
                    <Trophy size={12} strokeWidth={2.6} aria-hidden="true" />
                    Najbolji skor: {record.best}/{total}
                  </span>
                  <span className="chip border-ink/20 bg-cream text-ink-soft">
                    {record.attempts === 1 ? "1 pokušaj" : `${record.attempts} pokušaja`}
                  </span>
                </>
              ) : (
                <span className="chip border-ink/20 bg-cream text-ink-soft">Još nema pokušaja</span>
              )}
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-2">
            <button type="button" onClick={startRound} className="btn btn-primary btn-lg w-full md:w-auto">
              <Sparkles size={18} strokeWidth={2.5} aria-hidden="true" />
              {isSimulation
                ? record && record.attempts > 0
                  ? "Nova simulacija"
                  : "Počni simulaciju"
                : record && record.attempts > 0
                  ? "Ponovi zbirku"
                  : "Počni zbirku"}
            </button>
            <p className="text-center font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
              {isSimulation ? "Timer kreće odmah" : "Bez vremenskog ograničenja"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* --------------------------------- FINISHED -------------------------------- */
  if (phase === "finished") {
    const score = answers.filter((answer) => answer.correct).length;
    const percent = total > 0 ? Math.round((score / total) * 100) : 0;
    const message = resultMessage(percent, isSimulation);
    const areaMap = new Map<string, { areaId: string; total: number; correct: number; unanswered: number }>();
    tasks.forEach((item, itemIndex) => {
      const entry = areaMap.get(item.areaId) ?? { areaId: item.areaId, total: 0, correct: 0, unanswered: 0 };
      entry.total += 1;
      const log = answers[itemIndex];
      if (log?.correct) entry.correct += 1;
      if (!log?.answered) entry.unanswered += 1;
      areaMap.set(item.areaId, entry);
    });
    const areaBreakdown = [...areaMap.values()];

    return (
      <div ref={cardRef} className="hard scroll-mt-28 rounded-[1.6rem] border-2 border-ink bg-cream p-5 sm:p-6">
        <div className="animate-fade-up flex flex-col items-center text-center">
          <span className="hard-sm grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink bg-sun" aria-hidden="true">
            <Trophy size={26} strokeWidth={2.4} />
          </span>
          <p className="eyebrow mt-4 justify-center text-ink-soft">
            <span className="eyebrow-dot bg-sun" aria-hidden="true" />
            {isSimulation ? "Rezultat simulacije" : "Rezultat zbirke"}
          </p>
          <p
            className="mt-2 font-display text-[clamp(2.5rem,9vw,3.4rem)] font-extrabold leading-none tracking-[-0.05em] text-ink"
            aria-label={`Rezultat: ${score} od ${total}`}
          >
            {score} <span className="text-ink/30">/</span> {total}
            <span className="ml-2 align-middle font-display text-[1.2rem] font-extrabold tracking-[-0.02em] text-ink-soft">
              ({percent}%)
            </span>
          </p>
          <h3 className="mt-3 font-display text-[1.55rem] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[1.85rem]">
            {message.title}
          </h3>
          <p className="mt-2 max-w-xl text-[0.97rem] leading-relaxed text-ink-soft">{message.body}</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {isSimulation ? (
              <span className="chip border-ink bg-paper">
                Vreme: {formatDurationLabel(durationUsedSec)} / {formatDurationLabel(limitSec)}
              </span>
            ) : (
              <span className="chip border-ink/20 bg-paper text-ink-soft">
                Vreme rada: {formatDurationLabel(durationUsedSec)}
              </span>
            )}
            {record ? (
              <span className="chip border-ink bg-sun-soft">
                <Trophy size={12} strokeWidth={2.6} aria-hidden="true" />
                Najbolji skor: {record.best}/{total} · {record.attempts === 1 ? "1 pokušaj" : `${record.attempts} pokušaja`}
              </span>
            ) : null}
            {isSimulation && remainingSec === 0 && durationUsedSec >= limitSec ? (
              <span className="chip border-ink bg-coral-soft">Vreme je isteklo — simulacija je automatski predata</span>
            ) : null}
          </div>

          {isSimulation && areaBreakdown.length > 1 ? (
            <div className="mt-5 w-full max-w-2xl text-left">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                Rezultat po oblastima
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {areaBreakdown.map((area) => (
                  <div key={area.areaId} className="flex items-center justify-between gap-3 rounded-xl border-2 border-ink/12 bg-paper/70 px-3 py-2">
                    <span className="min-w-0 text-sm font-semibold leading-snug text-ink">
                      {areaTitles?.[area.areaId] ?? area.areaId}
                    </span>
                    <span className="shrink-0 font-display text-sm font-extrabold text-ink">
                      {area.correct}/{area.total}
                      {area.unanswered > 0 ? (
                        <span className="ml-1 font-sans text-[11px] font-semibold text-ink-soft">
                          ({area.unanswered} bez odgovora)
                        </span>
                      ) : null}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-6 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <button type="button" onClick={startRound} className="btn btn-primary w-full sm:w-auto">
              <RotateCcw size={17} strokeWidth={2.6} aria-hidden="true" />
              {isSimulation ? "Nova simulacija" : "Ponovi zbirku"}
            </button>
            <Link href={PRIJEMNI_ERRORS_HREF} className="btn btn-secondary w-full sm:w-auto">
              Beležnik grešaka
            </Link>
            <Link href={PRIJEMNI_BASE} className="btn btn-secondary w-full sm:w-auto">
              Nazad na prijemni
            </Link>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-soft">
            Rezultat i greške se čuvaju samo u ovom pregledaču. Novi pokušaj meša redosled opcija u pitanjima.
          </p>
        </div>

        {/* Full review */}
        <div className="mt-7 border-t-2 border-ink/10 pt-6 text-left">
          <div className="flex items-start gap-3">
            <span className="hard-sm grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-cobalt-soft" aria-hidden="true">
              <ListChecks size={18} strokeWidth={2.5} />
            </span>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                Pregled postupaka
              </p>
              <h4 className="font-display text-[1.25rem] font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-[1.4rem]">
                Svih {total} zadataka, odgovora i postupaka
              </h4>
            </div>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Klikni na zadatak da vidiš tačan odgovor, svoj odgovor ako je bio netačan ili bez odgovora, objašnjenje i ceo
            postupak korak po korak.
          </p>
          <div className="mt-4 space-y-2.5">
            {tasks.map((item, itemIndex) => {
              const log = answers[itemIndex];
              const ok = log?.correct === true;
              const answered = log?.answered === true;
              const statusLabel = ok ? "tačno" : answered ? "netačno" : "nije odgovoreno";
              return (
                <details key={`${item.id}-${itemIndex}`} className="group rounded-2xl border-2 border-ink/15 bg-paper/70 open:border-ink/40 open:bg-paper">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
                    <span className="flex min-w-0 items-start gap-2.5">
                      <span
                        className={clsx(
                          "hard-sm mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink",
                          ok ? "bg-mint-soft" : "bg-coral-soft",
                        )}
                        aria-hidden="true"
                      >
                        {ok ? <Check size={13} strokeWidth={3} /> : answered ? <X size={13} strokeWidth={3} /> : <span className="font-mono text-[11px] font-bold">–</span>}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                          Zadatak {itemIndex + 1} · {areaTitles?.[item.areaId] ?? item.areaId}
                        </span>
                        <span className="mt-0.5 block font-display text-[0.98rem] font-bold leading-snug text-ink">
                          {item.title} · {statusLabel}
                          {log?.assisted ? " · uz pomoć" : ""}
                        </span>
                      </span>
                    </span>
                    <span
                      className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-cream font-mono text-xs font-bold text-ink transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <div className="border-t border-ink/10 px-4 py-4 sm:px-5">
                    <p className="font-display text-[1rem] font-bold leading-snug text-ink">
                      <GradivoText text={item.prompt} />
                    </p>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink/85">
                      Tačan odgovor:{" "}
                      <strong className="font-display text-ink">
                        <GradivoText text={item.answer} />
                      </strong>
                    </p>
                    {log && log.answered && !log.correct ? (
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-ink/85">
                        Tvoj odgovor:{" "}
                        <span className="font-semibold text-coral-deep">
                          <GradivoText text={log.raw || "—"} />
                        </span>
                      </p>
                    ) : null}
                    {log && !log.answered ? (
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-soft">
                        Ovaj zadatak nije bio odgovoren (vreme je isteklo ili si završio ranije).
                      </p>
                    ) : null}
                    <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-soft">
                      <GradivoText text={item.explanation} />
                    </p>
                    <div className="mt-3 rounded-xl border-2 border-ink/10 bg-cream p-3.5 sm:p-4">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                        Postupak · korak po korak
                      </p>
                      <ol className="mt-2.5 space-y-2">
                        {item.steps.map((step, stepIndex) => (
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
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  /* --------------------------------- PLAYING -------------------------------- */
  if (!question || !task) {
    return (
      <div ref={cardRef} className="hard rounded-[1.6rem] border-2 border-ink bg-cream p-5 text-center sm:p-6">
        <button type="button" onClick={startRound} className="btn btn-primary">
          {isSimulation ? "Počni simulaciju" : "Počni zbirku"}
        </button>
      </div>
    );
  }

  const isLast = index === total - 1;
  const areaTitle = areaTitles?.[task.areaId] ?? task.areaId;
  const progressStyle = { "--topic-color": "var(--color-cobalt)" } as CSSProperties;
  const lowTime = isSimulation && remainingSec <= 60;

  return (
    <div ref={cardRef} className="hard scroll-mt-28 rounded-[1.6rem] border-2 border-ink bg-cream p-4 sm:p-6" style={progressStyle}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <p className="eyebrow text-ink-soft">
          <span className="eyebrow-dot bg-sun" aria-hidden="true" />
          {isSimulation ? "Simulacija" : "Prijemni"} · {isSimulation ? "Zadatak" : "Zadatak"} {index + 1} od {total}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {isSimulation ? (
            <>
              <span
                className={clsx(
                  "inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 font-mono text-xs font-bold",
                  lowTime ? "bg-coral-soft text-ink" : "bg-sun-soft text-ink",
                )}
                role="timer"
                aria-label={`Preostalo vreme: ${formatClock(remainingSec)}`}
              >
                {formatClock(remainingSec)}
              </span>
              <button
                type="button"
                onClick={() => finishAttempt(answers)}
                className="rounded-full border-2 border-ink bg-paper px-3 py-1 font-display text-xs font-bold text-ink transition-colors hover:bg-coral-soft"
              >
                Završi ranije
              </button>
            </>
          ) : (
            <div
              className="flex items-center gap-1.5"
              role="progressbar"
              aria-label="Napredak zbirke"
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={answers.length}
            >
              {Array.from({ length: total }, (_, itemIndex) => (
                <span
                  key={itemIndex}
                  className={clsx(
                    "h-2.5 w-5 rounded-full border-[1.5px] border-ink sm:w-7",
                    itemIndex < answers.length
                      ? answers[itemIndex].correct
                        ? "bg-mint"
                        : "bg-coral"
                      : itemIndex === index
                        ? "bg-sun"
                        : "bg-paper",
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="chip border-ink/20 bg-paper text-ink-soft">{areaTitle}</span>
        <span className="chip border-ink/20 bg-paper text-ink-soft">{task.title}</span>
        {isSimulation ? <span className="chip border-ink/20 bg-paper text-ink-soft">bez pomoći do kraja</span> : null}
      </div>

      <h3
        ref={promptRef}
        tabIndex={-1}
        className="mt-4 scroll-mt-28 font-display text-[clamp(1.35rem,4.2vw,1.95rem)] font-extrabold leading-[1.24] tracking-[-0.035em] text-ink outline-none"
      >
        <GradivoText text={question.prompt} />
      </h3>

      {/* Staged help in topic practice (never available during a timed simulation) */}
      {!isSimulation && feedback === null ? (
        <div className="mt-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setHelpLevel(helpLevel === 1 ? 0 : 1)}
              aria-expanded={helpLevel === 1}
              aria-controls="prijemni-help"
              className={clsx(
                "inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1.5 font-display text-xs font-bold text-ink transition-colors",
                helpLevel === 1 ? "bg-sun" : "bg-paper hover:bg-sun-soft",
              )}
            >
              <Lightbulb size={14} strokeWidth={2.5} aria-hidden="true" />
              {helpLevel === 1 ? "Sakrij prvi korak" : "Pomoć: prvi korak"}
            </button>
            <button
              type="button"
              onClick={() => setHelpLevel(helpLevel === 2 ? 0 : 2)}
              aria-expanded={helpLevel === 2}
              aria-controls="prijemni-help"
              className={clsx(
                "inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1.5 font-display text-xs font-bold text-ink transition-colors",
                helpLevel === 2 ? "bg-cobalt-soft" : "bg-paper hover:bg-cobalt-soft",
              )}
            >
              <ListChecks size={14} strokeWidth={2.5} aria-hidden="true" />
              {helpLevel === 2 ? "Sakrij postupak" : "Prikaži ceo postupak"}
            </button>
          </div>
          {helpLevel > 0 ? (
            <div
              id="prijemni-help"
              className={clsx(
                "mt-3 rounded-[1.1rem] border-2 border-ink p-4",
                helpLevel === 1 ? "bg-sun-soft" : "bg-cobalt-soft",
              )}
              aria-live="polite"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                  {helpLevel === 1 ? "Pomoć · prvi korak" : "Postupak · svi koraci"}
                </p>
                {helpLevel === 1 ? (
                  <button
                    type="button"
                    onClick={() => setHelpLevel(2)}
                    className="font-display text-xs font-bold text-cobalt-deep underline underline-offset-2 hover:text-ink"
                  >
                    Prikaži ceo postupak
                  </button>
                ) : null}
              </div>
              {helpLevel === 1 ? (
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/85">
                  <GradivoText text={procedureSteps[0]} />
                </p>
              ) : (
                <ol className="mt-3 space-y-2.5">
                  {procedureSteps.map((step, stepIndex) => (
                    <li key={stepIndex} className="flex gap-2.5">
                      <span className="hard-sm mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink bg-cream font-mono text-[10px] font-bold text-ink" aria-hidden="true">
                        {stepIndex + 1}
                      </span>
                      <p className="min-w-0 pt-0.5 text-[0.93rem] leading-relaxed text-ink/85">
                        <GradivoText text={step} />
                      </p>
                    </li>
                  ))}
                </ol>
              )}
              <p className="mt-3 text-xs leading-relaxed text-ink-soft">
                {helpLevel === 1
                  ? "Ako ti treba još, otvori ceo postupak — ili probaj sam da završiš zadatak."
                  : "Pročitaj postupak, pa probaj sam da primeniš iste korake na ovaj zadatak."}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      {question.format === "choice" && question.options ? (
        <div className="mt-4 grid grid-cols-1 gap-2.5" role="group" aria-label="Ponuđeni odgovori">
          {question.options.map((option, optionIndex) => {
            const isSelected = selected === option;
            const state = feedback
              ? option === question.answer
                ? "correct"
                : isSelected
                  ? "wrong"
                  : "muted"
              : undefined;
            return (
              <button
                key={option}
                type="button"
                disabled={feedback !== null}
                data-selected={isSelected ? "true" : undefined}
                data-state={state}
                aria-pressed={feedback ? undefined : isSelected}
                onClick={() => setSelected(option)}
                className="option-btn quiz-option"
              >
                <span className="option-key" aria-hidden="true">
                  {optionIndex + 1}
                </span>
                <span className="min-w-0 flex-1 text-left">
                  <GradivoText text={option} />
                  {feedback && option === question.answer ? <span className="sr-only"> (tačan odgovor)</span> : null}
                  {feedback && isSelected && option !== question.answer ? <span className="sr-only"> (netačno)</span> : null}
                </span>
                {feedback && option === question.answer ? <Check size={18} strokeWidth={3} className="shrink-0" aria-hidden="true" /> : null}
                {feedback && isSelected && option !== question.answer ? <X size={18} strokeWidth={3} className="shrink-0" aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-4">
          <label htmlFor="prijemni-answer" className="sr-only">
            Tvoj odgovor
          </label>
          <input
            ref={inputRef}
            id="prijemni-answer"
            name="answer"
            type="text"
            value={input}
            onChange={(event) => setInput(sanitizeTypedAnswer(question, event.target.value))}
            disabled={feedback !== null}
            inputMode={question.inputMode ?? (question.answerKind === "integer" ? "numeric" : "text")}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="done"
            maxLength={14}
            placeholder={answerPlaceholder(question)}
            className="answer-input max-w-md"
            aria-describedby="prijemni-hint"
            aria-invalid={feedback ? !feedback.correct : undefined}
          />
          <p id="prijemni-hint" className="mt-3 text-sm leading-relaxed text-ink-soft">
            {answerHint(question)}
          </p>
        </form>
      )}

      {!isSimulation && feedback ? (
        <div className="animate-fade-up mt-5 space-y-4" aria-live="polite">
          <div className={clsx("hard-sm rounded-[1.25rem] border-2 border-ink p-4 sm:p-5", feedback.correct ? "bg-mint-soft" : "bg-coral-soft")}>
            <div className="flex items-start gap-3">
              <span
                className={clsx(
                  "hard-sm grid h-9 w-9 shrink-0 place-items-center rounded-xl border-2 border-ink",
                  feedback.correct ? "bg-mint text-cream" : "bg-coral text-ink",
                )}
                aria-hidden="true"
              >
                {feedback.correct ? <Check size={18} strokeWidth={3} /> : <X size={18} strokeWidth={3} />}
              </span>
              <div className="min-w-0">
                <p className="font-display text-lg font-extrabold tracking-[-0.02em] text-ink">
                  {feedback.correct ? "Tačno!" : "Nije tačno."}
                </p>
                {!feedback.correct ? (
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-ink/85">
                    Tačan odgovor:{" "}
                    <strong className="font-display text-ink">
                      <GradivoText text={question.answer} />
                    </strong>
                  </p>
                ) : null}
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink/85">
                  <GradivoText text={question.explanation} />
                </p>
              </div>
            </div>
          </div>
          {question.steps && question.steps.length > 1 ? (
            <div className="rounded-[1.25rem] border-2 border-ink/15 bg-paper/70 p-4 sm:p-5">
              <div className="flex items-center gap-2.5">
                <span className="hard-sm grid h-8 w-8 shrink-0 place-items-center rounded-lg border-2 border-ink bg-sun" aria-hidden="true">
                  <ListChecks size={15} strokeWidth={2.6} />
                </span>
                <h4 className="font-display text-base font-extrabold tracking-[-0.015em] text-ink">Korak po korak</h4>
              </div>
              <ol className="mt-3 space-y-2.5">
                {question.steps.map((step, stepIndex) => (
                  <li key={stepIndex} className="flex gap-2.5">
                    <span className="hard-sm mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun font-mono text-[10px] font-bold text-ink" aria-hidden="true">
                      {stepIndex + 1}
                    </span>
                    <p className="min-w-0 pt-0.5 text-[0.93rem] leading-relaxed text-ink/85">
                      <GradivoText text={step} />
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-center text-xs leading-relaxed text-ink-soft sm:text-left">
              Greške se automatski beleže u beležnik grešaka. Rezultat ne utiče na XP u kursu.
            </p>
            <button ref={feedbackButtonRef} type="button" onClick={handleNextTopic} className="btn btn-primary w-full shrink-0 sm:w-auto">
              {isLast ? "Prikaži rezultat" : "Sledeći zadatak"}
              <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-ink-soft">
            {isSimulation
              ? isLast
                ? "Poslednji zadatak — potvrdom predaješ simulaciju."
                : "Odgovor se potvrđuje i ne može se menjati. Nema povratne informacije do kraja."
              : question.format === "choice"
                ? `Klikni odgovor ili pritisni broj 1–${question.options?.length ?? 4} na tastaturi, pa potvrdi.`
                : "Nema žurbe — možeš da obrišeš i ponovo upišeš odgovor."}
          </p>
          <button type="button" onClick={submit} disabled={!canSubmit} className="btn btn-primary w-full shrink-0 sm:w-auto">
            {isSimulation && isLast ? "Potvrdi i predaj" : "Proveri odgovor"}
          </button>
        </div>
      )}

      {phase === "playing" && !isSimulation ? (
        <div className="mt-4 text-center sm:text-left">
          <Link href={prijemniAreaHref(refId)} className="text-xs font-semibold text-ink-soft hover:text-ink">
            Nazad na zbirku
          </Link>
        </div>
      ) : null}
    </div>
  );
}
