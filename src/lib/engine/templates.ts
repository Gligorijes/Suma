import {
  compareFractions,
  formatFraction,
  fractionValueKey,
  gcd,
  lcm,
  simplify,
  type Fraction,
} from "./fractions";
import type { Rng } from "./rng";
import type {
  FractionVisual,
  QuestionDraft,
  QuestionFormat,
  QuestionTemplate,
  TemplateBuilder,
} from "./types";

/* ------------------------------------------------------------------ */
/* Shared builders                                                     */
/* ------------------------------------------------------------------ */

function makeNumberChoiceOptions(
  answer: number,
  distractors: number[],
  rng: Rng,
  allowNegative = false,
): string[] {
  const values: number[] = [answer];
  const seen = new Set<number>([answer]);

  const add = (value: number) => {
    if (!Number.isFinite(value)) return;
    const rounded = Math.round(value);
    if ((!allowNegative && rounded < 0) || rounded < -1_000_000 || seen.has(rounded)) return;
    seen.add(rounded);
    values.push(rounded);
  };

  for (const value of rng.shuffle(distractors)) {
    if (values.length >= 4) break;
    add(value);
  }
  for (const delta of [1, -1, 2, -2, 10, -10, 3, -3, 20, -20, 5, -5, 100, -100]) {
    if (values.length >= 4) break;
    add(answer + delta);
  }
  let extra = allowNegative ? -3 : 11;
  while (values.length < 4) {
    add(answer + extra);
    extra += allowNegative ? -2 : 7;
  }
  return rng.shuffle(values.slice(0, 4)).map(String);
}

interface NumberQuestionOptions {
  prompt: string;
  answer: number;
  explanation: string;
  steps?: string[];
  distractors: number[];
  visual?: FractionVisual;
  /** When true, negative answers/distractors are allowed and typed input uses a text keyboard. */
  allowNegative?: boolean;
}

function numberQuestion(
  rng: Rng,
  format: QuestionFormat,
  options: NumberQuestionOptions,
): QuestionDraft {
  const allowNegative = options.allowNegative ?? false;
  if (format === "choice") {
    return {
      prompt: options.prompt,
      format,
      answerKind: "choice",
      answer: String(options.answer),
      options: makeNumberChoiceOptions(options.answer, options.distractors, rng, allowNegative),
      explanation: options.explanation,
      steps: options.steps,
      visual: options.visual,
    };
  }
  return {
    prompt: options.prompt,
    format,
    answerKind: "integer",
    answer: String(options.answer),
    explanation: options.explanation,
    steps: options.steps,
    visual: options.visual,
    inputMode: allowNegative ? "text" : "numeric",
    placeholder: allowNegative ? "-7" : "42",
  };
}

function makeFractionChoiceOptions(
  correct: Fraction,
  correctText: string,
  distractors: Fraction[],
  rng: Rng,
): string[] {
  const correctValue = simplify(correct.n, correct.d);
  const used = new Set<string>([`${correctValue.n}/${correctValue.d}`]);
  const options: string[] = [correctText];

  const add = (fraction: Fraction, reduceDisplay = false) => {
    if (options.length >= 4) return;
    if (!Number.isInteger(fraction.n) || !Number.isInteger(fraction.d)) return;
    if (fraction.d <= 0 || fraction.n <= 0) return;
    const reduced = simplify(fraction.n, fraction.d);
    const key = `${reduced.n}/${reduced.d}`;
    if (used.has(key)) return;
    used.add(key);
    options.push(reduceDisplay ? formatFraction(reduced) : `${fraction.n}/${fraction.d}`);
  };

  for (const fraction of rng.shuffle(distractors)) {
    add(fraction);
    if (options.length >= 4) break;
  }

  if (options.length < 4) {
    const fallback: Fraction[] = [];
    for (let d = 2; d <= 12; d++) {
      for (let n = 1; n < d * 2; n++) {
        fallback.push({ n, d });
      }
    }
    for (const fraction of rng.shuffle(fallback)) {
      add(fraction, true);
      if (options.length >= 4) break;
    }
  }

  return rng.shuffle(options);
}

interface FractionQuestionOptions {
  prompt: string;
  /** Canonical reduced answer used for checking and option de-duplication. */
  answer: Fraction;
  /** Text shown as the answer. Defaults to the reduced canonical fraction. */
  answerText?: string;
  explanation: string;
  steps?: string[];
  distractors: Fraction[];
  visual?: FractionVisual;
  requireSimplified?: boolean;
}

function fractionQuestion(
  rng: Rng,
  format: QuestionFormat,
  options: FractionQuestionOptions,
): QuestionDraft {
  const answerText = options.answerText ?? formatFraction(options.answer);
  if (format === "choice") {
    return {
      prompt: options.prompt,
      format,
      answerKind: "choice",
      answer: answerText,
      options: makeFractionChoiceOptions(options.answer, answerText, options.distractors, rng),
      explanation: options.explanation,
      steps: options.steps,
      visual: options.visual,
    };
  }
  return {
    prompt: options.prompt,
    format,
    answerKind: "fraction",
    answer: answerText,
    explanation: options.explanation,
    steps: options.steps,
    visual: options.visual,
    inputMode: "text",
    placeholder: "3/4",
    requireSimplified: options.requireSimplified,
  };
}

function simplifySentence(rawN: number, rawD: number, reduced: Fraction, g: number): string {
  if (g <= 1) return "";
  return ` Divide the top and bottom by ${g} to simplify: ${rawN}/${rawD} = ${reduced.n}/${reduced.d}.`;
}

/* ------------------------------------------------------------------ */
/* Arithmetic templates                                                */
/* ------------------------------------------------------------------ */

function timesExplanation(a: number, b: number): string {
  const [big, small] = a >= b ? [a, b] : [b, a];
  if (big === 10) return `Multiplying by 10 adds a zero: ${small} × 10 = ${small * 10}.`;
  if (big === 5) {
    return `5 × ${small} is half of 10 × ${small} = ${10 * small}, so the answer is ${5 * small}.`;
  }
  if (big === 9) {
    return `9 × ${small} is one ${small} less than 10 × ${small}: ${10 * small} − ${small} = ${9 * small}.`;
  }
  if (big === 4) {
    return `Double ${small} twice: 2 × ${small} = ${2 * small}, and double again to get ${4 * small}.`;
  }
  if (big >= 6) {
    return `Split ${big} into 5 + ${big - 5}: 5 × ${small} = ${5 * small} and ${big - 5} × ${small} = ${(big - 5) * small}. Add them: ${5 * small} + ${(big - 5) * small} = ${big * small}.`;
  }
  const groups = Array.from({ length: a }, () => String(b)).join(" + ");
  return `${a} × ${b} means ${a} groups of ${b}: ${groups} = ${a * b}.`;
}

const addTwoDigit: TemplateBuilder = (rng, format) => {
  const a = rng.int(12, 86);
  const tens = rng.int(1, 7);
  const ones = rng.int(1, 9);
  const b = tens * 10 + ones;
  const answer = a + b;
  return numberQuestion(rng, format, {
    prompt: `What is ${a} + ${b}?`,
    answer,
    explanation: `Break ${b} into ${tens * 10} + ${ones}. ${a} + ${tens * 10} = ${a + tens * 10}, then ${a + tens * 10} + ${ones} = ${answer}.`,
    distractors: [answer + 10, answer - 10, answer + 1, answer - 1, a - b, b],
  });
};

const addTens: TemplateBuilder = (rng, format) => {
  const aTens = rng.int(1, 8);
  const aOnes = rng.int(1, 9);
  const a = aTens * 10 + aOnes;
  const b = rng.int(2, 8) * 10;
  const answer = a + b;
  return numberQuestion(rng, format, {
    prompt: `What is ${a} + ${b}?`,
    answer,
    explanation: `Add the tens: ${aTens * 10} + ${b} = ${aTens * 10 + b}. Keep the ${aOnes} ones, and you get ${answer}.`,
    distractors: [answer + 10, answer - 10, answer + 1, a + b / 10, answer - 1],
  });
};

const addThreeDigit: TemplateBuilder = (rng, format) => {
  const ha = rng.int(1, 6);
  const hb = rng.int(1, 3);
  const ra = rng.int(11, 95);
  const rb = rng.int(11, 95);
  const a = ha * 100 + ra;
  const b = hb * 100 + rb;
  const answer = a + b;
  return numberQuestion(rng, format, {
    prompt: `What is ${a} + ${b}?`,
    answer,
    explanation: `Add the hundreds first: ${ha * 100} + ${hb * 100} = ${(ha + hb) * 100}. Then add the rest: ${ra} + ${rb} = ${ra + rb}. Put them together: ${(ha + hb) * 100} + ${ra + rb} = ${answer}.`,
    distractors: [answer + 100, answer - 100, answer + 10, answer - 10, answer + 1],
  });
};

const missingAddend: TemplateBuilder = (rng, format) => {
  const a = rng.int(14, 58);
  const b = rng.int(12, 49);
  const sum = a + b;
  return numberQuestion(rng, format, {
    prompt: `Find the missing number: ${a} + ? = ${sum}`,
    answer: b,
    explanation: `Addition and subtraction undo each other: ${sum} − ${a} = ${b}. So the missing number is ${b}.`,
    distractors: [sum, a, sum + a, b + 10, Math.abs(b - 10), a + b + 1],
  });
};

const subTwoDigit: TemplateBuilder = (rng, format) => {
  const tens = rng.int(1, 6);
  const ones = rng.int(1, 9);
  const b = tens * 10 + ones;
  const a = rng.int(b + 11, 99);
  const answer = a - b;
  return numberQuestion(rng, format, {
    prompt: `What is ${a} − ${b}?`,
    answer,
    explanation: `Take away the tens first: ${a} − ${tens * 10} = ${a - tens * 10}. Then take away the ones: ${a - tens * 10} − ${ones} = ${answer}.`,
    distractors: [answer + 10, answer - 10, answer + 1, answer - 1, a + b],
  });
};

const subThreeDigit: TemplateBuilder = (rng, format) => {
  const hb = rng.int(1, 3);
  const rb = rng.int(11, 95);
  const b = hb * 100 + rb;
  const a = rng.int(b + 21, Math.min(989, b + 480));
  const answer = a - b;
  const afterHundreds = a - hb * 100;
  return numberQuestion(rng, format, {
    prompt: `What is ${a} − ${b}?`,
    answer,
    explanation: `Take away the hundreds first: ${a} − ${hb * 100} = ${afterHundreds}. Then ${afterHundreds} − ${rb} = ${answer}.`,
    distractors: [answer + 100, answer - 100, answer + 10, answer - 10, answer + 1, a + b],
  });
};

const subFromHundred: TemplateBuilder = (rng, format) => {
  const tens = rng.int(1, 8);
  const ones = rng.int(1, 9);
  const b = tens * 10 + ones;
  const answer = 100 - b;
  return numberQuestion(rng, format, {
    prompt: `What is 100 − ${b}?`,
    answer,
    explanation: `Start at 100 and subtract the tens: 100 − ${tens * 10} = ${100 - tens * 10}. Then subtract the ones: ${100 - tens * 10} − ${ones} = ${answer}.`,
    distractors: [answer + 10, answer - 10, answer + 1, answer - 1, b],
  });
};

const missingSubtrahend: TemplateBuilder = (rng, format) => {
  const b = rng.int(12, 58);
  const c = rng.int(11, 80);
  const a = b + c;
  return numberQuestion(rng, format, {
    prompt: `Find the missing number: ${a} − ? = ${c}`,
    answer: b,
    explanation: `Subtraction and addition undo each other: ? = ${a} − ${c} = ${b}.`,
    distractors: [a, c, a + c, b + 10, Math.abs(b - 10), a - b + 1],
  });
};

const timesTable: TemplateBuilder = (rng, format) => {
  const a = rng.int(2, 10);
  const b = rng.int(2, 10);
  const answer = a * b;
  return numberQuestion(rng, format, {
    prompt: `What is ${a} × ${b}?`,
    answer,
    explanation: timesExplanation(a, b),
    distractors: [answer + a, answer - a, answer + b, answer + 1, answer - 1, (a + 1) * (b + 1)],
  });
};

const missingFactor: TemplateBuilder = (rng, format) => {
  const a = rng.int(2, 10);
  const b = rng.int(2, 10);
  const product = a * b;
  const hideFirst = rng.chance(0.5);
  const hidden = hideFirst ? a : b;
  const known = hideFirst ? b : a;
  return numberQuestion(rng, format, {
    prompt: `Find the missing factor: ${hideFirst ? "?" : a} × ${hideFirst ? b : "?"} = ${product}`,
    answer: hidden,
    explanation: `Division undoes multiplication: ${product} ÷ ${known} = ${hidden}. So the missing factor is ${hidden}.`,
    distractors: [hidden + 1, hidden - 1, hidden + 2, hidden * 2, known, product - hidden],
  });
};

const timesMultipleOfTen: TemplateBuilder = (rng, format) => {
  const a = rng.int(2, 9);
  const tensDigit = rng.int(2, 9);
  const b = tensDigit * 10;
  const answer = a * b;
  const basic = a * tensDigit;
  return numberQuestion(rng, format, {
    prompt: `What is ${a} × ${b}?`,
    answer,
    explanation: `First multiply without the zero: ${a} × ${tensDigit} = ${basic}. Then put the zero back: ${answer}.`,
    distractors: [basic, answer * 10, answer + 10, answer - 10, answer + 100, a + tensDigit],
  });
};

const divideExact: TemplateBuilder = (rng, format) => {
  const b = rng.int(2, 9);
  const q = rng.int(2, 10);
  const a = b * q;
  return numberQuestion(rng, format, {
    prompt: `What is ${a} ÷ ${b}?`,
    answer: q,
    explanation: `Ask yourself: ${b} × ? = ${a}. Since ${b} × ${q} = ${a}, the answer is ${q}.`,
    distractors: [q + 1, q - 1, q + 2, b, q * 2],
  });
};

const divideLarger: TemplateBuilder = (rng, format) => {
  const tens = rng.int(1, 3) * 10;
  const ones = rng.int(1, 9);
  const q = tens + ones;
  const b = rng.int(2, 6);
  const part1 = tens * b;
  const part2 = ones * b;
  const a = part1 + part2;
  return numberQuestion(rng, format, {
    prompt: `What is ${a} ÷ ${b}?`,
    answer: q,
    explanation: `Split ${a} into ${part1} + ${part2}. ${part1} ÷ ${b} = ${tens} and ${part2} ÷ ${b} = ${ones}. Add the parts: ${tens} + ${ones} = ${q}.`,
    distractors: [q + 10, q - 10, q + 1, q - 1, tens, q + b],
  });
};

const sharingStory: TemplateBuilder = (rng, format) => {
  const b = rng.int(2, 6);
  const q = rng.int(3, 9);
  const a = b * q;
  const prompt = rng.pick([
    `${a} stickers are shared equally among ${b} friends. How many stickers does each friend get?`,
    `${a} marbles are split into ${b} equal bags. How many marbles go in each bag?`,
    `A baker packs ${a} rolls into ${b} equal boxes. How many rolls are in each box?`,
  ]);
  return numberQuestion(rng, format, {
    prompt,
    answer: q,
    explanation: `Sharing equally means dividing: ${a} ÷ ${b} = ${q}, because ${b} × ${q} = ${a}.`,
    distractors: [q + 1, q - 1, b, q + 2, q + b],
  });
};

const missingDivisor: TemplateBuilder = (rng, format) => {
  const b = rng.int(2, 9);
  const q = rng.int(3, 9);
  const a = b * q;
  return numberQuestion(rng, format, {
    prompt: `Find the missing number: ${a} ÷ ? = ${q}`,
    answer: b,
    explanation: `Use multiplication: ? × ${q} = ${a}. Since ${b} × ${q} = ${a}, the missing number is ${b}.`,
    distractors: [b + 1, b - 1, q, b + 2, b * 2],
  });
};

const addThenMultiply: TemplateBuilder = (rng, format) => {
  const a = rng.int(2, 12);
  const b = rng.int(2, 8);
  const c = rng.int(3, 7);
  const answer = a + b * c;
  return numberQuestion(rng, format, {
    prompt: `What is ${a} + ${b} × ${c}?`,
    answer,
    explanation: `Multiply before adding: ${b} × ${c} = ${b * c}. Then ${a} + ${b * c} = ${answer}.`,
    distractors: [(a + b) * c, answer + 1, answer - 1, a + b + c, a * b + c],
  });
};

const parenthesesFirst: TemplateBuilder = (rng, format) => {
  const a = rng.int(2, 9);
  const b = rng.int(2, 9);
  const c = rng.int(3, 7);
  const inner = a + b;
  const answer = inner * c;
  return numberQuestion(rng, format, {
    prompt: `What is (${a} + ${b}) × ${c}?`,
    answer,
    explanation: `Brackets come first: ${a} + ${b} = ${inner}. Then ${inner} × ${c} = ${answer}.`,
    distractors: [a + b * c, answer + c, answer - c, answer + 1, answer - 1],
  });
};

const subtractThenMultiply: TemplateBuilder = (rng, format) => {
  const b = rng.int(2, 8);
  const c = rng.int(2, 6);
  const product = b * c;
  const a = rng.int(product + 2, Math.min(99, product + 45));
  const answer = a - product;
  return numberQuestion(rng, format, {
    prompt: `What is ${a} − ${b} × ${c}?`,
    answer,
    explanation: `Multiply first: ${b} × ${c} = ${product}. Then ${a} − ${product} = ${answer}.`,
    distractors: [(a - b) * c, answer + 1, answer - 1, answer + c, answer - c],
  });
};

const addThenDivide: TemplateBuilder = (rng, format) => {
  const c = rng.int(2, 6);
  const q = rng.int(3, 10);
  const total = c * q;
  const a = rng.int(2, total - 3);
  const b = total - a;
  return numberQuestion(rng, format, {
    prompt: `What is (${a} + ${b}) ÷ ${c}?`,
    answer: q,
    explanation: `Brackets first: ${a} + ${b} = ${total}. Then ${total} ÷ ${c} = ${q}.`,
    distractors: [total, q + 1, q - 1, a - b, q + c],
  });
};

const timesThenSubtract: TemplateBuilder = (rng, format) => {
  const a = rng.int(3, 9);
  const b = rng.int(3, 9);
  const product = a * b;
  const c = rng.int(2, product - 2);
  const answer = product - c;
  return numberQuestion(rng, format, {
    prompt: `What is ${a} × ${b} − ${c}?`,
    answer,
    explanation: `Multiply first: ${a} × ${b} = ${product}. Then ${product} − ${c} = ${answer}.`,
    distractors: [product, answer + 1, answer - 1, answer + c, product + c],
  });
};

/* ------------------------------------------------------------------ */
/* Fraction templates                                                  */
/* ------------------------------------------------------------------ */

function randomProperFraction(rng: Rng, options?: { simplified?: boolean; maxDenominator?: number }): Fraction {
  const maxD = options?.maxDenominator ?? 10;
  for (let attempt = 0; attempt < 100; attempt++) {
    const d = rng.int(2, maxD);
    const n = rng.int(1, d - 1);
    if (options?.simplified && gcd(n, d) !== 1) continue;
    return { n, d };
  }
  return { n: 1, d: 2 };
}

const nameNumerator: TemplateBuilder = (rng) => {
  const d = rng.int(3, 10);
  const n = rng.int(1, d - 1);
  return {
    prompt: `In the fraction ${n}/${d}, which number is the numerator?`,
    format: "choice",
    answerKind: "choice",
    answer: String(n),
    options: makeNumberChoiceOptions(n, [d, d - n, n + 1, n + d, Math.max(0, n - 1), d + 1], rng),
    explanation: `The numerator is the top number, ${n}. It tells you how many equal parts you have.`,
  };
};

const nameDenominator: TemplateBuilder = (rng) => {
  const d = rng.int(3, 10);
  const n = rng.int(1, d - 1);
  return {
    prompt: `In the fraction ${n}/${d}, which number is the denominator?`,
    format: "choice",
    answerKind: "choice",
    answer: String(d),
    options: makeNumberChoiceOptions(d, [n, d + 1, d - 1, n + d, d + 2, n + 1], rng),
    explanation: `The denominator is the bottom number, ${d}. It tells you how many equal parts make one whole.`,
  };
};

function fractionBarDistractors(parts: number, filled: number): Fraction[] {
  return [
    { n: parts - filled, d: parts },
    { n: filled, d: parts + filled },
    { n: parts, d: filled },
    { n: filled + 1, d: parts },
    { n: filled, d: parts - 1 },
    { n: Math.max(1, filled - 1), d: parts },
  ];
}

function shadedBarQuestion(rng: Rng, format: QuestionFormat, mode: "write" | "choose"): QuestionDraft {
  const d = rng.int(3, 10);
  const n = rng.int(1, d - 1);
  const reduced = simplify(n, d);
  const g = gcd(n, d);
  const raw = `${n}/${d}`;
  const prompt =
    mode === "choose"
      ? "Which fraction of the bar is shaded?"
      : `The bar has ${d} equal parts, and ${n} of them are shaded. What fraction is shaded?`;
  return fractionQuestion(rng, format, {
    prompt,
    answer: reduced,
    answerText: raw,
    explanation: `There are ${d} equal parts in total and ${n} are shaded, so the fraction is ${raw}.${simplifySentence(n, d, reduced, g)}`,
    distractors: fractionBarDistractors(d, n),
    visual: { kind: "bar", parts: d, filled: n },
  });
}

const fractionFromBar: TemplateBuilder = (rng, format) => shadedBarQuestion(rng, format, "write");
const shadedChoice: TemplateBuilder = (rng, format) => shadedBarQuestion(rng, format, "choose");

const fractionFromStory: TemplateBuilder = (rng, format) => {
  const d = rng.int(4, 10);
  const n = rng.int(1, d - 1);
  const variant = rng.int(0, 3);
  let targetNum = n;
  let prompt = "";
  let explanation = "";

  if (variant === 0) {
    prompt = `A pizza is cut into ${d} equal slices. ${n} ${n === 1 ? "slice is" : "slices are"} eaten. What fraction of the pizza is eaten?`;
    targetNum = n;
    explanation = `${n} of the ${d} equal slices ${n === 1 ? "is" : "are"} eaten, so the fraction eaten is ${n}/${d}.`;
  } else if (variant === 1) {
    const left = d - n;
    prompt = `A pizza is cut into ${d} equal slices. ${n} ${n === 1 ? "slice is" : "slices are"} eaten. What fraction of the pizza is left?`;
    targetNum = left;
    explanation = `${d} − ${n} = ${left} ${left === 1 ? "slice is" : "slices are"} left out of ${d} equal slices, so the fraction left is ${left}/${d}.`;
  } else if (variant === 2) {
    prompt = `A garden is split into ${d} equal plots. ${n} ${n === 1 ? "plot is" : "plots are"} planted. What fraction of the garden is planted?`;
    targetNum = n;
    explanation = `${n} of the ${d} equal plots ${n === 1 ? "is" : "are"} planted, so the fraction planted is ${n}/${d}.`;
  } else {
    prompt = `A book has ${d} equal chapters. You have read ${n} of them. What fraction of the book have you read?`;
    targetNum = n;
    explanation = `You have read ${n} of the ${d} equal chapters, so the fraction read is ${n}/${d}.`;
  }

  const g = gcd(targetNum, d);
  const reduced = simplify(targetNum, d);
  const raw = `${targetNum}/${d}`;
  return fractionQuestion(rng, format, {
    prompt,
    answer: reduced,
    answerText: raw,
    explanation: `${explanation}${simplifySentence(targetNum, d, reduced, g)}`,
    distractors: [
      { n: d - targetNum, d },
      { n: targetNum + 1, d },
      { n: Math.max(1, targetNum - 1), d },
      { n: targetNum, d: d + targetNum },
      { n: d, d: targetNum },
      { n: targetNum, d: d - 1 },
    ],
  });
};

const missingNumerator: TemplateBuilder = (rng, format) => {
  const b = rng.int(2, 9);
  let a = rng.int(1, b - 1);
  while (gcd(a, b) !== 1) a = rng.int(1, b - 1);
  const k = rng.int(2, 5);
  const answer = a * k;
  const newD = b * k;
  return numberQuestion(rng, format, {
    prompt: `Find the missing numerator: ${a}/${b} = ?/${newD}`,
    answer,
    explanation: `Multiply the top and bottom of ${a}/${b} by ${k}: ${a} × ${k} = ${answer} and ${b} × ${k} = ${newD}. So the missing numerator is ${answer}.`,
    distractors: [answer + 1, answer - 1, a + k, newD - answer, a * (k + 1), answer + k],
  });
};

const missingDenominator: TemplateBuilder = (rng, format) => {
  const b = rng.int(2, 9);
  let a = rng.int(1, b - 1);
  while (gcd(a, b) !== 1) a = rng.int(1, b - 1);
  const k = rng.int(2, 5);
  const newN = a * k;
  const answer = b * k;
  return numberQuestion(rng, format, {
    prompt: `Find the missing denominator: ${a}/${b} = ${newN}/?`,
    answer,
    explanation: `Multiply the top and bottom of ${a}/${b} by ${k}: ${a} × ${k} = ${newN} and ${b} × ${k} = ${answer}. So the missing denominator is ${answer}.`,
    distractors: [b + k, answer + 1, answer - 1, b * (k + 1), newN + b, answer + b],
  });
};

const chooseEquivalent: TemplateBuilder = (rng) => {
  const base = randomProperFraction(rng, { simplified: true, maxDenominator: 9 });
  const k = rng.int(2, 5);
  const targetText = `${base.n * k}/${base.d * k}`;
  const candidates: Fraction[] = [
    { n: base.n + k, d: base.d + k },
    { n: base.n * k + 1, d: base.d * k },
    { n: base.n + k, d: base.d * k },
    { n: base.n * k, d: base.d * k + k },
    { n: base.n, d: base.d * k },
    { n: base.n * k, d: base.d + k },
    { n: base.n + k + 1, d: base.d + k },
  ];
  const options = makeFractionChoiceOptions(simplify(base.n, base.d), targetText, candidates, rng);
  return {
    prompt: `Which fraction is equivalent to ${base.n}/${base.d}?`,
    format: "choice",
    answerKind: "choice",
    answer: targetText,
    options,
    explanation: `Multiply the numerator and denominator by ${k}: ${base.n} × ${k} = ${base.n * k} and ${base.d} × ${k} = ${base.d * k}. So ${base.n}/${base.d} = ${targetText}.`,
  };
};

const simplifyFraction: TemplateBuilder = (rng, format) => {
  const base = randomProperFraction(rng, { simplified: true, maxDenominator: 9 });
  const k = rng.int(2, 5);
  const rawN = base.n * k;
  const rawD = base.d * k;
  return fractionQuestion(rng, format, {
    prompt: `Write ${rawN}/${rawD} in simplest form.`,
    answer: base,
    answerText: `${base.n}/${base.d}`,
    explanation: `The greatest common factor of ${rawN} and ${rawD} is ${k}. Divide the top and bottom by ${k}: ${rawN} ÷ ${k} = ${base.n} and ${rawD} ÷ ${k} = ${base.d}. The simplest form is ${base.n}/${base.d}.`,
    distractors: [
      { n: base.n + 1, d: base.d },
      { n: base.n, d: base.d + 1 },
      { n: base.n + 1, d: base.d + 1 },
      { n: rawN - 1, d: rawD },
      { n: base.n + k, d: base.d + k },
    ],
    requireSimplified: true,
  });
};

const equivalentOrNot: TemplateBuilder = (rng) => {
  const base = randomProperFraction(rng, { simplified: true, maxDenominator: 8 });
  const k = rng.int(2, 4);
  const isEquivalent = rng.chance(0.5);
  const m = isEquivalent ? base.n * k : base.n + k;
  const n = isEquivalent ? base.d * k : base.d + k;
  const leftProduct = base.n * n;
  const rightProduct = base.d * m;
  return {
    prompt: `Is ${base.n}/${base.d} equivalent to ${m}/${n}?`,
    format: "choice",
    answerKind: "choice",
    answer: isEquivalent ? "Yes" : "No",
    options: ["Yes", "No"],
    explanation: isEquivalent
      ? `Cross-multiply: ${base.n} × ${n} = ${leftProduct} and ${base.d} × ${m} = ${rightProduct}. The products match, so the fractions are equivalent.`
      : `Cross-multiply: ${base.n} × ${n} = ${leftProduct} and ${base.d} × ${m} = ${rightProduct}. The products are different, so the fractions are not equivalent.`,
  };
};

const compareSymbol: TemplateBuilder = (rng) => {
  let f1: Fraction;
  let f2: Fraction;
  let op: "<" | ">" | "=";

  if (rng.chance(0.18)) {
    const base = randomProperFraction(rng, { simplified: true, maxDenominator: 5 });
    const k1 = 2;
    const k2 = rng.pick([3, 4]);
    f1 = { n: base.n * k1, d: base.d * k1 };
    f2 = { n: base.n * k2, d: base.d * k2 };
    op = "=";
  } else {
    do {
      f1 = randomProperFraction(rng, { maxDenominator: 10 });
      f2 = randomProperFraction(rng, { maxDenominator: 10 });
    } while (compareFractions(f1, f2) === 0);
    op = compareFractions(f1, f2) < 0 ? "<" : ">";
  }

  const left = f1.n * f2.d;
  const right = f2.n * f1.d;
  const explanation =
    op === "="
      ? `Cross-multiply: ${f1.n} × ${f2.d} = ${left} and ${f2.n} × ${f1.d} = ${right}. Both products are equal, so the fractions are equal.`
      : `Cross-multiply: ${f1.n} × ${f2.d} = ${left} and ${f2.n} × ${f1.d} = ${right}. Since ${left} ${op} ${right}, ${f1.n}/${f1.d} ${op} ${f2.n}/${f2.d}.`;

  return {
    prompt: `Which symbol makes this true? ${f1.n}/${f1.d} ? ${f2.n}/${f2.d}`,
    format: "choice",
    answerKind: "choice",
    answer: op,
    options: rng.shuffle(["<", ">", "="]),
    explanation,
  };
};

const chooseLarger: TemplateBuilder = (rng) => {
  let f1: Fraction;
  let f2: Fraction;
  do {
    f1 = randomProperFraction(rng, { maxDenominator: 10 });
    f2 = randomProperFraction(rng, { maxDenominator: 10 });
  } while (compareFractions(f1, f2) === 0);

  const cmp = compareFractions(f1, f2);
  const larger = cmp > 0 ? f1 : f2;
  const leftText = formatFraction(f1);
  const rightText = formatFraction(f2);
  const largerText = formatFraction(larger);
  const commonD = lcm(f1.d, f2.d);
  const s1 = f1.n * (commonD / f1.d);
  const s2 = f2.n * (commonD / f2.d);
  const explanation =
    f1.d === f2.d
      ? `The denominators match, so compare the numerators: ${f1.n} and ${f2.n}. ${largerText} is larger.`
      : `Use a common denominator of ${commonD}: ${leftText} = ${s1}/${commonD} and ${rightText} = ${s2}/${commonD}. Since ${cmp > 0 ? `${s1} > ${s2}` : `${s2} > ${s1}`}, ${largerText} is larger.`;

  return {
    prompt: "Which fraction is larger?",
    format: "choice",
    answerKind: "choice",
    answer: largerText,
    options: [leftText, rightText],
    explanation,
  };
};

const chooseSmallest: TemplateBuilder = (rng) => {
  let fractions: Fraction[] = [];
  for (let attempt = 0; attempt < 200; attempt++) {
    const f1 = randomProperFraction(rng, { maxDenominator: 6 });
    const f2 = randomProperFraction(rng, { maxDenominator: 6 });
    const f3 = randomProperFraction(rng, { maxDenominator: 6 });
    const keys = new Set([formatFraction(f1), formatFraction(f2), formatFraction(f3)]);
    const values = new Set([
      fractionValueKey(f1.n, f1.d),
      fractionValueKey(f2.n, f2.d),
      fractionValueKey(f3.n, f3.d),
    ]);
    if (keys.size === 3 && values.size === 3) {
      fractions = [f1, f2, f3];
      break;
    }
  }
  if (fractions.length === 0) fractions = [{ n: 1, d: 6 }, { n: 1, d: 3 }, { n: 1, d: 2 }];

  const sorted = [...fractions].sort((a, b) => compareFractions(a, b));
  const smallest = sorted[0];
  const [a, b, c] = fractions;
  const commonD = lcm(lcm(a.d, b.d), c.d);
  const sa = a.n * (commonD / a.d);
  const sb = b.n * (commonD / b.d);
  const sc = c.n * (commonD / c.d);
  const smallestText = formatFraction(smallest);

  return {
    prompt: "Which fraction is the smallest?",
    format: "choice",
    answerKind: "choice",
    answer: smallestText,
    options: rng.shuffle([formatFraction(a), formatFraction(b), formatFraction(c)]),
    explanation: `Write all three with denominator ${commonD}: ${formatFraction(a)} = ${sa}/${commonD}, ${formatFraction(b)} = ${sb}/${commonD}, and ${formatFraction(c)} = ${sc}/${commonD}. The smallest numerator is ${Math.min(sa, sb, sc)}, so ${smallestText} is the smallest.`,
  };
};

const benchmarkHalf: TemplateBuilder = (rng) => {
  const targetD = rng.int(3, 10);
  const targetN = rng.int(Math.floor(targetD / 2) + 1, targetD - 1);
  const targetKey = fractionValueKey(targetN, targetD);
  const distractorMap = new Map<string, Fraction>();
  let guard = 0;
  while (distractorMap.size < 3 && guard < 300) {
    guard++;
    const d = rng.int(3, 10);
    const maxN = Math.ceil(d / 2) - 1;
    if (maxN < 1) continue;
    const n = rng.int(1, maxN);
    const key = fractionValueKey(n, d);
    if (key === targetKey) continue;
    distractorMap.set(key, { n, d });
  }
  let fallback = 2;
  while (distractorMap.size < 3) {
    distractorMap.set(`1/${fallback}`, { n: 1, d: fallback });
    fallback++;
  }
  const distractors = [...distractorMap.values()];
  return {
    prompt: "Which fraction is greater than 1/2?",
    format: "choice",
    answerKind: "choice",
    answer: `${targetN}/${targetD}`,
    options: rng.shuffle([`${targetN}/${targetD}`, ...distractors.map(formatFraction)]),
    explanation: `A fraction is greater than 1/2 when 2 × numerator > denominator. Here 2 × ${targetN} = ${2 * targetN} > ${targetD}, so ${targetN}/${targetD} is greater than 1/2.`,
  };
};

function likeDenominatorDistractors(n1: number, n2: number, d: number, raw: number, isAdd: boolean): Fraction[] {
  return [
    { n: raw + 1, d },
    { n: Math.max(1, raw - 1), d },
    { n: isAdd ? n1 + n2 : Math.abs(n1 - n2) + 2, d: d + 1 },
    { n: isAdd ? raw : n1 + n2, d: d + d },
    { n: raw + 1, d: d + 1 },
    { n: isAdd ? raw + d : Math.abs(raw - d) + 1, d },
    { n: Math.max(1, raw + n1 - n2), d },
  ];
}

const addLike: TemplateBuilder = (rng, format) => {
  const d = rng.int(3, 12);
  const n1 = rng.int(1, d - 1);
  const n2 = rng.int(1, d - 1);
  const raw = n1 + n2;
  const reduced = simplify(raw, d);
  const g = gcd(raw, d);
  return fractionQuestion(rng, format, {
    prompt: `What is ${n1}/${d} + ${n2}/${d}?`,
    answer: reduced,
    explanation: `The denominators match, so add the numerators: ${n1} + ${n2} = ${raw}. Keep the denominator: ${raw}/${d}.${simplifySentence(raw, d, reduced, g)}`,
    distractors: likeDenominatorDistractors(n1, n2, d, raw, true),
  });
};

const subtractLike: TemplateBuilder = (rng, format) => {
  const d = rng.int(3, 12);
  const n1 = rng.int(2, d - 1);
  const n2 = rng.int(1, n1 - 1);
  const raw = n1 - n2;
  const reduced = simplify(raw, d);
  const g = gcd(raw, d);
  return fractionQuestion(rng, format, {
    prompt: `What is ${n1}/${d} − ${n2}/${d}?`,
    answer: reduced,
    explanation: `The denominators match, so subtract the numerators: ${n1} − ${n2} = ${raw}. Keep the denominator: ${raw}/${d}.${simplifySentence(raw, d, reduced, g)}`,
    distractors: likeDenominatorDistractors(n1, n2, d, raw, false),
  });
};

const missingNumeratorLike: TemplateBuilder = (rng, format) => {
  const d = rng.int(4, 10);
  const n1 = rng.int(1, d - 2);
  const n2 = rng.int(1, d - n1);
  const total = n1 + n2;
  return numberQuestion(rng, format, {
    prompt: `Find the missing numerator: ?/${d} + ${n1}/${d} = ${total}/${d}`,
    answer: n2,
    explanation: `The denominators match, so the numerators must add to ${total}: ${total} − ${n1} = ${n2}. The missing numerator is ${n2}.`,
    distractors: [n1, total, total + n1, Math.abs(total - n1 - 1), n2 + d, n2 + 1],
  });
};

function buildWordAdd(rng: Rng, format: QuestionFormat): QuestionDraft {
  const d = rng.int(5, 12);
  const n1 = rng.int(1, d - 2);
  const n2 = rng.int(1, d - 1 - n1);
  const raw = n1 + n2;
  const reduced = simplify(raw, d);
  const g = gcd(raw, d);
  const prompt = rng.pick([
    `You read ${n1}/${d} of a book on Monday and ${n2}/${d} on Tuesday. What fraction of the book have you read in total?`,
    `A recipe uses ${n1}/${d} cup of milk and ${n2}/${d} cup of water. How much liquid is that in total?`,
    `You walked ${n1}/${d} of a trail before lunch and ${n2}/${d} after lunch. What fraction of the trail did you walk?`,
  ]);
  return fractionQuestion(rng, format, {
    prompt,
    answer: reduced,
    explanation: `The denominators match, so add the numerators: ${n1} + ${n2} = ${raw}. Keep the denominator: ${raw}/${d}.${simplifySentence(raw, d, reduced, g)}`,
    distractors: likeDenominatorDistractors(n1, n2, d, raw, true),
  });
}

function buildWordSubtract(rng: Rng, format: QuestionFormat): QuestionDraft {
  const d = rng.int(5, 12);
  const n1 = rng.int(3, d - 1);
  const n2 = rng.int(1, n1 - 1);
  const raw = n1 - n2;
  const reduced = simplify(raw, d);
  const g = gcd(raw, d);
  const prompt = rng.pick([
    `A jug was ${n1}/${d} full. You poured out ${n2}/${d}. What fraction is left?`,
    `A ribbon is ${n1}/${d} of a metre long. You cut off ${n2}/${d} of a metre. What fraction of a metre is left?`,
    `You had ${n1}/${d} of a cake and ate ${n2}/${d} of it. What fraction of the cake is left?`,
  ]);
  return fractionQuestion(rng, format, {
    prompt,
    answer: reduced,
    explanation: `The denominators match, so subtract the numerators: ${n1} − ${n2} = ${raw}. Keep the denominator: ${raw}/${d}.${simplifySentence(raw, d, reduced, g)}`,
    distractors: likeDenominatorDistractors(n1, n2, d, raw, false),
  });
}

const wordProblemAdd: TemplateBuilder = (rng, format) => buildWordAdd(rng, format);
const wordProblemSub: TemplateBuilder = (rng, format) => buildWordSubtract(rng, format);

function fractionOfAmountParts(rng: Rng) {
  const d = rng.int(2, 6);
  const n = rng.int(1, d - 1);
  const k = rng.int(2, 9);
  const amount = d * k;
  const answer = n * k;
  return { d, n, k, amount, answer };
}

const fractionOfAmount: TemplateBuilder = (rng, format) => {
  const { d, n, k, amount, answer } = fractionOfAmountParts(rng);
  return numberQuestion(rng, format, {
    prompt: `What is ${n}/${d} of ${amount}?`,
    answer,
    explanation: `Divide by the denominator: ${amount} ÷ ${d} = ${k}. Then multiply by the numerator: ${k} × ${n} = ${answer}.`,
    distractors: [answer + k, answer - k, answer + n, amount, k, n + d],
  });
};

const wordProblemFractionOf: TemplateBuilder = (rng, format) => {
  const { d, n, k, amount, answer } = fractionOfAmountParts(rng);
  const prompt = rng.pick([
    `A class has ${amount} students. ${n}/${d} of them walk to school. How many students walk?`,
    `There are ${amount} stickers in a pack. You use ${n}/${d} of them. How many stickers did you use?`,
    `A bookshelf holds ${amount} books. ${n}/${d} of the books are novels. How many novels are on the shelf?`,
    `A gardener plants ${amount} seeds. ${n}/${d} of them sprout. How many seeds sprout?`,
  ]);
  return numberQuestion(rng, format, {
    prompt,
    answer,
    explanation: `Find one part: ${amount} ÷ ${d} = ${k}. Then take ${n} parts: ${k} × ${n} = ${answer}.`,
    distractors: [answer + k, answer - k, answer + n, amount, k, n + d],
  });
};

const remainingFractionOfAmount: TemplateBuilder = (rng, format) => {
  const d = rng.int(3, 6);
  const n = rng.int(1, d - 2);
  const k = rng.int(2, 9);
  const amount = d * k;
  const remaining = (d - n) * k;
  const prompt = rng.pick([
    `There are ${amount} seats on a bus. ${n}/${d} of them are taken. How many seats are empty?`,
    `A tin holds ${amount} cookies. ${n}/${d} of them are eaten. How many cookies are left?`,
    `A shelf has space for ${amount} jars. ${n}/${d} of the spaces are filled. How many spaces are still empty?`,
  ]);
  return numberQuestion(rng, format, {
    prompt,
    answer: remaining,
    explanation: `The fraction left is ${d - n}/${d}. One part is ${amount} ÷ ${d} = ${k}. Then take ${d - n} parts: ${k} × ${d - n} = ${remaining}.`,
    distractors: [amount, n * k, remaining + k, remaining - k, k, remaining + (d - n)],
  });
};

const fractionOfAmountReverse: TemplateBuilder = (rng, format) => {
  const d = rng.int(2, 6);
  const n = rng.int(1, d - 1);
  const k = rng.int(2, 9);
  const part = n * k;
  const whole = d * k;
  return numberQuestion(rng, format, {
    prompt: `If ${n}/${d} of a number is ${part}, what is the whole number?`,
    answer: whole,
    explanation: `One part is ${part} ÷ ${n} = ${k}. The whole has ${d} equal parts, so ${k} × ${d} = ${whole}.`,
    distractors: [part + n, whole - part, whole + k, part * d, whole - k, part + 1],
  });
};

/* ------------------------------------------------------------------ */
/* Algebra bridge templates                                            */
/* ------------------------------------------------------------------ */

type LinearPair = [[number, number], [number, number]];

function signedText(value: number): string {
  return value < 0 ? `−${Math.abs(value)}` : String(value);
}

/** Wrap a negative number in brackets for worked steps; leave zero and positives bare. */
function paren(value: number): string {
  return value < 0 ? `(${signedText(value)})` : String(value);
}

function formatLinearFactor(a: number, b: number, variable = "x"): string {
  const xTerm = a === 1 ? variable : a === -1 ? `−${variable}` : `${a}${variable}`;
  if (b === 0) return `(${xTerm})`;
  return `(${xTerm}${b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`})`;
}

function formatFactoredPair(pair: LinearPair): string {
  return `${formatLinearFactor(pair[0][0], pair[0][1])}${formatLinearFactor(pair[1][0], pair[1][1])}`;
}

/** Coefficients [x², x, 1] of a product of two linear factors. */
function expandLinearPair(pair: LinearPair): [number, number, number] {
  const [[a, b], [c, d]] = pair;
  return [a * c, a * d + b * c, b * d];
}

function signedTerm(coef: number, term: "x²" | "x" | "", isFirst: boolean): string {
  if (coef === 0) return "";
  const abs = Math.abs(coef);
  const body = term === "" ? String(abs) : abs === 1 ? term : `${abs}${term}`;
  if (isFirst) return coef < 0 ? `−${body}` : body;
  return coef < 0 ? ` − ${body}` : ` + ${body}`;
}

/** Format ax² + bx + c with proper signs and no zero terms. */
function formatQuadratic(a: number, b: number, c: number): string {
  return `${signedTerm(a, "x²", true)}${signedTerm(b, "x", false)}${signedTerm(c, "", false)}`;
}

function makeStringChoiceOptions(correct: string, distractors: string[], rng: Rng): string[] {
  const options = [correct];
  const seen = new Set([correct]);
  const add = (value: string) => {
    if (options.length >= 4) return;
    const trimmed = value.trim();
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    options.push(trimmed);
  };
  for (const distractor of rng.shuffle(distractors)) {
    add(distractor);
    if (options.length >= 4) break;
  }
  for (const fallback of ["None of these", "Cannot be simplified", "0", "1", "2"]) {
    if (options.length >= 4) break;
    add(fallback);
  }
  return rng.shuffle(options);
}

/** Build four factor-pair options, de-duplicated by the polynomial they expand to. */
function factoredChoiceOptions(
  correct: LinearPair,
  candidates: LinearPair[],
  rng: Rng,
): { answer: string; options: string[] } {
  const answer = formatFactoredPair(correct);
  const target = expandLinearPair(correct).join(",");
  const usedPoly = new Set([target]);
  const usedText = new Set([answer]);
  const options = [answer];

  const add = (pair: LinearPair) => {
    if (options.length >= 4) return;
    if (pair[0][0] === 0 || pair[1][0] === 0) return;
    if (pair[0][1] === 0 || pair[1][1] === 0) return;
    const key = expandLinearPair(pair).join(",");
    if (usedPoly.has(key)) return;
    const text = formatFactoredPair(pair);
    if (usedText.has(text)) return;
    usedPoly.add(key);
    usedText.add(text);
    options.push(text);
  };

  for (const candidate of rng.shuffle(candidates)) {
    add(candidate);
    if (options.length >= 4) break;
  }

  let bump = 1;
  while (options.length < 4 && bump < 20) {
    const sign = bump % 2 === 0 ? 1 : -1;
    add([[correct[0][0], correct[0][1] + sign * bump], correct[1]]);
    add([correct[0], [correct[1][0], correct[1][1] + sign * bump]]);
    bump++;
  }

  return { answer, options: rng.shuffle(options) };
}

const polyMultiply: TemplateBuilder = (rng) => {
  const a = rng.int(2, 9);
  const b = rng.int(2, 9);
  const prompt = `Expand ${formatFactoredPair([[1, a], [1, b]])}.`;
  const answer = formatQuadratic(1, a + b, a * b);
  return {
    prompt,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        formatQuadratic(1, a * b, a + b),
        formatQuadratic(1, a + b, a + b),
        formatQuadratic(1, a * b, a * b),
        formatQuadratic(1, a + b, a * b + 1),
        formatQuadratic(1, a + b + 1, a * b),
        formatQuadratic(1, Math.abs(a - b), a * b),
      ],
      rng,
    ),
    explanation: `Use FOIL: x · x = x², the outer and inner terms give ${a}x + ${b}x = ${a + b}x, and ${a} × ${b} = ${a * b}. The expanded form is ${answer}.`,
    steps: [
      "Use FOIL: multiply each term in the first bracket by each term in the second.",
      `First and last: x · x = x² and ${a} · ${b} = ${a * b}.`,
      `Outer and inner: ${a}x + ${b}x = ${a + b}x.`,
      `Combine the terms: (x + ${a})(x + ${b}) = ${answer}.`,
    ],
  };
};

const specialProductDiffSquares: TemplateBuilder = (rng) => {
  const a = rng.int(2, 9);
  const answer = formatQuadratic(1, 0, -(a * a));
  return {
    prompt: `Expand (x + ${a})(x − ${a}).`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        formatQuadratic(1, 0, a * a),
        formatQuadratic(1, -2 * a, a * a),
        formatQuadratic(1, 2 * a, a * a),
        formatQuadratic(1, -2 * a, -(a * a)),
        formatQuadratic(1, 0, 2 * a * a),
      ],
      rng,
    ),
    explanation: `This is a difference of squares: (x + a)(x − a) = x² − a². With a = ${a}, the middle terms +${a}x and −${a}x cancel, leaving ${answer}.`,
    steps: [
      `Recognise the pattern (x + a)(x − a): the two brackets are identical except for the sign.`,
      `The outer and inner terms cancel: +${a}x − ${a}x = 0.`,
      `Multiply the first and last terms: x · x = x² and ${a} · (−${a}) = −${a * a}.`,
      `So (x + ${a})(x − ${a}) = ${answer}.`,
    ],
  };
};

const conjugateProduct: TemplateBuilder = (rng, format) => {
  const b = rng.int(1, 3);
  const squares = new Set([4, 9, 16, 25, 36]);
  let a = b * b + rng.int(1, 9);
  let guard = 0;
  while (squares.has(a) && guard < 40) {
    a = b * b + rng.int(1, 9);
    guard++;
  }
  const answer = a - b * b;
  return numberQuestion(rng, format, {
    prompt: `What is (√${a} − ${b})(√${a} + ${b})?`,
    answer,
    explanation: `This is a difference of squares: (√${a})² − ${b}² = ${a} − ${b * b} = ${answer}. The cross terms cancel.`,
    steps: [
      `This has the pattern (√a − b)(√a + b), a difference of squares.`,
      `The cross terms cancel, leaving (√${a})² − ${b}².`,
      `Square each part: (√${a})² = ${a} and ${b}² = ${b * b}.`,
      `Subtract: ${a} − ${b * b} = ${answer}.`,
    ],
    distractors: [a + b * b, a - b, b * b, a + b, answer + b, a],
  });
};

const factorGcf: TemplateBuilder = (rng) => {
  const g = rng.int(2, 7);
  const m = rng.int(2, 6);
  let n = rng.int(1, 8);
  let guard = 0;
  while (gcd(m, n) !== 1 && guard < 60) {
    n = rng.int(1, 8);
    guard++;
  }
  if (gcd(m, n) !== 1) n = 1;
  const bigA = g * m;
  const bigB = g * n;
  const answer = `${g}x(${m}x + ${n})`;
  return {
    prompt: `Factor out the GCF: ${bigA}x² + ${bigB}x.`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        `${g}(${m}x² + ${n}x)`,
        `x(${bigA}x + ${Math.max(1, bigB - 1)})`,
        `${g}x(${m}x + ${n + 1})`,
        `${g}x(${m + 1}x + ${n})`,
        `${g + 1}x(${m}x + ${n})`,
      ],
      rng,
    ),
    explanation: `Both terms share ${g} and at least one x. Factor out ${g}x: ${bigA}x² ÷ ${g}x = ${m}x and ${bigB}x ÷ ${g}x = ${n}. So ${bigA}x² + ${bigB}x = ${answer}.`,
    steps: [
      `Find the greatest common factor of the numbers ${bigA} and ${bigB}: it is ${g}.`,
      `Both terms also contain x, so the full GCF is ${g}x.`,
      `Divide each term by ${g}x: ${bigA}x² ÷ ${g}x = ${m}x and ${bigB}x ÷ ${g}x = ${n}.`,
      `Write the GCF in front of the leftover terms: ${answer}.`,
    ],
  };
};

const factorMonic: TemplateBuilder = (rng) => {
  const variant = rng.int(0, 2);
  let p: number;
  let q: number;
  let b: number;
  let c: number;

  if (variant === 0) {
    p = rng.int(1, 8);
    q = rng.int(p, 9);
    b = p + q;
    c = p * q;
  } else if (variant === 1) {
    p = rng.int(2, 9);
    q = rng.int(p, 9);
    b = -(p + q);
    c = p * q;
  } else {
    p = rng.int(2, 9);
    q = rng.int(2, 8);
    let guard = 0;
    while (p === q && guard < 30) {
      q = rng.int(2, 8);
      guard++;
    }
    if (p === q) q = p === 8 ? 7 : p + 1;
    b = p - q;
    c = -(p * q);
  }

  const s1 = variant === 0 ? p : variant === 1 ? -p : p;
  const s2 = variant === 0 ? q : variant === 1 ? -q : -q;
  const correct: LinearPair = [[1, s1], [1, s2]];
  const candidates: LinearPair[] = [
    [[1, -s1], [1, -s2]],
    [[1, -s1], [1, s2]],
    [[1, s1], [1, -s2]],
    [[1, s1 + 1], [1, s2]],
    [[1, s1], [1, s2 + 1]],
    [[1, s1 - 1], [1, s2]],
    [[1, s1], [1, s2 - 1]],
    [[1, s1 + 2], [1, s2 - 1]],
  ];
  const { answer, options } = factoredChoiceOptions(correct, candidates, rng);
  return {
    prompt: `Factor ${formatQuadratic(1, b, c)}.`,
    format: "choice",
    answerKind: "choice",
    answer,
    options,
    explanation: `We need two numbers that multiply to ${signedText(c)} and add to ${signedText(b)}. Those numbers are ${signedText(s1)} and ${signedText(s2)}, so ${formatQuadratic(1, b, c)} = ${answer}. Check by expanding.`,
    steps: [
      `Look for two numbers that multiply to ${signedText(c)} and add to ${signedText(b)}.`,
      `Test factor pairs: ${signedText(s1)} and ${signedText(s2)} work because ${paren(s1)} × ${paren(s2)} = ${signedText(c)} and ${paren(s1)} + ${paren(s2)} = ${signedText(b)}.`,
      `Write the factored form: ${formatQuadratic(1, b, c)} = ${answer}.`,
      `Check by expanding: the x-term is ${signedText(b)}x and the constant is ${signedText(c)}.`,
    ],
  };
};

const factorDiffSquares: TemplateBuilder = (rng, format) => {
  const a = rng.int(2, 12);
  if (format === "input") {
    return numberQuestion(rng, format, {
      prompt: `${formatQuadratic(1, 0, -(a * a))} = (x − ${a})(x + ?). What number goes in the box?`,
      answer: a,
      explanation: `A difference of squares factors as x² − a² = (x − a)(x + a). Since ${a}² = ${a * a}, the missing number is ${a}.`,
      steps: [
        `A difference of squares follows the pattern x² − a² = (x − a)(x + a).`,
        `Match the constant: the missing number squared must give ${a * a}, and ${a}² = ${a * a}.`,
        `So the missing number is ${a}: ${formatQuadratic(1, 0, -(a * a))} = (x − ${a})(x + ${a}).`,
      ],
      distractors: [a * a, 2 * a, a + 1, Math.max(1, a - 1), a * 2],
    });
  }
  const correct: LinearPair = [[1, -a], [1, a]];
  const { answer, options } = factoredChoiceOptions(
    correct,
    [
      [[1, -a], [1, -a]],
      [[1, a], [1, a]],
      [[1, -a], [1, a + 1]],
      [[1, -(a + 1)], [1, a]],
      [[1, -a], [1, a - 1]],
    ],
    rng,
  );
  return {
    prompt: `Factor ${formatQuadratic(1, 0, -(a * a))}.`,
    format: "choice",
    answerKind: "choice",
    answer,
    options,
    explanation: `This is a difference of squares: x² − a² = (x − a)(x + a). Here a = ${a}, so ${formatQuadratic(1, 0, -(a * a))} = ${answer}. The middle terms cancel when you expand.`,
    steps: [
      `Check for the difference-of-squares pattern: x² and ${a * a} are both perfect squares, with a minus sign between them.`,
      `Write x² − a² = (x − a)(x + a) with a = ${a}.`,
      `The factored form is ${answer}.`,
      `Check: the middle terms −${a}x + ${a}x cancel, leaving ${formatQuadratic(1, 0, -(a * a))}.`,
    ],
  };
};

const factorNonMonic: TemplateBuilder = (rng) => {
  let p: number;
  let q: number;
  let r: number;
  let s: number;
  let guard = 0;

  do {
    p = rng.int(2, 4);
    q = rng.int(1, 6);
    r = rng.int(1, 3);
    s = rng.int(1, 6);
    guard++;
  } while ((gcd(p, q) !== 1 || gcd(r, s) !== 1 || p * s === q * r) && guard < 80);

  if (gcd(p, q) !== 1 || gcd(r, s) !== 1 || p * s === q * r) {
    p = 2;
    q = 1;
    r = 1;
    s = 2;
  }

  const bigA = p * r;
  const bigB = p * s + q * r;
  const bigC = q * s;
  const correct: LinearPair = [[p, q], [r, s]];
  const { answer, options } = factoredChoiceOptions(
    correct,
    [
      [[p, q + 1], [r, s]],
      [[p, q], [r, s + 1]],
      [[p + 1, q], [r, s]],
      [[p, q], [r + 1, s]],
      [[p, s], [r, q]],
      [[p, -q], [r, s]],
      [[p, q], [r, -s]],
      [[r, s], [p, q]],
    ],
    rng,
  );
  return {
    prompt: `Factor ${formatQuadratic(bigA, bigB, bigC)}.`,
    format: "choice",
    answerKind: "choice",
    answer,
    options,
    explanation: `Use the AC method. Multiply a · c = ${bigA} × ${bigC} = ${bigA * bigC}. Find two numbers that multiply to ${bigA * bigC} and add to ${bigB}: ${p * s} and ${q * r}. Split the middle term and group: ${bigA}x² + ${p * s}x + ${q * r}x + ${bigC} = ${p}x(${formatLinearFactor(r, s)}) + ${q}(${formatLinearFactor(r, s)}) = ${answer}.`,
    steps: [
      `Use the AC method: multiply a · c = ${bigA} × ${bigC} = ${bigA * bigC}.`,
      `Find two numbers that multiply to ${bigA * bigC} and add to ${bigB}: ${p * s} and ${q * r}.`,
      `Split the middle term: ${bigA}x² + ${p * s}x + ${q * r}x + ${bigC}.`,
      `Group and factor: ${p}x${formatLinearFactor(r, s)} + ${q}${formatLinearFactor(r, s)} = ${formatLinearFactor(p, q)}${formatLinearFactor(r, s)}.`,
      `So the factored form is ${answer}.`,
    ],
  };
};

const factorByGrouping: TemplateBuilder = (rng) => {
  const a = rng.int(2, 8);
  let b = rng.int(2, 8);
  let guard = 0;
  while (b === a && guard < 20) {
    b = rng.int(2, 8);
    guard++;
  }
  if (b === a) b = a === 8 ? 7 : a + 1;
  const prompt = `Factor by grouping: xy + ${a}x + ${b}y + ${a * b}.`;
  const answer = `(x + ${b})(y + ${a})`;
  return {
    prompt,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        `(x + ${a})(y + ${b})`,
        `(x − ${b})(y + ${a})`,
        `(x + ${b})(y − ${a})`,
        `(x + ${b + 1})(y + ${a})`,
        `(x + ${b})(y + ${a + 1})`,
      ],
      rng,
    ),
    explanation: `Group the first two terms and the last two: x(y + ${a}) + ${b}(y + ${a}). Both groups share (y + ${a}), so the factored form is ${answer}.`,
    steps: [
      `Split the expression into two pairs: (xy + ${a}x) + (${b}y + ${a * b}).`,
      `Pull the common factor out of each pair: x(y + ${a}) + ${b}(y + ${a}).`,
      `Both groups now share (y + ${a}). Factor it out: ${answer}.`,
      `Check: expanding gives xy + ${a}x + ${b}y + ${a * b}.`,
    ],
  };
};

const rationalSimplifyDiffSquares: TemplateBuilder = (rng) => {
  const a = rng.int(2, 10);
  const minusDenominator = rng.chance(0.5);
  const prompt = minusDenominator
    ? `Simplify: (${formatQuadratic(1, 0, -(a * a))})/(x − ${a}).`
    : `Simplify: (${formatQuadratic(1, 0, -(a * a))})/(x + ${a}).`;
  const answer = minusDenominator ? `x + ${a}` : `x − ${a}`;
  const excluded = minusDenominator ? a : -a;
  return {
    prompt,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        minusDenominator ? `x − ${a}` : `x + ${a}`,
        `x² ${minusDenominator ? "−" : "+"} ${a}`,
        "1",
        `${answer} + 1`,
        `x² − ${a * a}`,
      ],
      rng,
    ),
    explanation: `Factor the numerator as a difference of squares: x² − ${a * a} = (x − ${a})(x + ${a}). Cancel the common factor (x ${minusDenominator ? "−" : "+"} ${a}): the simplified expression is ${answer}, for x ≠ ${signedText(excluded)}.`,
    steps: [
      `Factor the numerator as a difference of squares: x² − ${a * a} = (x − ${a})(x + ${a}).`,
      `The denominator is x ${minusDenominator ? "−" : "+"} ${a}, which matches one factor exactly.`,
      `Cancel the common factor (x ${minusDenominator ? "−" : "+"} ${a}); note x ≠ ${signedText(excluded)}.`,
      `The simplified expression is ${answer}.`,
    ],
  };
};

const rationalSimplifyGcf: TemplateBuilder = (rng) => {
  const k = rng.int(2, 6);
  const m = rng.int(2, 6);
  const n = rng.int(1, 9);
  const prompt = `Simplify: (${k * m}x² + ${k * n}x)/(${k}x).`;
  const answer = `${m}x + ${n}`;
  return {
    prompt,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        `${m}x`,
        `${m}x + ${n + 1}`,
        `${k * m}x + ${k * n}`,
        `${m}x − ${n}`,
        `${m + 1}x + ${n}`,
      ],
      rng,
    ),
    explanation: `Divide each term by ${k}x: ${k * m}x² ÷ ${k}x = ${m}x and ${k * n}x ÷ ${k}x = ${n}. The simplified expression is ${answer}, for x ≠ 0.`,
    steps: [
      `Factor ${k}x out of the numerator: ${k * m}x² + ${k * n}x = ${k}x(${m}x + ${n}).`,
      `The fraction becomes ${k}x(${m}x + ${n}) / (${k}x).`,
      `Cancel the common factor ${k}x (for x ≠ 0).`,
      `The simplified expression is ${answer}.`,
    ],
  };
};

const squareRootSimplify: TemplateBuilder = (rng) => {
  const k = rng.int(2, 9);
  const b = rng.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15]);
  const radicand = k * k * b;
  const answer = `${k}√${b}`;
  return {
    prompt: `Simplify √${radicand}.`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        `${b}√${k}`,
        `${k * b}`,
        `${k * k}√${b}`,
        `${k}√${b + 1}`,
        `${k + 1}√${b}`,
        `${k + b}√${b}`,
      ],
      rng,
    ),
    explanation: `Look for the largest perfect-square factor: ${radicand} = ${k * k} × ${b}. Then √${radicand} = √${k * k} × √${b} = ${answer}.`,
    steps: [
      `Look for the largest perfect-square factor of ${radicand}: ${radicand} = ${k * k} × ${b}.`,
      `Split the radical: √${radicand} = √${k * k} × √${b}.`,
      `Take the square root of the perfect square: √${k * k} = ${k}.`,
      `So √${radicand} = ${answer}.`,
    ],
  };
};

const rationalizeDenominator: TemplateBuilder = (rng) => {
  const b = rng.pick([2, 3, 5, 7]);
  const variant = rng.int(0, 2);
  let prompt: string;
  let answer: string;
  let explanation: string;
  let steps: string[];
  let distractors: string[];

  if (variant === 0) {
    prompt = `Rationalize the denominator: 1/√${b}.`;
    answer = `√${b}/${b}`;
    distractors = [`1/${b}`, `√${b}`, `${b}/√${b}`, `√${b}/${b + 1}`, `${b}/${b}`];
    explanation = `Multiply top and bottom by √${b}: (1 × √${b})/(√${b} × √${b}) = √${b}/${b}.`;
    steps = [
      `Multiply top and bottom by √${b} so the denominator becomes a whole number.`,
      `Numerator: 1 × √${b} = √${b}. Denominator: √${b} × √${b} = ${b}.`,
      `The rationalized form is √${b}/${b}.`,
    ];
  } else if (variant === 1) {
    const k = rng.int(2, 4);
    const a = b * k;
    prompt = `Simplify by rationalizing the denominator: ${a}/√${b}.`;
    answer = `${k}√${b}`;
    distractors = [`√${a}`, `${k * b}`, `${k}√${b + 1}`, `${k * k}√${b}`, `${a}/${b}`];
    explanation = `Multiply top and bottom by √${b}: (${a} × √${b})/(√${b} × √${b}) = ${a}√${b}/${b}. Since ${a} ÷ ${b} = ${k}, this simplifies to ${answer}.`;
    steps = [
      `Multiply top and bottom by √${b}: (${a} × √${b})/(√${b} × √${b}).`,
      `Simplify the denominator: √${b} × √${b} = ${b}, giving ${a}√${b}/${b}.`,
      `Divide the whole-number part: ${a} ÷ ${b} = ${k}, so the expression becomes ${answer}.`,
    ];
  } else {
    let a = rng.int(2, 7);
    let guard = 0;
    while (a % b === 0 && guard < 30) {
      a = rng.int(2, 7);
      guard++;
    }
    if (a % b === 0) a = b + 1;
    prompt = `Rationalize the denominator: ${a}/√${b}.`;
    answer = `${a}√${b}/${b}`;
    distractors = [`${a}√${b}`, `${a}/${b}`, `√${a * b}`, `${a}√${b}/${b * b}`, `${a + 1}√${b}/${b}`];
    explanation = `Multiply top and bottom by √${b}: (${a}√${b})/(√${b} × √${b}) = ${answer}.`;
    steps = [
      `Multiply top and bottom by √${b}: (${a} × √${b})/(√${b} × √${b}).`,
      `Simplify the denominator: √${b} × √${b} = ${b}.`,
      `The rationalized form is ${answer}.`,
    ];
  }

  return {
    prompt,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(answer, distractors, rng),
    explanation,
    steps,
  };
};

const limitDirectSubstitution: TemplateBuilder = (rng, format) => {
  const A = rng.int(1, 3);
  const B = rng.int(1, 6);
  const C = rng.int(1, 9);
  const x = rng.int(2, 7);
  const answer = A * x * x + B * x + C;
  const expression = formatQuadratic(A, B, C);
  return numberQuestion(rng, format, {
    prompt: `What is the limit as x → ${x} of ${expression}?`,
    answer,
    explanation: `This polynomial is defined at x = ${x}, so substitute directly: ${A === 1 ? "" : A}(${x})² + ${B}(${x}) + ${C} = ${A * x * x} + ${B * x} + ${C} = ${answer}.`,
    steps: [
      `First try direct substitution: the polynomial is defined at x = ${x}, so there is no 0/0 problem.`,
      `Substitute x = ${x}: ${A === 1 ? "" : A}(${x})² + ${B}(${x}) + ${C}.`,
      `Compute each term: ${A * x * x} + ${B * x} + ${C}.`,
      `Add: the limit is ${answer}.`,
    ],
    distractors: [A * x + B * x + C, A * x * x + B + C, (A * x + B) * x + C + 1, A * x * x + B * x, answer + x],
  });
};

const limitExpandDifferenceQuotient: TemplateBuilder = (rng, format) => {
  const x = rng.int(2, 9);
  return numberQuestion(rng, format, {
    prompt: `What is the limit as h → 0 of ((${x} + h)² − ${x * x})/h?`,
    answer: 2 * x,
    explanation: `Expand the numerator: (${x} + h)² − ${x * x} = ${x * x} + ${2 * x}h + h² − ${x * x} = ${2 * x}h + h². Divide by h (for h ≠ 0): ${2 * x} + h. As h → 0, the limit is ${2 * x}.`,
    steps: [
      `Expand the numerator: (${x} + h)² = ${x * x} + ${2 * x}h + h².`,
      `Subtract ${x * x}: the numerator becomes ${2 * x}h + h².`,
      `Divide every term by h (for h ≠ 0): ${2 * x} + h.`,
      `Now let h → 0: the limit is ${2 * x}.`,
    ],
    distractors: [x, x * x, 2 * x + 1, 2 * x - 1, x + 1],
  });
};

const limitFactorDiffSquares: TemplateBuilder = (rng, format) => {
  const a = rng.int(2, 8);
  return numberQuestion(rng, format, {
    prompt: `What is the limit as x → ${a} of (${formatQuadratic(1, 0, -(a * a))})/(x − ${a})?`,
    answer: 2 * a,
    explanation: `Substituting x = ${a} gives 0/0, so factor first. ${formatQuadratic(1, 0, -(a * a))} = (x − ${a})(x + ${a}). Cancel (x − ${a}) for x ≠ ${a}: the expression becomes x + ${a}. Now substitute x = ${a}: ${a} + ${a} = ${2 * a}.`,
    steps: [
      `Substituting x = ${a} gives 0/0, so factor the numerator first.`,
      `Factor the difference of squares: ${formatQuadratic(1, 0, -(a * a))} = (x − ${a})(x + ${a}).`,
      `Cancel the common factor (x − ${a}) for x ≠ ${a}: the expression becomes x + ${a}.`,
      `Substitute x = ${a}: ${a} + ${a} = ${2 * a}.`,
    ],
    distractors: [a, a * a, 2 * a + 1, a + 1, 2],
  });
};

const limitFactorTrinomial: TemplateBuilder = (rng, format) => {
  const p = rng.int(3, 9);
  const q = rng.int(1, p - 1);
  const answer = p - q;
  return numberQuestion(rng, format, {
    prompt: `What is the limit as x → ${p} of (${formatQuadratic(1, -(p + q), p * q)})/(x − ${p})?`,
    answer,
    explanation: `Substituting x = ${p} gives 0/0. Factor the numerator: ${formatQuadratic(1, -(p + q), p * q)} = (x − ${p})(x − ${q}). Cancel (x − ${p}) to get x − ${q}. Substitute x = ${p}: ${p} − ${q} = ${answer}.`,
    steps: [
      `Substituting x = ${p} gives 0/0, so factor the numerator first.`,
      `Find two numbers that multiply to ${p * q} and add to ${signedText(-(p + q))}: −${p} and −${q}.`,
      `Factor: ${formatQuadratic(1, -(p + q), p * q)} = (x − ${p})(x − ${q}).`,
      `Cancel (x − ${p}) for x ≠ ${p}: the expression becomes x − ${q}.`,
      `Substitute x = ${p}: ${p} − ${q} = ${answer}.`,
    ],
    distractors: [p + q, q, p, answer + 1, answer - 1],
  });
};

const limitByRationalizing: TemplateBuilder = (rng, format) => {
  const c = rng.int(1, 6);
  const answer = simplify(1, 2 * c);
  return fractionQuestion(rng, format, {
    prompt: `What is the limit as x → 0 of (√(x + ${c * c}) − ${c})/x?`,
    answer,
    explanation: `Substituting x = 0 gives 0/0. Multiply top and bottom by the conjugate √(x + ${c * c}) + ${c}. The numerator becomes (x + ${c * c}) − ${c * c} = x. Cancel x: 1/(√(x + ${c * c}) + ${c}). Now substitute x = 0: 1/(${c} + ${c}) = 1/${2 * c}.`,
    steps: [
      `Substituting x = 0 gives 0/0, so multiply top and bottom by the conjugate √(x + ${c * c}) + ${c}.`,
      `The numerator becomes a difference of squares: (x + ${c * c}) − ${c * c} = x.`,
      `Cancel x for x ≠ 0: the expression becomes 1/(√(x + ${c * c}) + ${c}).`,
      `Substitute x = 0: 1/(√${c * c} + ${c}) = 1/(${c} + ${c}) = 1/${2 * c}.`,
      `Simplified, the limit is ${formatFraction(answer)}.`,
    ],
    distractors: [
      { n: 2, d: c },
      { n: 1, d: c },
      { n: 1, d: 2 * c + 1 },
      { n: 2 * c, d: 1 },
      { n: 1, d: c * c },
    ],
  });
};

/* ------------------------------------------------------------------ */
/* Decimals, percents, ratios & pre-algebra templates                  */
/* ------------------------------------------------------------------ */

const SUPERSCRIPT_DIGITS = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];

function superscript(value: number): string {
  return String(value)
    .split("")
    .map((digit) => SUPERSCRIPT_DIGITS[Number(digit)] ?? digit)
    .join("");
}

function decimalText(value: number): string {
  if (!Number.isFinite(value)) return "0";
  return String(Number(value.toFixed(4)));
}

function makeDecimalChoiceOptions(
  answer: number,
  correctText: string,
  distractors: number[],
  rng: Rng,
): string[] {
  const options = [correctText];
  const used = new Set([answer.toFixed(4)]);
  const add = (value: number) => {
    if (options.length >= 4) return;
    if (!Number.isFinite(value) || value < 0) return;
    const key = value.toFixed(4);
    if (used.has(key)) return;
    used.add(key);
    options.push(decimalText(value));
  };
  for (const value of rng.shuffle(distractors)) {
    add(value);
    if (options.length >= 4) break;
  }
  for (const delta of [0.1, -0.1, 0.01, -0.01, 1, -1, 10, -10, 0.25, 0.5]) {
    if (options.length >= 4) break;
    add(answer + delta);
  }
  let bump = 0.2;
  while (options.length < 4) {
    add(answer + bump);
    bump += 0.3;
  }
  return rng.shuffle(options);
}

interface DecimalQuestionOptions {
  prompt: string;
  answer: number;
  answerText?: string;
  explanation: string;
  steps?: string[];
  distractors: number[];
}

function decimalQuestion(
  rng: Rng,
  format: QuestionFormat,
  options: DecimalQuestionOptions,
): QuestionDraft {
  const answerText = options.answerText ?? decimalText(options.answer);
  if (format === "choice") {
    return {
      prompt: options.prompt,
      format,
      answerKind: "choice",
      answer: answerText,
      options: makeDecimalChoiceOptions(options.answer, answerText, options.distractors, rng),
      explanation: options.explanation,
      steps: options.steps,
    };
  }
  return {
    prompt: options.prompt,
    format,
    answerKind: "decimal",
    answer: answerText,
    explanation: options.explanation,
    steps: options.steps,
    inputMode: "decimal",
    placeholder: "0.75",
  };
}

function formatDecimalFromThousandths(thousandths: number): string {
  const whole = Math.floor(thousandths / 1000);
  const frac = String(thousandths % 1000).padStart(3, "0").replace(/0+$/, "");
  return frac ? `${whole}.${frac}` : String(whole);
}

/** Slope text with a leading minus sign only on the numerator, e.g. "−2/3" or "4". */
function formatSlope(rise: number, run: number): string {
  if (run === 0) return "undefined";
  let r = rise;
  let n = run;
  if (n < 0) {
    r = -r;
    n = -n;
  }
  if (r === 0) return "0";
  const g = gcd(Math.abs(r), n) || 1;
  r /= g;
  n /= g;
  if (n === 1) return signedText(r);
  return `${r < 0 ? "−" : ""}${Math.abs(r)}/${n}`;
}

function formatRoots(first: number, second: number): string {
  const low = Math.min(first, second);
  const high = Math.max(first, second);
  return `x = ${signedText(low)} or x = ${signedText(high)}`;
}

/* ----------------------------- Decimals ----------------------------- */

const decimalAdd: TemplateBuilder = (rng, format) => {
  const dp = rng.pick([1, 2]);
  const scale = 10 ** dp;
  const lo = dp === 1 ? 11 : 105;
  const hi = dp === 1 ? 89 : 899;
  const aInt = rng.int(lo, hi);
  const bInt = rng.int(lo, hi);
  const answer = (aInt + bInt) / scale;
  const aText = (aInt / scale).toFixed(dp);
  const bText = (bInt / scale).toFixed(dp);
  const unit = 1 / scale;
  return decimalQuestion(rng, format, {
    prompt: `What is ${aText} + ${bText}?`,
    answer,
    explanation: `Line up the decimal points and add place by place: ${aText} + ${bText} = ${answer.toFixed(dp)}.`,
    steps: [
      "Line up the decimal points so tenths sit under tenths and hundredths under hundredths.",
      `Add place by place: ${aText} + ${bText}.`,
      `Keep the decimal point in the same column: the sum is ${answer.toFixed(dp)}.`,
    ],
    distractors: [answer * 10, answer / 10, answer + unit, answer - unit, answer + 1, answer - 1, answer * 100],
  });
};

const decimalSubtract: TemplateBuilder = (rng, format) => {
  const dp = rng.pick([1, 2]);
  const scale = 10 ** dp;
  const aInt = dp === 1 ? rng.int(45, 98) : rng.int(405, 980);
  const bInt = dp === 1 ? rng.int(12, aInt - 10) : rng.int(105, aInt - 100);
  const answer = (aInt - bInt) / scale;
  const aText = (aInt / scale).toFixed(dp);
  const bText = (bInt / scale).toFixed(dp);
  const unit = 1 / scale;
  return decimalQuestion(rng, format, {
    prompt: `What is ${aText} − ${bText}?`,
    answer,
    explanation: `Line up the decimal points and subtract place by place: ${aText} − ${bText} = ${answer.toFixed(dp)}.`,
    steps: [
      "Line up the decimal points so each place value matches.",
      `Subtract place by place: ${aText} − ${bText}.`,
      `Keep the decimal point in the same column: the difference is ${answer.toFixed(dp)}.`,
    ],
    distractors: [answer / 10, answer * 10, answer + unit, answer - unit, answer + 1, answer - 1, (aInt + bInt) / scale],
  });
};

const decimalMultiply: TemplateBuilder = (rng, format) => {
  const aDigit = rng.int(2, 9);
  const aValue = aDigit / 10;
  if (rng.chance(0.5)) {
    const bDigit = rng.int(2, 9);
    const answer = (aDigit * bDigit) / 100;
    return decimalQuestion(rng, format, {
      prompt: `What is ${aDigit / 10} × ${bDigit / 10}?`,
      answer,
      explanation: `Multiply the digits: ${aDigit} × ${bDigit} = ${aDigit * bDigit}. There are two decimal places in total, so the answer is ${decimalText(answer)}.`,
      steps: [
        `Ignore the decimal points for a moment and multiply the digits: ${aDigit} × ${bDigit} = ${aDigit * bDigit}.`,
        "Count the decimal places in the factors: 1 + 1 = 2.",
        `Give the answer two decimal places: ${decimalText(answer)}.`,
      ],
      distractors: [aDigit * bDigit, (aDigit * bDigit) / 10, answer / 10, answer + 0.1, answer + 0.01, answer + 0.1 * answer],
    });
  }
  const whole = rng.int(2, 9);
  const answer = (aDigit * whole) / 10;
  return decimalQuestion(rng, format, {
    prompt: `What is ${aValue} × ${whole}?`,
    answer,
    explanation: `Multiply the digits: ${aDigit} × ${whole} = ${aDigit * whole}. There is one decimal place, so the answer is ${decimalText(answer)}.`,
    steps: [
      `Ignore the decimal point for a moment and multiply the digits: ${aDigit} × ${whole} = ${aDigit * whole}.`,
      `The factor ${aValue} has 1 decimal place; ${whole} has none.`,
      `Give the answer 1 decimal place: ${decimalText(answer)}.`,
    ],
    distractors: [aDigit * whole, answer / 10, answer * 10, answer + 1, answer - 1, answer + 0.1],
  });
};

const compareDecimals: TemplateBuilder = (rng) => {
  const leftTenths = rng.int(12, 78);
  let rightHundredths = rng.int(105, 798);
  let guard = 0;
  while (rightHundredths === leftTenths * 10 && guard < 20) {
    rightHundredths = rng.int(105, 798);
    guard++;
  }
  if (rightHundredths === leftTenths * 10) rightHundredths += 1;
  const leftText = (leftTenths / 10).toFixed(1);
  const rightText = (rightHundredths / 100).toFixed(2);
  const op = leftTenths * 10 < rightHundredths ? "<" : ">";
  const leftHundredths = leftTenths * 10;
  return {
    prompt: `Which symbol makes this true? ${leftText} ? ${rightText}`,
    format: "choice",
    answerKind: "choice",
    answer: op,
    options: rng.shuffle(["<", ">", "="]),
    explanation: `Line up the hundredths: ${leftText} = ${leftHundredths}/100 and ${rightText} = ${rightHundredths}/100. Since ${leftHundredths} ${op} ${rightHundredths}, the correct symbol is ${op}.`,
    steps: [
      `Give both numbers the same number of decimal places: ${leftText} = ${(leftTenths / 10).toFixed(2)} and ${rightText} stays ${rightText}.`,
      `Compare the hundredths: ${leftHundredths} ${op} ${rightHundredths}.`,
      `The matching symbol is ${op}.`,
    ],
  };
};

const fractionToDecimal: TemplateBuilder = (rng, format) => {
  const d = rng.pick([2, 4, 5, 8, 10, 20, 25]);
  const n = rng.int(1, d - 1);
  const thousandths = n * (1000 / d);
  const answer = thousandths / 1000;
  const answerText = formatDecimalFromThousandths(thousandths);
  return decimalQuestion(rng, format, {
    prompt: `Write ${n}/${d} as a decimal.`,
    answer,
    answerText,
    explanation: `A fraction is a division: ${n} ÷ ${d} = ${answerText}.`,
    steps: [
      `A fraction bar means division: ${n}/${d} = ${n} ÷ ${d}.`,
      `Because ${n} < ${d}, the decimal will be less than 1.`,
      `Divide: ${n} ÷ ${d} = ${answerText}.`,
    ],
    distractors: [answer * 10, answer / 10, answer + 0.25, answer + 0.1, answer * 100, Math.abs(answer - 0.05)],
  });
};

const decimalToPercent: TemplateBuilder = (rng) => {
  const pct = rng.pick([5, 7, 12, 15, 25, 35, 40, 60, 75, 80, 120, 150, 250]);
  const value = pct / 100;
  const answer = `${pct}%`;
  return {
    prompt: `Which percent is equal to ${decimalText(value)}?`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [`${pct / 10}%`, `${pct * 10}%`, `${pct / 100}%`, `${pct + 10}%`, `${pct + 1}%`],
      rng,
    ),
    explanation: `Percent means "per 100". Multiply the decimal by 100 and add the percent sign: ${decimalText(value)} × 100 = ${pct}, so the answer is ${answer}.`,
    steps: [
      `Percent means "per 100", so multiply the decimal by 100.`,
      `${decimalText(value)} × 100 = ${pct}.`,
      `Add the percent sign: ${answer}.`,
    ],
  };
};

const percentToFraction: TemplateBuilder = (rng, format) => {
  const pct = rng.pick([5, 10, 12, 15, 20, 25, 30, 35, 40, 45, 60, 75, 80, 90]);
  const reduced = simplify(pct, 100);
  const g = gcd(pct, 100);
  return fractionQuestion(rng, format, {
    prompt: `Write ${pct}% as a fraction in simplest form.`,
    answer: reduced,
    explanation: `${pct}% means ${pct} out of 100, or ${pct}/100. Divide top and bottom by ${g}: ${pct}/${100} = ${reduced.n}/${reduced.d}.`,
    steps: [
      `Write the percent as a fraction out of 100: ${pct}% = ${pct}/100.`,
      g > 1
        ? `Divide top and bottom by their greatest common factor, ${g}: ${pct} ÷ ${g} = ${reduced.n} and 100 ÷ ${g} = ${reduced.d}.`
        : `The only common factor of ${pct} and 100 is 1, so the fraction is already in simplest form.`,
      `The simplest form is ${reduced.n}/${reduced.d}.`,
    ],
    distractors: [
      { n: pct, d: 1000 },
      { n: 100, d: pct },
      { n: pct, d: 10 },
      { n: reduced.n + 1, d: reduced.d },
      { n: reduced.n, d: reduced.d + 1 },
      { n: Math.max(1, pct - 10), d: 100 },
    ],
    requireSimplified: true,
  });
};

const fractionToPercent: TemplateBuilder = (rng) => {
  const d = rng.pick([2, 4, 5, 10, 20, 25, 50]);
  const n = rng.int(1, d - 1);
  const pct = n * (100 / d);
  const answer = `${pct}%`;
  return {
    prompt: `Write ${n}/${d} as a percent.`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [`${n * 10}%`, `${d * 10}%`, `${decimalText(pct / 10)}%`, `${pct + 10}%`, `${pct + 100}%`, `${n}%`],
      rng,
    ),
    explanation: `Divide 100 by the denominator: 100 ÷ ${d} = ${100 / d}. Multiply by the numerator: ${n} × ${100 / d} = ${pct}. So ${n}/${d} = ${answer}.`,
    steps: [
      `A percent is a fraction out of 100: ask what number out of 100 equals ${n}/${d}.`,
      `Divide 100 by the denominator: 100 ÷ ${d} = ${100 / d}.`,
      `Multiply that by the numerator: ${n} × ${100 / d} = ${pct}.`,
      `So ${n}/${d} = ${answer}.`,
    ],
  };
};

const simplifyRatio: TemplateBuilder = (rng) => {
  const g = rng.int(2, 7);
  let p = rng.int(1, 7);
  let q = rng.int(1, 7);
  let guard = 0;
  while ((p === q || gcd(p, q) !== 1) && guard < 60) {
    p = rng.int(1, 7);
    q = rng.int(1, 7);
    guard++;
  }
  if (p === q || gcd(p, q) !== 1) {
    p = 2;
    q = 3;
  }
  const a = p * g;
  const b = q * g;
  const answer = `${p}:${q}`;
  return {
    prompt: `Simplify the ratio ${a}:${b}.`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [`${q}:${p}`, `${a}:${b}`, `${p + 1}:${q}`, `${p}:${q + 1}`, `${p * 2}:${q}`, `${p + q}:${q}`],
      rng,
    ),
    explanation: `Divide both parts by their greatest common factor, ${g}: ${a} ÷ ${g} = ${p} and ${b} ÷ ${g} = ${q}. The simplified ratio is ${answer}.`,
    steps: [
      `Find the greatest common factor of ${a} and ${b}: it is ${g}.`,
      `Divide both parts by ${g}: ${a} ÷ ${g} = ${p} and ${b} ÷ ${g} = ${q}.`,
      `The simplified ratio is ${answer}.`,
    ],
  };
};

const unitRate: TemplateBuilder = (rng, format) => {
  const context = rng.pick([
    { subject: "A car", verb: "travels", totalUnit: "miles", timeUnit: "hours", rateUnit: "miles per hour", min: 25, max: 65, step: 5 },
    { subject: "A printer", verb: "prints", totalUnit: "pages", timeUnit: "minutes", rateUnit: "pages per minute", min: 6, max: 18, step: 1 },
    { subject: "A baker", verb: "makes", totalUnit: "rolls", timeUnit: "hours", rateUnit: "rolls per hour", min: 8, max: 20, step: 1 },
  ]);
  const rate = rng.int(Math.ceil(context.min / context.step), Math.floor(context.max / context.step)) * context.step;
  const time = rng.int(3, 9);
  const total = rate * time;
  return numberQuestion(rng, format, {
    prompt: `${context.subject} ${context.verb} ${total} ${context.totalUnit} in ${time} ${context.timeUnit}. What is the rate in ${context.rateUnit}?`,
    answer: rate,
    explanation: `A unit rate is the amount for 1 ${context.timeUnit.replace(/s$/, "")}. Divide the total by the time: ${total} ÷ ${time} = ${rate} ${context.rateUnit}.`,
    steps: [
      `A unit rate means the amount for 1 ${context.timeUnit.replace(/s$/, "")}.`,
      `Divide the total by the time: ${total} ÷ ${time}.`,
      `The rate is ${rate} ${context.rateUnit}.`,
    ],
    distractors: [total, time, rate + context.step, rate - context.step, rate + time, rate * 2, total - rate],
  });
};

const solveProportion: TemplateBuilder = (rng, format) => {
  const m = rng.int(2, 9);
  const n = rng.int(2, 9);
  const s = rng.int(2, 6);
  let t = rng.int(2, 7);
  let guard = 0;
  while (t === s && guard < 20) {
    t = rng.int(2, 7);
    guard++;
  }
  if (t === s) t = s === 7 ? 6 : s + 1;
  const a = m * s;
  const b = n * s;
  const d = n * t;
  const answer = m * t;
  return numberQuestion(rng, format, {
    prompt: `Solve for x: ${a}/${b} = x/${d}.`,
    answer,
    explanation: `Cross-multiply: ${b} × x = ${a} × ${d}, so ${b}x = ${a * d}. Divide both sides by ${b}: x = ${answer}.`,
    steps: [
      `Cross-multiply: ${b} × x = ${a} × ${d}.`,
      `Compute the right side: ${a} × ${d} = ${a * d}.`,
      `Divide both sides by ${b}: x = ${a * d} ÷ ${b} = ${answer}.`,
    ],
    distractors: [m * s, n * t, answer + 1, answer - 1, answer + m, b, a + d],
  });
};

const percentOfNumber: TemplateBuilder = (rng, format) => {
  const pct = rng.pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80]);
  const amount = rng.int(1, 10) * 20;
  const answer = (amount * pct) / 100;
  return numberQuestion(rng, format, {
    prompt: `What is ${pct}% of ${amount}?`,
    answer,
    explanation: `${pct}% means ${pct}/100. Multiply: (${pct}/100) × ${amount} = ${answer}. (Or find 10% = ${amount / 10} first, then scale.)`,
    steps: [
      `Write the percent as a fraction out of 100: ${pct}% = ${pct}/100.`,
      `Multiply by the amount: (${pct}/100) × ${amount} = ${answer}.`,
      `So ${pct}% of ${amount} is ${answer}.`,
    ],
    distractors: [amount - answer, amount + answer, Math.round(answer / 10), answer + 10, answer - 10, answer + 5, amount - pct],
  });
};

const percentDiscount: TemplateBuilder = (rng, format) => {
  const price = rng.int(2, 10) * 20;
  const pct = rng.pick([10, 20, 25, 30, 50, 75]);
  const discount = (price * pct) / 100;
  const sale = price - discount;
  return numberQuestion(rng, format, {
    prompt: `A jacket costs $${price}. It is ${pct}% off. What is the sale price in dollars?`,
    answer: sale,
    explanation: `First find the discount: ${pct}% of $${price} = $${discount}. Then subtract it from the original price: $${price} − $${discount} = $${sale}.`,
    steps: [
      `Find the discount: ${pct}% of $${price} = (${pct}/100) × ${price} = $${discount}.`,
      `Subtract the discount from the original price: $${price} − $${discount} = $${sale}.`,
      `The sale price is $${sale}.`,
    ],
    distractors: [discount, price + discount, sale + 10, sale - 10, price - pct, Math.round(sale / 2), sale + discount],
  });
};

const percentChange: TemplateBuilder = (rng, format) => {
  const base = rng.int(3, 10) * 20;
  const pct = rng.pick([10, 20, 25, 50]);
  const change = (base * pct) / 100;
  const increase = rng.chance(0.5);
  const next = increase ? base + change : base - change;
  const direction = increase ? "increase" : "decrease";
  return numberQuestion(rng, format, {
    prompt: `The price of a jacket ${increase ? "rises" : "falls"} from $${base} to $${next}. What is the percent ${direction}, as a percentage?`,
    answer: pct,
    explanation: `The amount of change is $${change}. Percent change compares the change to the original price: ${change} ÷ ${base} × 100% = ${pct}%.`,
    steps: [
      `Find the amount of change: $${base} → $${next} changes by $${change}.`,
      `Percent change always compares the change to the ORIGINAL price: ${change} ÷ ${base}.`,
      `Multiply by 100 to make it a percent: ${change} ÷ ${base} × 100 = ${pct}%.`,
    ],
    distractors: [change, 100 - pct, pct + 5, pct - 5, pct * 2, Math.round((change / next) * 100), base - next],
  });
};

/* ----------------------------- Pre-Algebra ----------------------------- */

function signedAddExplanation(a: number, b: number, sum: number): string {
  if (sum === 0) {
    return `${signedText(a)} and ${signedText(b)} are opposites, so they cancel. The sum is 0.`;
  }
  if (a >= 0 && b >= 0) return `Both numbers are positive: ${a} + ${b} = ${sum}.`;
  if (a < 0 && b < 0) {
    return `Both numbers are negative. Add their absolute values (${Math.abs(a)} + ${Math.abs(b)} = ${Math.abs(sum)}) and keep the negative sign: ${signedText(sum)}.`;
  }
  const larger = Math.abs(a) >= Math.abs(b) ? a : b;
  const maxAbs = Math.max(Math.abs(a), Math.abs(b));
  const minAbs = Math.min(Math.abs(a), Math.abs(b));
  return `The signs differ. Subtract the smaller absolute value from the larger: ${maxAbs} − ${minAbs} = ${Math.abs(sum)}, and keep the sign of ${signedText(larger)}. The result is ${signedText(sum)}.`;
}

function signedAddSteps(a: number, b: number, sum: number): string[] {
  if (sum === 0) {
    return [
      `${signedText(a)} and ${signedText(b)} are opposites, so they cancel.`,
      "An opposite pair adds to 0: the sum is 0.",
    ];
  }
  if (a >= 0 && b >= 0) {
    return [`Both numbers are positive, so add them: ${a} + ${b} = ${sum}.`];
  }
  if (a < 0 && b < 0) {
    return [
      `Both numbers are negative. Add their absolute values: ${Math.abs(a)} + ${Math.abs(b)} = ${Math.abs(sum)}.`,
      `Keep the negative sign: the sum is ${signedText(sum)}.`,
    ];
  }
  const larger = Math.abs(a) >= Math.abs(b) ? a : b;
  const maxAbs = Math.max(Math.abs(a), Math.abs(b));
  const minAbs = Math.min(Math.abs(a), Math.abs(b));
  return [
    `The signs differ. Subtract the smaller absolute value from the larger: ${maxAbs} − ${minAbs} = ${Math.abs(sum)}.`,
    `Keep the sign of the number with the larger absolute value (${signedText(larger)}): the result is ${signedText(sum)}.`,
  ];
}

const integerAddSubtract: TemplateBuilder = (rng, format) => {
  let a = rng.int(-9, 9);
  let b = rng.int(-9, 9);
  while (a === 0) a = rng.int(-9, 9);
  while (b === 0) b = rng.int(-9, 9);
  if (a > 0 && b > 0) b = -b;
  const isSubtract = rng.chance(0.5);
  const answer = isSubtract ? a - b : a + b;
  const second = b < 0 ? `(${signedText(b)})` : signedText(b);
  const prompt = isSubtract
    ? `What is ${signedText(a)} − ${second}?`
    : `What is ${signedText(a)} + ${second}?`;
  const explanation = isSubtract
    ? `Subtracting ${signedText(b)} is the same as adding ${signedText(-b)}. ${signedAddExplanation(a, -b, answer)}`
    : signedAddExplanation(a, b, answer);
  const steps = isSubtract
    ? [
        `Subtracting ${signedText(b)} is the same as adding its opposite, ${signedText(-b)}.`,
        ...signedAddSteps(a, -b, answer),
      ]
    : signedAddSteps(a, b, answer);
  return numberQuestion(rng, format, {
    prompt,
    answer,
    explanation,
    steps,
    allowNegative: true,
    distractors: [a + b, a - b, -a + b, -answer, answer + 1, answer - 1, Math.abs(a) + Math.abs(b), Math.abs(a) - Math.abs(b)],
  });
};

const integerMultiplyDivide: TemplateBuilder = (rng, format) => {
  if (rng.chance(0.45)) {
    let quotient = rng.int(-9, 9);
    let divisor = rng.int(-9, 9);
    while (quotient === 0) quotient = rng.int(-9, 9);
    while (divisor === 0) divisor = rng.int(-9, 9);
    if (quotient > 0 && divisor > 0) divisor = -divisor;
    const dividend = quotient * divisor;
    const sign = dividend * divisor < 0 ? "negative" : "positive";
    return numberQuestion(rng, format, {
      prompt: `What is ${signedText(dividend)} ÷ ${signedText(divisor)}?`,
      answer: quotient,
      explanation: `Different signs give a negative quotient; the same signs give a positive one. Here the signs are ${sign === "negative" ? "different" : "the same"}, so ${signedText(dividend)} ÷ ${signedText(divisor)} = ${signedText(quotient)}.`,
      steps: [
        `Divide the absolute values: ${Math.abs(dividend)} ÷ ${Math.abs(divisor)} = ${Math.abs(quotient)}.`,
        `Different signs give a negative answer; the same signs give a positive one. The signs here are ${sign === "negative" ? "different" : "the same"}.`,
        `So ${signedText(dividend)} ÷ ${signedText(divisor)} = ${signedText(quotient)}.`,
      ],
      allowNegative: true,
      distractors: [-quotient, Math.abs(quotient), quotient + 1, quotient - 1, Math.abs(dividend), quotient + 2],
    });
  }
  let a = rng.int(-9, 9);
  let b = rng.int(-9, 9);
  while (a === 0) a = rng.int(-9, 9);
  while (b === 0) b = rng.int(-9, 9);
  if (a > 0 && b > 0) b = -b;
  const answer = a * b;
  return numberQuestion(rng, format, {
    prompt: `What is ${signedText(a)} × ${signedText(b)}?`,
    answer,
    explanation: `Different signs give a negative product; the same signs give a positive one. ${signedText(a)} × ${signedText(b)} = ${signedText(answer)}.`,
    steps: [
      `Multiply the absolute values: ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(answer)}.`,
      `The factors have ${answer < 0 ? "different signs, so the product is negative" : "the same sign, so the product is positive"}.`,
      `So ${signedText(a)} × ${signedText(b)} = ${signedText(answer)}.`,
    ],
    allowNegative: true,
    distractors: [-answer, Math.abs(answer), answer + 1, answer - 1, answer + a, answer - b],
  });
};

const absoluteValue: TemplateBuilder = (rng, format) => {
  let n = rng.int(-12, 12);
  while (n === 0) n = rng.int(-12, 12);
  const answer = Math.abs(n);
  const base = {
    prompt: `What is |${signedText(n)}|?`,
    answer,
    explanation: `Absolute value is the distance from zero on the number line, so it is never negative: |${signedText(n)}| = ${answer}.`,
    steps: [
      "Absolute value is the distance from 0 on the number line, so the answer is never negative.",
      n < 0
        ? `Drop the negative sign: ${signedText(n)} is ${answer} units from 0.`
        : `${n} is already positive, so its distance from 0 is ${answer}.`,
      `So |${signedText(n)}| = ${answer}.`,
    ],
    distractors: [n, -answer, answer + 1, answer - 1, 0, -n + (n > 0 ? 1 : 0)],
  };
  // The answer itself is never negative, so typed input keeps the numeric keypad.
  return format === "choice"
    ? numberQuestion(rng, "choice", { ...base, allowNegative: true })
    : numberQuestion(rng, "input", base);
};

const compareIntegers: TemplateBuilder = (rng) => {
  const a = rng.int(-12, 12);
  let b = rng.int(-12, 12);
  if (rng.chance(0.85)) {
    while (a === b) b = rng.int(-12, 12);
  } else {
    b = a;
  }
  const op = a < b ? "<" : a > b ? ">" : "=";
  return {
    prompt: `Which symbol makes this true? ${signedText(a)} ? ${signedText(b)}`,
    format: "choice",
    answerKind: "choice",
    answer: op,
    options: rng.shuffle(["<", ">", "="]),
    explanation:
      op === "="
        ? "Both numbers are the same integer, so they are equal: =."
        : `On a number line, ${signedText(a)} is to the ${op === "<" ? "left" : "right"} of ${signedText(b)}, so ${signedText(a)} ${op} ${signedText(b)}.`,
    steps:
      op === "="
        ? [
            "Both numbers are the same point on the number line.",
            `So ${signedText(a)} = ${signedText(b)}.`,
          ]
        : [
            "Picture a number line: numbers increase from left to right.",
            `${signedText(a)} sits to the ${op === "<" ? "left" : "right"} of ${signedText(b)}.`,
            `So ${signedText(a)} ${op} ${signedText(b)}.`,
          ],
  };
};

const evaluatePower: TemplateBuilder = (rng, format) => {
  if (rng.chance(0.2)) {
    const base = rng.int(3, 9);
    return numberQuestion(rng, format, {
      prompt: `What is ${base}⁰?`,
      answer: 1,
      explanation: `Any nonzero number raised to the power 0 equals 1: ${base}⁰ = 1.`,
      steps: [
        "Any nonzero number raised to the power 0 equals 1 — it is not 0.",
        `So ${base}⁰ = 1.`,
      ],
      distractors: [0, base, base - 1, 2, base * base],
    });
  }
  const base = rng.int(2, 6);
  const exponent = rng.int(2, 4);
  const answer = base ** exponent;
  const repeated = Array.from({ length: exponent }, () => String(base)).join(" × ");
  return numberQuestion(rng, format, {
    prompt: `What is ${base}${superscript(exponent)}?`,
    answer,
    explanation: `${base}${superscript(exponent)} means ${base} multiplied by itself ${exponent} times: ${repeated} = ${answer}.`,
    steps: [
      `The exponent ${exponent} tells you how many copies of the base ${base} to multiply.`,
      `Write it out: ${repeated}.`,
      `Multiply: ${repeated} = ${answer}.`,
    ],
    distractors: [base * exponent, base ** (exponent - 1), answer + base, answer - 1, base + exponent, answer + 1],
  });
};

const negativeExponent: TemplateBuilder = (rng, format) => {
  const base = rng.int(2, 5);
  const exponent = rng.int(1, 3);
  const denominator = base ** exponent;
  return fractionQuestion(rng, format, {
    prompt: `What is ${base}⁻${superscript(exponent)}?`,
    answer: { n: 1, d: denominator },
    explanation: `A negative exponent means take the reciprocal: ${base}⁻${superscript(exponent)} = 1/${base}${superscript(exponent)} = 1/${denominator}.`,
    steps: [
      `A negative exponent means take the reciprocal: ${base}⁻${superscript(exponent)} = 1/${base}${superscript(exponent)}.`,
      `Compute the positive power: ${base}${superscript(exponent)} = ${denominator}.`,
      `So ${base}⁻${superscript(exponent)} = 1/${denominator}.`,
    ],
    distractors: [
      { n: denominator, d: 1 },
      { n: 1, d: base * exponent },
      { n: 1, d: denominator + 1 },
      { n: 1, d: Math.max(1, base ** (exponent - 1)) },
      { n: base, d: denominator },
      { n: 1, d: denominator * 2 },
    ],
  });
};

const squareRootEvaluate: TemplateBuilder = (rng, format) => {
  const k = rng.int(2, 12);
  return numberQuestion(rng, format, {
    prompt: `What is √${k * k}?`,
    answer: k,
    explanation: `√${k * k} asks: what positive number squared gives ${k * k}? Since ${k} × ${k} = ${k * k}, √${k * k} = ${k}.`,
    steps: [
      `√${k * k} asks: which positive number times itself gives ${k * k}?`,
      `Test ${k}: ${k} × ${k} = ${k * k}.`,
      `So √${k * k} = ${k}.`,
    ],
    distractors: [k * k, k + 1, k - 1, 2 * k, Math.round((k * k) / 2), k + 2],
  });
};

const cubeRootEvaluate: TemplateBuilder = (rng, format) => {
  const k = rng.int(2, 5);
  return numberQuestion(rng, format, {
    prompt: `What is ∛${k ** 3}?`,
    answer: k,
    explanation: `${k} × ${k} × ${k} = ${k ** 3}, so ∛${k ** 3} = ${k}.`,
    steps: [
      `∛${k ** 3} asks: which number multiplied by itself three times gives ${k ** 3}?`,
      `Test ${k}: ${k} × ${k} × ${k} = ${k ** 3}.`,
      `So ∛${k ** 3} = ${k}.`,
    ],
    distractors: [k * k, 3 * k, k + 1, k - 1, k ** 3, k + 2],
  });
};

const powerProduct: TemplateBuilder = (rng, format) => {
  const base = rng.int(2, 5);
  const e1 = rng.int(2, 3);
  const e2 = rng.int(2, 3);
  const answer = base ** (e1 + e2);
  return numberQuestion(rng, format, {
    prompt: `What is ${base}${superscript(e1)} × ${base}${superscript(e2)}?`,
    answer,
    explanation: `Keep the base and add the exponents: ${base}${superscript(e1)} × ${base}${superscript(e2)} = ${base}${superscript(e1 + e2)} = ${answer}.`,
    steps: [
      `The bases match (${base}), so keep the base and add the exponents: ${e1} + ${e2} = ${e1 + e2}.`,
      `The expression simplifies to ${base}${superscript(e1 + e2)}.`,
      `Multiply it out: ${base}${superscript(e1 + e2)} = ${answer}.`,
    ],
    distractors: [base ** (e1 * e2), base ** (e1 + e2 + 1), base ** e1 + base ** e2, answer - base, answer + base, base ** (e1 + e2 - 1)],
  });
};

const evaluateExpression: TemplateBuilder = (rng, format) => {
  const a = rng.int(2, 6);
  const x = rng.int(2, 7);
  let b = rng.int(-9, 9);
  while (b === 0) b = rng.int(-9, 9);
  const answer = a * x + b;
  const sign = b >= 0 ? "+" : "−";
  return numberQuestion(rng, format, {
    prompt: `Evaluate ${a}x ${sign} ${Math.abs(b)} when x = ${x}.`,
    answer,
    explanation: `Substitute x = ${x}: ${a}(${x}) ${sign} ${Math.abs(b)} = ${a * x} ${sign} ${Math.abs(b)} = ${signedText(answer)}.`,
    steps: [
      `Substitute x = ${x} into the expression: ${a}(${x}) ${sign} ${Math.abs(b)}.`,
      `Multiply first: ${a} × ${x} = ${a * x}.`,
      `Now ${b >= 0 ? "add" : "subtract"} ${Math.abs(b)}: ${a * x} ${sign} ${Math.abs(b)} = ${signedText(answer)}.`,
    ],
    allowNegative: true,
    distractors: [a + x + b, a * x - b, answer + 1, answer - 1, a * (x + b), answer + a],
  });
};

const combineLikeTerms: TemplateBuilder = (rng) => {
  const a = rng.int(2, 8);
  const b = rng.int(2, 8);
  const c = rng.int(1, 9);
  const answer = `${a + b}x + ${c}`;
  return {
    prompt: `Simplify: ${a}x + ${c} + ${b}x.`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        `${a + b}x`,
        `${a * b}x + ${c}`,
        `${a + b + 1}x + ${c}`,
        `${a + b}x + ${c + a}`,
        `${a + b + c}x`,
        `${a}x + ${b + c}`,
      ],
      rng,
    ),
    explanation: `Only like terms can be combined: ${a}x + ${b}x = ${a + b}x. The constant ${c} stays as it is, so the simplified expression is ${answer}.`,
    steps: [
      `Like terms have the same variable: ${a}x and ${b}x are like terms. The constant ${c} has no x, so it stays separate.`,
      `Add the coefficients of the x-terms: ${a} + ${b} = ${a + b}, giving ${a + b}x.`,
      `Keep the constant: the simplified expression is ${answer}.`,
    ],
  };
};

const distributeExpression: TemplateBuilder = (rng) => {
  const a = rng.int(2, 7);
  const b = rng.int(2, 9);
  const answer = `${a}x + ${a * b}`;
  return {
    prompt: `Expand: ${a}(x + ${b}).`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        `${a}x + ${b}`,
        `${a * b}x + ${a * b}`,
        `${a}x + ${a + b}`,
        `${a + b}x + ${a * b}`,
        `${a}x + ${a * b}x`,
        `${a * b}x + ${a}`,
      ],
      rng,
    ),
    explanation: `Multiply both terms inside the brackets by ${a}: ${a} · x = ${a}x and ${a} · ${b} = ${a * b}. So ${a}(x + ${b}) = ${answer}.`,
    steps: [
      `Multiply the outside factor ${a} by each term inside the brackets.`,
      `${a} · x = ${a}x and ${a} · ${b} = ${a * b}.`,
      `So ${a}(x + ${b}) = ${answer}.`,
    ],
  };
};

const solveOneStepEquation: TemplateBuilder = (rng, format) => {
  const variant = rng.int(0, 3);
  const a = rng.int(2, 9);
  let x = rng.int(-9, 9);
  while (x === 0) x = rng.int(-9, 9);
  let prompt: string;
  let explanation: string;
  let steps: string[];

  if (variant === 0) {
    prompt = `Solve for x: x + ${a} = ${signedText(x + a)}.`;
    explanation = `Subtract ${a} from both sides: x = ${signedText(x + a)} − ${a} = ${signedText(x)}.`;
    steps = [
      `x has ${a} added to it. Undo that by subtracting ${a} from both sides.`,
      `x = ${signedText(x + a)} − ${a} = ${signedText(x)}.`,
      `Check: ${signedText(x)} + ${a} = ${signedText(x + a)}.`,
    ];
  } else if (variant === 1) {
    prompt = `Solve for x: x − ${a} = ${signedText(x - a)}.`;
    explanation = `Add ${a} to both sides: x = ${signedText(x - a)} + ${a} = ${signedText(x)}.`;
    steps = [
      `x has ${a} subtracted from it. Undo that by adding ${a} to both sides.`,
      `x = ${signedText(x - a)} + ${a} = ${signedText(x)}.`,
      `Check: ${signedText(x)} − ${a} = ${signedText(x - a)}.`,
    ];
  } else if (variant === 2) {
    prompt = `Solve for x: ${a}x = ${signedText(a * x)}.`;
    explanation = `Divide both sides by ${a}: x = ${signedText(a * x)} ÷ ${a} = ${signedText(x)}.`;
    steps = [
      `x is multiplied by ${a}. Undo that by dividing both sides by ${a}.`,
      `x = ${signedText(a * x)} ÷ ${a} = ${signedText(x)}.`,
      `Check: ${a} × (${signedText(x)}) = ${signedText(a * x)}.`,
    ];
  } else {
    let quotient = rng.int(-6, 6);
    while (quotient === 0) quotient = rng.int(-6, 6);
    x = a * quotient;
    prompt = `Solve for x: x/${a} = ${signedText(quotient)}.`;
    explanation = `Multiply both sides by ${a}: x = ${signedText(quotient)} × ${a} = ${signedText(x)}.`;
    steps = [
      `x is divided by ${a}. Undo that by multiplying both sides by ${a}.`,
      `x = ${signedText(quotient)} × ${a} = ${signedText(x)}.`,
      `Check: ${signedText(x)} ÷ ${a} = ${signedText(quotient)}.`,
    ];
  }

  return numberQuestion(rng, format, {
    prompt,
    answer: x,
    explanation,
    steps,
    allowNegative: true,
    distractors: [x + 1, x - 1, -x, x + a, x - a, Math.abs(x), x + 2],
  });
};

const solveTwoStepEquation: TemplateBuilder = (rng, format) => {
  const a = rng.int(2, 7);
  let x = rng.int(-8, 9);
  let b = rng.int(-9, 9);
  while (x === 0) x = rng.int(-8, 9);
  while (b === 0) b = rng.int(-9, 9);
  const c = a * x + b;
  return numberQuestion(rng, format, {
    prompt: `Solve for x: ${a}x ${b >= 0 ? "+" : "−"} ${Math.abs(b)} = ${signedText(c)}.`,
    answer: x,
    explanation: `Isolate the x-term: ${a}x = ${signedText(c)} ${b >= 0 ? "−" : "+"} ${Math.abs(b)} = ${signedText(a * x)}. Divide both sides by ${a}: x = ${signedText(x)}.`,
    steps: [
      `First undo ${b >= 0 ? "the addition" : "the subtraction"}: ${b >= 0 ? "subtract" : "add"} ${Math.abs(b)} ${b >= 0 ? "from" : "to"} both sides.`,
      `This isolates the x-term: ${a}x = ${signedText(c)} ${b >= 0 ? "−" : "+"} ${Math.abs(b)} = ${signedText(a * x)}.`,
      `Now undo the multiplication by ${a}: divide both sides by ${a}.`,
      `x = ${signedText(a * x)} ÷ ${a} = ${signedText(x)}.`,
    ],
    allowNegative: true,
    distractors: [x + 1, x - 1, -x, x + a, x - 2, c, Math.abs(x)],
  });
};

const solveBothSidesEquation: TemplateBuilder = (rng, format) => {
  const a = rng.int(3, 8);
  const c = rng.int(1, a - 1);
  let x = rng.int(-6, 8);
  let b = rng.int(-9, 9);
  while (x === 0) x = rng.int(-6, 8);
  while (b === 0) b = rng.int(-9, 9);
  const d = (a - c) * x + b;
  return numberQuestion(rng, format, {
    prompt: `Solve for x: ${a}x ${b >= 0 ? "+" : "−"} ${Math.abs(b)} = ${c}x ${d >= 0 ? "+" : "−"} ${Math.abs(d)}.`,
    answer: x,
    explanation: `Move the x-terms to one side and the constants to the other: ${a}x − ${c}x = ${signedText(d)} − ${signedText(b)}, so ${a - c}x = ${signedText((a - c) * x)}. Divide both sides by ${a - c}: x = ${signedText(x)}.`,
    steps: (() => {
      const coefficient = a - c;
      const xTerm = coefficient === 1 ? "x" : `${coefficient}x`;
      const moved = `${signedText(d)} − ${paren(b)}`;
      const left = `${xTerm} ${b >= 0 ? "+" : "−"} ${Math.abs(b)} = ${signedText(d)}`;
      const isolate = `${xTerm} = ${moved} = ${signedText(coefficient * x)}`;
      const solve =
        coefficient === 1
          ? `The coefficient of x is already 1, so x = ${signedText(x)}.`
          : `Divide both sides by ${coefficient}: x = ${signedText(coefficient * x)} ÷ ${coefficient} = ${signedText(x)}.`;
      return [
        `Subtract ${c}x from both sides to gather the x-terms on the left: ${left}.`,
        `Move the constant ${signedText(b)} to the right: ${isolate}.`,
        solve,
        `Check: substitute x = ${signedText(x)} into both sides of the original equation.`,
      ];
    })(),
    allowNegative: true,
    distractors: [x + 1, x - 1, -x, x + a, x - c, d - b, Math.abs(x)],
  });
};

const linearEquationWordProblem: TemplateBuilder = (rng, format) => {
  const rate = rng.int(2, 7);
  const start = rng.int(3, 12);
  const count = rng.int(2, 9);
  const total = start + rate * count;
  const savings = rng.chance(0.5);
  const prompt = savings
    ? `Mia starts with $${start} and saves $${rate} each week. After how many weeks will she have $${total}?`
    : `A taxi charges $${start} plus $${rate} per mile. A ride costs $${total}. How many miles was the ride?`;
  const variable = savings ? "w" : "m";
  return numberQuestion(rng, format, {
    prompt,
    answer: count,
    explanation: `Let ${variable} be the number of ${savings ? "weeks" : "miles"}. ${rate}${variable} + ${start} = ${total}. Subtract ${start}: ${rate}${variable} = ${rate * count}. Divide by ${rate}: ${variable} = ${count}.`,
    steps: [
      `Let ${variable} be the number of ${savings ? "weeks" : "miles"}.`,
      `Translate the story into an equation: ${rate}${variable} + ${start} = ${total}.`,
      `Subtract ${start} from both sides: ${rate}${variable} = ${rate * count}.`,
      `Divide both sides by ${rate}: ${variable} = ${count}.`,
      `So the answer is ${count} ${savings ? "weeks" : "miles"}.`,
    ],
    distractors: [count + 1, count - 1, total - start, rate, start, total, count + rate],
  });
};

const slopeFromPoints: TemplateBuilder = (rng) => {
  const x1 = rng.int(0, 5);
  const run = rng.int(1, 4);
  const x2 = x1 + run;
  const y1 = rng.int(-6, 6);
  let rise = rng.int(-6, 6);
  while (y1 === 0 && rise === 0) rise = rng.int(-6, 6);
  const y2 = y1 + rise;
  const answer = formatSlope(rise, run);
  const distractors = [
    formatSlope(-rise, run),
    rise !== 0 ? formatSlope(run, rise) : "undefined",
    formatSlope(rise + 1, run),
    formatSlope(rise, run + 1),
    formatSlope(rise, -run) === answer ? "1" : formatSlope(rise, -run),
    x2 + x1 !== 0 ? formatSlope(y2 + y1, x2 + x1) : "undefined",
    "0",
  ];
  return {
    prompt: `What is the slope of the line through (${x1}, ${signedText(y1)}) and (${x2}, ${signedText(y2)})?`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(answer, distractors, rng),
    explanation: `Slope = (y₂ − y₁)/(x₂ − x₁) = (${signedText(y2)} − (${signedText(y1)}))/(${x2} − ${x1}) = ${signedText(rise)}/${run} = ${answer}.`,
    steps: [
      `Label the points: (x₁, y₁) = (${x1}, ${signedText(y1)}) and (x₂, y₂) = (${x2}, ${signedText(y2)}).`,
      `Rise: y₂ − y₁ = ${signedText(y2)} − ${paren(y1)} = ${signedText(rise)}.`,
      `Run: x₂ − x₁ = ${x2} − ${x1} = ${run}.`,
      `Slope = rise ÷ run = ${paren(rise)} ÷ ${run} = ${answer}.`,
    ],
  };
};

const slopeInterceptParts: TemplateBuilder = (rng, format) => {
  const slope = rng.int(2, 6) * rng.pick([-1, 1]);
  let intercept = rng.int(-9, 9);
  while (intercept === 0) intercept = rng.int(-9, 9);
  const askSlope = rng.chance(0.5);
  const answer = askSlope ? slope : intercept;
  const label = askSlope ? "slope" : "y-intercept";
  return numberQuestion(rng, format, {
    prompt: `For the line y = ${signedText(slope)}x ${intercept >= 0 ? "+" : "−"} ${Math.abs(intercept)}, what is the ${label}?`,
    answer,
    explanation: `In slope-intercept form y = mx + b, m is the slope and b is the y-intercept. Here m = ${signedText(slope)} and b = ${signedText(intercept)}, so the ${label} is ${signedText(answer)}.`,
    steps: [
      "Slope-intercept form is y = mx + b: m is the number multiplying x and b is the constant added at the end.",
      `Compare with the given line: m = ${signedText(slope)} and b = ${signedText(intercept)}.`,
      `The question asks for the ${label}, so the answer is ${signedText(answer)}.`,
    ],
    allowNegative: true,
    distractors: [slope, intercept, -answer, answer + 1, answer - 1, answer + 2],
  });
};

const parallelPerpendicularSlope: TemplateBuilder = (rng) => {
  let p = rng.int(1, 5);
  let q = rng.int(2, 6);
  let guard = 0;
  while (gcd(p, q) !== 1 && guard < 30) {
    p = rng.int(1, 5);
    q = rng.int(2, 6);
    guard++;
  }
  if (gcd(p, q) !== 1) q = p + 1;
  const sign = rng.pick([-1, 1]);
  const given = formatSlope(sign * p, q);
  const perpendicular = formatSlope(-sign * q, p);
  const askPerpendicular = rng.chance(0.55);
  const answer = askPerpendicular ? perpendicular : given;
  return {
    prompt: `A line has slope ${given}. What is the slope of a line ${askPerpendicular ? "perpendicular" : "parallel"} to it?`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        given,
        perpendicular,
        formatSlope(-sign * p, q),
        formatSlope(sign * q, p),
        formatSlope(sign * p, q + 1),
        "0",
        "1",
      ],
      rng,
    ),
    explanation: askPerpendicular
      ? `Perpendicular slopes are negative reciprocals. Flip ${given} to ${formatSlope(sign * q, p)} and change the sign: the perpendicular slope is ${perpendicular}.`
      : `Parallel lines have the same slope, so a parallel line also has slope ${given}.`,
    steps: askPerpendicular
      ? [
          "Perpendicular slopes are negative reciprocals: their product is −1.",
          `Flip ${given} to get ${formatSlope(sign * q, p)}, then change its sign.`,
          `The perpendicular slope is ${perpendicular}.`,
        ]
      : [
          "Parallel lines never meet, so they rise at the same rate.",
          "Parallel lines have equal slopes: take the given slope as it is.",
          `The slope is ${given}.`,
        ],
  };
};

/* ------------------------------------------------------------------ */
/* Quadratics templates                                                */
/* ------------------------------------------------------------------ */

function distinctNonzeroRoots(rng: Rng, max = 6): [number, number] {
  let first = rng.int(-max, max);
  let second = rng.int(-max, max);
  let guard = 0;
  while ((first === 0 || second === 0 || first === second) && guard < 80) {
    first = rng.int(-max, max);
    second = rng.int(-max, max);
    guard++;
  }
  while (first === 0) first = -1;
  while (second === 0 || second === first) second = second === 1 ? 2 : 1;
  return [Math.min(first, second), Math.max(first, second)];
}

const solveFactoredEquation: TemplateBuilder = (rng) => {
  const [low, high] = distinctNonzeroRoots(rng, 6);
  const first = formatLinearFactor(1, -low);
  const second = formatLinearFactor(1, -high);
  const factors = rng.shuffle([first, second]);
  const answer = formatRoots(low, high);
  return {
    prompt: `Solve: ${factors[0]}${factors[1]} = 0.`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        formatRoots(-low, -high),
        formatRoots(low, -high),
        formatRoots(-low, high),
        formatRoots(low + 1, high),
        formatRoots(low, high + 1),
        formatRoots(low, high - 1),
      ],
      rng,
    ),
    explanation: `Use the zero product property: if a product equals 0, one factor must be 0. ${first} = 0 gives x = ${signedText(low)}, and ${second} = 0 gives x = ${signedText(high)}. The solutions are ${answer}.`,
    steps: [
      `Zero product property: a product equals 0 only when at least one factor is 0. So ${first} = 0 or ${second} = 0.`,
      `Solve each little equation: ${first} = 0 gives x = ${signedText(low)}, and ${second} = 0 gives x = ${signedText(high)}.`,
      `Both values make the original equation true, so the solutions are ${answer}.`,
    ],
  };
};

const solveSquareRootEquation: TemplateBuilder = (rng, format) => {
  const k = rng.int(2, 12);
  if (format === "input") {
    return numberQuestion(rng, format, {
      prompt: `If x² = ${k * k} and x > 0, what is x?`,
      answer: k,
      explanation: `Take the positive square root of both sides: x = √${k * k} = ${k}.`,
      steps: [
        `x² is already alone on the left: x² = ${k * k}.`,
        `Take the square root of both sides: x = ±√${k * k} = ±${k}.`,
        `The condition x > 0 keeps only the positive root, so x = ${k}.`,
      ],
      distractors: [k * k, k + 1, k - 1, 2 * k, k + 2],
    });
  }
  const answer = formatRoots(-k, k);
  return {
    prompt: `Solve: x² = ${k * k}.`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        `x = ${k}`,
        `x = ${signedText(-k)}`,
        formatRoots(-(k * k), k * k),
        `x = ${k * k}`,
        formatRoots(-(k - 1), k - 1),
        formatRoots(-(k + 1), k + 1),
      ],
      rng,
    ),
    explanation: `Take the square root of both sides. Every positive number has two square roots: x = ±√${k * k} = ±${k}, so ${answer}.`,
    steps: [
      `x² is already alone on the left: x² = ${k * k}.`,
      `Take the square root of both sides: x = ±√${k * k} = ±${k}.`,
      `Split the ± into two roots: x = ${signedText(-k)} or x = ${signedText(k)}.`,
      `Don't drop the negative root: both ${signedText(-k)} and ${signedText(k)} square to ${k * k}. The solutions are ${answer}.`,
    ],
  };
};

const solveMonicByFactoring: TemplateBuilder = (rng, format) => {
  const [low, high] = distinctNonzeroRoots(rng, 7);
  const b = -(low + high);
  const c = low * high;
  const expression = formatQuadratic(1, b, c);
  const factored = `${formatLinearFactor(1, -low)}${formatLinearFactor(1, -high)}`;
  const answerText = formatRoots(low, high);

  if (format === "input") {
    return numberQuestion(rng, format, {
      prompt: `The equation ${expression} = 0 has two solutions. What is the larger solution?`,
      answer: high,
      explanation: `Factor: ${expression} = ${factored}. By the zero product property, the solutions are ${answerText}. The larger solution is ${signedText(high)}.`,
      steps: [
        `The equation is already in standard form: ${expression} = 0.`,
        `Find two numbers that multiply to ${signedText(c)} and add to ${signedText(b)}: ${signedText(low)} and ${signedText(high)}.`,
        `Write the factored form: ${expression} = ${factored}.`,
        `Set each factor equal to 0: x = ${signedText(low)} or x = ${signedText(high)}.`,
        `The larger of the two solutions is ${signedText(high)}.`,
      ],
      allowNegative: true,
      distractors: [low, -low, -high, high + 1, high - 1, low + high],
    });
  }

  return {
    prompt: `Solve by factoring: ${expression} = 0.`,
    format: "choice",
    answerKind: "choice",
    answer: answerText,
    options: makeStringChoiceOptions(
      answerText,
      [
        formatRoots(-low, -high),
        formatRoots(low, -high),
        formatRoots(-low, high),
        formatRoots(low + 1, high),
        formatRoots(low, high + 1),
        formatRoots(low, high - 1),
      ],
      rng,
    ),
    explanation: `Look for two numbers that multiply to ${signedText(c)} and add to ${signedText(b)}: they are ${signedText(low)} and ${signedText(high)}. So ${expression} = ${factored}. By the zero product property, ${answerText}.`,
    steps: [
      `The equation is already in standard form: ${expression} = 0.`,
      `Find two numbers that multiply to ${signedText(c)} and add to ${signedText(b)}: ${signedText(low)} and ${signedText(high)}.`,
      `Write the factored form: ${expression} = ${factored}.`,
      `Zero product property: ${formatLinearFactor(1, -low)} = 0 gives x = ${signedText(low)}, and ${formatLinearFactor(1, -high)} = 0 gives x = ${signedText(high)}.`,
      `Check both values in the original equation: the solutions are ${answerText}.`,
    ],
  };
};

const findCompletingConstant: TemplateBuilder = (rng, format) => {
  const h = rng.int(1, 7);
  const b = 2 * h;
  const answer = h * h;
  return numberQuestion(rng, format, {
    prompt: `What number completes the square? x² + ${b}x + ?`,
    answer,
    explanation: `Take half of the x-coefficient (${b} ÷ 2 = ${h}) and square it: ${h}² = ${answer}. Then x² + ${b}x + ${answer} = ${formatLinearFactor(1, h)}².`,
    steps: [
      `Start with x² + ${b}x and look only at the x-coefficient: ${b}.`,
      `Halve it: ${b} ÷ 2 = ${h}.`,
      `Square the result: ${h}² = ${answer}.`,
      `Check: x² + ${b}x + ${answer} = ${formatLinearFactor(1, h)}².`,
    ],
    distractors: [b, h, 2 * h, h * h + 1, h * h - 1, b * b, b * 2],
  });
};

const rewriteCompletedSquare: TemplateBuilder = (rng) => {
  let h = rng.int(-7, 7);
  while (h === 0) h = rng.int(-7, 7);
  const expression = formatQuadratic(1, 2 * h, h * h);
  const answer = `${formatLinearFactor(1, h)}²`;
  return {
    prompt: `Write ${expression} in the form (x + h)². Which is correct?`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        `${formatLinearFactor(1, -h)}²`,
        `${formatLinearFactor(1, 2 * h)}²`,
        `${formatLinearFactor(1, h)}² + ${h * h}`,
        `${formatLinearFactor(1, h + 1)}²`,
        `${formatLinearFactor(1, h - 1)}²`,
        `${formatLinearFactor(1, 2 * h)}² + ${h * h}`,
      ],
      rng,
    ),
    explanation: `Half of the x-coefficient ${signedText(2 * h)} is ${signedText(h)}, and squaring it gives ${h * h}, which matches the constant. So ${expression} = ${answer}.`,
    steps: [
      `A perfect-square trinomial follows the pattern x² + 2hx + h² = (x + h)².`,
      `Compare the x-coefficient: 2h = ${signedText(2 * h)}, so h = ${signedText(h)}.`,
      `Check the constant: h² = (${signedText(h)})² = ${h * h}, which matches the last term.`,
      `Write the perfect square: ${expression} = ${answer}.`,
    ],
  };
};

const solveByCompletingSquare: TemplateBuilder = (rng) => {
  const h = rng.int(1, 5);
  let m = rng.int(1, 6);
  while (m === h) m = rng.int(1, 6);
  const c = h * h - m * m;
  const expression = formatQuadratic(1, 2 * h, c);
  const low = -h - m;
  const high = -h + m;
  const answer = formatRoots(low, high);
  return {
    prompt: `Solve by completing the square: ${expression} = 0.`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        formatRoots(h - m, h + m),
        formatRoots(low, -h + m + 2),
        formatRoots(low - 2, high),
        formatRoots(low + 1, high),
        formatRoots(low, high - 1),
        formatRoots(-h - m, -h - m + 1),
      ],
      rng,
    ),
    explanation: `Move the constant: x² + ${2 * h}x = ${signedText(-c)}. Half of ${2 * h} is ${h}, so add ${h * h} to both sides: ${formatLinearFactor(1, h)}² = ${m * m}. Take square roots: x + ${h} = ±${m}, so x = ${signedText(-h)} ± ${m}. That gives ${answer}.`,
    steps: [
      `Move the constant to the right side: x² + ${2 * h}x = ${signedText(-c)}.`,
      `Take half of the x-coefficient and square it: (${2 * h} ÷ 2)² = ${h}² = ${h * h}. Add ${h * h} to both sides.`,
      `Write the left side as a perfect square and simplify the right: ${formatLinearFactor(1, h)}² = ${m * m}.`,
      `Take the square root of both sides, keeping both signs: x + ${h} = ±${m}.`,
      `Solve for x: x = ${signedText(-h)} ± ${m}, which gives x = ${signedText(low)} or x = ${signedText(high)}.`,
    ],
  };
};

const discriminantValue: TemplateBuilder = (rng, format) => {
  const a = rng.int(1, 4);
  let b = rng.int(-7, 7);
  let c = rng.int(-6, 6);
  while (b === 0) b = rng.int(-7, 7);
  while (c === 0) c = rng.int(-6, 6);
  const answer = b * b - 4 * a * c;
  return numberQuestion(rng, format, {
    prompt: `What is the discriminant of ${formatQuadratic(a, b, c)}?`,
    answer,
    explanation: `For ${formatQuadratic(a, b, c)}, a = ${a}, b = ${signedText(b)}, and c = ${signedText(c)}. The discriminant is b² − 4ac = (${signedText(b)})² − 4(${a})(${signedText(c)}) = ${b * b} − ${4 * a * c} = ${signedText(answer)}.`,
    steps: [
      `Identify the coefficients in ${formatQuadratic(a, b, c)} = 0: a = ${a}, b = ${signedText(b)}, c = ${signedText(c)}.`,
      `Square b: b² = ${paren(b)}² = ${b * b}.`,
      `Compute 4ac: 4 · ${a} · ${paren(c)} = ${signedText(4 * a * c)}.`,
      `Subtract: b² − 4ac = ${b * b} − ${paren(4 * a * c)} = ${signedText(answer)}.`,
    ],
    allowNegative: true,
    distractors: [b * b + 4 * a * c, 4 * a * c - b * b, answer + 1, answer - 1, -answer, b * b],
  });
};

const discriminantNature: TemplateBuilder = (rng) => {
  const variant = rng.pick([0, 1, 2]);
  let a: number;
  let b: number;
  let c: number;

  if (variant === 0) {
    a = rng.int(1, 3);
    b = rng.int(1, 6);
    c = -rng.int(1, 6);
  } else if (variant === 1) {
    a = rng.int(1, 3);
    const k = rng.int(1, 4);
    b = 2 * a * k;
    c = a * k * k;
  } else {
    a = rng.int(1, 3);
    b = rng.int(1, 4);
    c = rng.int(2, 8);
    let guard = 0;
    while (b * b - 4 * a * c >= 0 && guard < 80) {
      c = rng.int(2, 8);
      guard++;
    }
    if (b * b - 4 * a * c >= 0) {
      a = 1;
      b = 1;
      c = 8;
    }
  }

  const D = b * b - 4 * a * c;
  const options = ["Two real solutions", "One real solution", "No real solutions"];
  const answer = D > 0 ? options[0] : D === 0 ? options[1] : options[2];
  return {
    prompt: `How many real solutions does ${formatQuadratic(a, b, c)} = 0 have?`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: rng.shuffle(options),
    explanation: `The discriminant is b² − 4ac = (${signedText(b)})² − 4(${a})(${signedText(c)}) = ${signedText(D)}. Since the discriminant is ${D > 0 ? "positive" : D === 0 ? "zero" : "negative"}, the equation has ${answer.toLowerCase()}.`,
    steps: [
      `Identify the coefficients in ${formatQuadratic(a, b, c)} = 0: a = ${a}, b = ${signedText(b)}, c = ${signedText(c)}.`,
      `Compute the discriminant: b² − 4ac = (${signedText(b)})² − 4 · ${a} · ${paren(c)} = ${b * b} − ${paren(4 * a * c)} = ${signedText(D)}.`,
      "Read the sign: D > 0 gives two real solutions, D = 0 gives one real solution, and D < 0 gives no real solutions.",
      `Here D = ${signedText(D)} is ${D > 0 ? "positive" : D === 0 ? "zero" : "negative"}, so the equation has ${answer.toLowerCase()}.`,
    ],
  };
};

const solveByQuadraticFormula: TemplateBuilder = (rng) => {
  const a = rng.int(1, 3);
  const [low, high] = distinctNonzeroRoots(rng, 6);
  const b = -a * (low + high);
  const c = a * low * high;
  const discriminant = b * b - 4 * a * c;
  const sqrtDiscriminant = a * (high - low);
  const expression = formatQuadratic(a, b, c);
  const answer = formatRoots(low, high);
  return {
    prompt: `Use the quadratic formula to solve ${expression} = 0.`,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(
      answer,
      [
        formatRoots(-low, -high),
        formatRoots(low, -high),
        formatRoots(-low, high),
        formatRoots(low + 1, high),
        formatRoots(low, high + 1),
        formatRoots(low, high - 1),
      ],
      rng,
    ),
    explanation: `Here a = ${a}, b = ${signedText(b)}, and c = ${signedText(c)}. The discriminant is b² − 4ac = ${discriminant}, and √${discriminant} = ${sqrtDiscriminant}. The quadratic formula gives x = (−b ± √D)/(2a) = (${signedText(-b)} ± ${sqrtDiscriminant})/${2 * a}, which simplifies to ${answer}.`,
    steps: [
      `The equation is already in standard form. Read the coefficients: a = ${a}, b = ${signedText(b)}, c = ${signedText(c)}.`,
      `Compute the discriminant: b² − 4ac = (${signedText(b)})² − 4 · ${a} · ${paren(c)} = ${discriminant}.`,
      `Substitute into the quadratic formula: x = (−b ± √D)/(2a) = (${signedText(-b)} ± √${discriminant})/${2 * a}.`,
      `Simplify the radical: √${discriminant} = ${sqrtDiscriminant}. Split the ± into two cases: x = (${signedText(-b)} + ${sqrtDiscriminant})/${2 * a} and x = (${signedText(-b)} − ${sqrtDiscriminant})/${2 * a}.`,
      `Simplify each case: the two solutions are x = ${signedText(low)} and x = ${signedText(high)}, so ${answer}.`,
    ],
  };
};

/* ------------------------------------------------------------------ */
/* Registry                                                            */
/* ------------------------------------------------------------------ */

interface TemplateEntry {
  skillId: string;
  formats: readonly QuestionFormat[];
  build: TemplateBuilder;
}

const builders: Record<string, TemplateEntry> = {
  // Arithmetic
  addTwoDigit: { skillId: "arith.add.two-digit", formats: ["choice", "input"], build: addTwoDigit },
  addTens: { skillId: "arith.add.two-digit", formats: ["choice", "input"], build: addTens },
  missingAddend: { skillId: "arith.add.two-digit", formats: ["choice", "input"], build: missingAddend },
  addThreeDigit: { skillId: "arith.add.three-digit", formats: ["choice", "input"], build: addThreeDigit },
  subTwoDigit: { skillId: "arith.sub.two-digit", formats: ["choice", "input"], build: subTwoDigit },
  subFromHundred: { skillId: "arith.sub.two-digit", formats: ["choice", "input"], build: subFromHundred },
  missingSubtrahend: { skillId: "arith.sub.two-digit", formats: ["choice", "input"], build: missingSubtrahend },
  subThreeDigit: { skillId: "arith.sub.three-digit", formats: ["choice", "input"], build: subThreeDigit },
  timesTable: { skillId: "arith.mul.facts", formats: ["choice", "input"], build: timesTable },
  missingFactor: { skillId: "arith.mul.facts", formats: ["choice", "input"], build: missingFactor },
  timesMultipleOfTen: { skillId: "arith.mul.tens", formats: ["choice", "input"], build: timesMultipleOfTen },
  divideExact: { skillId: "arith.divide.facts", formats: ["choice", "input"], build: divideExact },
  sharingStory: { skillId: "arith.divide.facts", formats: ["choice", "input"], build: sharingStory },
  missingDivisor: { skillId: "arith.divide.facts", formats: ["choice", "input"], build: missingDivisor },
  divideLarger: { skillId: "arith.divide.multi-digit", formats: ["choice", "input"], build: divideLarger },
  addThenMultiply: { skillId: "arith.order-of-operations", formats: ["choice", "input"], build: addThenMultiply },
  parenthesesFirst: { skillId: "arith.order-of-operations", formats: ["choice", "input"], build: parenthesesFirst },
  subtractThenMultiply: { skillId: "arith.order-of-operations", formats: ["choice", "input"], build: subtractThenMultiply },
  addThenDivide: { skillId: "arith.order-of-operations", formats: ["choice", "input"], build: addThenDivide },
  timesThenSubtract: { skillId: "arith.order-of-operations", formats: ["choice", "input"], build: timesThenSubtract },

  // Fractions
  nameNumerator: { skillId: "frac.identify", formats: ["choice"], build: nameNumerator },
  nameDenominator: { skillId: "frac.identify", formats: ["choice"], build: nameDenominator },
  fractionFromBar: { skillId: "frac.identify", formats: ["choice", "input"], build: fractionFromBar },
  shadedChoice: { skillId: "frac.identify", formats: ["choice"], build: shadedChoice },
  fractionFromStory: { skillId: "frac.identify", formats: ["choice", "input"], build: fractionFromStory },
  missingNumerator: { skillId: "frac.equivalent", formats: ["choice", "input"], build: missingNumerator },
  missingDenominator: { skillId: "frac.equivalent", formats: ["choice", "input"], build: missingDenominator },
  chooseEquivalent: { skillId: "frac.equivalent", formats: ["choice"], build: chooseEquivalent },
  equivalentOrNot: { skillId: "frac.equivalent", formats: ["choice"], build: equivalentOrNot },
  simplifyFraction: { skillId: "frac.simplify", formats: ["choice", "input"], build: simplifyFraction },
  compareSymbol: { skillId: "frac.compare", formats: ["choice"], build: compareSymbol },
  chooseLarger: { skillId: "frac.compare", formats: ["choice"], build: chooseLarger },
  chooseSmallest: { skillId: "frac.compare", formats: ["choice"], build: chooseSmallest },
  benchmarkHalf: { skillId: "frac.compare", formats: ["choice"], build: benchmarkHalf },
  addLike: { skillId: "frac.add-subtract", formats: ["choice", "input"], build: addLike },
  subtractLike: { skillId: "frac.add-subtract", formats: ["choice", "input"], build: subtractLike },
  missingNumeratorLike: { skillId: "frac.add-subtract", formats: ["choice", "input"], build: missingNumeratorLike },
  wordProblemAdd: { skillId: "frac.add-subtract", formats: ["choice", "input"], build: wordProblemAdd },
  wordProblemSub: { skillId: "frac.add-subtract", formats: ["choice", "input"], build: wordProblemSub },
  fractionOfAmount: { skillId: "frac.of-amount", formats: ["choice", "input"], build: fractionOfAmount },
  wordProblemFractionOf: { skillId: "frac.of-amount", formats: ["choice", "input"], build: wordProblemFractionOf },
  remainingFractionOfAmount: { skillId: "frac.of-amount", formats: ["choice", "input"], build: remainingFractionOfAmount },
  fractionOfAmountReverse: { skillId: "frac.of-amount", formats: ["choice", "input"], build: fractionOfAmountReverse },

  // Algebra bridge: polynomials & factoring
  polyMultiply: { skillId: "alg.polynomial.multiply", formats: ["choice"], build: polyMultiply },
  specialProductDiffSquares: { skillId: "alg.special-products", formats: ["choice"], build: specialProductDiffSquares },
  conjugateProduct: { skillId: "alg.special-products", formats: ["choice", "input"], build: conjugateProduct },
  factorGcf: { skillId: "alg.factor.gcf", formats: ["choice"], build: factorGcf },
  factorMonic: { skillId: "alg.factor.monic", formats: ["choice"], build: factorMonic },
  factorDiffSquares: { skillId: "alg.factor.diff-squares", formats: ["choice", "input"], build: factorDiffSquares },
  factorNonMonic: { skillId: "alg.factor.nonmonic", formats: ["choice"], build: factorNonMonic },
  factorByGrouping: { skillId: "alg.factor.grouping", formats: ["choice"], build: factorByGrouping },

  // Algebra bridge: rationals, radicals & limits
  rationalSimplifyDiffSquares: { skillId: "alg.rational.simplify", formats: ["choice"], build: rationalSimplifyDiffSquares },
  rationalSimplifyGcf: { skillId: "alg.rational.simplify", formats: ["choice"], build: rationalSimplifyGcf },
  squareRootSimplify: { skillId: "alg.radical.simplify", formats: ["choice"], build: squareRootSimplify },
  rationalizeDenominator: { skillId: "alg.radical.rationalize", formats: ["choice"], build: rationalizeDenominator },
  limitDirectSubstitution: { skillId: "calc.limit.direct", formats: ["choice", "input"], build: limitDirectSubstitution },
  limitExpandDifferenceQuotient: { skillId: "calc.limit.direct", formats: ["choice", "input"], build: limitExpandDifferenceQuotient },
  limitFactorDiffSquares: { skillId: "calc.limit.factor", formats: ["choice", "input"], build: limitFactorDiffSquares },
  limitFactorTrinomial: { skillId: "calc.limit.factor", formats: ["choice", "input"], build: limitFactorTrinomial },
  limitByRationalizing: { skillId: "calc.limit.rationalize", formats: ["choice", "input"], build: limitByRationalizing },

  // Decimals & percents
  decimalAdd: { skillId: "dec.operations.add-sub", formats: ["choice", "input"], build: decimalAdd },
  decimalSubtract: { skillId: "dec.operations.add-sub", formats: ["choice", "input"], build: decimalSubtract },
  decimalMultiply: { skillId: "dec.operations.multiply", formats: ["choice", "input"], build: decimalMultiply },
  compareDecimals: { skillId: "dec.compare", formats: ["choice"], build: compareDecimals },
  fractionToDecimal: { skillId: "pre.convert.forms", formats: ["choice", "input"], build: fractionToDecimal },
  decimalToPercent: { skillId: "pre.convert.forms", formats: ["choice"], build: decimalToPercent },
  percentToFraction: { skillId: "pre.convert.forms", formats: ["choice", "input"], build: percentToFraction },
  fractionToPercent: { skillId: "pre.convert.forms", formats: ["choice"], build: fractionToPercent },
  simplifyRatio: { skillId: "pre.ratios.simplify", formats: ["choice"], build: simplifyRatio },
  unitRate: { skillId: "pre.ratios.unit-rate", formats: ["choice", "input"], build: unitRate },
  solveProportion: { skillId: "pre.proportions.solve", formats: ["choice", "input"], build: solveProportion },
  percentOfNumber: { skillId: "pre.percents.of-amount", formats: ["choice", "input"], build: percentOfNumber },
  percentDiscount: { skillId: "pre.percents.change", formats: ["choice", "input"], build: percentDiscount },
  percentChange: { skillId: "pre.percents.change", formats: ["choice", "input"], build: percentChange },

  // Pre-Algebra
  integerAddSubtract: { skillId: "pre.integers.operations", formats: ["choice", "input"], build: integerAddSubtract },
  integerMultiplyDivide: { skillId: "pre.integers.operations", formats: ["choice", "input"], build: integerMultiplyDivide },
  absoluteValue: { skillId: "pre.integers.absolute-value", formats: ["choice", "input"], build: absoluteValue },
  compareIntegers: { skillId: "pre.integers.absolute-value", formats: ["choice"], build: compareIntegers },
  evaluatePower: { skillId: "pre.exponents.evaluate", formats: ["choice", "input"], build: evaluatePower },
  negativeExponent: { skillId: "pre.exponents.negative", formats: ["choice", "input"], build: negativeExponent },
  squareRootEvaluate: { skillId: "pre.exponents.evaluate", formats: ["choice", "input"], build: squareRootEvaluate },
  cubeRootEvaluate: { skillId: "pre.exponents.evaluate", formats: ["choice", "input"], build: cubeRootEvaluate },
  powerProduct: { skillId: "pre.exponents.evaluate", formats: ["choice", "input"], build: powerProduct },
  evaluateExpression: { skillId: "pre.expressions.evaluate", formats: ["choice", "input"], build: evaluateExpression },
  combineLikeTerms: { skillId: "pre.expressions.simplify", formats: ["choice"], build: combineLikeTerms },
  distributeExpression: { skillId: "pre.expressions.simplify", formats: ["choice"], build: distributeExpression },
  solveOneStepEquation: { skillId: "pre.equations.one-two-step", formats: ["choice", "input"], build: solveOneStepEquation },
  solveTwoStepEquation: { skillId: "pre.equations.one-two-step", formats: ["choice", "input"], build: solveTwoStepEquation },
  linearEquationWordProblem: { skillId: "pre.equations.one-two-step", formats: ["choice", "input"], build: linearEquationWordProblem },
  solveBothSidesEquation: { skillId: "pre.equations.both-sides", formats: ["choice", "input"], build: solveBothSidesEquation },
  slopeFromPoints: { skillId: "pre.lines.slope", formats: ["choice"], build: slopeFromPoints },
  slopeInterceptParts: { skillId: "pre.lines.slope-intercept", formats: ["choice", "input"], build: slopeInterceptParts },
  parallelPerpendicularSlope: { skillId: "pre.lines.slope-intercept", formats: ["choice"], build: parallelPerpendicularSlope },

  // Quadratics
  solveFactoredEquation: { skillId: "quad.zero-product", formats: ["choice"], build: solveFactoredEquation },
  solveSquareRootEquation: { skillId: "quad.square-roots", formats: ["choice", "input"], build: solveSquareRootEquation },
  solveMonicByFactoring: { skillId: "quad.solve-factoring", formats: ["choice", "input"], build: solveMonicByFactoring },
  findCompletingConstant: { skillId: "quad.complete-square", formats: ["choice", "input"], build: findCompletingConstant },
  rewriteCompletedSquare: { skillId: "quad.complete-square", formats: ["choice"], build: rewriteCompletedSquare },
  solveByCompletingSquare: { skillId: "quad.complete-square", formats: ["choice"], build: solveByCompletingSquare },
  discriminantValue: { skillId: "quad.discriminant", formats: ["choice", "input"], build: discriminantValue },
  discriminantNature: { skillId: "quad.discriminant", formats: ["choice"], build: discriminantNature },
  solveByQuadraticFormula: { skillId: "quad.formula", formats: ["choice"], build: solveByQuadraticFormula },
};

export const templates: Record<string, QuestionTemplate> = Object.fromEntries(
  Object.entries(builders).map(([id, template]) => [id, { id, ...template }]),
);

export type TemplateId = keyof typeof builders;
