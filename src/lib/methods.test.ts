import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "@/lib/courses";
import { LESSON_METHODS, getLessonMethod } from "@/lib/methods";

describe("lesson method briefings", () => {
  it("provides a complete method briefing for every lesson", () => {
    for (const { lesson } of ALL_LESSONS) {
      const method = getLessonMethod(lesson.id);
      expect(method, `${lesson.id} has no method briefing`).not.toBeNull();
      expect(method!.title.trim().length, `${lesson.id} title`).toBeGreaterThan(4);
      expect(method!.plainTalk.trim().length, `${lesson.id} plain talk`).toBeGreaterThan(60);
      expect(method!.why.trim().length, `${lesson.id} why`).toBeGreaterThan(25);
      expect(method!.uses.length, `${lesson.id} uses`).toBeGreaterThanOrEqual(3);
      expect(new Set(method!.uses).size, `${lesson.id} duplicate uses`).toBe(method!.uses.length);
      for (const use of method!.uses) {
        expect(use.trim().length, `${lesson.id} use`).toBeGreaterThan(8);
      }
      expect(method!.idea.trim().length, `${lesson.id} idea`).toBeGreaterThan(20);
      expect(method!.steps.length, `${lesson.id} steps`).toBeGreaterThanOrEqual(2);
      for (const step of method!.steps) {
        expect(step.title.trim().length, `${lesson.id} step title`).toBeGreaterThan(2);
        expect(step.detail.trim().length, `${lesson.id} step detail`).toBeGreaterThan(10);
      }
      expect(method!.example.problem.trim().length, `${lesson.id} example problem`).toBeGreaterThan(1);
      expect(method!.example.lines.length, `${lesson.id} example lines`).toBeGreaterThanOrEqual(3);
      for (const line of method!.example.lines) {
        expect(line.work.trim().length, `${lesson.id} example work`).toBeGreaterThan(0);
        expect(line.note.trim().length, `${lesson.id} example note`).toBeGreaterThan(3);
      }
      expect(method!.example.answer.trim().length, `${lesson.id} example answer`).toBeGreaterThan(0);
      expect(method!.watchOut.trim().length, `${lesson.id} watch out`).toBeGreaterThan(20);
    }
  });

  it("has no orphaned methods and gives harder lessons full procedures", () => {
    const lessonIds = new Set(ALL_LESSONS.map(({ lesson }) => lesson.id));
    for (const id of Object.keys(LESSON_METHODS)) {
      expect(lessonIds.has(id), `Method ${id} does not match a lesson`).toBe(true);
    }
    // Harder lessons should walk through a real procedure, not a two-line tip.
    for (const { lesson, topic } of ALL_LESSONS) {
      if (topic.slug !== "algebra" && topic.slug !== "quadratics") continue;
      const method = getLessonMethod(lesson.id)!;
      expect(method.steps.length, `${lesson.id} steps`).toBeGreaterThanOrEqual(4);
      expect(method.example.lines.length, `${lesson.id} worked lines`).toBeGreaterThanOrEqual(4);
    }
    expect(getLessonMethod("does-not-exist")).toBeNull();
  });
});
