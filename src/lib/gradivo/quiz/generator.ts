import { assertValidQuestion } from "@/lib/engine/generator";
import { createRandomSeed, Rng } from "@/lib/engine/rng";
import type { Question, QuestionDraft, QuestionFormat } from "@/lib/engine/types";
import { GRADIVO_QUIZ_PLANS } from "./plans";
import { gradivoQuizTemplates } from "./templates";
import type { GradivoQuizPlan } from "./types";

/** Every Gradivo lesson quiz has this many questions (see plans.ts). */
export const GRADIVO_QUIZ_QUESTIONS_PER_LESSON = 5;

/** Every Gradivo practice round has twice as many questions as the quiz. */
export const GRADIVO_PRACTICE_QUESTIONS_PER_LESSON = 10;

export function gradivoQuizKey(grade: number, slug: string): string {
  return `${grade}/${slug}`;
}

/**
 * Double a lesson's quiz blueprint into a 10-question practice blueprint.
 * The generator re-rolls duplicates, so every round still has 10 distinct
 * questions with fresh numbers.
 */
export function buildGradivoPracticePlan(plan: GradivoQuizPlan): GradivoQuizPlan {
  return {
    templates: plan.templates.map((item) => ({ ...item, count: item.count * 2 })),
  };
}

export function getGradivoQuizPlan(grade: number, slug: string): GradivoQuizPlan | undefined {
  return GRADIVO_QUIZ_PLANS[gradivoQuizKey(grade, slug)];
}

export function gradivoQuizQuestionCount(plan: GradivoQuizPlan): number {
  return plan.templates.reduce((sum, item) => sum + item.count, 0);
}

interface PlannedSlot {
  template: string;
  format: QuestionFormat;
}

/** Expand a quiz plan into a shuffled list of question slots. */
export function planGradivoQuizSlots(plan: GradivoQuizPlan, rng: Rng): PlannedSlot[] {
  const slots: PlannedSlot[] = [];
  for (const item of plan.templates) {
    for (let i = 0; i < item.count; i++) {
      slots.push({ template: item.template, format: item.format });
    }
  }
  return rng.shuffle(slots);
}

function questionSignature(candidate: QuestionDraft): string {
  return `${candidate.prompt}::${candidate.answer}::${[...(candidate.options ?? [])].sort().join(",")}`;
}

/**
 * Build a fresh, duplicate-free Gradivo quiz from a lesson plan. The same seed
 * always produces the same quiz (deterministic tests); the browser passes a
 * new random seed for every attempt.
 */
export function generateGradivoQuiz(
  plan: GradivoQuizPlan,
  seed: number = createRandomSeed(),
  idPrefix = "gradivo",
): Question[] {
  const rng = new Rng(seed);
  const slots = planGradivoQuizSlots(plan, rng);
  if (slots.length === 0) throw new Error("Cannot build an empty Gradivo quiz plan");

  const questions: Question[] = [];
  const seen = new Set<string>();

  for (let index = 0; index < slots.length; index++) {
    const slot = slots[index];
    const template = gradivoQuizTemplates[slot.template];
    if (!template) {
      throw new Error(`Gradivo quiz references unknown template "${slot.template}"`);
    }
    if (!template.formats.includes(slot.format)) {
      throw new Error(`Gradivo template "${slot.template}" cannot build a ${slot.format} question`);
    }

    let draft: QuestionDraft | undefined;
    let signature = "";
    for (let attempt = 0; attempt < 120; attempt++) {
      const candidate = template.build(rng, slot.format);
      if (!candidate.steps || candidate.steps.length < 2) {
        throw new Error(`Gradivo template "${slot.template}" must return at least two steps`);
      }
      const candidateSignature = questionSignature(candidate);
      if (!seen.has(candidateSignature)) {
        draft = candidate;
        signature = candidateSignature;
        break;
      }
    }
    if (!draft) {
      throw new Error(`Gradivo template "${slot.template}" kept generating duplicate questions`);
    }
    seen.add(signature);

    questions.push(
      assertValidQuestion({
        ...draft,
        id: `${idPrefix}:${index}`,
        templateId: template.id,
      }),
    );
  }

  return questions;
}

/** Build a fresh 10-question practice round for a Gradivo lesson. */
export function generateGradivoPracticeQuiz(
  plan: GradivoQuizPlan,
  seed: number = createRandomSeed(),
  idPrefix = "gradivo-practice",
): Question[] {
  return generateGradivoQuiz(buildGradivoPracticePlan(plan), seed, idPrefix);
}

/** One question from a specific Gradivo template. Handy for tests and probes. */
export function generateGradivoTemplateQuestion(
  templateId: string,
  format: QuestionFormat,
  seed: number,
  idPrefix = "probe",
): Question {
  const template = gradivoQuizTemplates[templateId];
  if (!template) throw new Error(`Unknown Gradivo template "${templateId}"`);
  if (!template.formats.includes(format)) {
    throw new Error(`Gradivo template "${templateId}" cannot build a ${format} question`);
  }
  const rng = new Rng(seed);
  const draft = template.build(rng, format);
  return assertValidQuestion({
    ...draft,
    id: `${idPrefix}:${templateId}`,
    templateId: template.id,
  });
}
