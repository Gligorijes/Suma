import { assertValidQuestion } from "@/lib/engine/generator";
import { createRandomSeed, Rng } from "@/lib/engine/rng";
import type { Question } from "@/lib/engine/types";
import type { PrijemniTask } from "./types";

/**
 * Build engine questions from entrance tasks. The task order stays fixed (as
 * on a paper); only choice options are shuffled. Question ids are the task ids
 * so answers, scoring and the error notebook map back to the source task.
 */
function taskToQuestion(task: PrijemniTask, rng: Rng): Question {
  const isChoice = Array.isArray(task.options) && task.options.length > 0;
  if (isChoice) {
    return assertValidQuestion({
      id: task.id,
      templateId: "prijemni",
      prompt: task.prompt,
      format: "choice",
      answerKind: "choice",
      answer: task.answer,
      options: rng.shuffle(task.options ?? []),
      explanation: task.explanation,
      steps: task.steps,
    });
  }

  const kind = task.kind ?? "integer";
  const negative = task.answer.trim().startsWith("-");
  return assertValidQuestion({
    id: task.id,
    templateId: "prijemni",
    prompt: task.prompt,
    format: "input",
    answerKind: kind,
    answer: task.answer,
    explanation: task.explanation,
    steps: task.steps,
    inputMode:
      kind === "integer" ? (negative ? "text" : "numeric") : kind === "decimal" ? (negative ? "text" : "decimal") : "text",
    placeholder:
      kind === "integer" ? (negative ? "−7" : "42") : kind === "decimal" ? "0,75" : negative ? "−3/4" : "3/4",
  });
}

export function buildPrijemniQuestions(tasks: PrijemniTask[], seed: number = createRandomSeed()): Question[] {
  const rng = new Rng(seed);
  return tasks.map((task) => taskToQuestion(task, rng));
}
