import { gcd, simplify, type Fraction } from "@/lib/engine/fractions";
import {
  choiceQ,
  decimalText,
  fixedChoiceQ,
  fractionQ,
  fractionText,
  inputOrChoice,
  numberQ,
  poolTemplate,
  quizTemplate,
  round2,
  signedText,
} from "../helpers";
import type { GradivoQuizTemplate } from "../types";

/* ------------------------------------------------------------------ */
/* 6. razred — celi i racionalni brojevi, trougao, četvorougao,         */
/* površine                                                             */
/* ------------------------------------------------------------------ */

const signedParen = (n: number) => (n < 0 ? `(${signedText(n)})` : String(n));
const multX = (a: number) => (a === 1 ? "x" : a === -1 ? "−x" : `${signedText(a)} × x`);

const SMALL_POS_FRACTIONS: Array<{ n: number; d: number }> = [
  { n: 1, d: 2 },
  { n: 1, d: 3 },
  { n: 2, d: 3 },
  { n: 1, d: 4 },
  { n: 3, d: 4 },
  { n: 1, d: 5 },
  { n: 2, d: 5 },
  { n: 3, d: 5 },
  { n: 4, d: 5 },
  { n: 1, d: 6 },
  { n: 5, d: 6 },
  { n: 1, d: 8 },
  { n: 3, d: 8 },
  { n: 5, d: 8 },
  { n: 7, d: 8 },
];

const DECIMAL_FRACTION_PAIRS: Array<{ n: number; d: number; base: number }> = [
  { n: 1, d: 2, base: 10 },
  { n: 1, d: 4, base: 100 },
  { n: 3, d: 4, base: 100 },
  { n: 1, d: 5, base: 10 },
  { n: 2, d: 5, base: 10 },
  { n: 3, d: 5, base: 10 },
  { n: 4, d: 5, base: 10 },
  { n: 3, d: 2, base: 10 },
  { n: 5, d: 2, base: 10 },
  { n: 1, d: 20, base: 100 },
  { n: 3, d: 20, base: 100 },
  { n: 7, d: 20, base: 100 },
  { n: 9, d: 20, base: 100 },
  { n: -1, d: 2, base: 10 },
  { n: -1, d: 4, base: 100 },
  { n: -3, d: 4, base: 100 },
  { n: -3, d: 5, base: 10 },
];

/* ---------------------------- Celi brojevi -------------------------- */

const g6AbsoluteValue = inputOrChoice("g6AbsoluteValue", (rng, format) => {
  const magnitude = rng.int(1, 100);
  const negative = rng.chance(0.6);
  const shown = negative ? -magnitude : magnitude;
  const answer = magnitude;
  return numberQ(rng, format, {
    prompt: `Koliko je |${signedText(shown)}|?`,
    answer,
    distractors: [answer + 1, answer - 1, negative ? -answer : answer + 2, answer + 10, answer - 10, -shown],
    explanation: `Apsolutna vrednost broja je rastojanje od nule, pa je uvek nenegativna: |${signedText(shown)}| = ${answer}.`,
    steps: [
      "Apsolutna vrednost je udaljenost broja od nule na brojevnoj pravoj.",
      `|${signedText(shown)}| = ${answer}.`,
    ],
  });
});

const g6CompareIntegers = quizTemplate("g6CompareIntegers", ["choice"], (rng) => {
  const a = rng.int(-20, 20);
  const b = rng.chance(0.15) ? a : rng.int(-20, 20);
  const symbol = a < b ? "<" : a > b ? ">" : "=";
  return fixedChoiceQ({
    prompt: `Koji znak treba da stoji na mestu ?: ${signedText(a)} ? ${signedText(b)}`,
    answer: symbol,
    options: ["<", ">", "="],
    explanation: `Na brojevnoj pravoj manji broj je levo, a veći desno. Za negativne brojeve važi da je manji onaj sa većom apsolutnom vrednošću: ${signedText(a)} ${symbol} ${signedText(b)}.`,
    steps: [
      "Zamisli brojevnu pravu sa nulom u sredini.",
      `Uporedi položaj brojeva ${signedText(a)} i ${signedText(b)}: ${signedText(a)} ${symbol} ${signedText(b)}.`,
    ],
  });
});

const g6Opposite = inputOrChoice("g6Opposite", (rng, format) => {
  const n = rng.int(2, 20) * (rng.chance(0.5) ? -1 : 1);
  const answer = -n;
  return numberQ(rng, format, {
    allowNegative: true,
    prompt: `Koji je broj suprotan broju ${signedText(n)}?`,
    answer,
    distractors: [n, answer + 1, answer - 1, Math.abs(n), -answer * 2, answer + 2],
    explanation: `Suprotni brojevi su jednako udaljeni od nule sa različitih strana i njihov zbir je 0: ${signedText(n)} + (${signedText(answer)}) = 0.`,
    steps: [
      `Promeni znak broja ${signedText(n)}.`,
      `Suprotan broj je ${signedText(answer)}, jer je ${signedText(n)} + (${signedText(answer)}) = 0.`,
    ],
  });
});

const g6IntegerAddSub = inputOrChoice("g6IntegerAddSub", (rng, format) => {
  const a = rng.pick([-1, 1]) * rng.int(2, 15);
  const b = rng.pick([-1, 1]) * rng.int(2, 15);
  const addition = rng.chance(0.5);
  const answer = addition ? a + b : a - b;
  const sameSign = addition ? a * b > 0 : a * -b > 0;
  const expr = `${signedParen(a)} ${addition ? "+" : "−"} ${signedParen(b)}`;
  const transformed = addition
    ? null
    : `${signedParen(a)} + ${signedParen(-b)}`;
  return numberQ(rng, format, {
    allowNegative: true,
    prompt: `Koliko je ${expr}?`,
    answer,
    distractors: [
      -(a + b),
      a + b,
      a - b,
      -answer,
      answer + 1,
      answer - 1,
      answer + 10,
      answer - 10,
    ],
    explanation: addition
      ? sameSign
        ? "Brojevi su istog znaka: saberi apsolutne vrednosti i zadrži taj znak."
        : "Brojevi su različitih znakova: oduzmi manju apsolutnu vrednost od veće i zadrži znak broja sa većom apsolutnom vrednošću."
      : "Oduzimanje a − b = a + (−b): promeni znak drugog broja i zatim saberi.",
    steps: addition
      ? [
          sameSign
            ? `Isti znak → saberi apsolutne vrednosti: ${Math.abs(a)} + ${Math.abs(b)} = ${Math.abs(answer)} i zadrži znak.`
            : `Različiti znakovi → oduzmi apsolutne vrednosti: ${Math.max(Math.abs(a), Math.abs(b))} − ${Math.min(Math.abs(a), Math.abs(b))} = ${Math.abs(answer)} i zadrži znak broja sa većom apsolutnom vrednošću.`,
          `${expr} = ${signedText(answer)}.`,
        ]
      : [
          `Prepiši oduzimanje kao sabiranje: ${transformed}.`,
          `${transformed} = ${signedText(answer)}.`,
        ],
  });
});

const g6IntegerMulDiv = inputOrChoice("g6IntegerMulDiv", (rng, format) => {
  const multiply = rng.chance(0.5);
  if (multiply) {
    const a = rng.pick([-1, 1]) * rng.int(2, 12);
    const b = rng.pick([-1, 1]) * rng.int(2, 12);
    const answer = a * b;
    const positive = a * b > 0;
    return numberQ(rng, format, {
      allowNegative: true,
      prompt: `Koliko je ${signedParen(a)} × ${signedParen(b)}?`,
      answer,
      distractors: [-answer, answer + 1, answer - 1, Math.abs(answer), answer + 10, answer - 10],
      explanation: `Pravilo znakova: ${positive ? "isti znakovi → rezultat je pozitivan" : "različiti znakovi → rezultat je negativan"}. ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(answer)}, pa je rezultat ${signedText(answer)}.`,
      steps: [
        `Odredi znak: ${positive ? "(−)·(−) = + ili (+)·(+) = +" : "(+)·(−) = − ili (−)·(+) = −"}.`,
        `Pomnoži apsolutne vrednosti: ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(answer)}.`,
        `Zato je ${signedParen(a)} × ${signedParen(b)} = ${signedText(answer)}.`,
      ],
    });
  }
  const divisor = rng.pick([-1, 1]) * rng.int(2, 9);
  const quotient = rng.pick([-1, 1]) * rng.int(2, 12);
  const dividend = divisor * quotient;
  const positive = dividend * divisor > 0;
  return numberQ(rng, format, {
    allowNegative: true,
    prompt: `Koliko je ${signedParen(dividend)} ÷ ${signedParen(divisor)}?`,
    answer: quotient,
    distractors: [-quotient, quotient + 1, quotient - 1, Math.abs(quotient), quotient + 10, quotient - 10],
    explanation: `Pravilo znakova: ${positive ? "isti znakovi → količnik je pozitivan" : "različiti znakovi → količnik je negativan"}. ${Math.abs(dividend)} ÷ ${Math.abs(divisor)} = ${Math.abs(quotient)}, pa je količnik ${signedText(quotient)}.`,
    steps: [
      `Odredi znak količnika: ${positive ? "isti znakovi → +" : "različiti znakovi → −"}.`,
      `Podeli apsolutne vrednosti: ${Math.abs(dividend)} ÷ ${Math.abs(divisor)} = ${Math.abs(quotient)}.`,
      `Zato je ${signedParen(dividend)} ÷ ${signedParen(divisor)} = ${signedText(quotient)}.`,
    ],
  });
});

const g6IntegerEquation = inputOrChoice("g6IntegerEquation", (rng, format) => {
  const x = rng.pick([-1, 1]) * rng.int(1, 9);
  const a = rng.pick([-1, 1]) * rng.int(2, 9);
  const mode = rng.int(0, 4);
  if (mode === 0) {
    const b = x + a;
    const eq = a > 0 ? `x + ${a} = ${signedText(b)}` : `x − ${-a} = ${signedText(b)}`;
    return numberQ(rng, format, {
      allowNegative: true,
      prompt: `Reši jednačinu: ${eq}. Koliko je x?`,
      answer: x,
      distractors: [b - a, b + a, -x, x + 1, x - 1, x + 2],
      explanation: `Nepoznati sabirak je zbir minus poznati sabirak: x = ${signedText(b)} − ${signedParen(a)} = ${signedText(x)}.`,
      steps: [
        `Prebaci ${signedText(a)} na desnu stranu: x = ${signedText(b)} − ${signedParen(a)}.`,
        `Izračunaj: x = ${signedText(x)}. Provera: ${signedText(x)} + ${signedParen(a)} = ${signedText(b)}.`,
      ],
    });
  }
  if (mode === 1) {
    const b = x - a;
    const eq = a > 0 ? `x − ${a} = ${signedText(b)}` : `x + ${-a} = ${signedText(b)}`;
    return numberQ(rng, format, {
      allowNegative: true,
      prompt: `Reši jednačinu: ${eq}. Koliko je x?`,
      answer: x,
      distractors: [b + a, b - a, -x, x + 1, x - 1, x + 2],
      explanation: `Nepoznati umanjenik je razlika plus umanjenik: x = ${signedText(b)} + ${signedParen(a)} = ${signedText(x)}.`,
      steps: [
        `Prebaci ${signedParen(a)} na desnu stranu: x = ${signedText(b)} + ${signedParen(a)}.`,
        `Izračunaj: x = ${signedText(x)}. Provera: ${signedText(x)} − ${signedParen(a)} = ${signedText(b)}.`,
      ],
    });
  }
  if (mode === 2) {
    const b = a * x;
    const eq = `${multX(a)} = ${signedText(b)}`;
    return numberQ(rng, format, {
      allowNegative: true,
      prompt: `Reši jednačinu: ${eq}. Koliko je x?`,
      answer: x,
      distractors: [-x, x + 1, x - 1, x + 2, b - a],
      explanation: `Nepoznati činilac je količnik: x = ${signedText(b)} ÷ ${signedParen(a)} = ${signedText(x)}.`,
      steps: [
        `${multX(a)} = ${signedText(b)} → podeli obe strane sa ${signedParen(a)}.`,
        `x = ${signedText(b)} ÷ ${signedParen(a)} = ${signedText(x)}.`,
        `Provera: ${signedParen(a)} × ${signedParen(x)} = ${signedText(b)}.`,
      ],
    });
  }
  if (mode === 3) {
    const b = rng.int(-9, 9);
    const left = a * b;
    const eq = `x ÷ ${signedParen(a)} = ${signedText(b)}`;
    return numberQ(rng, format, {
      allowNegative: true,
      prompt: `Reši jednačinu: ${eq}. Koliko je x?`,
      answer: left,
      distractors: [-left, left + 1, left - 1, left + Math.abs(a), b - a, left + a],
      explanation: `Nepoznati deljenik je proizvod količnika i delioca: x = ${signedText(b)} × ${signedParen(a)} = ${signedText(left)}.`,
      steps: [
        `Pomnoži obe strane sa ${signedParen(a)}: x = ${signedText(b)} × ${signedParen(a)}.`,
        `Izračunaj: x = ${signedText(left)}. Provera: ${signedText(left)} ÷ ${signedParen(a)} = ${signedText(b)}.`,
      ],
    });
  }
  const divisor = rng.pick([-1, 1]) * rng.int(2, 9);
  const quotient = rng.pick([-1, 1]) * rng.int(2, 9);
  const dividend = divisor * quotient;
  const eq = `${signedText(dividend)} ÷ x = ${signedText(quotient)}`;
  return numberQ(rng, format, {
    allowNegative: true,
    prompt: `Reši jednačinu: ${eq}. Koliko je x?`,
    answer: divisor,
    distractors: [-divisor, divisor + 1, divisor - 1, dividend * quotient, quotient + divisor, divisor + 2],
    explanation: `Nepoznati delilac je količnik deljenika i količnika: x = ${signedText(dividend)} ÷ ${signedParen(quotient)} = ${signedText(divisor)}.`,
    steps: [
      `Podeli deljenik količnikom: x = ${signedText(dividend)} ÷ ${signedParen(quotient)}.`,
      `Izračunaj: x = ${signedText(divisor)}. Provera: ${signedText(dividend)} ÷ ${signedParen(divisor)} = ${signedText(quotient)}.`,
    ],
  });
});

/* ------------------------- Uglovi i stranice ------------------------ */

const g6TriangleAngles = inputOrChoice("g6TriangleAngles", (rng, format) => {
  const a = rng.int(30, 80);
  const b = rng.int(25, Math.min(85, 155 - a));
  const c = 180 - a - b;
  return numberQ(rng, format, {
    prompt: `Dva unutrašnja ugla trougla su ${a}° i ${b}°. Koliki je treći ugao?`,
    answer: c,
    distractors: [180 - a, 180 - b, a + b, c + 10, c - 10, 360 - a - b],
    explanation: `Zbir unutrašnjih uglova trougla je 180°: γ = 180° − ${a}° − ${b}° = ${c}°.`,
    steps: [`Zbir sva tri ugla je 180°: ${a}° + ${b}° + γ = 180°.`, `γ = 180° − ${a}° − ${b}° = ${c}°.`],
  });
});

const g6ExteriorAngle = inputOrChoice("g6ExteriorAngle", (rng, format) => {
  if (rng.chance(0.5)) {
    const a = rng.int(25, 75);
    const b = rng.int(25, Math.min(75, 150 - a));
    const answer = a + b;
    return numberQ(rng, format, {
      prompt: `Spoljašnji ugao trougla jednak je zbiru dva nesusedna unutrašnja ugla. Ako su ta dva ugla ${a}° i ${b}°, koliki je spoljašnji ugao?`,
      answer,
      distractors: [180 - answer, 180 - a, 180 - b, answer + 10, answer - 10, 360 - a - b],
      explanation: `Spoljašnji ugao = zbir dva nesusedna unutrašnja ugla = ${a}° + ${b}° = ${answer}°.`,
      steps: ["Zapiši pravilo: spoljašnji ugao = zbir dva nesusedna unutrašnja ugla.", `${a}° + ${b}° = ${answer}°.`],
    });
  }
  const alpha = rng.int(30, 150);
  const answer = 180 - alpha;
  return numberQ(rng, format, {
    prompt: `Jedan unutrašnji ugao trougla ima ${alpha}°. Kolika je mera njemu odgovarajućeg spoljašnjeg ugla?`,
    answer,
    distractors: [alpha, 90 - alpha > 0 ? 90 - alpha : 30, answer + 10, answer - 10, 360 - alpha],
    explanation: `Unutrašnji i odgovarajući spoljašnji ugao su suplementni: α + α′ = 180°, pa je α′ = 180° − ${alpha}° = ${answer}°.`,
    steps: ["Zbir unutrašnjeg i odgovarajućeg spoljašnjeg ugla je 180°.", `α′ = 180° − ${alpha}° = ${answer}°.`],
  });
});

const g6TriangleFacts = poolTemplate("g6TriangleFacts", [
  {
    prompt: "Zbir unutrašnjih uglova trougla je…",
    answer: "180°",
    wrong: ["360°", "90°", "270°"],
    explanation: "Zbir sva tri unutrašnja ugla svakog trougla je 180°.",
    steps: ["Zapamti: α + β + γ = 180°.", "Zato je zbir unutrašnjih uglova trougla 180°."],
  },
  {
    prompt: "Zbir spoljašnjih uglova trougla (po jedan kod svakog temena) je…",
    answer: "360°",
    wrong: ["180°", "540°", "270°"],
    explanation: "Zbir sva tri spoljašnja ugla trougla je 360°.",
    steps: ["Za svako teme važi α + α′ = 180°, pa je zbir unutrašnjih i spoljašnjih 540°.", "540° − 180° = 360°, pa je zbir spoljašnjih uglova 360°."],
  },
  {
    prompt: "U trouglu je najduža stranica naspram…",
    answer: "najvećeg ugla",
    wrong: ["najmanjeg ugla", "najkraće stranice", "zbira druge dve stranice"],
    explanation: "U trouglu važi: veća stranica leži naspram većeg ugla, pa je najduža stranica naspram najvećeg ugla.",
    steps: ["Uporedi stranice i uglove: veća stranica ⇔ veći ugao.", "Zato je najduža stranica naspram najvećeg ugla."],
  },
  {
    prompt: "U trouglu je najveći ugao naspram…",
    answer: "najduže stranice",
    wrong: ["najkraće stranice", "srednje stranice", "najmanjeg ugla"],
    explanation: "Najveći ugao leži naspram najduže stranice.",
    steps: ["Veći ugao leži naspram veće stranice.", "Zato je najveći ugao naspram najduže stranice."],
  },
  {
    prompt: "Trougao sa svim uglovima manjim od 90° je…",
    answer: "oštrougli",
    wrong: ["pravougli", "tupougli", "jednakokraki"],
    explanation: "Ako su sva tri ugla oštra (manja od 90°), trougao je oštrougli.",
    steps: ["Svi uglovi su manji od 90°.", "Takav trougao zove se oštrougli."],
  },
  {
    prompt: "Trougao sa jednim uglom od 90° je…",
    answer: "pravougli",
    wrong: ["oštrougli", "tupougli", "jednakostranični"],
    explanation: "Trougao koji ima pravi ugao (90°) zove se pravougli trougao.",
    steps: ["Jedan ugao je tačno 90°.", "Trougao sa pravim uglom je pravougli."],
  },
  {
    prompt: "Trougao sa jednim uglom većim od 90° je…",
    answer: "tupougli",
    wrong: ["oštrougli", "pravougli", "jednakokraki"],
    explanation: "Ako trougao ima tup ugao (veći od 90°), zove se tupougli.",
    steps: ["Jedan ugao je veći od 90°.", "Takav trougao je tupougli."],
  },
  {
    prompt: "Spoljašnji ugao trougla jednak je…",
    answer: "zbiru dva nesusedna unutrašnja ugla",
    wrong: ["zbiru sva tri unutrašnja ugla", "razlici dva unutrašnja ugla", "pravom uglu"],
    explanation: "Spoljašnji ugao trougla jednak je zbiru dva nesusedna unutrašnja ugla.",
    steps: ["Spoljašnji i susedni unutrašnji ugao daju 180°.", "Pošto i sva tri unutrašnja daju 180°, spoljašnji je jednak zbiru druga dva unutrašnja."],
  },
  {
    prompt: "Koliko spoljašnjih uglova ima trougao (po jedan kod svakog temena)?",
    answer: "3",
    wrong: ["6", "2", "4"],
    explanation: "Trougao ima tri temena, pa ima i tri spoljašnja ugla (po jedan kod svakog temena).",
    steps: ["Svako teme ima jedan odgovarajući spoljašnji ugao.", "Tri temena → 3 spoljašnja ugla."],
  },
  {
    prompt: "Ako su dva ugla trougla 50° i 60°, koliki je treći?",
    answer: "70°",
    wrong: ["80°", "60°", "50°"],
    explanation: "Zbir uglova je 180°, pa je treći ugao 180° − 50° − 60° = 70°.",
    steps: ["Saberi poznate uglove: 50° + 60° = 110°.", "Oduzmi od 180°: 180° − 110° = 70°."],
  },
]);

/* -------------------------- Podudarnost ----------------------------- */

const g6CongruenceFacts = poolTemplate("g6CongruenceFacts", [
  {
    prompt: "Koji stav podudarnosti znači stranica–ugao–stranica?",
    answer: "SUS",
    wrong: ["USU", "SSS", "SSU"],
    explanation: "SUS znači stranica–ugao–stranica: dve stranice i ugao između njih.",
    steps: ["Prvo slovo S = stranica, U = ugao, S = stranica.", "Zato stranica–ugao–stranica odgovara stavu SUS."],
  },
  {
    prompt: "Šta znači stav SSS?",
    answer: "stranica–stranica–stranica",
    wrong: ["stranica–ugao–stranica", "ugao–stranica–ugao", "stranica–stranica–ugao"],
    explanation: "SSS znači da su dva trougla podudarna ako su im sve tri odgovarajuće stranice jednake.",
    steps: ["Svako S znači stranica.", "Tri S znače stranica–stranica–stranica."],
  },
  {
    prompt: "Šta je potrebno za stav SUS?",
    answer: "dve stranice i ugao između njih",
    wrong: ["dva ugla i stranica između njih", "sve tri stranice", "dve stranice i ugao naspram duže stranice"],
    explanation: "Kod stava SUS treba znati dve stranice i ugao koji se nalazi između njih (između tih stranica).",
    steps: ["SUS = stranica–ugao–stranica.", "Ugao je između dve poznate stranice."],
  },
  {
    prompt: "Šta je potrebno za stav USU?",
    answer: "dva ugla i stranica između njih",
    wrong: ["dve stranice i ugao između njih", "sve tri stranice", "tri ugla"],
    explanation: "Kod stava USU treba znati dva ugla i stranicu koja je između njih.",
    steps: ["USU = ugao–stranica–ugao.", "Stranica se nalazi između dva poznata ugla."],
  },
  {
    prompt: "Kod kog stava ugao mora biti naspram duže stranice?",
    answer: "SSU",
    wrong: ["SUS", "USU", "SSS"],
    explanation: "Stav SSU važi kada su date dve stranice i ugao naspram duže od njih.",
    steps: ["Kod SUS je ugao između stranica, a kod SSU naspram jedne od njih.", "Da bi SSU bio siguran, ugao mora biti naspram duže stranice."],
  },
  {
    prompt: "Ako su dva trougla podudarna, onda su im odgovarajuće stranice…",
    answer: "jednake",
    wrong: ["proporcionalne", "paralelne", "normalne"],
    explanation: "Podudarni trouglovi se mogu poklopiti, pa su im sve odgovarajuće stranice i svi odgovarajući uglovi jednaki.",
    steps: ["Podudarnost znači potpuno poklapanje.", "Zato su odgovarajuće stranice jednake dužine."],
  },
  {
    prompt: "Ako je △ABC ≅ △A₁B₁C₁, onda je stranica AB jednaka…",
    answer: "A₁B₁",
    wrong: ["B₁C₁", "A₁C₁", "BC"],
    explanation: "Kod podudarnosti △ABC ≅ △A₁B₁C₁ odgovarajući redosled temena daje AB = A₁B₁, BC = B₁C₁, AC = A₁C₁.",
    steps: ["A odgovara A₁, a B odgovara B₁.", "Zato je AB = A₁B₁."],
  },
  {
    prompt: "Da li su dva trougla podudarna ako imaju sve tri stranice jednake?",
    answer: "Da, po stavu SSS",
    wrong: ["Ne, potreban je i ugao", "Da, po stavu SUS", "Ne, dovoljne su samo dve stranice"],
    explanation: "Ako su sve tri odgovarajuće stranice jednake, trouglovi su podudarni po stavu SSS.",
    steps: ["Stav SSS: stranica–stranica–stranica.", "Zato su trouglovi sa sve tri jednake odgovarajuće stranice podudarni."],
  },
  {
    prompt: "Koliko najmanje elemenata trougla treba za dokazivanje podudarnosti?",
    answer: "3",
    wrong: ["1", "2", "4"],
    explanation: "Za podudarnost trouglova dovoljna su 3 odgovarajuća elementa, ali samo u kombinacijama SUS, USU, SSS ili SSU.",
    steps: ["Stavovi podudarnosti koriste po tri elementa.", "Zato su najmanje potrebna 3 elementa."],
  },
  {
    prompt: "Kako se piše da su trouglovi ABC i A₁B₁C₁ podudarni?",
    answer: "△ABC ≅ △A₁B₁C₁",
    wrong: ["△ABC ~ △A₁B₁C₁", "△ABC = △A₁B₁C₁", "△ABC ∥ △A₁B₁C₁"],
    explanation: "Podudarnost se označava znakom ≅, a sličnost znakom ~.",
    steps: ["Znak ≅ znači podudarno.", "Zato pišemo △ABC ≅ △A₁B₁C₁."],
  },
  {
    prompt: "Kada su dva trougla podudarna?",
    answer: "kada se mogu poklopiti preslikavanjem",
    wrong: ["kada imaju iste uglove, ali različite stranice", "kada su im sve stranice proporcionalne", "kada imaju istu površinu"],
    explanation: "Podudarni trouglovi imaju jednake odgovarajuće stranice i uglove i mogu se poklopiti preslikavanjem.",
    steps: ["Podudarnost znači poklapanje.", "Ako se jedan trougao preslikavanjem poklopi sa drugim, oni su podudarni."],
  },
]);

const g6TriangleCenters = poolTemplate("g6TriangleCenters", [
  {
    prompt: "U kom preseku se nalazi centar opisanog kruga trougla?",
    answer: "simetrala stranica",
    wrong: ["simetrala uglova", "težišnica", "visina"],
    explanation: "Centar opisanog kruga (O) je presek simetrala stranica i jednako je udaljen od sva tri temena.",
    steps: ["Simetrale stranica su prave normalne na stranice kroz njihove sredine.", "Sve tri se seku u centru opisanog kruga."],
  },
  {
    prompt: "Centar upisanog kruga trougla je presek…",
    answer: "simetrala uglova",
    wrong: ["simetrala stranica", "težišnica", "visina"],
    explanation: "Centar upisanog kruga (I) je presek simetrala uglova i od svake stranice je udaljen za poluprečnik r.",
    steps: ["Simetrala ugla deli ugao na dva jednaka dela.", "Sve tri simetrale uglova seku se u centru upisanog kruga."],
  },
  {
    prompt: "Težište trougla je presek…",
    answer: "težišnica",
    wrong: ["simetrala stranica", "simetrala uglova", "visina"],
    explanation: "Težište (T) je presečna tačka sve tri težišnice trougla.",
    steps: ["Težišnica spaja teme sa sredinom naspramne stranice.", "Sve tri težišnice se seku u težištu."],
  },
  {
    prompt: "Ortocentar trougla je presek…",
    answer: "visina",
    wrong: ["simetrala stranica", "simetrala uglova", "težišnica"],
    explanation: "Ortocentar (H) je tačka u kojoj se seku sve tri visine trougla.",
    steps: ["Visina je normalna na stranicu i prolazi kroz naspramno teme.", "Sve tri visine se seku u ortocentru."],
  },
  {
    prompt: "U kom odnosu težište deli težišnicu računajući od temena?",
    answer: "2 : 1",
    wrong: ["1 : 2", "3 : 1", "1 : 1"],
    explanation: "Težište deli svaku težišnicu u odnosu 2 : 1, računajući od temena: deo od temena do težišta je duplo duži.",
    steps: ["Obeleži težišnicu AT : TM.", "Važi AT : TM = 2 : 1."],
  },
  {
    prompt: "Za koliko je centar upisanog kruga udaljen od svake stranice trougla?",
    answer: "za poluprečnik r",
    wrong: ["za prečnik 2r", "za visinu h", "za dužinu težišnice"],
    explanation: "Centar upisanog kruga je od svake stranice udaljen tačno za poluprečnik r upisanog kruga.",
    steps: ["Upisani krug dodiruje sve tri stranice.", "Rastojanje od centra do stranice je poluprečnik r."],
  },
  {
    prompt: "Kod jednakostraničnog trougla sve četiri značajne tačke se…",
    answer: "poklapaju",
    wrong: ["nalaze na različitim mestima", "nalaze izvan trougla", "poklapaju samo dve"],
    explanation: "Kod jednakostraničnog trougla centar opisanog kruga, centar upisanog kruga, težište i ortocentar su jedna ista tačka.",
    steps: ["Sve težišnice su istovremeno visine, simetrale stranica i simetrale uglova.", "Zato se sve četiri tačke poklapaju."],
  },
  {
    prompt: "Duž koja spaja teme i sredinu naspramne stranice zove se…",
    answer: "težišnica",
    wrong: ["visina", "simetrala ugla", "simetrala duži"],
    explanation: "Duž koja spaja teme sa sredinom naspramne stranice zove se težišnica.",
    steps: ["Počinje u temenu.", "Završava se u sredini naspramne stranice — to je težišnica."],
  },
  {
    prompt: "Duž koja je normalna na stranicu i prolazi kroz naspramno teme zove se…",
    answer: "visina",
    wrong: ["težišnica", "simetrala ugla", "tetiva"],
    explanation: "Visina trougla je normalna duž od temena do prave koja sadrži naspramnu stranicu.",
    steps: ["Normalna je na naspramnu stranicu.", "Spaja teme sa tom stranicom pod pravim uglom — visina."],
  },
  {
    prompt: "Prava koja duž deli na dva jednaka dela pod pravim uglom zove se…",
    answer: "simetrala duži",
    wrong: ["simetrala ugla", "težišnica", "visina"],
    explanation: "Simetrala duži je prava normalna na duž koja prolazi kroz njenu sredinu.",
    steps: ["Prolazi kroz sredinu duži.", "Normalna je na duž — simetrala duži."],
  },
  {
    prompt: "Prava koja polovi ugao trougla zove se…",
    answer: "simetrala ugla",
    wrong: ["simetrala duži", "težišnica", "visina"],
    explanation: "Simetrala ugla je prava koja taj ugao deli na dva jednaka dela.",
    steps: ["Simetrala ugla polovi ugao.", "Zato se prava koja polovi ugao zove simetrala ugla."],
  },
  {
    prompt: "Tačka preseka simetrala stranica jednako je udaljena od…",
    answer: "sva tri temena trougla",
    wrong: ["sve tri stranice trougla", "sva tri težišta", "svih uglova trougla"],
    explanation: "Centar opisanog kruga O jednako je udaljen od svih temena: OA = OB = OC = R.",
    steps: ["Krug opisan oko trougla prolazi kroz sva tri temena.", "Zato je njegov centar jednako udaljen od sva tri temena."],
  },
]);

/* -------------------------- Racionalni brojevi ---------------------- */

const g6RationalCompare = quizTemplate("g6RationalCompare", ["choice"], (rng) => {
  const reducedLeft = simplify(rng.pick([-1, 1]) * rng.int(1, 5), rng.int(2, 5));
  const leftText = fractionText(reducedLeft.n, reducedLeft.d);
  const useFraction = rng.chance(0.65);
  let rightValue: Fraction;
  let rightText: string;
  if (useFraction) {
    let guard = 0;
    do {
      const rawN = rng.pick([-1, 1]) * rng.int(1, 6);
      const rawD = rng.int(2, 6);
      rightValue = simplify(rawN, rawD);
      rightText = `${rawN < 0 ? "−" : ""}${Math.abs(rawN)}/${rawD}`;
      guard++;
    } while (rightText === leftText && guard < 40);
  } else {
    let tenths = rng.pick([-1, 1]) * rng.int(2, 30);
    if (tenths === 0) tenths = 5;
    let guard = 0;
    do {
      rightValue = simplify(tenths, 10);
      rightText = decimalText(tenths / 10);
      if (rightText === leftText) tenths += 10;
      guard++;
    } while (rightText === leftText && guard < 40);
  }
  const cmp = reducedLeft.n * rightValue.d - rightValue.n * reducedLeft.d;
  const symbol = cmp < 0 ? "<" : cmp > 0 ? ">" : "=";
  return fixedChoiceQ({
    prompt: `Koji znak treba da stoji na mestu ?: ${leftText} ? ${rightText}`,
    answer: symbol,
    options: ["<", ">", "="],
    explanation: `Racionalne brojeve upoređujemo tako što ih prevedemo u isti oblik (razlomci sa istim imeniocem ili decimale). Negativan broj je manji od svakog pozitivnog. Zato je ${leftText} ${symbol} ${rightText}.`,
    steps: [
      `Prevedi brojeve u isti oblik: ${leftText} i ${rightText}.`,
      `Uporedi njihove vrednosti na brojevnoj pravoj: ${leftText} ${symbol} ${rightText}.`,
    ],
  });
});

const g6RationalConvert = inputOrChoice("g6RationalConvert", (rng, format) => {
  if (rng.chance(0.5)) {
    const pick = rng.pick(DECIMAL_FRACTION_PAIRS);
    const value = pick.n / pick.d;
    const rawNum = pick.n * (pick.base / pick.d);
    return fractionQ(rng, format, {
      prompt: `Zapiši decimalni broj ${decimalText(value)} kao razlomak u nesvodljivom obliku. Napiši ga kao a/b.`,
      answer: { n: pick.n, d: pick.d },
      requireSimplified: true,
      distractors: [
        { n: pick.n + 1, d: pick.d },
        { n: pick.n, d: pick.d + 1 },
        { n: pick.n * 2, d: pick.d * 2 },
        { n: rawNum, d: pick.base },
        { n: -pick.n, d: pick.d },
      ],
      explanation: `Zapiši broj kao razlomak sa imeniocem ${pick.base}: ${decimalText(value)} = ${rawNum}/${pick.base}, a skraćivanjem dobijaš ${pick.n}/${pick.d}.`,
      steps: [
        `Napiši decimalni broj kao razlomak: ${decimalText(value)} = ${rawNum}/${pick.base}.`,
        `Podeli brojilac i imenilac najvećim zajedničkim deliocem: ${pick.n}/${pick.d}.`,
      ],
    });
  }
  const d = rng.pick([2, 4, 5, 10, 20, 25, 50]);
  let n = rng.int(1, d - 1);
  while (gcd(n, d) !== 1) n = rng.int(1, d - 1);
  const value = n / d;
  const target = d === 2 || d === 5 || d === 10 ? 10 : 100;
  const multiplier = target / d;
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Zapiši razlomak ${n}/${d} kao decimalni broj.`,
    answer: value,
    distractors: [round2(value * 10), round2(value / 10), round2(value + 0.1), round2(value - 0.1), round2(value + 0.01), round2(value + 1)],
    explanation: `Proširi razlomak do imenioca ${target}: ${n}/${d} = ${n * multiplier}/${target} = ${decimalText(value)}.`,
    steps: [
      `Proširi razlomak: ${n}/${d} = ${n * multiplier}/${target}.`,
      `Zapiši kao decimalu: ${n * multiplier}/${target} = ${decimalText(value)}.`,
    ],
  });
});

const g6RationalAbsolute = inputOrChoice("g6RationalAbsolute", (rng, format) => {
  const d = rng.int(2, 9);
  let n = rng.int(1, 9);
  while (n === d) n = rng.int(1, 9);
  const negative = rng.chance(0.7);
  const shownText = `${negative ? "−" : ""}${n}/${d}`;
  const answer = simplify(n, d);
  return fractionQ(rng, format, {
    prompt: `Koliko je |${shownText}|?`,
    answer,
    distractors: [
      { n: answer.n + 1, d: answer.d },
      { n: answer.n, d: answer.d + 1 },
      { n: answer.n + 2, d: answer.d },
      { n: -answer.n, d: answer.d },
      { n: answer.n * 2, d: answer.d },
    ],
    explanation: `Apsolutna vrednost uklanja znak: |${shownText}| = ${fractionText(answer.n, answer.d)}.`,
    steps: [
      "Apsolutna vrednost je rastojanje od nule, pa je uvek pozitivna ili nula.",
      `Ukloni znak i skrati ako je potrebno: |${shownText}| = ${fractionText(answer.n, answer.d)}.`,
    ],
  });
});

/* --------------------------- Operacije u Q -------------------------- */

const g6FractionOps = inputOrChoice("g6FractionOps", (rng, format) => {
  const op = rng.int(0, 3);
  const sign1 = rng.chance(0.4) ? -1 : 1;
  const f1 = simplify(sign1 * rng.int(1, 5), rng.int(2, 6));
  let f2 = simplify((rng.chance(0.5) ? -1 : 1) * rng.int(1, 5), rng.int(2, 6));
  if (op <= 1) {
    // Avoid a zero result so the worked solution never collapses to "0 = 0".
    let guard = 0;
    while (
      (op === 0 ? f1.n * f2.d + f2.n * f1.d : f1.n * f2.d - f2.n * f1.d) === 0 &&
      guard < 40
    ) {
      f2 = simplify((rng.chance(0.5) ? -1 : 1) * rng.int(1, 5), rng.int(2, 6));
      guard++;
    }
  }
  const t1 = fractionText(f1.n, f1.d);
  const t2 = fractionText(f2.n, f2.d);
  if (op === 0 || op === 1) {
    const common = Math.abs(f1.d * f2.d) / gcd(f1.d, f2.d);
    const leftNum = (f1.n * common) / f1.d;
    const rightNum = (f2.n * common) / f2.d;
    const rawNum = op === 0 ? leftNum + rightNum : leftNum - rightNum;
    const answerF = simplify(rawNum, common);
    const answer = fractionText(answerF.n, answerF.d);
    const opSign = op === 0 ? "+" : "−";
    return fractionQ(rng, format, {
      prompt: `Koliko je ${t1} ${opSign} ${f2.n < 0 ? `(${t2})` : t2}?`,
      answer: answerF,
      distractors: [
        { n: f1.n + f2.n, d: f1.d + f2.d },
        { n: -answerF.n, d: answerF.d },
        { n: answerF.n + 1, d: answerF.d },
        { n: rawNum, d: common },
        { n: rawNum + 1, d: common },
      ],
      explanation: `Zajednički imenilac je ${common}. Proširi: ${t1} = ${leftNum}/${common}, ${t2} = ${rightNum}/${common}. Zatim ${leftNum} ${opSign} ${rightNum} = ${rawNum}, pa je ${rawNum}/${common}${answer === `${rawNum}/${common}` || (rawNum === 0 && answer === "0") ? "" : ` = ${answer}`}.`,
      steps: [
        `Nađi zajednički imenilac: NZS(${f1.d}, ${f2.d}) = ${common}.`,
        `Proširi razlomke: ${t1} = ${leftNum}/${common}, ${t2} = ${rightNum}/${common}.`,
        `${leftNum} ${opSign} ${rightNum} = ${rawNum}, pa je rezultat ${answer}.`,
      ],
    });
  }
  if (op === 2) {
    const rawN = f1.n * f2.n;
    const rawD = f1.d * f2.d;
    const answerF = simplify(rawN, rawD);
    const answer = fractionText(answerF.n, answerF.d);
    return fractionQ(rng, format, {
      prompt: `Koliko je ${t1} × ${f2.n < 0 ? `(${t2})` : t2}?`,
      answer: answerF,
      distractors: [
        { n: rawN, d: f1.d + f2.d },
        { n: f1.n + f2.n, d: f1.d + f2.d },
        { n: -answerF.n, d: answerF.d },
        { n: rawN + 1, d: rawD },
        { n: rawN, d: rawD },
      ],
      explanation: `Pomnoži brojioce i imenioce: ${f1.n} × ${f2.n} = ${rawN}, ${f1.d} × ${f2.d} = ${rawD}. Znakove određujemo po pravilu znakova. Rezultat je ${rawN}/${rawD}${answerF.n === rawN && answerF.d === rawD ? "" : ` = ${answer}`}.`,
      steps: [
        `Odredi znak proizvoda: ${f1.n * f2.n > 0 ? "isti znakovi → +" : "različiti znakovi → −"}.`,
        `Pomnoži brojioce: ${Math.abs(f1.n)} × ${Math.abs(f2.n)} = ${Math.abs(rawN)}.`,
        `Pomnoži imenioce: ${f1.d} × ${f2.d} = ${rawD}, pa je rezultat ${answer}.`,
      ],
    });
  }
  const safeF2 = f2.n === 0 ? { n: 1, d: 2 } : f2;
  const rawN = f1.n * safeF2.d;
  const rawD = f1.d * safeF2.n;
  const answerF = simplify(rawN, rawD);
  const answer = fractionText(answerF.n, answerF.d);
  const t2Safe = fractionText(safeF2.n, safeF2.d);
  return fractionQ(rng, format, {
    prompt: `Koliko je ${t1} ÷ ${safeF2.n < 0 ? `(${t2Safe})` : t2Safe}?`,
    answer: answerF,
    distractors: [
      { n: f1.n * safeF2.n, d: f1.d * safeF2.d },
      { n: f1.d * safeF2.n, d: f1.n * safeF2.d },
      { n: -answerF.n, d: answerF.d },
      { n: rawN + 1, d: Math.abs(rawD) },
      { n: rawN, d: Math.abs(rawD) },
    ],
    explanation: `Deljenje razlomkom zameni množenjem recipročnom vrednošću: ${t1} × ${fractionText(safeF2.d, safeF2.n)}. Rezultat je ${answer}.`,
    steps: [
      `Prepiši: ${t1} ÷ ${t2Safe} = ${t1} × ${fractionText(safeF2.d, safeF2.n)}.`,
      `Pomnoži brojioce i imenioce vodeći računa o znaku: ${rawN}/${rawD}.`,
      `Skrati i sredi znak: ${answer}.`,
    ],
  });
});

function decParen(value: number): string {
  return value < 0 ? `(${decimalText(value)})` : decimalText(value);
}

const g6DecimalOps = inputOrChoice("g6DecimalOps", (rng, format) => {
  const op = rng.int(0, 3);
  if (op === 0) {
    const a = rng.pick([-1, 1]) * rng.int(15, 120);
    const b = rng.pick([-1, 1]) * rng.int(15, 120);
    const valueA = a / 10;
    const valueB = b / 10;
    const resultInt = a + b;
    const answer = resultInt / 10;
    return numberQ(rng, format, {
      kind: "decimal",
      allowNegative: true,
      prompt: `Koliko je ${decimalText(valueA)} + ${decParen(valueB)}?`,
      answer,
      distractors: [round2(answer + 1), round2(answer - 1), round2(-answer), round2(answer + 0.1), round2(answer - 0.1), round2(Math.abs(valueA) + Math.abs(valueB))],
      explanation: `Brojevi su ${a * b > 0 ? "istog znaka" : "različitih znakova"}: saberi ih kao desetice (${a} + ${b} = ${resultInt}), pa podeli sa 10: ${decimalText(answer)}.`,
      steps: [
        `Pomnoži oba broja sa 10: ${a} + ${b} = ${resultInt}.`,
        `Podeli rezultat sa 10: ${decimalText(answer)}.`,
      ],
    });
  }
  if (op === 1) {
    let a = rng.pick([-1, 1]) * rng.int(15, 120);
    const b = rng.pick([-1, 1]) * rng.int(15, 120);
    if (a === b) a += 10;
    const resultInt = a - b;
    const answer = resultInt / 10;
    return numberQ(rng, format, {
      kind: "decimal",
      allowNegative: true,
      prompt: `Koliko je ${decimalText(a / 10)} − ${decParen(b / 10)}?`,
      answer,
      distractors: [round2(answer + 1), round2(answer - 1), round2(-answer), round2(answer + 0.1), round2(answer - 0.1), round2(a / 10 + b / 10)],
      explanation: `Oduzimanje a − b = a + (−b): ${a} + (${-b}) = ${resultInt}, pa podeli sa 10: ${decimalText(answer)}.`,
      steps: [
        `Pomnoži oba broja sa 10 i oduzmi: ${a} − (${b}) = ${resultInt}.`,
        `Podeli rezultat sa 10: ${decimalText(answer)}.`,
      ],
    });
  }
  if (op === 2) {
    const a = rng.pick([-1, 1]) * rng.int(12, 60);
    const b = rng.pick([-1, 1]) * rng.int(2, 9);
    const productInt = a * b;
    const answer = productInt / 100;
    return numberQ(rng, format, {
      kind: "decimal",
      allowNegative: true,
      prompt: `Koliko je ${decParen(a / 10)} × ${decParen(b / 10)}?`,
      answer,
      distractors: [round2(answer * 10), round2(answer / 10), round2(-answer), productInt, round2(answer + 1), round2(answer + 0.1)],
      explanation: `Pomnoži kao cele brojeve: ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(productInt)}. Znak je ${productInt > 0 ? "pozitivan (isti znakovi)" : "negativan (različiti znakovi)"}. Ukupno 2 decimalna mesta → ${decimalText(answer)}.`,
      steps: [
        `Odredi znak: ${productInt > 0 ? "isti znakovi → +" : "različiti znakovi → −"}.`,
        `Pomnoži apsolutne vrednosti: ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(productInt)}.`,
        `Pomeri zarez dva mesta ulevo: ${decimalText(answer)}.`,
      ],
    });
  }
  const divisorTenths = rng.pick([-1, 1]) * rng.int(2, 9);
  const quotientTenths = rng.pick([-1, 1]) * rng.int(12, 40);
  const dividendHundredths = divisorTenths * quotientTenths;
  const dividend = dividendHundredths / 100;
  const divisor = divisorTenths / 10;
  const answer = quotientTenths / 10;
  const scaledDividend = round2(dividend * 10);
  return numberQ(rng, format, {
    kind: "decimal",
    allowNegative: true,
    prompt: `Koliko je ${decimalText(dividend)} ÷ ${decParen(divisor)}?`,
    answer,
    distractors: [round2(answer * 10), round2(answer / 10), round2(-answer), round2(answer + 1), round2(answer + 0.1), round2(answer - 0.1)],
    explanation: `Pomnoži i deljenik i delilac sa 10 da delilac postane ceo broj: ${decimalText(dividend)} ÷ ${decParen(divisor)} = ${decimalText(scaledDividend)} ÷ ${divisorTenths}. Zatim podeli: ${decimalText(scaledDividend)} ÷ ${divisorTenths} = ${decimalText(answer)}.`,
    steps: [
      `Pomnoži oba broja sa 10: ${decimalText(scaledDividend)} ÷ ${divisorTenths}.`,
      `Odredi znak i podeli apsolutne vrednosti: ${decimalText(answer)}.`,
    ],
  });
});

const g6NegOrderOps = inputOrChoice("g6NegOrderOps", (rng, format) => {
  const mode = rng.int(0, 3);
  if (mode === 0) {
    const a = rng.int(2, 9);
    const b = rng.int(2, 6);
    const c = rng.int(2, 6);
    const product = b * c;
    const answer = -(a + product);
    return numberQ(rng, format, {
      allowNegative: true,
      prompt: `Koliko je −${a} + ${b} × (−${c})?`,
      answer,
      distractors: [(-a + b) * -c, -a + product, a - product, answer + 1, answer - 1, answer + 10],
      explanation: `Množenje ima prednost: ${b} × (−${c}) = −${product}, pa je −${a} + (−${product}) = ${signedText(answer)}.`,
      steps: [`Prvo pomnoži: ${b} × (−${c}) = −${product}.`, `Zatim saberi: −${a} + (−${product}) = ${signedText(answer)}.`],
    });
  }
  if (mode === 1) {
    const a = rng.int(2, 20);
    const b = rng.int(2, 6);
    const c = rng.int(2, 6);
    const product = b * c;
    const answer = a + product;
    return numberQ(rng, format, {
      allowNegative: true,
      prompt: `Koliko je ${a} − ${b} × (−${c})?`,
      answer,
      distractors: [(a - b) * -c, a - product, -answer, answer + 1, answer - 1, answer + 10],
      explanation: `Prvo pomnoži: ${b} × (−${c}) = −${product}. Zatim ${a} − (−${product}) = ${a} + ${product} = ${answer}.`,
      steps: [`Pomnoži: ${b} × (−${c}) = −${product}.`, `Oduzimanje negativnog broja je sabiranje: ${a} − (−${product}) = ${answer}.`],
    });
  }
  if (mode === 2) {
    const a = rng.int(3, 12);
    let b = rng.int(2, 12);
    if (b === a) b = a === 12 ? 4 : a + 1;
    const c = rng.int(2, 6);
    const inner = b - a;
    const answer = inner * c;
    return numberQ(rng, format, {
      allowNegative: true,
      prompt: `Koliko je (−${a} + ${b}) × ${c}?`,
      answer,
      distractors: [-a + b * c, answer + 1, answer - 1, -answer, answer + 10, answer - 10],
      explanation: `Zagrada se računa prva: −${a} + ${b} = ${signedText(inner)}. Zatim ${signedText(inner)} × ${c} = ${signedText(answer)}.`,
      steps: [`Izračunaj zagrade: −${a} + ${b} = ${signedText(inner)}.`, `Pomnoži: ${signedText(inner)} × ${c} = ${signedText(answer)}.`],
    });
  }
  const a = rng.int(2, 6);
  const b = rng.int(2, 6);
  const c = rng.int(2, 6);
  const d = rng.int(2, 6);
  const answer = -(a * b) + c * d;
  return numberQ(rng, format, {
    allowNegative: true,
    prompt: `Koliko je ${a} × (−${b}) + ${c} × ${d}?`,
    answer,
    distractors: [-a * b + c + d, a * (-b + c) * d, answer + 1, answer - 1, -answer, answer + 10],
    explanation: `Prvo pomnoži oba proizvoda: ${a} × (−${b}) = −${a * b}, ${c} × ${d} = ${c * d}. Zatim saberi: −${a * b} + ${c * d} = ${signedText(answer)}.`,
    steps: [`Pomnoži: ${a} × (−${b}) = −${a * b}, ${c} × ${d} = ${c * d}.`, `Saberi: −${a * b} + ${c * d} = ${signedText(answer)}.`],
  });
});

/* ------------------ Dvojni razlomci i jednačine u Q ----------------- */

const g6ComplexFraction = inputOrChoice("g6ComplexFraction", (rng, format) => {
  const b = rng.int(2, 5);
  const d = rng.int(2, 5);
  const a = rng.int(1, b - 1);
  const c = rng.int(1, d - 1);
  const numerator = simplify(a * d + c * b, b * d);

  let q = rng.int(2, 4);
  let s = rng.int(2, 4);
  let p = rng.int(1, q - 1);
  let r = rng.int(1, s - 1);
  let guard = 0;
  while (p * s <= r * q && guard < 100) {
    q = rng.int(2, 4);
    s = rng.int(2, 4);
    p = rng.int(1, q - 1);
    r = rng.int(1, s - 1);
    guard++;
  }
  if (p * s <= r * q) {
    q = 2;
    s = 3;
    p = 1;
    r = 1;
  }
  const denominator = simplify(p * s - r * q, q * s);
  const answerF = simplify(numerator.n * denominator.d, numerator.d * denominator.n);
  const numText = `${numerator.n}/${numerator.d}`;
  const denText = `${denominator.n}/${denominator.d}`;
  const answer = fractionText(answerF.n, answerF.d);
  return fractionQ(rng, format, {
    prompt: `Izračunaj dvojni razlomak: (${a}/${b} + ${c}/${d}) / (${p}/${q} − ${r}/${s}).`,
    answer: answerF,
    distractors: [
      { n: numerator.n * denominator.n, d: numerator.d * denominator.d },
      { n: numerator.n, d: numerator.d + denominator.n },
      { n: numerator.n + denominator.n, d: numerator.d + denominator.d },
      { n: answerF.n + 1, d: answerF.d },
      { n: answerF.n, d: answerF.d + 1 },
    ],
    explanation: `Prvo izračunaj brojilac i imenilac dvojnog razlomka: ${a}/${b} + ${c}/${d} = ${numText}, a ${p}/${q} − ${r}/${s} = ${denText}. Zatim podeli: ${numText} ÷ ${denText} = ${numText} × ${denominator.d}/${denominator.n} = ${answer}.`,
    steps: [
      `Brojilac: ${a}/${b} + ${c}/${d} = ${numText}.`,
      `Imenilac: ${p}/${q} − ${r}/${s} = ${denText}.`,
      `Podeli: ${numText} ÷ ${denText} = ${answer}.`,
    ],
  });
});

const g6EquationQ = inputOrChoice("g6EquationQ", (rng, format) => {
  const xf = rng.pick(SMALL_POS_FRACTIONS);
  const xSign = rng.chance(0.5) ? -1 : 1;
  const x: Fraction = { n: xSign * xf.n, d: xf.d };
  const frac = rng.pick(SMALL_POS_FRACTIONS);
  if (rng.chance(0.5)) {
    const result = simplify(x.n * frac.d + frac.n * x.d, x.d * frac.d);
    const resultText =
      result.n === 0 ? "0" : result.n < 0 ? `−${Math.abs(result.n)}/${result.d}` : `${result.n}/${result.d}`;
    const xText = fractionText(x.n, x.d);
    return fractionQ(rng, format, {
      prompt: `Reši jednačinu: x + ${frac.n}/${frac.d} = ${resultText}. Koliko je x?`,
      answer: x,
      distractors: [
        { n: -x.n, d: x.d },
        { n: x.n + 1, d: x.d },
        { n: x.n, d: x.d + 1 },
        { n: -result.n, d: result.d },
        { n: x.n + 2, d: x.d },
      ],
      explanation: `Prebaci razlomak na desnu stranu: x = ${resultText} − ${frac.n}/${frac.d}. Proširi na zajednički imenilac i oduzmi: x = ${xText}.`,
      steps: [
        `x = ${resultText} − ${frac.n}/${frac.d}.`,
        `Proširi na zajednički imenilac ${result.d * frac.d} i oduzmi brojioce.`,
        `Skrati: x = ${xText}. Provera: ${xText} + ${frac.n}/${frac.d} = ${resultText}.`,
      ],
    });
  }
  const product = simplify(x.n * frac.n, x.d * frac.d);
  const productText = product.n < 0 ? `−${Math.abs(product.n)}/${product.d}` : `${product.n}/${product.d}`;
  const xText = fractionText(x.n, x.d);
  return fractionQ(rng, format, {
    prompt: `Reši jednačinu: ${frac.n}/${frac.d} × x = ${productText}. Koliko je x?`,
    answer: x,
    distractors: [
      { n: -x.n, d: x.d },
      { n: x.n + 1, d: x.d },
      { n: x.n, d: x.d + 1 },
      { n: product.n * frac.d, d: product.d * frac.n },
      { n: x.n + 2, d: x.d },
    ],
    explanation: `Podeli proizvod poznatim činiocem: x = ${productText} ÷ ${frac.n}/${frac.d} = ${productText} × ${frac.d}/${frac.n} = ${xText}.`,
    steps: [
      `x = ${productText} ÷ ${frac.n}/${frac.d}.`,
      `Pomnoži recipročnom vrednošću: x = ${productText} × ${frac.d}/${frac.n}.`,
      `Skrati i sredi znak: x = ${xText}.`,
    ],
  });
});

const g6EquationDecimalQ = inputOrChoice("g6EquationDecimalQ", (rng, format) => {
  const aTenths = rng.int(2, 9);
  const a = aTenths / 10;
  const x = rng.int(3, 15);
  const bTenths = rng.int(5, 30);
  const b = bTenths / 10;
  const plus = rng.chance(0.5);
  const cTenths = plus ? aTenths * x + bTenths : aTenths * x - bTenths;
  const c = cTenths / 10;
  const product = (aTenths * x) / 10;
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Reši jednačinu: ${decimalText(a)} × x ${plus ? "+" : "−"} ${decimalText(b)} = ${decimalText(c)}. Koliko je x?`,
    answer: x,
    distractors: [x + 1, x - 1, x + 2, round2(product), round2(c - x)],
    explanation: plus
      ? `Oduzmi ${decimalText(b)}: ${decimalText(a)} × x = ${decimalText(product)}. Zatim podeli sa ${decimalText(a)}: x = ${decimalText(product)} ÷ ${decimalText(a)} = ${x}.`
      : `Dodaj ${decimalText(b)}: ${decimalText(a)} × x = ${decimalText(product)}. Zatim podeli sa ${decimalText(a)}: x = ${decimalText(product)} ÷ ${decimalText(a)} = ${x}.`,
    steps: [
      plus
        ? `Prebaci ${decimalText(b)} na desnu stranu: ${decimalText(a)} × x = ${decimalText(c)} − ${decimalText(b)} = ${decimalText(product)}.`
        : `Prebaci ${decimalText(b)} na desnu stranu: ${decimalText(a)} × x = ${decimalText(c)} + ${decimalText(b)} = ${decimalText(product)}.`,
      `Podeli sa ${decimalText(a)}: x = ${decimalText(product)} ÷ ${decimalText(a)} = ${x}.`,
      `Provera: ${decimalText(a)} × ${x} ${plus ? "+" : "−"} ${decimalText(b)} = ${decimalText(c)}.`,
    ],
  });
});

const g6InequalityQ = quizTemplate("g6InequalityQ", ["choice"], (rng) => {
  const a = rng.int(2, 6);
  const k = rng.int(-6, 6);
  const b = rng.int(1, 12);
  const c = b - a * k;
  const greater = rng.chance(0.5);
  const rel = greater ? ">" : "<";
  const answerSign = greater ? "<" : ">";
  const answer = `x ${answerSign} ${signedText(k)}`;
  const opposite = greater ? ">" : "<";
  const cText = signedText(c);
  const diffText = signedText(c - b);
  return choiceQ(rng, {
    prompt: `Reši nejednačinu: −${a} × x + ${b} ${rel} ${cText}.`,
    answer,
    distractors: [
      `x ${opposite} ${signedText(k)}`,
      `x ${answerSign} ${signedText(-k)}`,
      `x ${answerSign} ${signedText(k + 1)}`,
      `x ${answerSign} ${signedText(k - 1)}`,
      `x ${answerSign} ${signedText(c - b)}`,
    ],
    explanation: `Oduzmi ${b} od obe strane: −${a} × x ${rel} ${diffText}. Podeli sa −${a} i okreni znak nejednačine: x ${answerSign} ${signedText(k)}.`,
    steps: [
      `Oduzmi ${b} od obe strane: −${a} × x ${rel} ${diffText}.`,
      `Podeli sa −${a}: kada delimo negativnim brojem, znak nejednačine se okreće.`,
      `Rešenje je ${answer}.`,
    ],
  });
});

/* --------------------- Četvorougao i paralelogrami ------------------- */

const g6QuadrilateralAngles = inputOrChoice("g6QuadrilateralAngles", (rng, format) => {
  const a = rng.int(65, 105);
  const b = rng.int(60, 105);
  const c = rng.int(65, 100);
  const d = 360 - a - b - c;
  return numberQ(rng, format, {
    prompt: `Tri ugla četvorougla su ${a}°, ${b}° i ${c}°. Koliki je četvrti ugao?`,
    answer: d,
    distractors: [360 - a, 180 - a, d + 10, d - 10, a + b + c, 360 - (a + b)],
    explanation: `Zbir uglova četvorougla je 360°: δ = 360° − ${a}° − ${b}° − ${c}° = ${d}°.`,
    steps: [`Zbir sva četiri ugla je 360°.`, `δ = 360° − ${a}° − ${b}° − ${c}° = ${d}°.`],
  });
});

const g6ParallelogramFacts = poolTemplate("g6ParallelogramFacts", [
  {
    prompt: "Zbir uglova četvorougla je…",
    answer: "360°",
    wrong: ["180°", "270°", "540°"],
    explanation: "Svaki četvorougao može da se podeli dijagonalom na dva trougla, pa mu je zbir uglova 2 × 180° = 360°.",
    steps: ["Dijagonala deli četvorougao na dva trougla.", "Svaki trougao ima zbir uglova 180°, pa je ukupno 360°."],
  },
  {
    prompt: "U paralelogramu su naspramne stranice…",
    answer: "jednake i paralelne",
    wrong: ["različite i normalne", "jednake, ali nisu paralelne", "uvek različite dužine"],
    explanation: "Paralelogram ima dva para paralelnih stranica, a naspramne stranice su mu jednake dužine.",
    steps: ["Definicija paralelograma: naspramne stranice su paralelne.", "U paralelogramu važi i a = c, b = d."],
  },
  {
    prompt: "U paralelogramu su naspramni uglovi…",
    answer: "jednaki",
    wrong: ["suplementni", "pravi", "različiti"],
    explanation: "Naspramni uglovi paralelograma su jednaki: α = γ i β = δ.",
    steps: ["Susedni uglovi paralelograma su suplementni (zbir 180°).", "Iz toga sledi da su naspramni uglovi jednaki."],
  },
  {
    prompt: "Susedni uglovi paralelograma su…",
    answer: "suplementni (zbir 180°)",
    wrong: ["jednaki", "komplementni (zbir 90°)", "pravi"],
    explanation: "Susedni uglovi paralelograma leže na istoj stranici između paralelnih pravih, pa im je zbir 180°.",
    steps: ["Produži stranicu paralelograma.", "Dobijaš suplementne uglove: α + β = 180°."],
  },
  {
    prompt: "Koji paralelogram ima sve stranice jednake i sve uglove prave?",
    answer: "kvadrat",
    wrong: ["pravougaonik", "romb", "trapez"],
    explanation: "Kvadrat je paralelogram kome su sve četiri stranice jednake i sva četiri ugla prava.",
    steps: ["Pravougaonik ima prave uglove, a romb jednake stranice.", "Kada paralelogram ima i jedno i drugo, to je kvadrat."],
  },
  {
    prompt: "Koji paralelogram ima jednake dijagonale?",
    answer: "pravougaonik",
    wrong: ["romb", "trapez", "deltoid"],
    explanation: "Dijagonale pravougaonika su jednake dužine (i polove se).",
    steps: ["Kod pravougaonika su sva četiri ugla prava.", "Zato su dijagonale jednake: d₁ = d₂."],
  },
  {
    prompt: "Kod kog paralelograma se dijagonale seku pod pravim uglom?",
    answer: "romb",
    wrong: ["pravougaonik", "trapez", "kvadrat koji nije romb"],
    explanation: "Kod romba su dijagonale međusobno normalne i polove se.",
    steps: ["Romb ima sve četiri stranice jednake.", "Zato se njegove dijagonale seku pod pravim uglom: d₁ ⊥ d₂."],
  },
  {
    prompt: "Kod kog paralelograma su dijagonale jednake i normalne?",
    answer: "kvadrat",
    wrong: ["pravougaonik koji nije kvadrat", "romb koji nije kvadrat", "trapez"],
    explanation: "Kvadrat je i pravougaonik i romb, pa su mu dijagonale jednake (kao kod pravougaonika) i normalne (kao kod romba).",
    steps: ["Kvadrat nasleđuje svojstva pravougaonika i romba.", "Zato su njegove dijagonale jednake i seku se pod pravim uglom."],
  },
  {
    prompt: "Koliko dijagonala ima četvorougao?",
    answer: "2",
    wrong: ["1", "4", "0"],
    explanation: "Četvorougao ima četiri temena i dve dijagonale — svaka spaja par naspramnih temena.",
    steps: ["Naspramna temena su dva para.", "Zato četvorougao ima 2 dijagonale."],
  },
  {
    prompt: "Da li se dijagonale paralelograma polove?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Dijagonale svakog paralelograma se polove — njihova presečna tačka je središte obe dijagonale.",
    steps: ["Paralelogram je centralno simetrična figura.", "Zato se njegove dijagonale polove."],
  },
]);

/* -------------------------- Trapez i deltoid ------------------------ */

const g6TrapezMidline = inputOrChoice("g6TrapezMidline", (rng, format) => {
  const a = rng.int(6, 30);
  let b = rng.int(6, 30);
  if (a === b) b = a === 30 ? 20 : a + 4;
  if ((a + b) % 2 !== 0) b += 1;
  const answer = (a + b) / 2;
  return numberQ(rng, format, {
    prompt: `Osnovice trapeza su ${a} cm i ${b} cm. Kolika je dužina srednje linije trapeza?`,
    answer,
    distractors: [a + b, (a + b) * 2, answer + 2, answer - 2, Math.max(a, b), answer + 1],
    explanation: `Srednja linija trapeza je jednaka polovini zbira osnovica: m = (${a} + ${b}) ÷ 2 = ${a + b} ÷ 2 = ${answer} cm.`,
    steps: [`Saberi osnovice: ${a} + ${b} = ${a + b} cm.`, `Podeli sa 2: ${a + b} ÷ 2 = ${answer} cm.`],
  });
});

const g6TrapezDeltoidFacts = poolTemplate("g6TrapezDeltoidFacts", [
  {
    prompt: "Srednja linija trapeza je…",
    answer: "paralelna osnovicama i jednaka polovini njihovog zbira",
    wrong: ["jednaka zbiru osnovica", "normalna na osnovice", "jednaka razlici osnovica"],
    explanation: "Srednja linija spaja sredine krakova, paralelna je osnovicama i važi m = (a + b) ÷ 2.",
    steps: ["Srednja linija trapeza je paralelna osnovicama.", "Njena dužina je polovina zbira osnovica: m = (a + b) ÷ 2."],
  },
  {
    prompt: "Kod jednakokrakog trapeza kraci su…",
    answer: "jednaki",
    wrong: ["normalni", "različite dužine", "paralelni"],
    explanation: "Jednakokraki trapez ima jednake krakove (c = d) i jednake uglove na istoj osnovici.",
    steps: ["Naziv „jednakokraki“ znači da su kraci jednaki.", "Zato je c = d."],
  },
  {
    prompt: "Kod jednakokrakog trapeza uglovi na istoj osnovici su…",
    answer: "jednaki",
    wrong: ["suplementni", "pravi", "različiti"],
    explanation: "Kod jednakokrakog trapeza važi α = β i γ = δ.",
    steps: ["Kraci su jednaki, pa su trouglovi koje dobijamo spuštanjem visina podudarni.", "Zato su uglovi na istoj osnovici jednaki."],
  },
  {
    prompt: "Dijagonale deltoida se seku…",
    answer: "pod pravim uglom",
    wrong: ["pod uglom od 60°", "i ne polove se", "u sredini duže dijagonale"],
    explanation: "Dijagonale deltoida su međusobno normalne (seku se pod pravim uglom).",
    steps: ["Deltoid ima dva para jednakih susednih stranica.", "Zato su njegove dijagonale normalne: d₁ ⊥ d₂."],
  },
  {
    prompt: "Glavna dijagonala deltoida…",
    answer: "polovi drugu dijagonalu",
    wrong: ["jednaka je drugoj dijagonali", "ne seče drugu dijagonalu", "polovi sve stranice"],
    explanation: "Glavna dijagonala deltoida je osa simetrije i ona polovi drugu dijagonalu pod pravim uglom.",
    steps: ["Deltoid je osnosimetričan u odnosu na glavnu dijagonalu.", "Zato glavna dijagonala polovi drugu dijagonalu."],
  },
  {
    prompt: "Kod deltoida su susedne stranice…",
    answer: "po dva para jednakih (a = b i c = d)",
    wrong: ["sve četiri jednake", "sve četiri različite", "naspramne jednake"],
    explanation: "Deltoid čine dva jednakokraka trougla spojena osnovicama, pa važi a = b i c = d.",
    steps: ["Deltoid ima dva para jednakih susednih stranica.", "Zato je a = b i c = d."],
  },
  {
    prompt: "Kako se zove trapez sa dva prava ugla?",
    answer: "pravougli trapez",
    wrong: ["jednakokraki trapez", "deltoid", "paralelogram"],
    explanation: "Trapez koji ima dva prava ugla (jedan krak je normalan na osnovice) zove se pravougli trapez.",
    steps: ["Jedan krak je normalan na osnovice.", "Zato su uglovi na tom kraku pravi — pravougli trapez."],
  },
  {
    prompt: "Da li je svaki paralelogram ujedno i trapez?",
    answer: "Da, ima jedan par paralelnih stranica",
    wrong: ["Ne, nijedna stranica mu nije paralelna", "Ne, sve stranice su mu različite", "Da, ali nema paralelnih stranica"],
    explanation: "Trapez je četvorougao sa (bar) jednim parom paralelnih stranica, a paralelogram ima dva takva para.",
    steps: ["Paralelogram ima naspramne stranice paralelne.", "Pošto ima bar jedan par paralelnih stranica, ispunjava uslov za trapez."],
  },
  {
    prompt: "Koliko osa simetrije ima deltoid koji nije romb?",
    answer: "1",
    wrong: ["2", "4", "0"],
    explanation: "Deltoid koji nije romb ima 1 osu simetrije — to je njegova glavna dijagonala.",
    steps: ["Deltoid je osnosimetričan u odnosu na glavnu dijagonalu.", "Druga dijagonala to nije, pa je to 1 osa simetrije."],
  },
]);

/* --------------------- Površine četvorougla i trougla --------------- */

const g6AreaParallelogram = inputOrChoice("g6AreaParallelogram", (rng, format) => {
  const a = rng.int(4, 20);
  const h = rng.int(3, 15);
  const answer = a * h;
  return numberQ(rng, format, {
    prompt: `Paralelogram ima osnovicu ${a} cm i visinu ${h} cm. Kolika je njegova površina u cm²?`,
    answer,
    distractors: [2 * (a + h), a + h, answer + a, answer - a, answer + 1, Math.round(answer / 2)],
    explanation: `Površina paralelograma je P = a × hₐ = ${a} × ${h} = ${answer} cm².`,
    steps: ["Zapiši formulu: P = a × hₐ.", `Uvrsti: P = ${a} × ${h} = ${answer} cm².`],
  });
});

const g6AreaTriangle = inputOrChoice("g6AreaTriangle", (rng, format) => {
  const a = rng.int(4, 20);
  let h = rng.int(3, 16);
  if ((a * h) % 2 !== 0) h += 1;
  const product = a * h;
  const answer = product / 2;
  return numberQ(rng, format, {
    prompt: `Trougao ima stranicu ${a} cm i visinu ${h} cm koja odgovara toj stranici. Kolika je njegova površina u cm²?`,
    answer,
    distractors: [product, answer * 2, answer + a, answer + 1, answer - 1, product + 2],
    explanation: `Površina trougla je P = (a × hₐ) ÷ 2 = (${a} × ${h}) ÷ 2 = ${product} ÷ 2 = ${answer} cm².`,
    steps: [`Pomnoži stranicu i visinu: ${a} × ${h} = ${product}.`, `Podeli sa 2: ${product} ÷ 2 = ${answer} cm².`],
  });
});

const g6AreaTrapez = inputOrChoice("g6AreaTrapez", (rng, format) => {
  const a = rng.int(4, 20);
  let b = rng.int(4, 20);
  if (a === b) b = a === 20 ? 12 : a + 2;
  if ((a + b) % 2 !== 0) b += 1;
  const h = rng.int(3, 12);
  const sum = a + b;
  const answer = (sum * h) / 2;
  return numberQ(rng, format, {
    prompt: `Trapez ima osnovice ${a} cm i ${b} cm i visinu ${h} cm. Kolika je njegova površina u cm²?`,
    answer,
    distractors: [sum * h, answer + 2, answer - 2, sum + h, answer + h, Math.round(answer / 2)],
    explanation: `Površina trapeza je P = ((a + b) ÷ 2) × h = (${sum} ÷ 2) × ${h} = ${answer} cm².`,
    steps: [`Saberi osnovice: ${a} + ${b} = ${sum} cm.`, `P = (${sum} × ${h}) ÷ 2 = ${sum * h} ÷ 2 = ${answer} cm².`],
  });
});

const g6AreaDeltoid = inputOrChoice("g6AreaDeltoid", (rng, format) => {
  const d1 = rng.int(2, 10) * 2;
  const d2 = rng.int(3, 15);
  const product = d1 * d2;
  const answer = product / 2;
  return numberQ(rng, format, {
    prompt: `Deltoid ima dijagonale ${d1} cm i ${d2} cm. Kolika je njegova površina u cm²?`,
    answer,
    distractors: [product, d1 + d2, answer + 2, answer - 2, answer + d1, Math.round(answer / 2)],
    explanation: `Površina deltoida je P = (d₁ × d₂) ÷ 2 = (${d1} × ${d2}) ÷ 2 = ${product} ÷ 2 = ${answer} cm².`,
    steps: [`Pomnoži dijagonale: ${d1} × ${d2} = ${product}.`, `Podeli sa 2: ${product} ÷ 2 = ${answer} cm².`],
  });
});

const g6AreaFormulaFacts = poolTemplate("g6AreaFormulaFacts", [
  {
    prompt: "Koja je formula za površinu paralelograma?",
    answer: "P = a × hₐ",
    wrong: ["P = (a × hₐ) / 2", "P = a + hₐ", "P = 2 × (a + hₐ)"],
    explanation: "Površina paralelograma jednaka je proizvodu stranice i njoj odgovarajuće visine: P = a × hₐ.",
    steps: ["Paralelogram se može preurediti u pravougaonik stranica a i hₐ.", "Zato je P = a × hₐ."],
  },
  {
    prompt: "Koja je formula za površinu trougla?",
    answer: "P = (a × hₐ) / 2",
    wrong: ["P = a × hₐ", "P = a + hₐ", "P = 2 × a × hₐ"],
    explanation: "Površina trougla je polovina proizvoda stranice i njoj odgovarajuće visine: P = (a × hₐ) / 2.",
    steps: ["Dva podudarna trougla daju paralelogram površine a × hₐ.", "Zato je površina jednog trougla pola te vrednosti: P = (a × hₐ) / 2."],
  },
  {
    prompt: "Koja je formula za površinu trapeza?",
    answer: "P = ((a + b) / 2) × h",
    wrong: ["P = (a + b) × h", "P = a × b × h", "P = (a × b) / 2"],
    explanation: "Površina trapeza je polovina zbira osnovica pomnožena visinom: P = ((a + b) / 2) × h = m × h.",
    steps: ["Srednja linija trapeza je m = (a + b) / 2.", "Površina je P = m × h = ((a + b) / 2) × h."],
  },
  {
    prompt: "Koja je formula za površinu deltoida?",
    answer: "P = (d₁ × d₂) / 2",
    wrong: ["P = d₁ × d₂", "P = (d₁ + d₂) / 2", "P = 2 × d₁ × d₂"],
    explanation: "Površina deltoida je polovina proizvoda njegovih dijagonala: P = (d₁ × d₂) / 2.",
    steps: ["Dijagonale deltoida su normalne.", "Zato je površina polovina proizvoda dijagonala: P = (d₁ × d₂) / 2."],
  },
  {
    prompt: "Površina proizvoljnog mnogougla dobija se…",
    answer: "sabiranjem površina trouglova na koje ga podelimo",
    wrong: ["množenjem svih stranica", "sabiranjem svih stranica", "množenjem najduže stranice visinom"],
    explanation: "Proizvoljan mnogougao podelimo na trouglove, izračunamo površinu svakog i saberemo ih: P = P₁ + P₂ + … + Pₙ.",
    steps: ["Povuci dijagonale iz jednog temena da podeliš mnogougao na trouglove.", "Saberi površine svih dobijenih trouglova."],
  },
  {
    prompt: "Visina paralelograma je…",
    answer: "rastojanje između naspramnih paralelnih stranica",
    wrong: ["dužina najduže stranice", "polovina zbira osnovica", "dijagonala paralelograma"],
    explanation: "Visina paralelograma je normalno rastojanje između prava koje sadrže naspramne paralelne stranice.",
    steps: ["Visina je normalna na osnovicu.", "To je rastojanje između njoj paralelne naspramne stranice."],
  },
  {
    prompt: "Površina se izražava u…",
    answer: "kvadratnim jedinicama (cm², m²…)",
    wrong: ["običnim jedinicama dužine (cm, m…)", "kubnim jedinicama (cm³, m³…)", "stepenima"],
    explanation: "Površina je veličina ravne figure, pa se meri kvadratnim jedinicama: mm², cm², dm², m²…",
    steps: ["Dužina se meri u cm, m.", "Površina je „kvadratna“ veličina, pa koristimo cm², m²…"],
  },
]);

export const grade6Templates: GradivoQuizTemplate[] = [
  g6AbsoluteValue,
  g6CompareIntegers,
  g6Opposite,
  g6IntegerAddSub,
  g6IntegerMulDiv,
  g6IntegerEquation,
  g6TriangleAngles,
  g6ExteriorAngle,
  g6TriangleFacts,
  g6CongruenceFacts,
  g6TriangleCenters,
  g6RationalCompare,
  g6RationalConvert,
  g6RationalAbsolute,
  g6FractionOps,
  g6DecimalOps,
  g6NegOrderOps,
  g6ComplexFraction,
  g6EquationQ,
  g6EquationDecimalQ,
  g6InequalityQ,
  g6QuadrilateralAngles,
  g6ParallelogramFacts,
  g6TrapezMidline,
  g6TrapezDeltoidFacts,
  g6AreaParallelogram,
  g6AreaTriangle,
  g6AreaTrapez,
  g6AreaDeltoid,
  g6AreaFormulaFacts,
];
