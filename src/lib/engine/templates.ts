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
/* Algebra bridge templates                                            */
/* ------------------------------------------------------------------ */

type LinearPair = [[number, number], [number, number]];

function signedText(value: number): string {
  return value < 0 ? `−${Math.abs(value)}` : String(value);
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
  };
};

const factorDiffSquares: TemplateBuilder = (rng, format) => {
  const a = rng.int(2, 12);
  if (format === "input") {
    return numberQuestion(rng, format, {
      prompt: `${formatQuadratic(1, 0, -(a * a))} = (x − ${a})(x + ?). What number goes in the box?`,
      answer: a,
      explanation: `A difference of squares factors as x² − a² = (x − a)(x + a). Since ${a}² = ${a * a}, the missing number is ${a}.`,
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
  };
};

const rationalizeDenominator: TemplateBuilder = (rng) => {
  const b = rng.pick([2, 3, 5, 7]);
  const variant = rng.int(0, 2);
  let prompt: string;
  let answer: string;
  let explanation: string;
  let distractors: string[];

  if (variant === 0) {
    prompt = `Rationalize the denominator: 1/√${b}.`;
    answer = `√${b}/${b}`;
    distractors = [`1/${b}`, `√${b}`, `${b}/√${b}`, `√${b}/${b + 1}`, `${b}/${b}`];
    explanation = `Multiply top and bottom by √${b}: (1 × √${b})/(√${b} × √${b}) = √${b}/${b}.`;
  } else if (variant === 1) {
    const k = rng.int(2, 4);
    const a = b * k;
    prompt = `Simplify by rationalizing the denominator: ${a}/√${b}.`;
    answer = `${k}√${b}`;
    distractors = [`√${a}`, `${k * b}`, `${k}√${b + 1}`, `${k * k}√${b}`, `${a}/${b}`];
    explanation = `Multiply top and bottom by √${b}: (${a} × √${b})/(√${b} × √${b}) = ${a}√${b}/${b}. Since ${a} ÷ ${b} = ${k}, this simplifies to ${answer}.`;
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
  }

  return {
    prompt,
    format: "choice",
    answerKind: "choice",
    answer,
    options: makeStringChoiceOptions(answer, distractors, rng),
    explanation,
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
    distractors: [A * x + B * x + C, A * x * x + B + C, (A * x + B) * x + C + 1, A * x * x + B * x, answer + x],
  });
};

const limitExpandDifferenceQuotient: TemplateBuilder = (rng, format) => {
  const x = rng.int(2, 9);
  return numberQuestion(rng, format, {
    prompt: `What is the limit as h → 0 of ((${x} + h)² − ${x * x})/h?`,
    answer: 2 * x,
    explanation: `Expand the numerator: (${x} + h)² − ${x * x} = ${x * x} + ${2 * x}h + h² − ${x * x} = ${2 * x}h + h². Divide by h (for h ≠ 0): ${2 * x} + h. As h → 0, the limit is ${2 * x}.`,
    distractors: [x, x * x, 2 * x + 1, 2 * x - 1, x + 1],
  });
};

const limitFactorDiffSquares: TemplateBuilder = (rng, format) => {
  const a = rng.int(2, 8);
  return numberQuestion(rng, format, {
    prompt: `What is the limit as x → ${a} of (${formatQuadratic(1, 0, -(a * a))})/(x − ${a})?`,
    answer: 2 * a,
    explanation: `Substituting x = ${a} gives 0/0, so factor first. ${formatQuadratic(1, 0, -(a * a))} = (x − ${a})(x + ${a}). Cancel (x − ${a}) for x ≠ ${a}: the expression becomes x + ${a}. Now substitute x = ${a}: ${a} + ${a} = ${2 * a}.`,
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
};

export const templates: Record<string, QuestionTemplate> = Object.fromEntries(
  Object.entries(builders).map(([id, template]) => [id, { id, ...template }]),
);

export type TemplateId = keyof typeof builders;
