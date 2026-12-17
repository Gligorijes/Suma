import { checkAnswer } from "@/lib/engine/check-answer";
import { generateTemplateQuestion } from "@/lib/engine/generator";
import type { Question, QuestionFormat } from "@/lib/engine/types";
import { SKILL_MAP, getRootGaps, type SkillDef } from "@/lib/skills";

/**
 * Adaptive "Calculus-ready" check-up.
 *
 * It starts with two gateway limit questions. A correct answer implies the
 * upstream algebra is solid enough, so we move on. A miss branches to the
 * algebra skill that the limit actually depends on—for example, a missed
 * limit-by-factoring question probes "factor a difference of squares" first,
 * then "simplify rational expressions" if factoring was fine. Every path ends
 * with two quick foundation probes so the summary is useful even for strong
 * students.
 */

interface StepNext {
  correct: string | null;
  wrong: string | null;
}

export interface CheckupStepDef {
  skillId: string;
  templateId: string;
  format: QuestionFormat;
  /** Short name shown in the feedback/progress UI. */
  label: string;
  next: StepNext;
}

export const CHECKUP_START_STEP = "limit-factor";

export const CHECKUP_STEPS: Readonly<Record<string, CheckupStepDef>> = {
  "limit-factor": {
    skillId: "calc.limit.factor",
    templateId: "limitFactorDiffSquares",
    format: "input",
    label: "Limit by factoring",
    next: { correct: "limit-rationalize", wrong: "probe-diff-squares" },
  },
  "probe-diff-squares": {
    skillId: "alg.factor.diff-squares",
    templateId: "factorDiffSquares",
    format: "choice",
    label: "Factor a difference of squares",
    next: { correct: "probe-rational-simplify", wrong: "limit-rationalize" },
  },
  "probe-rational-simplify": {
    skillId: "alg.rational.simplify",
    templateId: "rationalSimplifyDiffSquares",
    format: "choice",
    label: "Simplify a rational expression",
    next: { correct: "limit-rationalize", wrong: "limit-rationalize" },
  },
  "limit-rationalize": {
    skillId: "calc.limit.rationalize",
    templateId: "limitByRationalizing",
    format: "input",
    label: "Limit with a conjugate",
    next: { correct: "probe-fraction-add", wrong: "probe-rationalize" },
  },
  "probe-rationalize": {
    skillId: "alg.radical.rationalize",
    templateId: "rationalizeDenominator",
    format: "choice",
    label: "Rationalize a denominator",
    next: { correct: "probe-conjugate", wrong: "probe-radical-simplify" },
  },
  "probe-conjugate": {
    skillId: "alg.special-products",
    templateId: "conjugateProduct",
    format: "input",
    label: "Multiply radical conjugates",
    next: { correct: "probe-fraction-add", wrong: "probe-fraction-add" },
  },
  "probe-radical-simplify": {
    skillId: "alg.radical.simplify",
    templateId: "squareRootSimplify",
    format: "choice",
    label: "Simplify a square root",
    next: { correct: "probe-fraction-add", wrong: "probe-fraction-add" },
  },
  "probe-fraction-add": {
    skillId: "frac.add-subtract",
    templateId: "addLike",
    format: "input",
    label: "Add fractions",
    next: { correct: "probe-order-ops", wrong: "probe-order-ops" },
  },
  "probe-order-ops": {
    skillId: "arith.order-of-operations",
    templateId: "addThenMultiply",
    format: "input",
    label: "Order of operations",
    next: { correct: null, wrong: null },
  },
};

export interface CheckupRecord {
  stepId: string;
  stepLabel: string;
  skillId: string;
  prompt: string;
  /** What the learner chose or typed. Empty when skipped. */
  answer: string;
  correctAnswer: string;
  explanation: string;
  correct: boolean;
  skipped: boolean;
}

export interface CheckupState {
  seed: number;
  status: "question" | "feedback" | "complete";
  current: { stepId: string; question: Question } | null;
  feedback: { record: CheckupRecord; nextStepId: string | null } | null;
  records: CheckupRecord[];
  /** How many questions have been generated so far (including the current one). */
  asked: number;
}

function deriveSeed(seed: number, index: number): number {
  return (seed + Math.imul(index + 1, 0x9e3779b1)) >>> 0;
}

function buildStep(
  stepId: string,
  seed: number,
  index: number,
): { stepId: string; question: Question } {
  const step = CHECKUP_STEPS[stepId];
  if (!step) throw new Error(`Unknown check-up step "${stepId}"`);
  return {
    stepId,
    question: generateTemplateQuestion(
      step.templateId,
      step.format,
      deriveSeed(seed, index),
      `checkup-${stepId}`,
    ),
  };
}

export function createCheckupSession(seed: number): CheckupState {
  const current = buildStep(CHECKUP_START_STEP, seed, 0);
  return {
    seed: seed >>> 0,
    status: "question",
    current,
    feedback: null,
    records: [],
    asked: 1,
  };
}

export function checkupQuestionCount(state: CheckupState): number {
  return state.records.length;
}

/**
 * Submit an answer. Pass `null` to skip ("I don't know yet"): a skip counts as
 * a gap for diagnosis, just like a miss, and still shows the explanation.
 */
export function submitCheckupAnswer(
  state: CheckupState,
  raw: string | null,
): { state: CheckupState; record: CheckupRecord | null } {
  if (state.status !== "question" || !state.current) {
    return { state, record: null };
  }
  const step = CHECKUP_STEPS[state.current.stepId];
  if (!step) return { state, record: null };

  const skipped = raw === null || raw.trim() === "";
  const correct = !skipped && checkAnswer(state.current.question, raw as string);
  const record: CheckupRecord = {
    stepId: state.current.stepId,
    stepLabel: step.label,
    skillId: step.skillId,
    prompt: state.current.question.prompt,
    answer: skipped ? "" : (raw as string).trim(),
    correctAnswer: state.current.question.answer,
    explanation: state.current.question.explanation,
    correct,
    skipped,
  };
  const nextStepId = correct ? step.next.correct : step.next.wrong;

  return {
    state: {
      ...state,
      status: "feedback",
      feedback: { record, nextStepId },
      records: [...state.records, record],
    },
    record,
  };
}

export function advanceCheckup(state: CheckupState): CheckupState {
  if (state.status !== "feedback" || !state.feedback) return state;
  const nextStepId = state.feedback.nextStepId;
  if (!nextStepId) {
    return { ...state, status: "complete", current: null, feedback: null };
  }
  const current = buildStep(nextStepId, state.seed, state.asked);
  return {
    ...state,
    status: "question",
    current,
    feedback: null,
    asked: state.asked + 1,
  };
}

export interface CheckupResult {
  skill: SkillDef;
  record: CheckupRecord;
}

export interface CheckupSummary {
  results: CheckupResult[];
  /** Every checked skill that came back as a miss/skip. */
  gapSkillIds: string[];
  /** Deepest gaps only: downstream gaps whose cause is another gap are dropped. */
  rootGapSkillIds: string[];
  /** Primary lessons to review for the root gaps, de-duplicated and in graph order. */
  recommendedLessonIds: string[];
  strongSkillIds: string[];
  /** Gateway limit verdicts, if they were reached (they always are in a complete check-up). */
  gateway: {
    factor: CheckupResult | null;
    rationalize: CheckupResult | null;
  };
  allCheckedStrong: boolean;
}

export function summarizeCheckup(records: readonly CheckupRecord[]): CheckupSummary {
  const results: CheckupResult[] = [];
  const seenSkills = new Set<string>();
  for (const record of records) {
    const skill = SKILL_MAP[record.skillId];
    if (!skill || seenSkills.has(skill.id)) continue;
    seenSkills.add(skill.id);
    results.push({ skill, record });
  }

  const gapSkillIds = results.filter((item) => !item.record.correct).map((item) => item.skill.id);
  const rootGapSkillIds = getRootGaps(gapSkillIds);
  const recommendedLessonIds: string[] = [];
  for (const skillId of rootGapSkillIds) {
    const lessonId = SKILL_MAP[skillId]?.lessonId;
    if (lessonId && !recommendedLessonIds.includes(lessonId)) {
      recommendedLessonIds.push(lessonId);
    }
  }

  const findGateway = (skillId: string) =>
    results.find((item) => item.skill.id === skillId) ?? null;

  return {
    results,
    gapSkillIds,
    rootGapSkillIds,
    recommendedLessonIds,
    strongSkillIds: results.filter((item) => item.record.correct).map((item) => item.skill.id),
    gateway: {
      factor: findGateway("calc.limit.factor"),
      rationalize: findGateway("calc.limit.rationalize"),
    },
    allCheckedStrong: results.length > 0 && results.every((item) => item.record.correct),
  };
}

/** Friendly human sentence for the most important root cause. */
export function describeRootGap(skillId: string): string {
  switch (skillId) {
    case "alg.factor.diff-squares":
      return "Factoring a difference of squares";
    case "alg.rational.simplify":
      return "Simplifying rational expressions";
    case "alg.radical.rationalize":
      return "Rationalizing a denominator";
    case "alg.special-products":
      return "Multiplying conjugates";
    case "alg.radical.simplify":
      return "Simplifying square roots";
    case "frac.add-subtract":
      return "Adding and subtracting fractions";
    case "arith.order-of-operations":
      return "Order of operations";
    case "calc.limit.factor":
      return "The factoring step inside the limit";
    case "calc.limit.rationalize":
      return "The conjugate step inside the limit";
    default:
      return SKILL_MAP[skillId]?.title ?? "An earlier skill";
  }
}
