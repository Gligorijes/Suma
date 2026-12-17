import { describe, expect, it } from "vitest";
import { ALL_LESSONS, getLessonById, topics } from "@/lib/courses";
import { SKILLS, SKILL_IDS, SKILL_MAP, getPrerequisiteClosure } from "@/lib/skills";
import { checkAnswer } from "./check-answer";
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
    expect(ALL_LESSONS).toHaveLength(16);
    expect(topics).toHaveLength(3);
    expect(Object.keys(templates)).toHaveLength(60);
  });

  it("keeps the skill graph valid, acyclic, and connected to templates and lessons", () => {
    expect(SKILLS).toHaveLength(28);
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
