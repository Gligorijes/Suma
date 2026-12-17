import { expect } from "vitest";
import type { Fraction } from "@/lib/engine/fractions";
import type { Question } from "@/lib/engine/types";
import {
  addFrac,
  cmpFrac,
  divFrac,
  expectFracAnswer,
  expectIneqAnswer,
  expectLinearEquationAnswer,
  expectNum,
  fail,
  gcdOracle,
  isPrimeOracle,
  lcmOracle,
  mulFrac,
  normFrac,
  normalizeFormula,
  parseFracToken,
  parseMixedValue,
  subFrac,
} from "./oracle";

/** Oracles for grades 5–6. Returns false when the template belongs to another verifier. */

function evalExprAnswer(q: Question, close = false): void {
  const m = q.prompt.match(/^Koliko je (.+)\?$/);
  if (!m) fail(q, "numeric expression prompt did not match");
  const cleaned = normalizeFormula(m[1]);
  const value = Number(new Function(`return (${cleaned});`)());
  if (!Number.isFinite(value)) fail(q, `expression did not evaluate: ${cleaned}`);
  expectNum(q, value, close ? "close" : "exact");
}

function parseSetNumbers(text: string): number[] {
  const trimmed = text.trim();
  if (trimmed === "∅") return [];
  const m = trimmed.match(/^\{(.*)\}$/);
  if (!m) throw new Error(`Bad set text: ${text}`);
  if (m[1].trim() === "") return [];
  return m[1]
    .split(", ")
    .map(Number)
    .sort((a, b) => a - b);
}

/** Parse a rational number written as "a/b" or Serbian decimal "1,25" / whole "6" (with optional minus). */
function parseDecimalOrFractionSide(text: string): Fraction {
  const s = text.trim();
  if (s.includes("/")) return parseFracToken(s);
  const normalized = s.replace(/−/g, "-").replace(/\s+/g, "");
  if (/^-?\d+$/.test(normalized)) return normFrac(Number(normalized), 1);
  const m = normalized.match(/^(-?)(\d+),(\d+)$/);
  if (!m) throw new Error(`Bad decimal side: ${text}`);
  const sign = m[1] === "-" ? -1 : 1;
  const digits = m[2] + m[3];
  return normFrac(sign * Number(digits), 10 ** m[3].length);
}

function expectCompareValues(q: Question): void {
  const m = q.prompt.match(/^Koji znak treba da stoji na mestu \?: (.+) \? (.+)$/);
  if (!m) fail(q, "bad compare-values prompt");
  const left = parseDecimalOrFractionSide(m[1]);
  const right = parseDecimalOrFractionSide(m[2]);
  expect(q.answer).toBe(cmpFrac(left, right) < 0 ? "<" : cmpFrac(left, right) > 0 ? ">" : "=");
}

function expectFractionOperation(q: Question): void {
  const m = q.prompt.match(/^Koliko je ([−-]?\d+\/\d+) ([+−×÷]) \(?([−-]?\d+\/\d+)\)?\?$/);
  if (!m) fail(q, "bad fraction operation prompt");
  const a = parseFracToken(m[1]);
  const b = parseFracToken(m[3]);
  const expected = m[2] === "+" ? addFrac(a, b) : m[2] === "−" ? subFrac(a, b) : m[2] === "×" ? mulFrac(a, b) : divFrac(a, b);
  expectFracAnswer(q, expected);
}

export function verifyMiddle(q: Question): boolean {
  const p = q.prompt;
  const t = q.templateId;
  let m: RegExpMatchArray | null;

  switch (t) {
    /* ------------------------------ Grade 5 ------------------------------ */
    case "g5SetOperations": {
      m = p.match(/^Dati su skupovi A = (\{[^}]*\}) i B = (\{[^}]*\})\. Koliko je (A ∪ B|A ∩ B|A ∖ B) \(/);
      if (!m) fail(q, "bad set operations prompt");
      const A = parseSetNumbers(m[1]);
      const B = parseSetNumbers(m[2]);
      const expected =
        m[3] === "A ∪ B"
          ? [...new Set([...A, ...B])].sort((a, b) => a - b)
          : m[3] === "A ∩ B"
            ? A.filter((value) => B.includes(value))
            : A.filter((value) => !B.includes(value));
      expect(parseSetNumbers(q.answer)).toEqual(expected);
      return true;
    }
    case "g5SubsetCheck": {
      m = p.match(/^Dati su skupovi A = (\{[^}]*\}) i B = (\{[^}]*\})\. Da li je B podskup skupa A\?$/);
      if (!m) fail(q, "bad subset check prompt");
      const A = parseSetNumbers(m[1]);
      const B = parseSetNumbers(m[2]);
      expect(q.answer).toBe(B.every((value) => A.includes(value)) ? "Da" : "Ne");
      return true;
    }
    case "g5SetCount": {
      m = p.match(/^Koliko elemenata ima unija skupova A = (\{[^}]*\}) i B = (\{[^}]*\})\?$/);
      if (!m) fail(q, "bad set count prompt");
      const A = parseSetNumbers(m[1]);
      const B = parseSetNumbers(m[2]);
      expectNum(q, new Set([...A, ...B]).size);
      return true;
    }
    case "g5Powers": {
      m = p.match(/^Koliko je (\d+)([²³⁴])\?$/);
      if (!m) fail(q, "bad power prompt");
      const exp = m[2] === "²" ? 2 : m[2] === "³" ? 3 : 4;
      expectNum(q, Number(m[1]) ** exp);
      return true;
    }
    case "g5Divisibility": {
      m = p.match(/^Da li je broj (\d+) deljiv sa (\d+)\?$/);
      if (!m) fail(q, "bad divisibility prompt");
      expect(q.answer).toBe(Number(m[1]) % Number(m[2]) === 0 ? "Da" : "Ne");
      return true;
    }
    case "g5PrimeOrComposite": {
      m = p.match(/^Da li je broj (\d+) prost ili složen\?$/);
      if (!m) fail(q, "bad prime/composite prompt");
      expect(q.answer).toBe(isPrimeOracle(Number(m[1])) ? "prost" : "složen");
      return true;
    }
    case "g5PrimeFactorization": {
      m = p.match(/^Kako se broj (\d+) rastavlja na proste činioce\?$/);
      if (!m) fail(q, "bad prime factorization prompt");
      const n = Number(m[1]);
      const factors = q.answer.split(" × ").map(Number);
      expect(factors.length).toBeGreaterThanOrEqual(2);
      for (const factor of factors) expect(isPrimeOracle(factor), `${factor} must be prime`).toBe(true);
      expect(factors.reduce((product, factor) => product * factor, 1)).toBe(n);
      expect([...factors].sort((a, b) => a - b)).toEqual(factors);
      return true;
    }
    case "g5GcdLcm": {
      if ((m = p.match(/^Koliki je najveći zajednički delilac \(NZD\) brojeva (\d+) i (\d+)\?$/))) {
        expectNum(q, gcdOracle(Number(m[1]), Number(m[2])));
        return true;
      }
      if ((m = p.match(/^Koliki je najmanji zajednički sadržalac \(NZS\) brojeva (\d+) i (\d+)\?$/))) {
        expectNum(q, lcmOracle(Number(m[1]), Number(m[2])));
        return true;
      }
      fail(q, "bad gcd/lcm prompt");
      return true;
    }
    case "g5PolygonPerimeter": {
      if ((m = p.match(/^Mnogougao ima stranice (.+) cm\. Koliki je njegov obim\?$/))) {
        const sides = [...m[1].matchAll(/\d+/g)].map((x) => Number(x[0]));
        expect(sides.length).toBeGreaterThanOrEqual(4);
        expectNum(q, sides.reduce((sum, value) => sum + value, 0));
        return true;
      }
      if ((m = p.match(/^Pravilan (\S+) ima stranicu (\d+) cm\. Koliki je njegov obim\?$/))) {
        const count: Record<string, number> = {
          petougao: 5,
          šestougao: 6,
          sedmougao: 7,
          osmougao: 8,
          devetougao: 9,
          desetougao: 10,
        };
        expectNum(q, (count[m[1]] ?? NaN) * Number(m[2]));
        return true;
      }
      fail(q, "bad polygon perimeter prompt");
      return true;
    }
    case "g5CircleRadius": {
      if ((m = p.match(/^Poluprečnik kruga je (\d+) cm\. Koliki je prečnik\?$/))) {
        expectNum(q, 2 * Number(m[1]));
        return true;
      }
      if ((m = p.match(/^Prečnik kruga je (\d+) cm\. Koliki je poluprečnik\?$/))) {
        expectNum(q, Number(m[1]) / 2);
        return true;
      }
      fail(q, "bad circle radius prompt");
      return true;
    }
    case "g5AnglePairs": {
      if ((m = p.match(/^Dva susedna ugla obrazuju opružen ugao\. Jedan ugao ima (\d+)°\. Kolika je mera drugog ugla\?$/))) {
        expectNum(q, 180 - Number(m[1]));
        return true;
      }
      if ((m = p.match(/^Dva unakrsna ugla su jednaka\. Ako jedan ugao ima (\d+)°, kolika je mera njemu unakrsnog ugla\?$/))) {
        expectNum(q, Number(m[1]));
        return true;
      }
      if ((m = p.match(/^Uglovi sa normalnim kracima su suplementni\. Ako je α = (\d+)°, koliko je β\?$/))) {
        expectNum(q, 180 - Number(m[1]));
        return true;
      }
      if ((m = p.match(/^Simetrala ugla od (\d+)° deli ga na dva jednaka ugla\. Kolika je mera jednog od tih uglova\?$/))) {
        expectNum(q, Number(m[1]) / 2);
        return true;
      }
      fail(q, "bad angle pairs prompt");
      return true;
    }
    case "g5AngleMinutes": {
      if ((m = p.match(/^Izrazi ugao od (\d+)° (\d+)′ u minutima\.$/))) {
        expectNum(q, Number(m[1]) * 60 + Number(m[2]));
        return true;
      }
      if ((m = p.match(/^Koliko stepeni ima ugao od (\d+)′\?$/))) {
        expectNum(q, Number(m[1]) / 60);
        return true;
      }
      fail(q, "bad angle-minutes prompt");
      return true;
    }
    case "g5ExpandFraction": {
      m = p.match(/^Proširi razlomak (\d+)\/(\d+) tako da novi imenilac bude (\d+)\. Koji razlomak dobijaš\?$/);
      if (!m) fail(q, "bad expand fraction prompt");
      const n = Number(m[1]);
      const d = Number(m[2]);
      const newDen = Number(m[3]);
      expect(newDen % d).toBe(0);
      expect(q.answer).toBe(`${n * (newDen / d)}/${newDen}`);
      return true;
    }
    case "g5SimplifyFraction": {
      m = p.match(/^Skrati razlomak (\d+)\/(\d+) do nesvodljivog oblika\./);
      if (!m) fail(q, "bad simplify fraction prompt");
      expectFracAnswer(q, normFrac(Number(m[1]), Number(m[2])));
      if (q.format === "input") expect(q.requireSimplified).toBe(true);
      return true;
    }
    case "g5FractionToDecimal": {
      m = p.match(/^Zapiši razlomak (\d+)\/(\d+) kao decimalni broj\.$/);
      if (!m) fail(q, "bad fraction-to-decimal prompt");
      expectNum(q, Number(m[1]) / Number(m[2]), "close");
      return true;
    }
    case "g5CompareValues":
    case "g6RationalCompare": {
      expectCompareValues(q);
      return true;
    }
    case "g5MixedFractions": {
      m = p.match(/^Izračunaj: (.+?) ([+−]) (.+)\.$/);
      if (!m) fail(q, "bad mixed fractions prompt");
      const a = parseMixedValue(m[1]);
      const b = parseMixedValue(m[3]);
      const expected = m[2] === "+" ? addFrac(a, b) : subFrac(a, b);
      expect(parseMixedValue(q.answer)).toEqual(expected);
      return true;
    }
    case "g5AddSubFractionsSameDen":
    case "g5AddSubFractionsDiffDen":
    case "g5MultiplyFractions":
    case "g5DivideFractions":
    case "g6FractionOps": {
      expectFractionOperation(q);
      return true;
    }
    case "g5Reciprocal": {
      m = p.match(/^Koja je recipročna vrednost broja (\d+)\/(\d+)\?$/);
      if (!m) fail(q, "bad reciprocal prompt");
      expectFracAnswer(q, normFrac(Number(m[2]), Number(m[1])));
      return true;
    }
    case "g5DecimalAddSub":
    case "g5DecimalMultiply":
    case "g5DecimalDivide":
    case "g5DecimalBy10_100_1000":
    case "g6DecimalOps":
    case "g6NegOrderOps": {
      evalExprAnswer(q, true);
      return true;
    }
    case "g5FractionEquation":
    case "g5DecimalEquation":
    case "g6EquationQ":
    case "g6EquationDecimalQ":
    case "g6IntegerEquation": {
      expectLinearEquationAnswer(q);
      return true;
    }
    case "g5InequalityQ": {
      m = p.match(/^Rešenje nejednačine (.+) u skupu Q\+ je…$/);
      if (!m) fail(q, "bad inequality Q+ prompt");
      expectIneqAnswer(q, m[1]);
      return true;
    }

    /* ------------------------------ Grade 6 ------------------------------ */
    case "g6AbsoluteValue": {
      m = p.match(/^Koliko je \|(.+)\|\?$/);
      if (!m) fail(q, "bad absolute value prompt");
      expectNum(q, Math.abs(Number(normalizeFormula(m[1]))));
      return true;
    }
    case "g6CompareIntegers": {
      m = p.match(/^Koji znak treba da stoji na mestu \?: ([−-]?\d+) \? ([−-]?\d+)$/);
      if (!m) fail(q, "bad integer compare prompt");
      const a = Number(normalizeFormula(m[1]));
      const b = Number(normalizeFormula(m[2]));
      expect(q.answer).toBe(a < b ? "<" : a > b ? ">" : "=");
      return true;
    }
    case "g6Opposite": {
      m = p.match(/^Koji je broj suprotan broju ([−-]?\d+)\?$/);
      if (!m) fail(q, "bad opposite prompt");
      expectNum(q, -Number(normalizeFormula(m[1])));
      return true;
    }
    case "g6IntegerAddSub":
    case "g6IntegerMulDiv": {
      evalExprAnswer(q);
      return true;
    }
    case "g6TriangleAngles": {
      m = p.match(/^Dva unutrašnja ugla trougla su (\d+)° i (\d+)°\. Koliki je treći ugao\?$/);
      if (!m) fail(q, "bad triangle angles prompt");
      expectNum(q, 180 - Number(m[1]) - Number(m[2]));
      return true;
    }
    case "g6ExteriorAngle": {
      if ((m = p.match(/^Spoljašnji ugao trougla jednak je zbiru dva nesusedna unutrašnja ugla\. Ako su ta dva ugla (\d+)° i (\d+)°, koliki je spoljašnji ugao\?$/))) {
        expectNum(q, Number(m[1]) + Number(m[2]));
        return true;
      }
      if ((m = p.match(/^Jedan unutrašnji ugao trougla ima (\d+)°\. Kolika je mera njemu odgovarajućeg spoljašnjeg ugla\?$/))) {
        expectNum(q, 180 - Number(m[1]));
        return true;
      }
      fail(q, "bad exterior angle prompt");
      return true;
    }
    case "g6RationalConvert": {
      if ((m = p.match(/^Zapiši decimalni broj ([−-]?[\d,]+) kao razlomak u nesvodljivom obliku\. Napiši ga kao a\/b\.$/))) {
        const side = parseDecimalOrFractionSide(m[1]);
        expectFracAnswer(q, side);
        if (q.format === "input") expect(q.requireSimplified).toBe(true);
        return true;
      }
      if ((m = p.match(/^Zapiši razlomak (\d+)\/(\d+) kao decimalni broj\.$/))) {
        expectNum(q, Number(m[1]) / Number(m[2]), "close");
        return true;
      }
      fail(q, "bad rational convert prompt");
      return true;
    }
    case "g6RationalAbsolute": {
      m = p.match(/^Koliko je \|([−-]?\d+\/\d+)\|\?$/);
      if (!m) fail(q, "bad rational absolute prompt");
      const inner = parseFracToken(m[1]);
      expectFracAnswer(q, { n: Math.abs(inner.n), d: inner.d });
      return true;
    }
    case "g6ComplexFraction": {
      m = p.match(/^Izračunaj dvojni razlomak: \((\d+)\/(\d+) \+ (\d+)\/(\d+)\) \/ \((\d+)\/(\d+) − (\d+)\/(\d+)\)\.$/);
      if (!m) fail(q, "bad complex fraction prompt");
      const numerator = addFrac(parseFracToken(`${m[1]}/${m[2]}`), parseFracToken(`${m[3]}/${m[4]}`));
      const denominator = subFrac(parseFracToken(`${m[5]}/${m[6]}`), parseFracToken(`${m[7]}/${m[8]}`));
      expectFracAnswer(q, divFrac(numerator, denominator));
      return true;
    }
    case "g6InequalityQ": {
      m = p.match(/^Reši nejednačinu: (.+)\.$/);
      if (!m) fail(q, "bad Q inequality prompt");
      expectIneqAnswer(q, m[1]);
      return true;
    }
    case "g6QuadrilateralAngles": {
      m = p.match(/^Tri ugla četvorougla su (\d+)°, (\d+)° i (\d+)°\. Koliki je četvrti ugao\?$/);
      if (!m) fail(q, "bad quadrilateral angles prompt");
      expectNum(q, 360 - Number(m[1]) - Number(m[2]) - Number(m[3]));
      return true;
    }
    case "g6TrapezMidline": {
      m = p.match(/^Osnovice trapeza su (\d+) cm i (\d+) cm\. Kolika je dužina srednje linije trapeza\?$/);
      if (!m) fail(q, "bad trapez midline prompt");
      expectNum(q, (Number(m[1]) + Number(m[2])) / 2);
      return true;
    }
    case "g6AreaParallelogram": {
      m = p.match(/^Paralelogram ima osnovicu (\d+) cm i visinu (\d+) cm\. Kolika je njegova površina u cm²\?$/);
      if (!m) fail(q, "bad parallelogram area prompt");
      expectNum(q, Number(m[1]) * Number(m[2]));
      return true;
    }
    case "g6AreaTriangle": {
      m = p.match(/^Trougao ima stranicu (\d+) cm i visinu (\d+) cm koja odgovara toj stranici\. Kolika je njegova površina u cm²\?$/);
      if (!m) fail(q, "bad triangle area prompt");
      expectNum(q, (Number(m[1]) * Number(m[2])) / 2);
      return true;
    }
    case "g6AreaTrapez": {
      m = p.match(/^Trapez ima osnovice (\d+) cm i (\d+) cm i visinu (\d+) cm\. Kolika je njegova površina u cm²\?$/);
      if (!m) fail(q, "bad trapez area prompt");
      expectNum(q, ((Number(m[1]) + Number(m[2])) * Number(m[3])) / 2);
      return true;
    }
    case "g6AreaDeltoid": {
      m = p.match(/^Deltoid ima dijagonale (\d+) cm i (\d+) cm\. Kolika je njegova površina u cm²\?$/);
      if (!m) fail(q, "bad deltoid area prompt");
      expectNum(q, (Number(m[1]) * Number(m[2])) / 2);
      return true;
    }
    default:
      return false;
  }
}
