import { simplify } from "@/lib/engine/fractions";
import {
  choiceQ,
  decimalText,
  fractionQ,
  inputOrChoice,
  numberQ,
  poolTemplate,
  quizTemplate,
  round2,
  signedText,
  srPlural,
} from "../helpers";
import type { GradivoQuizTemplate } from "../types";

/* ------------------------------------------------------------------ */
/* 7. razred — koreni, realni brojevi, Pitagorina teorema, polinomi,   */
/* mnogougao i krug, proporcionalnost, procenti, statistika            */
/* ------------------------------------------------------------------ */

const PI = 3.14;
const SUP_NUM: Record<number, string> = { 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸" };

/* --------------------- Koreni i realni brojevi ---------------------- */

const g7SquareRoot = inputOrChoice("g7SquareRoot", (rng, format) => {
  const root = rng.int(1, 20);
  const n = root * root;
  return numberQ(rng, format, {
    prompt: `Koliko je √${n}?`,
    answer: root,
    distractors: [root + 1, root - 1, Math.round(n / 2), root * 2, root + 2],
    explanation: `Kvadratni koren broja ${n} je nenegativan broj koji pomnožen samim sobom daje ${n}: ${root} × ${root} = ${n}.`,
    steps: [`Tražimo broj r takav da je r × r = ${n}.`, `${root} × ${root} = ${n}, pa je √${n} = ${root}.`],
  });
});

const g7SquareRational = inputOrChoice("g7SquareRational", (rng, format) => {
  const d = rng.int(2, 9);
  const n = rng.int(1, d - 1);
  const answer = simplify(n * n, d * d);
  const raw = simplify(n, d);
  return fractionQ(rng, format, {
    prompt: `Izračunaj: (${raw.n}/${raw.d})².`,
    answer,
    distractors: [
      { n: raw.n * 2, d: raw.d * 2 },
      { n: raw.n * raw.n, d: raw.d * 2 },
      { n: raw.n * 2, d: raw.d * raw.d },
      { n: raw.n * raw.n + 1, d: raw.d * raw.d },
      { n: raw.n, d: raw.d * raw.d },
    ],
    explanation: `Kvadrat razlomka je kvadrat brojioca kroz kvadrat imenioca: (${raw.n}/${raw.d})² = ${raw.n * raw.n}/${raw.d * raw.d}${answer.n === raw.n * raw.n && answer.d === raw.d * raw.d ? "" : ` = ${answer.n}/${answer.d}`}.`,
    steps: [
      `Napiši stepen kao množenje: ${raw.n}/${raw.d} × ${raw.n}/${raw.d}.`,
      `Pomnoži brojioce i imenioce: ${raw.n * raw.n}/${raw.d * raw.d}.`,
      `Skrati ako je potrebno: ${answer.n}/${answer.d}.`,
    ],
  });
});

const g7RealNumbersFacts = poolTemplate("g7RealNumbersFacts", [
  {
    prompt: "Koji od ponuđenih brojeva je iracionalan?",
    answer: "√2",
    wrong: ["0,5", "3/4", "−7"],
    explanation: "√2 se ne može zapisati u obliku razlomka a/b, pa je iracionalan broj (√2 ≈ 1,41421356…).",
    steps: ["Racionalni brojevi se mogu zapisati kao razlomak.", "√2 nije takav broj — njegove decimale se nikada ne ponavljaju."],
  },
  {
    prompt: "Koji od ponuđenih brojeva je racionalan?",
    answer: "0,25",
    wrong: ["√2", "π", "√5"],
    explanation: "0,25 = 1/4, pa je racionalan. √2, π i √5 su iracionalni.",
    steps: ["Racionalan broj može da se zapiše kao razlomak.", "0,25 = 25/100 = 1/4, pa je racionalan."],
  },
  {
    prompt: "Koliko je π približno?",
    answer: "3,14",
    wrong: ["3,41", "2,14", "3,16"],
    explanation: "Broj π je iracionalan i približno iznosi 3,14 (tačnije 3,14159…).",
    steps: ["Zapamti približnu vrednost broja π.", "π ≈ 3,14."],
  },
  {
    prompt: "Koliko je √2 približno?",
    answer: "1,41",
    wrong: ["1,21", "1,73", "2,14"],
    explanation: "√2 je iracionalan broj koji približno iznosi 1,41 (tačnije 1,41421…).",
    steps: ["√2 je između 1 i 2 (1² = 1, 2² = 4).", "Približno √2 ≈ 1,41."],
  },
  {
    prompt: "Skup realnih brojeva R je unija…",
    answer: "racionalnih i iracionalnih brojeva",
    wrong: ["celih i prirodnih brojeva", "prostih i složenih brojeva", "pozitivnih i negativnih brojeva"],
    explanation: "R = Q ∪ I, gde je Q skup racionalnih, a I skup iracionalnih brojeva.",
    steps: ["Realni brojevi obuhvataju sve racionalne i sve iracionalne brojeve.", "Zato je R = Q ∪ I."],
  },
  {
    prompt: "Da li je √9 racionalan broj?",
    answer: "Da, jer je √9 = 3",
    wrong: ["Ne, jer je koren iracionalan", "Ne, jer 9 nije kvadrat", "Da, jer je √9 = 4,5"],
    explanation: "√9 = 3, a 3 je ceo broj, pa je √9 racionalan broj.",
    steps: ["Izračunaj koren: 3 × 3 = 9, pa je √9 = 3.", "Pošto je 3 ceo broj, √9 je racionalan."],
  },
  {
    prompt: "Da li je svaki racionalan broj realan?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Skup racionalnih brojeva Q je podskup skupa realnih brojeva R, pa je svaki racionalan broj realan.",
    steps: ["R = Q ∪ I.", "Zato svaki broj iz Q pripada i skupu R."],
  },
  {
    prompt: "Da li je svaki realan broj racionalan?",
    answer: "Ne",
    wrong: ["Da"],
    count: 2,
    explanation: "Realni brojevi obuhvataju i iracionalne (√2, π…), pa nije svaki realan broj racionalan.",
    steps: ["√2 je realan broj, ali nije racionalan.", "Zato tvrdnja nije tačna — odgovor je Ne."],
  },
  {
    prompt: "Koliko je (−3)²?",
    answer: "9",
    wrong: ["−9", "6", "−6"],
    explanation: "(−3)² = (−3) × (−3) = 9, jer je proizvod dva negativna broja pozitivan.",
    steps: ["Kvadrat znači množenje broja samim sobom.", "(−3) × (−3) = 9."],
  },
  {
    prompt: "Koliko je √0?",
    answer: "0",
    wrong: ["1", "nije definisano", "0,1"],
    explanation: "√0 = 0, jer je 0 × 0 = 0.",
    steps: ["Tražimo broj koji pomnožen samim sobom daje 0.", "To je 0, pa je √0 = 0."],
  },
]);

const g7SimplifyRoot = quizTemplate("g7SimplifyRoot", ["choice"], (rng) => {
  const k = rng.int(2, 7);
  const b = rng.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15]);
  const radicand = k * k * b;
  const answer = `${k}√${b}`;
  return choiceQ(rng, {
    prompt: `Uprosti koren: √${radicand}.`,
    answer,
    distractors: [`${b}√${k}`, `${k * k}√${b}`, `${k * b}`, `${k}√${b + 1}`, `${k + 1}√${b}`, `${k * k}√${b}`],
    explanation: `Nađi najveći kvadratni činilac broja ${radicand}: to je ${k * k}. Zato je √${radicand} = √(${k * k} × ${b}) = ${k}√${b}.`,
    steps: [
      `Rastavi broj pod korenom: ${radicand} = ${k * k} × ${b}.`,
      `Koren proizvoda je proizvod korenova: √${k * k} × √${b} = ${k}√${b}.`,
    ],
  });
});

const g7MultiplyRoots = inputOrChoice("g7MultiplyRoots", (rng, format) => {
  if (rng.chance(0.5)) {
    const s = rng.pick([2, 3, 5, 6, 7]);
    const k1 = rng.int(2, 5);
    const k2 = rng.int(2, 5);
    const a = s * k1 * k1;
    const b = s * k2 * k2;
    const answer = s * k1 * k2;
    return numberQ(rng, format, {
      prompt: `Koliko je √${a} × √${b}?`,
      answer,
      distractors: [Math.round(answer / 2), answer + 1, answer - 1, answer * 2, a + b, Math.sqrt(a + b)],
      explanation: `Uprosti svaki koren: √${a} = ${k1}√${s}, √${b} = ${k2}√${s}. Zatim ${k1}√${s} × ${k2}√${s} = ${k1 * k2} × ${s} = ${answer}.`,
      steps: [`Uprosti: √${a} = ${k1}√${s}, √${b} = ${k2}√${s}.`, `Pomnoži: ${k1} × ${k2} = ${k1 * k2}, a √${s} × √${s} = ${s}.`, `Rezultat: ${k1 * k2} × ${s} = ${answer}.`],
    });
  }
  const k1 = rng.int(2, 9);
  const k2 = rng.int(2, 9);
  return numberQ(rng, format, {
    prompt: `Koliko je √${k1 * k1} × √${k2 * k2}?`,
    answer: k1 * k2,
    distractors: [k1 + k2, k1 * k2 + 1, k1 * k2 - 1, k1 * k2 * 2, k1 * k1 + k2 * k2],
    explanation: `Koreni kvadrata su celi brojevi: √${k1 * k1} = ${k1}, √${k2 * k2} = ${k2}. Zato je proizvod ${k1} × ${k2} = ${k1 * k2}.`,
    steps: [`Izračunaj korene: √${k1 * k1} = ${k1}, √${k2 * k2} = ${k2}.`, `Pomnoži: ${k1} × ${k2} = ${k1 * k2}.`],
  });
});

const g7RootAddLike = quizTemplate("g7RootAddLike", ["choice"], (rng) => {
  const a = rng.int(2, 9);
  const c = rng.int(2, 9);
  const b = rng.pick([2, 3, 5, 6, 7]);
  const answer = `${a + c}√${b}`;
  return choiceQ(rng, {
    prompt: `Koliko je ${a}√${b} + ${c}√${b}?`,
    answer,
    distractors: [`${a * c}√${b}`, `${a + c}√${2 * b}`, `${a + c}`, `${a + c + 1}√${b}`, `${a + c}√${b + 1}`, `${a + c}√${b * b}`],
    explanation: `Koreni su isti (√${b}), pa sabiraš samo brojeve ispred korena: (${a} + ${c})√${b} = ${answer}.`,
    steps: [`Izdvoji zajednički koren: (${a} + ${c})√${b}.`, `${a} + ${c} = ${a + c}, pa je rezultat ${answer}.`],
  });
});

const g7Rationalize = quizTemplate("g7Rationalize", ["choice"], (rng) => {
  const b = rng.pick([2, 3, 5, 6, 7, 10]);
  const a = rng.int(1, 9);
  const num = a === 1 ? `√${b}` : `${a}√${b}`;
  const answer = `${num}/${b}`;
  return choiceQ(rng, {
    prompt: `Racionalizuj imenilac: ${a}/√${b}.`,
    answer,
    distractors: [`${num}`, `${a}/${b}`, `√${b}/${b}`, `${num}/${b + 1}`, `${a * b}/√${b}`, `${a}√${b * b}/${b}`],
    explanation: `Pomnoži brojilac i imenilac sa √${b}: ${a}/√${b} × √${b}/√${b} = ${num}/${b}.`,
    steps: [
      `Pomnoži brojilac i imenilac sa √${b}: (${a} × √${b}) / (√${b} × √${b}).`,
      `Imenilac je √${b} × √${b} = ${b}, pa je rezultat ${num}/${b}.`,
    ],
  });
});

/* ------------------------ Pitagorina teorema ------------------------ */

const PYTHAGOREAN_TRIPLES: Array<[number, number, number]> = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [6, 8, 10],
  [9, 12, 15],
  [9, 40, 41],
  [12, 16, 20],
  [20, 21, 29],
  [10, 24, 26],
  [15, 20, 25],
  [16, 30, 34],
];

const g7PythagorasHypotenuse = inputOrChoice("g7PythagorasHypotenuse", (rng, format) => {
  const [a, b, c] = rng.pick(PYTHAGOREAN_TRIPLES);
  return numberQ(rng, format, {
    prompt: `Katete pravouglog trougla su ${a} cm i ${b} cm. Kolika je hipotenuza?`,
    answer: c,
    distractors: [a + b, c + 1, c - 1, c + 2, Math.abs(b - a), c * 2],
    explanation: `Po Pitagorinoj teoremi c² = a² + b²: c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, pa je c = √${c * c} = ${c} cm.`,
    steps: [`Zapiši teoremu: c² = a² + b².`, `c² = ${a * a} + ${b * b} = ${c * c}.`, `c = √${c * c} = ${c} cm.`],
  });
});

const g7PythagorasLeg = inputOrChoice("g7PythagorasLeg", (rng, format) => {
  const [a, b, c] = rng.pick(PYTHAGOREAN_TRIPLES);
  const knownLeg = rng.chance(0.5) ? a : b;
  const unknownLeg = knownLeg === a ? b : a;
  const legName = unknownLeg === a ? "a" : "b";
  return numberQ(rng, format, {
    prompt: `Hipotenuza pravouglog trougla je ${c} cm, a jedna kateta ${knownLeg} cm. Kolika je druga kateta?`,
    answer: unknownLeg,
    distractors: [c - knownLeg, c + knownLeg, unknownLeg + 1, unknownLeg - 1, unknownLeg + 2, Math.round(c / 2)],
    explanation: `Po Pitagorinoj teoremi ${legName}² = c² − (druga kateta)² = ${c}² − ${knownLeg}² = ${c * c} − ${knownLeg * knownLeg} = ${unknownLeg * unknownLeg}, pa je ${legName} = √${unknownLeg * unknownLeg} = ${unknownLeg} cm.`,
    steps: [`Iz c² = a² + b² sledi ${legName}² = c² − (poznata kateta)².`, `${legName}² = ${c * c} − ${knownLeg * knownLeg} = ${unknownLeg * unknownLeg}.`, `${legName} = √${unknownLeg * unknownLeg} = ${unknownLeg} cm.`],
  });
});

const g7PythagorasRectDiagonal = inputOrChoice("g7PythagorasRectDiagonal", (rng, format) => {
  const [a, b, c] = rng.pick(PYTHAGOREAN_TRIPLES);
  return numberQ(rng, format, {
    prompt: `Pravougaonik ima stranice ${a} cm i ${b} cm. Kolika je dužina njegove dijagonale?`,
    answer: c,
    distractors: [a + b, c + 1, c - 1, 2 * c, Math.abs(b - a), c + 2],
    explanation: `Dijagonala deli pravougaonik na dva pravougla trougla sa katetama ${a} cm i ${b} cm: d² = ${a}² + ${b}² = ${c * c}, pa je d = ${c} cm.`,
    steps: [`Dijagonala je hipotenuza pravouglog trougla sa katetama ${a} cm i ${b} cm.`, `d² = ${a * a} + ${b * b} = ${c * c}.`, `d = √${c * c} = ${c} cm.`],
  });
});

/* ------------------------ Rastojanje dve tačke ---------------------- */

const g7DistancePoints = inputOrChoice("g7DistancePoints", (rng, format) => {
  const triple = rng.pick(PYTHAGOREAN_TRIPLES);
  const dx = (rng.chance(0.5) ? -1 : 1) * (rng.chance(0.5) ? triple[0] : triple[1]);
  const dyAbs = dx === triple[0] || dx === -triple[0] ? triple[1] : triple[0];
  const dy = (rng.chance(0.5) ? -1 : 1) * dyAbs;
  const distance = triple[2];
  const x1 = rng.int(-6, 6);
  const y1 = rng.int(-6, 6);
  const x2 = x1 + dx;
  const y2 = y1 + dy;
  const pointA = `A(${signedText(x1)}, ${signedText(y1)})`;
  const pointB = `B(${signedText(x2)}, ${signedText(y2)})`;
  return numberQ(rng, format, {
    prompt: `Koliko je rastojanje između tačaka ${pointA} i ${pointB}?`,
    answer: distance,
    distractors: [Math.abs(dx) + Math.abs(dy), distance + 1, distance - 1, distance + 2, distance - 2, Math.abs(dx * dx + dy * dy)],
    explanation: `d = √((x₂ − x₁)² + (y₂ − y₁)²) = √(${dx}² + ${dy}²) = √(${dx * dx} + ${dy * dy}) = √${distance * distance} = ${distance}.`,
    steps: [
      `Razlike koordinata: Δx = ${signedText(dx)}, Δy = ${signedText(dy)}.`,
      `d = √(Δx² + Δy²) = √(${dx * dx} + ${dy * dy}).`,
      `d = √${distance * distance} = ${distance}.`,
    ],
  });
});

const g7DistanceAxis = inputOrChoice("g7DistanceAxis", (rng, format) => {
  if (rng.chance(0.6)) {
    const horizontal = rng.chance(0.5);
    const start = rng.int(-8, 8);
    const delta = rng.int(2, 12);
    const second = start + delta;
    const shared = rng.int(-6, 6);
    const x1 = horizontal ? start : shared;
    const x2 = horizontal ? second : shared;
    const y1 = horizontal ? shared : start;
    const y2 = horizontal ? shared : second;
    const answer = delta;
    return numberQ(rng, format, {
      prompt: `Tačke A(${signedText(x1)}, ${signedText(y1)}) i B(${signedText(x2)}, ${signedText(y2)}) leže na istoj ${horizontal ? "horizontalnoj" : "vertikalnoj"} pravoj. Koliko je njihovo rastojanje?`,
      answer,
      distractors: [answer + 1, answer - 1, Math.abs(start + second), answer + 2, Math.abs(start)],
      explanation: `Pošto su ${horizontal ? "y-koordinate jednake, rastojanje je razlika x-koordinata" : "x-koordinate jednake, rastojanje je razlika y-koordinata"}: |${second} − ${signedText(start)}| = ${answer}.`,
      steps: [
        horizontal ? "Tačke imaju istu y-koordinatu, pa je duž horizontalna." : "Tačke imaju istu x-koordinatu, pa je duž vertikalna.",
        `Rastojanje je apsolutna vrednost razlike preostalih koordinata: ${answer}.`,
      ],
    });
  }
  const [legX, legY, distance] = rng.pick(PYTHAGOREAN_TRIPLES.filter((t) => t[2] <= 25));
  const x = (rng.chance(0.5) ? -1 : 1) * legX;
  const y = (rng.chance(0.5) ? -1 : 1) * legY;
  return numberQ(rng, format, {
    prompt: `Koliko je rastojanje tačke A(${signedText(x)}, ${signedText(y)}) od koordinatnog početka O(0, 0)?`,
    answer: distance,
    distractors: [Math.abs(x) + Math.abs(y), distance + 1, distance - 1, distance + 2, Math.abs(x), Math.abs(y)],
    explanation: `d(O, A) = √(x² + y²) = √(${x}² + ${y}²) = √(${x * x} + ${y * y}) = √${distance * distance} = ${distance}.`,
    steps: ["Rastojanje od koordinatnog početka računamo po formuli d = √(x² + y²).", `d = √(${x * x} + ${y * y}) = √${distance * distance} = ${distance}.`],
  });
});

/* --------------------------- Monomi i polinomi ---------------------- */

function polyText(coeffs: number[]): string {
  let out = "";
  for (let power = coeffs.length - 1; power >= 0; power--) {
    const c = coeffs[power];
    if (!c) continue;
    const abs = Math.abs(c);
    const body = power === 0 ? String(abs) : `${abs === 1 ? "" : abs}x${power === 1 ? "" : SUP_NUM[power] ?? `^${power}`}`;
    if (!out) out = c < 0 ? `−${body}` : body;
    else out += c < 0 ? ` − ${body}` : ` + ${body}`;
  }
  return out || "0";
}

const g7Monom = inputOrChoice("g7Monom", (rng, format) => {
  const coef = (rng.chance(0.5) ? -1 : 1) * rng.int(2, 9);
  const a = rng.int(2, 4);
  const b = rng.int(2, 3);
  const mono = `${signedText(coef)}x${SUP_NUM[a]}y${SUP_NUM[b]}`;
  if (rng.chance(0.5)) {
    return numberQ(rng, format, {
      allowNegative: true,
      prompt: `Koliki je koeficijent monoma ${mono}?`,
      answer: coef,
      distractors: [-coef, coef + 1, coef - 1, a + b, coef * 2, a],
      explanation: `Koeficijent monoma je broj ispred promenljivih. U monomu ${mono} to je ${signedText(coef)}.`,
      steps: ["Koeficijent je brojčani činilac ispred promenljivih.", `Zato je koeficijent monoma ${mono} jednak ${signedText(coef)}.`],
    });
  }
  const answer = a + b;
  return numberQ(rng, format, {
    prompt: `Koliki je stepen monoma ${mono}?`,
    answer,
    distractors: [a * b, answer + 1, answer - 1, Math.max(a, b), coef, answer + 2],
    explanation: `Stepen monoma je zbir izložilaca svih promenljivih: ${a} + ${b} = ${answer}.`,
    steps: [`Pročitaj izložioce: x na ${a}, y na ${b}.`, `Saberi ih: ${a} + ${b} = ${answer}.`],
  });
});

const g7PolynomialDegree = inputOrChoice("g7PolynomialDegree", (rng, format) => {
  const degree = rng.int(2, 4);
  const coeffs: number[] = Array.from({ length: degree + 1 }, () => rng.int(-9, 9));
  coeffs[degree] = (rng.chance(0.5) ? -1 : 1) * rng.int(1, 5);
  return numberQ(rng, format, {
    prompt: `Koliki je stepen polinoma P(x) = ${polyText(coeffs)}?`,
    answer: degree,
    distractors: [degree + 1, degree - 1, coeffs.filter((c) => c !== 0).length, Math.abs(coeffs[degree]), degree + 2],
    explanation: `Stepen polinoma je najveći izložilac promenljive x među članovima sa koeficijentom različitim od nule. Ovde je to ${degree}.`,
    steps: ["Pronađi član sa najvećim stepenom promenljive x.", `Najveći izložilac je ${degree}, pa je stepen polinoma ${degree}.`],
  });
});

const g7AddSubPolynomials = quizTemplate("g7AddSubPolynomials", ["choice"], (rng) => {
  const A = [rng.int(-9, 9), rng.int(-6, 6), rng.int(1, 5)];
  const B = [rng.int(-9, 9), rng.int(-6, 6), rng.int(1, 5)];
  const subtract = rng.chance(0.5);
  const sign = subtract ? -1 : 1;
  const result = A.map((value, index) => value + sign * B[index]);
  const answer = polyText(result);
  const wrong = subtract
    ? [
        polyText([A[0] + B[0], A[1] - B[1], A[2] - B[2]]),
        polyText([A[0] - B[0], A[1] + B[1], A[2] + B[2]]),
        polyText([A[0] - B[0] + 1, A[1] - B[1], A[2] - B[2]]),
        polyText([A[0] - B[0], A[1] - B[1], A[2] + B[2]]),
        polyText([A[0] - B[0], A[1] + B[1], A[2] - B[2]]),
      ]
    : [
        polyText([A[0] + B[0] + 1, A[1] + B[1], A[2] + B[2]]),
        polyText([A[0] + B[0], A[1] + B[1] + 1, A[2] + B[2]]),
        polyText([A[0] + B[0], A[1] + B[1], A[2] + B[2] + 1]),
        polyText([A[0] + B[0], A[1] - B[1], A[2] + B[2]]),
        polyText([A[0] + B[0], A[1] + B[1], Math.abs(A[2] - B[2]) || 1]),
      ];
  return choiceQ(rng, {
    prompt: `${subtract ? "Oduzmi polinome" : "Saberi polinome"}: (${polyText(A)}) ${subtract ? "−" : "+"} (${polyText(B)}).`,
    answer,
    distractors: wrong,
    explanation: `Sabiraju se ili oduzimaju samo slični monomi (isti stepen promenljive): kvadratni članovi daju ${result[2]}x², linearni ${result[1]}x, a slobodni član ${result[0]}. Rezultat je ${answer}.`,
    steps: [
      `Grupiši slične članove: (${A[2]} ${subtract ? "−" : "+"} ${B[2]})x², (${A[1]} ${subtract ? "−" : "+"} ${B[1]})x, (${A[0]} ${subtract ? "−" : "+"} ${B[0]}).`,
      subtract ? "Pazi: kod oduzimanja polinoma menjaš znak svakom članu drugog polinoma." : "Kod sabiranja sabiraš koeficijente članova istog stepena.",
      `Rezultat: ${answer}.`,
    ],
  });
});

const g7MultiplyMonomialPolynomial = quizTemplate("g7MultiplyMonomialPolynomial", ["choice"], (rng) => {
  if (rng.chance(0.7)) {
    const k = rng.int(2, 7);
    const p = rng.int(2, 6);
    const q = (rng.chance(0.5) ? -1 : 1) * rng.int(2, 9);
    const inner = polyText([q, p]);
    const answer = polyText([0, k * q, k * p]);
    return choiceQ(rng, {
      prompt: `Pomnoži: ${k}x(${inner}).`,
      answer,
      distractors: [
        polyText([0, k * p, k * q]),
        polyText([0, k * q + 1, k * p]),
        polyText([k * q, k * q, k * p]),
        polyText([0, k * q, k * p + 1]),
        polyText([0, k * q - 1, k * p]),
        polyText([0, q, k * p]),
      ],
      explanation: `Pomnoži ${k}x sa svakim članom u zagradi: ${k}x × ${p}x = ${k * p}x² i ${k}x × (${signedText(q)}) = ${signedText(k * q)}x. Rezultat je ${answer}.`,
      steps: [
        `Pomnoži sa ${p}x: ${k}x × ${p}x = ${k * p}x².`,
        `Pomnoži sa ${signedText(q)}: ${k}x × (${signedText(q)}) = ${signedText(k * q)}x.`,
        `Rezultat: ${answer}.`,
      ],
    });
  }
  const a = rng.int(2, 7);
  const b = rng.int(2, 7);
  const p = rng.int(2, 4);
  const q = rng.int(2, 4);
  const answer = polyText([0, 0, 0, 0, 0, 0, 0, 0, 0, 0].map((_, i) => (i === p + q ? a * b : 0)));
  return choiceQ(rng, {
    prompt: `Pomnoži monome: ${a}x${SUP_NUM[p]} × ${b}x${SUP_NUM[q]}.`,
    answer,
    distractors: [
      `${a + b}x${SUP_NUM[p + q]}`,
      `${a * b}x${SUP_NUM[p * q]}`,
      `${a * b}x${SUP_NUM[p + q + 1] ?? `^${p + q + 1}`}`,
      `${a * b + 1}x${SUP_NUM[p + q]}`,
      `${a * b}x${SUP_NUM[p + q - 1] ?? `^${p + q - 1}`}`,
    ],
    explanation: `Kod množenja monoma množe se koeficijenti (${a} × ${b} = ${a * b}), a izložioci iste osnove sabiraju (${p} + ${q} = ${p + q}), pa je rezultat ${answer}.`,
    steps: [`Pomnoži koeficijente: ${a} × ${b} = ${a * b}.`, `Saberi izložioce: x${SUP_NUM[p]} × x${SUP_NUM[q]} = x${SUP_NUM[p + q]}.`, `Rezultat: ${answer}.`],
  });
});

const g7MultiplyBinomials = quizTemplate("g7MultiplyBinomials", ["choice"], (rng) => {
  const p = (rng.chance(0.5) ? -1 : 1) * rng.int(1, 7);
  const q = (rng.chance(0.5) ? -1 : 1) * rng.int(1, 7);
  const first = polyText([p, 1]);
  const second = polyText([q, 1]);
  const answer = polyText([p * q, p + q, 1]);
  return choiceQ(rng, {
    prompt: `Pomnoži: (${first})(${second}).`,
    answer,
    distractors: [
      polyText([p * q, p - q, 1]),
      polyText([p + q, p * q, 1]),
      polyText([-p * q, p + q, 1]),
      polyText([p * q + 1, p + q, 1]),
      polyText([p * q, p + q + 1, 1]),
      polyText([p * q, p + q, 0]),
    ],
    explanation: `Pomnoži svaki član prvog zagradom sa svakim članom druge: x² ${q < 0 ? "−" : "+"} ${Math.abs(q)}x ${p < 0 ? "−" : "+"} ${Math.abs(p)}x ${p * q < 0 ? "−" : "+"} ${Math.abs(p * q)}. Srednji članovi daju ${signedText(p + q)}x, pa je rezultat ${answer}.`,
    steps: [
      `Pomnoži: x × x = x², x × (${signedText(q)}) = ${signedText(q)}x, (${signedText(p)}) × x = ${signedText(p)}x, (${signedText(p)}) × (${signedText(q)}) = ${signedText(p * q)}.`,
      `Saberi srednje članove: ${signedText(q)}x + ${signedText(p)}x = ${signedText(p + q)}x.`,
      `Rezultat: ${answer}.`,
    ],
  });
});

/* --------------------- Formule i faktorisanje ---------------------- */

const g7SquareOfBinomial = quizTemplate("g7SquareOfBinomial", ["choice"], (rng) => {
  const a = rng.int(2, 9);
  const sign = rng.chance(0.5) ? 1 : -1;
  const inner = polyText([sign * a, 1]);
  const answer = polyText([a * a, sign * 2 * a, 1]);
  return choiceQ(rng, {
    prompt: `Primeni formulu kvadrata binoma: (${inner})².`,
    answer,
    distractors: [
      polyText([a * a, 0, 1]),
      polyText([a * a, sign * a, 1]),
      polyText([-a * a, sign * 2 * a, 1]),
      polyText([a * a + 1, sign * 2 * a, 1]),
      polyText([a * a, -sign * 2 * a, 1]),
      polyText([a * a, sign * 2 * a + 1, 1]),
    ],
    explanation: `Formula: (x ${sign > 0 ? "+" : "−"} a)² = x² ${sign > 0 ? "+" : "−"} 2ax + a². Za a = ${a}: x² ${sign > 0 ? "+" : "−"} ${2 * a}x + ${a * a}, odnosno ${answer}.`,
    steps: [
      `Napiši formulu: (x ${sign > 0 ? "+" : "−"} a)² = x² ${sign > 0 ? "+" : "−"} 2ax + a².`,
      `Uvrsti a = ${a}: 2a = ${2 * a}, a² = ${a * a}.`,
      `Rezultat: ${answer}.`,
    ],
  });
});

const g7DiffSquaresExpand = quizTemplate("g7DiffSquaresExpand", ["choice"], (rng) => {
  const a = rng.int(2, 12);
  const answer = polyText([-a * a, 0, 1]);
  return choiceQ(rng, {
    prompt: `Pomnoži: (x + ${a})(x − ${a}).`,
    answer,
    distractors: [
      polyText([a * a, 0, 1]),
      polyText([-a * a, 2 * a, 1]),
      polyText([-a * a, -2 * a, 1]),
      polyText([-a * a + 1, 0, 1]),
      polyText([-2 * a * a, 0, 1]),
    ],
    explanation: `Formula razlike kvadrata: (x + a)(x − a) = x² − a². Za a = ${a}: x² − ${a}² = x² − ${a * a}.`,
    steps: [
      "Prepoznaj razliku kvadrata: (a + b)(a − b) = a² − b².",
      `Ovde je a = x, b = ${a}, pa je rezultat x² − ${a * a} = ${answer}.`,
    ],
  });
});

const g7FactorOutGcf = quizTemplate("g7FactorOutGcf", ["choice"], (rng) => {
  const g = rng.int(2, 7);
  const m = rng.int(2, 6);
  let n = (rng.chance(0.5) ? -1 : 1) * rng.int(2, 9);
  if (Math.abs(g * n) === g * m) n += 1;
  const expr = polyText([0, g * n, g * m]);
  const answer = `${g}x(${polyText([n, m])})`;
  return choiceQ(rng, {
    prompt: `Izvuci zajednički činilac: ${expr}.`,
    answer,
    distractors: [
      `${g}(${polyText([0, n, m])})`,
      `${g}x(${polyText([-n, m])})`,
      `${g}x(${polyText([n, m + 1])})`,
      `${g + 1}x(${polyText([n, m])})`,
      `${g}x(${polyText([n + 1, m])})`,
      `${g}m(x + ${signedText(n)})`,
    ],
    explanation: `Najveći zajednički delilac koeficijenata ${g * m} i ${Math.abs(g * n)} je ${g}, a oba člana sadrže x. Zato je ${expr} = ${g}x × (${polyText([n, m])}) = ${answer}.`,
    steps: [
      `Nađi NZD koeficijenata: NZD(${g * m}, ${Math.abs(g * n)}) = ${g}.`,
      `Zajednička promenljiva je x, pa izvuci ${g}x: ${expr} = ${g}x(${polyText([n, m])}).`,
      `Provera: ${g}x × ${m}x = ${g * m}x², ${g}x × (${signedText(n)}) = ${signedText(g * n)}x.`,
    ],
  });
});

const g7FactorDiffSquares = quizTemplate("g7FactorDiffSquares", ["choice"], (rng) => {
  const a = rng.int(2, 12);
  const answer = `(x − ${a})(x + ${a})`;
  return choiceQ(rng, {
    prompt: `Rastavi na činioce: x² − ${a * a}.`,
    answer,
    distractors: [
      `(x + ${a})(x + ${a})`,
      `(x − ${a})(x − ${a})`,
      `(x − ${a})(x + ${2 * a})`,
      `(x − ${a + 1})(x + ${a + 1})`,
      `(x − ${a})(x + ${a + 1})`,
      `x(x − ${a * a})`,
    ],
    explanation: `Ovo je razlika kvadrata: x² − ${a * a} = x² − ${a}² = (x − ${a})(x + ${a}).`,
    steps: [
      `Prepoznaj obrazac: x² − ${a * a} = x² − ${a}².`,
      "Formula: a² − b² = (a − b)(a + b).",
      `Zato je x² − ${a * a} = ${answer}.`,
    ],
  });
});

const g7FactorByGrouping = quizTemplate("g7FactorByGrouping", ["choice"], (rng) => {
  const a = rng.int(2, 6);
  let b = rng.int(2, 7);
  if (a === b) b = a === 7 ? 3 : a + 1;
  const expr = polyText([a * b, b, a, 1]);
  const answer = `(x + ${a})(x² + ${b})`;
  const equivalent = `(x² + ${a})(x + ${b})`;
  return choiceQ(rng, {
    prompt: `Rastavi grupisanjem: ${expr}.`,
    answer,
    distractors: [
      `(x + ${b})(x² + ${a})`,
      `(x − ${a})(x² + ${b})`,
      `(x + ${a})(x² − ${b})`,
      `(x + ${a + 1})(x² + ${b})`,
      `(x + ${a})(x² + ${b + 1})`,
      ...(a === b ? [`(x + ${a})(x² + ${b + 2})`] : [equivalent]),
    ],
    explanation: `Grupiši prva dva i poslednja dva člana: (x³ + ${a}x²) + (${b}x + ${a * b}) = x²(x + ${a}) + ${b}(x + ${a}) = ${answer}.`,
    steps: [
      `Grupiši: (x³ + ${a}x²) + (${b}x + ${a * b}).`,
      `Izvuci zajednički činilac iz svake grupe: x²(x + ${a}) + ${b}(x + ${a}).`,
      `Obe grupe dele (x + ${a}), pa je rezultat ${answer}.`,
    ],
  });
});

/* ------------------------ Mnogougao i pravilan ---------------------- */

const POLYGON_NAMES: Record<number, string> = {
  3: "trougla",
  4: "četvorougla",
  5: "petougla",
  6: "šestougla",
  7: "sedmougla",
  8: "osmougla",
  9: "devetougla",
  10: "desetougla",
  11: "jedanaestougla",
  12: "dvanaestougla",
};

const REGULAR_NAMES: Record<number, string> = {
  3: "trougla",
  4: "kvadrata",
  5: "petougla",
  6: "šestougla",
  8: "osmougla",
  9: "devetougla",
  10: "desetougla",
  12: "dvanaestougla",
};

const POLYGON_NOMINATIVE: Record<number, string> = {
  3: "trougao",
  4: "četvorougao",
  5: "petougao",
  6: "šestougao",
  7: "sedmougao",
  8: "osmougao",
  9: "devetougao",
  10: "desetougao",
  11: "jedanaestougao",
  12: "dvanaestougao",
};

const g7PolygonAngleSum = inputOrChoice("g7PolygonAngleSum", (rng, format) => {
  const n = rng.int(5, 12);
  const answer = (n - 2) * 180;
  return numberQ(rng, format, {
    prompt: `Koliki je zbir unutrašnjih uglova ${POLYGON_NAMES[n]}?`,
    answer,
    distractors: [n * 180, (n - 2) * 90, answer - 180, answer + 180, 360, answer - 90],
    explanation: `Zbir unutrašnjih uglova n-tougla je (n − 2) × 180°. Za n = ${n}: (${n} − 2) × 180° = ${n - 2} × 180° = ${answer}°.`,
    steps: ["Zapiši formulu: S_u = (n − 2) × 180°.", `Uvrsti n = ${n}: (${n} − 2) × 180° = ${answer}°.`],
  });
});

const g7PolygonDiagonals = inputOrChoice("g7PolygonDiagonals", (rng, format) => {
  const n = rng.int(4, 12);
  const answer = (n * (n - 3)) / 2;
  return numberQ(rng, format, {
    prompt: `Koliko dijagonala ima ${POLYGON_NOMINATIVE[n]}?`,
    answer,
    distractors: [n * (n - 3), n - 3, answer + n, answer - n, n * 2, answer + 1],
    explanation: `Broj dijagonala n-tougla je D = n(n − 3) ÷ 2. Za n = ${n}: D = ${n} × ${n - 3} ÷ 2 = ${n * (n - 3)} ÷ 2 = ${answer}.`,
    steps: ["Zapiši formulu: D = n(n − 3) ÷ 2.", `Uvrsti n = ${n}: ${n} × (${n} − 3) ÷ 2 = ${answer}.`],
  });
});

const g7RegularPolygonAngles = inputOrChoice("g7RegularPolygonAngles", (rng, format) => {
  const n = rng.pick([3, 4, 5, 6, 8, 9, 10, 12]);
  const mode = rng.chance(0.5) ? "interior" : rng.chance(0.6) ? "central" : "exterior";
  const central = 360 / n;
  const interior = ((n - 2) * 180) / n;
  const answer = mode === "interior" ? interior : central;
  const label = mode === "interior" ? "unutrašnji ugao" : mode === "central" ? "centralni ugao" : "spoljašnji ugao";
  const other = mode === "interior" ? central : interior;
  return numberQ(rng, format, {
    prompt: `Koliki je ${label} pravilnog ${REGULAR_NAMES[n]}?`,
    answer,
    distractors: [other, answer + 10, answer - 10, answer + 5, (n - 2) * 180, Math.round(answer / 2)],
    explanation:
      mode === "interior"
        ? `Unutrašnji ugao pravilnog n-tougla je ((n − 2) × 180°) ÷ n: ((${n} − 2) × 180°) ÷ ${n} = ${answer}°.`
        : `Centralni (i spoljašnji) ugao pravilnog n-tougla je 360° ÷ n: 360° ÷ ${n} = ${answer}°.`,
    steps:
      mode === "interior"
        ? [`Zbir unutrašnjih uglova je (${n} − 2) × 180° = ${(n - 2) * 180}°.`, `Podeli sa brojem uglova: ${(n - 2) * 180}° ÷ ${n} = ${answer}°.`]
        : [`Pun krug oko centra ima 360°.`, `Podeli na ${n} jednakih uglova: 360° ÷ ${n} = ${answer}°.`],
  });
});

const g7RegularPolygonFacts = poolTemplate("g7RegularPolygonFacts", [
  {
    prompt: "Zbir spoljašnjih uglova svakog mnogougla je…",
    answer: "360°",
    wrong: ["180°", "270°", "540°"],
    explanation: "Zbir spoljašnjih uglova svakog mnogougla (po jedan kod svakog temena) je 360°.",
    steps: ["Spoljašnji ugao pravilnog n-tougla je 360°/n.", "Pomnoži sa n: n × 360°/n = 360°."],
  },
  {
    prompt: "Koliko dijagonala ima trougao?",
    answer: "0",
    wrong: ["1", "2", "3"],
    explanation: "Trougao nema nijednu dijagonalu jer svaka dva temena već spaja stranica.",
    steps: ["Dijagonala spaja dva nesusedna temena.", "U trouglu su sva temena susedna, pa je D = 0."],
  },
  {
    prompt: "Koja je formula za broj dijagonala n-tougla?",
    answer: "D = n(n − 3) / 2",
    wrong: ["D = n(n − 2) / 2", "D = n × 3 / 2", "D = n(n − 3)"],
    explanation: "Iz svakog temena može se povući n − 3 dijagonala, a svaka se broji dvaput, pa je D = n(n − 3) / 2.",
    steps: ["Iz jednog temena idu n − 3 dijagonale (ne ka sebi i ne ka dva suseda).", "Svaka dijagonala ima dva kraja, pa delimo sa 2: D = n(n − 3) / 2."],
  },
  {
    prompt: "U pravilnom mnogouglu su sve stranice…",
    answer: "jednake",
    wrong: ["različite", "paralelne", "normalne"],
    explanation: "Pravilan mnogougao ima sve stranice jednake i sve unutrašnje uglove jednake.",
    steps: ["Reč „pravilan“ znači sve stranice jednake.", "Zato su i svi uglovi jednaki."],
  },
  {
    prompt: "Površina pravilnog mnogougla računa se kao…",
    answer: "P = (O × r) / 2",
    wrong: ["P = O × r", "P = O + r", "P = (O × r) / 4"],
    explanation: "Pravilan mnogougao podelimo na jednake trouglove sa osnovicom a i visinom r (apotema), pa je P = (O × r) / 2.",
    steps: ["Podeli mnogougao na trouglove od centra do stranica.", "Svaki trougao ima površinu (a × r) / 2, a zbir svih osnovica je obim O: P = (O × r) / 2."],
  },
  {
    prompt: "Kako se zove duž koja spaja dva nesusedna temena mnogougla?",
    answer: "dijagonala",
    wrong: ["stranica", "apotema", "poluprečnik"],
    explanation: "Duž koja spaja dva nesusedna temena zove se dijagonala.",
    steps: ["Susedna temena spaja stranica.", "Nesusedna temena spaja dijagonala."],
  },
  {
    prompt: "Koliko stranica ima petougao i koliki mu je zbir unutrašnjih uglova?",
    answer: "5 stranica, 540°",
    wrong: ["5 stranica, 360°", "6 stranica, 720°", "4 stranice, 360°"],
    explanation: "Petougao ima 5 stranica, a zbir unutrašnjih uglova je (5 − 2) × 180° = 540°.",
    steps: ["n = 5.", "S_u = (5 − 2) × 180° = 3 × 180° = 540°."],
  },
]);

/* ------------------------------- Krug ------------------------------- */

const g7CircleCircumference = inputOrChoice("g7CircleCircumference", (rng, format) => {
  const r = rng.int(2, 10);
  const answer = round2(2 * r * PI);
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Poluprečnik kruga je ${r} cm. Koliki je obim kruga? (Koristi π ≈ 3,14.)`,
    answer,
    distractors: [round2(answer * 2), round2(answer / 2), round2(r * r * PI), round2(answer + PI), round2(answer - PI), r * 2],
    explanation: `Obim kruga je O = 2 × r × π = 2 × ${r} × 3,14 = ${decimalText(answer)} cm.`,
    steps: ["Zapiši formulu: O = 2 × r × π.", `Uvrsti: O = 2 × ${r} × 3,14 = ${decimalText(answer)} cm.`],
  });
});

const g7CircleArea = inputOrChoice("g7CircleArea", (rng, format) => {
  const r = rng.int(2, 10);
  const answer = round2(r * r * PI);
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Poluprečnik kruga je ${r} cm. Kolika je površina kruga? (Koristi π ≈ 3,14.)`,
    answer,
    distractors: [round2(2 * r * PI), round2(answer * 2), round2(answer / 2), round2(answer + PI), round2(4 * r * r * PI), round2(r * PI)],
    explanation: `Površina kruga je P = r² × π = ${r}² × 3,14 = ${r * r} × 3,14 = ${decimalText(answer)} cm².`,
    steps: ["Zapiši formulu: P = r² × π.", `Uvrsti: P = ${r}² × 3,14 = ${decimalText(answer)} cm².`],
  });
});

const CENTRAL_ANGLES = [30, 36, 40, 45, 60, 72, 90, 120, 144, 180];

const g7CircleArc = inputOrChoice("g7CircleArc", (rng, format) => {
  const r = rng.int(4, 12);
  const alpha = rng.pick(CENTRAL_ANGLES);
  const answer = round2((alpha / 360) * 2 * r * PI);
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Poluprečnik kruga je ${r} cm, a centralni ugao iznosi ${alpha}°. Kolika je dužina kružnog luka? (Koristi π ≈ 3,14.)`,
    answer,
    distractors: [round2(answer * 2), round2(answer / 2), round2(2 * r * PI), round2(answer + PI), round2(answer + 1), round2(r * PI)],
    explanation: `Dužina luka je odgovarajući deo obima: l = (α ÷ 360°) × 2rπ = (${alpha} ÷ 360) × 2 × ${r} × 3,14 = ${decimalText(answer)} cm.`,
    steps: ["Zapiši formulu: l = (α ÷ 360°) × 2rπ.", `Uvrsti: l = (${alpha} ÷ 360) × 2 × ${r} × 3,14 = ${decimalText(answer)} cm.`],
  });
});

const g7CircleSectorArea = inputOrChoice("g7CircleSectorArea", (rng, format) => {
  const r = rng.int(4, 12);
  const alpha = rng.pick(CENTRAL_ANGLES);
  const answer = round2((alpha / 360) * r * r * PI);
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Poluprečnik kruga je ${r} cm, a centralni ugao iznosi ${alpha}°. Kolika je površina kružnog isečka? (Koristi π ≈ 3,14.)`,
    answer,
    distractors: [round2(answer * 2), round2(answer / 2), round2(r * r * PI), round2(answer + PI), round2(2 * r * PI), round2(answer + 1)],
    explanation: `Površina isečka je deo površine kruga: P_i = (α ÷ 360°) × r²π = (${alpha} ÷ 360) × ${r}² × 3,14 = ${decimalText(answer)} cm².`,
    steps: ["Zapiši formulu: P_i = (α ÷ 360°) × r²π.", `Uvrsti: P_i = (${alpha} ÷ 360) × ${r * r} × 3,14 = ${decimalText(answer)} cm².`],
  });
});

const g7CircleRing = inputOrChoice("g7CircleRing", (rng, format) => {
  const outer = rng.int(6, 12);
  const inner = rng.int(2, outer - 2);
  const answer = round2(PI * (outer * outer - inner * inner));
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Spoljašnji poluprečnik kružnog prstena je ${outer} cm, a unutrašnji ${inner} cm. Kolika je površina prstena? (Koristi π ≈ 3,14.)`,
    answer,
    distractors: [
      round2(PI * (outer * outer + inner * inner)),
      round2(PI * (outer - inner) * (outer - inner)),
      round2(answer * 2),
      round2(answer + PI),
      round2(2 * PI * (outer - inner)),
    ],
    explanation: `Površina prstena je razlika površina većeg i manjeg kruga: P = π(R² − r²) = 3,14 × (${outer}² − ${inner}²) = 3,14 × ${outer * outer - inner * inner} = ${decimalText(answer)} cm².`,
    steps: [
      `Izračunaj R² − r² = ${outer * outer} − ${inner * inner} = ${outer * outer - inner * inner}.`,
      `Pomnoži sa π: 3,14 × ${outer * outer - inner * inner} = ${decimalText(answer)} cm².`,
    ],
  });
});

/* -------------------- Direktna i obrnuta proporcionalnost ---------- */

const g7DirectProportion = inputOrChoice("g7DirectProportion", (rng, format) => {
  const mode = rng.int(0, 2);
  const k = rng.int(2, 9);
  const x0 = rng.int(2, 12);
  const y0 = k * x0;
  if (mode === 0) {
    return numberQ(rng, format, {
      prompt: `Data je direktna proporcionalnost y = ${k}x. Koliko je y kada je x = ${x0}?`,
      answer: y0,
      distractors: [y0 + k, y0 - k, y0 + 1, y0 - 1, x0 + k, y0 * 2],
      explanation: `Uvrsti x = ${x0} u formulu y = kx: y = ${k} × ${x0} = ${y0}.`,
      steps: ["Direktna proporcionalnost: y = k × x.", `Uvrsti: y = ${k} × ${x0} = ${y0}.`],
    });
  }
  if (mode === 1) {
    return numberQ(rng, format, {
      prompt: `Data je direktna proporcionalnost y = ${k}x. Koliko je x kada je y = ${y0}?`,
      answer: x0,
      distractors: [x0 + 1, x0 - 1, x0 + k, y0 - k, x0 * k, x0 + 2],
      explanation: `Iz y = kx sledi x = y ÷ k: x = ${y0} ÷ ${k} = ${x0}.`,
      steps: ["Izrazi x iz formule: x = y ÷ k.", `Uvrsti: x = ${y0} ÷ ${k} = ${x0}.`],
    });
  }
  return numberQ(rng, format, {
    prompt: `Veličine x i y su direktno proporcionalne. Kada je x = ${x0}, y = ${y0}. Koliki je koeficijent k?`,
    answer: k,
    distractors: [k + 1, k - 1, x0 + y0, y0 - x0, k * 2, x0],
    explanation: `Za direktnu proporcionalnost važi y = kx, pa je k = y ÷ x = ${y0} ÷ ${x0} = ${k}.`,
    steps: ["Zapiši y = kx.", `Izrazi k: k = y ÷ x = ${y0} ÷ ${x0} = ${k}.`],
  });
});

const g7DirectProportionFacts = poolTemplate("g7DirectProportionFacts", [
  {
    prompt: "Grafik direktne proporcionalnosti y = kx je…",
    answer: "prava koja prolazi kroz koordinatni početak",
    wrong: ["hiperbola", "kružnica", "prava koja ne prolazi kroz koordinatni početak"],
    explanation: "Za y = kx sve tačke (x, kx) leže na pravoj koja prolazi kroz O(0, 0).",
    steps: ["Za x = 0 dobija se y = 0, pa prava prolazi kroz (0, 0).", "Zavisnost je linearna, pa je grafik prava."],
  },
  {
    prompt: "U formuli y = kx, k je…",
    answer: "koeficijent proporcionalnosti",
    wrong: ["slobodni član", "nula funkcije", "izložilac"],
    explanation: "Broj k zove se koeficijent direktne proporcionalnosti i jednak je y ÷ x.",
    steps: ["U y = kx promenljive su x i y.", "Broj k uz x je koeficijent proporcionalnosti."],
  },
  {
    prompt: "Za direktnu proporcionalnost važi…",
    answer: "y ÷ x = k (k ≠ 0)",
    wrong: ["x × y = k", "y + x = k", "y − x = k"],
    explanation: "Kod direktne proporcionalnosti količnik y ÷ x je stalan i jednak koeficijentu k.",
    steps: ["Iz y = kx podeli obe strane sa x.", "Dobijaš y ÷ x = k."],
  },
  {
    prompt: "Da li prava y = kx prolazi kroz tačku (0, 0)?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Za x = 0 je y = k × 0 = 0, pa grafik uvek prolazi kroz koordinatni početak (0, 0).",
    steps: ["Uvrsti x = 0: y = k × 0 = 0.", "Zato prava prolazi kroz (0, 0)."],
  },
  {
    prompt: "Ako se x udvostruči, y se (za direktnu proporcionalnost sa k > 0)…",
    answer: "udvostruči",
    wrong: ["prepolovi", "ne promeni se", "poveća za 2"],
    explanation: "Kod direktne proporcionalnosti y = kx: ako se x pomnoži brojem m, i y se pomnoži istim brojem m.",
    steps: ["y₁ = kx, y₂ = k × (2x) = 2 × kx = 2y₁.", "Zato se y udvostruči."],
  },
  {
    prompt: "Koja od funkcija predstavlja direktnu proporcionalnost?",
    answer: "y = 3x",
    wrong: ["y = 3/x", "y = x + 3", "y = x²"],
    explanation: "Direktna proporcionalnost ima oblik y = kx, a od ponuđenih to je samo y = 3x.",
    steps: ["Traži oblik y = kx bez slobodnog člana.", "y = 3x ima k = 3, pa je to direktna proporcionalnost."],
  },
  {
    prompt: "Da li je grafik direktne proporcionalnosti prava linija?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Grafik svake direktne proporcionalnosti y = kx je prava linija kroz koordinatni početak.",
    steps: ["Funkcija y = kx je linearna.", "Njen grafik je prava kroz (0, 0)."],
  },
  {
    prompt: "Šta je koordinatni početak?",
    answer: "tačka O(0, 0)",
    wrong: ["tačka (1, 1)", "tačka (0, 1)", "tačka (1, 0)"],
    explanation: "Koordinatni početak je presek x-ose i y-ose, tačka O(0, 0).",
    steps: ["Na x-osi je y = 0, na y-osi je x = 0.", "Presek je tačka (0, 0)."],
  },
]);

const g7InverseProportion = inputOrChoice("g7InverseProportion", (rng, format) => {
  const mode = rng.int(0, 2);
  const x0 = rng.int(2, 10);
  const y0 = rng.int(2, 12);
  const k = x0 * y0;
  if (mode === 0) {
    return numberQ(rng, format, {
      prompt: `Data je obrnuta proporcionalnost y = ${k}/x. Koliko je y kada je x = ${x0}?`,
      answer: y0,
      distractors: [y0 + 1, y0 - 1, y0 + 2, k, x0 + y0, y0 * 2],
      explanation: `Uvrsti x = ${x0}: y = ${k} ÷ ${x0} = ${y0}.`,
      steps: ["Obrnuta proporcionalnost: y = k ÷ x.", `Uvrsti: y = ${k} ÷ ${x0} = ${y0}.`],
    });
  }
  if (mode === 1) {
    return numberQ(rng, format, {
      prompt: `Data je obrnuta proporcionalnost y = ${k}/x. Koliko je x kada je y = ${y0}?`,
      answer: x0,
      distractors: [x0 + 1, x0 - 1, x0 + 2, k, x0 + y0, x0 * 2],
      explanation: `Iz y = k/x sledi x × y = k, pa je x = k ÷ y = ${k} ÷ ${y0} = ${x0}.`,
      steps: ["Izrazi x: x = k ÷ y.", `Uvrsti: x = ${k} ÷ ${y0} = ${x0}.`],
    });
  }
  return numberQ(rng, format, {
    prompt: `Veličine x i y su obrnuto proporcionalne. Kada je x = ${x0}, y = ${y0}. Koliki je koeficijent k?`,
    answer: k,
    distractors: [k + 1, k - 1, x0 + y0, Math.abs(y0 - x0), k * 2, x0],
    explanation: `Za obrnutu proporcionalnost važi x × y = k, pa je k = ${x0} × ${y0} = ${k}.`,
    steps: ["Zapiši: x × y = k.", `Uvrsti: k = ${x0} × ${y0} = ${k}.`],
  });
});

const g7InverseProportionFacts = poolTemplate("g7InverseProportionFacts", [
  {
    prompt: "Grafik obrnute proporcionalnosti y = k/x je…",
    answer: "hiperbola",
    wrong: ["prava kroz koordinatni početak", "kružnica", "parabola"],
    explanation: "Grafik obrnute proporcionalnosti y = k/x (k ≠ 0) je hiperbola sa dve grane.",
    steps: ["Za obrnutu proporcionalnost y = k/x promenljive se ne mogu predstaviti pravom.", "Grafik je hiperbola."],
  },
  {
    prompt: "Za obrnutu proporcionalnost važi…",
    answer: "x × y = k",
    wrong: ["y ÷ x = k", "y + x = k", "y − x = k"],
    explanation: "Kod obrnute proporcionalnosti proizvod x × y je stalan i jednak koeficijentu k.",
    steps: ["Iz y = k/x pomnoži obe strane sa x.", "Dobijaš x × y = k."],
  },
  {
    prompt: "Ako se x udvostruči, y se (za obrnutu proporcionalnost)…",
    answer: "prepolovi",
    wrong: ["udvostruči", "ne promeni se", "poveća za 2"],
    explanation: "Kod obrnute proporcionalnosti x × y = k: ako se x pomnoži brojem m, y se podeli istim brojem m.",
    steps: ["Neka je x₁ × y₁ = k.", "Za 2x₁: (2x₁) × y₂ = k → y₂ = k ÷ (2x₁) = y₁ ÷ 2."],
  },
  {
    prompt: "Da li grafik obrnute proporcionalnosti y = k/x seče koordinatne ose?",
    answer: "Ne",
    wrong: ["Da"],
    count: 2,
    explanation: "Za x ≠ 0 i k ≠ 0 nikada nije y = 0, a x nikada nije 0, pa grafik ne seče ni x-osu ni y-osu.",
    steps: ["y = k/x ne može biti 0 jer je k ≠ 0.", "x ne može biti 0 jer delimo sa x, pa nema preseka sa osama."],
  },
  {
    prompt: "Koja od funkcija predstavlja obrnutu proporcionalnost?",
    answer: "y = 12/x",
    wrong: ["y = 12x", "y = x + 12", "y = x²"],
    explanation: "Obrnuta proporcionalnost ima oblik y = k/x, pa je od ponuđenih to y = 12/x.",
    steps: ["Traži oblik y = k ÷ x.", "y = 12/x ima k = 12, pa je to obrnuta proporcionalnost."],
  },
  {
    prompt: "Da li je u obrnutoj proporcionalnosti količnik y ÷ x stalan?",
    answer: "Ne",
    wrong: ["Da"],
    count: 2,
    explanation: "Kod obrnute proporcionalnosti stalan je proizvod x × y, a ne količnik y ÷ x.",
    steps: ["Kod direktne proporcionalnosti stalan je količnik y ÷ x.", "Kod obrnute je stalan proizvod x × y = k, pa količnik nije stalan."],
  },
  {
    prompt: "Ako je y = k/x i x = 1, koliko je y?",
    answer: "k",
    wrong: ["1", "0", "1/k"],
    explanation: "Uvrsti x = 1: y = k ÷ 1 = k.",
    steps: ["Uvrsti x = 1 u y = k/x.", "y = k ÷ 1 = k."],
  },
  {
    prompt: "Za obrnutu proporcionalnost y = k/x, šta važi za x i y?",
    answer: "x ≠ 0 i y ≠ 0",
    wrong: ["x može biti 0", "y može biti 0", "x i y su uvek negativni"],
    explanation: "U y = k/x ne smemo deliti nulom (x ≠ 0), a k ≠ 0 znači da ni y nije 0.",
    steps: ["Deljenje nulom nije dozvoljeno, pa x ≠ 0.", "Ako je k ≠ 0, k/x nikada nije 0, pa y ≠ 0."],
  },
]);

/* ------------------------- Procenti i kamate ------------------------ */

const PERCENT_PARTS = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80];

const g7PercentOf = inputOrChoice("g7PercentOf", (rng, format) => {
  const p = rng.pick(PERCENT_PARTS);
  const base = rng.int(2, 20) * 20;
  const answer = (p * base) / 100;
  return numberQ(rng, format, {
    prompt: `Koliko je ${p}% od ${base}?`,
    answer,
    distractors: [Math.round(base / p), answer + 1, answer - 1, base - answer, answer * 2, (p * base) / 10],
    explanation: `Deo = (procenat × osnova) ÷ 100 = (${p} × ${base}) ÷ 100 = ${answer}.`,
    steps: [`Zapiši: P = (p × G) ÷ 100.`, `Uvrsti: P = (${p} × ${base}) ÷ 100 = ${answer}.`],
  });
});

const g7PercentPart = inputOrChoice("g7PercentPart", (rng, format) => {
  const p = rng.pick([5, 10, 20, 25, 40, 50, 60, 75, 80]);
  const base = rng.int(2, 20) * 20;
  const part = (p * base) / 100;
  return numberQ(rng, format, {
    prompt: `Koliko procenata iznosi ${part} od ${base}?`,
    answer: p,
    distractors: [p + 5, p - 5, p + 10, 100 - p, p * 2, Math.round(base / part)],
    explanation: `Procenat računamo kao p = (P ÷ G) × 100 = (${part} ÷ ${base}) × 100 = ${p}.`,
    steps: ["Zapiši: p = (P ÷ G) × 100.", `Uvrsti: p = (${part} ÷ ${base}) × 100 = ${p}.`],
  });
});

const g7PercentBase = inputOrChoice("g7PercentBase", (rng, format) => {
  const p = rng.pick([10, 20, 25, 40, 50, 60, 75, 80]);
  const base = rng.int(2, 20) * 20;
  const part = (p * base) / 100;
  return numberQ(rng, format, {
    prompt: `Ako ${p}% nekog broja iznosi ${part}, koji je to broj?`,
    answer: base,
    distractors: [base + 20, base - 20, part, base * 2, Math.round((part * p) / 100), base + 40],
    explanation: `Osnovu računamo kao G = (P × 100) ÷ p = (${part} × 100) ÷ ${p} = ${part * 100} ÷ ${p} = ${base}.`,
    steps: ["Zapiši: P = (p × G) ÷ 100, pa je G = (P × 100) ÷ p.", `Uvrsti: G = (${part} × 100) ÷ ${p} = ${base}.`],
  });
});

const g7Discount = inputOrChoice("g7Discount", (rng, format) => {
  const price = rng.int(5, 60) * 100;
  const p = rng.pick([10, 20, 25, 30, 40, 50]);
  const discount = (price * p) / 100;
  const answer = price - discount;
  return numberQ(rng, format, {
    prompt: `Cena jakne je ${price} dinara. Na sniženju je popust ${p}%. Kolika je nova cena?`,
    answer,
    distractors: [price + discount, discount, answer + 100, answer - 100, answer + 50, Math.round(answer * 1.1)],
    explanation: `Popust je ${price} × ${p}% = ${discount} dinara, pa je nova cena ${price} − ${discount} = ${answer} dinara.`,
    steps: [`Izračunaj popust: ${price} × ${p} ÷ 100 = ${discount} dinara.`, `Oduzmi popust od cene: ${price} − ${discount} = ${answer} dinara.`],
  });
});

const g7Interest = inputOrChoice("g7Interest", (rng, format) => {
  const principal = rng.int(2, 40) * 1000;
  const rate = rng.pick([2, 3, 4, 5, 6, 8, 10]);
  const years = rng.int(1, 3);
  const interest = (principal * rate * years) / 100;
  return numberQ(rng, format, {
    prompt: `Na sumu od ${principal} dinara oročenu na ${years} ${srPlural(years, "godinu", "godine", "godina")} uz godišnju kamatnu stopu ${rate}%, kolika je ukupna kamata?`,
    answer: interest,
    distractors: [interest + principal, (principal * rate) / 100, interest + 1000, interest - 1000, interest * 2, Math.round(principal / rate)],
    explanation: `Jednostavna kamata: I = (K × p × t) ÷ 100 = (${principal} × ${rate} × ${years}) ÷ 100 = ${interest} dinara.`,
    steps: ["Zapiši formulu: I = (K × p × t) ÷ 100.", `Uvrsti: I = (${principal} × ${rate} × ${years}) ÷ 100 = ${interest} dinara.`],
  });
});

/* --------------------- Statistika i verovatnoća --------------------- */

const g7Mean = inputOrChoice("g7Mean", (rng, format) => {
  const mean = rng.int(15, 80);
  const d1 = rng.int(1, 9);
  const d2 = rng.int(1, 9);
  const count = rng.chance(0.5) ? 4 : 5;
  const numbers = [mean + d1, mean - d1, mean + d2, mean - d2, ...(count === 5 ? [mean] : [])];
  const shuffled = rng.shuffle(numbers);
  const sum = mean * count;
  return numberQ(rng, format, {
    prompt: `Izračunaj aritmetičku sredinu brojeva: ${shuffled.join(", ")}.`,
    answer: mean,
    distractors: [mean + 1, mean - 1, mean + 2, mean - 2, sum, Math.round(sum / (count + 1))],
    explanation: `Aritmetička sredina = zbir svih brojeva ÷ broj brojeva = ${sum} ÷ ${count} = ${mean}.`,
    steps: [`Saberi brojeve: ${shuffled.join(" + ")} = ${sum}.`, `Podeli brojem brojeva (${count}): ${sum} ÷ ${count} = ${mean}.`],
  });
});

const g7Median = inputOrChoice("g7Median", (rng, format) => {
  const median = rng.int(20, 80);
  const below: number[] = [];
  while (below.length < 2) {
    const v = rng.int(1, median - 1);
    if (!below.includes(v)) below.push(v);
  }
  const above: number[] = [];
  while (above.length < 2) {
    const v = rng.int(median + 1, 99);
    if (!above.includes(v)) above.push(v);
  }
  const sorted = [...below, median, ...above].sort((a, b) => a - b);
  const shuffled = rng.shuffle(sorted);
  const mean = round2(sorted.reduce((s, v) => s + v, 0) / 5);
  return numberQ(rng, format, {
    prompt: `Odredi medijanu niza brojeva: ${shuffled.join(", ")}.`,
    answer: median,
    distractors: [Math.round(mean), Math.round(mean * 10) / 10, sorted[0], sorted[4], median + 1, median - 1],
    explanation: `Kada brojeve uredimo od najmanjeg do najvećeg (${sorted.join(", ")}), medijana je srednji član niza — broj ${median}.`,
    steps: [`Uredi brojeve: ${sorted.join(", ")}.`, `Srednji (treći) član je ${median}, pa je medijana ${median}.`],
  });
});

const g7Mode = inputOrChoice("g7Mode", (rng, format) => {
  const mode = rng.int(5, 60);
  const repeats = rng.chance(0.5) ? 2 : 3;
  const others: number[] = [];
  while (others.length < 5 - repeats) {
    const v = rng.int(1, 70);
    if (v !== mode && !others.includes(v)) others.push(v);
  }
  const numbers = rng.shuffle([...Array.from({ length: repeats }, () => mode), ...others]);
  const modalValue = mode;
  return numberQ(rng, format, {
    prompt: `Odredi mod niza brojeva: ${numbers.join(", ")}.`,
    answer: modalValue,
    distractors: [...others, modalValue + 1, modalValue - 1, Math.round(numbers.reduce((s, v) => s + v, 0) / numbers.length)],
    explanation: `Mod je vrednost koja se najčešće javlja u nizu. U ovom nizu broj ${mode} se javlja ${repeats} puta, a ostali brojevi po jednom, pa je mod ${mode}.`,
    steps: ["Prebroj koliko se puta javlja svaki broj.", `Najčešće se ponavlja ${mode} (${repeats} puta), pa je mod ${mode}.`],
  });
});

const DIE_EVENTS: Array<{ text: string; favorable: number }> = [
  { text: "padne broj veći od 4", favorable: 2 },
  { text: "padne paran broj", favorable: 3 },
  { text: "padne neparan broj", favorable: 3 },
  { text: "padne prost broj", favorable: 3 },
  { text: "padne broj deljiv sa 3", favorable: 2 },
  { text: "padne broj manji od 3", favorable: 2 },
  { text: "padne broj 6", favorable: 1 },
  { text: "padne broj veći od 1", favorable: 5 },
  { text: "padne broj 2 ili 3", favorable: 2 },
];

const g7Probability = inputOrChoice("g7Probability", (rng, format) => {
  if (rng.chance(0.6)) {
    const event = rng.pick(DIE_EVENTS);
    const answer = simplify(event.favorable, 6);
    return fractionQ(rng, format, {
      prompt: `Baca se standardna kockica. Kolika je verovatnoća da ${event.text}?`,
      answer,
      distractors: [
        { n: event.favorable + 1, d: 6 },
        { n: event.favorable, d: 7 },
        { n: 6 - event.favorable, d: 6 },
        { n: event.favorable, d: 12 },
        { n: event.favorable + 2, d: 6 },
      ],
      explanation: `Povoljni ishodi su ${event.favorable} od ukupno 6 mogućih, pa je P = ${event.favorable}/6${answer.n === event.favorable && answer.d === 6 ? "" : ` = ${answer.n}/${answer.d}`}.`,
      steps: [`Broj povoljnih ishoda je ${event.favorable}.`, "Broj svih mogućih ishoda je 6.", `P = ${event.favorable} ÷ 6 = ${answer.n}/${answer.d}.`],
    });
  }
  const red = rng.int(1, 6);
  let blue = rng.int(1, 6);
  if (blue === red) blue = red === 6 ? 5 : red + 1;
  const askRed = rng.chance(0.5);
  const total = red + blue;
  const favorable = askRed ? red : blue;
  const answer = simplify(favorable, total);
  return fractionQ(rng, format, {
    prompt: `U kutiji je ${red} crvenih i ${blue} plavih kuglica. Ako nasumice izvučemo jednu kuglicu, kolika je verovatnoća da bude ${askRed ? "crvena" : "plava"}?`,
    answer,
    distractors: [
      { n: favorable + 1, d: total },
      { n: total - favorable, d: total },
      { n: favorable, d: total + 1 },
      { n: favorable, d: favorable },
      { n: total, d: favorable },
    ],
    explanation: `Povoljnih kuglica je ${favorable}, a ukupno je ${total}. Zato je P = ${favorable}/${total}${answer.n === favorable && answer.d === total ? "" : ` = ${answer.n}/${answer.d}`}.`,
    steps: [`Ukupno kuglica: ${red} + ${blue} = ${total}.`, `Povoljnih (${askRed ? "crvenih" : "plavih"}): ${favorable}.`, `P = ${favorable} ÷ ${total} = ${answer.n}/${answer.d}.`],
  });
});

export const grade7Templates: GradivoQuizTemplate[] = [
  g7SquareRoot,
  g7SquareRational,
  g7RealNumbersFacts,
  g7SimplifyRoot,
  g7MultiplyRoots,
  g7RootAddLike,
  g7Rationalize,
  g7PythagorasHypotenuse,
  g7PythagorasLeg,
  g7PythagorasRectDiagonal,
  g7DistancePoints,
  g7DistanceAxis,
  g7Monom,
  g7AddSubPolynomials,
  g7MultiplyMonomialPolynomial,
  g7MultiplyBinomials,
  g7PolynomialDegree,
  g7SquareOfBinomial,
  g7DiffSquaresExpand,
  g7FactorOutGcf,
  g7FactorDiffSquares,
  g7FactorByGrouping,
  g7PolygonAngleSum,
  g7PolygonDiagonals,
  g7RegularPolygonAngles,
  g7RegularPolygonFacts,
  g7CircleCircumference,
  g7CircleArea,
  g7CircleArc,
  g7CircleSectorArea,
  g7CircleRing,
  g7DirectProportion,
  g7DirectProportionFacts,
  g7InverseProportion,
  g7InverseProportionFacts,
  g7PercentOf,
  g7PercentPart,
  g7PercentBase,
  g7Discount,
  g7Interest,
  g7Mean,
  g7Median,
  g7Mode,
  g7Probability,
];
