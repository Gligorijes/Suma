import { describe, expect, it } from "vitest";
import { checkAnswer, hasAnswerInput, sanitizeTypedAnswer } from "@/lib/engine/check-answer";
import { assertValidQuestion } from "@/lib/engine/generator";
import { gcd } from "@/lib/engine/fractions";
import { GRADIVO_QUIZ_PLANS } from "@/lib/gradivo/quiz/plans";
import {
  GRADIVO_PRACTICE_QUESTIONS_PER_LESSON,
  buildGradivoPracticePlan,
  generateGradivoPracticeQuiz,
  gradivoQuizQuestionCount,
} from "@/lib/gradivo/quiz/generator";
import {
  createEmptyGradivoStore,
  parseGradivoStore,
  recordGradivoPracticeResult,
  recordGradivoQuizResult,
} from "@/lib/gradivo/quiz/storage";
import {
  ALL_SREDNJA_LESSONS,
  SREDNJA_PRACTICE_BY_YEAR,
  SREDNJA_PRACTICE_ITEM_COUNT,
  getSrednjaPractice,
} from "@/lib/srednja";
import { SREDNJA_PRACTICE_QUESTIONS, buildSrednjaPracticeQuestions } from "@/lib/srednja/quiz";
import type { SrednjaQuizItem } from "@/lib/srednja/types";
import { buildUcenjeLevelMeta } from "./meta";
import { computeUcenjeStats } from "./progress";

function expectClean(value: string, id: string): void {
  expect(value.trim().length, `${id}: empty`).toBeGreaterThan(0);
  expect(value, `${id}: placeholder`).not.toMatch(/TODO|undefined|NaN|\uFFFD/);
  expect(value, `${id}: Cyrillic`).not.toMatch(/[\u0400-\u04FF]/);
  const opens = (value.match(/\[\[/g) ?? []).length;
  const closes = (value.match(/\]\]/g) ?? []).length;
  expect(opens, `${id}: unbalanced [[ ]]`).toBe(closes);
  const leftover = value.replace(/\[\[([^\]/]+)\/([^\]]+)\]\]/g, "");
  expect(leftover.includes("[[") || leftover.includes("]]"), `${id}: malformed fraction`).toBe(false);
}

function assertValidPracticeItem(item: SrednjaQuizItem, id: string): void {
  expectClean(item.prompt, `${id} prompt`);
  expectClean(item.explanation, `${id} explanation`);
  expect(item.explanation.trim().length, `${id} explanation`).toBeGreaterThan(20);
  expect(item.steps.length, `${id} steps`).toBeGreaterThanOrEqual(2);
  for (const step of item.steps) expectClean(step, `${id} step`);
  for (const option of item.options ?? []) expectClean(option, `${id} option`);
  if (item.options !== undefined) {
    expect(item.kind, `${id}: choice must not have kind`).toBeUndefined();
    expect(item.options).toHaveLength(4);
    expect(new Set(item.options).size, `${id}: duplicate options`).toBe(4);
    expect(item.options).toContain(item.answer);
  } else {
    expect(["integer", "decimal", "fraction"], `${id}: input kind`).toContain(item.kind);
    expect(item.answer).toBe(item.answer.trim());
    if (item.kind === "integer") {
      expect(item.answer).toMatch(/^-?\d+$/);
      expect(String(Number(item.answer))).toBe(item.answer);
    } else if (item.kind === "decimal") {
      expect(item.answer).toMatch(/^-?\d+(?:\.\d+)?$/);
      expect(String(Number(item.answer))).toBe(item.answer);
    } else {
      expect(item.answer).toMatch(/^-?\d+\/\d+$/);
      const [n, d] = item.answer.split("/").map(Number);
      expect(d).toBeGreaterThan(1);
      expect(gcd(Math.abs(n), d)).toBe(1);
      expect(n).not.toBe(0);
    }
  }
}

describe("10-question practice rounds — high school", () => {
  it("provides 5 extra practice items for every one of the 89 high-school lessons", () => {
    expect(SREDNJA_PRACTICE_ITEM_COUNT).toBe(89 * 5);
    expect(Object.keys(SREDNJA_PRACTICE_BY_YEAR)).toEqual(["1", "2", "3", "4"]);

    for (const year of [1, 2, 3, 4]) {
      const entries = ALL_SREDNJA_LESSONS.filter((entry) => entry.year.year === year);
      const bank = SREDNJA_PRACTICE_BY_YEAR[year];
      expect(Object.keys(bank)).toEqual(entries.map((entry) => entry.lesson.slug));
      for (const entry of entries) {
        const extra = entry.practice;
        expect(getSrednjaPractice(year, entry.lesson.slug)).toBe(extra);
        expect(extra, `${entry.quizKey}: practice count`).toHaveLength(5);
        const combined = [...entry.lesson.quiz, ...extra];
        expect(combined).toHaveLength(10);
        expect(new Set(combined.map((item) => item.prompt)).size, `${entry.quizKey}: duplicate prompts across quiz + practice`).toBe(10);
        let inputs = 0;
        let choices = 0;
        extra.forEach((item, index) => {
          assertValidPracticeItem(item, `${entry.quizKey} practice[${index}]`);
          if (item.options) choices++;
          else inputs++;
        });
        expect(inputs, `${entry.quizKey}: practice needs at least 2 input items`).toBeGreaterThanOrEqual(2);
        expect(choices, `${entry.quizKey}: practice needs at least 1 choice item`).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it("builds valid, shuffled, duplicate-free 10-question practice rounds across seeds", () => {
    const seeds = Array.from({ length: 4 }, (_, index) => index * 7919 + 31);
    let generated = 0;
    for (const entry of ALL_SREDNJA_LESSONS) {
      const items = [...entry.lesson.quiz, ...entry.practice];
      for (const seed of seeds) {
        const questions = buildSrednjaPracticeQuestions(entry.quizKey, items, seed);
        expect(questions).toHaveLength(SREDNJA_PRACTICE_QUESTIONS);
        expect(questions).toHaveLength(10);
        const signatures = questions.map(
          (question) => `${question.prompt}::${question.answer}::${[...(question.options ?? [])].sort().join(",")}`,
        );
        expect(new Set(signatures).size, `${entry.quizKey} seed ${seed} duplicate questions`).toBe(10);
        for (const [index, question] of questions.entries()) {
          expect(question.id).toBe(`${entry.quizKey}:${index}`);
          expect(question.templateId).toBe("srednja");
          expect(() => assertValidQuestion(question)).not.toThrow();
          expect(checkAnswer(question, question.answer), `${entry.quizKey}: canonical answer`).toBe(true);
          if (question.format === "choice") {
            expect(question.options).toHaveLength(4);
            for (const option of question.options!) {
              if (option !== question.answer) expect(checkAnswer(question, option)).toBe(false);
            }
          } else {
            expect(question.options).toBeUndefined();
            expect(hasAnswerInput(question, question.answer)).toBe(true);
            expect(sanitizeTypedAnswer(question, question.answer)).toBe(question.answer);
          }
          generated++;
        }
      }
    }
    expect(generated).toBe(89 * seeds.length * 10);
  }, 30_000);

  it("is deterministic for a seed, varies order, and rejects short practice pools", () => {
    const entry = ALL_SREDNJA_LESSONS[0];
    const items = [...entry.lesson.quiz, ...entry.practice];
    const first = buildSrednjaPracticeQuestions(entry.quizKey, items, 20261217);
    const second = buildSrednjaPracticeQuestions(entry.quizKey, items, 20261217);
    expect(first.map((q) => [q.id, q.prompt, q.answer, q.options])).toEqual(
      second.map((q) => [q.id, q.prompt, q.answer, q.options]),
    );
    const orders = new Set(
      Array.from({ length: 16 }, (_, index) =>
        JSON.stringify(
          buildSrednjaPracticeQuestions(entry.quizKey, items, index + 1).map(
            (q) => `${q.prompt}|${(q.options ?? []).join(",")}`,
          ),
        ),
      ),
    );
    expect(orders.size).toBeGreaterThan(6);
    expect(() => buildSrednjaPracticeQuestions("s1/short", items.slice(0, 9), 1)).toThrow(/at least 10 practice items/);
  });
});

describe("10-question practice rounds — Gradivo", () => {
  it("doubles every one of the 88 quiz plans into a 10-question practice plan", () => {
    const entries = Object.entries(GRADIVO_QUIZ_PLANS);
    expect(entries).toHaveLength(88);
    for (const [key, plan] of entries) {
      expect(gradivoQuizQuestionCount(plan), `${key} quiz plan`).toBe(5);
      const practicePlan = buildGradivoPracticePlan(plan);
      expect(gradivoQuizQuestionCount(practicePlan), `${key} practice plan`).toBe(GRADIVO_PRACTICE_QUESTIONS_PER_LESSON);
      expect(gradivoQuizQuestionCount(plan), `${key} original plan must not be mutated`).toBe(5);
      expect(practicePlan.templates).toHaveLength(plan.templates.length);
      for (const [index, item] of practicePlan.templates.entries()) {
        expect(item.template).toBe(plan.templates[index].template);
        expect(item.format).toBe(plan.templates[index].format);
        expect(item.count).toBe(plan.templates[index].count * 2);
      }
    }
  });

  it("generates valid, duplicate-free 10-question practice rounds with fresh numbers", () => {
    const seeds = Array.from({ length: 4 }, (_, index) => index * 7919 + 101);
    let generated = 0;
    for (const [key, plan] of Object.entries(GRADIVO_QUIZ_PLANS)) {
      for (const seed of seeds) {
        const questions = generateGradivoPracticeQuiz(plan, seed, key);
        expect(questions).toHaveLength(GRADIVO_PRACTICE_QUESTIONS_PER_LESSON);
        const signatures = questions.map(
          (question) => `${question.prompt}::${question.answer}::${[...(question.options ?? [])].sort().join(",")}`,
        );
        expect(new Set(signatures).size, `${key} seed ${seed} duplicate practice questions`).toBe(10);
        for (const [index, question] of questions.entries()) {
          expect(question.id).toBe(`${key}:${index}`);
          expect(() => assertValidQuestion(question)).not.toThrow();
          expect(question.steps!.length).toBeGreaterThanOrEqual(2);
          expect(checkAnswer(question, question.answer), `${key} seed ${seed}: canonical answer`).toBe(true);
          if (question.format === "choice") {
            for (const option of question.options!) {
              if (option !== question.answer) expect(checkAnswer(question, option)).toBe(false);
            }
          }
          generated++;
        }
      }
    }
    expect(generated).toBe(88 * seeds.length * 10);
  }, 30_000);

  it("is deterministic for a seed and varies numbers between seeds", () => {
    const plan = GRADIVO_QUIZ_PLANS["5/sabiranje-i-oduzimanje-razlomaka"];
    const first = generateGradivoPracticeQuiz(plan, 20261217, "practice");
    const second = generateGradivoPracticeQuiz(plan, 20261217, "practice");
    expect(first.map((q) => [q.id, q.prompt, q.answer, q.options])).toEqual(
      second.map((q) => [q.id, q.prompt, q.answer, q.options]),
    );
    const distinct = new Set(
      Array.from({ length: 12 }, (_, index) =>
        JSON.stringify(generateGradivoPracticeQuiz(plan, index + 1, "practice").map((q) => `${q.prompt}|${q.answer}`)),
      ),
    );
    expect(distinct.size).toBeGreaterThan(6);
  });
});

describe("Practice records stay separate from quiz progress", () => {
  it("stores practice best scores/attempts separately, sanitizes them, and keeps dashboard progress quiz-only", () => {
    let store = createEmptyGradivoStore();
    store = recordGradivoQuizResult(store, "5/stepeni", 4, 5);
    const afterQuiz = store;
    store = recordGradivoPracticeResult(store, "5/stepeni", 8, 10);
    expect(store.quiz["5/stepeni"]).toEqual({ best: 4, attempts: 1 });
    expect(store.practice["5/stepeni"]).toEqual({ best: 8, attempts: 1 });
    expect(afterQuiz.quiz["5/stepeni"]).toEqual({ best: 4, attempts: 1 });
    expect(afterQuiz.practice).toEqual({});

    store = recordGradivoPracticeResult(store, "5/stepeni", 10, 10);
    store = recordGradivoPracticeResult(store, "5/stepeni", 2, 10);
    expect(store.practice["5/stepeni"]).toEqual({ best: 10, attempts: 3 });
    expect(store.quiz["5/stepeni"]).toEqual({ best: 4, attempts: 1 });

    store = recordGradivoPracticeResult(store, "s1/skupovi-i-operacije-sa-skupovima", 7, 10);
    expect(store.practice["s1/skupovi-i-operacije-sa-skupovima"]).toEqual({ best: 7, attempts: 1 });
    expect(store.quiz["s1/skupovi-i-operacije-sa-skupovima"]).toBeUndefined();
    expect(recordGradivoPracticeResult(store, "s5/bad", 5, 10)).toBe(store);
    expect(recordGradivoPracticeResult(store, "bad key", 5, 10)).toBe(store);

    // Backward compatible parse: old JSON without `practice` gets an empty map.
    const oldParsed = parseGradivoStore(
      JSON.stringify({
        version: 1,
        read: [],
        quiz: { "5/stepeni": { best: 4, attempts: 2 } },
      }),
    );
    expect(oldParsed.quiz["5/stepeni"]).toEqual({ best: 4, attempts: 2 });
    expect(oldParsed.practice).toEqual({});

    const parsed = parseGradivoStore(
      JSON.stringify({
        version: 1,
        read: [],
        quiz: { "5/stepeni": { best: 4, attempts: 2 } },
        practice: {
          "5/stepeni": { best: 9, attempts: 3 },
          "s1/foo": { best: 10, attempts: 1 },
          "s5/foo": { best: 10, attempts: 1 },
          "bad key": { best: 1, attempts: 1 },
          "5/krug": { best: -1, attempts: 1 },
          "5/vreme": { best: 3.5, attempts: 1 },
        },
      }),
    );
    expect(parsed.practice).toEqual({
      "5/stepeni": { best: 9, attempts: 3 },
      "s1/foo": { best: 10, attempts: 1 },
    });
    expect(parsed.quiz).toEqual({ "5/stepeni": { best: 4, attempts: 2 } });

    // Only practice activity must never count as completed/progress on the dashboard.
    let practiceOnly = createEmptyGradivoStore();
    practiceOnly = recordGradivoPracticeResult(practiceOnly, "1/odnosi-u-prostoru", 10, 10);
    practiceOnly = recordGradivoPracticeResult(practiceOnly, "s1/skupovi-i-operacije-sa-skupovima", 9, 10);
    const meta = buildUcenjeLevelMeta();
    const stats = computeUcenjeStats(meta, practiceOnly);
    expect(stats.completed).toBe(0);
    expect(stats.attempts).toBe(0);
    expect(stats.averageBest).toBeNull();
    expect(stats.nextLesson?.quizKey).toBe("1/odnosi-u-prostoru");

    // A completed quiz (even with 0 correct) counts, while practice still does not add attempts.
    const withQuiz = recordGradivoQuizResult(practiceOnly, "1/odnosi-u-prostoru", 0, 5);
    const statsWithQuiz = computeUcenjeStats(meta, withQuiz);
    expect(statsWithQuiz.completed).toBe(1);
    expect(statsWithQuiz.attempts).toBe(1);
    expect(statsWithQuiz.nextLesson?.quizKey).toBe("1/skupovi");
  });
});
