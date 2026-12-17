import { poolTemplate, inputOrChoice, numberQ, choiceQ, quizTemplate, srPlural } from "../helpers";
import type { GradivoQuizTemplate } from "../types";

/* ------------------------------------------------------------------ */
/* 2. razred — računanje do 100, množenje, deljenje, razlomci uvod,    */
/* geometrija, mere i vreme                                            */
/* ------------------------------------------------------------------ */

/* ------------------ Sabiranje i oduzimanje do 100 ----------------- */

const g2AddSub100 = inputOrChoice("g2AddSub100", (rng, format) => {
  const addition = rng.chance(0.5);
  if (addition) {
    const a = rng.int(14, 78);
    const b = rng.int(12, 99 - a);
    const ta = Math.floor(a / 10);
    const oa = a % 10;
    const tb = Math.floor(b / 10);
    const ob = b % 10;
    const onesSum = oa + ob;
    const carry = onesSum >= 10 ? 1 : 0;
    const answer = a + b;
    const tensSum = ta + tb + carry;
    return numberQ(rng, format, {
      prompt: `Koliko je ${a} + ${b}?`,
      answer,
      distractors: [answer + 1, answer - 1, answer + 10, answer - 10, Math.abs(a - b), answer + 2],
      explanation: `Saberi jedinice (${oa} + ${ob} = ${onesSum}), pa desetice (${ta} + ${tb}${carry ? " + 1" : ""} = ${tensSum}). Zbir je ${answer}.`,
      steps: [
        `Rastavi brojeve: ${a} = ${ta * 10} + ${oa}, ${b} = ${tb * 10} + ${ob}.`,
        carry
          ? `Saberi jedinice: ${oa} + ${ob} = ${onesSum} → pišemo ${onesSum % 10}, pamtimo 1 deseticu.`
          : `Saberi jedinice: ${oa} + ${ob} = ${onesSum}.`,
        `Saberi desetice: ${ta} + ${tb}${carry ? " + 1" : ""} = ${tensSum}, pa je rezultat ${answer}.`,
      ],
    });
  }
  const a = rng.int(31, 99);
  const b = rng.int(12, a - 11);
  const ta = Math.floor(a / 10);
  const oa = a % 10;
  const tb = Math.floor(b / 10);
  const ob = b % 10;
  const borrow = oa < ob ? 1 : 0;
  const answer = a - b;
  const onesResult = oa + borrow * 10 - ob;
  const tensResult = ta - borrow - tb;
  return numberQ(rng, format, {
    prompt: `Koliko je ${a} − ${b}?`,
    answer,
    distractors: [answer + 1, answer - 1, answer + 10, answer - 10, answer + 9, answer - 9],
    explanation: `Oduzmi jedinice (${oa}${borrow ? ` + 10` : ""} − ${ob} = ${onesResult}), pa desetice (${ta}${borrow ? " − 1" : ""} − ${tb} = ${tensResult}). Razlika je ${answer}.`,
    steps: [
      `Rastavi brojeve: ${a} = ${ta * 10} + ${oa}, ${b} = ${tb * 10} + ${ob}.`,
      borrow
        ? `Jedinice: ${oa} − ${ob} ne može, pa pozajmljujemo 1 deseticu: ${oa + 10} − ${ob} = ${onesResult}.`
        : `Oduzmi jedinice: ${oa} − ${ob} = ${onesResult}.`,
      `Oduzmi desetice: ${ta}${borrow ? " − 1" : ""} − ${tb} = ${tensResult}, pa je rezultat ${answer}.`,
    ],
  });
});

const g2MissingTerm100 = inputOrChoice("g2MissingTerm100", (rng, format) => {
  const mode = rng.int(0, 3);
  if (mode === 0) {
    const a = rng.int(12, 60);
    const answer = rng.int(12, 99 - a);
    const total = a + answer;
    return numberQ(rng, format, {
      prompt: `Koji broj nedostaje: ${a} + ? = ${total}?`,
      answer,
      distractors: [total + a, answer + 1, answer - 1, answer + 10, answer - 10],
      explanation: `Nepoznati sabirak računamo tako što od zbira oduzmemo poznati sabirak: ${total} − ${a} = ${answer}.`,
      steps: [`Zapiši: ? = ${total} − ${a}.`, `Izračunaj: ${total} − ${a} = ${answer}.`, `Provera: ${a} + ${answer} = ${total}.`],
    });
  }
  if (mode === 1) {
    const b = rng.int(12, 50);
    const answer = rng.int(12, 99 - b);
    const total = b + answer;
    return numberQ(rng, format, {
      prompt: `Koji broj nedostaje: ? + ${b} = ${total}?`,
      answer,
      distractors: [total + b, answer + 1, answer - 1, answer + 10, answer - 10],
      explanation: `Nepoznati sabirak računamo tako što od zbira oduzmemo poznati sabirak: ${total} − ${b} = ${answer}.`,
      steps: [`Zapiši: ? = ${total} − ${b}.`, `Izračunaj: ${total} − ${b} = ${answer}.`, `Provera: ${answer} + ${b} = ${total}.`],
    });
  }
  if (mode === 2) {
    const a = rng.int(35, 99);
    const answer = rng.int(11, a - 12);
    const result = a - answer;
    return numberQ(rng, format, {
      prompt: `Koji broj nedostaje: ${a} − ? = ${result}?`,
      answer,
      distractors: [a + result, answer + 1, answer - 1, answer + 10, answer - 10],
      explanation: `Nepoznati umanjilac računamo tako što od umanjenika oduzmemo razliku: ${a} − ${result} = ${answer}.`,
      steps: [`Zapiši: ? = ${a} − ${result}.`, `Izračunaj: ${a} − ${result} = ${answer}.`, `Provera: ${a} − ${answer} = ${result}.`],
    });
  }
  const b = rng.int(11, 40);
  const result = rng.int(11, 50);
  const answer = b + result;
  if (answer > 99) {
    // Keep the numbers inside 100 even if a rare draw overshoots.
    const safeResult = 99 - b;
    return numberQ(rng, format, {
      prompt: `Koji broj nedostaje: ? − ${b} = ${safeResult}?`,
      answer: 99,
      distractors: [b + safeResult, 98, 100, 89, 109],
      explanation: `Nepoznati umanjenik računamo tako što razlici dodamo umanjioca: ${safeResult} + ${b} = 99.`,
      steps: [`Zapiši: ? = ${safeResult} + ${b}.`, `Izračunaj: ${safeResult} + ${b} = 99.`, `Provera: 99 − ${b} = ${safeResult}.`],
    });
  }
  return numberQ(rng, format, {
    prompt: `Koji broj nedostaje: ? − ${b} = ${result}?`,
    answer,
    distractors: [answer - 2 * b, answer + 1, answer - 1, answer + 10, answer - 10],
    explanation: `Nepoznati umanjenik računamo tako što razlici dodamo umanjioca: ${result} + ${b} = ${answer}.`,
    steps: [`Zapiši: ? = ${result} + ${b}.`, `Izračunaj: ${result} + ${b} = ${answer}.`, `Provera: ${answer} − ${b} = ${result}.`],
  });
});

/* --------------------- Izrazi, jednačine, nejednakosti ------------ */

const g2Brackets = inputOrChoice("g2Brackets", (rng, format) => {
  const mode = rng.int(0, 3);
  if (mode === 0) {
    const b = rng.int(10, 40);
    const c = rng.int(1, b - 1);
    const a = rng.int(10, Math.min(40, 99 - (b - c)));
    const inner = b - c;
    const answer = a + inner;
    return numberQ(rng, format, {
      prompt: `Izračunaj: ${a} + (${b} − ${c}).`,
      answer,
      distractors: [answer + 1, answer - 1, answer + 10, a + b + c, answer - 10],
      explanation: `Zagrada se računa prva: ${b} − ${c} = ${inner}, a zatim ${a} + ${inner} = ${answer}.`,
      steps: [`Izračunaj zagrade: ${b} − ${c} = ${inner}.`, `Saberi: ${a} + ${inner} = ${answer}.`],
    });
  }
  if (mode === 1) {
    const b = rng.int(5, 25);
    const c = rng.int(2, 20);
    const sum = b + c;
    const a = rng.int(sum + 5, Math.min(99, sum + 35));
    const answer = a - sum;
    return numberQ(rng, format, {
      prompt: `Izračunaj: ${a} − (${b} + ${c}).`,
      answer,
      distractors: [a - b + c, answer + 1, answer - 1, answer + 10, a - b],
      explanation: `Prvo saberi u zagradi: ${b} + ${c} = ${sum}, a zatim oduzmi: ${a} − ${sum} = ${answer}.`,
      steps: [`Izračunaj zagrade: ${b} + ${c} = ${sum}.`, `Oduzmi: ${a} − ${sum} = ${answer}.`],
    });
  }
  if (mode === 2) {
    const a = rng.int(10, 40);
    const b = rng.int(5, 30);
    const maxC = Math.min(60, a + b - 2);
    const c = rng.int(2, maxC);
    const answer = a + b - c;
    return numberQ(rng, format, {
      prompt: `Izračunaj: (${a} + ${b}) − ${c}.`,
      answer,
      distractors: [a + b + c, answer + 1, answer - 1, answer + 10, a + b],
      explanation: `Prvo saberi u zagradi: ${a} + ${b} = ${a + b}, a zatim oduzmi: ${a + b} − ${c} = ${answer}.`,
      steps: [`Izračunaj zagrade: ${a} + ${b} = ${a + b}.`, `Oduzmi: ${a + b} − ${c} = ${answer}.`],
    });
  }
  const b = rng.int(10, 30);
  const c = rng.int(1, b - 1);
  const inner = b - c;
  const a = rng.int(inner + 5, Math.min(99, inner + 35));
  const answer = a - inner;
  return numberQ(rng, format, {
    prompt: `Izračunaj: ${a} − (${b} − ${c}).`,
    answer,
    distractors: [a - b - c, answer + 1, answer - 1, answer + 10, a - b],
    explanation: `Prvo oduzmi u zagradi: ${b} − ${c} = ${inner}, a zatim ${a} − ${inner} = ${answer}.`,
    steps: [`Izračunaj zagrade: ${b} − ${c} = ${inner}.`, `Oduzmi: ${a} − ${inner} = ${answer}.`],
  });
});

const g2Equation = inputOrChoice("g2Equation", (rng, format) => {
  const mode = rng.int(0, 2);
  if (mode === 0) {
    const a = rng.int(5, 40);
    const answer = rng.int(5, 99 - a);
    const b = a + answer;
    return numberQ(rng, format, {
      prompt: `Reši jednačinu: x + ${a} = ${b}. Koliko je x?`,
      answer,
      distractors: [b + a, answer + 1, answer - 1, answer + 10, answer - 10],
      explanation: `Nepoznati sabirak je zbir minus poznati sabirak: x = ${b} − ${a} = ${answer}.`,
      steps: [`x + ${a} = ${b}`, `x = ${b} − ${a}`, `x = ${answer}. Provera: ${answer} + ${a} = ${b}.`],
    });
  }
  if (mode === 1) {
    const a = rng.int(5, 40);
    const result = rng.int(5, 99 - a);
    const answer = a + result;
    return numberQ(rng, format, {
      prompt: `Reši jednačinu: x − ${a} = ${result}. Koliko je x?`,
      answer,
      distractors: [result - a, answer + 1, answer - 1, answer + 10, answer - 10],
      explanation: `Nepoznati umanjenik je razlika plus umanjilac: x = ${result} + ${a} = ${answer}.`,
      steps: [`x − ${a} = ${result}`, `x = ${result} + ${a}`, `x = ${answer}. Provera: ${answer} − ${a} = ${result}.`],
    });
  }
  const a = rng.int(25, 90);
  const result = rng.int(5, a - 10);
  const answer = a - result;
  return numberQ(rng, format, {
    prompt: `Reši jednačinu: ${a} − x = ${result}. Koliko je x?`,
    answer,
    distractors: [a + result, answer + 1, answer - 1, answer + 10, answer - 10],
    explanation: `Nepoznati umanjilac je umanjenik minus razlika: x = ${a} − ${result} = ${answer}.`,
    steps: [`${a} − x = ${result}`, `x = ${a} − ${result}`, `x = ${answer}. Provera: ${a} − ${answer} = ${result}.`],
  });
});

const g2Inequality = quizTemplate("g2Inequality", ["choice"], (rng) => {
  const plusGreater = rng.chance(0.5);
  if (plusGreater) {
    const threshold = rng.int(4, 10);
    const a = rng.int(2, 6);
    const b = threshold + a;
    const valid = threshold + rng.int(1, 4);
    const answer = String(valid);
    return choiceQ(rng, {
      prompt: `Koji broj je rešenje nejednačine x + ${a} > ${b}?`,
      answer,
      distractors: [String(threshold), String(threshold - 1), String(threshold - 2)],
      explanation: `Reši nejednačinu: x + ${a} > ${b} → x > ${threshold}. Rešenja su svi brojevi veći od ${threshold}, pa je među ponuđenima to ${valid}.`,
      steps: [
        `Oduzmi ${a} od obe strane: x > ${b} − ${a} = ${threshold}.`,
        `Među ponuđenim brojevima samo je ${valid} veće od ${threshold}.`,
      ],
    });
  }
  const threshold = rng.int(9, 14);
  const a = rng.int(2, 5);
  const b = threshold - a;
  const valid = threshold - rng.int(1, 4);
  return choiceQ(rng, {
    prompt: `Koji broj je rešenje nejednačine x − ${a} < ${b}?`,
    answer: String(valid),
    distractors: [String(threshold), String(threshold + 1), String(threshold + 2)],
    explanation: `Reši nejednačinu: x − ${a} < ${b} → x < ${threshold}. Rešenja su svi brojevi manji od ${threshold}, pa je među ponuđenima to ${valid}.`,
    steps: [
      `Dodaj ${a} na obe strane: x < ${b} + ${a} = ${threshold}.`,
      `Među ponuđenim brojevima samo je ${valid} manje od ${threshold}.`,
    ],
  });
});

/* ----------------------------- Množenje ---------------------------- */

function timesExplanation(a: number, b: number): string {
  const big = Math.max(a, b);
  const small = Math.min(a, b);
  if (big === 5) return `5 × ${small} je pola od 10 × ${small} = ${10 * small}, pa je 5 × ${small} = ${5 * small}.`;
  if (big === 9) return `9 × ${small} je za ${small} manje od 10 × ${small} = ${10 * small}: ${10 * small} − ${small} = ${9 * small}.`;
  if (big === 4) return `Dupliraj ${small} dva puta: 2 × ${small} = ${2 * small}, pa još jednom duplo → ${4 * small}.`;
  if (big === 6) return `5 × ${small} = ${5 * small}, pa dodaj još ${small}: ${5 * small} + ${small} = ${6 * small}.`;
  if (big === 8) return `4 × ${small} = ${4 * small}, pa dupliraj: ${4 * small} × 2 = ${8 * small}.`;
  if (big === 7) return `5 × ${small} + 2 × ${small} = ${5 * small} + ${2 * small} = ${7 * small}.`;
  return `${big} × ${small} = ${big * small}.`;
}

const g2TimesTable = inputOrChoice("g2TimesTable", (rng, format) => {
  const a = rng.int(2, 9);
  const b = rng.int(2, 9);
  const answer = a * b;
  const big = Math.max(a, b);
  const small = Math.min(a, b);
  return numberQ(rng, format, {
    prompt: `Koliko je ${a} × ${b}?`,
    answer,
    distractors: [answer + a, answer - a, answer + b, answer - b, answer + 10, a + b],
    explanation: timesExplanation(a, b),
    steps: [
      `${a} × ${b} znači ${a} ${srPlural(a, "grupa", "grupe", "grupa")} po ${b}.`,
      `Ponovi sabiranje: ${Array.from({ length: big }, () => String(small)).join(" + ")} = ${answer}.`,
      `Zato je ${a} × ${b} = ${answer}.`,
    ],
  });
});

const g2MissingFactor = inputOrChoice("g2MissingFactor", (rng, format) => {
  const a = rng.int(2, 9);
  const b = rng.int(2, 9);
  const product = a * b;
  const missingFirst = rng.chance(0.5);
  const answer = missingFirst ? a : b;
  return numberQ(rng, format, {
    prompt: missingFirst
      ? `Koji broj nedostaje: ? × ${b} = ${product}?`
      : `Koji broj nedostaje: ${a} × ? = ${product}?`,
    answer,
    distractors: [answer + 1, answer - 1, answer + 2, missingFirst ? b : a, product - (missingFirst ? b : a)],
    explanation: `Nepoznati činilac nalazimo deljenjem: ${product} ÷ ${missingFirst ? b : a} = ${answer}. Provera: ${a} × ${b} = ${product}.`,
    steps: [
      `Pomozi se tablicom množenja: tražimo broj koji sa ${missingFirst ? b : a} daje ${product}.`,
      `${answer} × ${missingFirst ? b : a} = ${product}, pa nedostaje ${answer}.`,
    ],
  });
});

/* ----------------------------- Deljenje ---------------------------- */

const g2DivideTable = inputOrChoice("g2DivideTable", (rng, format) => {
  const b = rng.int(2, 9);
  const answer = rng.int(2, 9);
  const a = b * answer;
  return numberQ(rng, format, {
    prompt: `Koliko je ${a} ÷ ${b}?`,
    answer,
    distractors: [answer + 1, answer - 1, answer + 2, b, a - b, answer * b + 1],
    explanation: `Deljenje je obrnuto množenju: tražimo broj koji pomnožen sa ${b} daje ${a}. To je ${answer}, jer je ${answer} × ${b} = ${a}.`,
    steps: [
      `Postavi pitanje: ${answer} × ${b} = ${a}?`,
      `Iz tablice množenja znamo da je ${answer} × ${b} = ${a}, pa je ${a} ÷ ${b} = ${answer}.`,
    ],
  });
});

const g2MissingDividend = inputOrChoice("g2MissingDividend", (rng, format) => {
  const b = rng.int(2, 9);
  const q = rng.int(2, 9);
  const a = b * q;
  const missingDividend = rng.chance(0.5);
  const answer = missingDividend ? a : b;
  return numberQ(rng, format, {
    prompt: missingDividend ? `Koji broj nedostaje: ? ÷ ${b} = ${q}?` : `Koji broj nedostaje: ${a} ÷ ? = ${q}?`,
    answer,
    distractors: [missingDividend ? b + q : q * b + q, answer + 1, answer - 1, answer + b, missingDividend ? a + b : a - b],
    explanation: missingDividend
      ? `Nepoznati deljenik računamo množenjem: ${q} × ${b} = ${a}.`
      : `Nepoznati delilac računamo deljenjem: ${a} ÷ ${q} = ${b}.`,
    steps: missingDividend
      ? [`Zapiši: ? = ${q} × ${b}.`, `${q} × ${b} = ${answer}, pa je deljenik ${answer}.`]
      : [`Zapiši: ? = ${a} ÷ ${q}.`, `${a} ÷ ${q} = ${answer}, pa je delilac ${answer}.`],
  });
});

const g2DivideFacts = poolTemplate("g2DivideFacts", [
  {
    prompt: "Koliko je 7 ÷ 1?",
    answer: "7",
    wrong: ["0", "1", "8"],
    explanation: "Svaki broj podeljen sa 1 ostaje nepromenjen: 7 ÷ 1 = 7.",
    steps: ["Zapamti pravilo: a ÷ 1 = a.", "Zato je 7 ÷ 1 = 7."],
  },
  {
    prompt: "Koliko je 5 ÷ 1?",
    answer: "5",
    wrong: ["0", "1", "6"],
    explanation: "Svaki broj podeljen sa 1 ostaje nepromenjen: 5 ÷ 1 = 5.",
    steps: ["Zapamti pravilo: a ÷ 1 = a.", "Zato je 5 ÷ 1 = 5."],
  },
  {
    prompt: "Koliko je 0 ÷ 6?",
    answer: "0",
    wrong: ["6", "1", "Nije dozvoljeno"],
    explanation: "Kada podelimo nulu bilo kojim brojem različitim od nule, dobijamo nulu: 0 ÷ 6 = 0.",
    steps: ["Nula podeljena na 6 jednakih delova daje 0 u svakom delu.", "Zato je 0 ÷ 6 = 0."],
  },
  {
    prompt: "Čemu je jednako a ÷ 1?",
    answer: "a",
    wrong: ["1", "0", "a + 1"],
    explanation: "Deljenje sa 1 ne menja broj: a ÷ 1 = a.",
    steps: ["Podeliti nešto na 1 deo znači zadržati isto.", "Zato je a ÷ 1 = a."],
  },
  {
    prompt: "Čemu je jednako 0 ÷ a, za a ≠ 0?",
    answer: "0",
    wrong: ["a", "1", "Nije dozvoljeno"],
    explanation: "Nula podeljena bilo kojim brojem različitim od nule jednaka je nuli.",
    steps: ["Nema ničega da se podeli, pa je u svakom delu 0.", "Zato je 0 ÷ a = 0."],
  },
  {
    prompt: "Da li je dozvoljeno deliti broj nulom?",
    answer: "Ne",
    wrong: ["Da"],
    count: 2,
    explanation: "Deljenje nulom nije dozvoljeno, jer ne postoji broj koji pomnožen nulom daje deljenik različit od nule.",
    steps: ["Zapamti pravilo: delilac ne sme biti 0.", "Zato deljenje nulom nije dozvoljeno."],
  },
  {
    prompt: "Koliko je 8 ÷ 8?",
    answer: "1",
    wrong: ["0", "8", "16"],
    explanation: "Kada broj podelimo samim sobom (a ≠ 0), dobijamo 1: 8 ÷ 8 = 1.",
    steps: ["Pitamo se: koliko puta 8 ulazi u 8? Tačno 1 put.", "Zato je 8 ÷ 8 = 1."],
  },
  {
    prompt: "Koliko je 6 ÷ 6?",
    answer: "1",
    wrong: ["0", "6", "12"],
    explanation: "Kada broj podelimo samim sobom (a ≠ 0), dobijamo 1: 6 ÷ 6 = 1.",
    steps: ["Pitamo se: koliko puta 6 ulazi u 6? Tačno 1 put.", "Zato je 6 ÷ 6 = 1."],
  },
]);

/* -------------------- Redosled računskih operacija ----------------- */

const g2OrderOfOperations = inputOrChoice("g2OrderOfOperations", (rng, format) => {
  const mode = rng.int(0, 3);
  if (mode === 0) {
    const b = rng.int(2, 5);
    const c = rng.int(2, 5);
    const a = rng.int(2, 99 - b * c);
    const product = b * c;
    const answer = a + product;
    return numberQ(rng, format, {
      prompt: `Izračunaj: ${a} + ${b} × ${c}.`,
      answer,
      distractors: [(a + b) * c, answer + 1, answer - 1, answer + 10, a + b + c],
      explanation: `Množenje ima prednost nad sabiranjem: prvo ${b} × ${c} = ${product}, pa ${a} + ${product} = ${answer}.`,
      steps: [`Prvo pomnoži: ${b} × ${c} = ${product}.`, `Zatim saberi: ${a} + ${product} = ${answer}.`],
    });
  }
  if (mode === 1) {
    const b = rng.int(2, 5);
    const c = rng.int(2, 5);
    const product = b * c;
    const a = rng.int(product + 5, Math.min(99, product + 50));
    const answer = a - product;
    return numberQ(rng, format, {
      prompt: `Izračunaj: ${a} − ${b} × ${c}.`,
      answer,
      distractors: [(a - b) * c, answer + 1, answer - 1, answer + 10, a - b - c],
      explanation: `Množenje ima prednost nad oduzimanjem: prvo ${b} × ${c} = ${product}, pa ${a} − ${product} = ${answer}.`,
      steps: [`Prvo pomnoži: ${b} × ${c} = ${product}.`, `Zatim oduzmi: ${a} − ${product} = ${answer}.`],
    });
  }
  if (mode === 2) {
    const c = rng.int(2, 5);
    const a = rng.int(2, 10);
    const b = rng.int(2, Math.min(12, Math.floor(99 / c) - a));
    const inner = a + b;
    const answer = inner * c;
    return numberQ(rng, format, {
      prompt: `Izračunaj: (${a} + ${b}) × ${c}.`,
      answer,
      distractors: [a + b * c, answer + c, answer - c, answer + 1, a * c + b],
      explanation: `Zagrada se računa prva: ${a} + ${b} = ${inner}, a zatim ${inner} × ${c} = ${answer}.`,
      steps: [`Izračunaj zagrade: ${a} + ${b} = ${inner}.`, `Pomnoži: ${inner} × ${c} = ${answer}.`],
    });
  }
  const a = rng.int(2, 5);
  const b = rng.int(2, 5);
  const product = a * b;
  const c = rng.int(2, 99 - product);
  const answer = product + c;
  return numberQ(rng, format, {
    prompt: `Izračunaj: ${a} × ${b} + ${c}.`,
    answer,
    distractors: [a * (b + c), answer + 1, answer - 1, answer + 10, product + c + 2],
    explanation: `Množenje ima prednost nad sabiranjem: prvo ${a} × ${b} = ${product}, pa ${product} + ${c} = ${answer}.`,
    steps: [`Prvo pomnoži: ${a} × ${b} = ${product}.`, `Zatim saberi: ${product} + ${c} = ${answer}.`],
  });
});

const g2OrderLeftToRight = inputOrChoice("g2OrderLeftToRight", (rng, format) => {
  if (rng.chance(0.6)) {
    const a = rng.int(25, 90);
    const b = rng.int(4, 20);
    const middle = a - b;
    const c = rng.int(4, Math.min(25, 99 - middle));
    const answer = middle + c;
    return numberQ(rng, format, {
      prompt: `Izračunaj: ${a} − ${b} + ${c}.`,
      answer,
      distractors: [a - (b + c), answer + 1, answer - 1, answer + 10, middle - c],
      explanation: `Sabiranje i oduzimanje računaju se s leva na desno: prvo ${a} − ${b} = ${middle}, pa ${middle} + ${c} = ${answer}.`,
      steps: [`Prvo s leva: ${a} − ${b} = ${middle}.`, `Zatim: ${middle} + ${c} = ${answer}.`],
    });
  }
  const b = rng.int(2, 6);
  const q = rng.int(2, 6);
  const a = b * q;
  const c = rng.int(2, Math.min(6, Math.floor(99 / q)));
  const answer = q * c;
  return numberQ(rng, format, {
    prompt: `Izračunaj: ${a} ÷ ${b} × ${c}.`,
    answer,
    distractors: [answer + c, answer - c, answer + 1, q + c, q - c],
    explanation: `Deljenje i množenje računaju se s leva na desno: prvo ${a} ÷ ${b} = ${q}, pa ${q} × ${c} = ${answer}.`,
    steps: [`Prvo s leva: ${a} ÷ ${b} = ${q}.`, `Zatim: ${q} × ${c} = ${answer}.`],
  });
});

/* ------------------------ Polovina, četvrtina ---------------------- */

const g2HalfQuarterTenth = inputOrChoice("g2HalfQuarterTenth", (rng, format) => {
  const den = rng.pick([2, 4, 10] as const);
  const word = den === 2 ? "polovina" : den === 4 ? "četvrtina" : "desetina";
  const Word = den === 2 ? "Polovina" : den === 4 ? "Četvrtina" : "Desetina";
  let amount: number;
  if (den === 2) amount = rng.int(2, 10) * 2;
  else if (den === 4) amount = rng.int(2, 10) * 4;
  else amount = rng.int(2, 10) * 10;
  const answer = amount / den;
  return numberQ(rng, format, {
    prompt: `Koliko je ${word} od ${amount}?`,
    answer,
    distractors: [amount - den, answer * 2, answer + 1, answer - 1, amount / 2 === answer ? answer + 2 : amount / 2],
    explanation: `${Word} znači podeli broj na ${den} jednakih delova i uzmi 1 deo: ${amount} ÷ ${den} = ${answer}.`,
    steps: [`Podeli ${amount} na ${den} ${srPlural(den, "jednak deo", "jednaka dela", "jednakih delova")}: ${amount} ÷ ${den} = ${answer}.`, `Jedan deo je ${answer}.`],
  });
});

const g2FractionTerms = poolTemplate("g2FractionTerms", [
  {
    prompt: "Kako se zove broj iznad crte u razlomku?",
    answer: "brojilac",
    wrong: ["imenilac", "količnik", "zbir"],
    explanation: "Broj iznad crte zove se brojilac i govori koliko delova uzimamo.",
    steps: ["Zapamti: gore je brojilac.", "Broj iznad crte je brojilac."],
  },
  {
    prompt: "Kako se zove broj ispod crte u razlomku?",
    answer: "imenilac",
    wrong: ["brojilac", "količnik", "razlika"],
    explanation: "Broj ispod crte zove se imenilac i govori na koliko je jednakih delova podeljena celina.",
    steps: ["Zapamti: dole je imenilac.", "Broj ispod crte je imenilac."],
  },
  {
    prompt: "U razlomku 3/4, koji broj je brojilac?",
    answer: "3",
    wrong: ["4", "7", "1"],
    explanation: "Brojilac je broj iznad crte, a u razlomku 3/4 to je 3.",
    steps: ["Pronađi broj iznad crte.", "Iznad crte je 3, pa je brojilac 3."],
  },
  {
    prompt: "U razlomku 5/8, koji broj je imenilac?",
    answer: "8",
    wrong: ["5", "3", "13"],
    explanation: "Imenilac je broj ispod crte, a u razlomku 5/8 to je 8.",
    steps: ["Pronađi broj ispod crte.", "Ispod crte je 8, pa je imenilac 8."],
  },
  {
    prompt: "Koji razlomak je veći: 1/2 ili 1/4?",
    answer: "1/2",
    wrong: ["1/4"],
    count: 2,
    explanation: "Što više delova ima celina, to je svaki deo manji. Polovina je veća od četvrtine: 1/2 > 1/4.",
    steps: ["Zamisli tortu podeljenu na 2 jednaka dela i na 4 jednaka dela.", "Veći komad je polovina, pa je 1/2 > 1/4."],
  },
  {
    prompt: "Koji razlomak je veći: 1/2 ili 1/10?",
    answer: "1/2",
    wrong: ["1/10"],
    count: 2,
    explanation: "Polovina je veća od desetine: 1/2 > 1/10.",
    steps: ["Desetina je jedan mali deo od deset jednakih delova.", "Polovina je mnogo veća, pa je 1/2 > 1/10."],
  },
  {
    prompt: "Koji razlomak je veći: 1/4 ili 1/10?",
    answer: "1/4",
    wrong: ["1/10"],
    count: 2,
    explanation: "Četvrtina je veća od desetine: 1/4 > 1/10.",
    steps: ["Četvrtina je jedan od 4 dela, a desetina jedan od 10 delova.", "4 dela su veći komadi od 10 delova, pa je 1/4 > 1/10."],
  },
  {
    prompt: "Šta je veće: polovina ili četvrtina?",
    answer: "polovina",
    wrong: ["četvrtina", "jednako je", "ne može se uporediti"],
    explanation: "Polovina (1/2) je veća od četvrtine (1/4): 1/2 > 1/4 > 1/10.",
    steps: ["Polovina znači podeljeno na 2 dela, a četvrtina na 4 dela.", "Veći deo je polovina."],
  },
]);

/* -------------------------- Prava i duž --------------------------- */

const g2LinesFacts = poolTemplate("g2LinesFacts", [
  {
    prompt: "Šta je prava linija?",
    answer: "linija koja se ne krivi i nema krajeve",
    wrong: ["linija koja ima dva kraja", "linija koja ima jedan kraj", "zaobljena linija"],
    explanation: "Prava linija je ravna i produžava se beskonačno na obe strane, pa nema krajeve.",
    steps: ["Prava se nigde ne krivi.", "Nema ni početak ni kraj, pa se produžava u nedogled."],
  },
  {
    prompt: "Koliko krajeva ima prava linija?",
    answer: "nema krajeva",
    wrong: ["1 kraj", "2 kraja", "3 kraja"],
    explanation: "Prava linija se produžava beskonačno na obe strane, pa nema krajeve.",
    steps: ["Duž ima 2 kraja, a poluprava 1 kraj.", "Prava nema nijedan kraj."],
  },
  {
    prompt: "Koliko krajeva ima poluprava?",
    answer: "1 kraj",
    wrong: ["nema krajeva", "2 kraja", "3 kraja"],
    explanation: "Poluprava ima jedan početak, a na drugu stranu se produžava beskonačno.",
    steps: ["Poluprava počinje u jednoj tački.", "Zato ima 1 kraj (početak)."],
  },
  {
    prompt: "Koliko krajeva ima duž?",
    answer: "2 kraja",
    wrong: ["nema krajeva", "1 kraj", "3 kraja"],
    explanation: "Duž je ograničena sa dve tačke, pa ima dva kraja.",
    steps: ["Duž AB ima kraj u tački A i kraj u tački B.", "Zato duž ima 2 kraja."],
  },
  {
    prompt: "Kako se zove deo prave koji ima jedan početak i nema kraj?",
    answer: "poluprava",
    wrong: ["duž", "prava", "krug"],
    explanation: "Poluprava počinje u jednoj tački i produžava se beskonačno u jednom smeru.",
    steps: ["Duž ima dva kraja, a prava nijedan.", "Deo sa jednim početkom i bez kraja je poluprava."],
  },
  {
    prompt: "Kako se zove deo prave ograničen sa dve tačke?",
    answer: "duž",
    wrong: ["poluprava", "prava", "luk"],
    explanation: "Duž je deo prave između dve tačke, uključujući i te tačke.",
    steps: ["Dve tačke određuju deo prave.", "Taj deo ograničen sa dve tačke zove se duž."],
  },
  {
    prompt: "Koliko tačaka određuje jednu pravu?",
    answer: "2",
    wrong: ["1", "3", "4"],
    explanation: "Kroz jednu tačku prolazi mnogo pravih, ali kroz dve različite tačke prolazi tačno jedna prava.",
    steps: ["Kroz jednu tačku može da prođe mnogo pravih.", "Dve različite tačke određuju tačno jednu pravu."],
  },
  {
    prompt: "Poluprava AB počinje u tački…",
    answer: "A i prolazi kroz B",
    wrong: ["B i prolazi kroz A", "O i nema kraj", "nijednoj tački"],
    explanation: "Zapis AB čitamo kao „poluprava sa početkom u A koja prolazi kroz B“.",
    steps: ["Kod poluprave AB prvo slovo je početak.", "Početak je tačka A, a poluprava prolazi kroz tačku B."],
  },
  {
    prompt: "Da li je prava linija beskonačna?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Prava linija se produžava beskonačno u oba smera i zato je beskonačna.",
    steps: ["Prava nema krajeve.", "Zato je prava linija beskonačna."],
  },
  {
    prompt: "Duž AB je…",
    answer: "deo prave između tačaka A i B",
    wrong: ["beskonačna linija bez krajeva", "linija sa jednim krajem", "zaobljena linija"],
    explanation: "Duž je najkraći put između tačaka A i B — deo prave ograničen tim tačkama.",
    steps: ["Duž ima dva kraja: A i B.", "Zato je duž AB deo prave između tačaka A i B."],
  },
]);

const g2SegmentCompare = inputOrChoice("g2SegmentCompare", (rng, format) => {
  const ab = rng.int(4, 15);
  let cd = rng.int(4, 15);
  while (cd === ab) cd = rng.int(4, 15);
  const cdLonger = cd > ab;
  const longer = Math.max(ab, cd);
  const shorter = Math.min(ab, cd);
  const answer = longer - shorter;
  return numberQ(rng, format, {
    prompt: `Duž AB je dugačka ${ab} cm, a duž CD ${cd} cm. Za koliko je centimetara duža duž ${cdLonger ? "CD" : "AB"} od duži ${cdLonger ? "AB" : "CD"}?`,
    answer,
    distractors: [ab + cd, answer + 1, answer - 1, answer + 2, longer],
    explanation: `Duža duž je ${cdLonger ? "CD" : "AB"} (${longer} cm), a kraća ${cdLonger ? "AB" : "CD"} (${shorter} cm). Razlika je ${longer} − ${shorter} = ${answer} cm.`,
    steps: [
      `Uporedi dužine: ${longer} cm > ${shorter} cm, pa je duža duž ${cdLonger ? "CD" : "AB"}.`,
      `Oduzmi kraću od duže: ${longer} − ${shorter} = ${answer} cm.`,
    ],
  });
});

/* ---------------------- Obim i osna simetrija ---------------------- */

const g2Perimeter = inputOrChoice("g2Perimeter", (rng, format) => {
  const mode = rng.int(0, 2);
  if (mode === 0) {
    const a = rng.int(3, 15);
    const answer = 4 * a;
    return numberQ(rng, format, {
      prompt: `Kvadrat ima stranicu ${a} cm. Koliki je njegov obim?`,
      answer,
      distractors: [a * a, 2 * a, 3 * a, answer + 2, answer - 2],
      explanation: `Kvadrat ima 4 jednake stranice: O = 4 × a = 4 × ${a} = ${answer} cm.`,
      steps: ["Zapiši formulu za obim kvadrata: O = 4 × a.", `Uvrsti: O = 4 × ${a} = ${answer} cm.`],
    });
  }
  if (mode === 1) {
    const a = rng.int(4, 20);
    let b = rng.int(3, 18);
    if (a === b) b = a === 3 ? 4 : a - 1;
    const answer = 2 * (a + b);
    return numberQ(rng, format, {
      prompt: `Pravougaonik ima stranice ${a} cm i ${b} cm. Koliki je njegov obim?`,
      answer,
      distractors: [a + b, a * b, 2 * a + b, answer + 2, answer - 2],
      explanation: `Obim pravougaonika je O = 2 × (a + b) = 2 × (${a} + ${b}) = ${answer} cm.`,
      steps: [`Saberi dužinu i širinu: ${a} + ${b} = ${a + b} cm.`, `Pomnoži sa 2: 2 × ${a + b} = ${answer} cm.`],
    });
  }
  const a = rng.int(3, 12);
  const b = rng.int(3, 12);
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

const g2Symmetry = poolTemplate("g2Symmetry", [
  {
    prompt: "Koliko osa simetrije ima kvadrat?",
    answer: "4",
    wrong: ["2", "1", "8"],
    explanation: "Kvadrat ima 4 ose simetrije: dve kroz sredine naspramnih stranica i dve dijagonale.",
    steps: ["Presavij kvadrat po vertikalnoj i horizontalnoj sredini — delovi se poklope.", "Presavij ga i po obe dijagonale — opet se poklope. Ukupno 4 ose."],
  },
  {
    prompt: "Koliko osa simetrije ima pravougaonik (koji nije kvadrat)?",
    answer: "2",
    wrong: ["4", "1", "0"],
    explanation: "Pravougaonik koji nije kvadrat ima 2 ose simetrije: kroz sredine naspramnih stranica. Dijagonale to nisu.",
    steps: ["Presavij pravougaonik po vertikalnoj i horizontalnoj sredini — delovi se poklope.", "Dijagonale ga ne dele na dva podudarna dela, pa ukupno ima 2 ose."],
  },
  {
    prompt: "Koliko osa simetrije ima krug?",
    answer: "Beskonačno mnogo",
    wrong: ["1", "2", "4"],
    explanation: "Svaka prava koja prolazi kroz centar kruga je osa simetrije, a takvih pravih ima beskonačno mnogo.",
    steps: ["Svaka prava kroz centar deli krug na dva jednaka dela.", "Kroz centar prolazi beskonačno mnogo pravih, pa krug ima beskonačno mnogo osa simetrije."],
  },
  {
    prompt: "Koliko osa simetrije ima jednakokraki trougao?",
    answer: "1",
    wrong: ["0", "2", "3"],
    explanation: "Jednakokraki trougao ima 1 osu simetrije: simetralu osnovice (ona prolazi kroz teme naspram osnovice).",
    steps: ["Kraci su jednaki, pa se trougao može presaviti po simetrali osnovice.", "Druge ose ne postoje, pa je to 1 osa simetrije."],
  },
  {
    prompt: "Koliko osa simetrije ima jednakostranični trougao?",
    answer: "3",
    wrong: ["1", "2", "6"],
    explanation: "Jednakostranični trougao ima 3 ose simetrije — po jednu kroz svako teme i sredinu naspramne stranice.",
    steps: ["Sve tri stranice su jednake, pa su i sve tri težišnice ujedno ose simetrije.", "Zato jednakostranični trougao ima 3 ose simetrije."],
  },
  {
    prompt: "Koliko osa simetrije ima raznostrani trougao?",
    answer: "0",
    wrong: ["1", "2", "3"],
    explanation: "Raznostrani trougao nema nijednu osu simetrije jer su mu sve stranice različite.",
    steps: ["Nijedna stranica nije jednaka drugoj, pa nema presečne linije duž koje bi se delovi poklopili.", "Zato ima 0 osa simetrije."],
  },
  {
    prompt: "Šta je osa simetrije?",
    answer: "prava koja deli figuru na dva podudarna dela",
    wrong: ["tačka oko koje se figura obrne", "najduža stranica figure", "krug upisan u figuru"],
    explanation: "Osa simetrije je prava duž koje, kada presavijemo figuru, dva dela padnu jedan na drugi (podudarna su).",
    steps: ["Osna simetrija znači da se figura preslikavanjem preko prave poklapa sa sobom.", "Ta prava zove se osa simetrije i deli figuru na dva podudarna dela."],
  },
  {
    prompt: "Da li se osnosimetrična figura može presaviti duž ose simetrije tako da se dva dela poklope?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Upravo to znači osna simetrija: preslikavanjem preko ose simetrije figura se poklapa sa sobom.",
    steps: ["Osa simetrije deli figuru na dva podudarna dela.", "Kada se presavije duž ose, ta dva dela se poklope."],
  },
  {
    prompt: "Koja figura ima tačno 4 ose simetrije?",
    answer: "kvadrat",
    wrong: ["pravougaonik", "krug", "jednakostranični trougao"],
    explanation: "Kvadrat ima 4 ose simetrije; pravougaonik 2, krug beskonačno mnogo, a jednakostranični trougao 3.",
    steps: ["Proveri svaku figuru: pravougaonik ima 2 ose, krug beskonačno mnogo.", "Kvadrat ima tačno 4 ose simetrije."],
  },
  {
    prompt: "Da li pravougaonik koji nije kvadrat ima 4 ose simetrije?",
    answer: "Ne",
    wrong: ["Da"],
    count: 2,
    explanation: "Pravougaonik koji nije kvadrat ima samo 2 ose simetrije — dijagonale nisu ose simetrije.",
    steps: ["Presavijanjem po dijagonali delovi se ne poklope.", "Zato pravougaonik ima 2, a ne 4 ose simetrije."],
  },
]);

/* ------------------- Dužina, masa i zapremina --------------------- */

interface MeasureFact {
  big: [string, string, string];
  small: string;
  factor: number;
}

const SMALL_MEASURE_FACTS: MeasureFact[] = [
  { big: ["centimetar", "centimetra", "centimetara"], small: "milimetara", factor: 10 },
  { big: ["metar", "metra", "metara"], small: "centimetara", factor: 100 },
  { big: ["kilometar", "kilometra", "kilometara"], small: "metara", factor: 1000 },
  { big: ["kilogram", "kilograma", "kilograma"], small: "grama", factor: 1000 },
  { big: ["litar", "litra", "litara"], small: "mililitara", factor: 1000 },
];

const g2UnitsSmall = inputOrChoice("g2UnitsSmall", (rng, format) => {
  const fact = rng.pick(SMALL_MEASURE_FACTS);
  const n = rng.int(2, fact.factor >= 1000 ? 5 : 8);
  const answer = n * fact.factor;
  const bigForm = srPlural(n, fact.big[0], fact.big[1], fact.big[2]);
  return numberQ(rng, format, {
    prompt: `Koliko ${fact.small} ima ${n} ${bigForm}?`,
    answer,
    distractors: [answer + fact.factor, answer - fact.factor, answer + 10, answer + fact.factor / 10, answer - 10],
    explanation: `1 ${fact.big[0]} = ${fact.factor} ${fact.small}, pa ${n} ${bigForm} ima ${n} × ${fact.factor} = ${answer} ${fact.small}.`,
    steps: [`Zapiši: 1 ${fact.big[0]} = ${fact.factor} ${fact.small}.`, `Pomnoži: ${n} × ${fact.factor} = ${answer}.`],
  });
});

const g2UnitChoice = poolTemplate("g2UnitChoice", [
  {
    prompt: "Kojom jedinicom najbolje merimo dužinu olovke?",
    answer: "centimetar (cm)",
    wrong: ["kilometar (km)", "metar (m)", "milimetar (mm)"],
    explanation: "Olovka je dugačka nekoliko centimetara, pa njenu dužinu merimo centimetrima.",
    steps: ["Olovka je kratka — manja od metra.", "Zato je najbolja jedinica centimetar (cm)."],
  },
  {
    prompt: "Kojom jedinicom merimo rastojanje između dva grada?",
    answer: "kilometar (km)",
    wrong: ["centimetar (cm)", "milimetar (mm)", "metar (m)"],
    explanation: "Rastojanja između gradova su velika, pa ih merimo kilometrima.",
    steps: ["Gradovi su daleko jedan od drugog.", "Za velika rastojanja koristimo kilometar (km)."],
  },
  {
    prompt: "Kojom jedinicom najbolje merimo masu jabuke?",
    answer: "gram (g)",
    wrong: ["kilogram (kg)", "litar (l)", "metar (m)"],
    explanation: "Jabuka je laka, pa njenu masu merimo gramima.",
    steps: ["Jabuka je mnogo lakša od 1 kilograma.", "Zato je najbolja jedinica gram (g)."],
  },
  {
    prompt: "Kojom jedinicom merimo masu čoveka?",
    answer: "kilogram (kg)",
    wrong: ["gram (g)", "litar (l)", "centimetar (cm)"],
    explanation: "Masa čoveka se meri kilogramima.",
    steps: ["Čovek je težak više desetina kilograma.", "Zato masu čoveka merimo u kilogramima (kg)."],
  },
  {
    prompt: "Kojom jedinicom merimo količinu mleka u flaši?",
    answer: "litar (l)",
    wrong: ["kilogram (kg)", "metar (m)", "kilometar (km)"],
    explanation: "Zapremina tečnosti (mleka, vode, soka) meri se litrima.",
    steps: ["Mleko je tečnost.", "Zapreminu tečnosti merimo litrima (l)."],
  },
  {
    prompt: "Kojom jedinicom najbolje merimo debljinu lista papira?",
    answer: "milimetar (mm)",
    wrong: ["kilometar (km)", "metar (m)", "litar (l)"],
    explanation: "List papira je veoma tanak, pa je najbolja jedinica milimetar.",
    steps: ["Debljina lista je veoma mala.", "Zato koristimo najmanju jedinicu za dužinu — milimetar (mm)."],
  },
  {
    prompt: "Kojom jedinicom merimo vodu u čaši?",
    answer: "mililitar (ml)",
    wrong: ["litar (l)", "kilogram (kg)", "centimetar (cm)"],
    explanation: "U čašu staje mnogo manje od jednog litra, pa njenu zapreminu merimo mililitrima.",
    steps: ["Čaša je mala posuda.", "1 litar = 1000 mililitara, pa zapreminu u čaši merimo mililitrima (ml)."],
  },
  {
    prompt: "Šta je veće: 1 kilogram ili 1000 grama?",
    answer: "Jednako je",
    wrong: ["1 kilogram je veći", "1000 grama je veće", "Ne može se uporediti"],
    explanation: "1 kilogram = 1000 grama, pa su te dve mase jednake.",
    steps: ["Zapamti: 1 kg = 1000 g.", "Zato je 1 kilogram jednako kao 1000 grama."],
  },
  {
    prompt: "Kojom jedinicom merimo dužinu školske klupe?",
    answer: "metar (m)",
    wrong: ["kilometar (km)", "milimetar (mm)", "litar (l)"],
    explanation: "Klupa je dugačka oko metar, pa njenu dužinu najbolje merimo metrima.",
    steps: ["Klupa je veća od olovke, a manja od ulice.", "Zato koristimo metar (m)."],
  },
]);

/* ------------------------------ Vreme ------------------------------ */

const g2TimeUnits = inputOrChoice("g2TimeUnits", (rng, format) => {
  const mode = rng.chance(0.6) ? "convert" : rng.chance(0.5) ? "half" : "hoursMinutes";
  if (mode === "convert") {
    const isMinute = rng.chance(0.5);
    const big = isMinute ? ["minut", "minuta", "minuta"] : ["sat", "sata", "sati"];
    const small = isMinute ? "sekundi" : "minuta";
    const n = rng.int(2, 5);
    const answer = n * 60;
    const bigForm = srPlural(n, big[0], big[1], big[2]);
    return numberQ(rng, format, {
      prompt: `Koliko ${small} ima ${n} ${bigForm}?`,
      answer,
      distractors: [answer + 60, answer - 60, answer + 30, answer - 30, n * 100],
      explanation: `1 ${big[0]} = 60 ${small}, pa ${n} ${bigForm} ima ${n} × 60 = ${answer} ${small}.`,
      steps: [`Zapiši: 1 ${big[0]} = 60 ${small}.`, `Pomnoži: ${n} × 60 = ${answer}.`],
    });
  }
  if (mode === "half") {
    const halfHour = rng.chance(0.5);
    const answer = 30;
    return numberQ(rng, format, {
      prompt: halfHour ? "Koliko minuta ima pola sata?" : "Koliko sekundi ima pola minuta?",
      answer,
      distractors: [15, 45, 60, 20, 90],
      explanation: halfHour ? "Pola sata = 60 ÷ 2 = 30 minuta." : "Pola minuta = 60 ÷ 2 = 30 sekundi.",
      steps: ["1 sat = 60 minuta, 1 minut = 60 sekundi.", `Pola iznosi 60 ÷ 2 = ${answer}.`],
    });
  }
  const h = rng.int(1, 3);
  const m = rng.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50]);
  const answer = h * 60 + m;
  const bigForm = srPlural(h, "sat", "sata", "sati");
  return numberQ(rng, format, {
    prompt: `Koliko minuta ima ${h} ${bigForm} i ${m} minuta?`,
    answer,
    distractors: [h * 60 + m + 10, h * 100 + m, h * 60, answer - 10, m * 60 + h],
    explanation: `1 sat = 60 minuta, pa ${h} ${bigForm} = ${h * 60} minuta. Zatim ${h * 60} + ${m} = ${answer} minuta.`,
    steps: [`Preračunaj sate: ${h} × 60 = ${h * 60} minuta.`, `Dodaj minute: ${h * 60} + ${m} = ${answer} minuta.`],
  });
});

const pad2 = (value: number) => String(value).padStart(2, "0");

const g2ClockMinutes = inputOrChoice("g2ClockMinutes", (rng, format) => {
  const mode = rng.int(0, 2);
  if (mode === 0) {
    const h = rng.int(1, 11);
    const minute = rng.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
    const answer = 60 - minute;
    return numberQ(rng, format, {
      prompt: `Sat pokazuje ${h}:${pad2(minute)}. Koliko je minuta do ${h + 1}:00?`,
      answer,
      distractors: [minute, answer + 5, answer - 5, 60, 30],
      explanation: `Duga kazaljka pokazuje ${minute} minuta, pa je do punog sata ostalo 60 − ${minute} = ${answer} minuta.`,
      steps: [
        `Od ${h}:00 do ${h}:${pad2(minute)} prošlo je ${minute} minuta.`,
        `Do ${h + 1}:00 ima 60 − ${minute} = ${answer} minuta.`,
      ],
    });
  }
  if (mode === 1) {
    const number = rng.int(1, 11);
    const answer = number * 5;
    return numberQ(rng, format, {
      prompt: `Velika kazaljka pokazuje broj ${number}. Koliko je minuta prošlo od punog sata?`,
      answer,
      distractors: [number, answer + 5, answer - 5, 60 - answer, number * 10],
      explanation: `Svaki broj na satu vredi 5 minuta, pa ${number} znači ${number} × 5 = ${answer} minuta.`,
      steps: ["Velika kazaljka pokazuje minute: svaki broj je 5 minuta.", `${number} × 5 = ${answer} minuta.`],
    });
  }
  const h = rng.int(1, 11);
  const minute = rng.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
  return numberQ(rng, format, {
    prompt: `Sat pokazuje ${h}:${pad2(minute)}. Koliko je minuta prošlo od ${h}:00?`,
    answer: minute,
    distractors: [60 - minute, minute + 5, minute - 5, h * 5, 30],
    explanation: `Duga kazaljka pokazuje minute: ${minute} minuta je prošlo od ${h}:00.`,
    steps: [`Od ${h}:00 do ${h}:${pad2(minute)} prošlo je ${minute} minuta.`, `Zato je odgovor ${minute}.`],
  });
});

const g2TimeDuration = inputOrChoice("g2TimeDuration", (rng, format) => {
  const startHour = rng.int(8, 17);
  const startMinute = rng.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50]);
  const first = 60 - startMinute;
  const maxSecond = Math.min(45, 90 - first);
  const second = rng.pick([5, 10, 15, 20, 25, 30, 35, 40, 45].filter((value) => value <= maxSecond));
  const answer = first + second;
  const endHour = startHour + 1;
  const start = `${startHour}:${pad2(startMinute)}`;
  const end = `${endHour}:${pad2(second)}`;
  return numberQ(rng, format, {
    prompt: `Autobus kreće u ${start} i stiže u ${end}. Koliko minuta putuje?`,
    answer,
    distractors: [answer + 5, answer - 5, answer + 10, first, second, Math.abs(first - second)],
    explanation: `Od ${start} do ${endHour}:00 ima ${first} minuta, a od ${endHour}:00 do ${end} još ${second} minuta. Ukupno: ${first} + ${second} = ${answer} minuta.`,
    steps: [
      `Do sledećeg punog sata (${endHour}:00) ima ${first} minuta.`,
      `Od ${endHour}:00 do ${end} ima još ${second} minuta.`,
      `Saberi: ${first} + ${second} = ${answer} minuta.`,
    ],
  });
});

export const grade2Templates: GradivoQuizTemplate[] = [
  g2AddSub100,
  g2MissingTerm100,
  g2Brackets,
  g2Equation,
  g2Inequality,
  g2TimesTable,
  g2MissingFactor,
  g2DivideTable,
  g2MissingDividend,
  g2DivideFacts,
  g2OrderOfOperations,
  g2OrderLeftToRight,
  g2HalfQuarterTenth,
  g2FractionTerms,
  g2LinesFacts,
  g2SegmentCompare,
  g2Perimeter,
  g2Symmetry,
  g2UnitsSmall,
  g2UnitChoice,
  g2TimeUnits,
  g2ClockMinutes,
  g2TimeDuration,
];
