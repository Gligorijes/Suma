import { describe, expect, it } from "vitest";
import { checkAnswer } from "./engine/check-answer";
import {
  CHECKUP_START_STEP,
  CHECKUP_STEPS,
  advanceCheckup,
  createCheckupSession,
  describeRootGap,
  submitCheckupAnswer,
  summarizeCheckup,
  type CheckupRecord,
  type CheckupState,
} from "./checkup";
import { templates } from "./engine/templates";
import { SKILL_IDS } from "./skills";

type Decision = "correct" | "wrong" | "skip";

function runCheckup(
  seed: number,
  decide: (record: { stepId: string; visits: number }) => Decision,
): { state: CheckupState; records: CheckupRecord[]; visited: string[] } {
  let state = createCheckupSession(seed);
  const visited: string[] = [];
  const visits: Record<string, number> = {};
  let guard = 0;

  while (state.status !== "complete" && guard < 30) {
    guard++;
    if (state.status === "feedback") {
      state = advanceCheckup(state);
      continue;
    }
    const stepId = state.current!.stepId;
    const question = state.current!.question;
    expect(checkAnswer(question, question.answer), `${question.prompt} answer checks out`).toBe(true);
    visits[stepId] = (visits[stepId] ?? 0) + 1;
    visited.push(stepId);
    const decision = decide({ stepId, visits: visits[stepId] });
    const raw = decision === "correct" ? question.answer : decision === "skip" ? null : "___wrong___";
    const result = submitCheckupAnswer(state, raw);
    expect(result.record).not.toBeNull();
    expect(result.record!.correct).toBe(decision === "correct");
    expect(result.record!.skipped).toBe(decision === "skip");
    state = result.state;
  }
  return { state, records: state.records, visited };
}

const answer =
  (overrides: Record<string, Decision> = {}) =>
  ({ stepId }: { stepId: string }): Decision =>
    overrides[stepId] ?? "correct";

function gapsFrom(overrides: Record<string, Decision>, seed = 101) {
  const run = runCheckup(seed, answer(overrides));
  expect(run.state.status).toBe("complete");
  return { ...run, summary: summarizeCheckup(run.records) };
}

describe("check-up wiring", () => {
  it("keeps every step template aligned with the skill it claims to probe", () => {
    expect(CHECKUP_START_STEP).toBe("limit-factor");
    for (const [stepId, step] of Object.entries(CHECKUP_STEPS)) {
      const template = templates[step.templateId];
      expect(template, `${stepId} has unknown template`).toBeDefined();
      expect(template.formats, `${stepId} asks an unsupported format`).toContain(step.format);
      expect(template.skillId, `${stepId} template belongs to another skill`).toBe(step.skillId);
      expect(SKILL_IDS.has(step.skillId)).toBe(true);
      for (const nextId of [step.next.correct, step.next.wrong]) {
        if (nextId !== null) expect(CHECKUP_STEPS[nextId], `${stepId} points to unknown step ${nextId}`).toBeDefined();
      }
    }
  });

  it("runs the short path when both limit gateways are correct", () => {
    const run = runCheckup(7, answer());
    expect(run.visited).toEqual([
      "limit-factor",
      "limit-rationalize",
      "probe-fraction-add",
      "probe-order-ops",
    ]);
    const summary = summarizeCheckup(run.records);
    expect(summary.allCheckedStrong).toBe(true);
    expect(summary.gapSkillIds).toEqual([]);
    expect(summary.rootGapSkillIds).toEqual([]);
    expect(summary.recommendedLessonIds).toEqual([]);
    expect(summary.gateway.factor?.record.correct).toBe(true);
    expect(summary.gateway.rationalize?.record.correct).toBe(true);
    expect(summary.results.map((item) => item.skill.id)).toEqual([
      "calc.limit.factor",
      "calc.limit.rationalize",
      "frac.add-subtract",
      "arith.order-of-operations",
    ]);
  });

  it("traces a missed factoring limit back to a difference-of-squares gap", () => {
    const { visited, summary } = gapsFrom({
      "limit-factor": "wrong",
      "probe-diff-squares": "wrong",
    });
    expect(visited).toEqual([
      "limit-factor",
      "probe-diff-squares",
      "limit-rationalize",
      "probe-fraction-add",
      "probe-order-ops",
    ]);
    expect(summary.gapSkillIds).toEqual(["calc.limit.factor", "alg.factor.diff-squares"]);
    expect(summary.rootGapSkillIds).toEqual(["alg.factor.diff-squares"]);
    expect(summary.recommendedLessonIds).toEqual(["algebra/polynomials-and-factoring"]);
    expect(describeRootGap(summary.rootGapSkillIds[0])).toBe("Factoring a difference of squares");
  });

  it("blames rational simplification when factoring is fine but the limit still fails", () => {
    const { visited, summary } = gapsFrom({
      "limit-factor": "wrong",
      "probe-diff-squares": "correct",
      "probe-rational-simplify": "wrong",
    });
    expect(visited).toEqual([
      "limit-factor",
      "probe-diff-squares",
      "probe-rational-simplify",
      "limit-rationalize",
      "probe-fraction-add",
      "probe-order-ops",
    ]);
    expect(summary.gapSkillIds).toEqual(["calc.limit.factor", "alg.rational.simplify"]);
    expect(summary.rootGapSkillIds).toEqual(["alg.rational.simplify"]);
    expect(summary.recommendedLessonIds).toEqual(["algebra/rational-expressions-and-radicals"]);
  });

  it("sends the learner to the limit lesson when every upstream probe passes", () => {
    const { summary } = gapsFrom({ "limit-factor": "wrong" });
    expect(summary.gapSkillIds).toEqual(["calc.limit.factor"]);
    expect(summary.rootGapSkillIds).toEqual(["calc.limit.factor"]);
    expect(summary.recommendedLessonIds).toEqual(["algebra/limits-the-payoff"]);
  });

  it("routes a missed conjugate limit through rationalizing and radical simplification", () => {
    const { visited, summary } = gapsFrom({
      "limit-rationalize": "wrong",
      "probe-rationalize": "wrong",
      "probe-radical-simplify": "wrong",
    });
    expect(visited).toEqual([
      "limit-factor",
      "limit-rationalize",
      "probe-rationalize",
      "probe-radical-simplify",
      "probe-fraction-add",
      "probe-order-ops",
    ]);
    expect(summary.gapSkillIds).toEqual([
      "calc.limit.rationalize",
      "alg.radical.rationalize",
      "alg.radical.simplify",
    ]);
    expect(summary.rootGapSkillIds).toEqual(["alg.radical.simplify"]);
    expect(summary.recommendedLessonIds).toEqual(["algebra/rational-expressions-and-radicals"]);
  });

  it("separates a conjugate-product gap from a rationalizing gap", () => {
    const { visited, summary } = gapsFrom({
      "limit-rationalize": "wrong",
      "probe-rationalize": "correct",
      "probe-conjugate": "wrong",
    });
    expect(visited).toContain("probe-conjugate");
    expect(visited).not.toContain("probe-radical-simplify");
    expect(summary.rootGapSkillIds).toEqual(["alg.special-products"]);
    expect(summary.recommendedLessonIds).toEqual(["algebra/polynomials-and-factoring"]);
  });

  it("sends the learner to the limit lesson when conjugate algebra is strong", () => {
    const { summary } = gapsFrom({ "limit-rationalize": "wrong" });
    expect(summary.gapSkillIds).toEqual(["calc.limit.rationalize"]);
    expect(summary.rootGapSkillIds).toEqual(["calc.limit.rationalize"]);
    expect(summary.recommendedLessonIds).toEqual(["algebra/limits-the-payoff"]);
  });

  it("treats 'I don't know yet' as a gap and still reports foundation gaps separately", () => {
    const first = gapsFrom({
      "limit-rationalize": "skip",
      "probe-fraction-add": "wrong",
      "probe-order-ops": "skip",
    });
    expect(first.visited).toContain("probe-rationalize");
    expect(first.summary.gapSkillIds).toEqual([
      "calc.limit.rationalize",
      "frac.add-subtract",
      "arith.order-of-operations",
    ]);
    // None of these three gaps is an ancestor of another, so all stay root gaps,
    // returned in curriculum order.
    expect(first.summary.rootGapSkillIds).toEqual([
      "arith.order-of-operations",
      "frac.add-subtract",
      "calc.limit.rationalize",
    ]);
    expect(first.summary.recommendedLessonIds).toEqual([
      "arithmetic/operation-order",
      "fractions/add-subtract-fractions",
      "algebra/limits-the-payoff",
    ]);
    const skipped = runCheckup(33, answer({ "limit-rationalize": "skip" }));
    const record = skipped.records.find((item) => item.stepId === "limit-rationalize");
    expect(record).toMatchObject({ skipped: true, correct: false, answer: "" });
  });

  it("reports two root gaps when both gateways fail for independent upstream reasons", () => {
    const { summary } = gapsFrom({
      "limit-factor": "wrong",
      "probe-diff-squares": "wrong",
      "limit-rationalize": "wrong",
      "probe-rationalize": "wrong",
      "probe-radical-simplify": "wrong",
    });
    expect(summary.rootGapSkillIds).toEqual([
      "alg.factor.diff-squares",
      "alg.radical.simplify",
    ]);
    expect(summary.recommendedLessonIds).toEqual(["algebra/polynomials-and-factoring", "algebra/rational-expressions-and-radicals"]);
    expect(summary.results).toHaveLength(7);
  });

  it("stays within 4–8 questions for every path across many seeds", () => {
    for (let seed = 1; seed <= 80; seed++) {
      const runAll = runCheckup(seed, answer());
      expect(runAll.records.length).toBe(4);
      const runWorst = runCheckup(seed, answer({
        "limit-factor": "wrong",
        "probe-diff-squares": "wrong",
        "limit-rationalize": "wrong",
        "probe-rationalize": "wrong",
        "probe-radical-simplify": "wrong",
      }));
      expect(runWorst.records.length).toBe(7);
      const runLongest = runCheckup(seed, answer({
        "limit-factor": "wrong",
        "probe-diff-squares": "correct",
        "probe-rational-simplify": "wrong",
        "limit-rationalize": "wrong",
        "probe-rationalize": "correct",
        "probe-conjugate": "wrong",
      }));
      expect(runLongest.records.length).toBe(8);
      expect(runLongest.records.every((record) => record.skillId && record.correctAnswer)).toBe(true);
    }
  });

  it("ignores invalid transitions", () => {
    const state = createCheckupSession(5);
    expect(advanceCheckup(state)).toBe(state);
    const first = submitCheckupAnswer(state, "not a number");
    expect(first.record?.correct).toBe(false);
    const again = submitCheckupAnswer(first.state, "6");
    expect(again.record).toBeNull();
    const reset = submitCheckupAnswer(first.state, null);
    expect(reset.record).toBeNull();
    // Still advanceable exactly once from feedback.
    const advanced = advanceCheckup(first.state);
    expect(advanced.status).toBe("question");
    expect(advanced.asked).toBe(2);
  });
});
