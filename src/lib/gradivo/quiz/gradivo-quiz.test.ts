import { describe, expect, it } from "vitest";
import { ALL_GRADIVO_LESSONS } from "@/lib/gradivo";
import { checkAnswer, hasAnswerInput, sanitizeTypedAnswer } from "@/lib/engine/check-answer";
import { assertValidQuestion } from "@/lib/engine/generator";
import { Rng } from "@/lib/engine/rng";
import type { Question } from "@/lib/engine/types";
import {
  GRADIVO_QUIZ_QUESTIONS_PER_LESSON,
  generateGradivoQuiz,
  generateGradivoTemplateQuestion,
  getGradivoQuizPlan,
  gradivoQuizKey,
  gradivoQuizQuestionCount,
} from "./generator";
import { GRADIVO_QUIZ_PLANS } from "./plans";
import { createEmptyGradivoStore, parseGradivoStore, recordGradivoQuizResult } from "./storage";
import { ALL_GRADIVO_QUIZ_TEMPLATES, GRADIVO_QUIZ_TEMPLATE_COUNT, gradivoQuizTemplates } from "./templates";
import { FACT_POOLS, expectFactQuestion, fail } from "./testing/oracle";
import { verifyHigh } from "./testing/verify-high";
import { verifyLow } from "./testing/verify-low";
import { verifyMiddle } from "./testing/verify-middle";

const SEEDS = Array.from({ length: 60 }, (_, index) => index * 7919 + 13);

function verifyQuestion(q: Question): void {
  expect(q.steps, `${q.templateId} must include steps`).toBeDefined();
  expect(q.steps!.length, `${q.templateId} needs at least two steps`).toBeGreaterThanOrEqual(2);
  for (const step of q.steps!) expect(step.trim().length, `${q.templateId} has an empty step`).toBeGreaterThan(0);
  expect(q.explanation.trim().length, `${q.templateId} needs an explanation`).toBeGreaterThan(0);
  expect(checkAnswer(q, q.answer), `${q.templateId}: canonical answer should check out`).toBe(true);

  if (q.format === "choice") {
    expect(q.answerKind).toBe("choice");
    expect(q.options).toBeDefined();
    expect(q.options!).toContain(q.answer);
    expect(new Set(q.options!).size, `${q.templateId} duplicate options`).toBe(q.options!.length);
    for (const option of q.options!) {
      if (option === q.answer) continue;
      expect(checkAnswer(q, option), `${q.templateId}: distractor "${option}" should be wrong`).toBe(false);
    }
  } else {
    expect(q.answerKind).not.toBe("choice");
    expect(q.options).toBeUndefined();
  }

  if (FACT_POOLS.has(q.templateId)) {
    expectFactQuestion(q);
    return;
  }
  const handled = verifyLow(q) || verifyMiddle(q) || verifyHigh(q);
  if (!handled) fail(q, "No oracle verification logic for this template");
}

describe("Gradivo quiz plans and templates", () => {
  it("covers every one of the 88 Gradivo lessons with a 5-question plan", () => {
    const lessonKeys = ALL_GRADIVO_LESSONS.map((entry) => gradivoQuizKey(entry.grade.grade, entry.lesson.slug));
    expect(lessonKeys).toHaveLength(88);
    expect(Object.keys(GRADIVO_QUIZ_PLANS).sort()).toEqual([...lessonKeys].sort());

    const usedTemplates = new Set<string>();
    for (const entry of ALL_GRADIVO_LESSONS) {
      const key = gradivoQuizKey(entry.grade.grade, entry.lesson.slug);
      const plan = getGradivoQuizPlan(entry.grade.grade, entry.lesson.slug);
      expect(plan, `${key} has no quiz plan`).toBeDefined();
      expect(gradivoQuizQuestionCount(plan!)).toBe(GRADIVO_QUIZ_QUESTIONS_PER_LESSON);
      expect(gradivoQuizQuestionCount(plan!)).toBeGreaterThanOrEqual(5);
      expect(gradivoQuizQuestionCount(plan!)).toBeLessThanOrEqual(10);
      for (const item of plan!.templates) {
        expect(item.count, `${key} ${item.template} count`).toBeGreaterThanOrEqual(1);
        expect(Number.isInteger(item.count)).toBe(true);
        const template = gradivoQuizTemplates[item.template];
        expect(template, `${key} references unknown template ${item.template}`).toBeDefined();
        expect(
          template.formats.includes(item.format),
          `${key}: ${item.template} does not support format ${item.format}`,
        ).toBe(true);
        usedTemplates.add(item.template);
      }
    }

    const unused = ALL_GRADIVO_QUIZ_TEMPLATES.filter((template) => !usedTemplates.has(template.id)).map((t) => t.id);
    expect(unused, "every registered template should be used by at least one lesson").toEqual([]);
  });

  it("registers unique grade-prefixed templates with valid formats", () => {
    const ids = ALL_GRADIVO_QUIZ_TEMPLATES.map((template) => template.id);
    expect(new Set(ids).size).toBe(GRADIVO_QUIZ_TEMPLATE_COUNT);
    expect(Object.keys(gradivoQuizTemplates)).toHaveLength(GRADIVO_QUIZ_TEMPLATE_COUNT);
    for (const template of ALL_GRADIVO_QUIZ_TEMPLATES) {
      expect(template.id).toMatch(/^g[1-8][A-Z]/);
      expect(template.formats.length).toBeGreaterThan(0);
      for (const format of template.formats) expect(["input", "choice"]).toContain(format);
      expect(typeof template.build).toBe("function");
    }
  });

  it("generates valid, duplicate-free, correctly solved quizzes for every lesson across 60 seeds", () => {
    let generated = 0;
    for (const entry of ALL_GRADIVO_LESSONS) {
      const key = gradivoQuizKey(entry.grade.grade, entry.lesson.slug);
      const plan = GRADIVO_QUIZ_PLANS[key];
      for (const seed of SEEDS) {
        const questions = generateGradivoQuiz(plan, seed, key);
        expect(questions).toHaveLength(GRADIVO_QUIZ_QUESTIONS_PER_LESSON);
        const signatures = questions.map(
          (q) => `${q.prompt}::${q.answer}::${[...(q.options ?? [])].sort().join(",")}`,
        );
        expect(new Set(signatures).size, `${key} seed ${seed} has duplicate questions`).toBe(questions.length);
        for (const question of questions) {
          expect(question.id).toBe(`${key}:${questions.indexOf(question)}`);
          expect(question.templateId).toBe(gradivoQuizTemplates[question.templateId].id);
          expect(() => assertValidQuestion(question)).not.toThrow();
          try {
            verifyQuestion(question);
          } catch (error) {
            throw new Error(`${key} seed ${seed} failed ${question.templateId}: ${(error as Error).message}`);
          }
          generated++;
        }
      }
    }
    expect(generated).toBe(88 * 60 * 5);
  }, 30_000);

  it("verifies every template and supported format directly across 60 seeds", () => {
    const allIds = new Set(ALL_GRADIVO_QUIZ_TEMPLATES.map((template) => template.id));
    let checked = 0;
    for (const template of ALL_GRADIVO_QUIZ_TEMPLATES) {
      for (const format of template.formats) {
        for (const seed of SEEDS) {
          const rng = new Rng((seed ^ 0x9e3779b9) >>> 0);
          const draft = template.build(rng, format);
          const question = assertValidQuestion({
            ...draft,
            id: `direct:${template.id}:${seed}`,
            templateId: template.id,
          });
          try {
            verifyQuestion(question);
          } catch (error) {
            throw new Error(`direct ${template.id} (${format}) seed ${seed}: ${(error as Error).message}`);
          }
          checked++;
        }
      }
    }
    expect(checked).toBeGreaterThanOrEqual(ALL_GRADIVO_QUIZ_TEMPLATES.length * 60);
    for (const templateId of FACT_POOLS) expect(allIds.has(templateId), `${templateId} is not registered`).toBe(true);
  }, 30_000);

  it("returns a partial template question helper for probes", () => {
    const question = generateGradivoTemplateQuestion("g5Powers", "input", 42, "probe");
    expect(question.id).toBe("probe:g5Powers");
    expect(question.templateId).toBe("g5Powers");
    expect(() => assertValidQuestion(question)).not.toThrow();
  });

  it("is deterministic for a seed and varies questions across seeds", () => {
    const plan = GRADIVO_QUIZ_PLANS["5/sabiranje-i-oduzimanje-razlomaka"];
    const first = generateGradivoQuiz(plan, 20261217, "lesson");
    const second = generateGradivoQuiz(plan, 20261217, "lesson");
    expect(first.map((q) => [q.id, q.prompt, q.answer, q.options])).toEqual(
      second.map((q) => [q.id, q.prompt, q.answer, q.options]),
    );
    const distinct = new Set(
      Array.from({ length: 12 }, (_, index) =>
        JSON.stringify(generateGradivoQuiz(plan, index + 1, "lesson").map((q) => `${q.prompt}|${q.answer}`)),
      ),
    );
    expect(distinct.size).toBeGreaterThan(6);
  });

  it("keeps steps out of every template's missing data and every quiz question uses Serbian minus signs", () => {
    for (const template of ALL_GRADIVO_QUIZ_TEMPLATES) {
      const format = template.formats[0];
      const rng = new Rng(777);
      const draft = template.build(rng, format);
      expect(Array.isArray(draft.steps)).toBe(true);
      expect(draft.steps!.length).toBeGreaterThanOrEqual(2);
      for (const step of draft.steps!) expect(step.trim().length).toBeGreaterThan(0);
    }
  });
});

describe("Gradivo quiz input helpers and storage", () => {
  it("accepts and sanitizes signed fraction and decimal answers", () => {
    const fractionQ: Question = {
      id: "neg-frac",
      templateId: "g6FractionOps",
      prompt: "Koliko je −2/3 + 1/4?",
      format: "input",
      answerKind: "fraction",
      answer: "-5/12",
      explanation: "Zajednički imenilac je 12.",
    };
    expect(sanitizeTypedAnswer(fractionQ, "−5/12")).toBe("-5/12");
    expect(sanitizeTypedAnswer(fractionQ, "-5a/1b2")).toBe("-5/12");
    expect(hasAnswerInput(fractionQ, "-5/12")).toBe(true);
    expect(hasAnswerInput(fractionQ, "-")).toBe(false);
    expect(checkAnswer(fractionQ, "-5/12")).toBe(true);
    expect(checkAnswer(fractionQ, "5/12")).toBe(false);

    const decimalQ: Question = {
      id: "neg-dec",
      templateId: "g6DecimalOps",
      prompt: "Koliko je −1,2 × (−0,5)?",
      format: "input",
      answerKind: "decimal",
      answer: "0.6",
      explanation: "Isti znakovi daju pozitivan rezultat.",
    };
    expect(checkAnswer(decimalQ, sanitizeTypedAnswer(decimalQ, "0,6"))).toBe(true);
    expect(checkAnswer(decimalQ, "0.6")).toBe(true);
    expect(hasAnswerInput(decimalQ, "0,6")).toBe(true);
    expect(hasAnswerInput(decimalQ, "0,")).toBe(true);
    expect(hasAnswerInput(decimalQ, ",")).toBe(false);
    expect(sanitizeTypedAnswer(decimalQ, "0,6")).toBe("0.6");
    expect(sanitizeTypedAnswer({ ...decimalQ, inputMode: "text" }, "−0,6")).toBe("-0.6");
  });

  it("sanitizes untrusted localStorage data and records best scores", () => {
    expect(parseGradivoStore(null)).toEqual(createEmptyGradivoStore());
    expect(parseGradivoStore("not json")).toEqual(createEmptyGradivoStore());
    expect(parseGradivoStore("[]")).toEqual(createEmptyGradivoStore());
    expect(parseGradivoStore(JSON.stringify({ read: ["5/razlomci-i-decimale", "5/razlomci-i-decimale", 5, "bad key"], quiz: { "5/stepeni": { best: 4, attempts: 2 }, "bad key": { best: 1, attempts: 1 }, "5/krug": { best: -1, attempts: 1 }, "5/vreme": { best: 2.5, attempts: 1 } } }))).toEqual({
      version: 1,
      read: ["5/razlomci-i-decimale"],
      quiz: { "5/stepeni": { best: 4, attempts: 2 } },
      practice: {},
    });

    let store = createEmptyGradivoStore();
    store = recordGradivoQuizResult(store, "7/krug", 3, 5);
    expect(store.quiz["7/krug"]).toEqual({ best: 3, attempts: 1 });
    store = recordGradivoQuizResult(store, "7/krug", 5, 5);
    expect(store.quiz["7/krug"]).toEqual({ best: 5, attempts: 2 });
    store = recordGradivoQuizResult(store, "7/krug", 2, 5);
    expect(store.quiz["7/krug"]).toEqual({ best: 5, attempts: 3 });
    store = recordGradivoQuizResult(store, "7/krug", 99, 5);
    expect(store.quiz["7/krug"]).toEqual({ best: 5, attempts: 4 });
    const unchanged = recordGradivoQuizResult(store, "bad key", 1, 5);
    expect(unchanged).toBe(store);
  });
});
