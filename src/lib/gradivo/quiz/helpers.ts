import { formatFraction, parseFraction, simplify, type Fraction } from "@/lib/engine/fractions";
import type { Rng } from "@/lib/engine/rng";
import type { QuestionDraft, QuestionFormat, TemplateBuilder } from "@/lib/engine/types";
import type { GradivoPoolItem, GradivoQuizTemplate } from "./types";

/* ------------------------------------------------------------------ */
/* Formatting helpers (Serbian notation: − for minus, , for decimals)  */
/* ------------------------------------------------------------------ */

export function round2(value: number): number {
  const rounded = Math.round((value + (value >= 0 ? 1 : -1) * Number.EPSILON) * 100) / 100;
  return Object.is(rounded, -0) ? 0 : rounded;
}

/** Canonical decimal answer string, e.g. 31.40 → "31.4". */
export function decimalAnswer(value: number): string {
  return String(round2(value));
}

/** Display decimal with a Serbian comma and a proper minus sign. */
export function decimalText(value: number): string {
  return decimalAnswer(value).replace(".", ",").replace(/^-/, "−");
}

/** Display an integer or simple term with a proper minus sign. */
export function signedText(value: number | string): string {
  return String(value).replace(/^-/, "−");
}

/** Canonical reduced fraction string with an ASCII minus, for answers. */
export function fractionAnswer(n: number, d: number): string {
  return formatFraction(simplify(n, d));
}

/** Display reduced fraction with a proper minus sign. */
export function fractionText(n: number, d: number): string {
  return fractionAnswer(n, d).replace(/^-/, "−");
}

/** Write an improper fraction as a mixed number when possible ("2 1/4"). */
export function mixedText(n: number, d: number): string {
  const f = simplify(n, d);
  const sign = f.n < 0 ? "−" : "";
  const abs = Math.abs(f.n);
  const whole = Math.floor(abs / f.d);
  const rest = abs % f.d;
  if (rest === 0) return `${sign}${whole}`;
  if (whole === 0) return `${sign}${rest}/${f.d}`;
  return `${sign}${whole} ${rest}/${f.d}`;
}

/** Serbian plural: srPlural(2, "sedmica", "sedmice", "sedmica") → "sedmice". */
export function srPlural(n: number, one: string, few: string, many: string): string {
  const mod10 = Math.abs(n) % 10;
  const mod100 = Math.abs(n) % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export function capitalize(text: string): string {
  return text.length === 0 ? text : `${text[0].toUpperCase()}${text.slice(1)}`;
}

/** Serbian thousands grouping with dots: 45728 → "45.728". */
export function thousands(value: number): string {
  const sign = value < 0 ? "−" : "";
  const digits = String(Math.abs(Math.round(value)));
  return `${sign}${digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

/* ------------------------------------------------------------------ */
/* Numeric questions                                                   */
/* ------------------------------------------------------------------ */

export interface NumberQOptions {
  prompt: string;
  answer: number;
  explanation: string;
  steps: string[];
  /** Extra plausible wrong values for choice format. */
  distractors?: number[];
  allowNegative?: boolean;
  /** "decimal" switches to decimal answer checking + comma display. */
  kind?: "integer" | "decimal";
  placeholder?: string;
}

function numericKey(value: number, decimal: boolean): string {
  return decimal ? round2(value).toFixed(2) : String(value);
}

function makeNumericDistractors(
  answer: number,
  extra: number[],
  rng: Rng,
  allowNegative: boolean,
  decimal: boolean,
): number[] {
  const values: number[] = [answer];
  const seen = new Set<string>([numericKey(answer, decimal)]);

  const add = (raw: number) => {
    if (!Number.isFinite(raw)) return;
    let value = decimal ? round2(raw) : Math.round(raw);
    if (Object.is(value, -0)) value = 0;
    if (!allowNegative && value < 0) return;
    if (Math.abs(value) > 10_000_000) return;
    const key = numericKey(value, decimal);
    if (seen.has(key)) return;
    seen.add(key);
    values.push(value);
  };

  for (const value of rng.shuffle(extra)) {
    if (values.length >= 4) break;
    add(value);
  }

  const deltas = decimal
    ? [0.1, -0.1, 0.5, -0.5, 1, -1, 2, -2, 0.01, -0.01, 0.2, -0.2, 10, -10]
    : [1, -1, 2, -2, 10, -10, 3, -3, 20, -20, 5, -5, 100, -100];
  for (const delta of deltas) {
    if (values.length >= 4) break;
    add(answer + delta);
  }

  let extraStep = allowNegative ? -3 : 11;
  while (values.length < 3) {
    add(answer + extraStep);
    extraStep += allowNegative ? -2 : 7;
  }
  return values;
}

export function numberQ(rng: Rng, format: QuestionFormat, options: NumberQOptions): QuestionDraft {
  const decimal = options.kind === "decimal";
  if (format === "choice") {
    const display = decimal ? decimalText : (value: number) => signedText(value);
    const values = makeNumericDistractors(
      options.answer,
      options.distractors ?? [],
      rng,
      options.allowNegative ?? false,
      decimal,
    );
    return {
      prompt: options.prompt,
      format,
      answerKind: "choice",
      answer: display(options.answer),
      options: rng.shuffle(values.map(display)),
      explanation: options.explanation,
      steps: options.steps,
    };
  }
  return {
    prompt: options.prompt,
    format,
    answerKind: decimal ? "decimal" : "integer",
    answer: decimal ? decimalAnswer(options.answer) : String(options.answer),
    explanation: options.explanation,
    steps: options.steps,
    inputMode: decimal
      ? options.allowNegative
        ? "text"
        : "decimal"
      : options.allowNegative
        ? "text"
        : "numeric",
    placeholder:
      options.placeholder ?? (decimal ? "0,75" : options.allowNegative ? "−7" : "42"),
  };
}

/* ------------------------------------------------------------------ */
/* Choice questions                                                    */
/* ------------------------------------------------------------------ */

export interface ChoiceQOptions {
  prompt: string;
  answer: string;
  distractors: string[];
  explanation: string;
  steps: string[];
  /** Number of options including the answer. Defaults to 4. */
  count?: number;
}

export function choiceQ(rng: Rng, options: ChoiceQOptions): QuestionDraft {
  const count = options.count ?? 4;
  const unique: string[] = [];
  const seen = new Set([options.answer]);
  for (const raw of rng.shuffle(options.distractors)) {
    const text = raw.trim();
    if (!text || seen.has(text)) continue;
    seen.add(text);
    unique.push(text);
    if (unique.length >= count - 1) break;
  }
  if (unique.length < count - 1) {
    throw new Error(
      `Choice question "${options.prompt}" needs ${count - 1} distinct distractors, got ${unique.length}`,
    );
  }
  return {
    prompt: options.prompt,
    format: "choice",
    answerKind: "choice",
    answer: options.answer,
    options: rng.shuffle([options.answer, ...unique]),
    explanation: options.explanation,
    steps: options.steps,
  };
}

/** Choice with a fixed option order (e.g. "<", ">", "="). */
export function fixedChoiceQ(options: {
  prompt: string;
  answer: string;
  options: string[];
  explanation: string;
  steps: string[];
}): QuestionDraft {
  if (options.options.length < 2) throw new Error(`Fixed choice question needs options: ${options.prompt}`);
  if (!options.options.includes(options.answer)) {
    throw new Error(`Fixed choice answer is not among options: ${options.prompt}`);
  }
  if (new Set(options.options).size !== options.options.length) {
    throw new Error(`Fixed choice options are not unique: ${options.prompt}`);
  }
  return {
    prompt: options.prompt,
    format: "choice",
    answerKind: "choice",
    answer: options.answer,
    options: options.options,
    explanation: options.explanation,
    steps: options.steps,
  };
}

/* ------------------------------------------------------------------ */
/* Fraction questions                                                  */
/* ------------------------------------------------------------------ */

export interface FractionQOptions {
  prompt: string;
  answer: Fraction;
  explanation: string;
  steps: string[];
  distractors?: Array<Fraction | string>;
  requireSimplified?: boolean;
}

export function fractionQ(
  rng: Rng,
  format: QuestionFormat,
  options: FractionQOptions,
): QuestionDraft {
  const canonical = simplify(options.answer.n, options.answer.d);
  const ascii = canonical.n === 0 ? "0" : formatFraction(canonical);

  if (format === "choice") {
    const answerText = ascii.replace(/^-/, "−");
    const allowNegative = canonical.n < 0;
    const used = new Set([`${canonical.n}/${canonical.d}`]);
    const texts: string[] = [answerText];

    const add = (raw: Fraction | string) => {
      if (texts.length >= 4) return;
      const parsed = typeof raw === "string" ? parseFraction(raw) : simplify(raw.n, raw.d);
      if (!parsed || parsed.d <= 0 || parsed.n === 0) return;
      if (!allowNegative && parsed.n < 0) return;
      const key = `${parsed.n}/${parsed.d}`;
      if (used.has(key)) return;
      used.add(key);
      texts.push(formatFraction(parsed).replace(/^-/, "−"));
    };

    for (const distractor of rng.shuffle(options.distractors ?? [])) {
      add(distractor);
      if (texts.length >= 4) break;
    }
    if (texts.length < 4) {
      const fallback: Fraction[] = [];
      for (let d = 2; d <= 12; d++) {
        for (let n = -12; n <= 12; n++) {
          if (n !== 0) fallback.push({ n, d });
        }
      }
      for (const candidate of rng.shuffle(fallback)) {
        if (texts.length >= 4) break;
        add(candidate);
      }
    }
    return {
      prompt: options.prompt,
      format,
      answerKind: "choice",
      answer: answerText,
      options: rng.shuffle(texts),
      explanation: options.explanation,
      steps: options.steps,
    };
  }

  return {
    prompt: options.prompt,
    format,
    answerKind: "fraction",
    answer: ascii,
    explanation: options.explanation,
    steps: options.steps,
    inputMode: "text",
    placeholder: canonical.n < 0 ? "−3/4" : "3/4",
    requireSimplified: options.requireSimplified,
  };
}

/* ------------------------------------------------------------------ */
/* Template factories                                                  */
/* ------------------------------------------------------------------ */

export function quizTemplate(
  id: string,
  formats: readonly QuestionFormat[],
  build: TemplateBuilder,
): GradivoQuizTemplate {
  return { id, formats, build };
}

/** Numeric/symbolic template that supports both typed answers and choices. */
export function inputOrChoice(id: string, build: TemplateBuilder): GradivoQuizTemplate {
  return quizTemplate(id, ["input", "choice"], build);
}

/** Numeric/symbolic template that only makes sense as a typed answer. */
export function inputOnly(id: string, build: TemplateBuilder): GradivoQuizTemplate {
  return quizTemplate(id, ["input"], build);
}

/** Hand-written facts pool: each draw picks one fact and shuffles its options. */
export function poolTemplate(id: string, items: GradivoPoolItem[]): GradivoQuizTemplate {
  const prompts = new Set<string>();
  for (const item of items) {
    if (prompts.has(item.prompt)) {
      throw new Error(`Duplicate prompt in pool template ${id}: ${item.prompt}`);
    }
    prompts.add(item.prompt);
    const count = item.count ?? 4;
    const wrong = new Set(
      item.wrong.map((text) => text.trim()).filter((text) => text && text !== item.answer),
    );
    if (wrong.size < count - 1) {
      throw new Error(`Pool template ${id} item needs ${count - 1} distractors: ${item.prompt}`);
    }
    if (!item.explanation.trim() || item.steps.length < 2 || item.steps.some((step) => !step.trim())) {
      throw new Error(`Pool template ${id} item needs an explanation and at least two steps: ${item.prompt}`);
    }
  }
  return {
    id,
    formats: ["choice"],
    build: (rng) => {
      const item = rng.pick(items);
      return choiceQ(rng, {
        prompt: item.prompt,
        answer: item.answer,
        distractors: item.wrong,
        explanation: item.explanation,
        steps: item.steps,
        count: item.count ?? 4,
      });
    },
  };
}
