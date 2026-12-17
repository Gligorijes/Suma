import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LessonDiagram } from "@/components/lesson-diagram";
import { ALL_GRADIVO_LESSONS } from "@/lib/gradivo";
import { ALL_SREDNJA_LESSONS } from "@/lib/srednja";
import {
  DIAGRAM_COUNT,
  LESSON_DIAGRAMS,
  getGradivoDiagram,
  getSrednjaDiagram,
} from "./lesson-map";
import type { DiagramSpec } from "./types";

const ALL_KINDS: Array<DiagramSpec["kind"]> = [
  "number-line",
  "venn",
  "balance",
  "fraction-bar",
  "basics",
  "plane-shape",
  "angles",
  "triangle",
  "circle",
  "regular-polygon",
  "solid",
  "solid-net",
  "solid-section",
  "linear-graph",
  "quadratic-graph",
  "function-graph",
  "transform-graph",
  "unit-circle",
  "vectors",
  "analytic-graph",
  "conic",
  "complex-plane",
  "derivative-graph",
  "tree",
  "data-chart",
  "matrix",
];

function expectClean(value: string, id: string): void {
  expect(value.trim().length, `${id}: empty string`).toBeGreaterThan(0);
  expect(value, `${id}: placeholder`).not.toMatch(/TODO|undefined|NaN|\uFFFD/);
  expect(value, `${id}: Cyrillic`).not.toMatch(/[\u0400-\u04FF]/);
  const opens = (value.match(/\[\[/g) ?? []).length;
  const closes = (value.match(/\]\]/g) ?? []).length;
  expect(opens, `${id}: unbalanced [[ ]] in "${value}"`).toBe(closes);
  const leftover = value.replace(/\[\[([^\]/]+)\/([^\]]+)\]\]/g, "");
  expect(leftover.includes("[[") || leftover.includes("]]"), `${id}: malformed fraction in "${value}"`).toBe(false);
}

describe("Lesson diagrams map", () => {
  it("maps only real lessons across all 8 grades and all 4 high-school years, using every diagram kind", () => {
    const validKeys = new Set<string>();
    for (const entry of ALL_GRADIVO_LESSONS) validKeys.add(`g${entry.grade.grade}/${entry.lesson.slug}`);
    for (const entry of ALL_SREDNJA_LESSONS) validKeys.add(entry.quizKey);

    const keys = Object.keys(LESSON_DIAGRAMS);
    expect(keys).toHaveLength(DIAGRAM_COUNT);
    expect(DIAGRAM_COUNT).toBeGreaterThanOrEqual(130);
    expect(keys.filter((key) => !validKeys.has(key)), "diagram map has unknown lesson keys").toEqual([]);

    const perPrefix = new Map<string, number>();
    const usedKinds = new Set<DiagramSpec["kind"]>();
    for (const [key, spec] of Object.entries(LESSON_DIAGRAMS)) {
      const prefix = key.split("/")[0];
      perPrefix.set(prefix, (perPrefix.get(prefix) ?? 0) + 1);
      usedKinds.add(spec.kind);
    }
    for (const grade of [1, 2, 3, 4, 5, 6, 7, 8]) {
      expect(perPrefix.get(`g${grade}`) ?? 0, `grade ${grade} should have diagrams`).toBeGreaterThanOrEqual(4);
    }
    for (const year of [1, 2, 3, 4]) {
      expect(perPrefix.get(`s${year}`) ?? 0, `high-school year ${year} should have diagrams`).toBeGreaterThanOrEqual(12);
    }
    expect([...usedKinds].sort()).toEqual([...ALL_KINDS].sort());

    expect(getGradivoDiagram(1, "skupovi")?.kind).toBe("venn");
    expect(getGradivoDiagram(8, "lopta")?.kind).toBe("solid");
    expect(getSrednjaDiagram(1, "kvadratne-jednacine-i-vietove-formule")?.kind).toBe("quadratic-graph");
    expect(getSrednjaDiagram(3, "hiperbola")?.kind).toBe("conic");
    expect(getGradivoDiagram(99, "skupovi")).toBeUndefined();
    expect(getSrednjaDiagram(1, "nepostojeca-lekcija")).toBeUndefined();
  });

  it("gives every diagram a clean caption, note and parameters", () => {
    for (const [key, spec] of Object.entries(LESSON_DIAGRAMS)) {
      expect(spec.caption.trim().length, `${key} caption`).toBeGreaterThan(15);
      if (spec.kind !== "matrix") expect(spec.caption.includes("[["), `${key} caption has markup`).toBe(false);
      expectClean(spec.caption, `${key} caption`);
      if (spec.note !== undefined) expectClean(spec.note, `${key} note`);
      const serialized = JSON.stringify(spec);
      expect(serialized, `${key} contains placeholder`).not.toMatch(/TODO|undefined|NaN|\uFFFD/);
      if (spec.kind === "regular-polygon") expect(spec.sides).toBeGreaterThanOrEqual(3);
      if (spec.kind === "complex-plane" && spec.variant === "roots") {
        expect(spec.n ?? 4).toBeGreaterThanOrEqual(3);
      }
      if (spec.kind === "matrix") {
        expect(spec.rows.length).toBeGreaterThanOrEqual(1);
        expect(spec.rows.every((row) => row.length === spec.rows[0].length)).toBe(true);
      }
    }
  });

  it("renders every mapped lesson diagram as a complete, finite, accessible SVG figure", () => {
    const renderedKinds = new Set<DiagramSpec["kind"]>();
    let totalLength = 0;
    for (const [key, spec] of Object.entries(LESSON_DIAGRAMS)) {
      const id = `test-${key.replace(/[^a-z0-9]+/gi, "-")}`;
      const html = renderToStaticMarkup(createElement(LessonDiagram, { spec, id }));
      expect(html, `${key}: missing svg`).toContain("<svg");
      expect(html, `${key}: svg not accessible image`).toContain('role="img"');
      expect(html, `${key}: no title`).toContain("<title");
      expect(html, `${key}: no desc`).toContain("<desc");
      expect(html, `${key}: missing viewBox`).toContain('viewBox="0 0 600 340"');
      expect(html, `${key}: missing figure caption`).toContain("<figcaption");
      expect(html, `${key}: missing diagram label`).toContain("Dijagram");
      expect(html, `${key}: naming mismatch`).toContain(`${id}-diagram-title`);
      expect(html, `${key}: non-finite number`).not.toMatch(/NaN|Infinity|undefined/);
      expect(html.length, `${key}: suspiciously small figure`).toBeGreaterThan(900);
      const svgMarkup = html.match(/<svg[\s\S]*<\/svg>/)?.[0] ?? "";
      expect(svgMarkup.length, `${key}: empty or tiny SVG body`).toBeGreaterThan(500);
      expect(svgMarkup, `${key}: SVG has no drawing primitives or text`).toMatch(
        /<(path|circle|rect|line|polygon|ellipse|text)\b/,
      );
      renderedKinds.add(spec.kind);
      totalLength += html.length;
    }
    expect(totalLength).toBeGreaterThan(300_000);
    expect([...renderedKinds].sort()).toEqual([...ALL_KINDS].sort());
  }, 30_000);
});
