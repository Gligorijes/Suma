import { expect } from "vitest";
import type { Question } from "@/lib/engine/types";
import {
  cmpFrac,
  expectAreaPrompt,
  expectCompareSymbolPrompt,
  expectLinearEquationAnswer,
  expectNum,
  expectPerimeterPrompt,
  expectUnitConversionPrompt,
  expectVolumePrompt,
  fail,
  normFrac,
  normalizeFormula,
  parseFracToken,
  parseMixedValue,
  satisfiesInequality,
} from "./oracle";

/** Oracles for grades 1–4. Returns false when the template belongs to another verifier. */

const ORDINAL_WORDS = ["prvi", "drugi", "treći", "četvrti", "peti", "šesti", "sedmi", "osmi", "deveti", "deseti"];

function romanValue(roman: string): number {
  const values: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < roman.length; i++) {
    const current = values[roman[i]];
    const next = values[roman[i + 1]] ?? 0;
    total += current < next ? -current : current;
  }
  return total;
}

function romanFromNumber(value: number): string {
  const parts: Array<[number, string]> = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let n = value;
  let out = "";
  for (const [amount, symbol] of parts) {
    while (n >= amount) {
      out += symbol;
      n -= amount;
    }
  }
  return out;
}

function plainExprAnswer(q: Question, pattern: RegExp): void {
  const m = q.prompt.match(pattern);
  if (!m) fail(q, "expression prompt did not match");
  const cleaned = normalizeFormula(m[1]);
  const value = Number(new Function(`return (${cleaned});`)());
  expectNum(q, value);
}

function evalExpressionAnswer(q: Question): void {
  const m = q.prompt.match(/^Koliko je (.+)\?$/);
  if (!m) fail(q, "numeric expression prompt did not match");
  const cleaned = normalizeFormula(m[1]);
  const value = Number(new Function(`return (${cleaned});`)());
  expectNum(q, value);
}

export function verifyLow(q: Question): boolean {
  const p = q.prompt;
  const t = q.templateId;
  let m: RegExpMatchArray | null;

  switch (t) {
    /* ------------------------------ Grade 1 ------------------------------ */
    case "g1HeightChain": {
      m = p.match(/^([\p{L}]+) je viši od ([\p{L}]+), a ([\p{L}]+) je viši od ([\p{L}]+)\. Ko je (najviši|najniži|srednji)\?$/u);
      if (!m) fail(q, "bad height prompt");
      expect(m[3]).toBe(m[2]);
      const expected = m[5] === "najviši" ? m[1] : m[5] === "najniži" ? m[4] : m[2];
      expect(q.answer).toBe(expected);
      return true;
    }
    case "g1SetMembership": {
      m = p.match(/^Skup A = \{([^}]+)\}\. Šta važi za broj (\d+)\?$/);
      if (!m) fail(q, "bad membership prompt");
      const A = m[1].split(", ").map(Number);
      const x = Number(m[2]);
      expect(q.answer).toBe(A.includes(x) ? `${x} ∈ A` : `${x} ∉ A`);
      return true;
    }
    case "g1Subset": {
      m = p.match(/^Skup A = \{([^}]+)\}, skup B = \{([^}]+)\}\. Da li je skup B podskup skupa A\?$/);
      if (!m) fail(q, "bad subset prompt");
      const A = m[1].split(", ").map(Number);
      const B = m[2].split(", ").map(Number);
      expect(q.answer).toBe(B.every((value) => A.includes(value)) ? "Da" : "Ne");
      return true;
    }
    case "g1SetCount": {
      m = p.match(/^Koliko elemenata ima skup \{([^}]+)\}\?$/);
      if (!m) fail(q, "bad set count prompt");
      expectNum(q, m[1].split(", ").length);
      return true;
    }
    case "g1CompareTo10":
    case "g1CompareTo100":
    case "g3CompareTo1000":
    case "g4CompareBig": {
      if (!expectCompareSymbolPrompt(q)) fail(q, "bad compare prompt");
      return true;
    }
    case "g1Neighbor": {
      m = p.match(/^Koji broj je odmah (ispred|iza) broja (\d+)\?$/);
      if (!m) fail(q, "bad neighbour prompt");
      const n = Number(m[2]);
      expectNum(q, m[1] === "ispred" ? n - 1 : n + 1);
      return true;
    }
    case "g1Ordinal": {
      m = p.match(/^Koji je po redu broj (\d+) u nizu 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\?$/);
      if (!m) fail(q, "bad ordinal prompt");
      expect(q.answer).toBe(ORDINAL_WORDS[Number(m[1]) - 1]);
      return true;
    }
    case "g1NumberSequence": {
      m = p.match(/^Koji broj nedostaje u nizu: ([0-9?, ]+)\?$/);
      if (!m) fail(q, "bad sequence prompt");
      const tokens = m[1].split(", ");
      const missing = tokens.indexOf("?");
      if (missing < 0) fail(q, "no ? in sequence");
      const expected = missing > 0 ? Number(tokens[missing - 1]) + 1 : Number(tokens[1]) - 1;
      if (missing < tokens.length - 1) expect(Number(tokens[missing + 1])).toBe(expected + 1);
      expectNum(q, expected);
      return true;
    }
    case "g1MakeTen": {
      m = p.match(/^Koliko treba dodati broju (\d+) da bi dobio 10\?$/);
      if (!m) fail(q, "bad make-ten prompt");
      expectNum(q, 10 - Number(m[1]));
      return true;
    }
    case "g1TensAndOnes20":
    case "g1TensAndOnes100": {
      if ((m = p.match(/^Koliko desetica ima broj (\d+)\?$/))) {
        expectNum(q, Math.floor(Number(m[1]) / 10));
        return true;
      }
      if ((m = p.match(/^Koliko jedinica ima broj (\d+)\?$/))) {
        expectNum(q, Number(m[1]) % 10);
        return true;
      }
      if ((m = p.match(/^(\d+) = (\d+) \S+ \+ \? jedinica\. Koliko jedinica nedostaje\?$/))) {
        expectNum(q, Number(m[1]) - Number(m[2]) * 10);
        return true;
      }
      if ((m = p.match(/^Koji broj ima (\d+) \S+ i (\d+) \S+\?$/))) {
        expectNum(q, Number(m[1]) * 10 + Number(m[2]));
        return true;
      }
      fail(q, "unrecognised tens prompt");
      return true;
    }
    case "g1AddSubTo10":
    case "g1AddSubTo20":
    case "g1CompareTo100":
    case "g1AddSubTens":
    case "g1TwoDigitOnes":
    case "g2AddSub100":
    case "g2TimesTable":
    case "g2DivideTable":
    case "g3AddSub1000":
    case "g3AddSub1000Tens":
    case "g3MultiplyByOneDigit":
    case "g3DivideByOneDigit": {
      evalExpressionAnswer(q);
      return true;
    }
    case "g1LengthConvert":
    case "g2UnitsSmall":
    case "g3UnitConvert": {
      if (!expectUnitConversionPrompt(q)) fail(q, "bad unit conversion prompt");
      return true;
    }
    case "g1Money": {
      if ((m = p.match(/^Ana je platila (\d+) dinara\. Čokolada košta (\d+) dinara\. Koliko je dinara dobila kao kusur\?$/))) {
        expectNum(q, Number(m[1]) - Number(m[2]));
        return true;
      }
      if ((m = p.match(/^Koliko para ima (\d+) dinar\w*\?$/))) {
        expectNum(q, Number(m[1]) * 100);
        return true;
      }
      fail(q, "bad money prompt");
      return true;
    }
    case "g1TimeUnits": {
      m = p.match(/^Koliko (dana|meseci|sata|minuta) ima (\d+) (sedmic\w+|godin\w+|dan\w*|sat\w*)\?$/);
      if (!m) fail(q, "bad time prompt");
      const factor = m[1] === "dana" ? 7 : m[1] === "meseci" ? 12 : m[1] === "sata" ? 24 : 60;
      expectNum(q, Number(m[2]) * factor);
      return true;
    }
    case "g1ClockFullHour": {
      m = p.match(/^Kratka kazaljka pokazuje (\d+), a duga kazaljka pokazuje 12\. Koliko je sati\?$/);
      if (!m) fail(q, "bad clock prompt");
      expectNum(q, Number(m[1]));
      return true;
    }

    /* ------------------------------ Grade 2 ------------------------------ */
    case "g2MissingTerm100": {
      m = p.match(/^Koji broj nedostaje: (.+) = (\d+)\?$/);
      if (!m) fail(q, "bad missing-term prompt");
      const left = m[1];
      const total = Number(m[2]);
      let expected: number;
      if ((left.match(/^(\d+) \+ \?$/))) expected = total - Number(left.match(/^(\d+) \+ \?$/)![1]);
      else if ((left.match(/^\? \+ (\d+)$/))) expected = total - Number(left.match(/^\? \+ (\d+)$/)![1]);
      else if ((left.match(/^(\d+) − \?$/))) expected = Number(left.match(/^(\d+) − \?$/)![1]) - total;
      else if ((left.match(/^\? − (\d+)$/))) expected = total + Number(left.match(/^\? − (\d+)$/)![1]);
      else fail(q, "unrecognised missing-term form");
      expectNum(q, expected);
      return true;
    }
    case "g2Brackets":
    case "g2OrderOfOperations":
    case "g2OrderLeftToRight":
    case "g4ExpressionWithBrackets": {
      plainExprAnswer(q, /^Izračunaj: (.+)\.$/);
      return true;
    }
    case "g2Equation":
    case "g3EquationMulDiv":
    case "g3EquationTwoStep":
    case "g4EquationTwoStep": {
      expectLinearEquationAnswer(q);
      return true;
    }
    case "g2Inequality": {
      m = p.match(/^Koji broj je rešenje nejednačine (.+)\?$/);
      if (!m) fail(q, "bad inequality choice prompt");
      const ineq = m[1];
      const options = q.options ?? [];
      const valid = options.filter((option) => satisfiesInequality(ineq, Number(option.replace(/−/g, "-"))));
      expect(valid).toEqual([q.answer]);
      return true;
    }
    case "g2MissingFactor": {
      m = p.match(/^Koji broj nedostaje: (.+) = (\d+)\?$/);
      if (!m) fail(q, "bad missing-factor prompt");
      const total = Number(m[2]);
      if ((m[1].match(/^\? × (\d+)$/))) expectNum(q, total / Number(m[1].match(/^\? × (\d+)$/)![1]));
      else if ((m[1].match(/^(\d+) × \?$/))) expectNum(q, total / Number(m[1].match(/^(\d+) × \?$/)![1]));
      else fail(q, "unrecognised missing-factor form");
      return true;
    }
    case "g2MissingDividend": {
      m = p.match(/^Koji broj nedostaje: (.+) = (\d+)\?$/);
      if (!m) fail(q, "bad missing-dividend prompt");
      const result = Number(m[2]);
      if ((m[1].match(/^\? ÷ (\d+)$/))) expectNum(q, result * Number(m[1].match(/^\? ÷ (\d+)$/)![1]));
      else if ((m[1].match(/^(\d+) ÷ \?$/))) expectNum(q, Number(m[1].match(/^(\d+) ÷ \?$/)![1]) / result);
      else fail(q, "unrecognised missing-dividend form");
      return true;
    }
    case "g2HalfQuarterTenth": {
      m = p.match(/^Koliko je (polovina|četvrtina|desetina) od (\d+)\?$/);
      if (!m) fail(q, "bad fraction-of prompt");
      const den = m[1] === "polovina" ? 2 : m[1] === "četvrtina" ? 4 : 10;
      expectNum(q, Number(m[2]) / den);
      return true;
    }
    case "g2SegmentCompare": {
      m = p.match(/^Duž AB je dugačka (\d+) cm, a duž CD (\d+) cm\. Za koliko je centimetara duža duž (AB|CD) od duži (AB|CD)\?$/);
      if (!m) fail(q, "bad segment prompt");
      const ab = Number(m[1]);
      const cd = Number(m[2]);
      expect(m[3]).toBe(ab > cd ? "AB" : "CD");
      expect(m[4]).toBe(ab > cd ? "CD" : "AB");
      expectNum(q, Math.abs(ab - cd));
      return true;
    }
    case "g2Perimeter":
    case "g3TrianglePerimeter":
    case "g4PerimeterRectSquare": {
      if (!expectPerimeterPrompt(q)) fail(q, "bad perimeter prompt");
      return true;
    }
    case "g2TimeUnits": {
      if ((m = p.match(/^Koliko (sekundi|minuta) ima (\d+) (minut\w*|sat\w*)\?$/))) {
        expectNum(q, Number(m[2]) * 60);
        return true;
      }
      if ((m = p.match(/^Koliko (minuta|sekundi) ima pola (sata|minuta)\?$/))) {
        expectNum(q, 30);
        return true;
      }
      if ((m = p.match(/^Koliko minuta ima (\d+) sat\w* i (\d+) minuta\?$/))) {
        expectNum(q, Number(m[1]) * 60 + Number(m[2]));
        return true;
      }
      fail(q, "bad time-units prompt");
      return true;
    }
    case "g2ClockMinutes": {
      if ((m = p.match(/^Sat pokazuje (\d+):(\d+)\. Koliko je minuta do (\d+):00\?$/))) {
        expect(Number(m[3])).toBe(Number(m[1]) + 1);
        expectNum(q, 60 - Number(m[2]));
        return true;
      }
      if ((m = p.match(/^Velika kazaljka pokazuje broj (\d+)\. Koliko je minuta prošlo od punog sata\?$/))) {
        expectNum(q, Number(m[1]) * 5);
        return true;
      }
      if ((m = p.match(/^Sat pokazuje (\d+):(\d+)\. Koliko je minuta prošlo od (\d+):00\?$/))) {
        expect(Number(m[3])).toBe(Number(m[1]));
        expectNum(q, Number(m[2]));
        return true;
      }
      fail(q, "bad clock-minutes prompt");
      return true;
    }
    case "g2TimeDuration": {
      m = p.match(/^Autobus kreće u (\d+):(\d+) i stiže u (\d+):(\d+)\. Koliko minuta putuje\?$/);
      if (!m) fail(q, "bad duration prompt");
      const start = Number(m[1]) * 60 + Number(m[2]);
      const end = Number(m[3]) * 60 + Number(m[4]);
      expectNum(q, end - start);
      return true;
    }

    /* ------------------------------ Grade 3 ------------------------------ */
    case "g3PlaceValue": {
      if ((m = p.match(/^Koliko stotina ima broj (\d+)\?$/))) {
        expectNum(q, Math.floor(Number(m[1]) / 100));
        return true;
      }
      if ((m = p.match(/^Koja je vrednost cifre (\d) u broju (\d+)\?$/))) {
        const digit = Number(m[1]);
        const n = Number(m[2]);
        const s = String(n);
        expect(s.split("").filter((ch) => ch === m![1]).length, "digit should be unique").toBe(1);
        const place = 10 ** (s.length - 1 - s.indexOf(m[1]));
        expectNum(q, digit * place);
        return true;
      }
      if ((m = p.match(/^Koji broj ima (\d+) \S+, (\d+) \S+ i (\d+) \S+\?$/))) {
        expectNum(q, Number(m[1]) * 100 + Number(m[2]) * 10 + Number(m[3]));
        return true;
      }
      fail(q, "bad place value prompt");
      return true;
    }
    case "g3Rounding":
    case "g4RoundingBig": {
      if ((m = p.match(/^Zaokruži broj ([\d.]+) na (desetice|stotine|hiljade|desetice hiljada)\.$/))) {
        const n = Number(m[1].replace(/\./g, ""));
        const step = m[2] === "desetice" ? 10 : m[2] === "stotine" ? 100 : m[2] === "hiljade" ? 1000 : 10000;
        if (t === "g3Rounding") expect(m[1]).not.toContain(".");
        else expect(m[1]).toContain(".");
        expectNum(q, Math.round(n / step) * step);
        return true;
      }
      fail(q, "bad rounding prompt");
      return true;
    }
    case "g3RomanToNumber": {
      m = p.match(/^Koji je broj zapisan rimskim brojevima ([IVXLCDM]+)\?$/);
      if (!m) fail(q, "bad roman prompt");
      expectNum(q, romanValue(m[1]));
      return true;
    }
    case "g3NumberToRoman": {
      m = p.match(/^Kako se zapisuje broj (\d+) rimskim brojevima\?$/);
      if (!m) fail(q, "bad number-to-roman prompt");
      expect(q.answer).toBe(romanFromNumber(Number(m[1])));
      return true;
    }
    case "g3DivisionQuotientRemainder": {
      m = p.match(/^Koliko je (\d+) ÷ (\d+) \(sa ostatkom\)\?$/);
      if (!m) fail(q, "bad quotient/remainder prompt");
      const a = Number(m[1]);
      const b = Number(m[2]);
      expect(q.answer).toBe(`${Math.floor(a / b)} (r ${a % b})`);
      return true;
    }
    case "g3DivisionRemainderInput": {
      if ((m = p.match(/^Koliki je ostatak pri deljenju broja (\d+) sa (\d+)\?$/))) {
        expectNum(q, Number(m[1]) % Number(m[2]));
        return true;
      }
      if ((m = p.match(/^Koliki je količnik pri deljenju broja (\d+) sa (\d+)\?$/))) {
        expectNum(q, Math.floor(Number(m[1]) / Number(m[2])));
        return true;
      }
      fail(q, "bad remainder prompt");
      return true;
    }
    case "g3FindDividend": {
      m = p.match(/^Delilac je (\d+), količnik je (\d+), a ostatak je (\d+)\. Koji je deljenik\?$/);
      if (!m) fail(q, "bad dividend prompt");
      expectNum(q, Number(m[1]) * Number(m[2]) + Number(m[3]));
      return true;
    }
    case "g3InequalityMul":
    case "g4Inequality": {
      if ((m = p.match(/^Koji je (najveći|najmanji) prirodan broj x za koji važi (.+)\?$/))) {
        const answer = Number(q.answer.replace(/−/g, "-"));
        expect(satisfiesInequality(m[2], answer), "answer must satisfy inequality").toBe(true);
        const neighbour = m[1] === "najveći" ? answer + 1 : answer - 1;
        expect(satisfiesInequality(m[2], neighbour), "neighbour must not satisfy inequality").toBe(false);
        return true;
      }
      fail(q, "bad inequality-extreme prompt");
      return true;
    }
    case "g3FractionOfAmount": {
      m = p.match(/^Koliko je (\d+)\/(\d+) od (\d+)\?$/);
      if (!m) fail(q, "bad fraction-of-amount prompt");
      expectNum(q, (Number(m[1]) * Number(m[3])) / Number(m[2]));
      return true;
    }
    case "g3CompareFractions": {
      m = p.match(/^Koji razlomak je veći: (\d+)\/(\d+) ili (\d+)\/(\d+)\?$/);
      if (!m) fail(q, "bad fraction comparison prompt");
      const left = parseFracToken(`${m[1]}/${m[2]}`);
      const right = parseFracToken(`${m[3]}/${m[4]}`);
      const answer = parseFracToken(q.answer);
      const bigger = cmpFrac(left, right) > 0 ? left : right;
      expect(answer).toEqual(bigger);
      return true;
    }
    case "g3FractionTermsInput": {
      m = p.match(/^Koji broj je (brojilac|imenilac) u razlomku (\d+)\/(\d+)\?$/);
      if (!m) fail(q, "bad fraction terms prompt");
      expectNum(q, m[1] === "brojilac" ? Number(m[2]) : Number(m[3]));
      return true;
    }
    case "g3MixedNumber": {
      m = p.match(/^Koji mešoviti broj je jednak razlomku (\d+)\/(\d+)\?$/);
      if (!m) fail(q, "bad mixed number prompt");
      const n = Number(m[1]);
      const d = Number(m[2]);
      const whole = Math.floor(n / d);
      const rest = n % d;
      const expectedText = rest === 0 ? String(whole) : `${whole} ${rest}/${d}`;
      expect(q.answer).toBe(expectedText);
      expect(parseMixedValue(q.answer)).toEqual(normFrac(n, d));
      return true;
    }
    case "g3AngleType": {
      m = p.match(/^Ugao od (\d+)° je…$/);
      if (!m) fail(q, "bad angle type prompt");
      const angle = Number(m[1]);
      expect(q.answer).toBe(angle < 90 ? "oštar" : angle === 90 ? "prav" : "tup");
      return true;
    }
    case "g3TriangleTypes": {
      m = p.match(/^Trougao ima stranice (\d+) cm, (\d+) cm i (\d+) cm\. Koja je to vrsta trougla\?$/);
      if (!m) fail(q, "bad triangle type prompt");
      const sides = [Number(m[1]), Number(m[2]), Number(m[3])].sort((a, b) => a - b);
      expect(sides[0] + sides[1]).toBeGreaterThan(sides[2]);
      const distinct = new Set(sides).size;
      const expected = distinct === 1 ? "jednakostranični" : distinct === 2 ? "jednakokraki" : "raznostrani";
      expect(q.answer).toBe(expected);
      return true;
    }
    case "g3TriangleRule": {
      m = p.match(/^Da li od duži od (\d+) cm, (\d+) cm i (\d+) cm može da se napravi trougao\?$/);
      if (!m) fail(q, "bad triangle rule prompt");
      const sides = [Number(m[1]), Number(m[2]), Number(m[3])].sort((a, b) => a - b);
      expect(q.answer).toBe(sides[0] + sides[1] > sides[2] ? "Može" : "Ne može");
      return true;
    }
    case "g3CircleRadiusDiameter": {
      if ((m = p.match(/^Poluprečnik kružnice je (\d+) cm\. Koliki je prečnik\?$/))) {
        expectNum(q, 2 * Number(m[1]));
        return true;
      }
      if ((m = p.match(/^Prečnik kružnice je (\d+) cm\. Koliki je poluprečnik\?$/))) {
        expectNum(q, Number(m[1]) / 2);
        return true;
      }
      fail(q, "bad radius/diameter prompt");
      return true;
    }

    /* ------------------------------ Grade 4 ------------------------------ */
    case "g4PlaceValueBig": {
      m = p.match(/^Koji broj ima (\d+) \S+, (\d+) \S+, (\d+) \S+ i (\d+) \S+\?$/);
      if (!m) fail(q, "bad big place-value prompt");
      expectNum(q, Number(m[1]) * 1000 + Number(m[2]) * 100 + Number(m[3]) * 10 + Number(m[4]));
      return true;
    }
    case "g4AddSubBig":
    case "g4SubtractFromRound": {
      evalExpressionAnswer(q);
      return true;
    }
    case "g4MultiplyByTwoDigit":
    case "g4MultiplyByMultiDigit": {
      evalExpressionAnswer(q);
      return true;
    }
    case "g4DivideByTwoDigit": {
      evalExpressionAnswer(q);
      return true;
    }
    case "g4DivideRemainderInput": {
      m = p.match(/^Koliki je ostatak pri deljenju broja ([\d.]+) sa (\d+)\?$/);
      if (!m) fail(q, "bad two-digit remainder prompt");
      const dividend = Number(m[1].replace(/\./g, ""));
      expectNum(q, dividend % Number(m[2]));
      return true;
    }
    case "g4AreaRectSquare": {
      if (!expectAreaPrompt(q)) fail(q, "bad area prompt");
      return true;
    }
    case "g4AreaUnits": {
      m = p.match(/^Koliko (\S+) ima (\d+) (\S+)\?$/);
      if (!m) fail(q, "bad area-unit prompt");
      const sizes: Record<string, number> = {
        "km²": 1_000_000,
        ha: 10_000,
        ar: 100,
        ari: 100,
        "m²": 1,
        "dm²": 0.01,
        "cm²": 0.0001,
        "mm²": 0.000001,
      };
      const small = sizes[m[1]];
      const big = sizes[m[3]];
      if (small === undefined || big === undefined) fail(q, `unknown area unit ${m[1]} / ${m[3]}`);
      // Every area unit must belong to the same dimension; the map values above are in m².
      expectNum(q, Number(m[2]) * (big / small), "close");
      return true;
    }
    case "g4CubeCuboidSurface": {
      if ((m = p.match(/^Kocka ima ivicu (\d+) cm\. Kolika je njena površina u cm²\?$/))) {
        expectNum(q, 6 * Number(m[1]) ** 2);
        return true;
      }
      if ((m = p.match(/^Kvadar ima dimenzije (\d+) cm, (\d+) cm i (\d+) cm\. Kolika je njegova površina u cm²\?$/))) {
        const a = Number(m[1]);
        const b = Number(m[2]);
        const c = Number(m[3]);
        expectNum(q, 2 * (a * b + a * c + b * c));
        return true;
      }
      fail(q, "bad cube/cuboid surface prompt");
      return true;
    }
    case "g4VolumeCubeCuboid": {
      if (!expectVolumePrompt(q)) fail(q, "bad volume prompt");
      return true;
    }
    case "g4VolumeUnits": {
      m = p.match(/^Koliko (cm³|dm³|mm³|litara|mililitara) ima (\d+) (.+)\?$/);
      if (!m) fail(q, "bad volume-unit prompt");
      const smallSize: Record<string, number> = { "cm³": 1, "dm³": 1000, "mm³": 0.001, litara: 1000, mililitara: 1 };
      const small = smallSize[m[1]];
      const bigText = m[3];
      let big: number;
      if (bigText.startsWith("dm³")) big = 1000;
      else if (bigText.startsWith("m³")) big = 1_000_000;
      else if (bigText.startsWith("cm³")) big = 1;
      else if (bigText.startsWith("l")) big = 1000;
      else fail(q, `unknown big volume unit: ${bigText}`);
      expectNum(q, Number(m[2]) * (big / small), "close");
      return true;
    }
    case "g4ChartScale": {
      if ((m = p.match(/^U stubičastom dijagramu jedan kvadratić predstavlja (\d+) učenika\. Koliko učenika predstavlja (\d+) kvadratića\?$/))) {
        expectNum(q, Number(m[1]) * Number(m[2]));
        return true;
      }
      if ((m = p.match(/^U stubičastom dijagramu jedan kvadratić predstavlja (\d+) učenika\. Koliko kvadratića predstavlja (\d+) učenika\?$/))) {
        expectNum(q, Number(m[2]) / Number(m[1]));
        return true;
      }
      fail(q, "bad chart scale prompt");
      return true;
    }
    case "g4ChartRange": {
      m = p.match(/^Na takmičenju su učenici osvojili: (.+) poena\. (Koliki je raspon \(najveća − najmanja vrednost\)\?|Koliko poena su ukupno osvojili svi učenici\?)$/);
      if (!m) fail(q, "bad chart prompt");
      const values = [...m[1].matchAll(/[\p{L}]+ (\d+)/gu)].map((x) => Number(x[1]));
      expect(values.length).toBe(4);
      if (m[2].startsWith("Koliki je raspon")) {
        expectNum(q, Math.max(...values) - Math.min(...values));
      } else {
        expectNum(q, values.reduce((sum, value) => sum + value, 0));
      }
      return true;
    }
    default:
      return false;
  }
}
