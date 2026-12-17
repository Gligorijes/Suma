"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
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
import clsx from "clsx";
import { GradivoText } from "@/components/gradivo-text";
import { checkAnswer, hasAnswerInput, sanitizeTypedAnswer } from "@/lib/engine/check-answer";
import { createRandomSeed } from "@/lib/engine/rng";
import type { Question } from "@/lib/engine/types";
import {
  createEmptyGradivoStore,
  loadGradivoStore,
  recordGradivoPracticeResult,
  recordGradivoQuizResult,
  saveGradivoStore,
  type GradivoQuizRecord,
  type GradivoStore,
} from "@/lib/gradivo/quiz/storage";

export type QuizMode = "quiz" | "practice";

type QuizPhase = "idle" | "playing" | "finished";

interface AttemptLog {
  raw: string;
  correct: boolean;
  assisted: boolean;
}

function attemptsLabel(attempts: number): string {
  if (attempts === 1) return "1 pokušaj";
  return `${attempts} pokušaja`;
}

function resultMessage(score: number, total: number, practice: boolean): { title: string; body: string } {
  if (score === total) {
    return {
      title: practice ? "Savršeno! Vežba je cela tačna." : "Savršeno! Sve tačno.",
      body: practice
        ? "Sva pitanja iz ove vežbe su tačna. Možeš da pređeš na sledeću lekciju ili da pustiš novu turu sa novim redosledom pitanja i opcija."
        : "Savladao/la si sva pitanja iz ove lekcije. Možeš da pređeš na sledeću lekciju ili da ponoviš proveru.",
    };
  }
  if (score >= Math.ceil(total * 0.6)) {
    return {
      title: "Dobro urađeno!",
      body: practice
        ? "Još malo vežbe i sve će biti tačno. Otvori pregled postupaka ispod, prođi još jednom korake i pokušaj ponovo."
        : "Još samo malo vežbe i sve će biti tačno. Pročitaj još jednom pravila i rešene primere, pa pokušaj ponovo.",
    };
  }
  return {
    title: practice ? "Vežba je tu da naučiš!" : "Još malo vežbe!",
    body: practice
      ? "Ništa strašno — otvori pregled svih pitanja i postupaka ispod, prođi još jednom korake i ponovi vežbu. Svaki krug te približava sigurnosti."
      : "Ništa strašno. Vrati se na pravila i rešene primere u lekciji, pa ponovi proveru.",
  };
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

/**
 * Shared quiz/practice experience for Gradivo and high-school lessons.
 *
 * Modes:
 * - "quiz" (default): 5-question „Proveri znanje“ quiz; best score goes to
 *   `store.quiz[lessonKey]` and feeds the `/ucenje` dashboard.
 * - "practice": 10-question practice round; best score goes to
 *   `store.practice[lessonKey]` and never touches quiz records or dashboard.
 *
 * Both modes offer a staged help panel before answering (first step → full
 * procedure), show the full explanation + worked steps after every answer, and
 * end with a review of every question and its worked procedure.
 */
export function QuizRunner({
  lessonKey,
  total,
  createQuestions,
  mode = "quiz",
}: {
  lessonKey: string;
  total: number;
  createQuestions: (seed: number) => Question[];
  mode?: QuizMode;
}) {
  const isPractice = mode === "practice";
  const uid = isPractice ? "practice-quiz" : "gradivo-quiz";

  const [phase, setPhase] = useState<QuizPhase>("idle");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<{ correct: boolean } | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [answers, setAnswers] = useState<AttemptLog[]>([]);
  const [helpLevel, setHelpLevel] = useState<0 | 1 | 2>(0);
  const [store, setStore] = useState<GradivoStore>(() => createEmptyGradivoStore());

  const storeRef = useRef<GradivoStore>(store);
  const cardRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const feedbackButtonRef = useRef<HTMLButtonElement>(null);
  const submitRef = useRef<() => void>(() => {});

  // Best score lives in its own localStorage key (suma.gradivo.v1), loaded after hydration.
  useEffect(() => {
    let cancelled = false;
    const hydrate = async () => {
      // Yield one microtask so the first client render matches the server markup.
      await Promise.resolve();
      if (cancelled) return;
      const loaded = loadGradivoStore();
      storeRef.current = loaded;
      setStore(loaded);
    };
    void hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  const question = phase === "playing" ? (questions[index] ?? null) : null;
  const record: GradivoQuizRecord | undefined = isPractice ? store.practice[lessonKey] : store.quiz[lessonKey];
  const rawAnswer = question ? (question.format === "choice" ? (selected ?? "") : input) : "";
  const canSubmit = question ? rawAnswer.trim().length > 0 && hasAnswerInput(question, rawAnswer) : false;
  const procedureSteps = question
    ? question.steps && question.steps.length > 1
      ? question.steps
      : [question.explanation]
    : [];

  // Focus the answer field (typed questions) or the prompt (choices) when a new question appears.
  useEffect(() => {
    if (phase !== "playing" || feedback !== null || !question) return;
    const timer = window.setTimeout(() => {
      if (question.format === "input") inputRef.current?.focus({ preventScroll: true });
      else promptRef.current?.focus({ preventScroll: true });
    }, 90);
    return () => window.clearTimeout(timer);
  }, [phase, feedback, question]);

  // After answering, move focus to the primary "next" button inside the feedback panel.
  useEffect(() => {
    if (!feedback) return;
    feedbackButtonRef.current?.focus({ preventScroll: true });
  }, [feedback]);

  function scrollCardToTop() {
    const card = cardRef.current;
    if (!card) return;
    // Bring the whole quiz section (heading + card) into view under the sticky site header.
    const target = card.closest("section#proveri, section#vezba") ?? card;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
  }

  function startQuiz() {
    const fresh = createQuestions(createRandomSeed());
    setQuestions(fresh);
    setIndex(0);
    setSelected(null);
    setInput("");
    setFeedback(null);
    setResults([]);
    setAnswers([]);
    setHelpLevel(0);
    setPhase("playing");
    window.requestAnimationFrame(scrollCardToTop);
  }

  function submit() {
    if (phase !== "playing" || !question || feedback !== null) return;
    const raw = question.format === "choice" ? (selected ?? "") : input;
    if (!raw.trim() || !hasAnswerInput(question, raw)) return;
    const correct = checkAnswer(question, raw);
    setResults((previous) => [...previous, correct]);
    setAnswers((previous) => [...previous, { raw, correct, assisted: helpLevel > 0 }]);
    setFeedback({ correct });
  }

  // Keep the keyboard handler pointing at the latest submit closure without re-binding listeners.
  useEffect(() => {
    submitRef.current = submit;
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submit();
  }

  function handleNext() {
    if (phase !== "playing" || !question) return;
    if (index >= questions.length - 1) {
      const correctCount = results.filter(Boolean).length;
      const nextStore = isPractice
        ? recordGradivoPracticeResult(storeRef.current, lessonKey, correctCount, questions.length)
        : recordGradivoQuizResult(storeRef.current, lessonKey, correctCount, questions.length);
      storeRef.current = nextStore;
      setStore(nextStore);
      saveGradivoStore(nextStore);
      setFeedback(null);
      setPhase("finished");
    } else {
      setIndex((current) => current + 1);
      setSelected(null);
      setInput("");
      setFeedback(null);
      setHelpLevel(0);
    }
    window.requestAnimationFrame(scrollCardToTop);
  }

  // Number keys pick a choice option; Enter checks the selected option.
  useEffect(() => {
    if (phase !== "playing" || feedback !== null || !question || question.format !== "choice") return;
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
  }, [phase, feedback, question, selected]);

  if (phase === "idle") {
    const eyebrowLabel = isPractice ? "Uvežbavanje" : "Proveri znanje";
    return (
      <div
        ref={cardRef}
        className="hard scroll-mt-28 rounded-[1.6rem] border-2 border-ink bg-cream p-5 sm:p-6"
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 max-w-2xl">
            <p className="eyebrow text-ink-soft">
              <span className="eyebrow-dot bg-sun" aria-hidden="true" />
              {eyebrowLabel} · {total} pitanja
            </p>
            <h3 className="mt-2 font-display text-[1.5rem] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[1.8rem]">
              {isPractice ? "Vežba: 10 pitanja sa postupkom" : "Kratak kviz sa objašnjenjima i koracima"}
            </h3>
            <p className="mt-2 text-[0.97rem] leading-relaxed text-ink-soft">
              {isPractice
                ? "Deset pitanja za ovu lekciju: 5 pitanja iz provere znanja i 5 novih zadataka iz vežbe, pomešanih. Ako zapneš, otvori prvi korak ili ceo postupak pre odgovora — posle svakog pitanja sledi objašnjenje i koraci, a na kraju pregled svih postupaka."
                : `${total} pitanja za ovu lekciju. Redosled pitanja i ponuđenih odgovora meša se na svaki pokušaj. Ako zapneš, otvori prvi korak ili ceo postupak — posle svakog pitanja sledi objašnjenje i koraci, a na kraju pregled svih postupaka.`}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {record ? (
                <>
                  <span className="chip border-ink bg-sun-soft">
                    <Trophy size={12} strokeWidth={2.6} aria-hidden="true" />
                    {isPractice ? "Najbolji skor vežbe" : "Najbolji skor"}: {record.best}/{total}
                  </span>
                  <span className="chip border-ink/20 bg-cream text-ink-soft">
                    {attemptsLabel(record.attempts)}
                  </span>
                </>
              ) : (
                <span className="chip border-ink/20 bg-cream text-ink-soft">Još nema pokušaja</span>
              )}
              <span className="chip border-ink/20 bg-cream text-ink-soft">Bez vremenskog ograničenja</span>
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-2">
            <button type="button" onClick={startQuiz} className="btn btn-primary btn-lg w-full md:w-auto">
              <Sparkles size={18} strokeWidth={2.5} aria-hidden="true" />
              {isPractice
                ? record && record.attempts > 0
                  ? "Nova tura vežbe"
                  : "Počni vežbu"
                : record && record.attempts > 0
                  ? "Ponovi proveru"
                  : "Počni proveru"}
            </button>
            <p className="text-center font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
              {isPractice ? "Traje 5–8 minuta" : "Traje 2–4 minuta"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "finished") {
    const score = results.filter(Boolean).length;
    const totalDone = questions.length;
    const message = resultMessage(score, totalDone, isPractice);
    return (
      <div
        ref={cardRef}
        className="hard scroll-mt-28 rounded-[1.6rem] border-2 border-ink bg-cream p-5 sm:p-6"
      >
        <div className="animate-fade-up flex flex-col items-center text-center">
          <span
            className="hard-sm grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink bg-sun"
            aria-hidden="true"
          >
            <Trophy size={26} strokeWidth={2.4} />
          </span>
          <p className="eyebrow mt-4 justify-center text-ink-soft">
            <span className="eyebrow-dot bg-sun" aria-hidden="true" />
            {isPractice ? "Rezultat vežbe" : "Rezultat provere"}
          </p>
          <p
            className="mt-2 font-display text-[clamp(2.5rem,9vw,3.4rem)] font-extrabold leading-none tracking-[-0.05em] text-ink"
            aria-label={`Rezultat: ${score} od ${totalDone}`}
          >
            {score} <span className="text-ink/30">/</span> {totalDone}
          </p>
          <h3 className="mt-3 font-display text-[1.55rem] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[1.85rem]">
            {message.title}
          </h3>
          <p className="mt-2 max-w-xl text-[0.97rem] leading-relaxed text-ink-soft">{message.body}</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2" aria-hidden="true">
            {Array.from({ length: totalDone }, (_, itemIndex) => (
              <span
                key={itemIndex}
                className={clsx(
                  "grid h-8 w-8 place-items-center rounded-full border-2 border-ink",
                  results[itemIndex] ? "bg-mint-soft text-ink" : "bg-coral-soft text-ink",
                )}
              >
                {results[itemIndex] ? (
                  <Check size={14} strokeWidth={3} />
                ) : (
                  <X size={14} strokeWidth={3} />
                )}
              </span>
            ))}
          </div>
          {record ? (
            <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-paper px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink">
              <Trophy size={12} strokeWidth={2.6} aria-hidden="true" />
              {isPractice ? "Najbolji skor vežbe" : "Najbolji skor"}: {record.best}/{totalDone} · {attemptsLabel(record.attempts)}
            </p>
          ) : null}
          <div className="mt-6 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <button type="button" onClick={startQuiz} className="btn btn-primary w-full sm:w-auto">
              <RotateCcw size={17} strokeWidth={2.6} aria-hidden="true" />
              {isPractice ? "Nova tura vežbe" : "Ponovi proveru"}
            </button>
            <a href="#pravila" className="btn btn-secondary w-full sm:w-auto">
              Vrati se na pravila
            </a>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-soft">
            Novi pokušaj meša redosled pitanja i odgovora. Rezultat se čuva samo na ovom uređaju.
          </p>
        </div>

        {/* Full review of every question and its worked procedure */}
        <div className="mt-7 border-t-2 border-ink/10 pt-6 text-left">
          <div className="flex items-start gap-3">
            <span
              className="hard-sm grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-cobalt-soft"
              aria-hidden="true"
            >
              <ListChecks size={18} strokeWidth={2.5} />
            </span>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                Pregled postupaka
              </p>
              <h4 className="font-display text-[1.25rem] font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-[1.4rem]">
                Svih {totalDone} pitanja, odgovora i postupaka
              </h4>
            </div>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Klikni na pitanje da vidiš tačan odgovor, svoj odgovor ako je bio netačan, objašnjenje i ceo
            postupak korak po korak. Ovde možeš da prođeš i pitanja koja su bila tačna — postupak je
            najvažniji deo koji treba da ostane u glavi.
          </p>
          <div className="mt-4 space-y-2.5">
            {questions.map((item, itemIndex) => {
              const ok = results[itemIndex] === true;
              const log = answers[itemIndex];
              return (
                <details
                  key={item.id}
                  className="group rounded-2xl border-2 border-ink/15 bg-paper/70 open:border-ink/40 open:bg-paper"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
                    <span className="flex min-w-0 items-start gap-2.5">
                      <span
                        className={clsx(
                          "hard-sm mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink",
                          ok ? "bg-mint-soft" : "bg-coral-soft",
                        )}
                        aria-hidden="true"
                      >
                        {ok ? <Check size={13} strokeWidth={3} /> : <X size={13} strokeWidth={3} />}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                          Pitanje {itemIndex + 1} · {ok ? "tačno" : "netačno"}
                          {log?.assisted ? " · uz pomoć" : ""}
                        </span>
                        <span className="mt-0.5 block font-display text-[0.98rem] font-bold leading-snug text-ink">
                          <GradivoText text={item.prompt} />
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
                    <p className="text-[0.95rem] leading-relaxed text-ink/85">
                      Tačan odgovor:{" "}
                      <strong className="font-display text-ink">
                        <GradivoText text={item.answer} />
                      </strong>
                    </p>
                    {log && !log.correct ? (
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-ink/85">
                        Tvoj odgovor:{" "}
                        <span className="font-semibold text-coral-deep">
                          <GradivoText text={log.raw || "—"} />
                        </span>
                      </p>
                    ) : null}
                    <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-soft">
                      <GradivoText text={item.explanation} />
                    </p>
                    {item.steps && item.steps.length > 1 ? (
                      <div className="mt-3 rounded-xl border-2 border-ink/10 bg-cream p-3.5 sm:p-4">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                          Postupak · korak po korak
                        </p>
                        <ol className="mt-2.5 space-y-2">
                          {item.steps.map((step, stepIndex) => (
                            <li key={stepIndex} className="flex gap-2.5">
                              <span
                                className="hard-sm mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun font-mono text-[10px] font-bold text-ink"
                                aria-hidden="true"
                              >
                                {stepIndex + 1}
                              </span>
                              <p className="min-w-0 pt-0.5 text-[0.92rem] leading-relaxed text-ink/85">
                                <GradivoText text={step} />
                              </p>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ) : null}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (!question) {
    // Should never happen while playing; keeps the component safe if state is ever reset.
    return (
      <div
        ref={cardRef}
        className="hard scroll-mt-28 rounded-[1.6rem] border-2 border-ink bg-cream p-5 text-center sm:p-6"
      >
        <button type="button" onClick={startQuiz} className="btn btn-primary">
          {isPractice ? "Počni vežbu" : "Počni proveru"}
        </button>
      </div>
    );
  }

  const isLast = index === questions.length - 1;
  const progressStyle = { "--topic-color": "var(--grade-color, var(--color-cobalt))" } as CSSProperties;

  return (
    <div
      ref={cardRef}
      className="hard scroll-mt-28 rounded-[1.6rem] border-2 border-ink bg-cream p-4 sm:p-6"
      style={progressStyle}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <p className="eyebrow text-ink-soft">
          <span className="eyebrow-dot bg-sun" aria-hidden="true" />
          {isPractice ? "Uvežbavanje" : "Proveri znanje"} · Pitanje {index + 1} od {total}
        </p>
        <div
          className="flex items-center gap-1.5"
          role="progressbar"
          aria-label="Napredak kviza"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={results.length}
        >
          {Array.from({ length: total }, (_, itemIndex) => (
            <span
              key={itemIndex}
              className={clsx(
                "h-2.5 w-4 rounded-full border-[1.5px] border-ink sm:w-6",
                itemIndex < results.length
                  ? results[itemIndex]
                    ? "bg-mint"
                    : "bg-coral"
                  : itemIndex === index
                    ? "bg-sun"
                    : "bg-paper",
              )}
            />
          ))}
        </div>
      </div>

      <h3
        ref={promptRef}
        tabIndex={-1}
        className="mt-4 scroll-mt-28 font-display text-[clamp(1.4rem,4.4vw,2rem)] font-extrabold leading-[1.22] tracking-[-0.035em] text-ink outline-none"
      >
        <GradivoText text={question.prompt} />
      </h3>

      {/* Staged help / worked procedure available before answering */}
      {feedback === null ? (
        <div className="mt-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setHelpLevel(helpLevel === 1 ? 0 : 1)}
              aria-expanded={helpLevel === 1}
              aria-controls={`${uid}-help`}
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
              aria-controls={`${uid}-help`}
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
              id={`${uid}-help`}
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
                      <span
                        className="hard-sm mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink bg-cream font-mono text-[10px] font-bold text-ink"
                        aria-hidden="true"
                      >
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
                  {feedback && option === question.answer ? (
                    <span className="sr-only"> (tačan odgovor)</span>
                  ) : null}
                  {feedback && isSelected && option !== question.answer ? (
                    <span className="sr-only"> (netačno)</span>
                  ) : null}
                </span>
                {feedback && option === question.answer ? (
                  <Check size={18} strokeWidth={3} className="shrink-0" aria-hidden="true" />
                ) : null}
                {feedback && isSelected && option !== question.answer ? (
                  <X size={18} strokeWidth={3} className="shrink-0" aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-4">
          <label htmlFor={`${uid}-answer`} className="sr-only">
            Tvoj odgovor
          </label>
          <input
            ref={inputRef}
            id={`${uid}-answer`}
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
            aria-describedby={`${uid}-hint`}
            aria-invalid={feedback ? !feedback.correct : undefined}
          />
          <p id={`${uid}-hint`} className="mt-3 text-sm leading-relaxed text-ink-soft">
            {answerHint(question)}
          </p>
        </form>
      )}

      {feedback ? (
        <div className="animate-fade-up mt-5 space-y-4" aria-live="polite">
          <div
            className={clsx(
              "hard-sm rounded-[1.25rem] border-2 border-ink p-4 sm:p-5",
              feedback.correct ? "bg-mint-soft" : "bg-coral-soft",
            )}
          >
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
                <span
                  className="hard-sm grid h-8 w-8 shrink-0 place-items-center rounded-lg border-2 border-ink bg-sun"
                  aria-hidden="true"
                >
                  <ListChecks size={15} strokeWidth={2.6} />
                </span>
                <h4 className="font-display text-base font-extrabold tracking-[-0.015em] text-ink">
                  Korak po korak
                </h4>
              </div>
              <ol className="mt-3 space-y-2.5">
                {question.steps.map((step, stepIndex) => (
                  <li key={stepIndex} className="flex gap-2.5">
                    <span
                      className="hard-sm mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun font-mono text-[10px] font-bold text-ink"
                      aria-hidden="true"
                    >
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
              {isPractice
                ? "Rezultat vežbe ne utiče na XP ni napredak u kursu."
                : "Rezultat kviza ne utiče na XP ni napredak u kursu."}
            </p>
            <button
              ref={feedbackButtonRef}
              type="button"
              onClick={handleNext}
              className="btn btn-primary w-full shrink-0 sm:w-auto"
            >
              {isLast ? "Prikaži rezultat" : "Sledeće pitanje"}
              <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-ink-soft">
            {question.format === "choice"
              ? `Klikni odgovor ili pritisni broj 1–${question.options?.length ?? 4} na tastaturi, pa potvrdi.`
              : "Nema žurbe — možeš da obrišeš i ponovo upišeš odgovor."}
          </p>
          <button
            type="button"
            onClick={submit}
            disabled={!canSubmit}
            className="btn btn-primary w-full shrink-0 sm:w-auto"
          >
            Proveri odgovor
          </button>
        </div>
      )}
    </div>
  );
}
