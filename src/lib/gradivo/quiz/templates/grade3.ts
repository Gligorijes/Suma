import { gcd } from "@/lib/engine/fractions";
import {
  choiceQ,
  fixedChoiceQ,
  inputOrChoice,
  mixedText,
  numberQ,
  poolTemplate,
  quizTemplate,
  srPlural,
} from "../helpers";
import type { GradivoQuizTemplate } from "../types";

/* ------------------------------------------------------------------ */
/* 3. razred — brojevi do 1000, rimski brojevi, računanje, razlomci,   */
/* uglovi, trouglovi, krug, pretvaranje jedinica                       */
/* ------------------------------------------------------------------ */

/* ------------------------- Brojevi do 1000 ------------------------ */

const g3PlaceValue = inputOrChoice("g3PlaceValue", (rng, format) => {
  const mode = rng.int(0, 2);
  if (mode === 0) {
    const n = rng.int(101, 999);
    const answer = Math.floor(n / 100);
    return numberQ(rng, format, {
      prompt: `Koliko stotina ima broj ${n}?`,
      answer,
      distractors: [Math.floor(n / 10) % 10, n % 10, answer + 1, answer - 1, Math.floor(n / 10)],
      explanation: `Broj ${n} = ${answer} ${srPlural(answer, "stotina", "stotine", "stotina")} + ${Math.floor(n / 10) % 10} ${srPlural(Math.floor(n / 10) % 10, "desetica", "desetice", "desetica")} + ${n % 10} ${srPlural(n % 10, "jedinica", "jedinice", "jedinica")}.`,
      steps: [`Rastavi ${n} na stotine, desetice i jedinice.`, `Stotina ima ${answer}: ${n} = ${answer * 100} + ${n % 100}.`],
    });
  }
  if (mode === 1) {
    const hundreds = rng.int(1, 9);
    let tens = rng.int(0, 9);
    while (tens === hundreds) tens = rng.int(0, 9);
    let ones = rng.int(0, 9);
    while (ones === hundreds || ones === tens) ones = rng.int(0, 9);
    const n = hundreds * 100 + tens * 10 + ones;
    const place = rng.pick([100, 10, 1] as const);
    const digit = place === 100 ? hundreds : place === 10 ? tens : ones;
    const answer = digit * place;
    return numberQ(rng, format, {
      prompt: `Koja je vrednost cifre ${digit} u broju ${n}?`,
      answer,
      distractors: [digit, answer + place, answer - place, n % (place * 10), digit * (place === 100 ? 10 : place === 10 ? 10 : 10)],
      explanation: `Cifra ${digit} se u broju ${n} nalazi na mestu ${place === 100 ? "stotina" : place === 10 ? "desetica" : "jedinica"}, pa joj je vrednost ${answer}.`,
      steps: [
        `Rastavi broj: ${n} = ${hundreds * 100} + ${tens * 10} + ${ones}.`,
        `Cifra ${digit} je na mestu ${place === 100 ? "stotina" : place === 10 ? "desetica" : "jedinica"}, pa vredi ${answer}.`,
      ],
    });
  }
  const s = rng.int(1, 9);
  const d = rng.int(0, 9);
  const j = rng.int(0, 9);
  const answer = s * 100 + d * 10 + j;
  const sForm = srPlural(s, "stotinu", "stotine", "stotina");
  const dForm = srPlural(d, "deseticu", "desetice", "desetica");
  const jForm = srPlural(j, "jedinicu", "jedinice", "jedinica");
  return numberQ(rng, format, {
    prompt: `Koji broj ima ${s} ${sForm}, ${d} ${dForm} i ${j} ${jForm}?`,
    answer,
    distractors: [d * 100 + s * 10 + j, answer + 10, answer - 10, answer + 100, answer - 100, answer + 1],
    explanation: `${s} ${sForm} je ${s * 100}, ${d} ${dForm} je ${d * 10}, a ${j} ${jForm} je ${j}. Zajedno: ${s * 100} + ${d * 10} + ${j} = ${answer}.`,
    steps: [`Izračunaj stotine: ${s} × 100 = ${s * 100}.`, `Dodaj desetice: ${s * 100} + ${d * 10} = ${s * 100 + d * 10}.`, `Dodaj jedinice: ${s * 100 + d * 10} + ${j} = ${answer}.`],
  });
});

const g3CompareTo1000 = quizTemplate("g3CompareTo1000", ["choice"], (rng) => {
  const a = rng.int(100, 999);
  const b = rng.chance(0.15) ? a : rng.int(100, 999);
  const symbol = a < b ? "<" : a > b ? ">" : "=";
  return fixedChoiceQ({
    prompt: `Koji znak treba da stoji na mestu ?: ${a} ? ${b}`,
    answer: symbol,
    options: ["<", ">", "="],
    explanation: `Uporedi prvo stotine, zatim desetice i na kraju jedinice: ${a} ${symbol} ${b}.`,
    steps: [
      `Stotine: ${Math.floor(a / 100)} i ${Math.floor(b / 100)}; ako su iste, uporedi desetice, pa jedinice.`,
      `Zato je ${a} ${symbol} ${b}.`,
    ],
  });
});

const g3Rounding = inputOrChoice("g3Rounding", (rng, format) => {
  const toTens = rng.chance(0.5);
  if (toTens) {
    let n = rng.int(101, 989);
    if (n % 10 === 0) n += 1;
    const digit = n % 10;
    const answer = Math.round(n / 10) * 10;
    return numberQ(rng, format, {
      prompt: `Zaokruži broj ${n} na desetice.`,
      answer,
      distractors: [Math.floor(n / 10) * 10, Math.ceil(n / 10) * 10, answer + 10, answer - 10, answer + 1],
      explanation: `Gledamo cifru jedinica: ona je ${digit}. ${digit >= 5 ? "Pošto je 5 ili više, zaokružujemo na veću deseticu." : "Pošto je manja od 5, zaokružujemo na manju deseticu."} Zato je ${n} ≈ ${answer}.`,
      steps: [
        `Posmatraj cifru jedinica broja ${n}: to je ${digit}.`,
        digit >= 5 ? "Cifra je 5 ili veća, pa zaokružujemo naviše." : "Cifra je manja od 5, pa zaokružujemo naniže.",
        `${n} ≈ ${answer}.`,
      ],
    });
  }
  let n = rng.int(101, 989);
  if (n % 100 === 0) n += 37;
  const digit = Math.floor(n / 10) % 10;
  const answer = Math.round(n / 100) * 100;
  return numberQ(rng, format, {
    prompt: `Zaokruži broj ${n} na stotine.`,
    answer,
    distractors: [Math.floor(n / 100) * 100, Math.ceil(n / 100) * 100, answer + 100, answer - 100, answer + 10],
    explanation: `Gledamo cifru desetica: ona je ${digit}. ${digit >= 5 ? "Pošto je 5 ili više, zaokružujemo na veću stotinu." : "Pošto je manja od 5, zaokružujemo na manju stotinu."} Zato je ${n} ≈ ${answer}.`,
    steps: [
      `Posmatraj cifru desetica broja ${n}: to je ${digit}.`,
      digit >= 5 ? "Cifra je 5 ili veća, pa zaokružujemo naviše." : "Cifra je manja od 5, pa zaokružujemo naniže.",
      `${n} ≈ ${answer}.`,
    ],
  });
});

/* -------------------------- Rimski brojevi ------------------------- */

const ROMAN_TABLE: Array<[number, string]> = [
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

function toRoman(value: number): string {
  let remaining = value;
  let out = "";
  for (const [amount, symbol] of ROMAN_TABLE) {
    while (remaining >= amount) {
      out += symbol;
      remaining -= amount;
    }
  }
  return out;
}

const g3RomanToNumber = inputOrChoice("g3RomanToNumber", (rng, format) => {
  const n = rng.chance(0.12) ? rng.pick([2026, 1984, 1492]) : rng.int(2, 1000);
  const roman = toRoman(n);
  return numberQ(rng, format, {
    prompt: `Koji je broj zapisan rimskim brojevima ${roman}?`,
    answer: n,
    distractors: [n + 1, n - 1, n + 10, n - 10, n + 100, n - 100],
    explanation: `Slova čitamo po vrednostima: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Zapis ${roman} predstavlja broj ${n}.`,
    steps: [
      "Ako je manje slovo ispred većeg, oduzimamo ga; inače vrednosti sabiramo.",
      `Pročitaj deo po deo zapisa ${roman} i saberi: ukupno ${n}.`,
    ],
  });
});

const g3NumberToRoman = quizTemplate("g3NumberToRoman", ["choice"], (rng) => {
  const n = rng.chance(0.5) ? rng.int(4, 399) : rng.int(400, 1300);
  const answer = toRoman(n);
  const candidates = [n + 1, n - 1, n + 9, n - 9, n + 10, n - 10, n + 100, n + 500]
    .filter((value) => value > 0 && value <= 3999)
    .map((value) => toRoman(value))
    .filter((value) => value !== answer);
  return choiceQ(rng, {
    prompt: `Kako se zapisuje broj ${n} rimskim brojevima?`,
    answer,
    distractors: [...new Set(candidates)],
    explanation: `Broj ${n} rastavimo na delove i svaki zapišemo rimskim slovima; spojeni zapis je ${answer}.`,
    steps: [
      `Rastavi ${n} na hiljade, stotine, desetice i jedinice.`,
      `Svaki deo zameni rimskim slovima (npr. 9 = IX, 40 = XL, 90 = XC, 400 = CD, 900 = CM). Dobijaš ${answer}.`,
    ],
  });
});

/* --------------------- Sabiranje i oduzimanje --------------------- */

const g3AddSub1000 = inputOrChoice("g3AddSub1000", (rng, format) => {
  const addition = rng.chance(0.5);
  if (addition) {
    const a = rng.int(135, 740);
    const b = rng.int(115, 999 - a);
    const ha = Math.floor(a / 100);
    const ta = Math.floor(a / 10) % 10;
    const oa = a % 10;
    const hb = Math.floor(b / 100);
    const tb = Math.floor(b / 10) % 10;
    const ob = b % 10;
    const onesTotal = oa + ob;
    const c1 = Math.floor(onesTotal / 10);
    const tensTotal = ta + tb + c1;
    const c2 = Math.floor(tensTotal / 10);
    const hundredsTotal = ha + hb + c2;
    const answer = a + b;
    return numberQ(rng, format, {
      prompt: `Koliko je ${a} + ${b}?`,
      answer,
      distractors: [answer + 1, answer - 1, answer + 10, answer - 10, answer + 100, answer - 100],
      explanation: `Saberi jedinice, desetice i stotine, pazeći na prenošenje: ${a} + ${b} = ${answer}. Provera: ${answer} − ${b} = ${a}.`,
      steps: [
        `Rastavi: ${a} = ${ha} S + ${ta} D + ${oa} J, ${b} = ${hb} S + ${tb} D + ${ob} J.`,
        `Jedinice: ${oa} + ${ob} = ${onesTotal}${c1 ? ` → pišemo ${onesTotal % 10}, pamtimo 1 deseticu.` : "."}`,
        `Desetice: ${ta} + ${tb}${c1 ? " + 1" : ""} = ${tensTotal}${c2 ? ` → pišemo ${tensTotal % 10}, pamtimo 1 stotinu.` : "."}`,
        `Stotine: ${ha} + ${hb}${c2 ? " + 1" : ""} = ${hundredsTotal}. Rezultat: ${answer}.`,
      ],
    });
  }
  const a = rng.int(312, 999);
  const b = rng.int(112, a - 111);
  const ha = Math.floor(a / 100);
  const ta = Math.floor(a / 10) % 10;
  const oa = a % 10;
  const hb = Math.floor(b / 100);
  const tb = Math.floor(b / 10) % 10;
  const ob = b % 10;
  const borrow1 = oa < ob ? 1 : 0;
  const ones = oa + borrow1 * 10 - ob;
  const tensRaw = ta - borrow1 - tb;
  const borrow2 = tensRaw < 0 ? 1 : 0;
  const tens = tensRaw + borrow2 * 10;
  const hundreds = ha - borrow2 - hb;
  const answer = a - b;
  return numberQ(rng, format, {
    prompt: `Koliko je ${a} − ${b}?`,
    answer,
    distractors: [answer + 1, answer - 1, answer + 10, answer - 10, answer + 100, answer - 100],
    explanation: `Oduzmi jedinice, desetice i stotine, pazeći na pozajmljivanje: ${a} − ${b} = ${answer}. Provera: ${answer} + ${b} = ${a}.`,
    steps: [
      `Rastavi: ${a} = ${ha} S + ${ta} D + ${oa} J, ${b} = ${hb} S + ${tb} D + ${ob} J.`,
      borrow1
        ? `Jedinice: ${oa} − ${ob} ne može, pa pozajmljujemo 1 deseticu: ${oa + 10} − ${ob} = ${ones}.`
        : `Oduzmi jedinice: ${oa} − ${ob} = ${ones}.`,
      borrow2
        ? `Desetice: ${ta} − ${borrow1} − ${tb} ne može, pa pozajmljujemo 1 stotinu: ${ta - borrow1 + 10} − ${tb} = ${tens}.`
        : `Oduzmi desetice: ${ta} − ${borrow1} − ${tb} = ${tens}.`,
      `Stotine: ${ha} − ${borrow2} − ${hb} = ${hundreds}. Rezultat: ${answer}.`,
    ],
  });
});

const g3AddSub1000Tens = inputOrChoice("g3AddSub1000Tens", (rng, format) => {
  const addition = rng.chance(0.5);
  if (addition) {
    const x = rng.int(12, 65);
    const y = rng.int(11, 99 - x);
    const a = x * 10;
    const b = y * 10;
    const resultTens = x + y;
    const answer = resultTens * 10;
    return numberQ(rng, format, {
      prompt: `Koliko je ${a} + ${b}?`,
      answer,
      distractors: [answer + 10, answer - 10, answer + 100, x * 10 + y, answer + 1, answer - 1],
      explanation: `Saberi desetice: ${x} + ${y} = ${resultTens}, pa je zbir ${resultTens} desetica = ${answer}.`,
      steps: [`${a} je ${x} desetica, a ${b} je ${y} desetica.`, `${x} + ${y} = ${resultTens}, pa je rezultat ${resultTens} desetica = ${answer}.`],
    });
  }
  const x = rng.int(25, 95);
  const y = rng.int(10, x - 10);
  const a = x * 10;
  const b = y * 10;
  const resultTens = x - y;
  const answer = resultTens * 10;
  return numberQ(rng, format, {
    prompt: `Koliko je ${a} − ${b}?`,
    answer,
    distractors: [answer + 10, answer - 10, answer + 100, x * 10 + y, answer + 1, answer - 1],
    explanation: `Oduzmi desetice: ${x} − ${y} = ${resultTens}, pa je razlika ${resultTens} desetica = ${answer}.`,
    steps: [`${a} je ${x} desetica, a ${b} je ${y} desetica.`, `${x} − ${y} = ${resultTens}, pa je rezultat ${resultTens} desetica = ${answer}.`],
  });
});

/* --------------- Množenje i deljenje jednocifrenim ----------------- */

const g3MultiplyByOneDigit = inputOrChoice("g3MultiplyByOneDigit", (rng, format) => {
  const a = rng.int(102, 989);
  const b = rng.int(2, 9);
  const h = Math.floor(a / 100);
  const t = Math.floor(a / 10) % 10;
  const o = a % 10;
  const p1 = o * b;
  const d1 = p1 % 10;
  const carry1 = Math.floor(p1 / 10);
  const p2 = t * b + carry1;
  const d2 = p2 % 10;
  const carry2 = Math.floor(p2 / 10);
  const p3 = h * b + carry2;
  const d3 = p3 % 10;
  const carry3 = Math.floor(p3 / 10);
  const answer = a * b;
  return numberQ(rng, format, {
    prompt: `Koliko je ${a} × ${b}?`,
    answer,
    distractors: [answer + b, answer - b, answer + 10, answer - 10, answer + b * 10, answer - 100],
    explanation: `Pismeno množenje: jedinice, desetice i stotine broja ${a} množiš sa ${b} i prenosiš desetice. Provera: ${answer} ÷ ${b} = ${a}.`,
    steps: [
      `Jedinice: ${o} × ${b} = ${p1} → pišemo ${d1}${carry1 ? `, pamtimo ${carry1}` : ""}.`,
      `Desetice: ${t} × ${b}${carry1 ? ` + ${carry1}` : ""} = ${p2} → pišemo ${d2}${carry2 ? `, pamtimo ${carry2}` : ""}.`,
      `Stotine: ${h} × ${b}${carry2 ? ` + ${carry2}` : ""} = ${p3}${carry3 ? ` → pišemo ${d3}, pamtimo ${carry3}` : ""}.`,
      `Rezultat: ${answer}.`,
    ],
  });
});

const g3DivideByOneDigit = inputOrChoice("g3DivideByOneDigit", (rng, format) => {
  const b = rng.int(2, 9);
  const q = rng.int(102, Math.floor(999 / b));
  const a = b * q;
  const h = Math.floor(a / 100);
  const t = Math.floor(a / 10) % 10;
  const o = a % 10;
  const q1 = Math.floor(h / b);
  const rem1 = h % b;
  const part2 = rem1 * 10 + t;
  const q2 = Math.floor(part2 / b);
  const rem2 = part2 % b;
  const part3 = rem2 * 10 + o;
  const q3 = Math.floor(part3 / b);
  return numberQ(rng, format, {
    prompt: `Koliko je ${a} ÷ ${b}?`,
    answer: q,
    distractors: [q + 1, q - 1, q + 10, q - 10, q * 10, q + 100],
    explanation: `Pismeno deljenje: podeli stotine, spusti desetice, pa jedinice. Provera: ${q} × ${b} = ${a}.`,
    steps: [
      `Stotine: ${h} ÷ ${b} = ${q1}, ostatak ${rem1}.`,
      `Spusti desetice: ${part2} ÷ ${b} = ${q2}, ostatak ${rem2}.`,
      `Spusti jedinice: ${part3} ÷ ${b} = ${q3}, bez ostatka. Rezultat: ${q}.`,
    ],
  });
});

/* ------------------------ Deljenje sa ostatkom --------------------- */

const g3DivisionQuotientRemainder = quizTemplate("g3DivisionQuotientRemainder", ["choice"], (rng) => {
  const divisor = rng.int(4, 9);
  const quotient = rng.int(3, 12);
  const remainder = rng.int(1, divisor - 1);
  const dividend = divisor * quotient + remainder;
  const answer = `${quotient} (r ${remainder})`;
  const wrong = [
    `${quotient + 1} (r ${remainder})`,
    `${quotient} (r 0)`,
    `${quotient} (r ${divisor})`,
    `${quotient + 2} (r ${divisor - remainder})`,
    `${quotient - 1} (r ${divisor - remainder})`,
  ];
  return choiceQ(rng, {
    prompt: `Koliko je ${dividend} ÷ ${divisor} (sa ostatkom)?`,
    answer,
    distractors: wrong,
    explanation: `${divisor} × ${quotient} = ${divisor * quotient}, a ostatak je ${dividend} − ${divisor * quotient} = ${remainder}. Provera: ${divisor} × ${quotient} + ${remainder} = ${dividend}.`,
    steps: [
      `Nađi najveći umnožak broja ${divisor} koji nije veći od ${dividend}: ${divisor} × ${quotient} = ${divisor * quotient}.`,
      `Ostatak je ${dividend} − ${divisor * quotient} = ${remainder}, i manji je od delioca ${divisor}.`,
      `Zato je ${dividend} ÷ ${divisor} = ${quotient} (r ${remainder}).`,
    ],
  });
});

const g3DivisionRemainderInput = inputOrChoice("g3DivisionRemainderInput", (rng, format) => {
  const divisor = rng.int(4, 9);
  const quotient = rng.int(3, 12);
  const remainder = rng.int(1, divisor - 1);
  const dividend = divisor * quotient + remainder;
  const askRemainder = rng.chance(0.5);
  const answer = askRemainder ? remainder : quotient;
  return numberQ(rng, format, {
    prompt: askRemainder
      ? `Koliki je ostatak pri deljenju broja ${dividend} sa ${divisor}?`
      : `Koliki je količnik pri deljenju broja ${dividend} sa ${divisor}?`,
    answer,
    distractors: askRemainder
      ? [quotient, remainder + 1, remainder - 1, divisor - remainder, divisor]
      : [quotient + 1, quotient - 1, quotient + 2, remainder, divisor],
    explanation: `Podeli ${dividend} sa ${divisor}: ${divisor} × ${quotient} = ${divisor * quotient}, ostatak je ${remainder}. Količnik je ${quotient}, ostatak ${remainder}.`,
    steps: [
      `Nađi umnožak: ${divisor} × ${quotient} = ${divisor * quotient}.`,
      `Ostatak je ${dividend} − ${divisor * quotient} = ${remainder} (manji od ${divisor}).`,
      `Dakle, količnik je ${quotient}, a ostatak ${remainder}.`,
    ],
  });
});

const g3FindDividend = inputOrChoice("g3FindDividend", (rng, format) => {
  const divisor = rng.int(3, 9);
  const quotient = rng.int(3, 12);
  const remainder = rng.int(0, divisor - 1);
  const answer = divisor * quotient + remainder;
  return numberQ(rng, format, {
    prompt: `Delilac je ${divisor}, količnik je ${quotient}, a ostatak je ${remainder}. Koji je deljenik?`,
    answer,
    distractors: [divisor * quotient - remainder, divisor * quotient, divisor * (quotient + 1) + remainder, answer + divisor, answer - divisor],
    explanation: `Deljenik = delilac × količnik + ostatak = ${divisor} × ${quotient} + ${remainder} = ${divisor * quotient} + ${remainder} = ${answer}.`,
    steps: [
      "Zapiši vezu: deljenik = delilac × količnik + ostatak.",
      `Izračunaj: ${divisor} × ${quotient} = ${divisor * quotient}, zatim ${divisor * quotient} + ${remainder} = ${answer}.`,
    ],
  });
});

/* -------------------- Jednačine i nejednačine --------------------- */

const g3EquationMulDiv = inputOrChoice("g3EquationMulDiv", (rng, format) => {
  const mode = rng.int(0, 2);
  if (mode === 0) {
    const a = rng.int(2, 9);
    const answer = rng.int(2, 12);
    const b = a * answer;
    return numberQ(rng, format, {
      prompt: `Reši jednačinu: ${a} × x = ${b}. Koliko je x?`,
      answer,
      distractors: [b + a, answer + 1, answer - 1, answer + 2, b - a],
      explanation: `Nepoznati činilac je količnik: x = ${b} ÷ ${a} = ${answer}.`,
      steps: [`${a} × x = ${b}`, `x = ${b} ÷ ${a}`, `x = ${answer}. Provera: ${a} × ${answer} = ${b}.`],
    });
  }
  if (mode === 1) {
    const a = rng.int(2, 9);
    const b = rng.int(2, 12);
    const answer = a * b;
    return numberQ(rng, format, {
      prompt: `Reši jednačinu: x ÷ ${a} = ${b}. Koliko je x?`,
      answer,
      distractors: [a + b, b - a, answer + a, answer - a, answer + 1],
      explanation: `Nepoznati deljenik je proizvod: x = ${b} × ${a} = ${answer}.`,
      steps: [`x ÷ ${a} = ${b}`, `x = ${b} × ${a}`, `x = ${answer}. Provera: ${answer} ÷ ${a} = ${b}.`],
    });
  }
  const answer = rng.int(2, 9);
  const b = rng.int(2, 12);
  const a = answer * b;
  return numberQ(rng, format, {
    prompt: `Reši jednačinu: ${a} ÷ x = ${b}. Koliko je x?`,
    answer,
    distractors: [a + b, a - b, a * b, answer + 1, answer - 1],
    explanation: `Nepoznati delilac je količnik: x = ${a} ÷ ${b} = ${answer}.`,
    steps: [`${a} ÷ x = ${b}`, `x = ${a} ÷ ${b}`, `x = ${answer}. Provera: ${a} ÷ ${answer} = ${b}.`],
  });
});

const g3EquationTwoStep = inputOrChoice("g3EquationTwoStep", (rng, format) => {
  const a = rng.int(2, 6);
  const x = rng.int(2, 9);
  const b = rng.int(2, 15);
  const plus = rng.chance(0.5);
  const c = plus ? a * x + b : a * x - b;
  if (c <= 0) {
    return g3EquationTwoStepPlus(rng, format);
  }
  const after = plus ? c - b : c + b;
  return numberQ(rng, format, {
    prompt: `Reši jednačinu: ${a} × x ${plus ? "+" : "−"} ${b} = ${c}. Koliko je x?`,
    answer: x,
    distractors: [x + 1, x - 1, x + 2, after, c - x],
    explanation: plus
      ? `Prvo oduzmi ${b}: ${a} × x = ${after}, zatim podeli sa ${a}: x = ${after} ÷ ${a} = ${x}.`
      : `Prvo dodaj ${b}: ${a} × x = ${after}, zatim podeli sa ${a}: x = ${after} ÷ ${a} = ${x}.`,
    steps: [
      plus
        ? `Oduzmi ${b} od obe strane: ${a} × x = ${c} − ${b} = ${after}.`
        : `Dodaj ${b} na obe strane: ${a} × x = ${c} + ${b} = ${after}.`,
      `Podeli sa ${a}: x = ${after} ÷ ${a} = ${x}.`,
      `Provera: ${a} × ${x} ${plus ? "+" : "−"} ${b} = ${c}.`,
    ],
  });
});

function g3EquationTwoStepPlus(
  rng: Parameters<typeof numberQ>[0],
  format: Parameters<typeof numberQ>[1],
) {
  const a = 4;
  const x = 7;
  const b = 5;
  const c = a * x + b;
  return numberQ(rng, format, {
    prompt: `Reši jednačinu: ${a} × x + ${b} = ${c}. Koliko je x?`,
    answer: x,
    distractors: [x + 1, x - 1, x + 2, c - b, c - x],
    explanation: `Prvo oduzmi ${b}: ${a} × x = ${c - b}, zatim podeli sa ${a}: x = ${(c - b) / a}.`,
    steps: [`Oduzmi ${b}: ${a} × x = ${c - b}.`, `Podeli sa ${a}: x = ${(c - b) / a}.`],
  });
}

const g3InequalityMul = inputOrChoice("g3InequalityMul", (rng, format) => {
  const a = rng.int(2, 7);
  const k = rng.int(4, 9);
  const largest = rng.chance(0.5);
  if (largest) {
    const answer = k - 1;
    return numberQ(rng, format, {
      prompt: `Koji je najveći prirodan broj x za koji važi ${a} × x < ${a * k}?`,
      answer,
      distractors: [k, k + 1, answer + 1, answer - 1, a],
      explanation: `Podeli obe strane sa ${a}: x < ${k}. Najveći prirodan broj manji od ${k} je ${answer}.`,
      steps: [`${a} × x < ${a * k} → x < ${k}.`, `Najveći prirodan broj manji od ${k} je ${answer}.`],
    });
  }
  const answer = k + 1;
  return numberQ(rng, format, {
    prompt: `Koji je najmanji prirodan broj x za koji važi ${a} × x > ${a * k}?`,
    answer,
    distractors: [k, k - 1, answer + 1, answer + 2, a],
    explanation: `Podeli obe strane sa ${a}: x > ${k}. Najmanji prirodan broj veći od ${k} je ${answer}.`,
    steps: [`${a} × x > ${a * k} → x > ${k}.`, `Najmanji prirodan broj veći od ${k} je ${answer}.`],
  });
});

/* ----------------------------- Razlomci ---------------------------- */

const g3FractionOfAmount = inputOrChoice("g3FractionOfAmount", (rng, format) => {
  const den = rng.pick([2, 3, 4, 5, 6, 8, 10]);
  const num = rng.int(1, den - 1);
  const unit = rng.int(2, 9);
  const amount = den * unit;
  const answer = num * unit;
  return numberQ(rng, format, {
    prompt: `Koliko je ${num}/${den} od ${amount}?`,
    answer,
    distractors: [unit, answer + num, answer - num, amount - answer, num * den],
    explanation: `Deo od broja računamo u dva koraka: podeli broj imeniocem, pa pomnoži brojiocem. ${amount} ÷ ${den} = ${unit}, a ${num} × ${unit} = ${answer}.`,
    steps: [
      `Podeli ${amount} na ${den} jednakih delova: ${amount} ÷ ${den} = ${unit}.`,
      `Uzmi ${num} ${srPlural(num, "deo", "dela", "delova")}: ${num} × ${unit} = ${answer}.`,
    ],
  });
});

const g3CompareFractions = quizTemplate("g3CompareFractions", ["choice"], (rng) => {
  if (rng.chance(0.5)) {
    const d = rng.int(3, 12);
    const n1 = rng.int(1, d - 1);
    let n2 = rng.int(1, d - 1);
    while (n2 === n1) n2 = rng.int(1, d - 1);
    const bigger = Math.max(n1, n2);
    const smaller = Math.min(n1, n2);
    const answer = `${bigger}/${d}`;
    return choiceQ(rng, {
      prompt: `Koji razlomak je veći: ${n1}/${d} ili ${n2}/${d}?`,
      answer,
      distractors: [`${smaller}/${d}`],
      count: 2,
      explanation: `Razlomci imaju isti imenilac (${d}), pa je veći onaj sa većim brojiocem: ${bigger} > ${smaller}, pa je ${bigger}/${d} veće.`,
      steps: [
        `Imenioci su isti: ${d} i ${d}.`,
        `Uporedi brojioce: ${bigger} > ${smaller}, pa je ${bigger}/${d} veće od ${smaller}/${d}.`,
      ],
    });
  }
  const n = rng.int(1, 5);
  const d1 = rng.int(2, 12);
  let d2 = rng.int(2, 12);
  while (d2 === d1) d2 = rng.int(2, 12);
  const smallerDen = Math.min(d1, d2);
  const biggerDen = Math.max(d1, d2);
  const answer = `${n}/${smallerDen}`;
  return choiceQ(rng, {
    prompt: `Koji razlomak je veći: ${n}/${d1} ili ${n}/${d2}?`,
    answer,
    distractors: [`${n}/${biggerDen}`],
    count: 2,
    explanation: `Razlomci imaju isti brojilac (${n}). Što je imenilac manji, delovi su veći, pa je ${n}/${smallerDen} veće od ${n}/${biggerDen}.`,
    steps: [
      `Brojioci su isti: ${n}.`,
      `Manji imenilac znači veće delove: ${smallerDen} < ${biggerDen}, pa je ${n}/${smallerDen} veće.`,
    ],
  });
});

const g3FractionTermsInput = inputOrChoice("g3FractionTermsInput", (rng, format) => {
  const d = rng.int(2, 12);
  const n = rng.int(1, 12);
  const askNumerator = rng.chance(0.5);
  const answer = askNumerator ? n : d;
  return numberQ(rng, format, {
    prompt: askNumerator
      ? `Koji broj je brojilac u razlomku ${n}/${d}?`
      : `Koji broj je imenilac u razlomku ${n}/${d}?`,
    answer,
    distractors: [askNumerator ? d : n, n + d, n + d + 1, Math.abs(n - d), answer + 1],
    explanation: askNumerator
      ? `Brojilac je broj iznad crte, pa je u razlomku ${n}/${d} brojilac ${n}.`
      : `Imenilac je broj ispod crte, pa je u razlomku ${n}/${d} imenilac ${d}.`,
    steps: askNumerator
      ? ["Brojilac je broj iznad crte.", `Iznad crte u razlomku ${n}/${d} piše ${n}, pa je brojilac ${n}.`]
      : ["Imenilac je broj ispod crte.", `Ispod crte u razlomku ${n}/${d} piše ${d}, pa je imenilac ${d}.`],
  });
});

const g3MixedNumber = quizTemplate("g3MixedNumber", ["choice"], (rng) => {
  const d = rng.int(3, 9);
  const w = rng.int(1, 4);
  let r = rng.int(1, d - 1);
  while (gcd(r, d) !== 1) r = rng.int(1, d - 1);
  const n = w * d + r;
  const answer = mixedText(n, d);
  const flipped = d - r === r ? (r === 1 ? 2 : r - 1) : d - r;
  const wrong = [
    `${w + 1} ${r}/${d}`,
    `${w} ${flipped}/${d}`,
    `${w} ${r}/${d + 1}`,
    `${w - 1 < 1 ? w + 2 : w - 1} ${r}/${d}`,
    `${w} ${r + 1 < d ? r + 1 : 1}/${d}`,
  ];
  return choiceQ(rng, {
    prompt: `Koji mešoviti broj je jednak razlomku ${n}/${d}?`,
    answer,
    distractors: wrong,
    explanation: `${n} ÷ ${d} = ${w} i ostatak ${r}. Celi deo je ${w}, a ostatak ${r} pišemo kao razlomak ${r}/${d}: ${answer}.`,
    steps: [
      `Podeli brojilac imeniocem: ${n} ÷ ${d} = ${w}, ostatak ${r}.`,
      `Celi deo je ${w}, a razlomak od ostatka je ${r}/${d}. Zato je ${n}/${d} = ${answer}.`,
    ],
  });
});

/* -------------------------- Ugao i prave --------------------------- */

const g3AngleType = quizTemplate("g3AngleType", ["choice"], (rng) => {
  const kind = rng.int(0, 2);
  const angle = kind === 0 ? rng.int(10, 89) : kind === 1 ? 90 : rng.int(91, 179);
  const answer = kind === 0 ? "oštar" : kind === 1 ? "prav" : "tup";
  return choiceQ(rng, {
    prompt: `Ugao od ${angle}° je…`,
    answer,
    distractors: ["oštar", "prav", "tup"].filter((word) => word !== answer),
    count: 3,
    explanation: "Oštar ugao je manji od 90°, prav je jednak 90°, a tup je veći od 90° (i manji od 180°).",
    steps: ["Uporedi ugao sa pravim uglom (90°).", `${angle}° je ${answer} ugao.`],
  });
});

const g3AngleFacts = poolTemplate("g3AngleFacts", [
  {
    prompt: "Kako se zove ugao od tačno 90°?",
    answer: "prav ugao",
    wrong: ["oštar ugao", "tup ugao", "opružen ugao"],
    explanation: "Ugao od 90° zove se prav ugao.",
    steps: ["Zapamti: 90° je prav ugao.", "Zato se ugao od 90° zove prav ugao."],
  },
  {
    prompt: "Ugao manji od 90° zove se…",
    answer: "oštar ugao",
    wrong: ["prav ugao", "tup ugao", "opružen ugao"],
    explanation: "Svaki ugao manji od 90° je oštar ugao.",
    steps: ["Oštar ugao je „šiljast“ i manji od pravog.", "Zato je ugao manji od 90° oštar."],
  },
  {
    prompt: "Ugao veći od 90° a manji od 180° zove se…",
    answer: "tup ugao",
    wrong: ["oštar ugao", "prav ugao", "opružen ugao"],
    explanation: "Ugao između 90° i 180° zove se tup ugao.",
    steps: ["Tup ugao je „otvoreniji“ od pravog.", "Zato je ugao veći od 90°, a manji od 180°, tup."],
  },
  {
    prompt: "Kako se zovu prave koje se seku pod pravim uglom?",
    answer: "normalne prave",
    wrong: ["paralelne prave", "kose prave", "kružne prave"],
    explanation: "Prave koje se seku pod uglom od 90° zovu se normalne prave i pišemo a ⊥ b.",
    steps: ["Presek im je pod uglom od 90°.", "Zato kažemo da su normalne (upravne)."],
  },
  {
    prompt: "Kako se zovu prave koje se nikada ne seku?",
    answer: "paralelne prave",
    wrong: ["normalne prave", "kose prave", "presečne prave"],
    explanation: "Paralelne prave leže u istoj ravni, stalno su jednako udaljene i nikada se ne seku. Pišemo a ∥ b.",
    steps: ["Prave koje se seku zovu se presečne.", "Prave koje se ne seku zovu se paralelne."],
  },
  {
    prompt: "Kako se zove zajednička tačka dva kraka ugla?",
    answer: "teme ugla",
    wrong: ["krak ugla", "centar kruga", "sredina duži"],
    explanation: "Kraci ugla polaze iz zajedničke tačke koja se zove teme ugla.",
    steps: ["Ugao čine dva kraka koji se spajaju u jednoj tački.", "Ta zajednička tačka je teme ugla."],
  },
  {
    prompt: "Od čega se sastoji ugao?",
    answer: "od temena i dva kraka",
    wrong: ["od dve paralelne prave", "od tri tačke", "od duži i kruga"],
    explanation: "Ugao obrazuju dva kraka koja polaze iz istog temena.",
    steps: ["Ugao ima jednu zajedničku tačku — teme.", "Iz temena polaze dva kraka, pa se ugao sastoji od temena i dva kraka."],
  },
  {
    prompt: "Koliko stepeni ima prav ugao?",
    answer: "90°",
    wrong: ["45°", "180°", "60°"],
    explanation: "Prav ugao ima 90°, a opružen 180°.",
    steps: ["Prav ugao je četvrtina punog kruga (360° ÷ 4).", "Zato prav ugao ima 90°."],
  },
  {
    prompt: "Kako se piše ugao sa temenom O i kracima OA i OB?",
    answer: "∠AOB",
    wrong: ["△AOB", "|AOB|", "⊥AOB"],
    explanation: "Ugao označavamo znakom ∠ i navodimo tačke na kracima: ∠AOB.",
    steps: ["Znak za ugao je ∠.", "Teme je O, a kraci prolaze kroz A i B, pa pišemo ∠AOB."],
  },
  {
    prompt: "Da li se paralelne prave seku?",
    answer: "Ne",
    wrong: ["Da"],
    count: 2,
    explanation: "Paralelne prave se nikada ne seku — stalno su jednako udaljene.",
    steps: ["Paralelne prave imaju isti pravac.", "Zato se one nikada ne seku."],
  },
]);

/* ----------------------------- Trouglovi --------------------------- */

type TriangleKind = "jednakostranični" | "jednakokraki" | "raznostrani";

const TRIANGLE_SETS: Record<TriangleKind, Array<[number, number, number]>> = {
  jednakostranični: [
    [3, 3, 3],
    [4, 4, 4],
    [5, 5, 5],
    [6, 6, 6],
    [7, 7, 7],
    [8, 8, 8],
    [9, 9, 9],
    [10, 10, 10],
  ],
  jednakokraki: [
    [4, 4, 5],
    [3, 3, 5],
    [5, 5, 6],
    [4, 4, 6],
    [5, 5, 7],
    [6, 6, 8],
    [3, 3, 4],
    [7, 7, 5],
    [6, 6, 10],
    [5, 5, 9],
    [8, 8, 4],
  ],
  raznostrani: [
    [3, 4, 5],
    [4, 5, 6],
    [5, 6, 7],
    [3, 5, 6],
    [6, 7, 8],
    [4, 6, 7],
    [5, 7, 9],
    [7, 8, 10],
    [5, 8, 10],
    [4, 7, 9],
  ],
};

const TRIANGLE_KINDS: TriangleKind[] = ["jednakostranični", "jednakokraki", "raznostrani"];

const g3TriangleTypes = quizTemplate("g3TriangleTypes", ["choice"], (rng) => {
  const kind = rng.pick(TRIANGLE_KINDS);
  const [a, b, c] = rng.pick(TRIANGLE_SETS[kind]);
  return choiceQ(rng, {
    prompt: `Trougao ima stranice ${a} cm, ${b} cm i ${c} cm. Koja je to vrsta trougla?`,
    answer: kind,
    distractors: TRIANGLE_KINDS.filter((item) => item !== kind),
    count: 3,
    explanation: `Jednakostranični trougao ima sve tri stranice jednake, jednakokraki dve jednake, a raznostrani sve tri različite. Ovaj trougao je ${kind}.`,
    steps: [
      `Uporedi dužine stranica: ${a} cm, ${b} cm, ${c} cm.`,
      kind === "jednakostranični"
        ? "Sve tri stranice su jednake → jednakostranični trougao."
        : kind === "jednakokraki"
          ? "Dve stranice su jednake, a treća je različita → jednakokraki trougao."
          : "Sve tri stranice su različite → raznostrani trougao.",
    ],
  });
});

const g3TrianglePerimeter = inputOrChoice("g3TrianglePerimeter", (rng, format) => {
  if (rng.chance(0.5)) {
    const a = rng.int(4, 15);
    const answer = 3 * a;
    return numberQ(rng, format, {
      prompt: `Jednakostranični trougao ima stranicu ${a} cm. Koliki je njegov obim?`,
      answer,
      distractors: [a * a, 2 * a, answer + 3, answer - 3, answer + 1],
      explanation: `Jednakostranični trougao ima tri jednake stranice: O = 3 × a = 3 × ${a} = ${answer} cm.`,
      steps: ["Zapiši formulu: O = 3 × a.", `Uvrsti: O = 3 × ${a} = ${answer} cm.`],
    });
  }
  const a = rng.int(4, 14);
  const b = rng.int(4, 14);
  const c = rng.int(Math.abs(a - b) + 1, a + b - 1);
  const answer = a + b + c;
  return numberQ(rng, format, {
    prompt: `Trougao ima stranice ${a} cm, ${b} cm i ${c} cm. Koliki je njegov obim?`,
    answer,
    distractors: [a * b + c, a + b, answer + 1, answer - 1, answer + 2],
    explanation: `Obim trougla je zbir dužina svih stranica: O = ${a} + ${b} + ${c} = ${answer} cm.`,
    steps: [`Saberi prve dve stranice: ${a} + ${b} = ${a + b} cm.`, `Dodaj treću: ${a + b} + ${c} = ${answer} cm.`],
  });
});

const g3TriangleRule = quizTemplate("g3TriangleRule", ["choice"], (rng) => {
  const a = rng.int(2, 9);
  const b = rng.int(a, 10);
  const possible = rng.chance(0.5);
  let c: number;
  if (possible) {
    c = rng.int(b, a + b - 1);
  } else {
    c = rng.int(a + b, a + b + 3);
  }
  const sum = a + b;
  const ok = sum > c;
  const relation = sum > c ? ">" : sum < c ? "<" : "=";
  return choiceQ(rng, {
    prompt: `Da li od duži od ${a} cm, ${b} cm i ${c} cm može da se napravi trougao?`,
    answer: ok ? "Može" : "Ne može",
    distractors: [ok ? "Ne može" : "Može"],
    count: 2,
    explanation: `Za trougao mora da važi da je zbir dve kraće stranice veći od najduže. Ovde je ${a} + ${b} = ${sum} ${relation} ${c}, pa trougao ${ok ? "može" : "ne može"} da se napravi.`,
    steps: [
      "Uporedi zbir dve manje stranice sa najdužom stranicom.",
      `${a} + ${b} = ${sum} ${relation} ${c} → ${ok ? "zbir je veći, pa trougao može da se napravi" : "zbir nije veći, pa trougao ne može da se napravi"}.`,
    ],
  });
});

/* ---------------------------- Krug i kružnica ---------------------- */

const g3CircleRadiusDiameter = inputOrChoice("g3CircleRadiusDiameter", (rng, format) => {
  if (rng.chance(0.5)) {
    const r = rng.int(2, 15);
    const answer = 2 * r;
    return numberQ(rng, format, {
      prompt: `Poluprečnik kružnice je ${r} cm. Koliki je prečnik?`,
      answer,
      distractors: [r, r + 1, r - 1, answer + 2, answer - 2, r * r],
      explanation: `Prečnik je dva puta veći od poluprečnika: d = 2 × r = 2 × ${r} = ${answer} cm.`,
      steps: ["Zapiši: d = 2 × r.", `Uvrsti: d = 2 × ${r} = ${answer} cm.`],
    });
  }
  const r = rng.int(2, 15);
  const d = 2 * r;
  return numberQ(rng, format, {
    prompt: `Prečnik kružnice je ${d} cm. Koliki je poluprečnik?`,
    answer: r,
    distractors: [d * 2, r + 1, r - 1, d - 2, r + 2],
    explanation: `Poluprečnik je polovina prečnika: r = d ÷ 2 = ${d} ÷ 2 = ${r} cm.`,
    steps: ["Zapiši: r = d ÷ 2.", `Uvrsti: r = ${d} ÷ 2 = ${r} cm.`],
  });
});

const g3CircleFacts = poolTemplate("g3CircleFacts", [
  {
    prompt: "Šta je kružnica?",
    answer: "linija čije su sve tačke jednako udaljene od centra",
    wrong: ["kružnica zajedno sa unutrašnjošću", "najduža tetiva", "duž koja spaja centar i tačku na kružnici"],
    explanation: "Kružnica je samo linija (zatvorena kriva) čije su sve tačke jednako udaljene od centra.",
    steps: ["Kružnica je linija, a krug je linija zajedno sa unutrašnjošću.", "Zato je kružnica linija čije su sve tačke jednako udaljene od centra."],
  },
  {
    prompt: "Šta je krug?",
    answer: "kružnica i sve tačke unutar nje",
    wrong: ["samo linija jednako udaljena od centra", "duž između dve tačke kružnice", "samo centar kružnice"],
    explanation: "Krug čine kružnica i sve tačke koje se nalaze unutar nje.",
    steps: ["Kružnica je samo granica.", "Kada toj granici dodamo unutrašnjost, dobijamo krug."],
  },
  {
    prompt: "Kako se zove tačka od koje su sve tačke kružnice jednako udaljene?",
    answer: "centar",
    wrong: ["poluprečnik", "prečnik", "tetiva"],
    explanation: "Ta tačka se zove centar kružnice i obično se obeležava sa O.",
    steps: ["Sve tačke kružnice su jednako udaljene od jedne tačke.", "Ta tačka je centar kružnice."],
  },
  {
    prompt: "Kako se zove duž koja spaja centar i tačku na kružnici?",
    answer: "poluprečnik",
    wrong: ["prečnik", "tetiva", "luk"],
    explanation: "Duž od centra do bilo koje tačke kružnice zove se poluprečnik (r).",
    steps: ["Polazi iz centra i završava se na kružnici.", "Takva duž je poluprečnik."],
  },
  {
    prompt: "Kako se zove najveća tetiva kružnice?",
    answer: "prečnik",
    wrong: ["poluprečnik", "luk", "centar"],
    explanation: "Prečnik prolazi kroz centar i najduža je tetiva; jednak je dvostrukom poluprečniku.",
    steps: ["Tetiva spaja dve tačke kružnice.", "Najduža tetiva prolazi kroz centar i zove se prečnik."],
  },
  {
    prompt: "Prečnik je…",
    answer: "duž koja prolazi kroz centar i spaja dve tačke kružnice",
    wrong: ["duž koja spaja centar i tačku kružnice", "najkraća duž u krugu", "linija koja dodiruje krug"],
    explanation: "Prečnik je tetiva koja prolazi kroz centar; njegova dužina je d = 2 × r.",
    steps: ["Počinje na kružnici, prolazi kroz centar i završava se na suprotnoj strani kružnice.", "Zato je prečnik duž koja prolazi kroz centar i spaja dve tačke kružnice."],
  },
  {
    prompt: "Koliko poluprečnika ima jedan prečnik?",
    answer: "2",
    wrong: ["1", "3", "4"],
    explanation: "Prečnik je jednak dva poluprečnika: d = 2 × r.",
    steps: ["Centar deli prečnik na dva jednaka dela.", "Svaki od tih delova je poluprečnik, pa prečnik ima 2 poluprečnika."],
  },
  {
    prompt: "Čime crtamo kružnicu?",
    answer: "šestarom",
    wrong: ["lenjirom", "trouglom", "šablonom"],
    explanation: "Kružnicu crtamo šestarom: igla je u centru, a olovka na rastojanju poluprečnika.",
    steps: ["Lenjir služi za prave linije.", "Za kružnicu koristimo šestar."],
  },
  {
    prompt: "Koliko je prečnik veći od poluprečnika?",
    answer: "2 puta",
    wrong: ["3 puta", "jednako je", "4 puta"],
    explanation: "Prečnik je dva puta duži od poluprečnika: d = 2 × r.",
    steps: ["Prečnik se sastoji od dva poluprečnika.", "Zato je prečnik 2 puta veći od poluprečnika."],
  },
  {
    prompt: "Da li sve tačke kružnice pripadaju i krugu?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Krug čine kružnica i sve tačke unutar nje, pa svaka tačka kružnice pripada i krugu.",
    steps: ["Krug = kružnica + unutrašnjost.", "Zato sve tačke kružnice pripadaju krugu."],
  },
]);

/* ---------------------- Pretvaranje jedinica ---------------------- */

interface ConvertFact {
  big: [string, string, string];
  small: string;
  factor: number;
}

const CONVERT_FACTS: ConvertFact[] = [
  { big: ["kilometar", "kilometra", "kilometara"], small: "metara", factor: 1000 },
  { big: ["metar", "metra", "metara"], small: "decimetara", factor: 10 },
  { big: ["decimetar", "decimetra", "decimetara"], small: "centimetara", factor: 10 },
  { big: ["centimetar", "centimetra", "centimetara"], small: "milimetara", factor: 10 },
  { big: ["tona", "tone", "tona"], small: "kilograma", factor: 1000 },
  { big: ["kilogram", "kilograma", "kilograma"], small: "grama", factor: 1000 },
  { big: ["litar", "litra", "litara"], small: "decilitara", factor: 10 },
  { big: ["litar", "litra", "litara"], small: "centilitara", factor: 100 },
  { big: ["litar", "litra", "litara"], small: "mililitara", factor: 1000 },
  { big: ["decilitar", "decilitra", "decilitara"], small: "centilitara", factor: 10 },
  { big: ["centilitar", "centilitra", "centilitara"], small: "mililitara", factor: 10 },
  { big: ["dan", "dana", "dana"], small: "sati", factor: 24 },
  { big: ["sat", "sata", "sati"], small: "minuta", factor: 60 },
  { big: ["minut", "minuta", "minuta"], small: "sekundi", factor: 60 },
];

const g3UnitConvert = inputOrChoice("g3UnitConvert", (rng, format) => {
  const fact = rng.pick(CONVERT_FACTS);
  const n = rng.int(2, fact.factor >= 100 ? 5 : 8);
  const answer = n * fact.factor;
  const bigForm = srPlural(n, fact.big[0], fact.big[1], fact.big[2]);
  return numberQ(rng, format, {
    prompt: `Koliko ${fact.small} ima ${n} ${bigForm}?`,
    answer,
    distractors: [
      n * (fact.factor >= 100 ? 10 : 100),
      answer + fact.factor,
      answer - fact.factor,
      answer + 10,
      answer - 10,
    ],
    explanation: `1 ${fact.big[0]} = ${fact.factor} ${fact.small}, pa ${n} ${bigForm} ima ${n} × ${fact.factor} = ${answer} ${fact.small}.`,
    steps: ["Veća jedinica se pretvara u manju množenjem.", `1 ${fact.big[0]} = ${fact.factor} ${fact.small} → ${n} × ${fact.factor} = ${answer}.`],
  });
});

export const grade3Templates: GradivoQuizTemplate[] = [
  g3PlaceValue,
  g3CompareTo1000,
  g3Rounding,
  g3RomanToNumber,
  g3NumberToRoman,
  g3AddSub1000,
  g3AddSub1000Tens,
  g3MultiplyByOneDigit,
  g3DivideByOneDigit,
  g3DivisionQuotientRemainder,
  g3DivisionRemainderInput,
  g3FindDividend,
  g3EquationMulDiv,
  g3EquationTwoStep,
  g3InequalityMul,
  g3FractionOfAmount,
  g3CompareFractions,
  g3FractionTermsInput,
  g3MixedNumber,
  g3AngleType,
  g3AngleFacts,
  g3TriangleTypes,
  g3TrianglePerimeter,
  g3TriangleRule,
  g3CircleRadiusDiameter,
  g3CircleFacts,
  g3UnitConvert,
];
