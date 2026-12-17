import { describe, expect, it } from "vitest";
import { ALL_LESSONS, getLessonById, topics } from "@/lib/courses";
import { SKILLS, SKILL_IDS, SKILL_MAP, getPrerequisiteClosure } from "@/lib/skills";
import { checkAnswer, hasAnswerInput, sanitizeTypedAnswer } from "./check-answer";
import {
  gcd,
  lcm,
  parseFraction,
  simplify,
  type Fraction,
} from "./fractions";
import { assertValidQuestion, generateDemoQuestion, generateLessonQuestions } from "./generator";
import {
  COMEBACK_GAP,
  COMEBACK_XP,
  FIRST_TRY_XP,
  continueLesson,
  createLessonSession,
  currentItem,
  lessonAccuracy,
  missedCount,
  submitAnswer,
  type LessonState,
} from "./session";
import { templates } from "./templates";
import type { Question } from "./types";

const SEEDS = Array.from({ length: 60 }, (_, index) => index * 7919 + 13);

function answerValue(q: Question): Fraction {
  const parsed = parseFraction(q.answer);
  if (!parsed) throw new Error(`Answer is not a number: ${q.answer} in ${q.prompt}`);
  return parsed;
}

function expectValue(q: Question, expected: Fraction) {
  const actual = answerValue(q);
  const want = simplify(expected.n, expected.d);
  expect(
    { n: actual.n, d: actual.d },
    `${q.templateId}: ${q.prompt} -> ${q.answer}, expected ${want.n}/${want.d}`,
  ).toEqual(want);
}

/* Independent parsers/evaluators for the algebra and limit oracles. */

function normalizeMath(text: string): string {
  return text.replace(/−/g, "-").replace(/\s+/g, "");
}

function parseQuadratic(text: string): [number, number, number] {
  const t = normalizeMath(text);
  const m = t.match(/^(-?\d*)x²(?:([+-])(\d*)x)?(?:([+-])(\d+))?$/);
  if (!m) throw new Error(`Cannot parse quadratic: ${text}`);
  const a = m[1] === "" || m[1] === "+" ? 1 : m[1] === "-" ? -1 : Number(m[1]);
  const b = m[2] ? (m[2] === "-" ? -1 : 1) * (m[3] === "" ? 1 : Number(m[3])) : 0;
  const c = m[4] ? (m[4] === "-" ? -1 : 1) * Number(m[5]) : 0;
  return [a, b, c];
}

function parseLinearFactor(text: string): [number, number] {
  const m = normalizeMath(text).match(/^\((-?\d*)x(?:([+-])(\d+))?\)$/);
  if (!m) throw new Error(`Cannot parse linear factor: ${text}`);
  const a = m[1] === "" || m[1] === "+" ? 1 : m[1] === "-" ? -1 : Number(m[1]);
  const b = m[2] ? (m[2] === "-" ? -1 : 1) * Number(m[3]) : 0;
  return [a, b];
}

function parseFactored(text: string): [number, number, number] {
  const t = normalizeMath(text);
  const m = t.match(/^(\([^)]*\))(\([^)]*\))$/);
  if (!m) throw new Error(`Cannot parse factored form: ${text}`);
  const [a, b] = parseLinearFactor(m[1]);
  const [c, d] = parseLinearFactor(m[2]);
  return [a * c, a * d + b * c, b * d];
}

function evalAt(text: string, x: number, y = 0): number {
  const expr = text
    .replace(/−/g, "-")
    .replace(/x²/g, "(x*x)")
    .replace(/\)\(/g, ")*(")
    .replace(/(\d)([xy(])/g, "$1*$2")
    .replace(/([xy])\(/g, "$1*(")
    .replace(/\)([xy])/g, ")*$1");
  const fn = new Function("x", "y", `return (${expr});`);
  return Number(fn(x, y));
}

function evalRadical(text: string): number {
  const t = text.replace(/\s+/g, "");
  let m = t.match(/^(\d+)\/√(\d+)$/);
  if (m) return Number(m[1]) / Math.sqrt(Number(m[2]));
  m = t.match(/^(\d*)(?:√(\d+))?(?:\/(\d+))?$/);
  if (!m || t === "") throw new Error(`Cannot evaluate radical expression: ${text}`);
  const coeff = m[1] === "" ? 1 : Number(m[1]);
  const radical = m[2] ? Math.sqrt(Number(m[2])) : 1;
  const den = m[3] ? Number(m[3]) : 1;
  return (coeff * radical) / den;
}

function parseXYFactor(text: string, variable: "x" | "y"): number {
  const m = normalizeMath(text).match(new RegExp(`^\\(${variable}(?:([+-])(\\d+))?\\)$`));
  if (!m) throw new Error(`Cannot parse ${variable} factor: ${text}`);
  return m[1] ? (m[1] === "-" ? -1 : 1) * Number(m[2]) : 0;
}

function expandXYFactored(text: string): [number, number, number, number] {
  const m = normalizeMath(text).match(/^(\([^)]*\))(\([^)]*\))$/);
  if (!m) throw new Error(`Cannot parse grouped factors: ${text}`);
  const parts = [m[1], m[2]];
  const yIndex = parts.findIndex((part) => part.includes("y"));
  const xIndex = yIndex === 0 ? 1 : 0;
  const cX = parseXYFactor(parts[xIndex], "x");
  const cY = parseXYFactor(parts[yIndex], "y");
  // (x + cX)(y + cY) = xy + cY·x + cX·y + cX·cY
  return [1, cY, cX, cX * cY];
}

function parseSignedNumberText(text: string): number {
  return Number(normalizeMath(text));
}

function parseSlopeValue(text: string): number | null {
  if (text === "undefined") return null;
  const parsed = parseFraction(normalizeMath(text));
  return parsed ? parsed.n / parsed.d : null;
}

function parseRootSet(text: string): number[] {
  const m = normalizeMath(text).match(/^x=(-?\d+)orx=(-?\d+)$/);
  if (!m) throw new Error(`Cannot parse root set: ${text}`);
  return [Number(m[1]), Number(m[2])].sort((a, b) => a - b);
}

function integerRootsOf(a: number, b: number, c: number): number[] {
  const roots: number[] = [];
  for (let r = -30; r <= 30; r++) {
    if (a * r * r + b * r + c === 0 && !roots.includes(r)) roots.push(r);
  }
  return roots.sort((x, y) => x - y);
}

function parseCompletedSquare(text: string): [number, number, number] | null {
  const m = normalizeMath(text).match(/^\(x([+-])(\d+)\)²$/);
  if (!m) return null;
  const h = (m[1] === "-" ? -1 : 1) * Number(m[2]);
  return [1, 2 * h, h * h];
}

function parseLinearExpr(text: string): [number, number] | null {
  const m = normalizeMath(text).match(/^(\d*)x(?:\+(\d+))?$/);
  if (!m) return null;
  return [m[1] === "" ? 1 : Number(m[1]), m[2] ? Number(m[2]) : 0];
}

const SUPERSCRIPT_VALUE: Record<string, number> = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6 };

function parsePercent(text: string): number {
  const m = text.match(/^(-?\d+(?:\.\d+)?)%$/);
  if (!m) throw new Error(`Cannot parse percent: ${text}`);
  return Number(m[1]);
}

/** Independent oracle for generated prompts. Returns nothing; throws if wrong. */
function verifyQuestion(q: Question): void {
  const p = q.prompt;
  const t = q.templateId;
  let m: RegExpMatchArray | null;

  if ((m = p.match(/^What is (\d+) \+ (\d+)\?$/))) {
    expect(Number(q.answer)).toBe(Number(m[1]) + Number(m[2]));
  } else if ((m = p.match(/^What is (\d+) − (\d+)\?$/))) {
    expect(Number(q.answer)).toBe(Number(m[1]) - Number(m[2]));
  } else if ((m = p.match(/^What is (\d+) × (\d+)\?$/))) {
    expect(Number(q.answer)).toBe(Number(m[1]) * Number(m[2]));
  } else if ((m = p.match(/^What is (\d+) ÷ (\d+)\?$/))) {
    expect(Number(m[1]) % Number(m[2])).toBe(0);
    expect(Number(q.answer)).toBe(Number(m[1]) / Number(m[2]));
  } else if ((m = p.match(/^What is (\d+) \+ (\d+) × (\d+)\?$/))) {
    expect(Number(q.answer)).toBe(Number(m[1]) + Number(m[2]) * Number(m[3]));
  } else if ((m = p.match(/^What is \((\d+) \+ (\d+)\) × (\d+)\?$/))) {
    expect(Number(q.answer)).toBe((Number(m[1]) + Number(m[2])) * Number(m[3]));
  } else if ((m = p.match(/^What is (\d+) − (\d+) × (\d+)\?$/))) {
    expect(Number(q.answer)).toBe(Number(m[1]) - Number(m[2]) * Number(m[3]));
  } else if ((m = p.match(/^What is \((\d+) \+ (\d+)\) ÷ (\d+)\?$/))) {
    expect(Number(m[1]) + Number(m[2])).toBe(Number(m[3]) * Number(q.answer));
    expect(Number(q.answer)).toBe((Number(m[1]) + Number(m[2])) / Number(m[3]));
  } else if ((m = p.match(/^What is (\d+) × (\d+) − (\d+)\?$/))) {
    expect(Number(q.answer)).toBe(Number(m[1]) * Number(m[2]) - Number(m[3]));
  } else if ((m = p.match(/^Find the missing number: (\d+) \+ \? = (\d+)$/))) {
    expect(Number(q.answer)).toBe(Number(m[2]) - Number(m[1]));
  } else if ((m = p.match(/^Find the missing number: (\d+) − \? = (\d+)$/))) {
    expect(Number(q.answer)).toBe(Number(m[1]) - Number(m[2]));
  } else if ((m = p.match(/^Find the missing number: (\d+) ÷ \? = (\d+)$/))) {
    expect(Number(q.answer)).toBe(Number(m[1]) / Number(m[2]));
  } else if ((m = p.match(/^Find the missing factor: (\?|\d+) × (\?|\d+) = (\d+)$/))) {
    const product = Number(m[3]);
    const known = m[1] === "?" ? Number(m[2]) : Number(m[1]);
    expect(Number(q.answer) * known).toBe(product);
  } else if ((m = p.match(/^What is \((\d+)\/(\d+)\) \+ \((\d+)\/(\d+)\)\?$/))) {
    // not used, fractions use MathText-less syntax below
  } else if ((m = p.match(/^What is (\d+)\/(\d+) \+ (\d+)\/(\d+)\?$/))) {
    expectValue(q, { n: Number(m[1]) + Number(m[3]), d: Number(m[2]) });
    expect(m[2]).toBe(m[4]);
  } else if ((m = p.match(/^What is (\d+)\/(\d+) − (\d+)\/(\d+)\?$/))) {
    expectValue(q, { n: Number(m[1]) - Number(m[3]), d: Number(m[2]) });
    expect(m[2]).toBe(m[4]);
  } else if ((m = p.match(/^What is (\d+)\/(\d+) of (\d+)\?$/))) {
    expect(Number(q.answer)).toBe((Number(m[1]) * Number(m[3])) / Number(m[2]));
  } else if ((m = p.match(/^If (\d+)\/(\d+) of a number is (\d+), what is the whole number\?$/))) {
    expect((Number(m[1]) * Number(q.answer)) / Number(m[2])).toBe(Number(m[3]));
  } else if (t === "missingNumerator") {
    m = p.match(/^Find the missing numerator: (\d+)\/(\d+) = \?\/(\d+)$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    expect(Number(q.answer) * Number(m[2])).toBe(Number(m[1]) * Number(m[3]));
  } else if (t === "missingDenominator") {
    m = p.match(/^Find the missing denominator: (\d+)\/(\d+) = (\d+)\/\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    expect(Number(m[1]) * Number(q.answer)).toBe(Number(m[2]) * Number(m[3]));
  } else if (t === "missingNumeratorLike") {
    m = p.match(/^Find the missing numerator: \?\/(\d+) \+ (\d+)\/(\d+) = (\d+)\/(\d+)$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    expect(m[1]).toBe(m[3]);
    expect(m[3]).toBe(m[5]);
    expect(Number(q.answer) + Number(m[2])).toBe(Number(m[4]));
  } else if (t === "nameNumerator" || t === "nameDenominator") {
    m = p.match(/^In the fraction (\d+)\/(\d+), which number is the (numerator|denominator)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    expect(Number(q.answer)).toBe(m[3] === "numerator" ? Number(m[1]) : Number(m[2]));
  } else if (t === "fractionFromBar" || t === "shadedChoice") {
    if (!q.visual) throw new Error("Fraction bar question is missing its visual");
    expectValue(q, { n: q.visual.filled, d: q.visual.parts });
    expect(q.visual.parts).toBeGreaterThan(1);
    expect(q.visual.filled).toBeGreaterThan(0);
    expect(q.visual.filled).toBeLessThan(q.visual.parts);
  } else if (t === "fractionFromStory") {
    m = p.match(/cut into (\d+) equal slices\. (\d+) (?:slices are|slice is) eaten/);
    if (m) {
      const parts = Number(m[1]);
      const eaten = Number(m[2]);
      if (p.includes("What fraction of the pizza is eaten?")) expectValue(q, { n: eaten, d: parts });
      else if (p.includes("What fraction of the pizza is left?")) expectValue(q, { n: parts - eaten, d: parts });
      else throw new Error(`Unexpected pizza prompt: ${p}`);
    } else if ((m = p.match(/split into (\d+) equal plots\. (\d+) (?:plots are|plot is) planted/))) {
      expectValue(q, { n: Number(m[2]), d: Number(m[1]) });
    } else if ((m = p.match(/has (\d+) equal chapters\. You have read (\d+) of them/))) {
      expectValue(q, { n: Number(m[2]), d: Number(m[1]) });
    } else {
      throw new Error(`Unexpected story prompt: ${p}`);
    }
  } else if (t === "compareSymbol") {
    m = p.match(/^Which symbol makes this true\? (\d+)\/(\d+) \? (\d+)\/(\d+)$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const left = Number(m[1]) * Number(m[4]);
    const right = Number(m[3]) * Number(m[2]);
    expect(q.answer).toBe(left < right ? "<" : left > right ? ">" : "=");
    expect(q.options).toHaveLength(3);
  } else if (t === "chooseLarger") {
    expect(q.options).toHaveLength(2);
    const values = (q.options ?? []).map((option) => parseFraction(option)!);
    const cmp = values[0].n * values[1].d - values[1].n * values[0].d;
    const larger = cmp > 0 ? q.options![0] : q.options![1];
    expect(q.answer).toBe(larger);
  } else if (t === "chooseSmallest") {
    expect(q.options).toHaveLength(3);
    const values = (q.options ?? []).map((option) => parseFraction(option)!);
    const sorted = [...q.options!].sort((a, b) => {
      const fa = parseFraction(a)!;
      const fb = parseFraction(b)!;
      return fa.n * fb.d - fb.n * fa.d;
    });
    expect(q.answer).toBe(sorted[0]);
    expect(new Set(values.map((v) => `${v.n}/${v.d}`)).size).toBe(3);
  } else if (t === "benchmarkHalf") {
    expect(q.options).toHaveLength(4);
    const winners = (q.options ?? []).filter((option) => {
      const f = parseFraction(option)!;
      return 2 * f.n > f.d;
    });
    expect(winners).toEqual([q.answer]);
  } else if (t === "chooseEquivalent") {
    m = p.match(/^Which fraction is equivalent to (\d+)\/(\d+)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const base = { n: Number(m[1]), d: Number(m[2]) };
    expect(gcd(base.n, base.d)).toBe(1);
    expect(q.options).toHaveLength(4);
    const equivalent = (q.options ?? []).filter((option) => {
      const f = parseFraction(option)!;
      return f.n === base.n && f.d === base.d;
    });
    expect(equivalent).toEqual([q.answer]);
  } else if (t === "equivalentOrNot") {
    m = p.match(/^Is (\d+)\/(\d+) equivalent to (\d+)\/(\d+)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const left = Number(m[1]) * Number(m[4]);
    const right = Number(m[3]) * Number(m[2]);
    expect(q.answer).toBe(left === right ? "Yes" : "No");
  } else if (t === "simplifyFraction") {
    m = p.match(/^Write (\d+)\/(\d+) in simplest form\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    expectValue(q, { n: Number(m[1]), d: Number(m[2]) });
    const answer = parseFraction(q.answer)!;
    expect(gcd(answer.n, answer.d)).toBe(1);
    expect(q.requireSimplified).toBe(true);
  } else if (t === "wordProblemAdd") {
    const fractions = [...p.matchAll(/(\d+)\/(\d+)/g)];
    expect(fractions.length).toBe(2);
    const [n1, d1, n2, d2] = fractions.flatMap((x) => [Number(x[1]), Number(x[2])]);
    expectValue(q, { n: n1 * d2 + n2 * d1, d: d1 * d2 });
  } else if (t === "wordProblemSub") {
    const fractions = [...p.matchAll(/(\d+)\/(\d+)/g)];
    expect(fractions.length).toBe(2);
    const n1 = Number(fractions[0][1]);
    const d1 = Number(fractions[0][2]);
    const n2 = Number(fractions[1][1]);
    const d2 = Number(fractions[1][2]);
    expectValue(q, { n: n1 * d2 - n2 * d1, d: d1 * d2 });
  } else if (t === "fractionOfAmountReverse") {
    // covered by regex branch above
  } else if (t === "wordProblemFractionOf") {
    const fractions = [...p.matchAll(/(\d+)\/(\d+)/g)];
    const numbers = [...p.matchAll(/\b(\d+)\b/g)].map((x) => Number(x[1]));
    expect(fractions.length).toBe(1);
    const frac = { n: Number(fractions[0][1]), d: Number(fractions[0][2]) };
    const amount = numbers.find((n) => n !== frac.n && n !== frac.d && n > frac.d)!;
    expect(Number(q.answer)).toBe((frac.n * amount) / frac.d);
  } else if (t === "remainingFractionOfAmount") {
    const fracMatch = p.match(/(\d+)\/(\d+)/);
    if (!fracMatch) throw new Error(`Unexpected prompt: ${p}`);
    const amount = Number(p.match(/(\d+)\s+(?:seats|cookies|jars|spaces)/i)![1]);
    const f = { n: Number(fracMatch[1]), d: Number(fracMatch[2]) };
    expect(Number(q.answer)).toBe(amount - (f.n * amount) / f.d);
  } else if (t === "sharingStory") {
    const nums = [...p.matchAll(/\d+/g)].map((x) => Number(x[0]));
    expect(q.answer).toBe(String(nums[0] / nums[1]));
  } else if (t === "divideLarger") {
    // handled by generic division branch
  } else if (t === "polyMultiply") {
    m = p.match(/^Expand (.+)\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const target = parseFactored(m[1]);
    expect(parseQuadratic(q.answer)).toEqual(target);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(parseQuadratic(option)).not.toEqual(target);
    }
  } else if (t === "specialProductDiffSquares") {
    m = p.match(/^Expand \(x \+ (\d+)\)\(x − (\d+)\)\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    expect(m[1]).toBe(m[2]);
    const target: [number, number, number] = [1, 0, -(Number(m[1]) ** 2)];
    expect(parseQuadratic(q.answer)).toEqual(target);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(parseQuadratic(option)).not.toEqual(target);
    }
  } else if (t === "conjugateProduct") {
    m = p.match(/^What is \(√(\d+) − (\d+)\)\(√(\d+) \+ (\d+)\)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    expect(m[1]).toBe(m[3]);
    expect(m[2]).toBe(m[4]);
    expect(Number(q.answer)).toBe(Number(m[1]) - Number(m[2]) ** 2);
  } else if (t === "factorGcf") {
    m = p.match(/^Factor out the GCF: (\d+)x² \+ (\d+)x\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const A = Number(m[1]);
    const B = Number(m[2]);
    const g = gcd(A, B);
    const coefM = A / g;
    const coefN = B / g;
    const expected = `${g}x(${coefM}x + ${coefN})`;
    // Factoring only the number is a deliberate misconception distractor: equal
    // in value, but it does not factor out the full GCF (the x is still inside).
    const partiallyFactored = `${g}(${coefM}x² + ${coefN}x)`;
    expect(q.answer).toBe(expected);
    const targetAt2 = evalAt(`${A}x² + ${B}x`, 2);
    expect(evalAt(q.answer, 2)).toBe(targetAt2);
    for (const option of q.options ?? []) {
      if (option === q.answer || option === partiallyFactored) continue;
      expect(evalAt(option, 2), `${option} should not equal ${A}x² + ${B}x`).not.toBe(targetAt2);
    }
  } else if (t === "factorMonic" || t === "factorNonMonic") {
    m = p.match(/^Factor (.+)\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const target = parseQuadratic(m[1]);
    expect(parseFactored(q.answer)).toEqual(target);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(parseFactored(option)).not.toEqual(target);
    }
  } else if (t === "factorDiffSquares") {
    if (q.format === "choice") {
      m = p.match(/^Factor (.+)\.$/);
      if (!m) throw new Error(`Unexpected prompt: ${p}`);
      const target = parseQuadratic(m[1]);
      expect(target[1]).toBe(0);
      expect(parseFactored(q.answer)).toEqual(target);
      for (const option of q.options ?? []) {
        if (option !== q.answer) expect(parseFactored(option)).not.toEqual(target);
      }
    } else {
      m = p.match(/^(.+) = \(x − (\d+)\)\(x \+ \?\)\. What number goes in the box\?$/);
      if (!m) throw new Error(`Unexpected prompt: ${p}`);
      const a = Number(m[2]);
      expect(parseQuadratic(m[1])).toEqual([1, 0, -a * a]);
      expect(Number(q.answer)).toBe(a);
    }
  } else if (t === "factorByGrouping") {
    m = p.match(/^Factor by grouping: xy \+ (\d+)x \+ (\d+)y \+ (\d+)\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const A = Number(m[1]);
    const B = Number(m[2]);
    const C = Number(m[3]);
    expect(C).toBe(A * B);
    const target: [number, number, number, number] = [1, A, B, C];
    expect(expandXYFactored(q.answer)).toEqual(target);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(expandXYFactored(option)).not.toEqual(target);
    }
  } else if (t === "rationalSimplifyDiffSquares") {
    m = p.match(/^Simplify: \(x² − (\d+)\)\/\(x ([+−]) (\d+)\)\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const aSquared = Number(m[1]);
    const a = Math.sqrt(aSquared);
    expect(a * a).toBe(aSquared);
    expect(Number(m[3])).toBe(a);
    const answerSign = m[2] === "−" ? "+" : "−";
    expect(q.answer).toBe(`x ${answerSign} ${a}`);
  } else if (t === "rationalSimplifyGcf") {
    m = p.match(/^Simplify: \((\d+)x² \+ (\d+)x\)\/\((\d+)x\)\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const A = Number(m[1]);
    const B = Number(m[2]);
    const k = Number(m[3]);
    expect(A % k).toBe(0);
    expect(B % k).toBe(0);
    expect(q.answer).toBe(`${A / k}x + ${B / k}`);
  } else if (t === "squareRootSimplify") {
    m = p.match(/^Simplify √(\d+)\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const radicand = Number(m[1]);
    const am = q.answer.match(/^(\d+)√(\d+)$/);
    if (!am) throw new Error(`Unexpected root answer: ${q.answer}`);
    expect(Number(am[1]) ** 2 * Number(am[2])).toBe(radicand);
    for (const option of q.options ?? []) {
      if (option !== q.answer) {
        expect(evalRadical(option), `${option} should not equal ${q.answer}`).not.toBeCloseTo(
          evalRadical(q.answer),
          8,
        );
      }
    }
  } else if (t === "rationalizeDenominator") {
    let target: number;
    if ((m = p.match(/^Rationalize the denominator: 1\/√(\d+)\.$/))) {
      target = 1 / Math.sqrt(Number(m[1]));
    } else if ((m = p.match(/^(?:Simplify by rationalizing the denominator|Rationalize the denominator): (\d+)\/√(\d+)\.$/))) {
      target = Number(m[1]) / Math.sqrt(Number(m[2]));
    } else {
      throw new Error(`Unexpected prompt: ${p}`);
    }
    expect(evalRadical(q.answer)).toBeCloseTo(target, 10);
    for (const option of q.options ?? []) {
      if (option !== q.answer) {
        expect(evalRadical(option), `${option} should not equal ${q.answer}`).not.toBeCloseTo(
          target,
          10,
        );
      }
    }
  } else if (t === "limitDirectSubstitution") {
    m = p.match(/^What is the limit as x → (\d+) of (.+)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const x = Number(m[1]);
    const [A, B, C] = parseQuadratic(m[2]);
    expect(Number(q.answer)).toBe(A * x * x + B * x + C);
  } else if (t === "limitExpandDifferenceQuotient") {
    m = p.match(/^What is the limit as h → 0 of \(\((\d+) \+ h\)² − (\d+)\)\/h\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const x = Number(m[1]);
    expect(Number(m[2])).toBe(x * x);
    expect(Number(q.answer)).toBe(2 * x);
  } else if (t === "limitFactorDiffSquares") {
    m = p.match(/^What is the limit as x → (\d+) of \(x² − (\d+)\)\/\(x − (\d+)\)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const a = Number(m[1]);
    expect(Number(m[2])).toBe(a * a);
    expect(Number(m[3])).toBe(a);
    expect(Number(q.answer)).toBe(2 * a);
  } else if (t === "limitFactorTrinomial") {
    m = p.match(/^What is the limit as x → (\d+) of \((.+)\)\/\(x − (\d+)\)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const x = Number(m[1]);
    expect(Number(m[3])).toBe(x);
    const [A, B, C] = parseQuadratic(m[2]);
    expect(A * x * x + B * x + C).toBe(0);
    expect(Number(q.answer)).toBe(2 * A * x + B);
  } else if (t === "limitByRationalizing") {
    m = p.match(/^What is the limit as x → 0 of \(√\(x \+ (\d+)\) − (\d+)\)\/x\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const c = Number(m[2]);
    expect(Number(m[1])).toBe(c * c);
    expectValue(q, { n: 1, d: 2 * c });
  } else if (t === "decimalAdd" || t === "decimalSubtract" || t === "decimalMultiply") {
    m = p.match(/^What is (-?\d+(?:\.\d+)?) ([+−×]) (-?\d+(?:\.\d+)?)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const a = Number(m[1]);
    const b = Number(m[3]);
    const expected = m[2] === "+" ? a + b : m[2] === "−" ? a - b : a * b;
    expect(Number(q.answer)).toBeCloseTo(expected, 9);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBeCloseTo(expected, 9);
    }
  } else if (t === "compareDecimals") {
    m = p.match(/^Which symbol makes this true\? (-?\d+(?:\.\d+)?) \? (-?\d+(?:\.\d+)?)$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const left = Number(m[1]);
    const right = Number(m[2]);
    expect(q.answer).toBe(left < right ? "<" : left > right ? ">" : "=");
  } else if (t === "fractionToDecimal") {
    m = p.match(/^Write (\d+)\/(\d+) as a decimal\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const expected = Number(m[1]) / Number(m[2]);
    expect(Number(q.answer)).toBeCloseTo(expected, 9);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBeCloseTo(expected, 9);
    }
  } else if (t === "decimalToPercent") {
    m = p.match(/^Which percent is equal to (-?\d+(?:\.\d+)?)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const expected = Number(m[1]) * 100;
    expect(parsePercent(q.answer)).toBeCloseTo(expected, 8);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(parsePercent(option)).not.toBeCloseTo(expected, 8);
    }
  } else if (t === "percentToFraction") {
    m = p.match(/^Write (\d+)% as a fraction in simplest form\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    expectValue(q, { n: Number(m[1]), d: 100 });
    if (q.format === "input") expect(q.requireSimplified).toBe(true);
  } else if (t === "fractionToPercent") {
    m = p.match(/^Write (\d+)\/(\d+) as a percent\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const expected = (Number(m[1]) / Number(m[2])) * 100;
    expect(parsePercent(q.answer)).toBeCloseTo(expected, 8);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(parsePercent(option)).not.toBeCloseTo(expected, 8);
    }
  } else if (t === "simplifyRatio") {
    m = p.match(/^Simplify the ratio (\d+):(\d+)\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const a = Number(m[1]);
    const b = Number(m[2]);
    const g = gcd(a, b);
    const pRed = a / g;
    const qRed = b / g;
    expect(q.answer).toBe(`${pRed}:${qRed}`);
    const unsimplified = `${a}:${b}`;
    for (const option of q.options ?? []) {
      if (option === q.answer || option === unsimplified) continue;
      const [c, d] = option.split(":").map(Number);
      expect(c * qRed === d * pRed, `${option} should not be equivalent to ${pRed}:${qRed}`).toBe(false);
    }
  } else if (t === "unitRate") {
    m = p.match(/ (\d+) [a-z]+ in (\d+) [a-z]+\. What is the rate in /);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const total = Number(m[1]);
    const time = Number(m[2]);
    expect(total % time).toBe(0);
    expect(Number(q.answer)).toBe(total / time);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBe(total / time);
    }
  } else if (t === "solveProportion") {
    m = p.match(/^Solve for x: (\d+)\/(\d+) = x\/(\d+)\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const a = Number(m[1]);
    const b = Number(m[2]);
    const d = Number(m[3]);
    expect((a * d) % b).toBe(0);
    expect(Number(q.answer)).toBe((a * d) / b);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBe((a * d) / b);
    }
  } else if (t === "percentOfNumber") {
    m = p.match(/^What is (\d+)% of (\d+)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const expected = (Number(m[1]) * Number(m[2])) / 100;
    expect(Number.isInteger(expected)).toBe(true);
    expect(Number(q.answer)).toBe(expected);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBe(expected);
    }
  } else if (t === "percentDiscount") {
    m = p.match(/^A jacket costs \$(\d+)\. It is (\d+)% off\. What is the sale price in dollars\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const price = Number(m[1]);
    const pct = Number(m[2]);
    const expected = (price * (100 - pct)) / 100;
    expect(Number(q.answer)).toBe(expected);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBe(expected);
    }
  } else if (t === "percentChange") {
    m = p.match(/^The price of a jacket (rises|falls) from \$(\d+) to \$(\d+)\. What is the percent (increase|decrease), as a percentage\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const base = Number(m[2]);
    const next = Number(m[3]);
    expect((m[1] === "rises") === (next > base)).toBe(true);
    expect((m[4] === "increase") === (next > base)).toBe(true);
    const expected = (Math.abs(next - base) / base) * 100;
    expect(Number.isInteger(expected)).toBe(true);
    expect(Number(q.answer)).toBe(expected);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBe(expected);
    }
  } else if (t === "integerAddSubtract") {
    m = normalizeMath(p).match(/^Whatis(-?\d+)([+-])\(?(-?\d+)\)?\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const a = parseSignedNumberText(m[1]);
    const b = parseSignedNumberText(m[3]);
    const expected = m[2] === "+" ? a + b : a - b;
    expect(Number(q.answer)).toBe(expected);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBe(expected);
    }
  } else if (t === "integerMultiplyDivide") {
    m = normalizeMath(p).match(/^Whatis(-?\d+)([×÷])(-?\d+)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const a = parseSignedNumberText(m[1]);
    const b = parseSignedNumberText(m[3]);
    const expected = m[2] === "×" ? a * b : a / b;
    expect(Number.isInteger(expected)).toBe(true);
    expect(Number(q.answer)).toBe(expected);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBe(expected);
    }
  } else if (t === "absoluteValue") {
    m = normalizeMath(p).match(/^Whatis\|(-?\d+)\|\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const expected = Math.abs(Number(m[1]));
    expect(Number(q.answer)).toBe(expected);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBe(expected);
    }
  } else if (t === "compareIntegers") {
    m = normalizeMath(p).match(/^Whichsymbolmakesthistrue\?(-?\d+)\?(-?\d+)$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const a = Number(m[1]);
    const b = Number(m[2]);
    expect(q.answer).toBe(a < b ? "<" : a > b ? ">" : "=");
  } else if (t === "evaluatePower") {
    m = p.match(/^What is (\d+)([⁰¹²³⁴])?\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const base = Number(m[1]);
    const exponent = m[2] ? SUPERSCRIPT_VALUE[m[2]] : 1;
    expect(Number(q.answer)).toBe(base ** exponent);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBe(base ** exponent);
    }
  } else if (t === "negativeExponent") {
    m = p.match(/^What is (\d+)⁻([¹²³])\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    expectValue(q, { n: 1, d: Number(m[1]) ** SUPERSCRIPT_VALUE[m[2]] });
  } else if (t === "squareRootEvaluate") {
    m = p.match(/^What is √(\d+)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const answer = Number(q.answer);
    expect(answer).toBeGreaterThan(0);
    expect(answer * answer).toBe(Number(m[1]));
  } else if (t === "cubeRootEvaluate") {
    m = p.match(/^What is ∛(\d+)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    expect(Number(q.answer) ** 3).toBe(Number(m[1]));
  } else if (t === "powerProduct") {
    m = p.match(/^What is (\d+)([²³⁴]) × (\d+)([²³⁴])\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    expect(m[1]).toBe(m[3]);
    const base = Number(m[1]);
    expect(Number(q.answer)).toBe(base ** (SUPERSCRIPT_VALUE[m[2]] + SUPERSCRIPT_VALUE[m[4]]));
  } else if (t === "evaluateExpression") {
    m = p.match(/^Evaluate (\d+)x ([+−]) (\d+) when x = (\d+)\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const a = Number(m[1]);
    const b = (m[2] === "+" ? 1 : -1) * Number(m[3]);
    const x = Number(m[4]);
    expect(Number(q.answer)).toBe(a * x + b);
  } else if (t === "combineLikeTerms") {
    m = p.match(/^Simplify: (\d+)x \+ (\d+) \+ (\d+)x\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const expected: [number, number] = [Number(m[1]) + Number(m[3]), Number(m[2])];
    expect(parseLinearExpr(q.answer)).toEqual(expected);
    for (const option of q.options ?? []) {
      if (option === q.answer) continue;
      const parsed = parseLinearExpr(option);
      if (parsed) expect(parsed, option).not.toEqual(expected);
    }
  } else if (t === "distributeExpression") {
    m = p.match(/^Expand: (\d+)\(x \+ (\d+)\)\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const expected: [number, number] = [Number(m[1]), Number(m[1]) * Number(m[2])];
    expect(parseLinearExpr(q.answer)).toEqual(expected);
    for (const option of q.options ?? []) {
      if (option === q.answer) continue;
      const parsed = parseLinearExpr(option);
      if (parsed) expect(parsed, option).not.toEqual(expected);
    }
  } else if (t === "solveOneStepEquation") {
    const eq = normalizeMath(p.replace(/^Solve for x: /, "").replace(/\.$/, ""));
    let expected: number;
    if ((m = eq.match(/^x([+-]\d+)=(-?\d+)$/))) {
      expected = Number(m[2]) - Number(m[1]);
    } else if ((m = eq.match(/^(\d+)x=(-?\d+)$/))) {
      expected = Number(m[2]) / Number(m[1]);
    } else if ((m = eq.match(/^x\/(\d+)=(-?\d+)$/))) {
      expected = Number(m[1]) * Number(m[2]);
    } else {
      throw new Error(`Unexpected equation prompt: ${p}`);
    }
    expect(Number.isInteger(expected)).toBe(true);
    expect(Number(q.answer)).toBe(expected);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBe(expected);
    }
  } else if (t === "solveTwoStepEquation") {
    m = normalizeMath(p.replace(/^Solve for x: /, "").replace(/\.$/, "")).match(/^(\d+)x([+-]\d+)=(-?\d+)$/);
    if (!m) throw new Error(`Unexpected equation prompt: ${p}`);
    const expected = (Number(m[3]) - Number(m[2])) / Number(m[1]);
    expect(Number.isInteger(expected)).toBe(true);
    expect(Number(q.answer)).toBe(expected);
  } else if (t === "solveBothSidesEquation") {
    m = normalizeMath(p.replace(/^Solve for x: /, "").replace(/\.$/, "")).match(/^(\d+)x([+-]\d+)=(\d+)x([+-]\d+)$/);
    if (!m) throw new Error(`Unexpected equation prompt: ${p}`);
    const a = Number(m[1]);
    const b = Number(m[2]);
    const c = Number(m[3]);
    const d = Number(m[4]);
    expect(a).not.toBe(c);
    expect((d - b) % (a - c) === 0).toBe(true);
    expect(Number(q.answer)).toBe((d - b) / (a - c));
  } else if (t === "linearEquationWordProblem") {
    let l;
    let r;
    let total;
    if ((m = p.match(/^Mia starts with \$(\d+) and saves \$(\d+) each week\. After how many weeks will she have \$(\d+)\?$/))) {
      l = Number(m[1]);
      r = Number(m[2]);
      total = Number(m[3]);
    } else if ((m = p.match(/^A taxi charges \$(\d+) plus \$(\d+) per mile\. A ride costs \$(\d+)\. How many miles was the ride\?$/))) {
      l = Number(m[1]);
      r = Number(m[2]);
      total = Number(m[3]);
    } else {
      throw new Error(`Unexpected word problem: ${p}`);
    }
    expect((total - l) % r).toBe(0);
    expect(Number(q.answer)).toBe((total - l) / r);
  } else if (t === "slopeFromPoints") {
    m = normalizeMath(p).match(/^Whatistheslopeofthelinethrough\((-?\d+),(-?\d+)\)and\((-?\d+),(-?\d+)\)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const x1 = Number(m[1]);
    const y1 = Number(m[2]);
    const x2 = Number(m[3]);
    const y2 = Number(m[4]);
    const expected = (y2 - y1) / (x2 - x1);
    const answerValue = parseSlopeValue(q.answer);
    expect(answerValue).not.toBeNull();
    expect(answerValue!).toBeCloseTo(expected, 9);
    for (const option of q.options ?? []) {
      if (option === q.answer) continue;
      const value = parseSlopeValue(option);
      if (value !== null) expect(value, option).not.toBeCloseTo(expected, 9);
    }
  } else if (t === "slopeInterceptParts") {
    m = normalizeMath(p).match(/^Fortheliney=(-?\d+)x([+-]\d+),whatisthe(slope|y-intercept)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const expected = m[3] === "slope" ? Number(m[1]) : Number(m[2]);
    expect(Number(q.answer)).toBe(expected);
  } else if (t === "parallelPerpendicularSlope") {
    m = p.match(/^A line has slope ([^ ]+)\. What is the slope of a line (perpendicular|parallel) to it\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const given = parseSlopeValue(m[1]);
    if (given === null) throw new Error(`Bad slope in prompt: ${p}`);
    const expected = m[2] === "perpendicular" ? -1 / given : given;
    expect(parseSlopeValue(q.answer)).not.toBeNull();
    expect(parseSlopeValue(q.answer)!).toBeCloseTo(expected, 9);
    for (const option of q.options ?? []) {
      if (option === q.answer) continue;
      const value = parseSlopeValue(option);
      if (value !== null) expect(value, option).not.toBeCloseTo(expected, 9);
    }
  } else if (t === "solveFactoredEquation") {
    m = p.match(/^Solve: (.+) = 0\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const factorText = normalizeMath(m[1]);
    const fm = factorText.match(/^(\([^)]*\))(\([^)]*\))$/);
    if (!fm) throw new Error(`Cannot parse factors: ${m[1]}`);
    const [a1, b1] = parseLinearFactor(fm[1]);
    const [a2, b2] = parseLinearFactor(fm[2]);
    expect(a1).toBe(1);
    expect(a2).toBe(1);
    const roots = [-b1, -b2].sort((x, y) => x - y);
    expect(parseRootSet(q.answer)).toEqual(roots);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(parseRootSet(option), option).not.toEqual(roots);
    }
  } else if (t === "solveSquareRootEquation") {
    if (q.format === "input") {
      m = p.match(/^If x² = (\d+) and x > 0, what is x\?$/);
      if (!m) throw new Error(`Unexpected prompt: ${p}`);
      expect(Number(q.answer)).toBeGreaterThan(0);
      expect(Number(q.answer) ** 2).toBe(Number(m[1]));
    } else {
      m = p.match(/^Solve: x² = (\d+)\.$/);
      if (!m) throw new Error(`Unexpected prompt: ${p}`);
      const k = Math.sqrt(Number(m[1]));
      expect(Number.isInteger(k)).toBe(true);
      expect(parseRootSet(q.answer)).toEqual([-k, k]);
      for (const option of q.options ?? []) {
        if (option === q.answer) continue;
        try {
          expect(parseRootSet(option), option).not.toEqual([-k, k]);
        } catch (error) {
          if (error instanceof Error && error.message.startsWith("Cannot parse root set")) {
            // Plain single-root options like "x = 3" are not a valid two-solution set.
            expect(option).not.toContain(" or ");
          } else {
            throw error;
          }
        }
      }
    }
  } else if (t === "solveMonicByFactoring") {
    if (q.format === "input") {
      m = p.match(/^The equation (.+) = 0 has two solutions\. What is the larger solution\?$/);
      if (!m) throw new Error(`Unexpected prompt: ${p}`);
      const [a, b, c] = parseQuadratic(m[1]);
      const roots = integerRootsOf(a, b, c);
      expect(roots).toHaveLength(2);
      expect(Number(q.answer)).toBe(roots[1]);
    } else {
      m = p.match(/^Solve by factoring: (.+) = 0\.$/);
      if (!m) throw new Error(`Unexpected prompt: ${p}`);
      const [a, b, c] = parseQuadratic(m[1]);
      const roots = integerRootsOf(a, b, c);
      expect(roots).toHaveLength(2);
      expect(parseRootSet(q.answer)).toEqual(roots);
      for (const option of q.options ?? []) {
        if (option !== q.answer) expect(parseRootSet(option), option).not.toEqual(roots);
      }
    }
  } else if (t === "findCompletingConstant") {
    m = p.match(/^What number completes the square\? x² \+ (\d+)x \+ \?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const b = Number(m[1]);
    expect(b % 2).toBe(0);
    expect(Number(q.answer)).toBe((b / 2) ** 2);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBe((b / 2) ** 2);
    }
  } else if (t === "rewriteCompletedSquare") {
    m = p.match(/^Write (.+) in the form \(x \+ h\)²\. Which is correct\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const target = parseQuadratic(m[1]);
    expect(parseCompletedSquare(q.answer)).toEqual(target);
    for (const option of q.options ?? []) {
      if (option === q.answer) continue;
      const parsed = parseCompletedSquare(option);
      if (parsed) expect(parsed, option).not.toEqual(target);
    }
  } else if (t === "solveByCompletingSquare") {
    m = p.match(/^Solve by completing the square: (.+) = 0\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const [a, b, c] = parseQuadratic(m[1]);
    const roots = integerRootsOf(a, b, c);
    expect(roots).toHaveLength(2);
    expect(parseRootSet(q.answer)).toEqual(roots);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(parseRootSet(option), option).not.toEqual(roots);
    }
  } else if (t === "discriminantValue") {
    m = p.match(/^What is the discriminant of (.+)\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const [a, b, c] = parseQuadratic(m[1]);
    const expected = b * b - 4 * a * c;
    expect(Number(q.answer)).toBe(expected);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(Number(option)).not.toBe(expected);
    }
  } else if (t === "discriminantNature") {
    m = p.match(/^How many real solutions does (.+) = 0 have\?$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const [a, b, c] = parseQuadratic(m[1]);
    const D = b * b - 4 * a * c;
    const expected =
      D > 0 ? "Two real solutions" : D === 0 ? "One real solution" : "No real solutions";
    expect(q.answer).toBe(expected);
    expect(new Set(q.options ?? []).size).toBe(3);
  } else if (t === "solveByQuadraticFormula") {
    m = p.match(/^Use the quadratic formula to solve (.+) = 0\.$/);
    if (!m) throw new Error(`Unexpected prompt: ${p}`);
    const [a, b, c] = parseQuadratic(m[1]);
    const D = b * b - 4 * a * c;
    expect(D).toBeGreaterThan(0);
    const sqrtD = Math.sqrt(D);
    expect(Number.isInteger(sqrtD)).toBe(true);
    const roots = [(-b - sqrtD) / (2 * a), (-b + sqrtD) / (2 * a)].sort((x, y) => x - y);
    expect(parseRootSet(q.answer)).toEqual(roots);
    for (const option of q.options ?? []) {
      if (option !== q.answer) expect(parseRootSet(option), option).not.toEqual(roots);
    }
  } else if (t === "subThreeDigit" || t === "addThreeDigit" || t === "subTwoDigit" || t === "addTwoDigit" || t === "subFromHundred" || t === "addTens" || t === "timesTable" || t === "timesMultipleOfTen" || t === "addThenMultiply" || t === "parenthesesFirst" || t === "subtractThenMultiply" || t === "addThenDivide" || t === "timesThenSubtract" || t === "divideExact" || t === "missingAddend" || t === "missingSubtrahend" || t === "missingFactor" || t === "missingDivisor" || t === "fractionOfAmount") {
    // Every prompt from these templates should have matched a branch above.
    throw new Error(`Unhandled arithmetic prompt for ${t}: ${p}`);
  } else {
    throw new Error(`No verification logic for template ${t}`);
  }

  // Independent checks that apply to every generated question.
  expect(checkAnswer(q, q.answer), `canonical answer should check out for ${q.prompt}`).toBe(true);
  if (q.format === "choice") {
    expect(q.options).toBeDefined();
    expect(q.options!.length).toBeGreaterThanOrEqual(2);
    expect(q.options).toContain(q.answer);
    expect(new Set(q.options!).size).toBe(q.options!.length);
    // Every alternative must be wrong (important for fraction equivalence).
    for (const option of q.options!) {
      if (option !== q.answer) {
        expect(checkAnswer(q, option), `distractor "${option}" should be wrong for ${q.prompt}`).toBe(false);
      }
    }
  }
}

describe("fraction utilities", () => {
  it("reduces, compares, and parses fractions", () => {
    expect(simplify(6, 8)).toEqual({ n: 3, d: 4 });
    expect(simplify(-6, -8)).toEqual({ n: 3, d: 4 });
    expect(gcd(48, 18)).toBe(6);
    expect(lcm(4, 6)).toBe(12);
    expect(parseFraction(" 3 / 6 ")).toEqual({ n: 1, d: 2 });
    expect(parseFraction("8")).toEqual({ n: 8, d: 1 });
    expect(parseFraction("1/0")).toBeNull();
    expect(parseFraction("abc")).toBeNull();
  });
});

describe("question templates", () => {
  it("registers every template used by the courses and tags it with a real skill", () => {
    for (const { lesson } of ALL_LESSONS) {
      for (const item of lesson.plan) {
        const template = templates[item.template];
        expect(template, `missing template ${item.template}`).toBeDefined();
        expect(
          template.formats,
          `${lesson.id} asks ${item.template} for ${item.format}`,
        ).toContain(item.format);
        expect(SKILL_IDS.has(template.skillId), `${item.template} has unknown skill ${template.skillId}`).toBe(true);
      }
    }
    expect(ALL_LESSONS).toHaveLength(28);
    expect(topics).toHaveLength(6);
    expect(Object.keys(templates)).toHaveLength(102);
  });

  it("keeps the skill graph valid, acyclic, and connected to templates and lessons", () => {
    expect(SKILLS).toHaveLength(53);
    expect(new Set(SKILLS.map((skill) => skill.order)).size).toBe(SKILLS.length);
    expect(SKILLS.map((skill) => skill.order)).toEqual(
      Array.from({ length: SKILLS.length }, (_, index) => index + 1),
    );
    for (const skill of SKILLS) {
      expect(skill.prerequisiteIds, `${skill.id} lists itself`).not.toContain(skill.id);
      for (const prereq of skill.prerequisiteIds) {
        expect(SKILL_MAP[prereq], `${skill.id} has unknown prerequisite ${prereq}`).toBeDefined();
        expect(getPrerequisiteClosure(prereq), `cycle involving ${skill.id}`).not.toContain(skill.id);
      }
      const primaryLesson = getLessonById(skill.lessonId);
      expect(primaryLesson, `${skill.id} has unknown lesson ${skill.lessonId}`).toBeDefined();
      // Each skill is assessed by at least one template, and its primary lesson actually uses one.
      const templatesForSkill = Object.values(templates).filter((template) => template.skillId === skill.id);
      expect(templatesForSkill.length, `${skill.id} has no templates`).toBeGreaterThan(0);
      const primaryTemplateIds = new Set(primaryLesson!.lesson.plan.map((item) => item.template));
      expect(
        templatesForSkill.some((template) => primaryTemplateIds.has(template.id)),
        `${skill.id} is not practised in its primary lesson ${skill.lessonId}`,
      ).toBe(true);
    }
  });

  it("generates valid, correctly solved, duplicate-free questions for every lesson", () => {
    for (const { lesson } of ALL_LESSONS) {
      for (const seed of SEEDS) {
        const questions = generateLessonQuestions(lesson, seed);
        expect(questions).toHaveLength(10);
        const signatures = questions.map(
          (q) => `${q.prompt}::${q.answer}::${[...(q.options ?? [])].sort().join(",")}`,
        );
        expect(new Set(signatures).size).toBe(10);
        for (const question of questions) {
          expect(() => assertValidQuestion(question)).not.toThrow();
          try {
            verifyQuestion(question);
          } catch (error) {
            throw new Error(
              `${lesson.id} seed ${seed} failed ${question.templateId}: "${question.prompt}" answer="${question.answer}" options=${JSON.stringify(question.options)} visual=${JSON.stringify(question.visual)} — ${(error as Error).message}`,
            );
          }
        }
      }
    }
  }, 30_000);

  it("gives every detailed-topic question a numbered step-by-step solution", () => {
    const detailedTopics = new Set(["decimals-percents", "pre-algebra", "algebra", "quadratics"]);
    let detailedCount = 0;
    for (const { topic, lesson } of ALL_LESSONS) {
      const isDetailed = detailedTopics.has(topic.slug);
      for (const seed of SEEDS.slice(0, 12)) {
        for (const question of generateLessonQuestions(lesson, seed)) {
          if (isDetailed) {
            expect(Array.isArray(question.steps), `${lesson.id} ${question.templateId} missing steps`).toBe(true);
            expect(question.steps!.length, `${lesson.id} ${question.templateId}`).toBeGreaterThanOrEqual(2);
            for (const step of question.steps!) {
              expect(step.trim().length, `${lesson.id} ${question.templateId} empty step`).toBeGreaterThan(0);
            }
            detailedCount++;
          } else {
            expect(question.steps, `${lesson.id} ${question.templateId} should stay quick`).toBeUndefined();
          }
        }
      }
    }
    // 16 lessons across the four detailed topics × 12 seeds × 10 questions.
    expect(detailedCount).toBe(16 * 12 * 10);
  });

  it("rejects a question whose steps are malformed", () => {
    const base = generateDemoQuestion(SEEDS[0]);
    expect(() => assertValidQuestion({ ...base, steps: ["Only one step"] })).toThrow(/at least two steps/);
    expect(() => assertValidQuestion({ ...base, steps: ["First", "   "] })).toThrow(/empty step/);
    expect(() => assertValidQuestion({ ...base, steps: ["First", "Second"] })).not.toThrow();
  });

  it("generates a valid interactive demo question", () => {
    for (const seed of SEEDS.slice(0, 20)) {
      const question = generateDemoQuestion(seed);
      expect(question.format).toBe("choice");
      expect(question.options?.length).toBe(4);
      expect(() => assertValidQuestion(question)).not.toThrow();
    }
  });
});

describe("answer checking", () => {
  const fractionQ = {
    id: "q",
    templateId: "addLike",
    prompt: "What is 1/4 + 2/4?",
    format: "input" as const,
    answerKind: "fraction" as const,
    answer: "3/4",
    explanation: "Add the numerators.",
  };

  it("accepts equivalent fractions and simple integers", () => {
    expect(checkAnswer(fractionQ, "3/4")).toBe(true);
    expect(checkAnswer(fractionQ, " 6 / 8 ")).toBe(true);
    expect(checkAnswer(fractionQ, "9/12")).toBe(true);
    expect(checkAnswer(fractionQ, "3/5")).toBe(false);
    expect(checkAnswer(fractionQ, "")).toBe(false);
    expect(checkAnswer(fractionQ, "three quarters")).toBe(false);
  });

  it("requires simplest form only when requested", () => {
    const strict = { ...fractionQ, requireSimplified: true, answer: "1/2", prompt: "Write 4/8 in simplest form." };
    expect(checkAnswer(strict, "1/2")).toBe(true);
    expect(checkAnswer(strict, "2/4")).toBe(false);
    expect(checkAnswer(strict, "4/8")).toBe(false);
    const integerEquivalent = { ...fractionQ, answerKind: "integer" as const, answer: "75", format: "input" as const };
    expect(checkAnswer(integerEquivalent, "75")).toBe(true);
    expect(checkAnswer(integerEquivalent, " 75 ")).toBe(true);
    expect(checkAnswer(integerEquivalent, "74")).toBe(false);
  });

  it("checks decimal answers by value and accepts signed integer answers", () => {
    const decimalQ = {
      id: "dec",
      templateId: "decimalAdd",
      prompt: "What is 3.4 + 5.7?",
      format: "input" as const,
      answerKind: "decimal" as const,
      answer: "9.1",
      explanation: "Add decimals.",
    };
    expect(checkAnswer(decimalQ, "9.1")).toBe(true);
    expect(checkAnswer(decimalQ, "9.10")).toBe(true);
    expect(checkAnswer(decimalQ, " 9.1 ")).toBe(true);
    expect(checkAnswer(decimalQ, "9.2")).toBe(false);
    expect(checkAnswer(decimalQ, "9.1.0")).toBe(false);
    expect(checkAnswer(decimalQ, "nine")).toBe(false);

    const signedQ = {
      id: "signed",
      templateId: "solveTwoStepEquation",
      prompt: "Solve for x: 2x + 3 = −5.",
      format: "input" as const,
      answerKind: "integer" as const,
      answer: "-4",
      explanation: "Divide.",
      inputMode: "text" as const,
    };
    expect(checkAnswer(signedQ, "-4")).toBe(true);
    expect(checkAnswer(signedQ, "−4")).toBe(true);
    expect(checkAnswer(signedQ, "4")).toBe(false);

    expect(hasAnswerInput(decimalQ, "9.")).toBe(true);
    expect(hasAnswerInput(decimalQ, ".")).toBe(false);
    expect(hasAnswerInput(signedQ, "-")).toBe(false);
    expect(hasAnswerInput(signedQ, "-4")).toBe(true);
  });

  it("sanitizes typed input for integers, signed integers, fractions, and decimals", () => {
    expect(sanitizeTypedAnswer({ answerKind: "integer", inputMode: "numeric" }, "1a2-3.4")).toBe("1234");
    expect(sanitizeTypedAnswer({ answerKind: "integer", inputMode: "text" }, "-a42")).toBe("-42");
    expect(sanitizeTypedAnswer({ answerKind: "integer", inputMode: "text" }, "−")).toBe("-");
    expect(sanitizeTypedAnswer({ answerKind: "integer", inputMode: "text" }, "5-3")).toBe("53");
    expect(sanitizeTypedAnswer({ answerKind: "fraction", inputMode: "text" }, "3a/4!")).toBe("3/4");
    expect(sanitizeTypedAnswer({ answerKind: "decimal", inputMode: "decimal" }, "0.7a5.9")).toBe("0.759");
    expect(sanitizeTypedAnswer({ answerKind: "decimal", inputMode: "decimal" }, "x.y")).toBe(".");
  });
});

function answerAll(state: LessonState, correct: boolean): LessonState {
  const result = submitAnswer(state, correct ? currentItem(state)!.answer : "__wrong__");
  return continueLesson(result.state);
}

describe("lesson session", () => {
  const lesson = ALL_LESSONS[0].lesson;
  const questions = generateLessonQuestions(lesson, 42);
  const wrongValue = "999999999";

  it("awards 10 XP for first-try answers and finishes after ten", () => {
    let state = createLessonSession(questions);
    expect(state.queue).toHaveLength(10);
    for (let i = 0; i < 10; i++) {
      const q = currentItem(state)!;
      const result = submitAnswer(state, q.answer);
      expect(result.outcome).toBe("correct");
      expect(result.xpGained).toBe(FIRST_TRY_XP);
      expect(result.state.status).toBe("feedback");
      state = continueLesson(result.state);
    }
    expect(state.status).toBe("complete");
    expect(state.xpEarned).toBe(100);
    expect(lessonAccuracy(state)).toBe(100);
    expect(missedCount(state)).toBe(0);
    expect(state.queue).toHaveLength(0);
  });

  it("requeues a wrong answer later in the lesson and awards comeback XP", () => {
    let state = createLessonSession(questions);
    const first = currentItem(state)!;
    const wrong = submitAnswer(state, wrongValue);
    expect(wrong.outcome).toBe("incorrect");
    expect(wrong.xpGained).toBe(0);
    expect(wrong.state.retries).toBe(1);
    expect(wrong.state.mastered).toHaveLength(0);

    // The comeback is inserted after a gap, not immediately.
    const comebackIndex = wrong.state.queue.findIndex((item) => item.sourceId === first.sourceId);
    expect(comebackIndex).toBe(COMEBACK_GAP);
    expect(wrong.state.queue[comebackIndex].isComeback).toBe(true);
    expect(wrong.state.queue[comebackIndex].id).not.toBe(first.id);

    state = continueLesson(wrong.state);
    expect(currentItem(state)!.sourceId).not.toBe(first.sourceId);

    // Answer the three intervening questions correctly, then meet the comeback.
    for (let i = 0; i < COMEBACK_GAP; i++) {
      const q = currentItem(state)!;
      const ok = submitAnswer(state, q.answer);
      expect(ok.xpGained).toBe(FIRST_TRY_XP);
      state = continueLesson(ok.state);
    }
    const comeback = currentItem(state)!;
    expect(comeback.sourceId).toBe(first.sourceId);
    expect(comeback.isComeback).toBe(true);

    const fixed = submitAnswer(state, comeback.answer);
    expect(fixed.outcome).toBe("correct");
    expect(fixed.xpGained).toBe(COMEBACK_XP);
    state = continueLesson(fixed.state);

    const remaining = state.queue.length;
    for (let i = 0; i < remaining; i++) {
      const q = currentItem(state)!;
      state = answerAll(state, true);
      expect(q).toBeDefined();
    }
    expect(state.status).toBe("complete");
    expect(state.mastered).toHaveLength(10);
    expect(state.attempts[first.sourceId]).toBe(2);
    expect(state.xpEarned).toBe(9 * FIRST_TRY_XP + COMEBACK_XP);
    expect(lessonAccuracy(state)).toBe(90);
    expect(missedCount(state)).toBe(1);
    expect(state.retries).toBe(1);
  });

  it("keeps returning a question until it is answered correctly", () => {
    let state = createLessonSession(questions);
    const first = currentItem(state)!;

    const failOnce = submitAnswer(state, wrongValue);
    state = continueLesson(failOnce.state);

    // Skip ahead by answering until the first comeback shows up, then miss it again.
    while (currentItem(state)!.sourceId !== first.sourceId) {
      state = answerAll(state, true);
    }
    const secondMiss = submitAnswer(state, wrongValue);
    expect(secondMiss.outcome).toBe("incorrect");
    expect(secondMiss.state.retries).toBe(2);
    expect(secondMiss.state.mastered).not.toContain(first.sourceId);
    // Comeback gap is respected again.
    const nextIndex = secondMiss.state.queue.findIndex((item) => item.sourceId === first.sourceId);
    expect(nextIndex).toBe(COMEBACK_GAP);
    state = continueLesson(secondMiss.state);

    while (state.status !== "complete") {
      const current = currentItem(state);
      if (!current) break;
      state = answerAll(state, true);
    }
    expect(state.status).toBe("complete");
    expect(state.mastered).toContain(first.sourceId);
    expect(state.xpEarned).toBe(9 * FIRST_TRY_XP + COMEBACK_XP);
    expect(lessonAccuracy(state)).toBe(90);
  });

  it("makes a missed final question come back immediately", () => {
    let state = createLessonSession(questions);
    for (let i = 0; i < 9; i++) state = answerAll(state, true);
    const last = currentItem(state)!;
    const missed = submitAnswer(state, wrongValue);
    expect(missed.state.queue).toHaveLength(1);
    expect(missed.state.queue[0].sourceId).toBe(last.sourceId);
    expect(missed.state.queue[0].isComeback).toBe(true);
    state = continueLesson(missed.state);
    const fixed = submitAnswer(state, currentItem(state)!.answer);
    expect(fixed.xpGained).toBe(COMEBACK_XP);
    state = continueLesson(fixed.state);
    expect(state.status).toBe("complete");
    expect(state.xpEarned).toBe(9 * FIRST_TRY_XP + COMEBACK_XP);
  });

  it("ignores submissions while feedback is showing or after completion", () => {
    const start = createLessonSession(questions);
    const first = submitAnswer(start, currentItem(start)!.answer);
    const ignored = submitAnswer(first.state, currentItem(start)!.answer);
    expect(ignored.outcome).toBe("invalid");
    expect(ignored.state).toBe(first.state);
  });
});
