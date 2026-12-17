/**
 * Visual diagrams for Gradivo and high-school lessons.
 *
 * Lesson data files stay untouched: diagrams are attached by lesson key in
 * `lesson-map.ts` and rendered server-side as inline SVG by `LessonDiagram`.
 * Every spec is a plain serializable object, so tests can validate all keys and
 * render every mapped diagram without a browser.
 */

export type DiagramTone = "cobalt" | "coral" | "mint" | "sun" | "ink";

interface DiagramBase {
  /** Visible figure caption explaining what the diagram shows. */
  caption: string;
  /** Optional formula or takeaway rendered under the diagram. */
  note?: string;
}

export type PlaneShapeName =
  | "square"
  | "rectangle"
  | "triangle"
  | "parallelogram"
  | "trapezoid"
  | "rhombus"
  | "deltoid"
  | "circle"
  | "quadrilateral";

export type SolidShapeName =
  | "cube"
  | "cuboid"
  | "prism"
  | "pyramid"
  | "cylinder"
  | "cone"
  | "sphere";

export type DiagramSpec = DiagramBase &
  (
    | {
        kind: "number-line";
        min: number;
        max: number;
        step?: number;
        points?: Array<{ value: number; label?: string; open?: boolean; tone?: DiagramTone }>;
        intervals?: Array<{
          from: number;
          to: number;
          fromOpen?: boolean;
          toOpen?: boolean;
          label?: string;
          tone?: DiagramTone;
          arrowLeft?: boolean;
          arrowRight?: boolean;
        }>;
      }
    | {
        kind: "venn";
        labels: [string, string] | [string, string, string];
        regions?: {
          onlyA?: string;
          both?: string;
          onlyB?: string;
          onlyC?: string;
          aC?: string;
          bC?: string;
          all?: string;
          outside?: string;
        };
        shade?: "union" | "intersection" | "a" | "b" | "onlyA" | "onlyB";
      }
    | { kind: "balance"; left: string; right: string }
    | {
        kind: "fraction-bar";
        rows: Array<{ parts: number; filled: number; label?: string }>;
      }
    | { kind: "basics"; variant: "lines" | "shapes" | "solids" }
    | {
        kind: "plane-shape";
        shape: PlaneShapeName;
        a?: string;
        b?: string;
        h?: string;
        r?: string;
        d?: string;
      }
    | { kind: "angles"; variant: "types" | "adjacent" | "vertical" | "parallel" }
    | {
        kind: "triangle";
        variant:
          | "general"
          | "angles"
          | "similar"
          | "right"
          | "euclid"
          | "trig"
          | "centres"
          | "cosine"
          | "sine";
      }
    | { kind: "circle"; variant: "parts" | "angles" | "tangent" | "sector" }
    | { kind: "regular-polygon"; sides: number }
    | { kind: "solid"; shape: SolidShapeName }
    | {
        kind: "solid-net";
        shape: "cube" | "cuboid" | "cylinder" | "cone" | "pyramid" | "prism";
      }
    | { kind: "solid-section"; shape: "cube" | "cylinder" | "cone" | "sphere" }
    | {
        kind: "linear-graph";
        k: number;
        n: number;
        points?: Array<{ x: number; y: number; label?: string }>;
      }
    | { kind: "quadratic-graph"; a: number; b: number; c: number }
    | {
        kind: "function-graph";
        fn: "exp" | "log" | "sin" | "cos" | "tan" | "abs" | "reciprocal" | "sqrt" | "cubic";
      }
    | { kind: "transform-graph" }
    | { kind: "unit-circle"; variant: "standard" | "quadrants" }
    | {
        kind: "vectors";
        mode: "sum" | "dot" | "distance" | "midpoint";
        u?: [number, number];
        v?: [number, number];
      }
    | {
        kind: "analytic-graph";
        mode: "circle" | "secant" | "tangent" | "external";
      }
    | { kind: "conic"; shape: "circle" | "ellipse" | "hyperbola" | "parabola" }
    | { kind: "complex-plane"; variant: "point" | "add" | "roots"; n?: number }
    | {
        kind: "derivative-graph";
        variant: "tangent" | "extrema" | "limit-hole" | "asymptote" | "integral";
      }
    | { kind: "tree"; mode: "count" | "probability" }
    | {
        kind: "data-chart";
        variant: "bar" | "histogram" | "box" | "scatter" | "binomial";
      }
    | {
        kind: "matrix";
        label?: string;
        rows: string[][];
        second?: { label?: string; rows: string[][] };
        op?: "+" | "×" | "=" | "→";
      }
  );

export const GEOMETRY_DIAGRAM_KINDS = new Set<DiagramSpec["kind"]>([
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
  "tree",
  "data-chart",
  "matrix",
]);
