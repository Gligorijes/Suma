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

function makeNumberChoiceOptions(answer: number, distractors: number[], rng: Rng): string[] {
  const values: number[] = [answer];
  const seen = new Set<number>([answer]);

  const add = (value: number) => {
    if (!Number.isFinite(value)) return;
    const rounded = Math.round(value);
    if (rounded < 0 || seen.has(rounded)) return;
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
  let extra = 11;
  while (values.length < 4) {
    add(answer + extra);
    extra += 7;
  }
  return rng.shuffle(values.slice(0, 4)).map(String);
}

interface NumberQuestionOptions {
  prompt: string;
  answer: number;
  explanation: string;
  distractors: number[];
  visual?: FractionVisual;
}

function numberQuestion(
  rng: Rng,
  format: QuestionFormat,
  options: NumberQuestionOptions,
): QuestionDraft {
  if (format === "choice") {
    return {
      prompt: options.prompt,
      format,
      answerKind: "choice",
      answer: String(options.answer),
      options: makeNumberChoiceOptions(options.answer, options.distractors, rng),
      explanation: options.explanation,
      visual: options.visual,
    };
  }
  return {
    prompt: options.prompt,
    format,
    answerKind: "integer",
    answer: String(options.answer),
    explanation: options.explanation,
    visual: options.visual,
    inputMode: "numeric",
    placeholder: "42",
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
      visual: options.visual,
    };
  }
  return {
    prompt: options.prompt,
    format,
    answerKind: "fraction",
    answer: answerText,
    explanation: options.explanation,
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
/* Registry                                                            */
/* ------------------------------------------------------------------ */

const builders: Record<string, { formats: readonly QuestionFormat[]; build: TemplateBuilder }> = {
  addTwoDigit: { formats: ["choice", "input"], build: addTwoDigit },
  addTens: { formats: ["choice", "input"], build: addTens },
  addThreeDigit: { formats: ["choice", "input"], build: addThreeDigit },
  missingAddend: { formats: ["choice", "input"], build: missingAddend },
  subTwoDigit: { formats: ["choice", "input"], build: subTwoDigit },
  subThreeDigit: { formats: ["choice", "input"], build: subThreeDigit },
  subFromHundred: { formats: ["choice", "input"], build: subFromHundred },
  missingSubtrahend: { formats: ["choice", "input"], build: missingSubtrahend },
  timesTable: { formats: ["choice", "input"], build: timesTable },
  missingFactor: { formats: ["choice", "input"], build: missingFactor },
  timesMultipleOfTen: { formats: ["choice", "input"], build: timesMultipleOfTen },
  divideExact: { formats: ["choice", "input"], build: divideExact },
  divideLarger: { formats: ["choice", "input"], build: divideLarger },
  sharingStory: { formats: ["choice", "input"], build: sharingStory },
  missingDivisor: { formats: ["choice", "input"], build: missingDivisor },
  addThenMultiply: { formats: ["choice", "input"], build: addThenMultiply },
  parenthesesFirst: { formats: ["choice", "input"], build: parenthesesFirst },
  subtractThenMultiply: { formats: ["choice", "input"], build: subtractThenMultiply },
  addThenDivide: { formats: ["choice", "input"], build: addThenDivide },
  timesThenSubtract: { formats: ["choice", "input"], build: timesThenSubtract },
  nameNumerator: { formats: ["choice"], build: nameNumerator },
  nameDenominator: { formats: ["choice"], build: nameDenominator },
  fractionFromBar: { formats: ["choice", "input"], build: fractionFromBar },
  shadedChoice: { formats: ["choice"], build: shadedChoice },
  fractionFromStory: { formats: ["choice", "input"], build: fractionFromStory },
  missingNumerator: { formats: ["choice", "input"], build: missingNumerator },
  missingDenominator: { formats: ["choice", "input"], build: missingDenominator },
  chooseEquivalent: { formats: ["choice"], build: chooseEquivalent },
  simplifyFraction: { formats: ["choice", "input"], build: simplifyFraction },
  equivalentOrNot: { formats: ["choice"], build: equivalentOrNot },
  compareSymbol: { formats: ["choice"], build: compareSymbol },
  chooseLarger: { formats: ["choice"], build: chooseLarger },
  chooseSmallest: { formats: ["choice"], build: chooseSmallest },
  benchmarkHalf: { formats: ["choice"], build: benchmarkHalf },
  addLike: { formats: ["choice", "input"], build: addLike },
  subtractLike: { formats: ["choice", "input"], build: subtractLike },
  missingNumeratorLike: { formats: ["choice", "input"], build: missingNumeratorLike },
  wordProblemAdd: { formats: ["choice", "input"], build: wordProblemAdd },
  wordProblemSub: { formats: ["choice", "input"], build: wordProblemSub },
  fractionOfAmount: { formats: ["choice", "input"], build: fractionOfAmount },
  wordProblemFractionOf: { formats: ["choice", "input"], build: wordProblemFractionOf },
  remainingFractionOfAmount: { formats: ["choice", "input"], build: remainingFractionOfAmount },
  fractionOfAmountReverse: { formats: ["choice", "input"], build: fractionOfAmountReverse },
};

export const templates: Record<string, QuestionTemplate> = Object.fromEntries(
  Object.entries(builders).map(([id, template]) => [id, { id, ...template }]),
);

export type TemplateId = keyof typeof builders;
