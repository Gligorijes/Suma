import { describe, expect, it } from "vitest";
import { checkAnswer, hasAnswerInput, sanitizeTypedAnswer } from "@/lib/engine/check-answer";
import { assertValidQuestion } from "@/lib/engine/generator";
import { gcd } from "@/lib/engine/fractions";
import {
  PRIJEMNI_AREAS,
  PRIJEMNI_AREA_COUNT,
  PRIJEMNI_ERRORS_HREF,
  PRIJEMNI_SIMULATIONS,
  PRIJEMNI_SIMULATION_COUNT,
  PRIJEMNI_SIMULATION_SLOT_COUNT,
  PRIJEMNI_TASK_COUNT,
  PRIJEMNI_TASKS,
  getPrijemniArea,
  getPrijemniAreaTaskCount,
  getPrijemniSimulation,
  getPrijemniSimulationTasks,
  getPrijemniTask,
  getPrijemniTasksByArea,
  prijemniAreaHref,
  prijemniSimulationHref,
} from "./index";
import {
  buildRevisionPlan,
  computePrijemniStats,
  formatClock,
  formatDurationLabel,
} from "./progress";
import { buildPrijemniQuestions } from "./quiz";
import {
  PRIJEMNI_HISTORY_LIMIT,
  PRIJEMNI_STORAGE_KEY,
  clearPrijemniErrors,
  createEmptyPrijemniStore,
  parsePrijemniStore,
  recordPrijemniAttempt,
  removePrijemniError,
  resolvePrijemniError,
  type PrijemniAnswerInput,
  type PrijemniStore,
} from "./storage";
import type { PrijemniTask } from "./types";

function expectClean(value: string, id: string): void {
  expect(value.trim().length, `${id}: empty`).toBeGreaterThan(0);
  expect(value, `${id}: placeholder`).not.toMatch(/TODO|undefined|NaN|\uFFFD/);
  expect(value, `${id}: Cyrillic`).not.toMatch(/[\u0400-\u04FF]/);
  const opens = (value.match(/\[\[/g) ?? []).length;
  const closes = (value.match(/\]\]/g) ?? []).length;
  expect(opens, `${id}: unbalanced [[ ]] in "${value}"`).toBe(closes);
  const leftover = value.replace(/\[\[([^\]/]+)\/([^\]]+)\]\]/g, "");
  expect(leftover.includes("[[") || leftover.includes("]]"), `${id}: malformed fraction in "${value}"`).toBe(false);
}

function assertCanonical(item: PrijemniTask): void {
  const id = item.id;
  expectClean(item.prompt, `${id} prompt`);
  expectClean(item.explanation, `${id} explanation`);
  expectClean(item.title, `${id} title`);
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
    expect(item.answer).not.toContain("−");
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

function topicRefs() {
  return PRIJEMNI_AREAS.map((area) => ({ id: area.id, title: area.title, total: getPrijemniAreaTaskCount(area.id) }));
}

function simulationRefs() {
  return PRIJEMNI_SIMULATIONS.map((simulation) => ({
    id: simulation.id,
    title: simulation.title,
    total: simulation.taskIds.length,
    durationMinutes: simulation.durationMinutes,
  }));
}

function answersFrom(tasks: PrijemniTask[], correct: (task: PrijemniTask, index: number) => boolean, answered: (index: number) => boolean = () => true): PrijemniAnswerInput[] {
  return tasks.map((task, index) => ({
    taskId: task.id,
    areaId: task.areaId,
    correct: correct(task, index),
    answered: answered(index),
  }));
}

describe("Prijemni content", () => {
  it("defines 5 areas, 40 entrance tasks and 3 simulations with clean, canonical items", () => {
    expect(PRIJEMNI_AREA_COUNT).toBe(5);
    expect(PRIJEMNI_TASK_COUNT).toBe(40);
    expect(PRIJEMNI_SIMULATION_COUNT).toBe(3);
    expect(PRIJEMNI_SIMULATION_SLOT_COUNT).toBe(32);
    expect(new Set(PRIJEMNI_AREAS.map((area) => area.id)).size).toBe(5);
    expect(PRIJEMNI_AREAS.map((area) => area.slug)).toEqual(PRIJEMNI_AREAS.map((area) => area.id));
    expect(new Set(PRIJEMNI_SIMULATIONS.map((sim) => sim.id)).size).toBe(3);
    expect(new Set(PRIJEMNI_SIMULATIONS.map((sim) => sim.slug)).size).toBe(3);

    for (const area of PRIJEMNI_AREAS) {
      expectClean(area.title, `${area.id} title`);
      expect(area.description.trim().length, `${area.id} description`).toBeGreaterThan(40);
      expect(area.intro.trim().length, `${area.id} intro`).toBeGreaterThan(120);
      expect(area.topics.length, `${area.id} topics`).toBeGreaterThanOrEqual(4);
      for (const topic of area.topics) expectClean(topic, `${area.id} topic`);
      const tasks = getPrijemniTasksByArea(area.id);
      expect(tasks, `${area.id} task count`).toHaveLength(8);
      expect(getPrijemniAreaTaskCount(area.id)).toBe(8);
      expect(tasks.every((task) => task.areaId === area.id)).toBe(true);
      const inputs = tasks.filter((task) => task.options === undefined).length;
      const choices = tasks.filter((task) => task.options !== undefined).length;
      expect(inputs, `${area.id}: inputs`).toBeGreaterThanOrEqual(2);
      expect(choices, `${area.id}: choices`).toBeGreaterThanOrEqual(1);
      expect(getPrijemniArea(area.id)?.title).toBe(area.title);
    }

    expect(new Set(PRIJEMNI_TASKS.map((task) => task.id)).size).toBe(40);
    for (const task of PRIJEMNI_TASKS) {
      expect(task.id).toMatch(/^[a-z]{3}-[1-8]$/);
      expect(task.title.trim().length, `${task.id} title`).toBeGreaterThan(3);
      expect([1, 2, 3], `${task.id} difficulty`).toContain(task.difficulty);
      assertCanonical(task);
    }

    // Spot checks of key answers (guards against accidental content corruption).
    expect(getPrijemniTask("alg-1")?.answer).toBe("4");
    expect(getPrijemniTask("alg-5")?.answer).toBe("5");
    expect(getPrijemniTask("alg-8")?.answer).toBe("m = 1");
    expect(getPrijemniTask("geo-1")?.answer).toBe("1/2");
    expect(getPrijemniTask("geo-4")?.answer).toBe("√39");
    expect(getPrijemniTask("geo-7")?.answer).toBe("12π");
    expect(getPrijemniTask("ana-4")?.answer).toBe("3");
    expect(getPrijemniTask("ana-7")?.answer).toBe("6");
    expect(getPrijemniTask("ver-6")?.answer).toBe("5/14");
    expect(getPrijemniTask("kom-4")?.answer).toBe("−8");
    expect(getPrijemniTask("kom-5")?.answer).toBe("(±4, 0)");
    expect(getPrijemniTask("kom-7")?.answer).toBe("10");
  });

  it("assembles simulations from real, unique tasks and covers every area", () => {
    const ids = new Set(PRIJEMNI_TASKS.map((task) => task.id));
    const coveredAreas = new Set<string>();
    for (const simulation of PRIJEMNI_SIMULATIONS) {
      expect(simulation.title.length).toBeGreaterThan(8);
      expect(simulation.track).toMatch(/^(ftn|pmf|mixed)$/);
      expect(simulation.durationMinutes).toBeGreaterThanOrEqual(15);
      expect(simulation.durationMinutes).toBeLessThanOrEqual(45);
      expect(simulation.taskIds.length).toBeGreaterThanOrEqual(10);
      expect(new Set(simulation.taskIds).size, `${simulation.id}: duplicate tasks`).toBe(simulation.taskIds.length);
      for (const id of simulation.taskIds) expect(ids.has(id), `${simulation.id}: unknown task ${id}`).toBe(true);
      const tasks = getPrijemniSimulationTasks(simulation);
      expect(tasks.map((task) => task.id)).toEqual(simulation.taskIds);
      for (const task of tasks) coveredAreas.add(task.areaId);
      expect(tasks.some((task) => task.options === undefined), `${simulation.id}: needs inputs`).toBe(true);
      expect(tasks.some((task) => task.options !== undefined), `${simulation.id}: needs choices`).toBe(true);
      expect(getPrijemniSimulation(simulation.slug)?.id).toBe(simulation.id);
    }
    expect(coveredAreas.size).toBe(5);
    expect(getPrijemniSimulation("nepostojeca")).toBeUndefined();
    expect(getPrijemniArea("nepostojeca")).toBeUndefined();
    expect(getPrijemniTask("nepostojeca")).toBeUndefined();
    expect(PRIJEMNI_AREAS.every((area) => PRIJEMNI_SIMULATIONS.some((sim) => getPrijemniSimulationTasks(sim).some((task) => task.areaId === area.id)))).toBe(true);
    expect(prijemniAreaHref("algebra-i-funkcije")).toBe("/ucenje/prijemni/oblasti/algebra-i-funkcije");
    expect(prijemniSimulationHref("sim-ftn")).toBe("/ucenje/prijemni/simulacije/sim-ftn");
    expect(PRIJEMNI_ERRORS_HREF).toBe("/ucenje/prijemni/greske");
  });
});

describe("Prijemni question builder", () => {
  it("builds valid, deterministic questions mapped to task ids across seeds", () => {
    const seeds = Array.from({ length: 10 }, (_, index) => index * 7919 + 47);
    let generated = 0;
    for (const seed of seeds) {
      const questions = buildPrijemniQuestions(PRIJEMNI_TASKS, seed);
      expect(questions).toHaveLength(PRIJEMNI_TASK_COUNT);
      for (const [index, question] of questions.entries()) {
        const task = PRIJEMNI_TASKS[index];
        expect(question.id).toBe(task.id);
        expect(question.templateId).toBe("prijemni");
        expect(question.prompt).toBe(task.prompt);
        expect(() => assertValidQuestion(question)).not.toThrow();
        expect(question.steps!.length).toBeGreaterThanOrEqual(2);
        expect(checkAnswer(question, question.answer), `${task.id}: canonical answer`).toBe(true);
        if (question.format === "choice") {
          expect([...question.options!].sort()).toEqual([...task.options!].sort());
          expect(question.options).toHaveLength(4);
          for (const option of question.options!) {
            if (option !== question.answer) expect(checkAnswer(question, option), `${task.id}: distractor ${option}`).toBe(false);
          }
        } else {
          expect(question.options).toBeUndefined();
          expect(hasAnswerInput(question, question.answer)).toBe(true);
          expect(sanitizeTypedAnswer(question, question.answer)).toBe(question.answer);
        }
        generated++;
      }
    }
    expect(generated).toBe(PRIJEMNI_TASK_COUNT * seeds.length);

    const first = buildPrijemniQuestions(PRIJEMNI_TASKS, 20261217);
    const second = buildPrijemniQuestions(PRIJEMNI_TASKS, 20261217);
    expect(first.map((q) => [q.id, q.prompt, q.answer, q.options])).toEqual(
      second.map((q) => [q.id, q.prompt, q.answer, q.options]),
    );
    const optionOrders = new Set(
      Array.from({ length: 12 }, (_, index) =>
        JSON.stringify(
          buildPrijemniQuestions(PRIJEMNI_TASKS, index + 1)
            .filter((q) => q.options)
            .map((q) => q.options!.join("|")),
        ),
      ),
    );
    expect(optionOrders.size).toBeGreaterThan(4);
  });

  it("builds a simulation paper in the exact task order with its own option seed", () => {
    const simulation = PRIJEMNI_SIMULATIONS[2];
    const tasks = getPrijemniSimulationTasks(simulation);
    const paper = buildPrijemniQuestions(tasks, 99);
    expect(paper.map((q) => q.id)).toEqual(simulation.taskIds);
    expect(paper).toHaveLength(simulation.taskIds.length);
    expect(new Set(paper.map((q) => q.id)).size).toBe(paper.length);
    for (const question of paper) expect(question.templateId).toBe("prijemni");
  });
});

describe("Prijemni local storage", () => {
  it("records topic and simulation attempts, keeps best scores and updates the error notebook", () => {
    expect(PRIJEMNI_STORAGE_KEY).toBe("suma.prijemni.v1");
    expect(createEmptyPrijemniStore()).toEqual({ version: 1, topics: {}, simulations: {}, errors: {}, history: [] });

    const areaTasks = getPrijemniTasksByArea("algebra-i-funkcije");
    let store: PrijemniStore = createEmptyPrijemniStore();
    const firstAt = "2026-12-17T10:00:00.000Z";
    // 6 correct, 2 wrong
    store = recordPrijemniAttempt(store, {
      kind: "topic",
      refId: "algebra-i-funkcije",
      total: 8,
      durationSec: 420,
      finishedAt: firstAt,
      answers: answersFrom(areaTasks, (_task, index) => index < 6),
    });
    expect(store.topics["algebra-i-funkcije"]).toEqual({
      attempts: 1,
      best: 6,
      lastScore: 6,
      total: 8,
      lastAt: firstAt,
    });
    expect(store.history).toHaveLength(1);
    expect(store.history[0]).toMatchObject({ kind: "topic", refId: "algebra-i-funkcije", score: 6, total: 8, durationSec: 420, finishedAt: firstAt });
    expect(Object.keys(store.errors).sort()).toEqual([areaTasks[6].id, areaTasks[7].id].sort());
    for (const taskId of [areaTasks[6].id, areaTasks[7].id]) {
      expect(store.errors[taskId]).toMatchObject({ taskId, areaId: "algebra-i-funkcije", wrongCount: 1, resolved: false, lastWrongAt: firstAt });
    }

    // Perfect replay: best increases, errors for previously wrong tasks become resolved.
    const secondAt = "2026-12-17T10:10:00.000Z";
    store = recordPrijemniAttempt(store, {
      kind: "topic",
      refId: "algebra-i-funkcije",
      total: 8,
      durationSec: 300,
      finishedAt: secondAt,
      answers: answersFrom(areaTasks, () => true),
    });
    expect(store.topics["algebra-i-funkcije"]).toEqual({
      attempts: 2,
      best: 8,
      lastScore: 8,
      total: 8,
      lastAt: secondAt,
    });
    expect(store.errors[areaTasks[6].id]).toMatchObject({ wrongCount: 1, resolved: true });
    expect(store.errors[areaTasks[7].id]).toMatchObject({ wrongCount: 1, resolved: true });
    expect(store.history[0]).toMatchObject({ score: 8, durationSec: 300, finishedAt: secondAt });

    // Weak replay: best stays 8, lastScore drops, repeated mistakes reopen and count up.
    const thirdAt = "2026-12-17T10:20:00.000Z";
    store = recordPrijemniAttempt(store, {
      kind: "topic",
      refId: "algebra-i-funkcije",
      total: 8,
      durationSec: 500,
      finishedAt: thirdAt,
      answers: answersFrom(areaTasks, (_task, index) => index !== 6 && index !== 0),
    });
    expect(store.topics["algebra-i-funkcije"]).toMatchObject({ attempts: 3, best: 8, lastScore: 6, total: 8, lastAt: thirdAt });
    expect(store.errors[areaTasks[6].id]).toMatchObject({ wrongCount: 2, resolved: false, lastWrongAt: thirdAt });
    expect(store.errors[areaTasks[0].id]).toMatchObject({ wrongCount: 1, resolved: false });
    expect(store.errors[areaTasks[7].id]).toMatchObject({ wrongCount: 1, resolved: true });

    // Simulation with wrong and unanswered tasks.
    const simulation = PRIJEMNI_SIMULATIONS[0];
    const simTasks = getPrijemniSimulationTasks(simulation);
    const simAt = "2026-12-17T11:00:00.000Z";
    store = recordPrijemniAttempt(store, {
      kind: "simulation",
      refId: simulation.id,
      total: simTasks.length,
      durationSec: 1200,
      finishedAt: simAt,
      answers: answersFrom(simTasks, (_task, index) => index < 7, (index) => index !== simTasks.length - 1),
    });
    expect(store.simulations[simulation.id]).toEqual({
      attempts: 1,
      best: 7,
      lastScore: 7,
      total: 10,
      lastDurationSec: 1200,
      lastAt: simAt,
    });
    expect(store.history[0]).toMatchObject({ kind: "simulation", refId: simulation.id, score: 7, total: 10, durationSec: 1200 });
    const unansweredTask = simTasks[simTasks.length - 1];
    expect(store.errors[unansweredTask.id]).toMatchObject({ wrongCount: 1, resolved: false, lastWrongAt: simAt });
    // Best practice score is preserved but a slower/worse simulation does not lower it.
    store = recordPrijemniAttempt(store, {
      kind: "simulation",
      refId: simulation.id,
      total: 10,
      durationSec: 1100,
      finishedAt: "2026-12-17T11:30:00.000Z",
      answers: answersFrom(simTasks, () => true),
    });
    expect(store.simulations[simulation.id]).toMatchObject({ attempts: 2, best: 10, lastScore: 10, total: 10, lastDurationSec: 1100 });

    // Invalid input is ignored.
    const before = store;
    expect(recordPrijemniAttempt(store, { kind: "topic", refId: "", total: 8, durationSec: 1, finishedAt: simAt, answers: [] })).toBe(store);
    expect(recordPrijemniAttempt(store, { kind: "topic", refId: "algebra-i-funkcije", total: 8, durationSec: 1, finishedAt: "", answers: [] })).toBe(store);
    expect(before).toBe(store);

    // Error notebook actions are pure and reversible.
    const taskId = areaTasks[6].id;
    const resolved = resolvePrijemniError(store, taskId, true);
    expect(resolved).not.toBe(store);
    expect(resolved.errors[taskId].resolved).toBe(true);
    expect(store.errors[taskId].resolved).toBe(false);
    const reopened = resolvePrijemniError(resolved, taskId, false);
    expect(reopened.errors[taskId].resolved).toBe(false);
    expect(resolvePrijemniError(store, "nepostojeca", true)).toBe(store);
    const removed = removePrijemniError(store, taskId);
    expect(removed.errors[taskId]).toBeUndefined();
    expect(removePrijemniError(removed, taskId)).toBe(removed);
    expect(clearPrijemniErrors(store).errors).toEqual({});
    expect(clearPrijemniErrors(createEmptyPrijemniStore()).errors).toEqual({});
  });

  it("parses untrusted storage safely, sanitizes bad records and caps history", () => {
    expect(parsePrijemniStore(null)).toEqual(createEmptyPrijemniStore());
    expect(parsePrijemniStore("not json")).toEqual(createEmptyPrijemniStore());
    expect(parsePrijemniStore("[]")).toEqual(createEmptyPrijemniStore());
    expect(parsePrijemniStore("42")).toEqual(createEmptyPrijemniStore());

    const clean = {
      version: 1,
      topics: {
        "algebra-i-funkcije": { attempts: 2, best: 7, lastScore: 5, total: 8, lastAt: "2026-12-17T09:00:00.000Z" },
        "bad key <>": { attempts: 1, best: 1, lastScore: 1, total: 8, lastAt: "x" },
        "loša": { attempts: 1, best: 1, lastScore: 1, total: 8, lastAt: "x" },
        "over": { attempts: 1, best: 9, lastScore: 1, total: 8, lastAt: "x" },
        "neg": { attempts: -1, best: 1, lastScore: 1, total: 8, lastAt: "x" },
        "float": { attempts: 1.5, best: 1, lastScore: 1, total: 8, lastAt: "x" },
      },
      simulations: {
        "sim-ftn": { attempts: 1, best: 6, lastScore: 6, total: 10, lastDurationSec: 900, lastAt: "2026-12-17T09:10:00.000Z" },
        "sim-bad": { attempts: 1, best: 11, lastScore: 1, total: 10, lastDurationSec: 900, lastAt: "x" },
      },
      errors: {
        "alg-1": { taskId: "alg-1", areaId: "algebra-i-funkcije", wrongCount: 2, lastWrongAt: "2026-12-17T09:00:00.000Z", resolved: false },
        "alg-2": { taskId: "different", areaId: "algebra-i-funkcije", wrongCount: 2, lastWrongAt: "x", resolved: false },
        "alg-3": { taskId: "alg-3", areaId: "algebra-i-funkcije", wrongCount: 0, lastWrongAt: "x", resolved: false },
        "alg-4": { taskId: "alg-4", areaId: "algebra-i-funkcije", wrongCount: 1, lastWrongAt: "x", resolved: "no" },
      },
      history: [
        { kind: "topic", refId: "algebra-i-funkcije", score: 7, total: 8, durationSec: 400, finishedAt: "2026-12-17T09:00:00.000Z" },
        { kind: "other", refId: "x", score: 1, total: 2, durationSec: 3, finishedAt: "x" },
        { kind: "simulation", refId: "sim-ftn", score: 11, total: 10, durationSec: 4, finishedAt: "x" },
        { kind: "simulation", refId: "sim-ftn", score: 5, total: 10, durationSec: 900, finishedAt: "2026-12-17T09:10:00.000Z" },
        "garbage",
      ],
    };
    const parsed = parsePrijemniStore(JSON.stringify(clean));
    expect(parsed.topics).toEqual({
      "algebra-i-funkcije": { attempts: 2, best: 7, lastScore: 5, total: 8, lastAt: "2026-12-17T09:00:00.000Z" },
    });
    expect(parsed.simulations).toEqual({
      "sim-ftn": { attempts: 1, best: 6, lastScore: 6, total: 10, lastDurationSec: 900, lastAt: "2026-12-17T09:10:00.000Z" },
    });
    expect(parsed.errors).toEqual({
      "alg-1": { taskId: "alg-1", areaId: "algebra-i-funkcije", wrongCount: 2, lastWrongAt: "2026-12-17T09:00:00.000Z", resolved: false },
    });
    expect(parsed.history).toEqual([
      { kind: "topic", refId: "algebra-i-funkcije", score: 7, total: 8, durationSec: 400, finishedAt: "2026-12-17T09:00:00.000Z" },
      { kind: "simulation", refId: "sim-ftn", score: 5, total: 10, durationSec: 900, finishedAt: "2026-12-17T09:10:00.000Z" },
    ]);

    // Parse round-trips a recorded store; history is capped when recording.
    let store = createEmptyPrijemniStore();
    const tasks = getPrijemniTasksByArea("algebra-i-funkcije");
    for (let i = 0; i < PRIJEMNI_HISTORY_LIMIT + 7; i++) {
      store = recordPrijemniAttempt(store, {
        kind: "topic",
        refId: "algebra-i-funkcije",
        total: 8,
        durationSec: 100 + i,
        finishedAt: `2026-12-17T10:${String(i % 60).padStart(2, "0")}:00.000Z`,
        answers: answersFrom(tasks, (_task, index) => index % 2 === 0),
      });
    }
    expect(store.history).toHaveLength(PRIJEMNI_HISTORY_LIMIT);
    expect(store.topics["algebra-i-funkcije"].attempts).toBe(PRIJEMNI_HISTORY_LIMIT + 7);
    expect(parsePrijemniStore(JSON.stringify(store))).toEqual(store);

    const manyHistory = Array.from({ length: 140 }, (_, index) => ({
      kind: "topic",
      refId: "algebra-i-funkcije",
      score: 4,
      total: 8,
      durationSec: 200,
      finishedAt: `2026-12-17T10:00:${String(index % 60).padStart(2, "0")}.000Z`,
    }));
    expect(parsePrijemniStore(JSON.stringify({ history: manyHistory })).history).toHaveLength(100);
  });
});

describe("Prijemni stats, time formatting and revision plan", () => {
  it("formats clock and durations", () => {
    expect(formatClock(0)).toBe("0:00");
    expect(formatClock(59)).toBe("0:59");
    expect(formatClock(60)).toBe("1:00");
    expect(formatClock(1250)).toBe("20:50");
    expect(formatDurationLabel(38)).toBe("38 s");
    expect(formatDurationLabel(120)).toBe("2 min");
    expect(formatDurationLabel(252)).toBe("4 min 12 s");
    expect(formatClock(-5)).toBe("0:00");
  });

  it("computes stats and builds a dynamic revision plan from weak areas, simulations and errors", () => {
    const topics = topicRefs();
    const simulations = simulationRefs();
    const empty = createEmptyPrijemniStore();
    const emptyStats = computePrijemniStats(empty, topics, simulations);
    expect(emptyStats).toMatchObject({
      topicsTotal: 5,
      topicsCompleted: 0,
      simulationsTotal: 3,
      simulationsCompleted: 0,
      totalAttempts: 0,
      averagePercent: null,
      unresolvedErrors: 0,
      trackedErrors: 0,
    });
    expect(emptyStats.areas).toHaveLength(5);
    expect(emptyStats.simulations).toHaveLength(3);
    expect(emptyStats.areas[0]).toMatchObject({ id: "algebra-i-funkcije", total: 8, attempts: 0, best: 0, completed: false, percent: null, unresolvedErrors: 0 });

    const emptyPlan = buildRevisionPlan(empty, topics, simulations);
    expect(emptyPlan.map((item) => item.priority)).toEqual([1, 2, 3]);
    expect(emptyPlan[0].href).toBe(prijemniAreaHref("algebra-i-funkcije"));
    expect(emptyPlan[0].title).toContain("Algebra i funkcije");

    // One weak topic + errors → errors first, weak area next.
    const algTasks = getPrijemniTasksByArea("algebra-i-funkcije");
    let weak = recordPrijemniAttempt(empty, {
      kind: "topic",
      refId: "algebra-i-funkcije",
      total: 8,
      durationSec: 300,
      finishedAt: "2026-12-17T10:00:00.000Z",
      answers: answersFrom(algTasks, (_task, index) => index < 3),
    });
    const weakStats = computePrijemniStats(weak, topics, simulations);
    expect(weakStats).toMatchObject({
      topicsCompleted: 1,
      simulationsCompleted: 0,
      totalAttempts: 1,
      averagePercent: 38,
      unresolvedErrors: 5,
      trackedErrors: 5,
    });
    expect(weakStats.areas[0]).toMatchObject({ attempts: 1, best: 3, lastScore: 3, completed: true, percent: 38, unresolvedErrors: 5 });
    // One strong topic so the 6-item plan has room for the first simulation suggestion.
    const analysisTasks = getPrijemniTasksByArea("nizovi-i-analiza");
    weak = recordPrijemniAttempt(weak, {
      kind: "topic",
      refId: "nizovi-i-analiza",
      total: analysisTasks.length,
      durationSec: 240,
      finishedAt: "2026-12-17T10:15:00.000Z",
      answers: answersFrom(analysisTasks, () => true),
    });
    const weakPlan = buildRevisionPlan(weak, topics, simulations);
    expect(weakPlan[0]).toMatchObject({ id: "errors", priority: 1, href: PRIJEMNI_ERRORS_HREF });
    expect(weakPlan[0].body).toContain("5");
    expect(weakPlan.some((item) => item.id === "retry-algebra-i-funkcije" && item.priority === 1)).toBe(true);
    expect(weakPlan.some((item) => item.id === "start-trigonometrija-i-geometrija" && item.priority === 2)).toBe(true);
    expect(weakPlan.some((item) => item.id === "sim-sim-ftn" && item.priority === 3)).toBe(true);

    // Strong topics, no simulations yet → plan suggests simulations, not topic retries.
    let strongTopics = createEmptyPrijemniStore();
    for (const area of PRIJEMNI_AREAS) {
      const tasks = getPrijemniTasksByArea(area.id);
      strongTopics = recordPrijemniAttempt(strongTopics, {
        kind: "topic",
        refId: area.id,
        total: tasks.length,
        durationSec: 200,
        finishedAt: "2026-12-17T10:00:00.000Z",
        answers: answersFrom(tasks, () => true),
      });
    }
    const strongStats = computePrijemniStats(strongTopics, topics, simulations);
    expect(strongStats).toMatchObject({ topicsCompleted: 5, simulationsCompleted: 0, averagePercent: 100, unresolvedErrors: 0 });
    expect(strongStats.areas.every((area) => area.completed && area.percent === 100)).toBe(true);
    const strongPlan = buildRevisionPlan(strongTopics, topics, simulations);
    expect(strongPlan.length).toBeGreaterThanOrEqual(1);
    expect(strongPlan.every((item) => item.id.startsWith("sim-"))).toBe(true);
    expect(strongPlan.some((item) => item.id === "sim-sim-ftn")).toBe(true);

    // Everything strong, all simulations done, no errors → maintenance plan.
    let allStrong = strongTopics;
    for (const simulation of PRIJEMNI_SIMULATIONS) {
      const tasks = getPrijemniSimulationTasks(simulation);
      allStrong = recordPrijemniAttempt(allStrong, {
        kind: "simulation",
        refId: simulation.id,
        total: tasks.length,
        durationSec: simulation.durationMinutes * 30,
        finishedAt: "2026-12-17T12:00:00.000Z",
        answers: answersFrom(tasks, () => true),
      });
    }
    const allStats = computePrijemniStats(allStrong, topics, simulations);
    expect(allStats).toMatchObject({
      topicsCompleted: 5,
      simulationsCompleted: 3,
      totalAttempts: 8,
      averagePercent: 100,
      unresolvedErrors: 0,
    });
    const allPlan = buildRevisionPlan(allStrong, topics, simulations);
    expect(allPlan).toHaveLength(1);
    expect(allPlan[0]).toMatchObject({ id: "maintain", priority: 3, href: prijemniSimulationHref("sim-final") });

    // Weak simulation and a resolved error still tracked.
    const weakSimulation = PRIJEMNI_SIMULATIONS[0];
    const weakSimTasks = getPrijemniSimulationTasks(weakSimulation);
    let simWeak = createEmptyPrijemniStore();
    simWeak = recordPrijemniAttempt(simWeak, {
      kind: "simulation",
      refId: weakSimulation.id,
      total: weakSimTasks.length,
      durationSec: 900,
      finishedAt: "2026-12-17T12:00:00.000Z",
      answers: answersFrom(weakSimTasks, (_task, index) => index < 4),
    });
    const simWeakStats = computePrijemniStats(simWeak, topics, simulations);
    expect(simWeakStats.simulationsCompleted).toBe(1);
    expect(simWeakStats.simulations[0]).toMatchObject({ attempts: 1, best: 4, percent: 40, completed: true, lastDurationSec: 900 });
    expect(simWeakStats.unresolvedErrors).toBe(6);
    const simWeakPlan = buildRevisionPlan(simWeak, topics, simulations);
    expect(simWeakPlan[0].id).toBe("errors");
    expect(simWeakPlan.some((item) => item.id === "retry-sim-ftn" && item.priority === 1)).toBe(true);
  });
});
