import { expect } from "vitest";
import { parseFraction, type Fraction } from "@/lib/engine/fractions";
import type { Question } from "@/lib/engine/types";

/**
 * Shared, independent oracle helpers for the Gradivo quiz tests.
 * These functions deliberately re-implement the maths from prompts instead of
 * calling template code, so a wrong template answer is caught.
 */

export const FACT_POOLS = new Set<string>([
  "g1Spatial",
  "g1Lines",
  "g1Shapes",
  "g1Solids",
  "g1FlatOrSolid",
  "g2DivideFacts",
  "g2FractionTerms",
  "g2LinesFacts",
  "g2Symmetry",
  "g2UnitChoice",
  "g3AngleFacts",
  "g3CircleFacts",
  "g4SetsFacts",
  "g4RectSquareFacts",
  "g4SolidElements",
  "g5PowersRules",
  "g5DivisibilityRules",
  "g5CircleTerms",
  "g6TriangleFacts",
  "g6CongruenceFacts",
  "g6TriangleCenters",
  "g6ParallelogramFacts",
  "g6TrapezDeltoidFacts",
  "g6AreaFormulaFacts",
  "g7RealNumbersFacts",
  "g7RegularPolygonFacts",
  "g7DirectProportionFacts",
  "g7InverseProportionFacts",
  "g8SimilarityFacts",
  "g8EuclidFacts",
  "g8FunctionFacts",
  "g8PrismFacts",
  "g8PyramidFacts",
  "g8CylinderFacts",
  "g8ConeFacts",
  "g8SphereFacts",
]);

export function fail(q: Question, message: string): never {
  throw new Error(`${q.templateId}: "${q.prompt}" answer="${q.answer}" — ${message}`);
}

export function expectFactQuestion(q: Question): void {
  expect(q.format).toBe("choice");
  expect(q.options!.length).toBeGreaterThanOrEqual(2);
  expect(q.answer.trim().length).toBeGreaterThan(0);
  for (const option of q.options!) expect(option.trim().length).toBeGreaterThan(0);
}

export function round2(value: number): number {
  const rounded = Math.round((value + (value >= 0 ? 1 : -1) * Number.EPSILON) * 100) / 100;
  return Object.is(rounded, -0) ? 0 : rounded;
}

/** Replace Serbian minus/operators/commas, strip thousands dots, remove spaces. */
export function normalizeFormula(input: string): string {
  return input
    .replace(/−/g, "-")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/,/g, ".")
    .replace(/(\d)\.(?=\d{3}(?!\d))/g, "$1")
    .replace(/\s+/g, "");
}

export function implicitMultiply(input: string): string {
  return input
    .replace(/(\d)\(/g, "$1*(")
    .replace(/\)(\d)/g, ")*$1")
    .replace(/\)([xy])/g, ")*$1")
    .replace(/(\d)([xy])/g, "$1*$2")
    .replace(/([xy])\(/g, "$1*(")
    .replace(/\)\(/g, ")*(");
}

export function compactNum(text: string): string {
  return text.replace(/−/g, "-").replace(/\s+/g, "").replace(/,/g, ".");
}

export function parseAnswerNumber(q: Question): number {
  const raw = q.answer.replace(/−/g, "-").replace(/,/g, ".").trim();
  const value = Number(raw);
  if (!Number.isFinite(value)) fail(q, `answer is not a number: "${q.answer}"`);
  return value;
}

export function expectNum(q: Question, expected: number, mode: "exact" | "close" = "exact"): void {
  const got = parseAnswerNumber(q);
  if (mode === "exact") expect(got, q.prompt).toBe(expected);
  else expect(got, q.prompt).toBeCloseTo(expected, 6);
}

/** Evaluate a pure numeric expression extracted from a prompt. */
export function evalExpr(expr: string): number {
  const cleaned = normalizeFormula(expr);
  const value = Number(new Function(`return (${cleaned});`)());
  if (!Number.isFinite(value)) throw new Error(`Bad expression: ${expr} → ${cleaned}`);
  return value;
}

export function evalTemplateExpr(q: Question, pattern: RegExp): number {
  const m = q.prompt.match(pattern);
  if (!m) fail(q, "expression prompt did not match");
  return evalExpr(m[1]);
}

/* ------------------------------ Fractions --------------------------- */

function gcdLocal(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

export function normFrac(n: number, d: number): Fraction {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcdLocal(n, d) || 1;
  return { n: n / g, d: d / g };
}

export const addFrac = (a: Fraction, b: Fraction): Fraction => normFrac(a.n * b.d + b.n * a.d, a.d * b.d);
export const subFrac = (a: Fraction, b: Fraction): Fraction => normFrac(a.n * b.d - b.n * a.d, a.d * b.d);
export const mulFrac = (a: Fraction, b: Fraction): Fraction => normFrac(a.n * b.n, a.d * b.d);
export const divFrac = (a: Fraction, b: Fraction): Fraction => {
  if (b.n === 0) throw new Error("Division by zero fraction");
  return normFrac(a.n * b.d, a.d * b.n);
};
export const cmpFrac = (a: Fraction, b: Fraction): number => a.n * b.d - b.n * a.d;

export function frac(t: Fraction): Fraction {
  return normFrac(t.n, t.d);
}

export function normalizeAnswerText(q: Question): string {
  return q.answer.replace(/−/g, "-").replace(/,/g, ".").trim();
}

export function numericAnswer(q: Question): number {
  const raw = q.answer.trim();
  if (q.answerKind === "fraction" || /^[−-]?\d+\s*\/\s*\d+$/.test(raw)) {
    const f = parseFraction(raw);
    if (!f) fail(q, "fraction answer cannot be parsed");
    return f.n / f.d;
  }
  return parseAnswerNumber(q);
}

export function expectFracAnswer(q: Question, expected: Fraction): void {
  const got = parseFraction(q.answer);
  if (!got) fail(q, "fraction answer cannot be parsed");
  expect({ n: got.n, d: got.d }, q.prompt).toEqual(normFrac(expected.n, expected.d));
}

export function parseFracToken(text: string): Fraction {
  const f = parseFraction(text);
  if (!f) throw new Error(`Not a fraction: ${text}`);
  return f;
}

export function parseMixedValue(text: string): Fraction {
  const s = text.replace(/−/g, "-").trim();
  if (/^-?\d+\/\d+$/.test(s)) return parseFracToken(s);
  const m = s.match(/^(-?)(\d+)(?: (\d+)\/(\d+))?$/);
  if (!m) throw new Error(`Bad mixed number: ${text}`);
  const sign = m[1] === "-" ? -1 : 1;
  const whole = Number(m[2]);
  const n = m[3] ? Number(m[3]) : 0;
  const d = m[4] ? Number(m[4]) : 1;
  return normFrac(sign * (whole * d + n), d);
}

/** Extract "a/b" tokens (with optional unicode/ASCII minus) from a prompt. */
export function promptFractions(text: string): Fraction[] {
  return [...text.matchAll(/([−-]?\d+)\/(\d+)/g)].map((m) => parseFracToken(`${m[1]}/${m[2]}`));
}

/* --------------------------- Linear equations ----------------------- */

export function solveLinearEquation(eq: string): number {
  const normalized = implicitMultiply(normalizeFormula(eq));
  const parts = normalized.split("=");
  if (parts.length !== 2) throw new Error(`Bad equation: ${eq}`);
  // Unknown in the divisor: a ÷ x = b  →  x = a ÷ b.
  const reciprocal = normalized.match(/^(-?\d+)\/x=(-?\d+)$/);
  if (reciprocal) return Number(reciprocal[1]) / Number(reciprocal[2]);
  const f = new Function("x", `return (${parts[0]}) - (${parts[1]});`) as (x: number) => number;
  const f0 = f(0);
  const f1 = f(1);
  const slope = f1 - f0;
  if (Math.abs(slope) < 1e-12) throw new Error(`Equation is not linear in x: ${eq}`);
  return -f0 / slope;
}

export function expectLinearEquationAnswer(q: Question): void {
  const m = q.prompt.match(/^Reši jednačinu: (.+)\. Koliko je x\?$/);
  if (!m) fail(q, "equation prompt not recognised");
  const root = solveLinearEquation(m[1]);
  expect(numericAnswer(q), q.prompt).toBeCloseTo(root, 6);
}

/** Solve |linear expr| = c and return roots sorted descending. */
export function solveAbsEquation(expr: string, c: number): number[] {
  const normalized = implicitMultiply(normalizeFormula(expr));
  const f = new Function("x", `return (${normalized});`) as (x: number) => number;
  const f0 = f(0);
  const slope = f(1) - f0;
  if (Math.abs(slope) < 1e-12) throw new Error(`Not linear: ${expr}`);
  const r1 = (c - f0) / slope;
  const r2 = (-c - f0) / slope;
  return [r1, r2].sort((a, b) => b - a);
}

/* ------------------------- Linear inequalities ---------------------- */

export function canonRel(rel: string): string {
  return rel.replace(/≤/g, "<=").replace(/≥/g, ">=");
}

export function flipRel(rel: string): string {
  return rel === "<" ? ">" : rel === ">" ? "<" : rel === "<=" ? ">=" : "<=";
}

export function satisfiesInequality(ineq: string, x: number): boolean {
  let s = normalizeFormula(ineq).replace(/≤/g, "<=").replace(/≥/g, ">=");
  s = implicitMultiply(s);
  const m = s.match(/^(.+?)(<=|>=|<|>)(.+)$/);
  if (!m) throw new Error(`Bad inequality: ${ineq}`);
  const [, lhs, rel, rhs] = m;
  const l = Number(new Function("x", `return (${lhs});`)(x));
  const r = Number(new Function("x", `return (${rhs});`)(x));
  if (rel === "<") return l < r - 1e-9;
  if (rel === ">") return l > r + 1e-9;
  if (rel === "<=") return l <= r + 1e-9;
  return l >= r - 1e-9;
}

export function solveLinearInequality(ineq: string): { rel: string; value: number } {
  let s = normalizeFormula(ineq).replace(/≤/g, "<=").replace(/≥/g, ">=");
  s = implicitMultiply(s);
  const m = s.match(/^(.+?)(<=|>=|<|>)(.+)$/);
  if (!m) throw new Error(`Bad inequality: ${ineq}`);
  const [, lhs, rel, rhs] = m;
  const f = new Function("x", `return (${lhs}) - (${rhs});`) as (x: number) => number;
  const c = f(0);
  const a = f(1) - c;
  if (Math.abs(a) < 1e-12) throw new Error(`Not linear inequality: ${ineq}`);
  const outRel = a < 0 ? flipRel(rel) : rel;
  const value = -c / a;
  return { rel: outRel, value: Math.round(value * 1e6) / 1e6 };
}

export function parseIneqAnswer(text: string): { rel: string; value: number } {
  const s = compactNum(text).replace(/≤/g, "<=").replace(/≥/g, ">=");
  const m = s.match(/^x(<=|>=|<|>)(-?\d+(?:\.\d+)?)$/);
  if (!m) throw new Error(`Bad inequality answer text: ${text}`);
  return { rel: m[1], value: Number(m[2]) };
}

export function expectIneqAnswer(q: Question, ineq: string): void {
  const solved = solveLinearInequality(ineq);
  const ans = parseIneqAnswer(q.answer);
  expect(ans.rel, q.prompt).toBe(solved.rel);
  expect(ans.value, q.prompt).toBeCloseTo(solved.value, 6);
}

/* -------------------------- Polynomials ----------------------------- */

export type Poly = Map<number, number>;
const SUP_TO_NUM: Record<string, number> = { "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8 };

export function parsePoly(text: string): Poly {
  const s = compactNum(text);
  const map: Poly = new Map();
  if (s === "0") return map;
  const terms = s.match(/[+-]?[^+-]+/g);
  if (!terms || terms.join("") !== s) throw new Error(`Bad polynomial: ${text}`);
  for (const term of terms) {
    const sign = term.startsWith("-") ? -1 : 1;
    const body = term.replace(/^[+-]/, "");
    const m = body.match(/^(\d*)([xy])(?:([²³⁴⁵⁶⁷⁸])|\^(\d+))?$/);
    if (m) {
      const coef = m[1] === "" ? 1 : Number(m[1]);
      const exp = m[3] ? SUP_TO_NUM[m[3]] : m[4] ? Number(m[4]) : 1;
      map.set(exp, (map.get(exp) ?? 0) + sign * coef);
    } else if (/^\d+$/.test(body)) {
      map.set(0, (map.get(0) ?? 0) + sign * Number(body));
    } else {
      throw new Error(`Bad term "${term}" in polynomial: ${text}`);
    }
  }
  for (const [power, coef] of [...map.entries()]) if (coef === 0) map.delete(power);
  return map;
}

export function polyMap(coeffs: number[]): Poly {
  const map: Poly = new Map();
  coeffs.forEach((coef, power) => {
    if (coef !== 0) map.set(power, coef);
  });
  return map;
}

export function polyKey(poly: Poly): string {
  return [...poly.entries()]
    .filter(([, coef]) => coef !== 0)
    .sort((a, b) => a[0] - b[0])
    .map(([power, coef]) => `${power}:${coef}`)
    .join(",");
}

export function polyAdd(a: Poly, b: Poly, sign = 1): Poly {
  const out: Poly = new Map(a);
  for (const [power, coef] of b.entries()) out.set(power, (out.get(power) ?? 0) + sign * coef);
  for (const [power, coef] of [...out.entries()]) if (coef === 0) out.delete(power);
  return out;
}

export function polyMul(a: Poly, b: Poly): Poly {
  const out: Poly = new Map();
  for (const [pa, ca] of a.entries()) {
    for (const [pb, cb] of b.entries()) {
      out.set(pa + pb, (out.get(pa + pb) ?? 0) + ca * cb);
    }
  }
  for (const [power, coef] of [...out.entries()]) if (coef === 0) out.delete(power);
  return out;
}

export function expectPolyAnswer(q: Question, expected: Poly): void {
  expect(polyKey(parsePoly(q.answer)), q.prompt).toBe(polyKey(expected));
}

export function parenFactors(text: string): string[] {
  return [...text.matchAll(/\(([^()]+)\)/g)].map((m) => m[1]);
}

/* --------------------------- Linear systems ------------------------- */

export function linearTwoVar(eq: string): { a: number; b: number; c: number } {
  const norm = implicitMultiply(normalizeFormula(eq));
  const parts = norm.split("=");
  if (parts.length !== 2) throw new Error(`Bad 2-var equation: ${eq}`);
  const f = new Function("x", "y", `return (${parts[0]}) - (${parts[1]});`) as (x: number, y: number) => number;
  const c = f(0, 0);
  return { a: f(1, 0) - c, b: f(0, 1) - c, c };
}

export function solveLinearSystemSystem(eq1: string, eq2: string): { x: number; y: number } {
  const e1 = linearTwoVar(eq1);
  const e2 = linearTwoVar(eq2);
  const det = e1.a * e2.b - e2.a * e1.b;
  if (Math.abs(det) < 1e-12) throw new Error(`System is dependent: ${eq1}; ${eq2}`);
  const x = (-e1.c * e2.b + e1.b * e2.c) / det;
  const y = (-e1.a * e2.c + e1.c * e2.a) / det;
  return { x, y };
}

export function parsePairAnswer(text: string): { x: number; y: number } {
  const s = text.replace(/−/g, "-").replace(/\s+/g, "");
  const m = s.match(/^\((-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)\)$/);
  if (!m) throw new Error(`Bad pair answer: ${text}`);
  return { x: Number(m[1]), y: Number(m[2]) };
}

export function expectSystemAnswer(q: Question, eq1: string, eq2: string): void {
  const solved = solveLinearSystemSystem(eq1, eq2);
  const got = parsePairAnswer(q.answer);
  expect(got.x, q.prompt).toBeCloseTo(solved.x, 6);
  expect(got.y, q.prompt).toBeCloseTo(solved.y, 6);
}

export function systemSolutionKind(eq1: string, eq2: string): "unique" | "none" | "infinite" {
  const e1 = linearTwoVar(eq1);
  const e2 = linearTwoVar(eq2);
  const det = e1.a * e2.b - e2.a * e1.b;
  if (Math.abs(det) > 1e-9) return "unique";
  const consistent = Math.abs(e1.a * e2.c - e2.a * e1.c) < 1e-9 && Math.abs(e1.b * e2.c - e2.b * e1.c) < 1e-9;
  return consistent ? "infinite" : "none";
}

/* --------------------------- Number theory -------------------------- */

export function gcdOracle(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

export function lcmOracle(a: number, b: number): number {
  return Math.abs((a * b) / gcdOracle(a, b));
}

export function isPrimeOracle(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}

export function isSquareFree(n: number): boolean {
  for (let p = 2; p * p <= n; p++) {
    if (n % (p * p) === 0) return false;
  }
  return true;
}

/* ------------------------------ Geometry ---------------------------- */

export function expectPerimeterPrompt(q: Question): boolean {
  const p = q.prompt;
  let m: RegExpMatchArray | null;
  if ((m = p.match(/^Kvadrat ima stranicu (\d+) cm\. Koliki je njegov obim\?$/))) {
    expectNum(q, 4 * Number(m[1]));
    return true;
  }
  if ((m = p.match(/^Pravougaonik ima stranice (\d+) cm i (\d+) cm\. Koliki je njegov obim\?$/))) {
    expectNum(q, 2 * (Number(m[1]) + Number(m[2])));
    return true;
  }
  if ((m = p.match(/^Trougao ima stranice (\d+) cm, (\d+) cm i (\d+) cm\. Koliki je njegov obim\?$/))) {
    expectNum(q, Number(m[1]) + Number(m[2]) + Number(m[3]));
    return true;
  }
  if ((m = p.match(/^Jednakostranični trougao ima stranicu (\d+) cm\. Koliki je njegov obim\?$/))) {
    expectNum(q, 3 * Number(m[1]));
    return true;
  }
  if ((m = p.match(/^Obim pravougaonika je (\d+) cm, a jedna stranica je (\d+) cm\. Kolika je druga stranica\?$/))) {
    expectNum(q, Number(m[1]) / 2 - Number(m[2]));
    return true;
  }
  if ((m = p.match(/^Obim kvadrata je (\d+) cm\. Kolika je njegova stranica\?$/))) {
    expectNum(q, Number(m[1]) / 4);
    return true;
  }
  return false;
}

export function expectAreaPrompt(q: Question): boolean {
  const p = q.prompt;
  let m: RegExpMatchArray | null;
  if ((m = p.match(/^Pravougaonik je dug (\d+) cm i širok (\d+) cm\. Kolika je njegova površina u cm²\?$/))) {
    expectNum(q, Number(m[1]) * Number(m[2]));
    return true;
  }
  if ((m = p.match(/^Kvadrat ima stranicu (\d+) cm\. Kolika je njegova površina u cm²\?$/))) {
    expectNum(q, Number(m[1]) ** 2);
    return true;
  }
  if ((m = p.match(/^Površina pravougaonika je (\d+) cm², a dužina (\d+) cm\. Kolika je širina\?$/))) {
    expectNum(q, Number(m[1]) / Number(m[2]));
    return true;
  }
  if ((m = p.match(/^Površina kvadrata je (\d+) cm²\. Kolika je njegova stranica\?$/))) {
    expectNum(q, Math.sqrt(Number(m[1])));
    return true;
  }
  return false;
}

export function expectVolumePrompt(q: Question): boolean {
  const p = q.prompt;
  let m: RegExpMatchArray | null;
  if ((m = p.match(/^Kocka ima ivicu (\d+) cm\. Kolika je njena zapremina u cm³\?$/))) {
    expectNum(q, Number(m[1]) ** 3);
    return true;
  }
  if ((m = p.match(/^Kvadar ima dimenzije (\d+) cm, (\d+) cm i (\d+) cm\. Kolika je njegova zapremina u cm³\?$/))) {
    expectNum(q, Number(m[1]) * Number(m[2]) * Number(m[3]));
    return true;
  }
  if ((m = p.match(/^Zapremina kvadra je (\d+) cm³, a dve ivice su (\d+) cm i (\d+) cm\. Kolika je treća ivica\?$/))) {
    expectNum(q, Number(m[1]) / (Number(m[2]) * Number(m[3])));
    return true;
  }
  return false;
}

export function expectCompareSymbolPrompt(q: Question): boolean {
  const m = q.prompt.match(/^Koji znak treba da stoji na mestu \?: (.+) \? (.+)$/);
  if (!m) return false;
  const parse = (text: string): number => {
    const normalized = text.replace(/−/g, "-").replace(/\./g, "").trim();
    if (!/^-?\d+$/.test(normalized)) throw new Error(`Bad compare operand: ${text}`);
    return Number(normalized);
  };
  const a = parse(m[1]);
  const b = parse(m[2]);
  expect(q.answer).toBe(a < b ? "<" : a > b ? ">" : "=");
  return true;
}

/** Unit sizes for word-based conversion prompts (base units: m, g, ml, s). */
export const UNIT_SIZE: Record<string, number> = {
  kilometar: 1000,
  kilometra: 1000,
  kilometara: 1000,
  metar: 1,
  metra: 1,
  metara: 1,
  decimetar: 0.1,
  decimetra: 0.1,
  decimetara: 0.1,
  centimetar: 0.01,
  centimetra: 0.01,
  centimetara: 0.01,
  milimetara: 0.001,
  tona: 1_000_000,
  tone: 1_000_000,
  kilogram: 1000,
  kilograma: 1000,
  grama: 1,
  litar: 1000,
  litra: 1000,
  litara: 1000,
  decilitar: 100,
  decilitra: 100,
  decilitara: 100,
  centilitar: 10,
  centilitra: 10,
  centilitara: 10,
  mililitara: 1,
  dan: 86400,
  dana: 86400,
  sat: 3600,
  sata: 3600,
  sati: 3600,
  minut: 60,
  minuta: 60,
  sekundi: 1,
};

export function expectUnitConversionPrompt(q: Question): boolean {
  const m = q.prompt.match(/^Koliko ([a-zšđčćž]+) ima (\d+) ([a-zšđčćž]+)\?$/);
  if (!m) return false;
  const small = UNIT_SIZE[m[1]];
  const big = UNIT_SIZE[m[3]];
  if (small === undefined || big === undefined) throw new Error(`Unknown unit in prompt: ${q.prompt}`);
  expectNum(q, Number(m[2]) * (big / small), "close");
  return true;
}
