import {
  fixedChoiceQ,
  inputOrChoice,
  numberQ,
  poolTemplate,
  quizTemplate,
  srPlural,
  thousands,
} from "../helpers";
import type { GradivoQuizTemplate } from "../types";

/* ------------------------------------------------------------------ */
/* 4. razred — višecifreni brojevi, pismene operacije, izrazi, obim,   */
/* površina, kocka i kvadar, zapremina, tabele i dijagrami             */
/* ------------------------------------------------------------------ */

const COLUMN_NAMES = ["jedinice", "desetice", "stotine", "hiljade", "desetice hiljada"];

function additionSteps(a: number, b: number): string[] {
  const steps: string[] = [];
  let carry = 0;
  let x = a;
  let y = b;
  for (let col = 0; col < 4; col++) {
    const da = x % 10;
    const db = y % 10;
    x = Math.floor(x / 10);
    y = Math.floor(y / 10);
    const total = da + db + carry;
    steps.push(
      `${COLUMN_NAMES[col]}: ${da} + ${db}${carry ? ` + ${carry}` : ""} = ${total}${
        total >= 10 ? ` → pišemo ${total % 10}, pamtimo ${Math.floor(total / 10)}` : ` → pišemo ${total}`
      }.`,
    );
    carry = Math.floor(total / 10);
  }
  if (carry > 0) steps.push(`${COLUMN_NAMES[4]}: ${carry} → pišemo ${carry}.`);
  return steps;
}

function subtractionSteps(a: number, b: number, cols: number): string[] {
  const steps: string[] = [];
  let borrow = 0;
  let x = a;
  let y = b;
  for (let col = 0; col < cols; col++) {
    const da = x % 10;
    const db = y % 10;
    x = Math.floor(x / 10);
    y = Math.floor(y / 10);
    const top = da - borrow;
    if (top < db) {
      steps.push(
        `${COLUMN_NAMES[col]}: ${da}${borrow ? " − 1" : ""} − ${db} ne može, pa pozajmljujemo: ${da + 10 - borrow} − ${db} = ${da + 10 - borrow - db}.`,
      );
      borrow = 1;
    } else {
      steps.push(`${COLUMN_NAMES[col]}: ${da}${borrow ? " − 1" : ""} − ${db} = ${top - db}.`);
      borrow = 0;
    }
  }
  return steps;
}

/* ---------------------- Višecifreni brojevi ------------------------ */

const g4PlaceValueBig = inputOrChoice("g4PlaceValueBig", (rng, format) => {
  const t = rng.int(2, 98);
  const h = rng.int(0, 9);
  const d = rng.int(0, 9);
  const o = rng.int(0, 9);
  const answer = t * 1000 + h * 100 + d * 10 + o;
  const tForm = srPlural(t, "hiljadu", "hiljade", "hiljada");
  return numberQ(rng, format, {
    prompt: `Koji broj ima ${t} ${tForm}, ${h} ${srPlural(h, "stotinu", "stotine", "stotina")}, ${d} ${srPlural(d, "deseticu", "desetice", "desetica")} i ${o} ${srPlural(o, "jedinicu", "jedinice", "jedinica")}?`,
    answer,
    distractors: [answer + 1000, answer - 1000, answer + 100, answer - 100, t * 100 + h * 1000 + d * 10 + o, answer + 10],
    explanation: `${t} hiljada = ${thousands(t * 1000)}, ${h} stotina = ${thousands(h * 100)}, ${d} desetica = ${d * 10}, ${o} jedinica = ${o}. Saberi: ${thousands(answer)}.`,
    steps: [
      `Izračunaj hiljade: ${t} × 1000 = ${thousands(t * 1000)}.`,
      `Dodaj stotine, desetice i jedinice: ${thousands(t * 1000)} + ${h * 100} + ${d * 10} + ${o}.`,
      `Rezultat je ${thousands(answer)}.`,
    ],
  });
});

const g4CompareBig = quizTemplate("g4CompareBig", ["choice"], (rng) => {
  const a = rng.int(10_000, 999_999);
  const b = rng.chance(0.15) ? a : rng.int(10_000, 999_999);
  const symbol = a < b ? "<" : a > b ? ">" : "=";
  return fixedChoiceQ({
    prompt: `Koji znak treba da stoji na mestu ?: ${thousands(a)} ? ${thousands(b)}`,
    answer: symbol,
    options: ["<", ">", "="],
    explanation: `Broj sa više cifara je veći; ako imaju isti broj cifara, uporedi ih s leva na desno: ${thousands(a)} ${symbol} ${thousands(b)}.`,
    steps: [
      `Uporedi broj cifara brojeva ${thousands(a)} i ${thousands(b)}.`,
      `Ako je jednak, uporedi cifre od najveće ka najmanjoj: ${thousands(a)} ${symbol} ${thousands(b)}.`,
    ],
  });
});

const g4RoundingBig = inputOrChoice("g4RoundingBig", (rng, format) => {
  const toTenThousands = rng.chance(0.4);
  if (toTenThousands) {
    let n = rng.int(120_000, 989_999);
    if (n % 10_000 === 0) n += 4000;
    const digit = Math.floor(n / 1000) % 10;
    const answer = Math.round(n / 10_000) * 10_000;
    return numberQ(rng, format, {
      prompt: `Zaokruži broj ${thousands(n)} na desetice hiljada.`,
      answer,
      distractors: [Math.floor(n / 10_000) * 10_000, Math.ceil(n / 10_000) * 10_000, answer + 10_000, answer - 10_000, answer + 1000],
      explanation: `Gledamo cifru hiljada: ona je ${digit}. ${digit >= 5 ? "Pošto je 5 ili više, zaokružujemo na veću deseticu hiljada." : "Pošto je manja od 5, zaokružujemo na manju deseticu hiljada."} Zato je ${thousands(n)} ≈ ${thousands(answer)}.`,
      steps: [
        `Posmatraj cifru hiljada broja ${thousands(n)}: to je ${digit}.`,
        digit >= 5 ? "Cifra je 5 ili veća, pa zaokružujemo naviše." : "Cifra je manja od 5, pa zaokružujemo naniže.",
        `${thousands(n)} ≈ ${thousands(answer)}.`,
      ],
    });
  }
  let n = rng.int(12_000, 98_999);
  if (n % 1000 === 0) n += 400;
  const digit = Math.floor(n / 100) % 10;
  const answer = Math.round(n / 1000) * 1000;
  return numberQ(rng, format, {
    prompt: `Zaokruži broj ${thousands(n)} na hiljade.`,
    answer,
    distractors: [Math.floor(n / 1000) * 1000, Math.ceil(n / 1000) * 1000, answer + 1000, answer - 1000, answer + 100],
    explanation: `Gledamo cifru stotina: ona je ${digit}. ${digit >= 5 ? "Pošto je 5 ili više, zaokružujemo na veću hiljadu." : "Pošto je manja od 5, zaokružujemo na manju hiljadu."} Zato je ${thousands(n)} ≈ ${thousands(answer)}.`,
    steps: [
      `Posmatraj cifru stotina broja ${thousands(n)}: to je ${digit}.`,
      digit >= 5 ? "Cifra je 5 ili veća, pa zaokružujemo naviše." : "Cifra je manja od 5, pa zaokružujemo naniže.",
      `${thousands(n)} ≈ ${thousands(answer)}.`,
    ],
  });
});

const g4SetsFacts = poolTemplate("g4SetsFacts", [
  {
    prompt: "Šta je skup N?",
    answer: "skup prirodnih brojeva {1, 2, 3, …}",
    wrong: ["skup brojeva {0, 1, 2, 3, …}", "skup celih brojeva", "skup prostih brojeva"],
    explanation: "N je skup prirodnih brojeva: N = {1, 2, 3, 4, …} i ne sadrži nulu.",
    steps: ["Prirodni brojevi služe za brojanje.", "Zato je N = {1, 2, 3, …}."],
  },
  {
    prompt: "Da li nula pripada skupu N?",
    answer: "Ne",
    wrong: ["Da"],
    count: 2,
    explanation: "Skup prirodnih brojeva N = {1, 2, 3, …} ne sadrži nulu.",
    steps: ["Zapamti: N = {1, 2, 3, …}.", "Nula nije u skupu N, pa je odgovor Ne."],
  },
  {
    prompt: "Da li nula pripada skupu N₀?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "N₀ = {0, 1, 2, 3, …} je skup prirodnih brojeva sa nulom, pa nula pripada skupu N₀.",
    steps: ["N₀ nastaje kada skupu N dodamo nulu.", "Zato 0 ∈ N₀."],
  },
  {
    prompt: "Koji je najmanji prirodan broj?",
    answer: "1",
    wrong: ["0", "2", "−1"],
    explanation: "Prirodni brojevi počinju od 1: N = {1, 2, 3, …}.",
    steps: ["Brojimo 1, 2, 3, 4, …", "Prvi prirodan broj je 1."],
  },
  {
    prompt: "Koji je najmanji broj u skupu N₀?",
    answer: "0",
    wrong: ["1", "2", "−1"],
    explanation: "N₀ = {0, 1, 2, 3, …}, pa je njegov najmanji broj 0.",
    steps: ["Skup N₀ sadrži nulu i sve prirodne brojeve.", "Najmanji broj u njemu je 0."],
  },
  {
    prompt: "Kako se još zove skup N₀?",
    answer: "skup prirodnih brojeva sa nulom",
    wrong: ["skup celih brojeva", "skup neparnih brojeva", "skup prostih brojeva"],
    explanation: "N₀ je skup prirodnih brojeva proširen nulom, pa ga zovemo skup prirodnih brojeva sa nulom.",
    steps: ["N₀ = {0, 1, 2, 3, …} sadrži sve prirodne brojeve i nulu.", "Zato je to skup prirodnih brojeva sa nulom."],
  },
  {
    prompt: "Koliko jedinica ima 1 desetica?",
    answer: "10",
    wrong: ["1", "100", "5"],
    explanation: "U dekadnom sistemu 10 jedinica čini 1 deseticu.",
    steps: ["10 jedinica = 1 desetica.", "Zato 1 desetica ima 10 jedinica."],
  },
  {
    prompt: "Koliko desetica ima 1 stotina?",
    answer: "10",
    wrong: ["1", "100", "5"],
    explanation: "10 desetica čini 1 stotinu.",
    steps: ["10 desetica = 1 stotina.", "Zato 1 stotina ima 10 desetica."],
  },
  {
    prompt: "Koliko stotina ima 1 hiljada?",
    answer: "10",
    wrong: ["1", "100", "1000"],
    explanation: "10 stotina čini 1 hiljadu.",
    steps: ["10 stotina = 1 hiljada.", "Zato 1 hiljada ima 10 stotina."],
  },
]);

/* ------------------ Pismeno sabiranje i oduzimanje ----------------- */

const g4AddSubBig = inputOrChoice("g4AddSubBig", (rng, format) => {
  const addition = rng.chance(0.5);
  if (addition) {
    const a = rng.int(1200, 8500);
    const b = rng.int(1100, 9500);
    const answer = a + b;
    return numberQ(rng, format, {
      prompt: `Koliko je ${thousands(a)} + ${thousands(b)}?`,
      answer,
      distractors: [answer + 1, answer - 1, answer + 10, answer - 10, answer + 100, answer - 100],
      explanation: `Pismeno sabiranje po kolonama: ${thousands(a)} + ${thousands(b)} = ${thousands(answer)}. Provera: ${thousands(answer)} − ${thousands(b)} = ${thousands(a)}.`,
      steps: [...additionSteps(a, b), `Rezultat: ${thousands(answer)}.`],
    });
  }
  const five = rng.chance(0.35);
  const a = five ? rng.int(12_000, 19_999) : rng.int(4200, 9800);
  const b = rng.int(1100, Math.min(a - 1500, 8900));
  const cols = five ? 5 : 4;
  const answer = a - b;
  return numberQ(rng, format, {
    prompt: `Koliko je ${thousands(a)} − ${thousands(b)}?`,
    answer,
    distractors: [answer + 1, answer - 1, answer + 10, answer - 10, answer + 100, answer - 100],
    explanation: `Pismeno oduzimanje po kolonama: ${thousands(a)} − ${thousands(b)} = ${thousands(answer)}. Provera: ${thousands(answer)} + ${thousands(b)} = ${thousands(a)}.`,
    steps: [...subtractionSteps(a, b, cols), `Rezultat: ${thousands(answer)}.`],
  });
});

const g4SubtractFromRound = inputOrChoice("g4SubtractFromRound", (rng, format) => {
  const round = rng.pick([20_000, 30_000, 40_000, 50_000, 60_000, 70_000, 80_000, 90_000]);
  let b = rng.int(1234, round - 2345);
  if (b % 1000 === 0) b += 37;
  const answer = round - b;
  return numberQ(rng, format, {
    prompt: `Koliko je ${thousands(round)} − ${thousands(b)}?`,
    answer,
    distractors: [answer + 1, answer - 1, answer + 10, answer - 10, answer + 1000, answer - 1000],
    explanation: `Višestruko pozajmljivanje: ${thousands(round)} − ${thousands(b)} = ${thousands(answer)}. Provera: ${thousands(answer)} + ${thousands(b)} = ${thousands(round)}.`,
    steps: [...subtractionSteps(round, b, 5), `Rezultat: ${thousands(answer)}.`],
  });
});

/* -------------------------- Pismeno množenje ----------------------- */

const g4MultiplyByTwoDigit = inputOrChoice("g4MultiplyByTwoDigit", (rng, format) => {
  const a = rng.int(124, 987);
  const b = rng.int(12, 98);
  const tens = Math.floor(b / 10);
  const ones = b % 10;
  const first = a * ones;
  const second = a * tens * 10;
  const answer = a * b;
  return numberQ(rng, format, {
    prompt: `Koliko je ${thousands(a)} × ${b}?`,
    answer,
    distractors: [answer + a, answer - a, first + a * tens, answer + 10, answer - 10, answer + 100],
    explanation: `Pismeno množenje dvocifrenim brojem: ${a} × ${b} = ${a} × ${ones} + ${a} × ${tens * 10} = ${first} + ${second} = ${thousands(answer)}.`,
    steps: [
      `Pomnoži jedinicama: ${a} × ${ones} = ${first}.`,
      `Pomnoži deseticama: ${a} × ${tens * 10} = ${second}.`,
      `Saberi parcijalne proizvode: ${first} + ${second} = ${thousands(answer)}.`,
    ],
  });
});

const g4MultiplyByMultiDigit = inputOrChoice("g4MultiplyByMultiDigit", (rng, format) => {
  const a = rng.int(112, 489);
  const b = rng.int(112, 234);
  const hundreds = Math.floor(b / 100);
  const tens = Math.floor(b / 10) % 10;
  const ones = b % 10;
  const p1 = a * ones;
  const p2 = a * tens * 10;
  const p3 = a * hundreds * 100;
  const answer = a * b;
  return numberQ(rng, format, {
    prompt: `Koliko je ${a} × ${b}?`,
    answer,
    distractors: [answer + a, answer - a, p1 + a * tens + p3, answer + 1000, answer - 1000, answer + 100],
    explanation: `Broj ${b} rastavljamo na stotine, desetice i jedinice i množimo svaki deo sa ${a}: ${p1} + ${p2} + ${p3} = ${thousands(answer)}.`,
    steps: [
      `Pomnoži jedinicama: ${a} × ${ones} = ${p1}.`,
      `Pomnoži deseticama: ${a} × ${tens * 10} = ${p2}.`,
      `Pomnoži stotinama: ${a} × ${hundreds * 100} = ${p3}.`,
      `Saberi: ${p1} + ${p2} + ${p3} = ${thousands(answer)}.`,
    ],
  });
});

/* -------------------------- Pismeno deljenje ----------------------- */

function longDivisionSteps(dividend: number, divisor: number, quotient: number): string[] {
  const steps: string[] = [];
  const digits = String(dividend).split("").map(Number);
  let remainder = 0;
  let started = false;
  for (const digit of digits) {
    const current = remainder * 10 + digit;
    const qDigit = Math.floor(current / divisor);
    const nextRemainder = current % divisor;
    if (!started && qDigit === 0) {
      remainder = nextRemainder;
      continue;
    }
    started = true;
    steps.push(`${current} ÷ ${divisor} = ${qDigit}, ostatak ${nextRemainder}.`);
    remainder = nextRemainder;
  }
  steps.push(`Rezultat: ${quotient}.`);
  return steps;
}

const g4DivideByTwoDigit = inputOrChoice("g4DivideByTwoDigit", (rng, format) => {
  const divisor = rng.int(12, 49);
  const quotient = rng.int(22, 99);
  const dividend = divisor * quotient;
  const answer = quotient;
  return numberQ(rng, format, {
    prompt: `Koliko je ${thousands(dividend)} ÷ ${divisor}?`,
    answer,
    distractors: [answer + 1, answer - 1, answer + 10, answer - 10, answer + 2, answer - 2],
    explanation: `Pismeno deljenje dvocifrenim brojem: ${thousands(dividend)} ÷ ${divisor} = ${quotient}. Provera: ${quotient} × ${divisor} = ${thousands(dividend)}.`,
    steps: longDivisionSteps(dividend, divisor, quotient),
  });
});

const g4DivideRemainderInput = inputOrChoice("g4DivideRemainderInput", (rng, format) => {
  const divisor = rng.int(12, 49);
  const quotient = rng.int(12, 75);
  const remainder = rng.int(1, divisor - 1);
  const dividend = divisor * quotient + remainder;
  return numberQ(rng, format, {
    prompt: `Koliki je ostatak pri deljenju broja ${thousands(dividend)} sa ${divisor}?`,
    answer: remainder,
    distractors: [quotient, remainder + 1, remainder - 1, divisor - remainder, remainder + 10, divisor],
    explanation: `${divisor} × ${quotient} = ${thousands(divisor * quotient)}, a do ${thousands(dividend)} fali ${remainder}. Provera: ${divisor} × ${quotient} + ${remainder} = ${thousands(dividend)}.`,
    steps: [
      `Nađi umnožak: ${divisor} × ${quotient} = ${thousands(divisor * quotient)}.`,
      `Oduzmi od deljenika: ${thousands(dividend)} − ${thousands(divisor * quotient)} = ${remainder}. Ostatak je manji od ${divisor}.`,
    ],
  });
});

/* ------------------ Svojstva, izrazi, jednačine ------------------- */

const g4ExpressionWithBrackets = inputOrChoice("g4ExpressionWithBrackets", (rng, format) => {
  const mode = rng.int(0, 2);
  if (mode === 0) {
    const b = rng.int(2, 9);
    const c = rng.int(3, 9);
    const d = rng.int(2, 9);
    const q = rng.int(2, 12);
    const product = b * c;
    const a = product + d * q;
    const answer = q;
    return numberQ(rng, format, {
      prompt: `Izračunaj: (${thousands(a)} − ${b} × ${c}) ÷ ${d}.`,
      answer,
      distractors: [Math.max(1, Math.round(((a - b) * c) / d)), answer + 1, answer - 1, answer + 2, product],
      explanation: `Prvo množenje u zagradi (${b} × ${c} = ${product}), zatim oduzimanje (${a} − ${product} = ${d * q}) i na kraju deljenje: ${d * q} ÷ ${d} = ${answer}.`,
      steps: [
        `Pomnoži u zagradi: ${b} × ${c} = ${product}.`,
        `Oduzmi u zagradi: ${a} − ${product} = ${d * q}.`,
        `Podeli: ${d * q} ÷ ${d} = ${answer}.`,
      ],
    });
  }
  if (mode === 1) {
    const a = rng.int(2, 9);
    const b = rng.int(2, 15);
    const c = rng.int(2, 15);
    const inner = b + c;
    const product = a * inner;
    const d = rng.int(2, Math.min(30, product - 1));
    const answer = product - d;
    return numberQ(rng, format, {
      prompt: `Izračunaj: ${a} × (${b} + ${c}) − ${d}.`,
      answer,
      distractors: [a * b + c - d, answer + 1, answer - 1, answer + 10, product],
      explanation: `Zagrada se računa prva: ${b} + ${c} = ${inner}. Zatim ${a} × ${inner} = ${product}, pa ${product} − ${d} = ${answer}.`,
      steps: [`Saberi u zagradi: ${b} + ${c} = ${inner}.`, `Pomnoži: ${a} × ${inner} = ${product}.`, `Oduzmi: ${product} − ${d} = ${answer}.`],
    });
  }
  const a = rng.int(20, 60);
  const b = rng.int(2, 15);
  const c = rng.int(2, 7);
  const d = rng.int(2, 25);
  const diff = a - b;
  const product = diff * c;
  const answer = product + d;
  return numberQ(rng, format, {
    prompt: `Izračunaj: (${a} − ${b}) × ${c} + ${d}.`,
    answer,
    distractors: [a - b * c + d, answer + 1, answer - 1, answer + 10, product],
    explanation: `Zagrada se računa prva: ${a} − ${b} = ${diff}. Zatim ${diff} × ${c} = ${product}, pa ${product} + ${d} = ${answer}.`,
    steps: [`Oduzmi u zagradi: ${a} − ${b} = ${diff}.`, `Pomnoži: ${diff} × ${c} = ${product}.`, `Dodaj: ${product} + ${d} = ${answer}.`],
  });
});

const g4EquationTwoStep = inputOrChoice("g4EquationTwoStep", (rng, format) => {
  const a = rng.int(2, 9);
  const x = rng.int(2, 12);
  const b = rng.int(3, 40);
  const plus = rng.chance(0.5);
  let c = plus ? a * x + b : a * x - b;
  let sign = plus;
  if (c <= 0) {
    c = a * x + b;
    sign = true;
  }
  const after = sign ? c - b : c + b;
  return numberQ(rng, format, {
    prompt: `Reši jednačinu: ${a} × x ${sign ? "+" : "−"} ${b} = ${c}. Koliko je x?`,
    answer: x,
    distractors: [x + 1, x - 1, x + 2, after, c - x],
    explanation: sign
      ? `Prvo oduzmi ${b}: ${a} × x = ${after}, zatim podeli sa ${a}: x = ${after} ÷ ${a} = ${x}.`
      : `Prvo dodaj ${b}: ${a} × x = ${after}, zatim podeli sa ${a}: x = ${after} ÷ ${a} = ${x}.`,
    steps: [
      sign
        ? `Oduzmi ${b} od obe strane: ${a} × x = ${c} − ${b} = ${after}.`
        : `Dodaj ${b} na obe strane: ${a} × x = ${c} + ${b} = ${after}.`,
      `Podeli sa ${a}: x = ${after} ÷ ${a} = ${x}.`,
      `Provera: ${a} × ${x} ${sign ? "+" : "−"} ${b} = ${c}.`,
    ],
  });
});

const g4Inequality = inputOrChoice("g4Inequality", (rng, format) => {
  const k = rng.int(3, 9);
  const a = rng.int(2, 9);
  const minusForm = rng.chance(0.5);
  if (minusForm) {
    const b = rng.int(2, a * k - 1);
    const c = a * k - b;
    const answer = k + 1;
    return numberQ(rng, format, {
      prompt: `Koji je najmanji prirodan broj x za koji važi ${a} × x − ${b} > ${c}?`,
      answer,
      distractors: [k, k + 2, k - 1, k + 3, a],
      explanation: `Dodaj ${b}: ${a} × x > ${c} + ${b} = ${a * k}, pa je x > ${k}. Najmanji prirodan broj veći od ${k} je ${answer}.`,
      steps: [`Dodaj ${b} na obe strane: ${a} × x > ${a * k}.`, `Podeli sa ${a}: x > ${k}.`, `Najmanji prirodan broj veći od ${k} je ${answer}.`],
    });
  }
  const b = rng.int(2, 20);
  const c = a * k + b;
  const answer = k + 1;
  return numberQ(rng, format, {
    prompt: `Koji je najmanji prirodan broj x za koji važi ${a} × x + ${b} > ${c}?`,
    answer,
    distractors: [k, k + 2, k - 1, k + 3, a],
    explanation: `Oduzmi ${b}: ${a} × x > ${c} − ${b} = ${a * k}, pa je x > ${k}. Najmanji prirodan broj veći od ${k} je ${answer}.`,
    steps: [`Oduzmi ${b} od obe strane: ${a} × x > ${a * k}.`, `Podeli sa ${a}: x > ${k}.`, `Najmanji prirodan broj veći od ${k} je ${answer}.`],
  });
});

/* ---------------------- Pravougaonik i kvadrat --------------------- */

const g4PerimeterRectSquare = inputOrChoice("g4PerimeterRectSquare", (rng, format) => {
  const mode = rng.int(0, 3);
  if (mode === 0) {
    const a = rng.int(4, 25);
    let b = rng.int(3, 20);
    if (a === b) b = a + 2;
    const answer = 2 * (a + b);
    return numberQ(rng, format, {
      prompt: `Pravougaonik ima stranice ${a} cm i ${b} cm. Koliki je njegov obim?`,
      answer,
      distractors: [a + b, a * b, 2 * a + b, answer + 2, answer - 2],
      explanation: `Obim pravougaonika je O = 2 × (a + b) = 2 × (${a} + ${b}) = ${answer} cm.`,
      steps: [`Saberi stranice: ${a} + ${b} = ${a + b} cm.`, `Pomnoži sa 2: 2 × ${a + b} = ${answer} cm.`],
    });
  }
  if (mode === 1) {
    const a = rng.int(3, 20);
    const answer = 4 * a;
    return numberQ(rng, format, {
      prompt: `Kvadrat ima stranicu ${a} cm. Koliki je njegov obim?`,
      answer,
      distractors: [a * a, 2 * a, 3 * a, answer + 2, answer - 2],
      explanation: `Kvadrat ima 4 jednake stranice: O = 4 × a = 4 × ${a} = ${answer} cm.`,
      steps: ["Zapiši formulu: O = 4 × a.", `Uvrsti: O = 4 × ${a} = ${answer} cm.`],
    });
  }
  if (mode === 2) {
    const a = rng.int(4, 20);
    let b = rng.int(3, 22);
    if (a === b) b = a + 3;
    const perimeter = 2 * (a + b);
    return numberQ(rng, format, {
      prompt: `Obim pravougaonika je ${perimeter} cm, a jedna stranica je ${a} cm. Kolika je druga stranica?`,
      answer: b,
      distractors: [perimeter - a, perimeter / 2, b + 2, b - 2, a + b],
      explanation: `Poluobim je O ÷ 2 = ${perimeter} ÷ 2 = ${perimeter / 2} cm. Druga stranica je ${perimeter / 2} − ${a} = ${b} cm.`,
      steps: [`Podeli obim sa 2: ${perimeter} ÷ 2 = ${perimeter / 2} cm.`, `Oduzmi poznatu stranicu: ${perimeter / 2} − ${a} = ${b} cm.`],
    });
  }
  const a = rng.int(3, 18);
  const perimeter = 4 * a;
  return numberQ(rng, format, {
    prompt: `Obim kvadrata je ${perimeter} cm. Kolika je njegova stranica?`,
    answer: a,
    distractors: [perimeter * 2, a + 1, a - 1, a + 2, perimeter / 2],
    explanation: `Kvadrat ima 4 jednake stranice, pa je stranica a = O ÷ 4 = ${perimeter} ÷ 4 = ${a} cm.`,
    steps: ["Zapiši: O = 4 × a.", `Podeli obim sa 4: a = ${perimeter} ÷ 4 = ${a} cm.`],
  });
});

const g4RectSquareFacts = poolTemplate("g4RectSquareFacts", [
  {
    prompt: "Koliko stranica ima pravougaonik?",
    answer: "4",
    wrong: ["3", "5", "6"],
    explanation: "Pravougaonik je četvorougao, pa ima 4 stranice.",
    steps: ["Pravougaonik pripada četvorouglovima.", "Zato ima 4 stranice."],
  },
  {
    prompt: "Kakve su naspramne stranice pravougaonika?",
    answer: "jednake i paralelne",
    wrong: ["različite i normalne", "jednake, ali nisu paralelne", "uvek različite dužine"],
    explanation: "Naspramne stranice pravougaonika su jednake dužine i međusobno paralelne.",
    steps: ["Uporedi naspramne stranice: iste su dužine.", "One se nikada ne seku, pa su paralelne."],
  },
  {
    prompt: "Kakvi su svi uglovi pravougaonika?",
    answer: "pravi (90°)",
    wrong: ["oštri", "tupi", "različiti"],
    explanation: "Pravougaonik ima sva četiri ugla prava, po 90°.",
    steps: ["Reč „pravougaonik“ dolazi od pravih uglova.", "Zato su sva 4 ugla prava (90°)."],
  },
  {
    prompt: "Kako se zove duž koja spaja dva naspramna temena pravougaonika?",
    answer: "dijagonala",
    wrong: ["stranica", "simetrala", "poluprečnik"],
    explanation: "Duž koja spaja dva naspramna temena zove se dijagonala.",
    steps: ["Temena pravougaonika su tačke u uglovima.", "Duž između naspramnih temena je dijagonala."],
  },
  {
    prompt: "Koliko dijagonala ima pravougaonik?",
    answer: "2",
    wrong: ["1", "4", "0"],
    explanation: "Pravougaonik ima dve dijagonale i one su jednake dužine.",
    steps: ["Svako teme ima jedno naspramno teme.", "Spajanjem naspramnih temena dobijamo 2 dijagonale."],
  },
  {
    prompt: "Da li su dijagonale pravougaonika jednake dužine?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Dijagonale pravougaonika su jednake dužine i polove se.",
    steps: ["Presavij pravougaonik po dijagonalama — obe spajaju naspramna temena.", "Za pravougaonik važi da su te dve dijagonale jednake."],
  },
  {
    prompt: "Kakve su susedne stranice kvadrata?",
    answer: "jednake i normalne",
    wrong: ["različite dužine", "jednake i kose", "paralelne i različite"],
    explanation: "Kvadrat ima sve četiri stranice jednake, a susedne stranice se seku pod pravim uglom (normalne su).",
    steps: ["Sve stranice kvadrata su jednake.", "Susedne stranice obrazuju pravi ugao, pa su normalne."],
  },
  {
    prompt: "Koliko osa simetrije ima pravougaonik koji nije kvadrat?",
    answer: "2",
    wrong: ["4", "1", "0"],
    explanation: "Pravougaonik koji nije kvadrat ima 2 ose simetrije: kroz sredine naspramnih stranica.",
    steps: ["Presavijanjem po sredini duže i po sredini kraće stranice delovi se poklope.", "Dijagonale nisu ose simetrije, pa su ukupno 2 ose."],
  },
  {
    prompt: "Kako se zove pravougaonik kome su sve četiri stranice jednake?",
    answer: "kvadrat",
    wrong: ["trougao", "krug", "petougao"],
    explanation: "Pravougaonik sa sve četiri jednake stranice zove se kvadrat.",
    steps: ["Pravougaonik ima 4 prava ugla.", "Ako su mu i sve 4 stranice jednake, to je kvadrat."],
  },
  {
    prompt: "Šta je obim figure?",
    answer: "zbir dužina svih stranica",
    wrong: ["proizvod dve stranice", "površina unutar figure", "broj uglova figure"],
    explanation: "Obim figure je dužina njene granice — zbir dužina svih stranica.",
    steps: ["Obim je kao kada obiđeš figuru oko ivice.", "Zato je obim zbir dužina svih stranica."],
  },
]);

/* ------------------------------ Površina --------------------------- */

const g4AreaRectSquare = inputOrChoice("g4AreaRectSquare", (rng, format) => {
  const mode = rng.int(0, 3);
  if (mode === 0) {
    const a = rng.int(3, 20);
    let b = rng.int(2, 15);
    if (a === b) b = a + 1;
    const answer = a * b;
    return numberQ(rng, format, {
      prompt: `Pravougaonik je dug ${a} cm i širok ${b} cm. Kolika je njegova površina u cm²?`,
      answer,
      distractors: [2 * (a + b), a + b, answer + a, answer - a, answer + 1],
      explanation: `Površina pravougaonika je P = a × b = ${a} × ${b} = ${answer} cm².`,
      steps: ["Zapiši formulu: P = a × b.", `Uvrsti: P = ${a} × ${b} = ${answer} cm².`],
    });
  }
  if (mode === 1) {
    const a = rng.int(2, 15);
    const answer = a * a;
    return numberQ(rng, format, {
      prompt: `Kvadrat ima stranicu ${a} cm. Kolika je njegova površina u cm²?`,
      answer,
      distractors: [4 * a, 2 * a, a + a, answer + a, answer - 1],
      explanation: `Površina kvadrata je P = a × a = ${a} × ${a} = ${answer} cm².`,
      steps: ["Zapiši formulu: P = a × a.", `Uvrsti: P = ${a} × ${a} = ${answer} cm².`],
    });
  }
  if (mode === 2) {
    const a = rng.int(3, 12);
    let b = rng.int(2, 10);
    if (a === b) b = a + 1;
    const area = a * b;
    return numberQ(rng, format, {
      prompt: `Površina pravougaonika je ${area} cm², a dužina ${a} cm. Kolika je širina?`,
      answer: b,
      distractors: [area - a, area + a, b + 1, b - 1, 2 * (a + b)],
      explanation: `Iz P = a × b sledi b = P ÷ a = ${area} ÷ ${a} = ${b} cm.`,
      steps: [`Zapiši: P = a × b, pa je b = P ÷ a.`, `Izračunaj: ${area} ÷ ${a} = ${b} cm.`],
    });
  }
  const a = rng.int(3, 12);
  const area = a * a;
  return numberQ(rng, format, {
    prompt: `Površina kvadrata je ${area} cm². Kolika je njegova stranica?`,
    answer: a,
    distractors: [area / 2, a + 1, a - 1, area - a, a + 2],
    explanation: `P = a × a, pa tražimo broj koji pomnožen samim sobom daje ${area}. To je ${a}, jer je ${a} × ${a} = ${area}.`,
    steps: [`Zapiši: a × a = ${area}.`, `Koji broj pomnožen samim sobom daje ${area}? To je ${a} cm.`],
  });
});

const AREA_UNIT_FACTS = [
  { big: "dm²", small: "cm²", factor: 100 },
  { big: "cm²", small: "mm²", factor: 100 },
  { big: "m²", small: "dm²", factor: 100 },
  { big: "ar", small: "m²", factor: 100 },
  { big: "ha", small: "ari", factor: 100 },
  { big: "ha", small: "m²", factor: 10_000 },
  { big: "km²", small: "ha", factor: 100 },
  { big: "km²", small: "m²", factor: 1_000_000 },
  { big: "m²", small: "cm²", factor: 10_000 },
];

const g4AreaUnits = inputOrChoice("g4AreaUnits", (rng, format) => {
  const fact = rng.pick(AREA_UNIT_FACTS);
  const n = fact.factor === 1_000_000 ? rng.int(2, 3) : fact.factor === 10_000 ? rng.int(2, 4) : rng.int(2, 8);
  const answer = n * fact.factor;
  const wrongScale = fact.factor === 100 ? 10 : fact.factor === 10_000 ? 100 : 1000;
  return numberQ(rng, format, {
    prompt: `Koliko ${fact.small} ima ${n} ${fact.big}?`,
    answer,
    distractors: [n * wrongScale, answer + fact.factor, answer - fact.factor, answer + 10, answer - 10],
    explanation: `1 ${fact.big} = ${fact.factor} ${fact.small}, pa ${n} ${fact.big} ima ${n} × ${fact.factor} = ${answer} ${fact.small}.`,
    steps: [`Zapamti: 1 ${fact.big} = ${fact.factor} ${fact.small}.`, `Pomnoži: ${n} × ${fact.factor} = ${answer}.`],
  });
});

/* -------------------------- Kocka i kvadar ------------------------- */

const g4CubeCuboidSurface = inputOrChoice("g4CubeCuboidSurface", (rng, format) => {
  if (rng.chance(0.5)) {
    const a = rng.int(2, 12);
    const answer = 6 * a * a;
    return numberQ(rng, format, {
      prompt: `Kocka ima ivicu ${a} cm. Kolika je njena površina u cm²?`,
      answer,
      distractors: [a * a * a, 4 * a * a, 6 * a, answer + 6, answer - 6, a * a],
      explanation: `Kocka ima 6 jednakih strana, svaka je kvadrat površine ${a} × ${a} = ${a * a} cm². P = 6 × ${a * a} = ${answer} cm².`,
      steps: [`Površina jedne strane: ${a} × ${a} = ${a * a} cm².`, `Kocka ima 6 strana: P = 6 × ${a * a} = ${answer} cm².`],
    });
  }
  const a = rng.int(2, 10);
  let b = rng.int(2, 9);
  let c = rng.int(2, 8);
  if (a === b) b = a + 1;
  if (c === a || c === b) c = c === 8 ? 7 : c + 1;
  const ab = a * b;
  const ac = a * c;
  const bc = b * c;
  const sum = ab + ac + bc;
  const answer = 2 * sum;
  return numberQ(rng, format, {
    prompt: `Kvadar ima dimenzije ${a} cm, ${b} cm i ${c} cm. Kolika je njegova površina u cm²?`,
    answer,
    distractors: [a * b * c, sum, 2 * ab + 2 * ac, answer + 2, answer - 2],
    explanation: `Kvadar ima tri para jednakih strana: P = 2 × (${ab} + ${ac} + ${bc}) = 2 × ${sum} = ${answer} cm².`,
    steps: [
      `Površine parova strana: ${a} × ${b} = ${ab}, ${a} × ${c} = ${ac}, ${b} × ${c} = ${bc}.`,
      `Saberi ih: ${ab} + ${ac} + ${bc} = ${sum}.`,
      `Pomnoži sa 2: P = 2 × ${sum} = ${answer} cm².`,
    ],
  });
});

const g4SolidElements = poolTemplate("g4SolidElements", [
  {
    prompt: "Koliko strana ima kocka?",
    answer: "6",
    wrong: ["4", "8", "12"],
    explanation: "Kocka ima 6 strana i sve su kvadrati.",
    steps: ["Kocka liči na kockicu za igru.", "Kockica ima 6 strana, pa i kocka ima 6 strana."],
  },
  {
    prompt: "Koliko ivica ima kocka?",
    answer: "12",
    wrong: ["6", "8", "4"],
    explanation: "Kocka ima 12 ivica — po 4 na gornjoj i donjoj strani i još 4 uspravne.",
    steps: ["Gornja strana ima 4 ivice, donja 4.", "Između njih su još 4 uspravne ivice: 4 + 4 + 4 = 12."],
  },
  {
    prompt: "Koliko temena ima kocka?",
    answer: "8",
    wrong: ["6", "12", "4"],
    explanation: "Kocka ima 8 temena — 4 na gornjoj i 4 na donjoj strani.",
    steps: ["Gornja strana ima 4 temena.", "Donja strana ima još 4 temena: 4 + 4 = 8."],
  },
  {
    prompt: "Koliko strana ima kvadar?",
    answer: "6",
    wrong: ["4", "8", "12"],
    explanation: "Kvadar takođe ima 6 strana, ali one nisu sve kvadrati.",
    steps: ["Kvadar je telo oblika cigle.", "Cigla ima 6 strana."],
  },
  {
    prompt: "Koliko ivica ima kvadar?",
    answer: "12",
    wrong: ["6", "8", "10"],
    explanation: "Kvadar ima 12 ivica.",
    steps: ["Gornja strana ima 4 ivice, donja 4, i još 4 uspravne.", "Ukupno 12 ivica."],
  },
  {
    prompt: "Koliko temena ima kvadar?",
    answer: "8",
    wrong: ["6", "12", "10"],
    explanation: "Kvadar ima 8 temena.",
    steps: ["Na gornjoj strani su 4 temena.", "Na donjoj strani su još 4: ukupno 8."],
  },
  {
    prompt: "Kakve su sve strane kocke?",
    answer: "kvadrati",
    wrong: ["pravougaonici koji nisu kvadrati", "trouglovi", "krugovi"],
    explanation: "Svih 6 strana kocke su jednaki kvadrati.",
    steps: ["Sve ivice kocke su jednake dužine.", "Zato je svaka strana kvadrat."],
  },
  {
    prompt: "Kakve su strane kvadra?",
    answer: "pravougaonici",
    wrong: ["samo kvadrati", "trouglovi", "krugovi"],
    explanation: "Strane kvadra su pravougaonici (mogu biti i kvadrati, ali ne moraju).",
    steps: ["Kvadar ima 6 strana.", "Svaka strana je pravougaonik."],
  },
  {
    prompt: "Šta je mreža geometrijskog tela?",
    answer: "telo rasklopljeno u ravni",
    wrong: ["telo viđeno odozgo", "ivica koja spaja dva temena", "najveća strana tela"],
    explanation: "Mreža tela je izgled tela kada ga rasklopimo u ravan — kao kada rastvorimo kartonsku kutiju.",
    steps: ["Zamisli da isečeš telo po ivicama i raširiš ga u ravni.", "Taj raspored strana u ravni zove se mreža tela."],
  },
  {
    prompt: "Da li se od mreže kocke može sastaviti kocka?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Mreža kocke se sastoji od 6 kvadrata raspoređenih tako da se savijanjem dobije kocka.",
    steps: ["Mreža kocke ima 6 kvadrata.", "Savijanjem po ivicama ti kvadrati postaju strane kocke."],
  },
]);

/* ------------------------------ Zapremina -------------------------- */

const g4VolumeCubeCuboid = inputOrChoice("g4VolumeCubeCuboid", (rng, format) => {
  const mode = rng.int(0, 3);
  if (mode === 0) {
    const a = rng.int(2, 12);
    const answer = a * a * a;
    return numberQ(rng, format, {
      prompt: `Kocka ima ivicu ${a} cm. Kolika je njena zapremina u cm³?`,
      answer,
      distractors: [a * a, 3 * a, 6 * a * a, answer + a, answer - a],
      explanation: `Zapremina kocke je V = a × a × a = ${a} × ${a} × ${a} = ${answer} cm³.`,
      steps: ["Zapiši formulu: V = a³.", `Uvrsti: V = ${a} × ${a} × ${a} = ${answer} cm³.`],
    });
  }
  if (mode === 1 || mode === 2) {
    const a = rng.int(2, 12);
    let b = rng.int(2, 10);
    let c = rng.int(2, 8);
    if (a === b) b = a + 1;
    if (c === a || c === b) c = c === 8 ? 7 : c + 1;
    const answer = a * b * c;
    return numberQ(rng, format, {
      prompt: `Kvadar ima dimenzije ${a} cm, ${b} cm i ${c} cm. Kolika je njegova zapremina u cm³?`,
      answer,
      distractors: [2 * (a * b + a * c + b * c), a + b + c, answer + a, answer - a, answer + 10],
      explanation: `Zapremina kvadra je V = a × b × c = ${a} × ${b} × ${c} = ${answer} cm³.`,
      steps: [`Pomnoži prve dve ivice: ${a} × ${b} = ${a * b} cm².`, `Pomnoži trećom ivicom: ${a * b} × ${c} = ${answer} cm³.`],
    });
  }
  const a = rng.int(2, 9);
  let b = rng.int(2, 8);
  if (a === b) b = a + 1;
  const c = rng.int(2, 7);
  const volume = a * b * c;
  return numberQ(rng, format, {
    prompt: `Zapremina kvadra je ${volume} cm³, a dve ivice su ${a} cm i ${b} cm. Kolika je treća ivica?`,
    answer: c,
    distractors: [volume - a - b, volume + a, c + 1, c - 1, a + b + c],
    explanation: `V = a × b × c, pa je c = V ÷ (a × b) = ${volume} ÷ ${a * b} = ${c} cm.`,
    steps: [`Pomnoži poznate ivice: ${a} × ${b} = ${a * b}.`, `Podeli zapreminu tim proizvodom: ${volume} ÷ ${a * b} = ${c} cm.`],
  });
});

const VOLUME_UNIT_FACTS: Array<{
  questionUnit: string;
  rule: string;
  factor: number;
  bigText: (n: number) => string;
  bigUnit: string;
}> = [
  { questionUnit: "cm³", rule: "1 dm³ = 1000 cm³", factor: 1000, bigText: (n) => `${n} dm³`, bigUnit: "dm³" },
  { questionUnit: "dm³", rule: "1 m³ = 1000 dm³", factor: 1000, bigText: (n) => `${n} m³`, bigUnit: "m³" },
  { questionUnit: "mm³", rule: "1 cm³ = 1000 mm³", factor: 1000, bigText: (n) => `${n} cm³`, bigUnit: "cm³" },
  { questionUnit: "litara", rule: "1 dm³ = 1 l", factor: 1, bigText: (n) => `${n} dm³`, bigUnit: "dm³" },
  { questionUnit: "litara", rule: "1 m³ = 1000 l", factor: 1000, bigText: (n) => `${n} m³`, bigUnit: "m³" },
  {
    questionUnit: "mililitara",
    rule: "1 l = 1000 ml",
    factor: 1000,
    bigText: (n) => `${n} ${srPlural(n, "litar", "litra", "litara")}`,
    bigUnit: "l",
  },
  {
    questionUnit: "dm³",
    rule: "1 l = 1 dm³",
    factor: 1,
    bigText: (n) => `${n} ${srPlural(n, "litar", "litra", "litara")}`,
    bigUnit: "l",
  },
];

const g4VolumeUnits = inputOrChoice("g4VolumeUnits", (rng, format) => {
  const fact = rng.pick(VOLUME_UNIT_FACTS);
  const n = rng.int(2, fact.factor === 1000 ? 5 : 8);
  const answer = n * fact.factor;
  return numberQ(rng, format, {
    prompt: `Koliko ${fact.questionUnit} ima ${fact.bigText(n)}?`,
    answer,
    distractors: [fact.factor === 1 ? answer + 1 : n * 100, answer + 10, answer - 10, answer + (fact.factor === 1 ? 2 : 1000), answer + 1],
    explanation: `${fact.rule}, pa ${fact.bigText(n)} ima ${answer} ${fact.questionUnit}.`,
    steps: [
      `Zapamti: ${fact.rule}.`,
      fact.factor === 1
        ? `Jedna ${fact.bigUnit} jednaka je jedinici ${fact.questionUnit}, pa je odgovor ${answer}.`
        : `Pomnoži sa 1000: ${n} × 1000 = ${answer}.`,
    ],
  });
});

/* ---------------------- Tabele i stubičasti dijagrami --------------- */

const g4ChartScale = inputOrChoice("g4ChartScale", (rng, format) => {
  const k = rng.pick([2, 3, 4, 5, 10]);
  const m = rng.int(2, 8);
  if (rng.chance(0.5)) {
    const answer = k * m;
    return numberQ(rng, format, {
      prompt: `U stubičastom dijagramu jedan kvadratić predstavlja ${k} učenika. Koliko učenika predstavlja ${m} kvadratića?`,
      answer,
      distractors: [k + m, answer + 1, answer - 1, answer + k, answer - k],
      explanation: `Jedan kvadratić = ${k} učenika, pa ${m} kvadratića predstavlja ${m} × ${k} = ${answer} učenika.`,
      steps: [`Pročitaj razmeru: 1 kvadratić = ${k} učenika.`, `Pomnoži: ${m} × ${k} = ${answer} učenika.`],
    });
  }
  const total = k * m;
  return numberQ(rng, format, {
    prompt: `U stubičastom dijagramu jedan kvadratić predstavlja ${k} učenika. Koliko kvadratića predstavlja ${total} učenika?`,
    answer: m,
    distractors: [total - k, m + 1, m - 1, total, m + 2],
    explanation: `Jedan kvadratić = ${k} učenika, pa broj kvadratića dobijamo deljenjem: ${total} ÷ ${k} = ${m}.`,
    steps: [`Pročitaj razmeru: 1 kvadratić = ${k} učenika.`, `Podeli: ${total} ÷ ${k} = ${m} kvadratića.`],
  });
});

const CHART_NAMES = ["Ana", "Marko", "Luka", "Mina", "Petar", "Sofija", "Jovan", "Iva"];

const g4ChartRange = inputOrChoice("g4ChartRange", (rng, format) => {
  const names = rng.shuffle(CHART_NAMES).slice(0, 4);
  const values = rng.shuffle(Array.from({ length: 36 }, (_, i) => i + 5)).slice(0, 4);
  const entries = names.map((name, index) => ({ name, value: values[index] }));
  const list = entries.map((entry) => `${entry.name} ${entry.value}`).join(", ");
  const askRange = rng.chance(0.6);
  if (askRange) {
    const maxEntry = entries.reduce((best, entry) => (entry.value > best.value ? entry : best));
    const minEntry = entries.reduce((best, entry) => (entry.value < best.value ? entry : best));
    const answer = maxEntry.value - minEntry.value;
    return numberQ(rng, format, {
      prompt: `Na takmičenju su učenici osvojili: ${list} poena. Koliki je raspon (najveća − najmanja vrednost)?`,
      answer,
      distractors: [maxEntry.value + minEntry.value, answer + 1, answer - 1, maxEntry.value, minEntry.value],
      explanation: `Najveća vrednost je ${maxEntry.value} (${maxEntry.name}), a najmanja ${minEntry.value} (${minEntry.name}). Raspon = ${maxEntry.value} − ${minEntry.value} = ${answer}.`,
      steps: [`Nađi najveću vrednost: ${maxEntry.value} (${maxEntry.name}).`, `Nađi najmanju vrednost: ${minEntry.value} (${minEntry.name}).`, `Oduzmi: ${maxEntry.value} − ${minEntry.value} = ${answer}.`],
    });
  }
  const total = entries.reduce((sum, entry) => sum + entry.value, 0);
  const sorted = entries.map((entry) => entry.value).sort((a, b) => a - b);
  return numberQ(rng, format, {
    prompt: `Na takmičenju su učenici osvojili: ${list} poena. Koliko poena su ukupno osvojili svi učenici?`,
    answer: total,
    distractors: [sorted[3] - sorted[0], total + 10, total - 10, total + 1, total - 1],
    explanation: `Saberi sve vrednosti iz tabele: ${entries.map((entry) => entry.value).join(" + ")} = ${total}.`,
    steps: [`Pročitaj vrednosti iz tabele: ${entries.map((entry) => entry.value).join(", ")}.`, `Saberi ih: ${entries.map((entry) => entry.value).join(" + ")} = ${total}.`],
  });
});

export const grade4Templates: GradivoQuizTemplate[] = [
  g4PlaceValueBig,
  g4CompareBig,
  g4RoundingBig,
  g4SetsFacts,
  g4AddSubBig,
  g4SubtractFromRound,
  g4MultiplyByTwoDigit,
  g4MultiplyByMultiDigit,
  g4DivideByTwoDigit,
  g4DivideRemainderInput,
  g4ExpressionWithBrackets,
  g4EquationTwoStep,
  g4Inequality,
  g4PerimeterRectSquare,
  g4RectSquareFacts,
  g4AreaRectSquare,
  g4AreaUnits,
  g4CubeCuboidSurface,
  g4SolidElements,
  g4VolumeCubeCuboid,
  g4VolumeUnits,
  g4ChartScale,
  g4ChartRange,
];
