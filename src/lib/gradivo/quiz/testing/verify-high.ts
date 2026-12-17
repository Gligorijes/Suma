import { expect } from "vitest";
import { parseFraction } from "@/lib/engine/fractions";
import type { Question } from "@/lib/engine/types";
import {
  expectFracAnswer,
  expectIneqAnswer,
  expectLinearEquationAnswer,
  expectNum,
  expectPolyAnswer,
  fail,
  isPrimeOracle,
  isSquareFree,
  normFrac,
  parenFactors,
  parseIneqAnswer,
  parsePairAnswer,
  parsePoly,
  polyAdd,
  polyMap,
  polyMul,
  round2,
  solveAbsEquation,
  solveLinearSystemSystem,
  systemSolutionKind,
  type Poly,
} from "./oracle";

/** Oracles for grades 7–8. Returns false when the template belongs to another verifier. */

const PI = 3.14;

function expectDecimal(q: Question, expected: number): void {
  expectNum(q, round2(expected), "close");
}

function polyMapKey(poly: Poly): string {
  return [...poly.entries()]
    .filter(([, coef]) => coef !== 0)
    .sort((a, b) => a[0] - b[0])
    .map(([power, coef]) => `${power}:${coef}`)
    .join(",");
}

export function verifyHigh(q: Question): boolean {
  const p = q.prompt;
  const t = q.templateId;
  let m: RegExpMatchArray | null;

  switch (t) {
    /* ------------------------------ Grade 7 ------------------------------ */
    case "g7SquareRoot": {
      m = p.match(/^Koliko je √(\d+)\?$/);
      if (!m) fail(q, "bad square root prompt");
      const got = parseFraction(q.answer);
      if (!got) fail(q, "square root answer is not numeric");
      const value = got.n / got.d;
      expect(value).toBeGreaterThanOrEqual(0);
      expect(Number.isInteger(value)).toBe(true);
      expect(value * value).toBe(Number(m[1]));
      return true;
    }
    case "g7SquareRational": {
      m = p.match(/^Izračunaj: \((\d+)\/(\d+)\)²\.$/);
      if (!m) fail(q, "bad rational square prompt");
      expectFracAnswer(q, normFrac(Number(m[1]) ** 2, Number(m[2]) ** 2));
      return true;
    }
    case "g7SimplifyRoot": {
      m = p.match(/^Uprosti koren: √(\d+)\.$/);
      if (!m) fail(q, "bad simplify-root prompt");
      const radicand = Number(m[1]);
      const am = q.answer.match(/^(\d+)√(\d+)$/);
      if (!am) fail(q, "simplified root answer should be a√b");
      const k = Number(am[1]);
      const b = Number(am[2]);
      expect(k * k * b).toBe(radicand);
      expect(isSquareFree(b), `${b} must be square-free`).toBe(true);
      return true;
    }
    case "g7MultiplyRoots": {
      m = p.match(/^Koliko je √(\d+) × √(\d+)\?$/);
      if (!m) fail(q, "bad multiply-roots prompt");
      const product = Number(m[1]) * Number(m[2]);
      const expected = Math.sqrt(product);
      expect(Number.isInteger(expected)).toBe(true);
      expectNum(q, expected, "close");
      return true;
    }
    case "g7RootAddLike": {
      m = p.match(/^Koliko je (\d+)√(\d+) \+ (\d+)√(\d+)\?$/);
      if (!m) fail(q, "bad like-root prompt");
      expect(m[2]).toBe(m[4]);
      const am = q.answer.match(/^(\d+)√(\d+)$/);
      if (!am) fail(q, "like-root answer should be k√b");
      expect(Number(am[1])).toBe(Number(m[1]) + Number(m[3]));
      expect(Number(am[2])).toBe(Number(m[2]));
      return true;
    }
    case "g7Rationalize": {
      m = p.match(/^Racionalizuj imenilac: (\d+)\/√(\d+)\.$/);
      if (!m) fail(q, "bad rationalize prompt");
      const a = Number(m[1]);
      const b = Number(m[2]);
      const am = q.answer.match(/^(\d*)√(\d+)\/(\d+)$/);
      if (!am) fail(q, "rationalized answer should be a√b/b");
      expect(am[1] === "" ? 1 : Number(am[1])).toBe(a);
      expect(Number(am[2])).toBe(b);
      expect(Number(am[3])).toBe(b);
      return true;
    }
    case "g7PythagorasHypotenuse": {
      m = p.match(/^Katete pravouglog trougla su (\d+) cm i (\d+) cm\. Kolika je hipotenuza\?$/);
      if (!m) fail(q, "bad hypotenuse prompt");
      const expected = Math.sqrt(Number(m[1]) ** 2 + Number(m[2]) ** 2);
      expect(Number.isInteger(expected)).toBe(true);
      expectNum(q, expected, "close");
      return true;
    }
    case "g7PythagorasLeg": {
      m = p.match(/^Hipotenuza pravouglog trougla je (\d+) cm, a jedna kateta (\d+) cm\. Kolika je druga kateta\?$/);
      if (!m) fail(q, "bad leg prompt");
      const c = Number(m[1]);
      const known = Number(m[2]);
      const expected = Math.sqrt(c * c - known * known);
      expect(Number.isInteger(expected)).toBe(true);
      expectNum(q, expected, "close");
      return true;
    }
    case "g7PythagorasRectDiagonal": {
      m = p.match(/^Pravougaonik ima stranice (\d+) cm i (\d+) cm\. Kolika je dužina njegove dijagonale\?$/);
      if (!m) fail(q, "bad rectangle diagonal prompt");
      const expected = Math.sqrt(Number(m[1]) ** 2 + Number(m[2]) ** 2);
      expect(Number.isInteger(expected)).toBe(true);
      expectNum(q, expected, "close");
      return true;
    }
    case "g7DistancePoints": {
      m = p.match(
        /^Koliko je rastojanje između tačaka A\(([−-]?\d+), ([−-]?\d+)\) i B\(([−-]?\d+), ([−-]?\d+)\)\?$/,
      );
      if (!m) fail(q, "bad distance prompt");
      const [x1, y1, x2, y2] = [m[1], m[2], m[3], m[4]].map((value) => Number(value.replace(/−/g, "-")));
      const expected = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
      expect(Number.isInteger(expected)).toBe(true);
      expectNum(q, expected, "close");
      return true;
    }
    case "g7DistanceAxis": {
      if (
        (m = p.match(
          /^Tačke A\(([−-]?\d+), ([−-]?\d+)\) i B\(([−-]?\d+), ([−-]?\d+)\) leže na istoj (horizontalnoj|vertikalnoj) pravoj\. Koliko je njihovo rastojanje\?$/,
        ))
      ) {
        const [x1, y1, x2, y2] = [m[1], m[2], m[3], m[4]].map((value) => Number(value.replace(/−/g, "-")));
        if (m[5] === "horizontalnoj") {
          expect(y1).toBe(y2);
          expectNum(q, Math.abs(x2 - x1));
        } else {
          expect(x1).toBe(x2);
          expectNum(q, Math.abs(y2 - y1));
        }
        return true;
      }
      if ((m = p.match(/^Koliko je rastojanje tačke A\(([−-]?\d+), ([−-]?\d+)\) od koordinatnog početka O\(0, 0\)\?$/))) {
        const x = Number(m[1].replace(/−/g, "-"));
        const y = Number(m[2].replace(/−/g, "-"));
        const expected = Math.sqrt(x * x + y * y);
        expect(Number.isInteger(expected)).toBe(true);
        expectNum(q, expected, "close");
        return true;
      }
      fail(q, "bad distance-axis prompt");
      return true;
    }
    case "g7Monom": {
      if ((m = p.match(/^Koliki je koeficijent monoma ([−-]?\d+)x[²³⁴]y[²³]\?$/))) {
        expectNum(q, Number(m[1].replace(/−/g, "-")));
        return true;
      }
      if ((m = p.match(/^Koliki je stepen monoma [−-]?\d+x([²³⁴])y([²³])\?$/))) {
        const exps: Record<string, number> = { "²": 2, "³": 3, "⁴": 4 };
        expectNum(q, exps[m[1]] + exps[m[2]]);
        return true;
      }
      fail(q, "bad monomial prompt");
      return true;
    }
    case "g7PolynomialDegree": {
      m = p.match(/^Koliki je stepen polinoma P\(x\) = (.+)\?$/);
      if (!m) fail(q, "bad polynomial degree prompt");
      const poly = parsePoly(m[1]);
      const degree = Math.max(...poly.keys());
      expectNum(q, degree);
      return true;
    }
    case "g7AddSubPolynomials": {
      m = p.match(/^(Saberi|Oduzmi) polinome: \((.+)\) ([+−]) \((.+)\)\.$/);
      if (!m) fail(q, "bad polynomial add/sub prompt");
      const a = parsePoly(m[2]);
      const b = parsePoly(m[4]);
      const expected = m[1] === "Saberi" ? polyAdd(a, b) : polyAdd(a, b, -1);
      expectPolyAnswer(q, expected);
      return true;
    }
    case "g7MultiplyMonomialPolynomial": {
      if ((m = p.match(/^Pomnoži: (\d+)x\((.+)\)\.$/))) {
        const inner = parsePoly(m[2]);
        const expected = polyMul(polyMap([0, Number(m[1])]), inner);
        expectPolyAnswer(q, expected);
        return true;
      }
      if ((m = p.match(/^Pomnoži monome: (\d+)x([²³⁴]) × (\d+)x([²³⁴])\.$/))) {
        const mm = m;
        const exps: Record<string, number> = { "²": 2, "³": 3, "⁴": 4 };
        const expectedPower = exps[mm[2]] + exps[mm[4]];
        const expectedCoeff = Number(mm[1]) * Number(mm[3]);
        const expected = polyMap(Array.from({ length: 9 }, (_, i) => (i === expectedPower ? expectedCoeff : 0)));
        expectPolyAnswer(q, expected);
        return true;
      }
      fail(q, "bad monomial-polynomial prompt");
      return true;
    }
    case "g7MultiplyBinomials":
    case "g7DiffSquaresExpand": {
      m = p.match(/^Pomnoži: \((.+)\)\((.+)\)\.$/);
      if (!m) fail(q, "bad binomial product prompt");
      expectPolyAnswer(q, polyMul(parsePoly(m[1]), parsePoly(m[2])));
      return true;
    }
    case "g7SquareOfBinomial": {
      m = p.match(/^Primeni formulu kvadrata binoma: \((.+)\)²\.$/);
      if (!m) fail(q, "bad binomial square prompt");
      const inner = parsePoly(m[1]);
      expectPolyAnswer(q, polyMul(inner, inner));
      return true;
    }
    case "g7FactorOutGcf": {
      m = p.match(/^Izvuci zajednički činilac: (.+)\.$/);
      if (!m) fail(q, "bad GCF prompt");
      const original = parsePoly(m[1]);
      const am = q.answer.match(/^(\d+)x\((.+)\)$/);
      if (!am) fail(q, "GCF answer should look like kx(...)");
      const expanded = polyMul(polyMap([0, Number(am[1])]), parsePoly(am[2]));
      expect(polyMapKey(expanded)).toBe(polyMapKey(original));
      return true;
    }
    case "g7FactorDiffSquares":
    case "g7FactorByGrouping": {
      m = p.match(/^Rastavi (?:na činioce|grupisanjem): (.+)\.$/);
      if (!m) fail(q, "bad factoring prompt");
      const original = parsePoly(m[1]);
      const factors = parenFactors(q.answer);
      expect(factors.length, "answer must have two factors").toBe(2);
      expect(polyMapKey(polyMul(parsePoly(factors[0]), parsePoly(factors[1])))).toBe(polyMapKey(original));
      return true;
    }
    case "g7PolygonAngleSum": {
      m = p.match(/^Koliki je zbir unutrašnjih uglova (\S+)\?$/);
      if (!m) fail(q, "bad polygon angle sum prompt");
      const genitive: Record<string, number> = {
        trougla: 3,
        četvorougla: 4,
        petougla: 5,
        šestougla: 6,
        sedmougla: 7,
        osmougla: 8,
        devetougla: 9,
        desetougla: 10,
        jedanaestougla: 11,
        dvanaestougla: 12,
      };
      expectNum(q, (genitive[m[1]] - 2) * 180);
      return true;
    }
    case "g7PolygonDiagonals": {
      m = p.match(/^Koliko dijagonala ima (\S+)\?$/);
      if (!m) fail(q, "bad polygon diagonals prompt");
      const nominative: Record<string, number> = {
        trougao: 3,
        četvorougao: 4,
        petougao: 5,
        šestougao: 6,
        sedmougao: 7,
        osmougao: 8,
        devetougao: 9,
        desetougao: 10,
        jedanaestougao: 11,
        dvanaestougao: 12,
      };
      const n = nominative[m[1]];
      expectNum(q, (n * (n - 3)) / 2);
      return true;
    }
    case "g7RegularPolygonAngles": {
      m = p.match(/^Koliki je (unutrašnji|centralni|spoljašnji) ugao pravilnog (\S+)\?$/);
      if (!m) fail(q, "bad regular polygon angle prompt");
      const genitive: Record<string, number> = {
        trougla: 3,
        kvadrata: 4,
        petougla: 5,
        šestougla: 6,
        osmougla: 8,
        devetougla: 9,
        desetougla: 10,
        dvanaestougla: 12,
      };
      const n = genitive[m[2]];
      const expected = m[1] === "unutrašnji" ? ((n - 2) * 180) / n : 360 / n;
      expectNum(q, expected, "close");
      return true;
    }
    case "g7CircleCircumference": {
      m = p.match(/^Poluprečnik kruga je (\d+) cm\. Koliki je obim kruga\? \(Koristi π ≈ 3,14\.\)$/);
      if (!m) fail(q, "bad circumference prompt");
      expectDecimal(q, 2 * Number(m[1]) * PI);
      return true;
    }
    case "g7CircleArea": {
      m = p.match(/^Poluprečnik kruga je (\d+) cm\. Kolika je površina kruga\? \(Koristi π ≈ 3,14\.\)$/);
      if (!m) fail(q, "bad circle area prompt");
      expectDecimal(q, Number(m[1]) ** 2 * PI);
      return true;
    }
    case "g7CircleArc": {
      m = p.match(
        /^Poluprečnik kruga je (\d+) cm, a centralni ugao iznosi (\d+)°\. Kolika je dužina kružnog luka\? \(Koristi π ≈ 3,14\.\)$/,
      );
      if (!m) fail(q, "bad arc prompt");
      expectDecimal(q, (Number(m[2]) / 360) * 2 * Number(m[1]) * PI);
      return true;
    }
    case "g7CircleSectorArea": {
      m = p.match(
        /^Poluprečnik kruga je (\d+) cm, a centralni ugao iznosi (\d+)°\. Kolika je površina kružnog isečka\? \(Koristi π ≈ 3,14\.\)$/,
      );
      if (!m) fail(q, "bad sector area prompt");
      expectDecimal(q, (Number(m[2]) / 360) * Number(m[1]) ** 2 * PI);
      return true;
    }
    case "g7CircleRing": {
      m = p.match(
        /^Spoljašnji poluprečnik kružnog prstena je (\d+) cm, a unutrašnji (\d+) cm\. Kolika je površina prstena\? \(Koristi π ≈ 3,14\.\)$/,
      );
      if (!m) fail(q, "bad ring area prompt");
      expectDecimal(q, PI * (Number(m[1]) ** 2 - Number(m[2]) ** 2));
      return true;
    }
    case "g7DirectProportion": {
      if ((m = p.match(/^Data je direktna proporcionalnost y = (\d+)x\. Koliko je y kada je x = (\d+)\?$/))) {
        expectNum(q, Number(m[1]) * Number(m[2]));
        return true;
      }
      if ((m = p.match(/^Data je direktna proporcionalnost y = (\d+)x\. Koliko je x kada je y = (\d+)\?$/))) {
        expectNum(q, Number(m[2]) / Number(m[1]));
        return true;
      }
      if ((m = p.match(/^Veličine x i y su direktno proporcionalne\. Kada je x = (\d+), y = (\d+)\. Koliki je koeficijent k\?$/))) {
        expectNum(q, Number(m[2]) / Number(m[1]));
        return true;
      }
      fail(q, "bad direct proportion prompt");
      return true;
    }
    case "g7InverseProportion": {
      if ((m = p.match(/^Data je obrnuta proporcionalnost y = (\d+)\/x\. Koliko je y kada je x = (\d+)\?$/))) {
        expectNum(q, Number(m[1]) / Number(m[2]));
        return true;
      }
      if ((m = p.match(/^Data je obrnuta proporcionalnost y = (\d+)\/x\. Koliko je x kada je y = (\d+)\?$/))) {
        expectNum(q, Number(m[1]) / Number(m[2]));
        return true;
      }
      if ((m = p.match(/^Veličine x i y su obrnuto proporcionalne\. Kada je x = (\d+), y = (\d+)\. Koliki je koeficijent k\?$/))) {
        expectNum(q, Number(m[1]) * Number(m[2]));
        return true;
      }
      fail(q, "bad inverse proportion prompt");
      return true;
    }
    case "g7PercentOf": {
      m = p.match(/^Koliko je (\d+)% od (\d+)\?$/);
      if (!m) fail(q, "bad percent-of prompt");
      expectNum(q, (Number(m[1]) * Number(m[2])) / 100);
      return true;
    }
    case "g7PercentPart": {
      m = p.match(/^Koliko procenata iznosi (\d+) od (\d+)\?$/);
      if (!m) fail(q, "bad percent-part prompt");
      expectNum(q, (Number(m[1]) / Number(m[2])) * 100);
      return true;
    }
    case "g7PercentBase": {
      m = p.match(/^Ako (\d+)% nekog broja iznosi (\d+), koji je to broj\?$/);
      if (!m) fail(q, "bad percent-base prompt");
      expectNum(q, (Number(m[2]) * 100) / Number(m[1]));
      return true;
    }
    case "g7Discount": {
      m = p.match(/^Cena jakne je (\d+) dinara\. Na sniženju je popust (\d+)%\. Kolika je nova cena\?$/);
      if (!m) fail(q, "bad discount prompt");
      expectNum(q, (Number(m[1]) * (100 - Number(m[2]))) / 100);
      return true;
    }
    case "g7Interest": {
      m = p.match(
        /^Na sumu od (\d+) dinara oročenu na (\d+) godin\w+ uz godišnju kamatnu stopu (\d+)%, kolika je ukupna kamata\?$/,
      );
      if (!m) fail(q, "bad interest prompt");
      expectNum(q, (Number(m[1]) * Number(m[3]) * Number(m[2])) / 100);
      return true;
    }
    case "g7Mean": {
      m = p.match(/^Izračunaj aritmetičku sredinu brojeva: (.+)\.$/);
      if (!m) fail(q, "bad mean prompt");
      const numbers = [...m[1].matchAll(/\d+/g)].map((x) => Number(x[0]));
      const mean = numbers.reduce((sum, value) => sum + value, 0) / numbers.length;
      expect(Number.isInteger(mean)).toBe(true);
      expectNum(q, mean);
      return true;
    }
    case "g7Median": {
      m = p.match(/^Odredi medijanu niza brojeva: (.+)\.$/);
      if (!m) fail(q, "bad median prompt");
      const numbers = [...m[1].matchAll(/\d+/g)].map((x) => Number(x[0])).sort((a, b) => a - b);
      expect(numbers.length % 2).toBe(1);
      expectNum(q, numbers[Math.floor(numbers.length / 2)]);
      return true;
    }
    case "g7Mode": {
      m = p.match(/^Odredi mod niza brojeva: (.+)\.$/);
      if (!m) fail(q, "bad mode prompt");
      const numbers = [...m[1].matchAll(/\d+/g)].map((x) => Number(x[0]));
      const counts = new Map<number, number>();
      for (const value of numbers) counts.set(value, (counts.get(value) ?? 0) + 1);
      const maxCount = Math.max(...counts.values());
      const modes = [...counts.entries()].filter(([, count]) => count === maxCount).map(([value]) => value);
      expect(modes).toHaveLength(1);
      expectNum(q, modes[0]);
      return true;
    }
    case "g7Probability": {
      if ((m = p.match(/^Baca se standardna kockica\. Kolika je verovatnoća da (.+)\?$/))) {
        const events: Record<string, (x: number) => boolean> = {
          "padne broj veći od 4": (x) => x > 4,
          "padne paran broj": (x) => x % 2 === 0,
          "padne neparan broj": (x) => x % 2 === 1,
          "padne prost broj": (x) => isPrimeOracle(x),
          "padne broj deljiv sa 3": (x) => x % 3 === 0,
          "padne broj manji od 3": (x) => x < 3,
          "padne broj 6": (x) => x === 6,
          "padne broj veći od 1": (x) => x > 1,
          "padne broj 2 ili 3": (x) => x === 2 || x === 3,
        };
        const predicate = events[m[1]];
        if (!predicate) fail(q, `unknown die event: ${m[1]}`);
        const favorable = [1, 2, 3, 4, 5, 6].filter(predicate).length;
        expectFracAnswer(q, normFrac(favorable, 6));
        return true;
      }
      if (
        (m = p.match(
          /^U kutiji je (\d+) crvenih i (\d+) plavih kuglica\. Ako nasumice izvučemo jednu kuglicu, kolika je verovatnoća da bude (crvena|plava)\?$/,
        ))
      ) {
        const red = Number(m[1]);
        const blue = Number(m[2]);
        const favorable = m[3] === "crvena" ? red : blue;
        expectFracAnswer(q, normFrac(favorable, red + blue));
        return true;
      }
      fail(q, "bad probability prompt");
      return true;
    }

    /* ------------------------------ Grade 8 ------------------------------ */
    case "g8SimilarityScale": {
      if (
        (m = p.match(
          /^Dva slična trougla imaju koeficijent sličnosti k = (\d+)\. Odgovarajuća stranica manjeg trougla je (\d+) cm\. Kolika je odgovarajuća stranica većeg trougla\?$/,
        ))
      ) {
        expectNum(q, Number(m[1]) * Number(m[2]));
        return true;
      }
      if (
        (m = p.match(
          /^Dva slična trougla imaju koeficijent sličnosti k = (\d+)\. Obim manjeg trougla je (\d+) cm\. Koliki je obim većeg trougla\?$/,
        ))
      ) {
        expectNum(q, Number(m[1]) * Number(m[2]));
        return true;
      }
      if (
        (m = p.match(
          /^Dva slična trougla imaju koeficijent sličnosti k = (\d+)\. Površina manjeg trougla je (\d+) cm²\. Kolika je površina većeg trougla\?$/,
        ))
      ) {
        expectNum(q, Number(m[1]) ** 2 * Number(m[2]));
        return true;
      }
      fail(q, "bad similarity-scale prompt");
      return true;
    }
    case "g8Tales": {
      m = p.match(/OA = (\d+) cm, AB = (\d+) cm i OC = (\d+) cm, koliko je CD\?$/);
      if (!m) fail(q, "bad Tales prompt");
      const expected = (Number(m[2]) * Number(m[3])) / Number(m[1]);
      expect(Number.isInteger(expected)).toBe(true);
      expectNum(q, expected);
      return true;
    }
    case "g8SimilarTrianglesSide": {
      m = p.match(
        /^Dva slična trougla imaju odgovarajuće stranice (\d+) cm i (\d+) cm\. Ako odgovarajuća stranica manjeg trougla iznosi (\d+) cm, kolika je odgovarajuća stranica većeg trougla\?$/,
      );
      if (!m) fail(q, "bad similar triangles prompt");
      const small = Number(m[1]);
      const big = Number(m[2]);
      const other = Number(m[3]);
      expect(big).toBeGreaterThan(small);
      const expected = (other * big) / small;
      expect(Number.isInteger(expected)).toBe(true);
      expectNum(q, expected);
      return true;
    }
    case "g8EuclidLeg": {
      if ((m = p.match(/projekcija katete a na hipotenuzu je p = (\d+) cm\. Kolika je kateta a\?$/))) {
        m = p.match(/hipotenuza je c = (\d+) cm, a projekcija katete a na hipotenuzu je p = (\d+) cm\. Kolika je kateta a\?$/);
        if (!m) fail(q, "bad Euclid leg prompt");
        const expected = Math.sqrt(Number(m[1]) * Number(m[2]));
        expect(Number.isInteger(expected)).toBe(true);
        expectNum(q, expected, "close");
        return true;
      }
      if ((m = p.match(/hipotenuza je c = (\d+) cm, a projekcija katete b na hipotenuzu je q = (\d+) cm\. Kolika je kateta b\?$/))) {
        const expected = Math.sqrt(Number(m[1]) * Number(m[2]));
        expect(Number.isInteger(expected)).toBe(true);
        expectNum(q, expected, "close");
        return true;
      }
      if ((m = p.match(/kateta a = (\d+) cm, a hipotenuza c = (\d+) cm\. Kolika je projekcija p katete a na hipotenuzu\?$/))) {
        expectNum(q, Number(m[1]) ** 2 / Number(m[2]), "close");
        return true;
      }
      fail(q, "bad Euclid leg prompt");
      return true;
    }
    case "g8EuclidHeight": {
      m = p.match(/odsečke p = (\d+) cm i q = (\d+) cm\. Kolika je visina h\?$/);
      if (!m) fail(q, "bad Euclid height prompt");
      const expected = Math.sqrt(Number(m[1]) * Number(m[2]));
      expect(Number.isInteger(expected)).toBe(true);
      expectNum(q, expected, "close");
      return true;
    }
    case "g8EuclidProjection": {
      if (
        (m = p.match(
          /^U pravouglom trouglu kateta a = (\d+) cm, a njena projekcija na hipotenuzu je p = (\d+) cm\. Kolika je hipotenuza c\?$/,
        ))
      ) {
        expectNum(q, Number(m[1]) ** 2 / Number(m[2]), "close");
        return true;
      }
      if (
        (m = p.match(
          /^Katete pravouglog trougla su a = (\d+) cm i b = (\d+) cm\. Kolika je visina h koja odgovara hipotenuzi\?$/,
        ))
      ) {
        const a = Number(m[1]);
        const b = Number(m[2]);
        const c = Math.sqrt(a * a + b * b);
        expect(Number.isInteger(c)).toBe(true);
        expectNum(q, (a * b) / c, "close");
        return true;
      }
      fail(q, "bad Euclid projection prompt");
      return true;
    }
    case "g8LinearEquationBrackets":
    case "g8LinearEquationFractions": {
      expectLinearEquationAnswer(q);
      return true;
    }
    case "g8LinearEquationAbs": {
      m = p.match(/^Reši jednačinu: \|(.+)\| = (\d+)\.$/);
      if (!m) fail(q, "bad absolute equation prompt");
      const rawRoots = solveAbsEquation(m[1], Number(m[2]));
      for (const value of rawRoots) expect(Math.abs(value - Math.round(value))).toBeLessThan(1e-9);
      const roots = rawRoots.map((value) => Math.round(value));
      const answerNormalized = q.answer.replace(/−/g, "-").trim();
      const am = answerNormalized.match(/^x = (-?\d+) ili x = (-?\d+)$/);
      if (!am) fail(q, "absolute equation answer should list two roots");
      expect(Number(am[1])).toBe(roots[0]);
      expect(Number(am[2])).toBe(roots[1]);
      return true;
    }
    case "g8LinearEquationWord": {
      m = p.match(/^Zbir tri uzastopna prirodna broja je (\d+)\. Koji je najmanji od tih brojeva\?$/);
      if (!m) fail(q, "bad equation word prompt");
      expectNum(q, (Number(m[1]) - 3) / 3);
      return true;
    }
    case "g8LinearInequality": {
      m = p.match(/^Reši nejednačinu: (.+)\.$/);
      if (!m) fail(q, "bad linear inequality prompt");
      expectIneqAnswer(q, m[1]);
      return true;
    }
    case "g8IntervalNotation": {
      if ((m = p.match(/^Koji interval odgovara rešenju nejednačine x (≤|≥|<|>) ([−-]?\d+)\?$/))) {
        const rel = m[1];
        const k = Number(m[2].replace(/−/g, "-"));
        const expected =
          rel === "<"
            ? `(-∞,${k})`
            : rel === "≤"
              ? `(-∞,${k}]`
              : rel === ">"
                ? `(${k},∞)`
                : `[${k},∞)`;
        const answerNormalized = q.answer.replace(/−/g, "-").replace(/\s+/g, "");
        expect(answerNormalized).toBe(expected);
        return true;
      }
      if ((m = p.match(/^Koja nejednačina odgovara intervalu (.+)\?$/))) {
        const iv = m[1].replace(/−/g, "-").replace(/\s+/g, "");
        const im = iv.match(/^([([])(-∞|-?\d+),(-?\d+|∞)([\])])$/);
        if (!im) fail(q, `bad interval in prompt: ${m[1]}`);
        const lower = im[2];
        const upper = im[3];
        let rel: string;
        let k: number;
        if (lower === "-∞" && upper !== "∞") {
          k = Number(upper);
          rel = im[4] === ")" ? "<" : "≤";
        } else if (upper === "∞" && lower !== "-∞") {
          k = Number(lower);
          rel = im[1] === "[" ? "≥" : ">";
        } else {
          fail(q, `unsupported interval: ${m[1]}`);
        }
        const answerNormalized = q.answer.replace(/−/g, "-").replace(/\s+/g, "");
        expect(answerNormalized).toBe(`x${rel}${k}`);
        return true;
      }
      fail(q, "bad interval notation prompt");
      return true;
    }
    case "g8DoubleInequality": {
      m = p.match(
        /^Koliko celih brojeva x zadovoljava dvostruku nejednačinu ([−-]?\d+) (≤|<) (\d+)x \+ (\d+) (≤|<) ([−-]?\d+)\?$/,
      );
      if (!m) fail(q, "bad double inequality prompt");
      const a = Number(m[1].replace(/−/g, "-"));
      const ls = m[2];
      const b = Number(m[3]);
      const c = Number(m[4]);
      const rs = m[5];
      const d = Number(m[6].replace(/−/g, "-"));
      const L = (a - c) / b;
      const U = (d - c) / b;
      expect(Number.isInteger(L)).toBe(true);
      expect(Number.isInteger(U)).toBe(true);
      const minInt = ls === "<" ? L + 1 : L;
      const maxInt = rs === "<" ? U - 1 : U;
      expectNum(q, maxInt - minInt + 1);
      return true;
    }
    case "g8FunctionValue": {
      m = p.match(/^Data je funkcija f\(x\) = (.+)\. Koliko je f\(([−-]?\d+)\)\?$/);
      if (!m) fail(q, "bad function value prompt");
      const poly = parsePoly(m[1]);
      const x = Number(m[2].replace(/−/g, "-"));
      let expected = 0;
      for (const [power, coef] of poly.entries()) expected += coef * x ** power;
      expectNum(q, expected);
      return true;
    }
    case "g8FunctionZero": {
      m = p.match(/^Odredi nulu funkcije f\(x\) = (.+)\.$/);
      if (!m) fail(q, "bad function zero prompt");
      const poly = parsePoly(m[1]);
      const c0 = poly.get(0) ?? 0;
      const c1 = poly.get(1) ?? 0;
      expectNum(q, -c0 / c1, "close");
      return true;
    }
    case "g8FunctionSign": {
      m = p.match(/^Za koje x je y (> 0|< 0) za linearnu funkciju y = (.+)\?$/);
      if (!m) fail(q, "bad function sign prompt");
      const poly = parsePoly(m[2]);
      const c0 = poly.get(0) ?? 0;
      const c1 = poly.get(1) ?? 0;
      const zero = -c0 / c1;
      const expectedRel = m[1] === "> 0" ? (c1 > 0 ? ">" : "<") : c1 > 0 ? "<" : ">";
      const ans = parseIneqAnswer(q.answer);
      expect(ans.rel).toBe(expectedRel);
      expect(ans.value).toBeCloseTo(zero, 6);
      // Sanity check: pick a point on each side of the zero and evaluate the sign.
      const testX = expectedRel === ">" ? zero + 1 : zero - 1;
      expect(c1 * testX + c0 > 0).toBe(m[1] === "> 0");
      return true;
    }
    case "g8SystemChoice":
    case "g8SystemElimination": {
      m = p.match(/^Reši sistem jednačina: (.+), (.+)\.$/);
      if (!m) fail(q, "bad system prompt");
      const solved = solveLinearSystemSystem(m[1], m[2]);
      const got = parsePairAnswer(q.answer);
      expect(got.x).toBeCloseTo(solved.x, 6);
      expect(got.y).toBeCloseTo(solved.y, 6);
      return true;
    }
    case "g8SystemXInput": {
      m = p.match(/^Za sistem jednačina (.+), (.+), koliko je x\?$/);
      if (!m) fail(q, "bad system-x prompt");
      const solved = solveLinearSystemSystem(m[1], m[2]);
      expectNum(q, solved.x, "close");
      return true;
    }
    case "g8SystemWord": {
      m = p.match(/^Zbir dva broja je (\d+), a njihova razlika je (\d+)\. Koji je veći broj\?$/);
      if (!m) fail(q, "bad system word prompt");
      expectNum(q, (Number(m[1]) + Number(m[2])) / 2);
      return true;
    }
    case "g8SystemSolutionCount": {
      m = p.match(/^Koliko rešenja ima sistem jednačina: (.+), (.+)\?$/);
      if (!m) fail(q, "bad solution count prompt");
      const kind = systemSolutionKind(m[1], m[2]);
      const expectedText =
        kind === "unique" ? "Jedno rešenje" : kind === "none" ? "Nijedno rešenje" : "Beskonačno mnogo rešenja";
      expect(q.answer).toBe(expectedText);
      return true;
    }
    case "g8SystemWordProblem": {
      m = p.match(
        /^Prodato je ukupno (\d+) ulaznica za predstavu\. Odrasla karta košta 300 dinara, a dečja 200 dinara\. Ukupno je uplaćeno (\d+) dinara\. Koliko je prodato dečjih karata\?$/,
      );
      if (!m) fail(q, "bad ticket word problem prompt");
      const total = Number(m[1]);
      const revenue = Number(m[2]);
      const kids = (300 * total - revenue) / 100;
      expect(Number.isInteger(kids)).toBe(true);
      expectNum(q, kids);
      return true;
    }
    case "g8PrismVolume": {
      if ((m = p.match(/^Pravilna četvorostrana prizma ima ivicu osnove (\d+) cm i visinu (\d+) cm\. Kolika je njena zapremina u cm³\?$/))) {
        expectNum(q, Number(m[1]) ** 2 * Number(m[2]));
        return true;
      }
      if ((m = p.match(/^Pravougaona prizma ima osnovicu dimenzija (\d+) cm × (\d+) cm i visinu (\d+) cm\. Kolika je njena zapremina u cm³\?$/))) {
        expectNum(q, Number(m[1]) * Number(m[2]) * Number(m[3]));
        return true;
      }
      if ((m = p.match(/^Trostrana prizma ima osnovicu u obliku pravouglog trougla sa katetama (\d+) cm i (\d+) cm i visinu (\d+) cm\. Kolika je njena zapremina u cm³\?$/))) {
        expectNum(q, ((Number(m[1]) * Number(m[2])) / 2) * Number(m[3]));
        return true;
      }
      if ((m = p.match(/^Prizma ima površinu osnove B = (\d+) cm² i visinu (\d+) cm\. Kolika je njena zapremina u cm³\?$/))) {
        expectNum(q, Number(m[1]) * Number(m[2]));
        return true;
      }
      fail(q, "bad prism volume prompt");
      return true;
    }
    case "g8PrismSurface": {
      m = p.match(/^Pravilna četvorostrana prizma ima ivicu osnove (\d+) cm i visinu (\d+) cm\. Kolika je njena površina u cm²\?$/);
      if (!m) fail(q, "bad prism surface prompt");
      const a = Number(m[1]);
      const H = Number(m[2]);
      expectNum(q, 2 * a * a + 4 * a * H);
      return true;
    }
    case "g8PrismLateral": {
      m = p.match(/^Pravilna (trostrana|četvorostrana) prizma ima ivicu osnove (\d+) cm i visinu (\d+) cm\. Kolika je površina omotača\?$/);
      if (!m) fail(q, "bad prism lateral prompt");
      const sides = m[1] === "trostrana" ? 3 : 4;
      expectNum(q, sides * Number(m[2]) * Number(m[3]));
      return true;
    }
    case "g8PyramidVolume": {
      m = p.match(/^Pravilna četvorostrana piramida ima ivicu osnove (\d+) cm i visinu (\d+) cm\. Kolika je njena zapremina u cm³\?$/);
      if (!m) fail(q, "bad pyramid volume prompt");
      expectNum(q, (Number(m[1]) ** 2 * Number(m[2])) / 3, "close");
      return true;
    }
    case "g8PyramidLateral": {
      m = p.match(
        /^Pravilna četvorostrana piramida ima ivicu osnove (\d+) cm i apotemu \(visinu bočne strane\) (\d+) cm\. Kolika je površina omotača\?$/,
      );
      if (!m) fail(q, "bad pyramid lateral prompt");
      expectNum(q, 2 * Number(m[1]) * Number(m[2]));
      return true;
    }
    case "g8PyramidApothem": {
      m = p.match(/^Visina pravilne četvorostrane piramide je (\d+) cm, a ivica osnove (\d+) cm\. Kolika je apotema piramide \(visina bočne strane\)\?$/);
      if (!m) fail(q, "bad pyramid apothem prompt");
      const expected = Math.sqrt(Number(m[1]) ** 2 + (Number(m[2]) / 2) ** 2);
      expect(Number.isInteger(expected)).toBe(true);
      expectNum(q, expected, "close");
      return true;
    }
    case "g8CylinderVolume": {
      m = p.match(/^Poluprečnik osnove valjka je (\d+) cm, a visina (\d+) cm\. Kolika je zapremina valjka\? \(Koristi π ≈ 3,14\.\)$/);
      if (!m) fail(q, "bad cylinder volume prompt");
      expectDecimal(q, Number(m[1]) ** 2 * Number(m[2]) * PI);
      return true;
    }
    case "g8CylinderSurface": {
      m = p.match(/^Poluprečnik osnove valjka je (\d+) cm, a visina (\d+) cm\. Kolika je površina valjka\? \(Koristi π ≈ 3,14\.\)$/);
      if (!m) fail(q, "bad cylinder surface prompt");
      const r = Number(m[1]);
      const H = Number(m[2]);
      expectDecimal(q, 2 * r * PI * (r + H));
      return true;
    }
    case "g8CylinderLateral": {
      m = p.match(/^Poluprečnik osnove valjka je (\d+) cm, a visina (\d+) cm\. Kolika je površina omotača valjka\? \(Koristi π ≈ 3,14\.\)$/);
      if (!m) fail(q, "bad cylinder lateral prompt");
      expectDecimal(q, 2 * Number(m[1]) * PI * Number(m[2]));
      return true;
    }
    case "g8ConeVolume": {
      m = p.match(/^Poluprečnik osnove kupe je (\d+) cm, a visina (\d+) cm\. Kolika je zapremina kupe\? \(Koristi π ≈ 3,14\.\)$/);
      if (!m) fail(q, "bad cone volume prompt");
      expectDecimal(q, (Number(m[1]) ** 2 * PI * Number(m[2])) / 3);
      return true;
    }
    case "g8ConeSurface": {
      m = p.match(/^Poluprečnik osnove kupe je (\d+) cm, a izvodnica (\d+) cm\. Kolika je površina kupe\? \(Koristi π ≈ 3,14\.\)$/);
      if (!m) fail(q, "bad cone surface prompt");
      const r = Number(m[1]);
      const s = Number(m[2]);
      expectDecimal(q, r * PI * (r + s));
      return true;
    }
    case "g8ConeGeneratrix": {
      m = p.match(/^Poluprečnik osnove kupe je (\d+) cm, a visina (\d+) cm\. Kolika je izvodnica kupe\?$/);
      if (!m) fail(q, "bad cone generatrix prompt");
      const expected = Math.sqrt(Number(m[1]) ** 2 + Number(m[2]) ** 2);
      expect(Number.isInteger(expected)).toBe(true);
      expectNum(q, expected, "close");
      return true;
    }
    case "g8SphereSurface": {
      m = p.match(/^Poluprečnik lopte je (\d+) cm\. Kolika je površina lopte\? \(Koristi π ≈ 3,14\.\)$/);
      if (!m) fail(q, "bad sphere surface prompt");
      expectDecimal(q, 4 * Number(m[1]) ** 2 * PI);
      return true;
    }
    case "g8SphereVolume": {
      m = p.match(/^Poluprečnik lopte je (\d+) cm\. Kolika je zapremina lopte\? \(Koristi π ≈ 3,14\.\)$/);
      if (!m) fail(q, "bad sphere volume prompt");
      expectDecimal(q, (4 / 3) * Number(m[1]) ** 3 * PI);
      return true;
    }
    case "g8Hemisphere": {
      if ((m = p.match(/^Polulopta ima poluprečnik (\d+) cm\. Kolika je njena površina\? \(Koristi π ≈ 3,14\.\)$/))) {
        expectDecimal(q, 3 * Number(m[1]) ** 2 * PI);
        return true;
      }
      if ((m = p.match(/^Polulopta ima poluprečnik (\d+) cm\. Kolika je njena zapremina\? \(Koristi π ≈ 3,14\.\)$/))) {
        expectDecimal(q, (2 / 3) * Number(m[1]) ** 3 * PI);
        return true;
      }
      fail(q, "bad hemisphere prompt");
      return true;
    }
    default:
      return false;
  }
}
