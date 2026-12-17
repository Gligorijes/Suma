import { gcd, parseFractionRaw, simplify } from "./fractions";
import type { Question } from "./types";

/** Check a submitted answer against a generated question. */
export function checkAnswer(question: Question, rawInput: string): boolean {
  const value = rawInput.trim();
  if (!value) return false;

  if (question.answerKind === "choice") {
    return value === question.answer;
  }

  if (question.answerKind === "integer") {
    const normalized = value.replace(/[,\s]/g, "").replace(/[−–]/g, "-");
    if (!/^[+-]?\d+$/.test(normalized)) return false;
    return Number(normalized) === Number(question.answer);
  }

  if (question.answerKind === "decimal") {
    const normalized = value.replace(/[,\s]/g, "").replace(/[−–]/g, "-");
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized)) return false;
    const submitted = Number(normalized);
    const expected = Number(question.answer);
    return Number.isFinite(submitted) && Number.isFinite(expected) && Math.abs(submitted - expected) < 1e-9;
  }

  // Fraction answers accept any equivalent fraction unless simplest form is required.
  const submitted = parseFractionRaw(value);
  const expected = parseFractionRaw(question.answer);
  if (!submitted || !expected) return false;

  const a = simplify(submitted.n, submitted.d);
  const b = simplify(expected.n, expected.d);
  if (a.n !== b.n || a.d !== b.d) return false;

  if (question.requireSimplified) {
    return gcd(Math.abs(submitted.n), submitted.d) === 1;
  }
  return true;
}

/** True when the answer is a usable submission (not blank). */
export function hasAnswerInput(question: Question, value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (question.format === "choice") return true;
  if (question.answerKind === "integer") return /^[+-]?\d+$/.test(trimmed.replace(/[,\s]/g, ""));
  if (question.answerKind === "fraction") return /^[+-−–]?\d+(\s*\/\s*\d+)?$/.test(trimmed);
  if (question.answerKind === "decimal") {
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(trimmed.replace(/[,\s]/g, "").replace(/[−–]/g, "-"));
  }
  return true;
}

/** Keep typed input sane while the learner types (no letters, at most one dot/slash, etc.). */
export function sanitizeTypedAnswer(
  question: Pick<Question, "answerKind" | "inputMode">,
  value: string,
): string {
  if (question.answerKind === "integer") {
    if (question.inputMode === "numeric") return value.replace(/[^\d]/g, "").slice(0, 7);
    const negative = /^[\s]*[-−]/.test(value);
    const digits = value.replace(/[^\d]/g, "").slice(0, 6);
    return `${negative ? "-" : ""}${digits}`;
  }
  if (question.answerKind === "fraction") {
    const negative = /^\s*[-−]/.test(value);
    const body = value.replace(/[^\d/\s]/g, "").slice(0, 11);
    return `${negative ? "-" : ""}${body}`;
  }
  if (question.answerKind === "decimal") {
    const negative = /^\s*[-−]/.test(value);
    const cleaned = value.replace(/,/g, ".").replace(/[^\d.]/g, "");
    const [whole, ...rest] = cleaned.split(".");
    const decimals = rest.join("").slice(0, 4);
    return `${negative ? "-" : ""}${whole.slice(0, 4)}${rest.length > 0 ? `.${decimals}` : ""}`;
  }
  return value.slice(0, 16);
}
