import { describe, expect, it } from "vitest";
import { checkAnswer, hasAnswerInput, sanitizeTypedAnswer } from "@/lib/engine/check-answer";
import { gcd } from "@/lib/engine/fractions";
import { assertValidQuestion } from "@/lib/engine/generator";
import {
  createEmptyGradivoStore,
  parseGradivoStore,
  recordGradivoQuizResult,
} from "@/lib/gradivo/quiz/storage";
import {
  HIGH_SCHOOL_LESSON_COUNT,
  HIGH_SCHOOL_MODULE_COUNT,
  HIGH_SCHOOL_YEARS,
} from "@/lib/ucenje/roadmap";
import {
  ALL_SREDNJA_LESSONS,
  SREDNJA_LESSON_COUNT,
  SREDNJA_MODULE_COUNT,
  SREDNJA_QUIZ_ITEM_COUNT,
  SREDNJA_THEMES,
  SREDNJA_YEARS,
  getSrednjaEntries,
  getSrednjaLessonContext,
  getSrednjaTheme,
  getSrednjaYear,
  srednjaLessonHref,
  srednjaQuizKey,
  srednjaYearHref,
} from "./index";
import { SREDNJA_QUIZ_QUESTIONS, buildSrednjaQuizQuestions } from "./quiz";
import type { SrednjaLesson, SrednjaQuizItem } from "./types";

const EXPECTED_MODULES: Record<number, number> = { 1: 5, 2: 5, 3: 5, 4: 4 };
const EXPECTED_LESSONS: Record<number, number> = { 1: 27, 2: 22, 3: 22, 4: 18 };
const SEEDS = Array.from({ length: 25 }, (_, index) => index * 7919 + 17);

const lessonText = (lesson: SrednjaLesson): string[] => [
  lesson.summary,
  lesson.plainTalk,
  lesson.why,
  ...lesson.uses,
  ...lesson.notes.flatMap((note) => [note.title, note.text, ...(note.formula !== undefined ? [note.formula] : [])]),
  ...lesson.examples.flatMap((example) => [
    example.problem,
    example.answer,
    ...example.steps.flatMap((step) => [step.work, step.note ?? ""]),
  ]),
  ...lesson.watchOut,
  ...lesson.keyPoints,
];

const quizText = (item: SrednjaQuizItem): string[] => [
  item.prompt,
  item.answer,
  ...(item.options ?? []),
  item.explanation,
  ...item.steps,
];

function expectCleanText(field: string, id: string): void {
  expect(field.trim().length, `${id}: empty text`).toBeGreaterThan(0);
  expect(field, `${id}: contains placeholder`).not.toMatch(/TODO|undefined|NaN|\uFFFD/);
  expect(field, `${id}: contains Cyrillic`).not.toMatch(/[\u0400-\u04FF]/);
  const opens = (field.match(/\[\[/g) ?? []).length;
  const closes = (field.match(/\]\]/g) ?? []).length;
  expect(opens, `${id}: unbalanced [[ ]] in "${field}"`).toBe(closes);
  const leftover = field.replace(/\[\[([^\]/]+)\/([^\]]+)\]\]/g, "");
  expect(leftover.includes("[[") || leftover.includes("]]"), `${id}: malformed fraction in "${field}"`).toBe(false);
}

function expectCanonicalInputAnswer(item: SrednjaQuizItem, id: string): void {
  const answer = item.answer;
  expect(answer, `${id}: answer must be trimmed`).toBe(answer.trim());
  expect(answer, `${id}: input answer contains Unicode minus`).not.toContain("−");
  if (item.kind === "integer") {
    expect(answer, `${id}: integer answer "${answer}"`).toMatch(/^-?\d+$/);
    expect(String(Number(answer)), `${id}: non-canonical integer "${answer}"`).toBe(answer);
    expect(answer, `${id}: negative zero`).not.toBe("-0");
    expect(Number.isSafeInteger(Number(answer)), `${id}: integer out of range`).toBe(true);
    return;
  }
  if (item.kind === "decimal") {
    expect(answer, `${id}: decimal answer "${answer}"`).toMatch(/^-?\d+(?:\.\d+)?$/);
    expect(Number.isFinite(Number(answer)), `${id}: decimal not finite`).toBe(true);
    expect(String(Number(answer)), `${id}: non-canonical decimal "${answer}"`).toBe(answer);
    expect(answer, `${id}: decimal should use a dot`).not.toContain(",");
    expect(answer, `${id}: negative zero`).not.toBe("-0");
    return;
  }
  expect(item.kind, `${id}: missing input kind`).toBe("fraction");
  expect(answer, `${id}: fraction answer "${answer}"`).toMatch(/^-?\d+\/\d+$/);
  const [n, d] = answer.split("/").map(Number);
  expect(Number.isSafeInteger(n) && Number.isSafeInteger(d), `${id}: fraction not integer`).toBe(true);
  expect(d, `${id}: fraction denominator must be > 1`).toBeGreaterThan(1);
  expect(gcd(Math.abs(n), d), `${id}: fraction "${answer}" is not reduced`).toBe(1);
  expect(n, `${id}: use an integer instead of 0/n`).not.toBe(0);
}

describe("Srednja škola curriculum (years 1–4)", () => {
  it("covers four years, 19 modules, 89 lessons and matches the Generalno učenje roadmap", () => {
    expect(SREDNJA_YEARS.map((year) => year.year)).toEqual([1, 2, 3, 4]);
    expect(SREDNJA_YEARS.map((year) => year.units.length)).toEqual([5, 5, 5, 4]);
    expect(SREDNJA_YEARS.map((year) => year.lessons.length)).toEqual([27, 22, 22, 18]);

    for (const year of SREDNJA_YEARS) {
      expect(year.year).toBe(Number(year.year));
      expect(year.title).toBe(`${year.year}. razred srednje škole`);
      expect(year.tagline.length, `year ${year.year} tagline`).toBeGreaterThan(30);
      expect(year.intro.length, `year ${year.year} intro`).toBeGreaterThan(150);
      expect(year.units.length).toBe(EXPECTED_MODULES[year.year]);
      expect(year.lessons.length).toBe(EXPECTED_LESSONS[year.year]);
      expect(new Set(year.units.map((unit) => unit.id)).size).toBe(year.units.length);

      const roadmap = HIGH_SCHOOL_YEARS.find((item) => item.year === year.year);
      expect(roadmap, `roadmap year ${year.year}`).toBeDefined();
      expect(year.units.map((unit) => ({ id: unit.id, title: unit.title }))).toEqual(
        roadmap!.modules.map((module) => ({ id: module.id, title: module.title })),
      );
      expect(year.lessons.map((lesson) => lesson.title)).toEqual(
        roadmap!.modules.flatMap((module) => module.lessons),
      );
      for (const lesson of year.lessons) {
        expect(year.units.some((unit) => unit.id === lesson.unitId), `${year.year}/${lesson.slug} unit`).toBe(true);
      }
    }

    expect(SREDNJA_MODULE_COUNT).toBe(19);
    expect(HIGH_SCHOOL_MODULE_COUNT).toBe(19);
    expect(SREDNJA_LESSON_COUNT).toBe(89);
    expect(HIGH_SCHOOL_LESSON_COUNT).toBe(89);
    expect(ALL_SREDNJA_LESSONS).toHaveLength(89);
    expect(SREDNJA_QUIZ_ITEM_COUNT).toBe(89 * 5);
  });

  it("gives every lesson and quiz item a complete, well-formed, Latin-script structure", () => {
    const slugs = new Set<string>();
    const hrefs = new Set<string>();
    const quizKeys = new Set<string>();
    let quizItems = 0;

    for (const entry of ALL_SREDNJA_LESSONS) {
      const { year, lesson, unit } = entry;
      const id = `${year.year}/${lesson.slug}`;
      expect(lesson.slug, id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(slugs.has(lesson.slug), `duplicate slug ${lesson.slug}`).toBe(false);
      slugs.add(lesson.slug);
      expect(hrefs.has(entry.href), `duplicate href ${entry.href}`).toBe(false);
      hrefs.add(entry.href);
      expect(quizKeys.has(entry.quizKey), `duplicate quiz key ${entry.quizKey}`).toBe(false);
      quizKeys.add(entry.quizKey);
      expect(entry.href).toBe(srednjaLessonHref(year.year, lesson.slug));
      expect(entry.quizKey).toBe(srednjaQuizKey(year.year, lesson.slug));
      expect(entry.quizKey).toMatch(/^s[1-4]\/[a-z0-9-]+$/);
      expect(entry.numberInYear).toBe(entry.indexInYear + 1);
      expect(lesson.unitId).toBe(unit.id);

      expect(lesson.title.trim().length, `${id} title`).toBeGreaterThan(3);
      expect(lesson.summary.trim().length, `${id} summary`).toBeGreaterThan(30);
      expect(lesson.summary.includes("[["), `${id} summary has markup`).toBe(false);
      expect(lesson.plainTalk.trim().length, `${id} plainTalk`).toBeGreaterThan(180);
      expect(lesson.why.trim().length, `${id} why`).toBeGreaterThan(50);
      expect(lesson.uses.length, `${id} uses`).toBeGreaterThanOrEqual(3);
      expect(new Set(lesson.uses).size, `${id} duplicate uses`).toBe(lesson.uses.length);
      for (const use of lesson.uses) expect(use.trim().length, `${id} use`).toBeGreaterThan(12);
      expect(lesson.notes.length, `${id} notes`).toBeGreaterThanOrEqual(3);
      const formulas = lesson.notes.filter((note) => note.formula !== undefined);
      expect(formulas.length, `${id} formulas`).toBeGreaterThanOrEqual(2);
      for (const note of lesson.notes) {
        expect(note.title.trim().length, `${id} note title`).toBeGreaterThan(2);
        expect(note.text.trim().length, `${id} note text`).toBeGreaterThan(45);
        if (note.formula !== undefined) expect(note.formula.trim().length, `${id} formula`).toBeGreaterThan(2);
      }
      expect(lesson.examples.length, `${id} examples`).toBeGreaterThanOrEqual(2);
      for (const example of lesson.examples) {
        expect(example.problem.trim().length, `${id} example problem`).toBeGreaterThan(10);
        expect(example.steps.length, `${id} example steps`).toBeGreaterThanOrEqual(2);
        for (const step of example.steps) expect(step.work.trim().length, `${id} step work`).toBeGreaterThan(3);
        expect(example.answer.trim().length, `${id} example answer`).toBeGreaterThan(0);
      }
      expect(lesson.watchOut.length, `${id} watchOut`).toBeGreaterThanOrEqual(2);
      for (const item of lesson.watchOut) expect(item.trim().length, `${id} watchOut item`).toBeGreaterThan(20);
      expect(lesson.keyPoints.length, `${id} keyPoints`).toBeGreaterThanOrEqual(3);
      for (const point of lesson.keyPoints) expect(point.trim().length, `${id} keyPoint`).toBeGreaterThan(8);

      for (const field of lessonText(lesson)) expectCleanText(field, id);

      // Quiz items: exactly 5, unique prompts, at least 2 typed inputs and at least 1 choice.
      expect(lesson.quiz.length, `${id} quiz length`).toBe(5);
      expect(new Set(lesson.quiz.map((item) => item.prompt)).size, `${id} duplicate quiz prompts`).toBe(5);
      let inputCount = 0;
      let choiceCount = 0;
      for (const [itemIndex, item] of lesson.quiz.entries()) {
        const itemId = `${id} quiz[${itemIndex}]`;
        for (const field of quizText(item)) expectCleanText(field, itemId);
        expect(item.prompt.trim().length, `${itemId} prompt`).toBeGreaterThan(8);
        expect(item.explanation.trim().length, `${itemId} explanation`).toBeGreaterThan(20);
        expect(item.steps.length, `${itemId} steps`).toBeGreaterThanOrEqual(2);
        for (const step of item.steps) expect(step.trim().length, `${itemId} step`).toBeGreaterThan(0);

        if (item.options !== undefined) {
          choiceCount += 1;
          expect(item.kind, `${itemId}: choice item must not set kind`).toBeUndefined();
          expect(item.options.length, `${itemId}: choice needs exactly 4 options`).toBe(4);
          expect(new Set(item.options).size, `${itemId}: duplicate options`).toBe(4);
          expect(item.options, `${itemId}: answer missing from options`).toContain(item.answer);
          for (const option of item.options) expect(option.trim().length, `${itemId}: empty option`).toBeGreaterThan(0);
        } else {
          inputCount += 1;
          expect(["integer", "decimal", "fraction"], `${itemId}: input kind`).toContain(item.kind);
          expectCanonicalInputAnswer(item, itemId);
        }
        quizItems += 1;
      }
      expect(inputCount, `${id}: needs at least 2 input quiz items`).toBeGreaterThanOrEqual(2);
      expect(choiceCount, `${id}: needs at least 1 choice quiz item`).toBeGreaterThanOrEqual(1);
    }

    expect(quizItems).toBe(89 * 5);
  });

  it("builds deterministic, shuffled, valid five-question quizzes for every lesson across many seeds", () => {
    let generated = 0;
    for (const entry of ALL_SREDNJA_LESSONS) {
      for (const seed of SEEDS) {
        const questions = buildSrednjaQuizQuestions(entry.quizKey, entry.lesson.quiz, seed);
        expect(questions).toHaveLength(SREDNJA_QUIZ_QUESTIONS);
        expect(questions).toHaveLength(5);
        const signatures = questions.map(
          (question) => `${question.prompt}::${question.answer}::${[...(question.options ?? [])].sort().join(",")}`,
        );
        expect(new Set(signatures).size, `${entry.quizKey} seed ${seed} duplicate questions`).toBe(5);
        for (const [questionIndex, question] of questions.entries()) {
          expect(question.id).toBe(`${entry.quizKey}:${questionIndex}`);
          expect(question.templateId).toBe("srednja");
          expect(() => assertValidQuestion(question)).not.toThrow();
          expect(question.steps!.length).toBeGreaterThanOrEqual(2);
          expect(checkAnswer(question, question.answer), `${entry.quizKey}: canonical answer`).toBe(true);
          if (question.format === "choice") {
            expect(question.answerKind).toBe("choice");
            expect(question.options).toHaveLength(4);
            expect(question.options).toContain(question.answer);
            for (const option of question.options!) {
              if (option !== question.answer) {
                expect(checkAnswer(question, option), `${entry.quizKey}: distractor "${option}"`).toBe(false);
              }
            }
          } else {
            expect(question.answerKind).not.toBe("choice");
            expect(question.options).toBeUndefined();
            expect(hasAnswerInput(question, question.answer), `${entry.quizKey}: typed input accepted`).toBe(true);
            expect(
              sanitizeTypedAnswer(question, question.answer),
              `${entry.quizKey}: typed answer survives sanitizing`,
            ).toBe(question.answer);
          }
          generated += 1;
        }
      }
    }
    expect(generated).toBe(89 * SEEDS.length * 5);
  });

  it("is deterministic for a seed, varies the order, and resolves helpers and navigation", () => {
    const firstEntry = ALL_SREDNJA_LESSONS[0];
    const first = buildSrednjaQuizQuestions(firstEntry.quizKey, firstEntry.lesson.quiz, 20261217);
    const second = buildSrednjaQuizQuestions(firstEntry.quizKey, firstEntry.lesson.quiz, 20261217);
    expect(first.map((question) => [question.id, question.prompt, question.answer, question.options])).toEqual(
      second.map((question) => [question.id, question.prompt, question.answer, question.options]),
    );
    const orders = new Set(
      Array.from({ length: 16 }, (_, index) => {
        const quiz = buildSrednjaQuizQuestions(firstEntry.quizKey, firstEntry.lesson.quiz, index + 1);
        return JSON.stringify(quiz.map((question) => `${question.prompt}|${(question.options ?? []).join(",")}`));
      }),
    );
    expect(orders.size).toBeGreaterThan(4);
    expect(() =>
      buildSrednjaQuizQuestions("s1/bad", firstEntry.lesson.quiz.slice(0, 4), 1),
    ).toThrow(/at least 5 quiz items/);

    expect(SREDNJA_THEMES[1]).toBe(getSrednjaTheme(1));
    for (const year of [1, 2, 3, 4]) expect(getSrednjaTheme(year).accent).toMatch(/^#[0-9A-F]{6}$/i);
    expect(getSrednjaTheme(99)).toBe(SREDNJA_THEMES[1]);
    expect(srednjaYearHref(2)).toBe("/ucenje/srednja-skola/2");
    expect(srednjaLessonHref(1, "skupovi-i-operacije-sa-skupovima")).toBe(
      "/ucenje/srednja-skola/1/skupovi-i-operacije-sa-skupovima",
    );
    expect(srednjaQuizKey(2, "stepeni-sa-realnim-izloziocem")).toBe("s2/stepeni-sa-realnim-izloziocem");

    expect(getSrednjaYear(2)?.year).toBe(2);
    expect(getSrednjaYear(5)).toBeUndefined();
    expect(getSrednjaEntries(1)).toHaveLength(27);
    expect(getSrednjaEntries(99)).toEqual([]);

    const firstContext = getSrednjaLessonContext(1, "skupovi-i-operacije-sa-skupovima");
    expect(firstContext).toMatchObject({
      numberInYear: 1,
      indexInYear: 0,
      quizKey: "s1/skupovi-i-operacije-sa-skupovima",
      href: "/ucenje/srednja-skola/1/skupovi-i-operacije-sa-skupovima",
      previous: null,
      next: { lesson: { slug: "intervali-i-apsolutna-vrednost" } },
    });
    const lastContext = getSrednjaLessonContext(1, "trigonometrija-pravouglog-trougla");
    expect(lastContext?.numberInYear).toBe(27);
    expect(lastContext?.next).toBeNull();
    expect(lastContext?.previous?.lesson.slug).toBe("krug-uglovi-tetive-i-tangente");
    const year4First = getSrednjaLessonContext(4, "neodredjeni-integral-i-tablica");
    expect(year4First?.numberInYear).toBe(1);
    expect(year4First?.previous).toBeNull();
    const year4Last = getSrednjaLessonContext(4, "simulacije-pod-vremenom-i-analiza-gresaka");
    expect(year4Last?.numberInYear).toBe(18);
    expect(year4Last?.next).toBeNull();
    expect(getSrednjaLessonContext(1, "nepostojeca-lekcija")).toBeUndefined();
    expect(getSrednjaLessonContext(9, "skupovi-i-operacije-sa-skupovima")).toBeUndefined();
  });
});

describe("High-school progress in the shared local quiz store", () => {
  it("accepts s1–s4 keys, keeps best scores and rejects malformed keys", () => {
    let store = createEmptyGradivoStore();
    store = recordGradivoQuizResult(store, "s1/skupovi-i-operacije-sa-skupovima", 4, 5);
    expect(store.quiz["s1/skupovi-i-operacije-sa-skupovima"]).toEqual({ best: 4, attempts: 1 });
    store = recordGradivoQuizResult(store, "s1/skupovi-i-operacije-sa-skupovima", 5, 5);
    expect(store.quiz["s1/skupovi-i-operacije-sa-skupovima"]).toEqual({ best: 5, attempts: 2 });
    store = recordGradivoQuizResult(store, "s4/simulacije-pod-vremenom-i-analiza-gresaka", 3, 5);
    expect(store.quiz["s4/simulacije-pod-vremenom-i-analiza-gresaka"]).toEqual({ best: 3, attempts: 1 });

    const unchanged = recordGradivoQuizResult(store, "s5/nepostojeca", 1, 5);
    expect(unchanged).toBe(store);

    const parsed = parseGradivoStore(
      JSON.stringify({
        version: 1,
        read: ["s1/skupovi-i-operacije-sa-skupovima", "s5/bad", "bad key"],
        quiz: {
          "s1/skupovi-i-operacije-sa-skupovima": { best: 4, attempts: 2 },
          "s4/foo": { best: 5, attempts: 1 },
          "s5/foo": { best: 1, attempts: 1 },
          "s0/foo": { best: 1, attempts: 1 },
          "s1/BAD": { best: 1, attempts: 1 },
          "1/abc": { best: 3, attempts: 1 },
        },
      }),
    );
    expect(parsed).toEqual({
      version: 1,
      read: ["s1/skupovi-i-operacije-sa-skupovima"],
      quiz: {
        "s1/skupovi-i-operacije-sa-skupovima": { best: 4, attempts: 2 },
        "s4/foo": { best: 5, attempts: 1 },
        "1/abc": { best: 3, attempts: 1 },
      },
      practice: {},
    });
  });
});
