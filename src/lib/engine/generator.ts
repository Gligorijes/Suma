import type { LessonDef, LessonPlanItem } from "@/lib/courses";
import { createRandomSeed, Rng } from "./rng";
import { templates } from "./templates";
import type { Question, QuestionDraft, QuestionFormat } from "./types";

interface PlannedSlot {
  template: string;
  format: QuestionFormat;
}

/** Expand a lesson blueprint into a shuffled list of question slots. */
export function planSlots(plan: LessonDef["plan"], rng: Rng): PlannedSlot[] {
  const slots: PlannedSlot[] = [];
  for (const item of plan) {
    for (let i = 0; i < item.count; i++) {
      slots.push({ template: item.template, format: item.format });
    }
  }
  return rng.shuffle(slots);
}

/** Fail loudly if a template ever produces a malformed question. */
export function assertValidQuestion(question: Question): Question {
  if (!question.prompt.trim()) throw new Error(`Question ${question.id} has no prompt`);
  if (!question.explanation.trim()) throw new Error(`Question ${question.id} has no explanation`);
  if (!question.answer.trim()) throw new Error(`Question ${question.id} has no answer`);
  if (question.steps) {
    if (question.steps.length < 2) {
      throw new Error(`Question ${question.id} must have at least two steps when steps are provided`);
    }
    if (question.steps.some((step) => !step.trim())) {
      throw new Error(`Question ${question.id} has an empty step`);
    }
  }

  if (question.format === "choice") {
    if (question.answerKind !== "choice") {
      throw new Error(`Choice question ${question.id} must use answerKind "choice"`);
    }
    if (!question.options || question.options.length < 2) {
      throw new Error(`Choice question ${question.id} needs at least two options`);
    }
    if (new Set(question.options).size !== question.options.length) {
      throw new Error(`Choice question ${question.id} has duplicate options: ${question.options.join(", ")}`);
    }
    if (!question.options.includes(question.answer)) {
      throw new Error(
        `Choice question ${question.id} is missing its answer ${question.answer} in [${question.options.join(", ")}]`,
      );
    }
  } else {
    if (question.answerKind === "choice") {
      throw new Error(`Input question ${question.id} cannot use answerKind "choice"`);
    }
    if (question.options) {
      throw new Error(`Input question ${question.id} should not include options`);
    }
  }
  return question;
}

/**
 * Build a complete 10-question lesson from templates, fresh numbers and all.
 * The same seed always yields the same lesson, which keeps tests deterministic.
 */
export function generateLessonQuestions(
  lesson: LessonDef,
  seed: number = createRandomSeed(),
): Question[] {
  const rng = new Rng(seed);
  const slots = planSlots(lesson.plan, rng);
  const questions: Question[] = [];
  const seen = new Set<string>();

  for (let index = 0; index < slots.length; index++) {
    const slot = slots[index];
    const template = templates[slot.template];
    if (!template) {
      throw new Error(`Lesson ${lesson.id} references unknown template "${slot.template}"`);
    }
    if (!template.formats.includes(slot.format)) {
      throw new Error(
        `Template "${slot.template}" cannot build a ${slot.format} question (lesson ${lesson.id})`,
      );
    }

    let draft: QuestionDraft | undefined;
    let key = "";
    for (let attempt = 0; attempt < 80; attempt++) {
      const candidate = template.build(rng, slot.format);
      const candidateKey = `${candidate.prompt}::${candidate.answer}::${[...(candidate.options ?? [])].sort().join(",")}`;
      if (!seen.has(candidateKey)) {
        draft = candidate;
        key = candidateKey;
        break;
      }
    }
    if (!draft) {
      throw new Error(
        `Template "${slot.template}" kept generating duplicates in lesson ${lesson.id}`,
      );
    }
    seen.add(key);

    questions.push(
      assertValidQuestion({
        ...draft,
        id: `${lesson.id}:${index}`,
        templateId: template.id,
        skillId: template.skillId,
      }),
    );
  }

  return questions;
}

/** Unique skill ids touched by a lesson plan, in blueprint order. */
export function getSkillIdsForPlan(plan: LessonPlanItem[]): string[] {
  const seen: string[] = [];
  for (const item of plan) {
    const skillId = templates[item.template]?.skillId;
    if (skillId && !seen.includes(skillId)) seen.push(skillId);
  }
  return seen;
}

/** Build one question from a specific template. Used by the adaptive check-up. */
export function generateTemplateQuestion(
  templateId: string,
  format: QuestionFormat,
  seed: number,
  idPrefix = "probe",
): Question {
  const template = templates[templateId];
  if (!template) throw new Error(`Unknown template "${templateId}"`);
  if (!template.formats.includes(format)) {
    throw new Error(`Template "${templateId}" cannot build a ${format} question`);
  }
  const rng = new Rng(seed);
  const draft = template.build(rng, format);
  return assertValidQuestion({
    ...draft,
    id: `${idPrefix}:${templateId}`,
    templateId: template.id,
    skillId: template.skillId,
  });
}

/** A single multiple-choice question for the interactive demo on the home page. */
export function generateDemoQuestion(seed: number = createRandomSeed()): Question {
  const rng = new Rng(seed);
  const choices = ["addTwoDigit", "timesTable", "addLike", "fractionOfAmount"] as const;
  const template = templates[rng.pick(choices)];
  const draft = template.build(rng, "choice");
  return assertValidQuestion({
    ...draft,
    id: "demo:0",
    templateId: template.id,
    skillId: template.skillId,
  });
}
