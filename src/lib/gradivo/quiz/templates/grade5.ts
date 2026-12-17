import { gcd, lcm, simplify } from "@/lib/engine/fractions";
import {
  choiceQ,
  decimalText,
  fixedChoiceQ,
  fractionQ,
  inputOrChoice,
  mixedText,
  numberQ,
  poolTemplate,
  quizTemplate,
  round2,
  srPlural,
} from "../helpers";
import type { GradivoQuizTemplate } from "../types";

/* ------------------------------------------------------------------ */
/* 5. razred — skupovi, stepeni, deljivost, NZD/NZS, uglovi, razlomci  */
/* i decimale, jednačine u Q+                                          */
/* ------------------------------------------------------------------ */

function setText(values: number[]): string {
  const sorted = [...new Set(values)].sort((a, b) => a - b);
  return sorted.length === 0 ? "∅" : `{${sorted.join(", ")}}`;
}

/* ----------------------------- Skupovi ----------------------------- */

const g5SetOperations = quizTemplate("g5SetOperations", ["choice"], (rng) => {
  const pool = rng.shuffle(Array.from({ length: 9 }, (_, i) => i + 1));
  const A = pool.slice(0, 3).sort((a, b) => a - b);
  const overlapCount = rng.int(1, 2);
  const overlap = rng.shuffle(A).slice(0, overlapCount);
  const outside = pool.slice(3);
  const restB = rng.shuffle(outside).slice(0, 3 - overlapCount);
  const B = [...overlap, ...restB].sort((a, b) => a - b);

  const union = [...new Set([...A, ...B])].sort((a, b) => a - b);
  const inter = A.filter((value) => B.includes(value));
  const diffA = A.filter((value) => !B.includes(value));
  const diffB = B.filter((value) => !A.includes(value));

  const mode = rng.int(0, 2);
  const answer = setText(mode === 0 ? union : mode === 1 ? inter : diffA);
  const wrong = [
    setText(mode === 0 ? inter : union),
    setText(mode === 0 ? diffA : mode === 1 ? diffA : inter),
    setText(diffB),
  ];
  const symbol = mode === 0 ? "A ∪ B" : mode === 1 ? "A ∩ B" : "A ∖ B";
  const name = mode === 0 ? "unija" : mode === 1 ? "presek" : "razlika";
  return choiceQ(rng, {
    prompt: `Dati su skupovi A = ${setText(A)} i B = ${setText(B)}. Koliko je ${symbol} (${name})?`,
    answer,
    distractors: wrong,
    explanation:
      mode === 0
        ? "Unija A ∪ B sadrži sve elemente iz A i iz B, svaki zapisan samo jednom."
        : mode === 1
          ? "Presek A ∩ B sadrži samo elemente koji se nalaze i u A i u B."
          : "Razlika A ∖ B sadrži elemente koji su u A, ali nisu u B.",
    steps: [
      mode === 0
        ? `Spoji elemente oba skupa bez ponavljanja: ${setText(A)} ∪ ${setText(B)} = ${answer}.`
        : mode === 1
          ? `Izdvoji zajedničke elemente: ${setText(A)} ∩ ${setText(B)} = ${answer}.`
          : `Od elemenata skupa A oduzmi one koji su u B: ${setText(A)} ∖ ${setText(B)} = ${answer}.`,
      `Zato je ${symbol} = ${answer}.`,
    ],
  });
});

const g5SubsetCheck = quizTemplate("g5SubsetCheck", ["choice"], (rng) => {
  const pool = rng.shuffle(Array.from({ length: 10 }, (_, i) => i + 1));
  const sizeA = rng.int(3, 5);
  const A = pool.slice(0, sizeA).sort((a, b) => a - b);
  const isSubset = rng.chance(0.5);
  let B: number[];
  let outsider: number | null = null;
  if (isSubset) {
    B = rng.shuffle(A).slice(0, rng.int(1, Math.min(3, A.length))).sort((a, b) => a - b);
  } else {
    const take = rng.shuffle(A).slice(0, rng.int(2, 3));
    outsider = rng.pick(pool.slice(sizeA));
    B = [...take, outsider].sort((a, b) => a - b);
  }
  const answer = isSubset ? "Da" : "Ne";
  return choiceQ(rng, {
    prompt: `Dati su skupovi A = ${setText(A)} i B = ${setText(B)}. Da li je B podskup skupa A?`,
    answer,
    distractors: [isSubset ? "Ne" : "Da"],
    count: 2,
    explanation: "B je podskup skupa A ako je svaki element skupa B ujedno i element skupa A (B ⊆ A).",
    steps: isSubset
      ? [`Svi elementi skupa B (${B.join(", ")}) nalaze se u skupu A.`, "Zato je B ⊆ A, pa je odgovor Da."]
      : [`Element ${outsider} pripada skupu B, ali ne pripada skupu A.`, "Zato B nije podskup skupa A, pa je odgovor Ne."],
  });
});

const g5SetCount = inputOrChoice("g5SetCount", (rng, format) => {
  const pool = rng.shuffle(Array.from({ length: 12 }, (_, i) => i + 1));
  const sizeA = rng.int(4, 5);
  const sizeB = rng.int(4, 5);
  const A = pool.slice(0, sizeA).sort((a, b) => a - b);
  const overlapCount = rng.int(1, Math.min(3, sizeA, sizeB));
  const overlap = rng.shuffle(A).slice(0, overlapCount).sort((a, b) => a - b);
  const restB = rng.shuffle(pool.slice(sizeA)).slice(0, sizeB - overlapCount);
  const B = [...overlap, ...restB].sort((a, b) => a - b);
  const answer = sizeA + sizeB - overlapCount;
  return numberQ(rng, format, {
    prompt: `Koliko elemenata ima unija skupova A = ${setText(A)} i B = ${setText(B)}?`,
    answer,
    distractors: [sizeA + sizeB, answer + overlapCount, sizeA + sizeB - 2 * overlapCount, sizeA + sizeB + 1, answer - 1],
    explanation: `Saberi broj elemenata oba skupa, pa oduzmi zajedničke jer ih inače brojiš dvaput: ${sizeA} + ${sizeB} − ${overlapCount} = ${answer}.`,
    steps: [
      `|A| = ${sizeA}, |B| = ${sizeB}.`,
      `Zajednički elementi (${overlap.join(", ")}) broje se samo jednom, pa ih oduzimamo: ${sizeA} + ${sizeB} − ${overlapCount} = ${answer}.`,
    ],
  });
});

/* ------------------------------ Stepeni ----------------------------- */

const SUPERSCRIPT: Record<number, string> = { 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶" };

const g5Powers = inputOrChoice("g5Powers", (rng, format) => {
  const exponent = rng.pick([2, 2, 2, 3, 3, 4]);
  const base = exponent === 4 ? rng.int(2, 4) : rng.int(2, 9);
  const answer = base ** exponent;
  const sup = SUPERSCRIPT[exponent];
  const repeated = Array.from({ length: exponent }, () => String(base)).join(" × ");
  return numberQ(rng, format, {
    prompt: `Koliko je ${base}${sup}?`,
    answer,
    distractors: [base * exponent, answer + base, answer - base, base ** (exponent + 1), base + exponent, answer * base],
    explanation: `Stepen ${base}${sup} znači da osnovu ${base} množimo samom sobom ${exponent} puta: ${repeated} = ${answer}.`,
    steps: [`Napiši stepen kao proizvod: ${base}${sup} = ${repeated}.`, `Izračunaj: ${repeated} = ${answer}.`],
  });
});

const g5PowersRules = poolTemplate("g5PowersRules", [
  {
    prompt: "Čemu je jednako a⁰ (za a ≠ 0)?",
    answer: "1",
    wrong: ["0", "a", "a²"],
    explanation: "Svaki broj različit od nule na nulti stepen jednak je 1: a⁰ = 1.",
    steps: ["Zapamti pravilo: a⁰ = 1 za a ≠ 0.", "Zato je odgovor 1."],
  },
  {
    prompt: "Čemu je jednako a¹?",
    answer: "a",
    wrong: ["1", "0", "a²"],
    explanation: "Broj na prvi stepen jednak je samom sebi: a¹ = a.",
    steps: ["Prvi stepen znači da osnovu množimo samo jednom.", "Zato je a¹ = a."],
  },
  {
    prompt: "Šta znači 5²?",
    answer: "5 × 5",
    wrong: ["5 × 2", "5 + 5", "2 × 2"],
    explanation: "5² znači da broj 5 množimo samim sobom dva puta: 5 × 5 = 25.",
    steps: ["Izložilac 2 kaže koliko puta množimo osnovu.", "Zato je 5² = 5 × 5."],
  },
  {
    prompt: "Da li je 5² isto što i 5 × 2?",
    answer: "Ne",
    wrong: ["Da"],
    count: 2,
    explanation: "5² = 5 × 5 = 25, a 5 × 2 = 10. Stepen nije isto što i množenje osnove izložiocem.",
    steps: ["Izračunaj 5² = 5 × 5 = 25.", "Izračunaj 5 × 2 = 10. Brojevi se razlikuju, pa odgovor je Ne."],
  },
  {
    prompt: "Koliko je 2³ × 2⁴?",
    answer: "2⁷",
    wrong: ["2¹²", "4⁷", "2⁸"],
    explanation: "Kod množenja stepena iste osnove izložioce sabiramo: 3 + 4 = 7, pa je 2³ × 2⁴ = 2⁷ = 128.",
    steps: ["Osnove su iste (2), pa prepiši osnovu i saberi izložioce.", "3 + 4 = 7, pa je rezultat 2⁷."],
  },
  {
    prompt: "Koliko je 3² × 3³?",
    answer: "3⁵",
    wrong: ["3⁶", "9⁵", "3⁸"],
    explanation: "Kod množenja stepena iste osnove izložioce sabiramo: 2 + 3 = 5, pa je 3² × 3³ = 3⁵ = 243.",
    steps: ["Osnove su iste (3), pa saberi izložioce.", "2 + 3 = 5, pa je rezultat 3⁵."],
  },
  {
    prompt: "Koliko je 5² × 5²?",
    answer: "5⁴",
    wrong: ["5⁵", "25⁴", "5²"],
    explanation: "5² × 5² = 5²⁺² = 5⁴ = 625.",
    steps: ["Osnove su iste (5), pa saberi izložioce.", "2 + 2 = 4, pa je rezultat 5⁴."],
  },
  {
    prompt: "Koliko je 10³?",
    answer: "1000",
    wrong: ["100", "10000", "30"],
    explanation: "10³ = 10 × 10 × 10 = 1000.",
    steps: ["10 × 10 = 100.", "100 × 10 = 1000."],
  },
  {
    prompt: "Koliko je 2⁵?",
    answer: "32",
    wrong: ["10", "25", "16"],
    explanation: "2⁵ = 2 × 2 × 2 × 2 × 2 = 32.",
    steps: ["2 × 2 = 4, 4 × 2 = 8, 8 × 2 = 16.", "16 × 2 = 32."],
  },
  {
    prompt: "Koliko je 1²⁰²⁶?",
    answer: "1",
    wrong: ["2026", "0", "2"],
    explanation: "Broj 1 na bilo koji stepen je 1, jer 1 × 1 × … × 1 uvek daje 1.",
    steps: ["Osnova je 1.", "Koliko god puta pomnožili 1 samim sobom, dobijamo 1."],
  },
]);

/* ----------------------------- Deljivost ---------------------------- */

const DIVISIBILITY_RULES: Record<
  number,
  { rule: string; test: (n: number) => { divisible: boolean; detail: string } }
> = {
  2: {
    rule: "Broj je deljiv sa 2 ako mu je poslednja cifra parna.",
    test: (n) => ({ divisible: n % 2 === 0, detail: `poslednja cifra je ${n % 10}` }),
  },
  3: {
    rule: "Broj je deljiv sa 3 ako mu je zbir cifara deljiv sa 3.",
    test: (n) => {
      const sum = String(n).split("").reduce((total, digit) => total + Number(digit), 0);
      return { divisible: sum % 3 === 0, detail: `zbir cifara je ${sum}` };
    },
  },
  4: {
    rule: "Broj je deljiv sa 4 ako poslednje dve cifre obrazuju broj deljiv sa 4.",
    test: (n) => ({ divisible: (n % 100) % 4 === 0, detail: `poslednje dve cifre obrazuju broj ${n % 100}` }),
  },
  5: {
    rule: "Broj je deljiv sa 5 ako mu je poslednja cifra 0 ili 5.",
    test: (n) => ({ divisible: n % 10 === 0 || n % 10 === 5, detail: `poslednja cifra je ${n % 10}` }),
  },
  9: {
    rule: "Broj je deljiv sa 9 ako mu je zbir cifara deljiv sa 9.",
    test: (n) => {
      const sum = String(n).split("").reduce((total, digit) => total + Number(digit), 0);
      return { divisible: sum % 9 === 0, detail: `zbir cifara je ${sum}` };
    },
  },
  10: {
    rule: "Broj je deljiv sa 10 ako mu je poslednja cifra 0.",
    test: (n) => ({ divisible: n % 10 === 0, detail: `poslednja cifra je ${n % 10}` }),
  },
  25: {
    rule: "Broj je deljiv sa 25 ako poslednje dve cifre obrazuju broj deljiv sa 25 (00, 25, 50 ili 75).",
    test: (n) => ({ divisible: (n % 100) % 25 === 0, detail: `poslednje dve cifre obrazuju broj ${n % 100}` }),
  },
};

const g5Divisibility = quizTemplate("g5Divisibility", ["choice"], (rng) => {
  const divisor = rng.pick([2, 3, 4, 5, 9, 10, 25]);
  const n = rng.int(104, 9999);
  const info = DIVISIBILITY_RULES[divisor];
  const result = info.test(n);
  const answer = result.divisible ? "Da" : "Ne";
  return choiceQ(rng, {
    prompt: `Da li je broj ${n} deljiv sa ${divisor}?`,
    answer,
    distractors: [result.divisible ? "Ne" : "Da"],
    count: 2,
    explanation: `${info.rule} Za broj ${n}: ${result.detail}, pa ${result.divisible ? "jeste" : "nije"} deljiv sa ${divisor}.`,
    steps: [
      `Pravilo: ${info.rule}`,
      `Provera za ${n}: ${result.detail} → broj ${result.divisible ? "jeste" : "nije"} deljiv sa ${divisor}.`,
    ],
  });
});

const g5DivisibilityRules = poolTemplate("g5DivisibilityRules", [
  {
    prompt: "Po čemu prepoznajemo da je broj deljiv sa 2?",
    answer: "po tome što mu je poslednja cifra parna",
    wrong: ["po tome što mu je zbir cifara deljiv sa 2", "po tome što su mu poslednje dve cifre deljive sa 2", "po tome što mu je poslednja cifra 0 ili 5"],
    explanation: "Broj je deljiv sa 2 ako mu je poslednja cifra parna (0, 2, 4, 6 ili 8).",
    steps: ["Deljivost sa 2 zavisi samo od poslednje cifre.", "Ako je poslednja cifra parna, broj je deljiv sa 2."],
  },
  {
    prompt: "Po čemu prepoznajemo da je broj deljiv sa 5?",
    answer: "po tome što mu je poslednja cifra 0 ili 5",
    wrong: ["po tome što mu je poslednja cifra parna", "po tome što mu je zbir cifara deljiv sa 5", "po tome što mu je poslednja cifra 0"],
    explanation: "Broj je deljiv sa 5 ako se završava cifrom 0 ili 5.",
    steps: ["Deljivost sa 5 zavisi samo od poslednje cifre.", "Poslednja cifra mora biti 0 ili 5."],
  },
  {
    prompt: "Po čemu prepoznajemo da je broj deljiv sa 10?",
    answer: "po tome što mu je poslednja cifra 0",
    wrong: ["po tome što mu je poslednja cifra 0 ili 5", "po tome što mu je zbir cifara 10", "po tome što je paran"],
    explanation: "Broj je deljiv sa 10 ako mu je poslednja cifra 0.",
    steps: ["Deljivost sa 10 zavisi samo od poslednje cifre.", "Broj se mora završavati nulom."],
  },
  {
    prompt: "Po čemu prepoznajemo da je broj deljiv sa 3?",
    answer: "po tome što mu je zbir cifara deljiv sa 3",
    wrong: ["po tome što mu je poslednja cifra deljiva sa 3", "po tome što su mu poslednje dve cifre deljive sa 3", "po tome što se završava sa 0"],
    explanation: "Broj je deljiv sa 3 ako je zbir njegovih cifara deljiv sa 3.",
    steps: ["Saberi sve cifre broja.", "Ako je taj zbir deljiv sa 3, i sam broj je deljiv sa 3."],
  },
  {
    prompt: "Po čemu prepoznajemo da je broj deljiv sa 9?",
    answer: "po tome što mu je zbir cifara deljiv sa 9",
    wrong: ["po tome što mu je poslednja cifra 9", "po tome što mu je zbir cifara 9", "po tome što se završava sa 0"],
    explanation: "Broj je deljiv sa 9 ako mu je zbir cifara deljiv sa 9 (9, 18, 27, …).",
    steps: ["Saberi sve cifre broja.", "Ako je zbir deljiv sa 9, broj je deljiv sa 9."],
  },
  {
    prompt: "Po čemu prepoznajemo da je broj deljiv sa 4?",
    answer: "po tome što poslednje dve cifre obrazuju broj deljiv sa 4",
    wrong: ["po tome što mu je poslednja cifra deljiva sa 4", "po tome što mu je zbir cifara deljiv sa 4", "po tome što je paran"],
    explanation: "Broj je deljiv sa 4 ako dvocifreni broj od njegove poslednje dve cifre jeste deljiv sa 4 (npr. 16, 24, 36).",
    steps: ["Gledaj samo poslednje dve cifre.", "Ako je taj dvocifreni broj deljiv sa 4, i ceo broj je deljiv sa 4."],
  },
  {
    prompt: "Po čemu prepoznajemo da je broj deljiv sa 25?",
    answer: "po tome što poslednje dve cifre obrazuju broj deljiv sa 25",
    wrong: ["po tome što mu je poslednja cifra 5", "po tome što mu je poslednja cifra 2 ili 5", "po tome što je zbir cifara deljiv sa 25"],
    explanation: "Broj je deljiv sa 25 ako se završava sa 00, 25, 50 ili 75.",
    steps: ["Poslednje dve cifre moraju da obrazuju broj 00, 25, 50 ili 75.", "Tada je broj deljiv sa 25."],
  },
  {
    prompt: "Da li je svaki broj deljiv samim sobom?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Svaki prirodan broj deljiv je samim sobom: n ÷ n = 1.",
    steps: ["Podeli broj samim sobom: n ÷ n = 1, bez ostatka.", "Zato je svaki broj deljiv samim sobom."],
  },
  {
    prompt: "Koji je delilac svakog prirodnog broja?",
    answer: "1",
    wrong: ["0", "2", "10"],
    explanation: "Broj 1 deli svaki prirodan broj, pa je 1 delilac svakog prirodnog broja.",
    steps: ["n ÷ 1 = n, bez ostatka, za svako n.", "Zato je 1 delilac svakog prirodnog broja."],
  },
]);

/* ------------------------ Prosti i složeni brojevi ------------------ */

function isPrimeNumber(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}

function smallestFactor(n: number): number {
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return d;
  }
  return n;
}

const g5PrimeOrComposite = quizTemplate("g5PrimeOrComposite", ["choice"], (rng) => {
  const n = rng.int(2, 60);
  const prime = isPrimeNumber(n);
  const answer = prime ? "prost" : "složen";
  const factor = prime ? n : smallestFactor(n);
  return choiceQ(rng, {
    prompt: `Da li je broj ${n} prost ili složen?`,
    answer,
    distractors: [prime ? "složen" : "prost"],
    count: 2,
    explanation: "Prost broj ima tačno dva delioca: 1 i samog sebe. Složen broj ima još neki delilac osim 1 i sebe.",
    steps: prime
      ? [
          `Proveri delioce od 2 do √${n} (to je do ${Math.floor(Math.sqrt(n))}).`,
          `Nijedan broj od 2 do ${Math.floor(Math.sqrt(n))} ne deli ${n} bez ostatka, pa je ${n} prost.`,
        ]
      : [
          `Probaj delioce od 2 do √${n}: broj ${factor} deli ${n} jer je ${factor} × ${n / factor} = ${n}.`,
          `Pošto ${n} ima delioca ${factor} (osim 1 i sebe), ${n} je složen.`,
        ],
  });
});

function primeFactorization(n: number): number[] {
  const factors: number[] = [];
  let remaining = n;
  for (let d = 2; d * d <= remaining; d++) {
    while (remaining % d === 0) {
      factors.push(d);
      remaining /= d;
    }
  }
  if (remaining > 1) factors.push(remaining);
  return factors;
}

function factorText(n: number): string {
  const factors = primeFactorization(n);
  const counts = new Map<number, number>();
  for (const factor of factors) counts.set(factor, (counts.get(factor) ?? 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([prime, count]) => (count === 1 ? `${prime}` : `${prime}${SUPERSCRIPT[count] ?? `^${count}`}`))
    .join(" × ");
}

const g5PrimeFactorization = quizTemplate("g5PrimeFactorization", ["choice"], (rng) => {
  let n = rng.int(12, 150);
  while (isPrimeNumber(n)) n = rng.int(12, 150);
  const factors = primeFactorization(n);
  const answer = factors.join(" × ");
  const [f0, f1] = factors;
  const dropFirst = factors.length > 2 ? factors.slice(1).join(" × ") : `${f0} × ${f1 + 1}`;
  const grouped =
    factors.length >= 3
      ? `${f0 * f1} × ${factors.slice(2).join(" × ")}`
      : `${f0 + 1} × ${f1}`;
  const lastChanged = [...factors.slice(0, -1), factors[factors.length - 1] + 1].join(" × ");
  const extraOne = factors.length >= 3 ? `${factors[0]} × ${factors[1] + 1} × ${factors.slice(2).join(" × ")}` : `${f0 + 2} × ${f1}`;
  const divisionChain: string[] = [];
  let remaining = n;
  for (const factor of factors) {
    remaining /= factor;
    divisionChain.push(`${remaining * factor} ÷ ${factor} = ${remaining}`);
  }
  return choiceQ(rng, {
    prompt: `Kako se broj ${n} rastavlja na proste činioce?`,
    answer,
    distractors: [dropFirst, grouped, lastChanged, extraOne],
    explanation: `Rastavljanje na proste činioce: ${answer} (= ${n}). Svaki činilac je prost broj.`,
    steps: [
      `Pođi od najmanjeg prostog broja koji deli ${n}: to je ${f0}.`,
      `Deli redom: ${divisionChain.join(", ")}.`,
      `Prosti činioci su ${answer}.`,
    ],
  });
});

const g5GcdLcm = inputOrChoice("g5GcdLcm", (rng, format) => {
  const a = rng.int(6, 48);
  let b = rng.int(6, 48);
  while (b === a) b = rng.int(6, 48);
  const g = gcd(a, b);
  const l = lcm(a, b);
  const askGcd = rng.chance(0.5);
  if (askGcd) {
    return numberQ(rng, format, {
      prompt: `Koliki je najveći zajednički delilac (NZD) brojeva ${a} i ${b}?`,
      answer: g,
      distractors: [g * 2, g + 1, Math.max(1, g - 1), Math.min(a, b), Math.abs(a - b) || 2, g + 2],
      explanation: `NZD(${a}, ${b}) = ${g}, jer je ${g} najveći broj koji deli i ${a} i ${b}.`,
      steps: [
        `Rastavi na proste činioce: ${a} = ${factorText(a)}, ${b} = ${factorText(b)}.`,
        `Zajednički prosti činioci sa najmanjim izložiocima daju NZD = ${g}.`,
      ],
    });
  }
  return numberQ(rng, format, {
    prompt: `Koliki je najmanji zajednički sadržalac (NZS) brojeva ${a} i ${b}?`,
    answer: l,
    distractors: [l * 2, l + g, a * b, g, l - g, l + a],
    explanation: `NZS(${a}, ${b}) = ${l}, jer je ${l} najmanji broj koji je deljiv i sa ${a} i sa ${b}. Važi i NZD × NZS = ${g} × ${l} = ${g * l} = ${a} × ${b}.`,
    steps: [
      `Rastavi na proste činioce: ${a} = ${factorText(a)}, ${b} = ${factorText(b)}.`,
      `Uzmi sve proste činioce sa najvećim izložiocima: NZS = ${l}.`,
      `Provera: ${l} ÷ ${a} = ${l / a}, ${l} ÷ ${b} = ${l / b}.`,
    ],
  });
});

/* -------------------- Geometrija: pojmovi i obim -------------------- */

const g5CircleTerms = poolTemplate("g5CircleTerms", [
  {
    prompt: "Kako se zove duž koja spaja dve tačke kružnice?",
    answer: "tetiva",
    wrong: ["poluprečnik", "luk", "isečak"],
    explanation: "Tetiva je duž koja spaja dve tačke kružnice.",
    steps: ["Dve tačke na kružnici spaja prava duž.", "Takva duž se zove tetiva."],
  },
  {
    prompt: "Kako se zove deo kružnice između dve tačke?",
    answer: "luk",
    wrong: ["tetiva", "poluprečnik", "isečak"],
    explanation: "Deo kružnice između dve tačke zove se luk.",
    steps: ["Kružnica je zatvorena kriva linija.", "Njen deo između dve tačke je luk."],
  },
  {
    prompt: "Kako se zove deo kruga ograničen sa dva poluprečnika i lukom?",
    answer: "isečak",
    wrong: ["tetiva", "luk", "poluprečnik"],
    explanation: "Deo kruga između dva poluprečnika i pripadnog luka zove se kružni isečak.",
    steps: ["Dva poluprečnika dele krug na delove.", "Deo ograničen tim poluprečnicima i lukom zove se isečak."],
  },
  {
    prompt: "Kako se zove ugao čije je teme centar kružnice?",
    answer: "centralni ugao",
    wrong: ["tetivni ugao", "prav ugao", "opruženi ugao"],
    explanation: "Ugao kome je teme u centru kružnice zove se centralni ugao.",
    steps: ["Teme ugla je u centru kružnice.", "Takav ugao zove se centralni ugao."],
  },
  {
    prompt: "Kako se zove duž koja spaja centar i tačku kružnice?",
    answer: "poluprečnik",
    wrong: ["prečnik", "tetiva", "luk"],
    explanation: "Duž od centra do tačke na kružnici zove se poluprečnik (r).",
    steps: ["Počinje u centru.", "Završava se na kružnici — to je poluprečnik."],
  },
  {
    prompt: "Kako se zove najduža tetiva kružnice?",
    answer: "prečnik",
    wrong: ["poluprečnik", "luk", "isečak"],
    explanation: "Najduža tetiva prolazi kroz centar i zove se prečnik (d = 2 × r).",
    steps: ["Tetiva spaja dve tačke kružnice.", "Najduža je ona koja prolazi kroz centar — prečnik."],
  },
  {
    prompt: "Koliko poluprečnika ima jedan prečnik?",
    answer: "2",
    wrong: ["1", "3", "4"],
    explanation: "Prečnik se sastoji od dva poluprečnika: d = 2 × r.",
    steps: ["Centar deli prečnik na dva jednaka dela.", "Svaki deo je poluprečnik, pa prečnik ima 2 poluprečnika."],
  },
  {
    prompt: "Da li tetiva uvek prolazi kroz centar?",
    answer: "Ne",
    wrong: ["Da"],
    count: 2,
    explanation: "Tetiva prolazi kroz centar samo kada je prečnik (najduža tetiva); ostale tetive ne prolaze kroz centar.",
    steps: ["Najduža tetiva je prečnik i ona prolazi kroz centar.", "Ostale tetive ne prolaze kroz centar, pa odgovor je Ne."],
  },
  {
    prompt: "Kako se zove prava koja deli duž na dva jednaka dela pod pravim uglom?",
    answer: "simetrala duži",
    wrong: ["tetiva", "luk", "poluprečnik"],
    explanation: "Simetrala duži je prava normalna na duž koja prolazi kroz njenu sredinu.",
    steps: ["Prolazi kroz sredinu duži.", "Normalna je na duž — to je simetrala duži."],
  },
  {
    prompt: "Da li svaka prava koja prolazi kroz centar deli krug na dva jednaka dela?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Svaka prava kroz centar je osa simetrije kruga, pa ga deli na dva jednaka dela.",
    steps: ["Prava kroz centar sadrži prečnik.", "Prečnik deli krug na dva polukruga jednake površine."],
  },
]);

const POLYGON_NAMES: Record<number, string> = {
  5: "petougao",
  6: "šestougao",
  7: "sedmougao",
  8: "osmougao",
  9: "devetougao",
  10: "desetougao",
};

const g5PolygonPerimeter = inputOrChoice("g5PolygonPerimeter", (rng, format) => {
  if (rng.chance(0.5)) {
    const count = rng.pick([4, 5]);
    const sides = Array.from({ length: count }, () => rng.int(3, 15));
    const answer = sides.reduce((sum, value) => sum + value, 0);
    return numberQ(rng, format, {
      prompt: `Mnogougao ima stranice ${sides.join(" cm, ")} cm. Koliki je njegov obim?`,
      answer,
      distractors: [answer + 1, answer - 1, answer + 2, Math.max(...sides) * count, answer - 2],
      explanation: `Obim mnogougla je zbir dužina svih stranica: ${sides.join(" + ")} = ${answer} cm.`,
      steps: [`Prebroj stranice: ima ih ${count}.`, `Saberi njihove dužine: ${sides.join(" + ")} = ${answer} cm.`],
    });
  }
  const n = rng.pick([5, 6, 7, 8, 9, 10]);
  const a = rng.int(2, 12);
  const answer = n * a;
  return numberQ(rng, format, {
    prompt: `Pravilan ${POLYGON_NAMES[n]} ima stranicu ${a} cm. Koliki je njegov obim?`,
    answer,
    distractors: [answer + a, answer - a, answer + 1, answer - 1, a * a],
    explanation: `Pravilan ${POLYGON_NAMES[n]} ima ${n} ${srPlural(n, "jednaku stranicu", "jednake stranice", "jednakih stranica")}, pa je obim O = ${n} × ${a} = ${answer} cm.`,
    steps: [`Pravilan ${POLYGON_NAMES[n]} ima ${n} stranica.`, `Pomnoži: O = ${n} × ${a} = ${answer} cm.`],
  });
});

const g5CircleRadius = inputOrChoice("g5CircleRadius", (rng, format) => {
  if (rng.chance(0.5)) {
    const r = rng.int(5, 25);
    const answer = 2 * r;
    return numberQ(rng, format, {
      prompt: `Poluprečnik kruga je ${r} cm. Koliki je prečnik?`,
      answer,
      distractors: [r, r + 1, r - 1, answer + 2, answer - 2, r * r],
      explanation: `Prečnik je dva puta veći od poluprečnika: d = 2 × r = 2 × ${r} = ${answer} cm.`,
      steps: ["Zapiši: d = 2 × r.", `Uvrsti: d = 2 × ${r} = ${answer} cm.`],
    });
  }
  const r = rng.int(5, 25);
  const d = 2 * r;
  return numberQ(rng, format, {
    prompt: `Prečnik kruga je ${d} cm. Koliki je poluprečnik?`,
    answer: r,
    distractors: [d * 2, r + 1, r - 1, d - 2, r + 2],
    explanation: `Poluprečnik je polovina prečnika: r = d ÷ 2 = ${d} ÷ 2 = ${r} cm.`,
    steps: ["Zapiši: r = d ÷ 2.", `Uvrsti: r = ${d} ÷ 2 = ${r} cm.`],
  });
});

/* ------------------------------ Uglovi ------------------------------ */

const g5AnglePairs = inputOrChoice("g5AnglePairs", (rng, format) => {
  const mode = rng.int(0, 3);
  if (mode === 0) {
    const alpha = rng.int(4, 32) * 5;
    const answer = 180 - alpha;
    return numberQ(rng, format, {
      prompt: `Dva susedna ugla obrazuju opružen ugao. Jedan ugao ima ${alpha}°. Kolika je mera drugog ugla?`,
      answer,
      distractors: [alpha, 90 - alpha > 0 ? 90 - alpha : 45, answer + 10, answer - 10, 360 - alpha],
      explanation: `Opružen ugao ima 180°, pa je zbir susednih uglova na pravoj 180°: β = 180° − ${alpha}° = ${answer}°.`,
      steps: ["Zbir susednih uglova na pravoj je 180°.", `β = 180° − ${alpha}° = ${answer}°.`],
    });
  }
  if (mode === 1) {
    const alpha = rng.int(5, 31) * 5;
    return numberQ(rng, format, {
      prompt: `Dva unakrsna ugla su jednaka. Ako jedan ugao ima ${alpha}°, kolika je mera njemu unakrsnog ugla?`,
      answer: alpha,
      distractors: [180 - alpha, 90 - alpha > 0 ? 90 - alpha : 30, alpha + 10, alpha - 10, 360 - alpha],
      explanation: `Unakrsni uglovi su jednaki, pa je unakrsni ugao jednak ${alpha}°.`,
      steps: ["Unakrsni uglovi nastaju presekom dve prave i jednaki su.", `Zato je unakrsni ugao ${alpha}°.`],
    });
  }
  if (mode === 2) {
    const alpha = rng.int(4, 30) * 5;
    const answer = 180 - alpha;
    return numberQ(rng, format, {
      prompt: `Uglovi sa normalnim kracima su suplementni. Ako je α = ${alpha}°, koliko je β?`,
      answer,
      distractors: [alpha, 90 - alpha > 0 ? 90 - alpha : 45, answer + 10, answer - 10, 360 - alpha],
      explanation: `Suplementni uglovi imaju zbir 180°: β = 180° − ${alpha}° = ${answer}°.`,
      steps: ["Zapamti: α + β = 180°.", `β = 180° − ${alpha}° = ${answer}°.`],
    });
  }
  const alpha = rng.int(3, 17) * 10;
  const answer = alpha / 2;
  return numberQ(rng, format, {
    prompt: `Simetrala ugla od ${alpha}° deli ga na dva jednaka ugla. Kolika je mera jednog od tih uglova?`,
    answer,
    distractors: [alpha, alpha * 2, answer + 5, answer - 5, 90 - answer > 0 ? 90 - answer : answer + 10],
    explanation: `Simetrala ugla deli ugao na dva jednaka dela: ${alpha}° ÷ 2 = ${answer}°.`,
    steps: ["Simetrala polovi ugao.", `${alpha}° ÷ 2 = ${answer}°.`],
  });
});

const g5AngleMinutes = inputOrChoice("g5AngleMinutes", (rng, format) => {
  if (rng.chance(0.5)) {
    const degrees = rng.int(1, 5);
    const minutes = rng.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
    const answer = degrees * 60 + minutes;
    return numberQ(rng, format, {
      prompt: `Izrazi ugao od ${degrees}° ${minutes}′ u minutima.`,
      answer,
      distractors: [degrees * 100 + minutes, answer + 10, answer - 10, answer + 60, degrees + minutes],
      explanation: `1° = 60′, pa je ${degrees}° = ${degrees * 60}′. Dodaj još ${minutes}′: ${degrees * 60} + ${minutes} = ${answer}′.`,
      steps: [`Preračunaj stepene: ${degrees} × 60 = ${degrees * 60}′.`, `Dodaj minute: ${degrees * 60} + ${minutes} = ${answer}′.`],
    });
  }
  const degrees = rng.int(2, 8);
  const total = degrees * 60;
  return numberQ(rng, format, {
    prompt: `Koliko stepeni ima ugao od ${total}′?`,
    answer: degrees,
    distractors: [total, degrees + 1, degrees - 1, degrees * 10, degrees * 2],
    explanation: `1° = 60′, pa minute delimo sa 60: ${total}′ ÷ 60 = ${degrees}°.`,
    steps: ["Zapamti: 1° = 60′.", `Podeli: ${total} ÷ 60 = ${degrees}°.`],
  });
});

/* --------------------------- Razlomci i decimale -------------------- */

const NICE_FRACTIONS: Array<{ n: number; d: number }> = [];
for (const d of [2, 4, 5, 10, 20, 25, 50]) {
  for (let n = 1; n < d; n++) {
    if (gcd(n, d) === 1) NICE_FRACTIONS.push({ n, d });
  }
}

const g5ExpandFraction = quizTemplate("g5ExpandFraction", ["choice"], (rng) => {
  const d = rng.int(2, 9);
  const n = rng.int(1, d - 1);
  const k = rng.int(2, 6);
  const newDen = d * k;
  const newNum = n * k;
  const answer = `${newNum}/${newDen}`;
  return choiceQ(rng, {
    prompt: `Proširi razlomak ${n}/${d} tako da novi imenilac bude ${newDen}. Koji razlomak dobijaš?`,
    answer,
    distractors: [`${n}/${newDen}`, `${newNum}/${d}`, `${n + k}/${d + k}`, `${newNum + 1}/${newDen}`, `${newNum}/${newDen + 1}`],
    explanation: `I brojilac i imenilac množimo istim brojem ${k}: ${n} × ${k} = ${newNum}, ${d} × ${k} = ${newDen}, pa je ${n}/${d} = ${newNum}/${newDen}.`,
    steps: [
      `Vidimo da je ${d} × ${k} = ${newDen}, pa množimo sa ${k}.`,
      `Pomnoži i brojilac: ${n} × ${k} = ${newNum}.`,
      `Dobijaš ${newNum}/${newDen}.`,
    ],
  });
});

const g5SimplifyFraction = inputOrChoice("g5SimplifyFraction", (rng, format) => {
  const d = rng.int(3, 9);
  let n = rng.int(1, d - 1);
  while (gcd(n, d) !== 1) n = rng.int(1, d - 1);
  const k = rng.int(3, 8);
  const rawN = n * k;
  const rawD = d * k;
  return fractionQ(rng, format, {
    prompt: `Skrati razlomak ${rawN}/${rawD} do nesvodljivog oblika. Napiši rešenje kao razlomak a/b.`,
    answer: { n, d },
    requireSimplified: true,
    distractors: [
      { n: n + 1, d },
      { n, d: d + 1 },
      { n, d: d * k },
      { n: n * 2, d },
      { n: rawN, d: rawD },
    ],
    explanation: `Najveći zajednički delilac brojeva ${rawN} i ${rawD} je ${k}. Podeli i brojilac i imenilac sa ${k}: ${rawN} ÷ ${k} = ${n}, ${rawD} ÷ ${k} = ${d}, pa je rešenje ${n}/${d}.`,
    steps: [
      `Nađi NZD brojeva ${rawN} i ${rawD}: to je ${k}.`,
      `Podeli brojilac i imenilac sa ${k}: ${rawN} ÷ ${k} = ${n}, ${rawD} ÷ ${k} = ${d}.`,
      `Dobijaš ${n}/${d}.`,
    ],
  });
});

const g5FractionToDecimal = inputOrChoice("g5FractionToDecimal", (rng, format) => {
  const fraction = rng.pick(NICE_FRACTIONS);
  const value = fraction.n / fraction.d;
  const target = fraction.d === 2 || fraction.d === 5 || fraction.d === 10 ? 10 : 100;
  const multiplier = target / fraction.d;
  const scaledNum = fraction.n * multiplier;
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Zapiši razlomak ${fraction.n}/${fraction.d} kao decimalni broj.`,
    answer: value,
    distractors: [value * 10, value / 10, round2(value + 0.1), round2(value - 0.1), round2(value + 0.01), round2(value + 1)],
    explanation: `Proširi razlomak do imenioca ${target}: ${fraction.n}/${fraction.d} = ${scaledNum}/${target} = ${decimalText(value)}.`,
    steps: [
      `Proširi razlomak da imenilac bude ${target}: ${fraction.n}/${fraction.d} = ${scaledNum}/${target}.`,
      `Zapiši kao decimalu: ${scaledNum}/${target} = ${decimalText(value)}.`,
    ],
  });
});

function compareSymbol(left: number, right: number): "<" | ">" | "=" {
  return left < right ? "<" : left > right ? ">" : "=";
}

const g5CompareValues = quizTemplate("g5CompareValues", ["choice"], (rng) => {
  const mode = rng.int(0, 2);
  let leftText: string;
  let rightText: string;
  let leftValue: number;
  let rightValue: number;
  let hint: string;
  if (mode === 0) {
    leftValue = rng.int(11, 99) / 10;
    leftText = decimalText(leftValue);
    if (rng.chance(0.3)) {
      rightValue = leftValue;
      rightText = leftValue.toFixed(2).replace(".", ",");
    } else {
      rightValue = rng.int(11, 99) / 10;
      while (rightValue === leftValue) rightValue = rng.int(11, 99) / 10;
      rightText = decimalText(rightValue);
    }
    hint = "Decimalne brojeve upoređujemo tako što prvo gledamo ceo deo, a zatim desetice pa stotice.";
  } else if (mode === 1) {
    const fraction = rng.pick(NICE_FRACTIONS);
    leftValue = fraction.n / fraction.d;
    leftText = `${fraction.n}/${fraction.d}`;
    if (rng.chance(0.35)) {
      rightValue = leftValue;
    } else {
      rightValue = rng.int(5, 95) / 100;
      while (Math.abs(rightValue - leftValue) < 0.01) rightValue = rng.int(5, 95) / 100;
    }
    rightText = decimalText(rightValue);
    hint = "Razlomak prevedi u decimalni broj (podeli brojilac imeniocem), pa uporedi decimalne brojeve.";
  } else {
    const d1 = rng.int(2, 9);
    const n1 = rng.int(1, d1 - 1);
    let d2 = rng.int(2, 9);
    let n2 = rng.int(1, d2 - 1);
    while (d2 === d1 && n2 === n1) {
      d2 = rng.int(2, 9);
      n2 = rng.int(1, d2 - 1);
    }
    leftValue = n1 / d1;
    rightValue = n2 / d2;
    leftText = `${n1}/${d1}`;
    rightText = `${n2}/${d2}`;
    hint = "Razlomke sa različitim imeniocima proširi na zajednički imenilac ili ih prevedi u decimale, pa uporedi.";
  }
  const symbol = compareSymbol(leftValue, rightValue);
  const relation = symbol === "<" ? "manje" : symbol === ">" ? "veće" : "jednako";
  return fixedChoiceQ({
    prompt: `Koji znak treba da stoji na mestu ?: ${leftText} ? ${rightText}`,
    answer: symbol,
    options: ["<", ">", "="],
    explanation: `${hint} Zato je ${leftText} ${symbol} ${rightText} (levi broj je ${relation} od desnog).`,
    steps: [
      rng.pick([
        `Prevedi oba broja u isti oblik: ${leftText} i ${rightText}.`,
        `Proširi ih do zajedničkog imenioca ili zapiši kao decimale: ${leftText} i ${rightText}.`,
      ]),
      `Uporedi vrednosti: ${leftText} ${symbol} ${rightText}.`,
    ],
  });
});

const g5MixedFractions = quizTemplate("g5MixedFractions", ["choice"], (rng) => {
  const d = rng.int(3, 6);
  const addition = rng.chance(0.55);
  if (addition) {
    const w1 = rng.int(1, 4);
    const w2 = rng.int(1, 3);
    const n1 = rng.int(1, d - 1);
    const n2 = rng.int(1, d - 1);
    const totalNum = (w1 + w2) * d + n1 + n2;
    const answer = mixedText(totalNum, d);
    const wholeSum = w1 + w2;
    const fracSum = n1 + n2;
    const wrong = [
      `${wholeSum} ${fracSum}/${d}`,
      `${wholeSum} ${fracSum}/${2 * d}`,
      `${wholeSum + fracSum} ${1}/${d}`,
      `${totalNum}/${d}`,
      `${wholeSum + 1} ${Math.abs(fracSum - d) === 0 ? 1 : Math.abs(fracSum - d)}/${d}`,
    ];
    return choiceQ(rng, {
      prompt: `Izračunaj: ${mixedText(w1 * d + n1, d)} + ${mixedText(w2 * d + n2, d)}.`,
      answer,
      distractors: wrong,
      explanation: `Pretvori u neprave razlomke: ${w1 * d + n1}/${d} + ${w2 * d + n2}/${d} = ${totalNum}/${d}${mixedText(totalNum, d) !== `${totalNum}/${d}` ? ` = ${answer}` : ""}.`,
      steps: [
        `Pretvori u neprave razlomke: ${w1} ${n1}/${d} = ${w1 * d + n1}/${d}, ${w2} ${n2}/${d} = ${w2 * d + n2}/${d}.`,
        `Saberi brojioce: ${w1 * d + n1} + ${w2 * d + n2} = ${totalNum}, pa je rezultat ${totalNum}/${d}.`,
        `Vrati u mešoviti broj: ${answer}.`,
      ],
    });
  }
  const w1 = rng.int(2, 5);
  const w2 = rng.int(1, w1 - 1);
  const n1 = rng.int(1, d - 1);
  const n2 = rng.int(1, d - 1);
  const totalNum = (w1 - w2) * d + n1 - n2;
  const answer = mixedText(totalNum, d);
  const absDiff = Math.abs(n1 - n2);
  const wrong = [
    `${w1 - w2} ${absDiff}/${d}`,
    `${w1 - w2 - 1} ${absDiff === 0 ? 1 : absDiff}/${d}`,
    `${w1 - w2 + 1} ${d - absDiff === d ? 1 : d - absDiff}/${d}`,
    `${totalNum + d}/${d}`,
    `${w1 - w2} ${n1 + n2}/${d}`,
  ];
  return choiceQ(rng, {
    prompt: `Izračunaj: ${mixedText(w1 * d + n1, d)} − ${mixedText(w2 * d + n2, d)}.`,
    answer,
    distractors: wrong,
    explanation: `Pretvori u neprave razlomke: ${w1 * d + n1}/${d} − ${w2 * d + n2}/${d} = ${totalNum}/${d}${mixedText(totalNum, d) !== `${totalNum}/${d}` ? ` = ${answer}` : ""}.`,
    steps: [
      `Pretvori u neprave razlomke: ${w1} ${n1}/${d} = ${w1 * d + n1}/${d}, ${w2} ${n2}/${d} = ${w2 * d + n2}/${d}.`,
      `Oduzmi brojioce: ${w1 * d + n1} − ${w2 * d + n2} = ${totalNum}, pa je rezultat ${totalNum}/${d}.`,
      `Vrati u mešoviti broj: ${answer}.`,
    ],
  });
});

const g5AddSubFractionsSameDen = inputOrChoice("g5AddSubFractionsSameDen", (rng, format) => {
  const d = rng.int(3, 12);
  const addition = rng.chance(0.5);
  if (addition) {
    const n1 = rng.int(1, d - 1);
    const n2 = rng.int(1, d - 1);
    const rawNum = n1 + n2;
    const reduced = simplify(rawNum, d);
    return fractionQ(rng, format, {
      prompt: `Koliko je ${n1}/${d} + ${n2}/${d}?`,
      answer: reduced,
      distractors: [
        { n: rawNum, d: 2 * d },
        { n: rawNum + 1, d },
        { n: rawNum, d: d + 1 },
        { n: Math.abs(n1 - n2), d },
        { n: rawNum + 2, d },
      ],
      explanation: `Imenioci su isti, pa sabiraš samo brojioce: ${n1} + ${n2} = ${rawNum}, a imenilac prepisuješ: ${rawNum}/${d}${reduced.n === rawNum && reduced.d === d ? "." : `, skrati: ${reduced.n}/${reduced.d}.`}`,
      steps: [
        `Imenioci su isti (${d}), pa saberi brojioce: ${n1} + ${n2} = ${rawNum}.`,
        `Zadrži imenilac: ${rawNum}/${d}.${reduced.n === rawNum && reduced.d === d ? "" : ` Skrati: ${rawNum}/${d} = ${reduced.n}/${reduced.d}.`}`,
      ],
    });
  }
  const n2 = rng.int(1, d - 2);
  const n1 = rng.int(n2 + 1, d - 1);
  const rawNum = n1 - n2;
  const reduced = simplify(rawNum, d);
  return fractionQ(rng, format, {
    prompt: `Koliko je ${n1}/${d} − ${n2}/${d}?`,
    answer: reduced,
    distractors: [
      { n: rawNum, d: d + 1 },
      { n: rawNum + 1, d },
      { n: n1 + n2, d },
      { n: rawNum, d: 2 * d },
      { n: rawNum + 2, d },
    ],
    explanation: `Imenioci su isti, pa oduzmeš brojioce: ${n1} − ${n2} = ${rawNum}, a imenilac prepišeš: ${rawNum}/${d}${reduced.n === rawNum && reduced.d === d ? "." : `, skrati: ${reduced.n}/${reduced.d}.`}`,
    steps: [
      `Imenioci su isti (${d}), pa oduzmi brojioce: ${n1} − ${n2} = ${rawNum}.`,
      `Zadrži imenilac: ${rawNum}/${d}.${reduced.n === rawNum && reduced.d === d ? "" : ` Skrati: ${rawNum}/${d} = ${reduced.n}/${reduced.d}.`}`,
    ],
  });
});

const g5AddSubFractionsDiffDen = inputOrChoice("g5AddSubFractionsDiffDen", (rng, format) => {
  let d1 = rng.int(2, 9);
  let d2 = rng.int(2, 9);
  while (d2 === d1) d2 = rng.int(2, 9);
  const addition = rng.chance(0.55);
  let n1 = rng.int(1, d1 - 1);
  let n2 = rng.int(1, d2 - 1);
  if (!addition) {
    let guard = 0;
    while (n1 * d2 <= n2 * d1 && guard < 100) {
      d1 = rng.int(2, 9);
      d2 = rng.int(2, 9);
      if (d1 === d2) continue;
      n1 = rng.int(1, d1 - 1);
      n2 = rng.int(1, d2 - 1);
      guard++;
    }
    if (n1 * d2 <= n2 * d1) {
      d1 = 2;
      d2 = 3;
      n1 = 1;
      n2 = 1;
    }
  }
  const common = lcm(d1, d2);
  const leftNum = (n1 * common) / d1;
  const rightNum = (n2 * common) / d2;
  const rawNum = addition ? leftNum + rightNum : leftNum - rightNum;
  const reduced = simplify(rawNum, common);
  const op = addition ? "+" : "−";
  return fractionQ(rng, format, {
    prompt: `Koliko je ${n1}/${d1} ${op} ${n2}/${d2}?`,
    answer: reduced,
    distractors: [
      { n: n1 + n2, d: d1 + d2 },
      { n: n1 * n2, d: d1 * d2 },
      { n: rawNum + 1, d: common },
      { n: rawNum, d: common },
      { n: rawNum + 2, d: common },
    ],
    explanation: `Zajednički imenilac je NZS(${d1}, ${d2}) = ${common}. Proširi razlomke: ${n1}/${d1} = ${leftNum}/${common}, ${n2}/${d2} = ${rightNum}/${common}. Zatim ${leftNum} ${op} ${rightNum} = ${rawNum}, pa je rezultat ${rawNum}/${common}${reduced.n === rawNum && reduced.d === common ? "." : ` = ${reduced.n}/${reduced.d}.`}`,
    steps: [
      `Nađi zajednički imenilac: NZS(${d1}, ${d2}) = ${common}.`,
      `Proširi razlomke: ${n1}/${d1} = ${leftNum}/${common}, ${n2}/${d2} = ${rightNum}/${common}.`,
      `${leftNum} ${op} ${rightNum} = ${rawNum}, pa je rezultat ${rawNum}/${common}${reduced.n === rawNum && reduced.d === common ? "." : ` = ${reduced.n}/${reduced.d}.`}`,
    ],
  });
});

const g5MultiplyFractions = inputOrChoice("g5MultiplyFractions", (rng, format) => {
  const d1 = rng.int(2, 9);
  const d2 = rng.int(2, 9);
  const n1 = rng.int(1, d1 - 1);
  const n2 = rng.int(1, d2 - 1);
  const rawN = n1 * n2;
  const rawD = d1 * d2;
  const reduced = simplify(rawN, rawD);
  return fractionQ(rng, format, {
    prompt: `Koliko je ${n1}/${d1} × ${n2}/${d2}?`,
    answer: reduced,
    distractors: [
      { n: rawN, d: d1 + d2 },
      { n: n1 * d2, d: d1 * n2 },
      { n: n1 + n2, d: d1 + d2 },
      { n: rawN + 1, d: rawD },
      { n: rawN, d: rawD },
    ],
    explanation: `Pomnoži brojilac brojiocem i imenilac imeniocem: ${n1} × ${n2} = ${rawN}, ${d1} × ${d2} = ${rawD}. Dobijaš ${rawN}/${rawD}${reduced.n === rawN && reduced.d === rawD ? "." : ` = ${reduced.n}/${reduced.d}.`}`,
    steps: [
      `Pomnoži brojioce: ${n1} × ${n2} = ${rawN}.`,
      `Pomnoži imenioce: ${d1} × ${d2} = ${rawD}.`,
      `Rezultat je ${rawN}/${rawD}${reduced.n === rawN && reduced.d === rawD ? "." : `, skrati: ${reduced.n}/${reduced.d}.`}`,
    ],
  });
});

const g5DivideFractions = inputOrChoice("g5DivideFractions", (rng, format) => {
  const d1 = rng.int(2, 9);
  const d2 = rng.int(2, 9);
  const n1 = rng.int(1, d1 - 1);
  const n2 = rng.int(1, d2 - 1);
  const rawN = n1 * d2;
  const rawD = d1 * n2;
  const reduced = simplify(rawN, rawD);
  return fractionQ(rng, format, {
    prompt: `Koliko je ${n1}/${d1} ÷ ${n2}/${d2}?`,
    answer: reduced,
    distractors: [
      { n: n1 * n2, d: d1 * d2 },
      { n: d1 * n2, d: n1 * d2 },
      { n: rawN + 1, d: rawD },
      { n: rawN, d: rawD },
      { n: n1 + d2, d: d1 + n2 },
    ],
    explanation: `Deljenje razlomkom zameni množenjem recipročnom vrednošću: ${n1}/${d1} × ${d2}/${n2} = ${rawN}/${rawD}${reduced.n === rawN && reduced.d === rawD ? "." : ` = ${reduced.n}/${reduced.d}.`}`,
    steps: [
      `Prepiši deljenje kao množenje: ${n1}/${d1} × ${d2}/${n2}.`,
      `Pomnoži: ${n1} × ${d2} = ${rawN}, ${d1} × ${n2} = ${rawD}.`,
      `Dobijaš ${rawN}/${rawD}${reduced.n === rawN && reduced.d === rawD ? "." : `, skrati: ${reduced.n}/${reduced.d}.`}`,
    ],
  });
});

const g5Reciprocal = quizTemplate("g5Reciprocal", ["choice"], (rng) => {
  const n = rng.int(2, 9);
  let d = rng.int(2, 9);
  while (d === n) d = rng.int(2, 9);
  const answer = `${d}/${n}`;
  return choiceQ(rng, {
    prompt: `Koja je recipročna vrednost broja ${n}/${d}?`,
    answer,
    distractors: [`${n}/${d}`, `${n + d}/${n}`, `${d}/${n + d}`, `${d + 1}/${n}`, `${n}/${d + 1}`],
    explanation: `Recipročna vrednost razlomka ${n}/${d} je ${d}/${n}: brojilac i imenilac zamene mesta, a njihov proizvod je 1.`,
    steps: [`Zameni brojilac i imenilac mesta: ${n}/${d} → ${d}/${n}.`, `Provera: ${n}/${d} × ${d}/${n} = 1.`],
  });
});

/* ----------------------- Decimale i operacije ----------------------- */

const g5DecimalAddSub = inputOrChoice("g5DecimalAddSub", (rng, format) => {
  const addition = rng.chance(0.5);
  if (addition) {
    const ai = rng.int(15, 180);
    const bi = rng.int(12, 150);
    const result = (ai + bi) / 10;
    return numberQ(rng, format, {
      kind: "decimal",
      prompt: `Koliko je ${decimalText(ai / 10)} + ${decimalText(bi / 10)}?`,
      answer: result,
      distractors: [result + 1, result - 1, round2(result + 0.1), round2(result - 0.1), result + 10, result - 10],
      explanation: `Poravnaj decimalne zareze i saberi kao cele brojeve: ${ai} + ${bi} = ${ai + bi}, pa vrati decimalni zarez (jedno mesto): ${decimalText(result)}.`,
      steps: [`Pomnoži oba broja sa 10: ${ai} + ${bi} = ${ai + bi}.`, `Podeli rezultat sa 10: ${ai + bi} ÷ 10 = ${decimalText(result)}.`],
    });
  }
  let ai = rng.int(20, 180);
  const bi = rng.int(12, 150);
  if (ai === bi) ai += 10;
  const [big, small] = ai > bi ? [ai, bi] : [bi, ai];
  const result = (big - small) / 10;
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Koliko je ${decimalText(big / 10)} − ${decimalText(small / 10)}?`,
    answer: result,
    distractors: [result + 1, result - 1, round2(result + 0.1), round2(result - 0.1), result + 10, result + 0.9],
    explanation: `Poravnaj decimalne zareze i oduzmi kao cele brojeve: ${big} − ${small} = ${big - small}, pa vrati decimalni zarez (jedno mesto): ${decimalText(result)}.`,
    steps: [`Pomnoži oba broja sa 10: ${big} − ${small} = ${big - small}.`, `Podeli rezultat sa 10: ${big - small} ÷ 10 = ${decimalText(result)}.`],
  });
});

const g5DecimalMultiply = inputOrChoice("g5DecimalMultiply", (rng, format) => {
  if (rng.chance(0.65)) {
    const ai = rng.int(12, 99);
    const bi = rng.int(2, 9);
    const productInt = ai * bi;
    const answer = productInt / 100;
    return numberQ(rng, format, {
      kind: "decimal",
      prompt: `Koliko je ${decimalText(ai / 10)} × ${decimalText(bi / 10)}?`,
      answer,
      distractors: [answer * 10, answer / 10, productInt, round2(answer + 1), round2(answer + 0.1), round2(answer - 0.01)],
      explanation: `Pomnoži kao cele brojeve: ${ai} × ${bi} = ${productInt}. Oba broja imaju po jedno decimalno mesto, ukupno 2, pa pomeri zarez dva mesta ulevo: ${decimalText(answer)}.`,
      steps: [
        `Pomnoži bez zareza: ${ai} × ${bi} = ${productInt}.`,
        `Brojevi imaju ukupno 2 decimalna mesta (1 + 1), pa je rezultat ${productInt} ÷ 100 = ${decimalText(answer)}.`,
      ],
    });
  }
  const ai = rng.int(105, 499);
  const n = rng.int(2, 9);
  const productInt = ai * n;
  const answer = productInt / 100;
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Koliko je ${decimalText(ai / 100)} × ${n}?`,
    answer,
    distractors: [answer * 10, answer / 10, productInt, round2(answer + 1), round2(answer + 0.1), round2(answer - 0.01)],
    explanation: `Pomnoži kao cele brojeve: ${ai} × ${n} = ${productInt}. Broj ${decimalText(ai / 100)} ima 2 decimalna mesta, pa pomeri zarez dva mesta ulevo: ${decimalText(answer)}.`,
    steps: [
      `Pomnoži bez zareza: ${ai} × ${n} = ${productInt}.`,
      `Pomeri decimalni zarez dva mesta ulevo: ${productInt} ÷ 100 = ${decimalText(answer)}.`,
    ],
  });
});

const g5DecimalDivide = inputOrChoice("g5DecimalDivide", (rng, format) => {
  if (rng.chance(0.55)) {
    const divisor = rng.int(2, 6);
    const quotientTenths = rng.int(12, 95);
    const dividendTenths = quotientTenths * divisor;
    const dividend = dividendTenths / 10;
    const answer = quotientTenths / 10;
    return numberQ(rng, format, {
      kind: "decimal",
      prompt: `Koliko je ${decimalText(dividend)} ÷ ${divisor}?`,
      answer,
      distractors: [answer * 10, round2(answer / 10), round2(answer + 1), round2(answer + 0.1), round2(answer - 0.1), round2(answer + 10)],
      explanation: `Podeli kao cele brojeve: ${dividendTenths} ÷ ${divisor} = ${quotientTenths}, pa vrati decimalni zarez (jedno mesto): ${decimalText(answer)}.`,
      steps: [`Pomnoži deljenik sa 10: ${dividendTenths} ÷ ${divisor} = ${quotientTenths}.`, `Podeli količnik sa 10: ${decimalText(answer)}.`],
    });
  }
  const divisorTenths = rng.int(2, 9);
  const quotientTenths = rng.int(12, 60);
  const dividend = (divisorTenths * quotientTenths) / 100;
  const scaledDividend = round2(dividend * 10);
  const answer = quotientTenths / 10;
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Koliko je ${decimalText(dividend)} ÷ ${decimalText(divisorTenths / 10)}?`,
    answer,
    distractors: [answer * 10, round2(answer / 10), round2(answer + 1), round2(answer + 0.1), round2(answer - 0.1), round2(answer + 10)],
    explanation: `Pomnoži i deljenik i delilac sa 10 da delilac postane ceo broj: ${decimalText(dividend)} ÷ ${decimalText(divisorTenths / 10)} = ${decimalText(scaledDividend)} ÷ ${divisorTenths} = ${decimalText(answer)}.`,
    steps: [
      `Pomnoži oba broja sa 10: ${decimalText(dividend)} ÷ ${decimalText(divisorTenths / 10)} = ${decimalText(scaledDividend)} ÷ ${divisorTenths}.`,
      `Podeli: ${decimalText(scaledDividend)} ÷ ${divisorTenths} = ${decimalText(answer)}.`,
    ],
  });
});

const g5DecimalBy10_100_1000 = inputOrChoice("g5DecimalBy10_100_1000", (rng, format) => {
  const factor = rng.pick([10, 100, 1000]);
  const zeros = factor === 10 ? 1 : factor === 100 ? 2 : 3;
  const placeWord = zeros === 1 ? "jedno mesto" : zeros === 2 ? "dva mesta" : "tri mesta";
  if (rng.chance(0.5)) {
    const hundredths = rng.int(105, 985);
    const n = hundredths / 100;
    const answer = round2(n * factor);
    return numberQ(rng, format, {
      kind: "decimal",
      prompt: `Koliko je ${decimalText(n)} × ${factor}?`,
      answer,
      distractors: [round2(answer * 10), round2(answer / 10), round2(answer + 1), round2(answer + 10), round2(answer - 1), round2(answer + 0.1)],
      explanation: `Kod množenja sa ${factor} decimalni zarez se pomera za ${placeWord} udesno: ${decimalText(n)} × ${factor} = ${decimalText(answer)}.`,
      steps: [`Broj ${factor} ima ${zeros} ${srPlural(zeros, "nulu", "nule", "nula")}.`, `Pomeri zarez ${placeWord} udesno: ${decimalText(n)} × ${factor} = ${decimalText(answer)}.`],
    });
  }
  const answer = rng.int(15, 985) / 100;
  const dividend = round2(answer * factor);
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Koliko je ${decimalText(dividend)} ÷ ${factor}?`,
    answer,
    distractors: [round2(answer * 10), round2(answer / 10), round2(answer + 1), round2(answer + 0.1), round2(answer - 0.1), round2(answer + 10)],
    explanation: `Kod deljenja sa ${factor} decimalni zarez se pomera za ${placeWord} ulevo: ${decimalText(dividend)} ÷ ${factor} = ${decimalText(answer)}.`,
    steps: [`Broj ${factor} ima ${zeros} ${srPlural(zeros, "nulu", "nule", "nula")}.`, `Pomeri zarez ${placeWord} ulevo: ${decimalText(dividend)} ÷ ${factor} = ${decimalText(answer)}.`],
  });
});

/* -------------------- Jednačine i nejednačine u Q+ ------------------ */

const g5FractionEquation = inputOrChoice("g5FractionEquation", (rng, format) => {
  const xd = rng.int(2, 6);
  let xn = rng.int(1, xd - 1);
  while (gcd(xn, xd) !== 1) xn = rng.int(1, xd - 1);
  const x = { n: xn, d: xd };
  const mult = rng.chance(0.5);
  if (!mult) {
    const bd = rng.int(2, 6);
    const bn = rng.int(1, bd - 1);
    const sum = simplify(xn * bd + bn * xd, xd * bd);
    const answerText = `${simplify(xn, xd).n}/${simplify(xn, xd).d}`;
    return fractionQ(rng, format, {
      prompt: `Reši jednačinu: x + ${bn}/${bd} = ${sum.n}/${sum.d}. Koliko je x?`,
      answer: x,
      distractors: [
        { n: xn + 1, d: xd },
        { n: xn, d: xd + 1 },
        { n: Math.abs(sum.n - bn), d: sum.d + bd },
        { n: xn + 2, d: xd },
        { n: xn + 1, d: xd + 1 },
      ],
      explanation: `x = ${sum.n}/${sum.d} − ${bn}/${bd}. Proširi na zajednički imenilac i oduzmi: x = ${answerText}.`,
      steps: [
        `Prebaci ${bn}/${bd} na desnu stranu: x = ${sum.n}/${sum.d} − ${bn}/${bd}.`,
        `Proširi na zajednički imenilac i oduzmi: x = ${answerText}.`,
        `Provera: ${answerText} + ${bn}/${bd} = ${sum.n}/${sum.d}.`,
      ],
    });
  }
  const ad = rng.int(2, 6);
  const an = rng.int(1, ad - 1);
  const product = simplify(xn * an, xd * ad);
  const answerText = `${simplify(xn, xd).n}/${simplify(xn, xd).d}`;
  return fractionQ(rng, format, {
    prompt: `Reši jednačinu: ${an}/${ad} × x = ${product.n}/${product.d}. Koliko je x?`,
    answer: x,
    distractors: [
      { n: xn + 1, d: xd },
      { n: xn, d: xd + 1 },
      { n: product.n * ad, d: product.d * an },
      { n: xn + 2, d: xd },
      { n: xn + 1, d: xd + 1 },
    ],
    explanation: `x = ${product.n}/${product.d} ÷ ${an}/${ad} = ${product.n}/${product.d} × ${ad}/${an} = ${answerText}.`,
    steps: [
      `Podeli proizvod poznatim činiocem: x = ${product.n}/${product.d} ÷ ${an}/${ad}.`,
      `Pomnoži recipročnom vrednošću: x = ${product.n}/${product.d} × ${ad}/${an} = ${answerText}.`,
      `Provera: ${an}/${ad} × ${answerText} = ${product.n}/${product.d}.`,
    ],
  });
});

const g5DecimalEquation = inputOrChoice("g5DecimalEquation", (rng, format) => {
  const a = rng.int(2, 6);
  const xi = rng.int(2, 15);
  const plus = rng.chance(0.5);
  let bi: number;
  if (plus) {
    bi = rng.int(2, 20);
  } else {
    bi = rng.int(2, Math.min(20, a * xi - 1));
  }
  const cInt = plus ? a * xi + bi : a * xi - bi;
  const x = xi / 10;
  const b = bi / 10;
  const c = cInt / 10;
  const product = (a * xi) / 10;
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Reši jednačinu: ${a} × x ${plus ? "+" : "−"} ${decimalText(b)} = ${decimalText(c)}. Koliko je x?`,
    answer: x,
    distractors: [round2(x + 0.1), round2(x - 0.1), x + 1, x - 1, round2(x * 2), round2(c - x)],
    explanation: plus
      ? `Prvo oduzmi ${decimalText(b)}: ${a} × x = ${decimalText(product)}, zatim podeli sa ${a}: x = ${decimalText(product)} ÷ ${a} = ${decimalText(x)}.`
      : `Prvo dodaj ${decimalText(b)}: ${a} × x = ${decimalText(product)}, zatim podeli sa ${a}: x = ${decimalText(product)} ÷ ${a} = ${decimalText(x)}.`,
    steps: [
      plus
        ? `Oduzmi ${decimalText(b)} od obe strane: ${a} × x = ${decimalText(c)} − ${decimalText(b)} = ${decimalText(product)}.`
        : `Dodaj ${decimalText(b)} na obe strane: ${a} × x = ${decimalText(c)} + ${decimalText(b)} = ${decimalText(product)}.`,
      `Podeli sa ${a}: x = ${decimalText(product)} ÷ ${a} = ${decimalText(x)}.`,
      `Provera: ${a} × ${decimalText(x)} ${plus ? "+" : "−"} ${decimalText(b)} = ${decimalText(c)}.`,
    ],
  });
});

const g5InequalityQ = quizTemplate("g5InequalityQ", ["choice"], (rng) => {
  const a = rng.pick([2, 4, 5]);
  let c = rng.int(a + 1, 24);
  if (c % a === 0) c += 1;
  const sign = rng.pick(["<", ">"] as const);
  const threshold = c / a;
  const answer = `x ${sign} ${decimalText(threshold)}`;
  const opposite = sign === "<" ? ">" : "<";
  return choiceQ(rng, {
    prompt: `Rešenje nejednačine ${a} × x ${sign} ${c} u skupu Q+ je…`,
    answer,
    distractors: [
      `x ${opposite} ${decimalText(threshold)}`,
      `x ${sign} ${decimalText(c - a)}`,
      `x ${sign} ${decimalText(round2(c * a))}`,
      `x ${sign} ${decimalText(round2(threshold + 1))}`,
      `x ${sign} ${decimalText(round2(threshold / a))}`,
    ],
    explanation: `Podeli obe strane sa ${a}: x ${sign} ${c} ÷ ${a} = ${decimalText(threshold)}. Znak nejednačine ostaje isti jer delimo pozitivnim brojem.`,
    steps: [`Podeli sa ${a}: ${a} × x ${sign} ${c} → x ${sign} ${decimalText(threshold)}.`, `Rešenje u skupu Q+ je x ${sign} ${decimalText(threshold)}.`],
  });
});

export const grade5Templates: GradivoQuizTemplate[] = [
  g5SetOperations,
  g5SubsetCheck,
  g5SetCount,
  g5Powers,
  g5PowersRules,
  g5Divisibility,
  g5DivisibilityRules,
  g5PrimeOrComposite,
  g5PrimeFactorization,
  g5GcdLcm,
  g5CircleTerms,
  g5PolygonPerimeter,
  g5CircleRadius,
  g5AnglePairs,
  g5AngleMinutes,
  g5ExpandFraction,
  g5SimplifyFraction,
  g5FractionToDecimal,
  g5CompareValues,
  g5MixedFractions,
  g5AddSubFractionsSameDen,
  g5AddSubFractionsDiffDen,
  g5MultiplyFractions,
  g5DivideFractions,
  g5Reciprocal,
  g5DecimalAddSub,
  g5DecimalMultiply,
  g5DecimalDivide,
  g5DecimalBy10_100_1000,
  g5FractionEquation,
  g5DecimalEquation,
  g5InequalityQ,
];
