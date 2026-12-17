export interface Fraction {
  n: number;
  d: number;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x;
}

export function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs((a * b) / gcd(a, b));
}

/** Reduce a fraction to lowest terms with a positive denominator. */
export function simplify(n: number, d: number): Fraction {
  if (d === 0) throw new Error("A fraction cannot have denominator 0");
  const sign = d < 0 ? -1 : 1;
  const g = gcd(n, d) || 1;
  return { n: (sign * n) / g, d: (sign * d) / g };
}

export function formatFraction(f: Fraction): string {
  return `${f.n}/${f.d}`;
}

export function fractionString(n: number, d: number): string {
  return formatFraction(simplify(n, d));
}

/** Parse strings like "3/4", "3 / 4" or a whole number "5" without reducing. */
export function parseFractionRaw(input: string): Fraction | null {
  const cleaned = input
    .trim()
    .replace(/\s+/g, "")
    .replace(/[−–]/g, "-")
    .replace(/[⁄∕÷]/g, "/");
  if (!cleaned) return null;
  const slash = cleaned.match(/^([+-]?\d+)\/([+-]?\d+)$/);
  if (slash) {
    const n = Number(slash[1]);
    let d = Number(slash[2]);
    if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d === 0) return null;
    if (d < 0) {
      d = -d;
      return { n: -n, d };
    }
    return { n, d };
  }
  if (/^[+-]?\d+$/.test(cleaned)) {
    const n = Number(cleaned);
    if (!Number.isSafeInteger(n)) return null;
    return { n, d: 1 };
  }
  return null;
}

/** Parse and reduce strings like "3/4", "3 / 4" or a whole number "5" (as 5/1). */
export function parseFraction(input: string): Fraction | null {
  const raw = parseFractionRaw(input);
  return raw ? simplify(raw.n, raw.d) : null;
}

/** Compare two fractions: -1 if a < b, 0 if equal, 1 if a > b. */
export function compareFractions(a: Fraction, b: Fraction): -1 | 0 | 1 {
  const left = a.n * b.d;
  const right = b.n * a.d;
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

export function addFractions(a: Fraction, b: Fraction): Fraction {
  return simplify(a.n * b.d + b.n * a.d, a.d * b.d);
}

export function subtractFractions(a: Fraction, b: Fraction): Fraction {
  return simplify(a.n * b.d - b.n * a.d, a.d * b.d);
}

/** Canonical identity for a fraction value, used to de-duplicate options. */
export function fractionValueKey(n: number, d: number): string {
  const f = simplify(n, d);
  return `${f.n}/${f.d}`;
}

export function fractionValueKeyFromString(value: string): string | null {
  const parsed = parseFraction(value);
  return parsed ? `${parsed.n}/${parsed.d}` : null;
}
