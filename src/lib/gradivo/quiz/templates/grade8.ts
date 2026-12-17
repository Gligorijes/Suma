import {
  choiceQ,
  decimalText,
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
/* 8. razred — sličnost, linearne jednačine i nejednačine, funkcija,   */
/* sistemi, stereometrija                                               */
/* ------------------------------------------------------------------ */

const PI = 3.14;
const SUP_NUM: Record<number, string> = { 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶" };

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

const signedParen = (n: number) => (n < 0 ? `(${signedText(n)})` : String(n));
const multX = (a: number) => (a === 1 ? "x" : a === -1 ? "−x" : `${signedText(a)} × x`);

function xyEq(a: number, b: number, c: number): string {
  const first = a === 1 ? "x" : a === -1 ? "−x" : `${a}x`;
  const second =
    b === 1 ? " + y" : b === -1 ? " − y" : b > 0 ? ` + ${b}y` : ` − ${Math.abs(b)}y`;
  return `${first}${second} = ${signedText(c)}`;
}

/* ------------------------------ Sličnost ---------------------------- */

const g8SimilarityScale = inputOrChoice("g8SimilarityScale", (rng, format) => {
  const mode = rng.int(0, 3);
  const k = rng.int(2, 3);
  if (mode === 0) {
    const side = rng.int(3, 12);
    const answer = k * side;
    return numberQ(rng, format, {
      prompt: `Dva slična trougla imaju koeficijent sličnosti k = ${k}. Odgovarajuća stranica manjeg trougla je ${side} cm. Kolika je odgovarajuća stranica većeg trougla?`,
      answer,
      distractors: [side + k, answer + k, answer - k, answer + side, answer - side, Math.round(side / k)],
      explanation: `Kod sličnosti su odgovarajuće stranice proporcionalne: a₁ ÷ a = k, pa je a₁ = k × a = ${k} × ${side} = ${answer} cm.`,
      steps: [`Zapiši odnos stranica: a₁ = k × a.`, `Uvrsti: a₁ = ${k} × ${side} = ${answer} cm.`],
    });
  }
  if (mode === 1) {
    const perimeter = rng.int(8, 18);
    const answer = k * perimeter;
    return numberQ(rng, format, {
      prompt: `Dva slična trougla imaju koeficijent sličnosti k = ${k}. Obim manjeg trougla je ${perimeter} cm. Koliki je obim većeg trougla?`,
      answer,
      distractors: [perimeter + k, k * k * perimeter, answer + k, answer - k, answer + perimeter, Math.round(perimeter / k)],
      explanation: `Odnos obima sličnih figura jednak je koeficijentu sličnosti k: O₁ = k × O = ${k} × ${perimeter} = ${answer} cm.`,
      steps: [`Za obime sličnih trouglova važi O₁ ÷ O = k.`, `O₁ = ${k} × ${perimeter} = ${answer} cm.`],
    });
  }
  const area = rng.int(4, 12);
  const answer = k * k * area;
  return numberQ(rng, format, {
    prompt: `Dva slična trougla imaju koeficijent sličnosti k = ${k}. Površina manjeg trougla je ${area} cm². Kolika je površina većeg trougla?`,
    answer,
    distractors: [k * area, answer + k, answer - k, answer + area, 2 * k * area, k * k + area],
    explanation: `Odnos površina sličnih figura je k²: P₁ = k² × P = ${k}² × ${area} = ${k * k} × ${area} = ${answer} cm².`,
    steps: [`Zapamti: P₁ ÷ P = k².`, `P₁ = ${k * k} × ${area} = ${answer} cm².`],
  });
});

const g8Tales = inputOrChoice("g8Tales", (rng, format) => {
  const pairs: Array<[number, number]> = [
    [2, 3],
    [3, 4],
    [2, 5],
    [3, 5],
    [4, 5],
    [3, 2],
    [4, 3],
  ];
  const [n1, n2] = rng.pick(pairs);
  const f = rng.int(1, 2);
  const m = rng.int(2, 6);
  const OA = n1 * f;
  const OC = n2 * f;
  const AB = n1 * m;
  const answer = n2 * m;
  return numberQ(rng, format, {
    prompt: `Prave kroz teme O seku dve paralelne prave. Na jednom kraku su tačke A i B, a na drugom C i D, pri čemu je AC ∥ BD. Ako je OA = ${OA} cm, AB = ${AB} cm i OC = ${OC} cm, koliko je CD?`,
    answer,
    distractors: [answer + 1, answer - 1, answer + 2, Math.round((AB * OA) / OC), OC + AB, answer + n2],
    explanation: `Po Talesovoj teoremi je OA : AB = OC : CD. Uvrsti: ${OA} : ${AB} = ${OC} : CD, pa je CD = (AB × OC) ÷ OA = (${AB} × ${OC}) ÷ ${OA} = ${answer} cm.`,
    steps: [
      `Zapiši proporciju: OA : AB = OC : CD.`,
      `Uvrsti poznate dužine: ${OA} : ${AB} = ${OC} : CD.`,
      `Iz proporcije: CD = (${AB} × ${OC}) ÷ ${OA} = ${answer} cm.`,
    ],
  });
});

const g8SimilarTrianglesSide = inputOrChoice("g8SimilarTrianglesSide", (rng, format) => {
  const pairs: Array<[number, number]> = [
    [2, 3],
    [3, 4],
    [2, 5],
    [3, 5],
    [4, 5],
  ];
  const [n1, n2] = rng.pick(pairs);
  const f = rng.int(1, 3);
  const m = rng.int(2, 5);
  const small = n1 * f;
  const big = n2 * f;
  const smallOther = n1 * m;
  const answer = n2 * m;
  return numberQ(rng, format, {
    prompt: `Dva slična trougla imaju odgovarajuće stranice ${small} cm i ${big} cm. Ako odgovarajuća stranica manjeg trougla iznosi ${smallOther} cm, kolika je odgovarajuća stranica većeg trougla?`,
    answer,
    distractors: [smallOther + (big - small), answer + 1, answer - 1, Math.round((smallOther * small) / big), answer + 2, big + smallOther],
    explanation: `Koeficijent sličnosti je k = ${big} ÷ ${small} = ${n2}/${n1}. Zato je tražena stranica k × ${smallOther} = ${answer} cm.`,
    steps: [
      `Nađi koeficijent sličnosti: k = ${big} ÷ ${small} = ${n2}/${n1}.`,
      `Pomnoži odgovarajuću stranicu manjeg trougla: ${n2}/${n1} × ${smallOther} = ${answer} cm.`,
    ],
  });
});

const g8SimilarityFacts = poolTemplate("g8SimilarityFacts", [
  {
    prompt: "Koji stavovi dokazuju sličnost trouglova?",
    answer: "UU, SUS i SSS",
    wrong: ["SUS, USU i SSS", "SSU, SSS i USU", "samo SSS"],
    explanation: "Trouglovi su slični po stavovima UU (ugao–ugao), SUS (stranica–ugao–stranica) i SSS (stranica–stranica–stranica).",
    steps: ["Za sličnost je dovoljno da su dva ugla jednaka (UU).", "Važe i stavovi SUS i SSS, dok USU i SSU pripadaju podudarnosti."],
  },
  {
    prompt: "Ako su dva ugla jednog trougla jednaka odgovarajućim uglovima drugog, trouglovi su…",
    answer: "slični (stav UU)",
    wrong: ["podudarni (stav USU)", "jednake površine", "nisu slični"],
    explanation: "Kada su dva ugla jednaka, i treći je jednak (zbir je 180°), pa su trouglovi slični po stavu UU.",
    steps: ["Dva para jednakih uglova → stav UU.", "Zato su takvi trouglovi slični."],
  },
  {
    prompt: "Koeficijent sličnosti je odnos…",
    answer: "odgovarajućih stranica",
    wrong: ["odgovarajućih uglova", "površina figura", "obima i površine"],
    explanation: "Koeficijent sličnosti k je odnos dužina odgovarajućih stranica sličnih figura.",
    steps: ["Kod sličnosti su odgovarajuće stranice proporcionalne.", "Njihov odnos je koeficijent sličnosti k."],
  },
  {
    prompt: "Ako je koeficijent sličnosti k, odnos površina sličnih figura je…",
    answer: "k²",
    wrong: ["k", "2k", "k³"],
    explanation: "Površine sličnih figura odnose se kao kvadrat koeficijenta sličnosti: P₁ ÷ P = k².",
    steps: ["Dužine se množe sa k.", "Površina je proizvod dve dužine, pa se množi sa k × k = k²."],
  },
  {
    prompt: "Ako je koeficijent sličnosti k, odnos obima sličnih figura je…",
    answer: "k",
    wrong: ["k²", "k³", "2k"],
    explanation: "Obimi sličnih figura odnose se isto kao odgovarajuće stranice — odnos je k.",
    steps: ["Obim je zbir stranica.", "Svaka stranica se uveća k puta, pa se i obim uveća k puta."],
  },
  {
    prompt: "Proporcionalnost duži a : b = c : d znači…",
    answer: "a × d = b × c",
    wrong: ["a × b = c × d", "a × c = b × d", "a + d = b + c"],
    explanation: "Iz proporcije a : b = c : d unakrsnim množenjem dobijamo a × d = b × c.",
    steps: ["Proporcija a/b = c/d.", "Unakrsno pomnoži: a × d = b × c."],
  },
  {
    prompt: "Talesova teorema kaže da paralelne prave na kracima ugla odsecaju…",
    answer: "proporcionalne duži",
    wrong: ["jednake duži", "normalne duži", "kružne lukove"],
    explanation: "Ako paralelne prave seku krakove ugla, one na njima odsecaju proporcionalne duži.",
    steps: ["Zamisli dve paralelne prave koje seku dva kraka ugla.", "Duži na kracima su u istoj razmeri — proporcionalne su."],
  },
  {
    prompt: "Slične figure imaju…",
    answer: "odgovarajuće uglove jednake i odgovarajuće stranice proporcionalne",
    wrong: ["sve stranice jednake", "jednake površine", "odgovarajuće stranice jednake"],
    explanation: "Sličnost znači isti oblik: uglovi su jednaki, a odgovarajuće stranice proporcionalne.",
    steps: ["Isti oblik čuvaju uglovi.", "Veličina se menja proporcionalno — stranice su proporcionalne."],
  },
  {
    prompt: "Da li su svi kvadrati međusobno slični?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Svi kvadrati imaju sva četiri prava ugla i jednake stranice, pa su međusobno slični.",
    steps: ["Svi uglovi kvadrata su 90°, pa su odgovarajući uglovi jednaki.", "Stranice su proporcionalne (odnos stranica dva kvadrata je stalan), pa su svi kvadrati slični."],
  },
]);

/* --------------------- Euklidovi stavovi ---------------------------- */

// Family of right triangles: legs 15s, 20s, hypotenuse 25s; projections 9s, 16s; height 12s.
function euclidTriangle(scale: number) {
  return { a: 15 * scale, b: 20 * scale, c: 25 * scale, p: 9 * scale, q: 16 * scale, h: 12 * scale };
}

const g8EuclidLeg = inputOrChoice("g8EuclidLeg", (rng, format) => {
  const s = rng.int(1, 4);
  const t = euclidTriangle(s);
  const mode = rng.int(0, 2);
  if (mode === 0) {
    return numberQ(rng, format, {
      prompt: `U pravouglom trouglu hipotenuza je c = ${t.c} cm, a projekcija katete a na hipotenuzu je p = ${t.p} cm. Kolika je kateta a?`,
      answer: t.a,
      distractors: [t.q, t.a + 1, t.a - 1, t.c - t.a, t.a + 5, Math.round(t.c / 2)],
      explanation: `Euklidov stav o kateti: a² = c × p = ${t.c} × ${t.p} = ${t.c * t.p}, pa je a = √${t.c * t.p} = ${t.a} cm.`,
      steps: [`Zapiši Euklidov stav o kateti: a² = c × p.`, `a² = ${t.c} × ${t.p} = ${t.c * t.p}.`, `a = √${t.c * t.p} = ${t.a} cm.`],
    });
  }
  if (mode === 1) {
    return numberQ(rng, format, {
      prompt: `U pravouglom trouglu hipotenuza je c = ${t.c} cm, a projekcija katete b na hipotenuzu je q = ${t.q} cm. Kolika je kateta b?`,
      answer: t.b,
      distractors: [t.p, t.b + 1, t.b - 1, t.c - t.b, t.b + 5, Math.round(t.c / 2)],
      explanation: `Euklidov stav o kateti: b² = c × q = ${t.c} × ${t.q} = ${t.c * t.q}, pa je b = √${t.c * t.q} = ${t.b} cm.`,
      steps: [`Zapiši Euklidov stav o kateti: b² = c × q.`, `b² = ${t.c} × ${t.q} = ${t.c * t.q}.`, `b = √${t.c * t.q} = ${t.b} cm.`],
    });
  }
  return numberQ(rng, format, {
    prompt: `U pravouglom trouglu kateta a = ${t.a} cm, a hipotenuza c = ${t.c} cm. Kolika je projekcija p katete a na hipotenuzu?`,
    answer: t.p,
    distractors: [t.q, t.p + 1, t.p - 1, t.a - t.b, t.p + s, t.c - t.p],
    explanation: `Iz Euklidovog stava a² = c × p sledi p = a² ÷ c = ${t.a}² ÷ ${t.c} = ${t.a * t.a} ÷ ${t.c} = ${t.p} cm.`,
    steps: [`Zapiši: a² = c × p, pa je p = a² ÷ c.`, `p = ${t.a * t.a} ÷ ${t.c} = ${t.p} cm.`],
  });
});

const g8EuclidHeight = inputOrChoice("g8EuclidHeight", (rng, format) => {
  const s = rng.int(1, 4);
  const t = euclidTriangle(s);
  return numberQ(rng, format, {
    prompt: `Visina na hipotenuzu deli hipotenuzu na odsečke p = ${t.p} cm i q = ${t.q} cm. Kolika je visina h?`,
    answer: t.h,
    distractors: [t.p + t.q, t.h + 1, t.h - 1, Math.round((t.p + t.q) / 2), t.p * t.q, t.h + 5],
    explanation: `Euklidov stav o visini: h² = p × q = ${t.p} × ${t.q} = ${t.p * t.q}, pa je h = √${t.p * t.q} = ${t.h} cm.`,
    steps: [`Zapiši Euklidov stav o visini: h² = p × q.`, `h² = ${t.p} × ${t.q} = ${t.p * t.q}.`, `h = √${t.p * t.q} = ${t.h} cm.`],
  });
});

const g8EuclidProjection = inputOrChoice("g8EuclidProjection", (rng, format) => {
  const s = rng.int(1, 4);
  const t = euclidTriangle(s);
  if (rng.chance(0.5)) {
    return numberQ(rng, format, {
      prompt: `U pravouglom trouglu kateta a = ${t.a} cm, a njena projekcija na hipotenuzu je p = ${t.p} cm. Kolika je hipotenuza c?`,
      answer: t.c,
      distractors: [t.q, t.c + 1, t.c - 1, t.a + t.p, t.c + s * 5, t.p + t.q + 1],
      explanation: `Iz Euklidovog stava a² = c × p sledi c = a² ÷ p = ${t.a}² ÷ ${t.p} = ${t.a * t.a} ÷ ${t.p} = ${t.c} cm.`,
      steps: [`Zapiši: a² = c × p → c = a² ÷ p.`, `c = ${t.a * t.a} ÷ ${t.p} = ${t.c} cm.`],
    });
  }
  return numberQ(rng, format, {
    prompt: `Katete pravouglog trougla su a = ${t.a} cm i b = ${t.b} cm. Kolika je visina h koja odgovara hipotenuzi?`,
    answer: t.h,
    distractors: [t.h + 1, t.h - 1, Math.round(t.a / 2), t.a + t.b, t.h + 2, t.p + t.q],
    explanation: `Hipotenuza je c = √(${t.a}² + ${t.b}²) = ${t.c} cm. Površina je P = (a × b) ÷ 2 = (c × h) ÷ 2, pa je h = (a × b) ÷ c = (${t.a} × ${t.b}) ÷ ${t.c} = ${t.h} cm.`,
    steps: [
      `Izračunaj hipotenuzu: c = √(${t.a * t.a} + ${t.b * t.b}) = √${t.c * t.c} = ${t.c} cm.`,
      `Površinu izrazi na dva načina: (a × b) ÷ 2 = (c × h) ÷ 2.`,
      `h = (a × b) ÷ c = ${t.a * t.b} ÷ ${t.c} = ${t.h} cm.`,
    ],
  });
});

const g8EuclidFacts = poolTemplate("g8EuclidFacts", [
  {
    prompt: "Euklidov stav o kateti glasi…",
    answer: "a² = c × p",
    wrong: ["a² = c × h", "h² = p × q", "a² + b² = c²"],
    explanation: "Kvadrat katete jednak je proizvodu hipotenuze i projekcije te katete na hipotenuzu: a² = c × p.",
    steps: ["Posmatraj pravougli trougao sa visinom na hipotenuzu.", "Kateta a, njena projekcija p i hipotenuza c daju slične trouglove, odakle a² = c × p."],
  },
  {
    prompt: "Euklidov stav o visini glasi…",
    answer: "h² = p × q",
    wrong: ["h² = c × p", "a² = c × p", "h = p + q"],
    explanation: "Kvadrat visine koja odgovara hipotenuzi jednak je proizvodu odsečaka na hipotenuzi: h² = p × q.",
    steps: ["Visina deli hipotenuzu na odsečke p i q.", "Iz sličnosti trouglova sledi h² = p × q."],
  },
  {
    prompt: "Visina na hipotenuzu deli hipotenuzu na…",
    answer: "projekcije kateta p i q",
    wrong: ["jednake delove uvek", "poluprečnike", "dijagonale"],
    explanation: "Visina iz pravog ugla deli hipotenuzu na projekcije kateta p i q, pri čemu je c = p + q.",
    steps: ["Spusti visinu iz pravog ugla na hipotenuzu.", "Dobijeni odsečci su projekcije kateta p i q."],
  },
  {
    prompt: "Površina pravouglog trougla može se izračunati kao…",
    answer: "(a × b) / 2 = (c × h) / 2",
    wrong: ["a × b", "c × h", "(a + b + c) / 2"],
    explanation: "Katete su normalne pa je P = (a × b) / 2; hipotenuza sa visinom je druga osnovica i visina, pa je P = (c × h) / 2.",
    steps: ["Uzmi katete kao osnovicu i visinu: P = (a × b)/2.", "Isto važi i za hipotenuzu i visinu na nju: P = (c × h)/2."],
  },
  {
    prompt: "Za pravougli trougao sa katetama a i b i hipotenuzom c važi…",
    answer: "a² + b² = c²",
    wrong: ["a² + c² = b²", "a + b = c", "a² − b² = c²"],
    explanation: "Pitagorina teorema: zbir kvadrata kateta jednak je kvadratu hipotenuze, a² + b² = c².",
    steps: ["Hipotenuza je najduža stranica, naspram pravog ugla.", "Zato je c² = a² + b²."],
  },
  {
    prompt: "Projekcije kateta p i q sabiraju se tako da je…",
    answer: "c = p + q",
    wrong: ["c = p − q", "c = p × q", "p = c + q"],
    explanation: "Projekcije kateta su odsečci na hipotenuzi, pa je zbir tih odsečaka jednak hipotenuzi: c = p + q.",
    steps: ["Visina deli hipotenuzu na dva odsečka p i q.", "Njihov zbir je cela hipotenuza: c = p + q."],
  },
  {
    prompt: "Visina koja odgovara hipotenuzi je…",
    answer: "normalna na hipotenuzu i prolazi kroz pravi ugao",
    wrong: ["paralelna hipotenuzi", "jednaka hipotenuzi", "polovina hipotenuze"],
    explanation: "Visina iz pravog ugla je normalna na hipotenuzu i spaja pravi ugao sa hipotenuzom.",
    steps: ["Visina je normalna na stranicu na koju se spušta.", "Kod pravouglog trougla spušta se iz temena pravog ugla na hipotenuzu."],
  },
]);

/* ------------------------ Linearne jednačine ------------------------ */

const g8LinearEquationBrackets = inputOrChoice("g8LinearEquationBrackets", (rng, format) => {
  const x0 = rng.int(-6, 9);
  const a = rng.int(2, 5);
  let d = rng.int(1, a - 1);
  if (d === a) d = 1;
  const b = rng.pick([-1, 1]) * rng.int(1, 5);
  const c = rng.int(-9, 9);
  const e = a * (x0 + b) + c - d * x0;
  const l = a * b + c;
  const left = `${a}(x ${b > 0 ? "+" : "−"} ${Math.abs(b)})${c > 0 ? ` + ${c}` : c < 0 ? ` − ${Math.abs(c)}` : ""}`;
  const right = `${d === 1 ? "" : d}x${e > 0 ? ` + ${e}` : e < 0 ? ` − ${Math.abs(e)}` : ""}`;
  const diffA = a - d;
  const rhs = e - l;
  return numberQ(rng, format, {
    allowNegative: true,
    prompt: `Reši jednačinu: ${left} = ${right}. Koliko je x?`,
    answer: x0,
    distractors: [-x0, x0 + 1, x0 - 1, x0 + 2, rhs, l - e],
    explanation: `Rasprosti zagradu i grupiši slične članove: (${a} − ${d})x = ${signedText(e)} − ${signedParen(l)}, odnosno ${diffA}x = ${signedText(rhs)}, pa je x = ${signedText(rhs)} ÷ ${signedParen(diffA)} = ${signedText(x0)}.`,
    steps: [
      `Rasprosti levu stranu: ${a}(x ${b > 0 ? "+" : "−"} ${Math.abs(b)}) = ${a}x ${b > 0 ? "+" : "−"} ${a * Math.abs(b)}, pa je leva strana ${a}x ${l >= 0 ? "+" : "−"} ${Math.abs(l)}.`,
      `Prebaci x-članove na levu, a brojeve na desnu stranu: (${a} − ${d})x = ${signedText(e)} − ${signedParen(l)} → ${diffA}x = ${signedText(rhs)}.`,
      `Podeli sa ${diffA}: x = ${signedText(x0)}. Provera: ${a} × (${signedText(x0)} ${b > 0 ? "+" : "−"} ${Math.abs(b)}) ${c >= 0 ? "+" : "−"} ${Math.abs(c)} = ${signedText(e)} + ${signedParen(d * x0)} = ${signedText(d * x0 + e)}.`,
    ],
  });
});

const EQUATION_FRACTION_FORMS: Array<{
  left: string;
  lcm: number;
  xPerM: number;
  kPerM: number;
  expanded: string;
  combined: string;
}> = [
  { left: "x/2 + x/3", lcm: 6, xPerM: 6, kPerM: 5, expanded: "3x + 2x", combined: "5x" },
  { left: "x/2 + x/5", lcm: 10, xPerM: 10, kPerM: 7, expanded: "5x + 2x", combined: "7x" },
  { left: "x/2 − x/3", lcm: 6, xPerM: 6, kPerM: 1, expanded: "3x − 2x", combined: "x" },
  { left: "x/3 + x/4", lcm: 12, xPerM: 12, kPerM: 7, expanded: "4x + 3x", combined: "7x" },
  { left: "x/3 − x/4", lcm: 12, xPerM: 12, kPerM: 1, expanded: "4x − 3x", combined: "x" },
];

const g8LinearEquationFractions = inputOrChoice("g8LinearEquationFractions", (rng, format) => {
  const form = rng.pick(EQUATION_FRACTION_FORMS);
  const m = rng.int(2, 5);
  const k = form.kPerM * m;
  const x0 = form.xPerM * m;
  const rhs = form.lcm * k;
  return numberQ(rng, format, {
    prompt: `Reši jednačinu: ${form.left} = ${k}. Koliko je x?`,
    answer: x0,
    distractors: [x0 + 6, x0 - 6, k, rhs, x0 + 2, Math.round(x0 / 2)],
    explanation: `Pomnoži jednačinu najmanjim zajedničkim sadržaocem imenilaca (${form.lcm}): ${form.expanded} = ${form.lcm} × ${k} = ${rhs}. Zatim ${form.combined} = ${rhs}, pa je x = ${x0}.`,
    steps: [
      `Pomnoži celu jednačinu sa ${form.lcm}: ${form.expanded} = ${form.lcm} × ${k} = ${rhs}.`,
      `Saberi/oduzmi članove sa x: ${form.combined} = ${rhs}.`,
      `Podeli koeficijentom: x = ${x0}. Provera: uvrsti x = ${x0} u početnu jednačinu.`,
    ],
  });
});

const g8LinearEquationAbs = quizTemplate("g8LinearEquationAbs", ["choice"], (rng) => {
  const r1 = rng.int(-6, 1);
  const r2 = rng.int(r1 + 2, r1 + 7);
  const b = -(r1 + r2);
  const c = r2 - r1;
  const expr = b === 0 ? "2x" : `2x ${b > 0 ? "+" : "−"} ${Math.abs(b)}`;
  const answer = `x = ${signedText(r2)} ili x = ${signedText(r1)}`;
  const firstRhs = c - b;
  const secondRhs = -c - b;
  return choiceQ(rng, {
    prompt: `Reši jednačinu: |${expr}| = ${c}.`,
    answer,
    distractors: [
      `x = ${signedText(r2)}`,
      `x = ${signedText(r1)}`,
      `x = ${signedText(r2 + 1)} ili x = ${signedText(r1 - 1)}`,
      `x = ${signedText(r2 + 2)} ili x = ${signedText(r1 + 2)}`,
      `x = ${signedText(r1 - 1)} ili x = ${signedText(r2 + 1)}`,
    ],
    explanation: `Izraz u apsolutnoj vrednosti jednak je ${c} ili −${c}: ${expr} = ${c} ili ${expr} = −${c}. Rešenja su x = ${signedText(r2)} i x = ${signedText(r1)}.`,
    steps: [
      `Razdvoji na dve jednačine: ${expr} = ${c} ili ${expr} = −${c}.`,
      `Prva: 2x = ${firstRhs} → x = ${signedText(firstRhs / 2)}.`,
      `Druga: 2x = ${secondRhs} → x = ${signedText(secondRhs / 2)}.`,
      `Rešenja su ${answer}.`,
    ],
  });
});

const g8LinearEquationWord = inputOrChoice("g8LinearEquationWord", (rng, format) => {
  const x0 = rng.int(5, 20);
  const sum = 3 * x0 + 3;
  return numberQ(rng, format, {
    prompt: `Zbir tri uzastopna prirodna broja je ${sum}. Koji je najmanji od tih brojeva?`,
    answer: x0,
    distractors: [x0 + 1, x0 - 1, x0 + 3, Math.round(sum / 3), x0 + 2, sum - 3],
    explanation: `Označi najmanji broj sa x; tada su ostali x + 1 i x + 2. Jednačina je x + (x + 1) + (x + 2) = ${sum}, odnosno 3x + 3 = ${sum}, pa je x = ${x0}.`,
    steps: [
      `Zapiši: x + (x + 1) + (x + 2) = ${sum}.`,
      `Sredi: 3x + 3 = ${sum} → 3x = ${sum - 3}.`,
      `Podeli sa 3: x = ${x0}. Brojevi su ${x0}, ${x0 + 1}, ${x0 + 2}.`,
    ],
  });
});

/* --------------------- Linearne nejednačine -------------------------- */

const FLIP_REL: Record<string, string> = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };
const FLIP_STRICT: Record<string, string> = { "<": "≤", "≤": "<", ">": "≥", "≥": ">" };

const g8LinearInequality = quizTemplate("g8LinearInequality", ["choice"], (rng) => {
  const a = rng.pick([-1, 1]) * rng.int(2, 6);
  const k = rng.int(-8, 8);
  const b = rng.int(-12, 12);
  const rel = rng.pick([">", "<", "≥", "≤"]);
  const c = a * k + b;
  const answerRel = a > 0 ? rel : FLIP_REL[rel];
  const answer = `x ${answerRel} ${signedText(k)}`;
  const left = `${multX(a)}${b > 0 ? ` + ${b}` : b < 0 ? ` − ${Math.abs(b)}` : ""} ${rel} ${signedText(c)}`;
  const cMinusB = c - b;
  const flipped = FLIP_REL[rel];
  const inclusiveFlip = FLIP_STRICT[answerRel];
  return choiceQ(rng, {
    prompt: `Reši nejednačinu: ${left}.`,
    answer,
    distractors: [
      `x ${FLIP_REL[answerRel]} ${signedText(k)}`,
      `x ${answerRel} ${signedText(-k)}`,
      `x ${answerRel} ${signedText(k + 1)}`,
      `x ${answerRel} ${signedText(k - 1)}`,
      `x ${inclusiveFlip} ${signedText(k)}`,
      `x ${flipped} ${signedText(-k)}`,
    ],
    explanation: `Prebaci slobodni član: ${multX(a)} ${rel} ${signedText(cMinusB)}. Podeli sa ${signedParen(a)}${a < 0 ? " i pri tome okreni znak nejednačine" : ""}: ${answer}.`,
    steps: [
      `Oduzmi ${b} od obe strane: ${multX(a)} ${rel} ${signedText(cMinusB)}.`,
      a < 0
        ? `Podeli sa ${signedParen(a)}: kada delimo negativnim brojem, znak nejednačine se okreće → ${answer}.`
        : `Podeli sa ${a}: znak ostaje isti → ${answer}.`,
    ],
  });
});

function intervalText(rel: string, k: number): string {
  const value = signedText(k);
  if (rel === "<") return `(−∞, ${value})`;
  if (rel === "≤") return `(−∞, ${value}]`;
  if (rel === ">") return `(${value}, ∞)`;
  return `[${value}, ∞)`;
}

const g8IntervalNotation = quizTemplate("g8IntervalNotation", ["choice"], (rng) => {
  const k = rng.int(-6, 6);
  const rel = rng.pick(["<", ">", "≤", "≥"]);
  const askInterval = rng.chance(0.55);
  const value = signedText(k);
  if (askInterval) {
    const answer = intervalText(rel, k);
    const openClose =
      rel === "<"
        ? { closed: `(−∞, ${value}]`, wrong: `(${value}, ∞)`, wrong2: `[${value}, ∞)` }
        : rel === "≤"
          ? { closed: `(−∞, ${value})`, wrong: `(${value}, ∞)`, wrong2: `[${value}, ∞)` }
          : rel === ">"
            ? { closed: `(${value}, ∞]`, wrong: `(−∞, ${value})`, wrong2: `(−∞, ${value}]` }
            : { closed: `[${value}, ∞)`, wrong: `(−∞, ${value})`, wrong2: `(−∞, ${value}]` };
    return choiceQ(rng, {
      prompt: `Koji interval odgovara rešenju nejednačine x ${rel} ${value}?`,
      answer,
      distractors: [
        openClose.closed,
        openClose.wrong,
        openClose.wrong2,
        `(−∞, ${signedText(-k)})`,
        intervalText(rel, k + 1),
      ],
      explanation: `${rel === "<" || rel === "≤" ? "Rešenja su manja od" : "Rešenja su veća od"} ${value}, pa interval ide ${rel === "<" || rel === "≤" ? "od −∞" : "ka +∞"}. ${rel === "≤" || rel === "≥" ? "Granica je uključena (srednja zagrada)." : "Granica nije uključena (mala zagrada)."} Zato je rešenje ${answer}.`,
      steps: [
        rel === "<" || rel === "≤" ? "x je manje od granice → interval je oblika (−∞, granica)." : "x je veće od granice → interval je oblika (granica, ∞).",
        rel === "≤" || rel === "≥" ? "Znak ≤ ili ≥ uključuje granicu → zagrada uz broj je srednja [ ]." : "Znak < ili > ne uključuje granicu → zagrada uz broj je mala ( ).",
        `Zato je interval ${answer}.`,
      ],
    });
  }
  const iv = intervalText(rel, k);
  const answer = `x ${rel} ${value}`;
  return choiceQ(rng, {
    prompt: `Koja nejednačina odgovara intervalu ${iv}?`,
    answer,
    distractors: [
      `x ${FLIP_REL[rel]} ${value}`,
      `x ${FLIP_STRICT[rel]} ${value}`,
      `x ${rel} ${signedText(-k)}`,
      `x ${FLIP_REL[rel]} ${signedText(-k)}`,
      `x ${rel} ${signedText(k + 1)}`,
    ],
    explanation: `Interval ${iv} ${rel === "<" || rel === "≤" ? "ide od −∞ ka" : "polazi od"} ${value}${rel === "≤" || rel === "≥" ? " i uključuje granicu (srednja zagrada znači ≤ ili ≥)" : " bez granice (mala zagrada znači < ili >)"}. Zato je nejednačina ${answer}.`,
    steps: [
      rel === "<" || rel === "≤" ? "Leva granica je −∞, pa je x manje od broja na desnoj strani." : "Desna granica je +∞, pa je x veće od broja na levoj strani.",
      rel === "≤" || rel === "≥" ? "Srednja zagrada [ ] znači da je granica uključena → znak ≤ ili ≥." : "Mala zagrada ( ) znači da granica nije uključena → znak < ili >.",
      `Zato je odgovor ${answer}.`,
    ],
  });
});

const g8DoubleInequality = inputOrChoice("g8DoubleInequality", (rng, format) => {
  const b = rng.int(2, 3);
  const c = rng.int(1, 5);
  const L = rng.int(-3, 2);
  const U = L + rng.int(2, 4);
  const leftStrict = rng.chance(0.5);
  const rightStrict = rng.chance(0.5);
  const a = b * L + c;
  const d = b * U + c;
  const ls = leftStrict ? "<" : "≤";
  const rs = rightStrict ? "<" : "≤";
  const minInt = leftStrict ? L + 1 : L;
  const maxInt = rightStrict ? U - 1 : U;
  const answer = maxInt - minInt + 1;
  return numberQ(rng, format, {
    prompt: `Koliko celih brojeva x zadovoljava dvostruku nejednačinu ${signedText(a)} ${ls} ${b}x + ${c} ${rs} ${signedText(d)}?`,
    answer,
    distractors: [answer + 1, answer - 1, answer + 2, U - L, Math.max(1, answer - 2), answer * 2],
    explanation: `Oduzmi ${c} od svih delova: ${signedText(a - c)} ${ls} ${b}x ${rs} ${signedText(d - c)}. Podeli sa ${b}: ${signedText(L)} ${ls} x ${rs} ${signedText(U)}. Celi brojevi od ${minInt} do ${maxInt} zadovoljavaju uslov, a ima ih ${answer}.`,
    steps: [
      `Oduzmi ${c}: ${signedText(a - c)} ${ls} ${b}x ${rs} ${signedText(d - c)}.`,
      `Podeli sa ${b}: ${signedText(L)} ${ls} x ${rs} ${signedText(U)}.`,
      `Celi brojevi su od ${minInt} do ${maxInt}: ${Array.from({ length: answer }, (_, i) => minInt + i).join(", ")} → ukupno ${answer}.`,
    ],
  });
});

/* ------------------------ Linearna funkcija ------------------------- */

const g8FunctionValue = inputOrChoice("g8FunctionValue", (rng, format) => {
  const k = rng.pick([-1, 1]) * rng.int(2, 6);
  const n = rng.int(-10, 10);
  const x0 = rng.int(-6, 8);
  const term = k * x0;
  const value = term + n;
  return numberQ(rng, format, {
    allowNegative: true,
    prompt: `Data je funkcija f(x) = ${polyText([n, k])}. Koliko je f(${signedText(x0)})?`,
    answer: value,
    distractors: [value + k, value - k, -value, value + 1, value - 1, term - n],
    explanation: `Uvrsti x = ${signedText(x0)}: f(${signedText(x0)}) = ${signedText(term)} ${n >= 0 ? "+" : "−"} ${Math.abs(n)} = ${signedText(value)}.`,
    steps: [
      `Zameni x brojem ${signedText(x0)} u izrazu ${polyText([n, k])}.`,
      `${signedText(k)} × (${signedText(x0)}) = ${signedText(term)}, zatim ${signedText(term)} ${n >= 0 ? "+" : "−"} ${Math.abs(n)} = ${signedText(value)}.`,
    ],
  });
});

const g8FunctionZero = inputOrChoice("g8FunctionZero", (rng, format) => {
  const k = rng.pick([-1, 1]) * rng.int(2, 6);
  const z = rng.int(-6, 8);
  const n = -k * z;
  return numberQ(rng, format, {
    allowNegative: true,
    prompt: `Odredi nulu funkcije f(x) = ${polyText([n, k])}.`,
    answer: z,
    distractors: [n, -n, z + 1, z - 1, z + 2, k],
    explanation: `Nula funkcije je x za koje je f(x) = 0: ${polyText([n, k])} = 0 → x = ${signedText(-n)} ÷ ${signedParen(k)} = ${signedText(z)}.`,
    steps: [
      `Postavi f(x) = 0: ${polyText([n, k])} = 0.`,
      `Prebaci slobodni član: ${multX(k)} = ${signedText(-n)}.`,
      `Podeli sa ${signedParen(k)}: x = ${signedText(z)}.`,
    ],
  });
});

const g8FunctionSign = quizTemplate("g8FunctionSign", ["choice"], (rng) => {
  const k = rng.pick([-1, 1]) * rng.int(2, 5);
  const z = rng.int(-5, 7);
  const n = -k * z;
  const askPositive = rng.chance(0.5);
  const condition = askPositive ? "> 0" : "< 0";
  const rel = askPositive ? (k > 0 ? ">" : "<") : k > 0 ? "<" : ">";
  const answer = `x ${rel} ${signedText(z)}`;
  return choiceQ(rng, {
    prompt: `Za koje x je y ${condition} za linearnu funkciju y = ${polyText([n, k])}?`,
    answer,
    distractors: [
      `x ${rel === ">" ? "<" : ">"} ${signedText(z)}`,
      `x ${rel} ${signedText(-z)}`,
      `x ${rel} ${signedText(z + 1)}`,
      `x ${rel} ${signedText(z - 1)}`,
      `x ${rel === ">" ? "≤" : "≥"} ${signedText(z)}`,
    ],
    explanation: `Nula funkcije je x = ${signedText(z)} (tu je y = 0). Funkcija je ${k > 0 ? "rastuća (k > 0)" : "opadajuća (k < 0)"}, pa je y ${condition} za x ${rel} ${signedText(z)}.`,
    steps: [
      `Nađi nulu: ${polyText([n, k])} = 0 → x = ${signedText(z)}.`,
      `Koeficijent k = ${signedText(k)} je ${k > 0 ? "pozitivan → funkcija raste" : "negativan → funkcija opada"}.`,
      `Zato je y ${condition} za x ${rel} ${signedText(z)}.`,
    ],
  });
});

const g8FunctionFacts = poolTemplate("g8FunctionFacts", [
  {
    prompt: "Grafik linearne funkcije y = kx + n je…",
    answer: "prava",
    wrong: ["hiperbola", "kružnica", "parabola"],
    explanation: "Grafik svake linearne funkcije y = kx + n je prava linija.",
    steps: ["Linearna funkcija je oblika y = kx + n.", "Njen grafik je prava."],
  },
  {
    prompt: "Koeficijent k u funkciji y = kx + n pokazuje…",
    answer: "nagib prave",
    wrong: ["presek sa y-osom", "nulu funkcije", "rastojanje od x-ose"],
    explanation: "Koeficijent k je nagib (koeficijent pravca): koliko se y promeni kad se x poveća za 1.",
    steps: ["U y = kx + n pored x stoji k.", "Taj broj određuje nagib grafika."],
  },
  {
    prompt: "Ako je k > 0, linearna funkcija je…",
    answer: "rastuća",
    wrong: ["opadajuća", "konstantna", "neparna"],
    explanation: "Za k > 0 funkcija y = kx + n je rastuća: kako x raste, i y raste.",
    steps: ["Povećaj x za 1: y se poveća za k.", "Pošto je k > 0, y raste — funkcija je rastuća."],
  },
  {
    prompt: "Ako je k < 0, linearna funkcija je…",
    answer: "opadajuća",
    wrong: ["rastuća", "konstantna", "parna"],
    explanation: "Za k < 0 funkcija y = kx + n je opadajuća: kako x raste, y opada.",
    steps: ["Povećaj x za 1: y se promeni za k.", "Pošto je k < 0, y opada — funkcija je opadajuća."],
  },
  {
    prompt: "Grafik funkcije y = kx + n seče y-osu u tački…",
    answer: "(0, n)",
    wrong: ["(n, 0)", "(0, k)", "(k, 0)"],
    explanation: "Na y-osi je x = 0, pa je y = k × 0 + n = n. Presek sa y-osom je (0, n).",
    steps: ["Uvrsti x = 0 u y = kx + n.", "Dobijaš y = n, pa je tačka (0, n)."],
  },
  {
    prompt: "Nula linearne funkcije je vrednost x za koju je…",
    answer: "y = 0 (f(x) = 0)",
    wrong: ["x = 0", "y = n", "y = k"],
    explanation: "Nula funkcije je x za koje je vrednost funkcije jednaka nuli, odnosno tačka u kojoj grafik seče x-osu.",
    steps: ["Nula funkcije znači da je f(x) = 0.", "To je x-koordinata preseka grafika sa x-osom."],
  },
  {
    prompt: "Ako je k = 0, funkcija y = kx + n je…",
    answer: "konstantna (y = n)",
    wrong: ["rastuća", "opadajuća", "nema grafik"],
    explanation: "Za k = 0 je y = n za svako x, pa je funkcija konstantna i njen grafik je horizontalna prava.",
    steps: ["Uvrsti k = 0: y = 0 × x + n = n.", "Vrednost je uvek ista, pa je funkcija konstantna."],
  },
  {
    prompt: "Ako je n = 0, grafik funkcije y = kx prolazi kroz…",
    answer: "koordinatni početak (0, 0)",
    wrong: ["tačku (0, 1)", "tačku (1, 0)", "ne seče ni jednu osu"],
    explanation: "Kada je n = 0, za x = 0 je y = 0, pa grafik prolazi kroz koordinatni početak.",
    steps: ["Uvrsti x = 0: y = k × 0 = 0.", "Zato prava prolazi kroz tačku (0, 0)."],
  },
  {
    prompt: "Kolika je nula funkcije y = kx + n (k ≠ 0)?",
    answer: "x = −n / k",
    wrong: ["x = n / k", "x = −k / n", "x = n"],
    explanation: "Nula je rešenje jednačine kx + n = 0: kx = −n, pa je x = −n/k.",
    steps: ["Postavi kx + n = 0.", "Prebaci n i podeli sa k: x = −n/k."],
  },
  {
    prompt: "Da li grafik linearne funkcije uvek seče y-osu?",
    answer: "Da, u tački (0, n)",
    wrong: ["Ne, nikada", "Samo ako je n = 0", "Samo ako je k = 0"],
    explanation: "Za x = 0 uvek dobijamo y = n, pa grafik uvek seče y-osu u tački (0, n).",
    steps: ["Uvrsti x = 0 u formulu y = kx + n.", "Dobijaš y = n, pa je presek (0, n) uvek definisan."],
  },
]);

/* ------------------------ Sistemi jednačina ------------------------- */

const g8SystemChoice = quizTemplate("g8SystemChoice", ["choice"], (rng) => {
  const x0 = rng.int(-4, 6);
  const y0 = rng.int(-6, 7);
  const a = rng.int(1, 3);
  const b = y0 - a * x0;
  let c = rng.int(1, 4);
  let d = rng.pick([-1, 1]) * rng.int(1, 3);
  let guard = 0;
  while (c + d * a === 0 && guard < 30) {
    c = rng.int(1, 4);
    d = rng.pick([-1, 1]) * rng.int(1, 3);
    guard++;
  }
  if (c + d * a === 0) {
    c = 1;
    d = 1;
    if (1 + a === 0) d = 2;
  }
  const e = c * x0 + d * y0;
  const answer = `(${signedText(x0)}, ${signedText(y0)})`;
  const first = `y = ${polyText([b, a])}`;
  const second = xyEq(c, d, e);
  return choiceQ(rng, {
    prompt: `Reši sistem jednačina: ${first}, ${second}.`,
    answer,
    distractors: [
      `(${signedText(y0)}, ${signedText(x0)})`,
      `(${signedText(-x0)}, ${signedText(y0)})`,
      `(${signedText(x0)}, ${signedText(-y0)})`,
      `(${signedText(x0 + 1)}, ${signedText(y0)})`,
      `(${signedText(x0)}, ${signedText(y0 + 1)})`,
      `(${signedText(x0 - 1)}, ${signedText(y0 + 1)})`,
    ],
    explanation: `Metoda zamene: u drugu jednačinu uvrsti y = ${polyText([b, a])}: ${c}x ${d > 0 ? "+" : "−"} ${Math.abs(d) === 1 ? "" : Math.abs(d)}(${polyText([b, a])}) = ${signedText(e)}. Sređivanjem dobijaš ${c + d * a}x = ${e - d * b}, pa je x = ${signedText(x0)}. Vraćanjem u prvu jednačinu dobijaš y = ${signedText(y0)}. Rešenje je ${answer}.`,
    steps: [
      `Uvrsti y = ${polyText([b, a])} u drugu jednačinu: (${c + d * a})x = ${signedText(e - d * b)}.`,
      `Podeli: x = ${signedText(x0)}.`,
      `Vrati x u prvu jednačinu: y = ${polyText([b, a])} za x = ${signedText(x0)} → y = ${signedText(y0)}.`,
      `Rešenje: ${answer}. Proveri u drugoj jednačini.`,
    ],
  });
});

const g8SystemElimination = quizTemplate("g8SystemElimination", ["choice"], (rng) => {
  const x0 = rng.int(-4, 6);
  const y0 = rng.int(-6, 7);
  const b = rng.int(1, 4);
  const a1 = rng.int(1, 4);
  const a2 = rng.int(1, 4);
  const c1 = a1 * x0 + b * y0;
  const c2 = a2 * x0 - b * y0;
  const first = xyEq(a1, b, c1);
  const second = xyEq(a2, -b, c2);
  const answer = `(${signedText(x0)}, ${signedText(y0)})`;
  return choiceQ(rng, {
    prompt: `Reši sistem jednačina: ${first}, ${second}.`,
    answer,
    distractors: [
      `(${signedText(y0)}, ${signedText(x0)})`,
      `(${signedText(-x0)}, ${signedText(-y0)})`,
      `(${signedText(x0 + 1)}, ${signedText(y0)})`,
      `(${signedText(x0)}, ${signedText(y0 - 1)})`,
      `(${signedText(x0 - 1)}, ${signedText(y0 + 1)})`,
      `(${signedText(x0 + 1)}, ${signedText(y0 - 1)})`,
    ],
    explanation: `Koeficijenti uz y su suprotni (${b} i −${b}), pa saberi jednačine: (${a1} + ${a2})x = ${c1} + ${signedParen(c2)}, odnosno ${a1 + a2}x = ${c1 + c2}. Zato je x = ${signedText(x0)}. Uvrsti x u prvu jednačinu da dobiješ y = ${signedText(y0)}. Rešenje je ${answer}.`,
    steps: [
      `Saberi jednačine: y se eliminiše → (${a1} + ${a2})x = ${signedText(c1)} + ${signedParen(c2)}.`,
      `${a1 + a2}x = ${c1 + c2} → x = ${signedText(x0)}.`,
      `Uvrsti x u prvu jednačinu: ${a1} × (${signedText(x0)}) + ${b === 1 ? "" : b}y = ${signedText(c1)} → y = ${signedText(y0)}.`,
      `Rešenje: ${answer}.`,
    ],
  });
});

const g8SystemXInput = inputOrChoice("g8SystemXInput", (rng, format) => {
  const x0 = rng.int(-5, 8);
  const y0 = rng.int(-6, 8);
  const a1 = rng.int(1, 4);
  let a2 = rng.int(1, 4);
  if (a1 === a2) a2 = a1 === 4 ? 2 : a1 + 1;
  const c1 = a1 * x0 + y0;
  const c2 = a2 * x0 + y0;
  return numberQ(rng, format, {
    allowNegative: true,
    prompt: `Za sistem jednačina ${xyEq(a1, 1, c1)}, ${xyEq(a2, 1, c2)}, koliko je x?`,
    answer: x0,
    distractors: [y0, -x0, x0 + 1, x0 - 1, x0 + 2, c1 - c2],
    explanation: `Oduzmi drugu jednačinu od prve da eliminišeš y: (${a1} − ${a2})x = ${signedText(c1)} − ${signedParen(c2)} = ${signedText(c1 - c2)}. Zato je x = ${signedText(c1 - c2)} ÷ ${signedParen(a1 - a2)} = ${signedText(x0)}.`,
    steps: [
      `Oduzmi jednačine: (${a1} − ${a2})x = ${signedText(c1 - c2)}.`,
      `Podeli: x = ${signedText(x0)}.`,
      `Provera: ${a1} × (${signedText(x0)}) + y = ${signedText(c1)} → y = ${signedText(y0)}, što zadovoljava i drugu jednačinu.`,
    ],
  });
});

const g8SystemWord = inputOrChoice("g8SystemWord", (rng, format) => {
  const smaller = rng.int(4, 15);
  const bigger = rng.int(smaller + 2, smaller + 12);
  const sum = smaller + bigger;
  const diff = bigger - smaller;
  return numberQ(rng, format, {
    prompt: `Zbir dva broja je ${sum}, a njihova razlika je ${diff}. Koji je veći broj?`,
    answer: bigger,
    distractors: [smaller, bigger + 1, bigger - 1, sum, diff, bigger + 2],
    explanation: `Označi veći broj sa x, a manji sa y: x + y = ${sum}, x − y = ${diff}. Saberi jednačine: 2x = ${sum + diff}, pa je x = ${bigger}.`,
    steps: [
      `Zapiši sistem: x + y = ${sum}, x − y = ${diff}.`,
      `Saberi jednačine (y se eliminiše): 2x = ${sum} + ${diff} = ${sum + diff}.`,
      `Podeli sa 2: x = ${bigger}. Manji broj je tada ${smaller}.`,
    ],
  });
});

const g8SystemSolutionCount = quizTemplate("g8SystemSolutionCount", ["choice"], (rng) => {
  const kind = rng.int(0, 2);
  const a1 = rng.int(1, 3);
  const b1 = rng.int(1, 3);
  if (kind === 0) {
    let a2 = rng.int(1, 4);
    let b2 = rng.int(-4, 4);
    if (b2 === 0) b2 = 1;
    let guard = 0;
    while (a1 * b2 - a2 * b1 === 0 && guard < 50) {
      a2 = rng.int(1, 4);
      b2 = rng.int(-4, 4);
      if (b2 === 0) b2 = 1;
      guard++;
    }
    if (a1 * b2 - a2 * b1 === 0) {
      a2 = a1;
      b2 = -b1;
    }
    const x0 = rng.int(-3, 5);
    const y0 = rng.int(-4, 5);
    const c1 = a1 * x0 + b1 * y0;
    const c2 = a2 * x0 + b2 * y0;
    return choiceQ(rng, {
      prompt: `Koliko rešenja ima sistem jednačina: ${xyEq(a1, b1, c1)}, ${xyEq(a2, b2, c2)}?`,
      answer: "Jedno rešenje",
      distractors: ["Nijedno rešenje", "Beskonačno mnogo rešenja"],
      count: 3,
      explanation: `Odnosi koeficijenata uz x (${a1} : ${a2}) i uz y (${b1} : ${b2}) nisu jednaki, pa se prave seku u jednoj tački — sistem ima jedno rešenje.`,
      steps: ["Uporedi odnose koeficijenata uz x i uz y.", "Oni nisu jednaki → prave se seku → jedno rešenje."],
    });
  }
  const k = rng.int(2, 3);
  const c1 = rng.int(2, 8);
  const a2 = k * a1;
  const b2 = k * b1;
  if (kind === 1) {
    const d = rng.pick([-1, 1]) * rng.int(1, 4);
    const c2 = k * c1 + d;
    return choiceQ(rng, {
      prompt: `Koliko rešenja ima sistem jednačina: ${xyEq(a1, b1, c1)}, ${xyEq(a2, b2, c2)}?`,
      answer: "Nijedno rešenje",
      distractors: ["Jedno rešenje", "Beskonačno mnogo rešenja"],
      count: 3,
      explanation: `Koeficijenti druge jednačine su ${k} puta veći od koeficijenata prve, ali slobodan član nije (${k} × ${c1} = ${k * c1} ≠ ${c2}). Prave su paralelne, pa sistem nema rešenja.`,
      steps: ["Odnosi koeficijenata uz x i y su jednaki.", `Odnos slobodnih članova nije: ${k} × ${c1} = ${k * c1} ≠ ${c2}.`, "Prave su paralelne i ne seku se → nema rešenja."],
    });
  }
  const c2 = k * c1;
  return choiceQ(rng, {
    prompt: `Koliko rešenja ima sistem jednačina: ${xyEq(a1, b1, c1)}, ${xyEq(a2, b2, c2)}?`,
    answer: "Beskonačno mnogo rešenja",
    distractors: ["Jedno rešenje", "Nijedno rešenje"],
    count: 3,
    explanation: `Druga jednačina je ${k} puta prva (${a1} × ${k} = ${a2}, ${b1} × ${k} = ${b2}, ${c1} × ${k} = ${c2}), pa opisuju istu pravu — sistem ima beskonačno mnogo rešenja.`,
    steps: ["Pomnoži prvu jednačinu sa " + k + " — dobijaš tačno drugu jednačinu.", "Ista prava → beskonačno mnogo zajedničkih tačaka → beskonačno mnogo rešenja."],
  });
});

const g8SystemWordProblem = inputOrChoice("g8SystemWordProblem", (rng, format) => {
  const adults = rng.int(5, 20);
  const children = rng.int(5, 20);
  const totalTickets = adults + children;
  const revenue = 300 * adults + 200 * children;
  const answer = children;
  return numberQ(rng, format, {
    prompt: `Prodato je ukupno ${totalTickets} ulaznica za predstavu. Odrasla karta košta 300 dinara, a dečja 200 dinara. Ukupno je uplaćeno ${revenue} dinara. Koliko je prodato dečjih karata?`,
    answer,
    distractors: [adults, children + 1, children - 1, totalTickets, children + 2, children - 2],
    explanation: `Neka je x broj odraslih, a y broj dece. Tada je x + y = ${totalTickets} i 300x + 200y = ${revenue}. Pomnoži prvu jednačinu sa 300: 300x + 300y = ${300 * totalTickets}. Oduzmi drugu: 100y = ${300 * totalTickets - revenue}, pa je y = ${answer}.`,
    steps: [
      `Postavi sistem: x + y = ${totalTickets}, 300x + 200y = ${revenue}.`,
      `Pomnoži prvu jednačinu sa 300: 300x + 300y = ${300 * totalTickets}.`,
      `Oduzmi drugu jednačinu: 100y = ${300 * totalTickets - revenue} → y = ${answer}.`,
      `Dečjih karata je ${answer}, a odraslih ${adults}. Provera: 300 × ${adults} + 200 × ${children} = ${revenue}.`,
    ],
  });
});

/* ----------------------------- Stereometrija ------------------------- */

const g8PrismVolume = inputOrChoice("g8PrismVolume", (rng, format) => {
  const mode = rng.int(0, 3);
  if (mode === 0) {
    const a = rng.int(2, 8);
    const H = rng.int(3, 10);
    const B = a * a;
    const answer = B * H;
    return numberQ(rng, format, {
      prompt: `Pravilna četvorostrana prizma ima ivicu osnove ${a} cm i visinu ${H} cm. Kolika je njena zapremina u cm³?`,
      answer,
      distractors: [2 * B + 4 * a * H, B + H, answer + B, answer - B, answer + 1, answer / 2],
      explanation: `Osnova je kvadrat površine B = a² = ${B} cm². Zapremina prizme je V = B × H = ${B} × ${H} = ${answer} cm³.`,
      steps: [`Izračunaj površinu osnove: B = ${a}² = ${B} cm².`, `Pomnoži visinom: V = ${B} × ${H} = ${answer} cm³.`],
    });
  }
  if (mode === 1) {
    const a = rng.int(2, 8);
    let b = rng.int(2, 7);
    if (a === b) b = a + 1;
    const H = rng.int(3, 9);
    const B = a * b;
    const answer = B * H;
    return numberQ(rng, format, {
      prompt: `Pravougaona prizma ima osnovicu dimenzija ${a} cm × ${b} cm i visinu ${H} cm. Kolika je njena zapremina u cm³?`,
      answer,
      distractors: [2 * B + 2 * (a + b) * H, B + H, answer + B, answer - B, answer + 1, answer / 2],
      explanation: `Površina osnove je B = ${a} × ${b} = ${B} cm². Zapremina je V = B × H = ${B} × ${H} = ${answer} cm³.`,
      steps: [`Površina osnove: B = ${a} × ${b} = ${B} cm².`, `V = ${B} × ${H} = ${answer} cm³.`],
    });
  }
  if (mode === 2) {
    const a = rng.int(3, 8);
    let b = rng.int(3, 8);
    if ((a * b) % 2 !== 0) b += 1;
    const H = rng.int(4, 10);
    const B = (a * b) / 2;
    const answer = B * H;
    return numberQ(rng, format, {
      prompt: `Trostrana prizma ima osnovicu u obliku pravouglog trougla sa katetama ${a} cm i ${b} cm i visinu ${H} cm. Kolika je njena zapremina u cm³?`,
      answer,
      distractors: [a * b * H, B + H, answer + B, answer - B, answer + a, answer / 2],
      explanation: `Površina osnove je B = (a × b) ÷ 2 = (${a} × ${b}) ÷ 2 = ${B} cm². Zapremina je V = B × H = ${B} × ${H} = ${answer} cm³.`,
      steps: [`Površina trouglaste osnove: B = (${a} × ${b}) ÷ 2 = ${B} cm².`, `V = ${B} × ${H} = ${answer} cm³.`],
    });
  }
  const B = rng.int(6, 30);
  const H = rng.int(3, 12);
  const answer = B * H;
  return numberQ(rng, format, {
    prompt: `Prizma ima površinu osnove B = ${B} cm² i visinu ${H} cm. Kolika je njena zapremina u cm³?`,
    answer,
    distractors: [2 * B + H, B + H, answer + B, answer - B, answer + 1, answer / 2],
    explanation: `Zapremina prizme je V = B × H = ${B} × ${H} = ${answer} cm³.`,
    steps: ["Zapiši formulu: V = B × H.", `Uvrsti: V = ${B} × ${H} = ${answer} cm³.`],
  });
});

const g8PrismSurface = inputOrChoice("g8PrismSurface", (rng, format) => {
  const a = rng.int(2, 8);
  const H = rng.int(3, 10);
  const B = a * a;
  const M = 4 * a * H;
  const answer = 2 * B + M;
  return numberQ(rng, format, {
    prompt: `Pravilna četvorostrana prizma ima ivicu osnove ${a} cm i visinu ${H} cm. Kolika je njena površina u cm²?`,
    answer,
    distractors: [B + M, M, 2 * B + 2 * a * H, answer + 2, answer - 2, 6 * a * H],
    explanation: `Osnova je kvadrat: B = ${a}² = ${B} cm². Omotač: M = O × H = ${4 * a} × ${H} = ${M} cm². Površina: P = 2B + M = 2 × ${B} + ${M} = ${answer} cm².`,
    steps: [`Površina osnove: B = ${a}² = ${B} cm².`, `Omotač: M = ${4 * a} × ${H} = ${M} cm².`, `P = 2 × ${B} + ${M} = ${answer} cm².`],
  });
});

const g8PrismLateral = inputOrChoice("g8PrismLateral", (rng, format) => {
  const tri = rng.chance(0.4);
  const sides = tri ? 3 : 4;
  const a = rng.int(2, 10);
  const H = rng.int(3, 12);
  const answer = sides * a * H;
  return numberQ(rng, format, {
    prompt: `Pravilna ${tri ? "trostrana" : "četvorostrana"} prizma ima ivicu osnove ${a} cm i visinu ${H} cm. Kolika je površina omotača?`,
    answer,
    distractors: [answer + a * H, answer - a * H, sides * a * a, answer + 2, 2 * answer, answer - 2],
    explanation: `Omotač se sastoji od ${sides} ${srPlural(sides, "jednakog pravougaonika", "jednaka pravougaonika", "jednakih pravougaonika")} dimenzija ${a} cm × ${H} cm: M = ${sides} × ${a} × ${H} = ${answer} cm².`,
    steps: [`Obim osnove: O = ${sides} × ${a} = ${sides * a} cm.`, `M = O × H = ${sides * a} × ${H} = ${answer} cm².`],
  });
});

const g8PrismFacts = poolTemplate("g8PrismFacts", [
  {
    prompt: "Koliko strana ima trostrana prizma?",
    answer: "5",
    wrong: ["4", "6", "8"],
    explanation: "Trostrana prizma ima 2 osnove (trouglove) i 3 bočne strane: ukupno 5 strana.",
    steps: ["Broj strana = 2 osnove + broj stranica osnove.", "2 + 3 = 5 strana."],
  },
  {
    prompt: "Koliko ivica ima četvorostrana prizma?",
    answer: "12",
    wrong: ["8", "9", "6"],
    explanation: "Četvorostrana prizma ima 4 + 4 ivice osnova i 4 bočne ivice: ukupno 12.",
    steps: ["Dve osnove imaju po 4 ivice: 8.", "Plus 4 uspravne bočne ivice: 8 + 4 = 12."],
  },
  {
    prompt: "Koliko temena ima šestostrana prizma?",
    answer: "12",
    wrong: ["6", "8", "18"],
    explanation: "Šestostrana prizma ima po 6 temena na svakoj osnovi: 6 + 6 = 12.",
    steps: ["Gornja osnova ima 6 temena.", "Donja osnova takođe 6: ukupno 12."],
  },
  {
    prompt: "Šta je omotač prizme?",
    answer: "zbir površina svih bočnih strana",
    wrong: ["zbir površina osnova", "površina jedne osnove", "zbir svih ivica prizme"],
    explanation: "Omotač prizme M je zbir površina svih bočnih strana, a računa se kao M = O(osnove) × H.",
    steps: ["Bočne strane su stranice koje spajaju odgovarajuće ivice osnova.", "Njihova ukupna površina je omotač M."],
  },
  {
    prompt: "Formula za površinu prizme je…",
    answer: "P = 2B + M",
    wrong: ["P = B + M", "P = B × H", "P = 2B × H"],
    explanation: "Prizma ima dve podudarne osnove (2B) i omotač M, pa je površina P = 2B + M.",
    steps: ["Površina obuhvata obe osnove i omotač.", "Zato je P = 2B + M."],
  },
  {
    prompt: "Zapremina prizme je…",
    answer: "V = B × H",
    wrong: ["V = B + H", "V = 2B + M", "V = (B × H) / 3"],
    explanation: "Zapremina prizme jednaka je proizvodu površine osnove B i visine H: V = B × H.",
    steps: ["Prizma je prava tela sa stalnim poprečnim presekom jednakim osnovi.", "Zato je V = B × H."],
  },
  {
    prompt: "Pravilna prizma ima za osnovu…",
    answer: "pravilan mnogougao",
    wrong: ["proizvoljan trougao", "krug", "kvadar"],
    explanation: "Pravilna prizma je prava prizma čija je osnova pravilan mnogougao.",
    steps: ["„Prava“ znači da su bočne ivice normalne na osnovu.", "„Pravilna“ znači da je osnova pravilan mnogougao."],
  },
  {
    prompt: "Dijagonalni presek prizme je presek koji sadrži…",
    answer: "dve naspramne bočne ivice",
    wrong: ["jednu bočnu ivicu i centar osnove", "samo jednu osnovu", "dve susedne bočne ivice"],
    explanation: "Dijagonalni presek prolazi kroz dve naspramne (paralelne) bočne ivice i dijagonalu osnove.",
    steps: ["Presek spaja naspramna temena osnove.", "Kroz ta temena idu dve naspramne bočne ivice, pa je presek pravougaonik."],
  },
  {
    prompt: "Da li su bočne strane prave prizme pravougaonici?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Kod prave prizme su bočne ivice normalne na osnovu, pa su sve bočne strane pravougaonici.",
    steps: ["Bočne ivice su normalne na osnovu.", "Zato je svaka bočna strana pravougaonik."],
  },
  {
    prompt: "Koliko osnova ima svaka prizma?",
    answer: "2",
    wrong: ["1", "3", "4"],
    explanation: "Prizma ima dve podudarne i paralelne osnove.",
    steps: ["Osnove su donja i gornja strana prizme.", "One su podudarne i paralelne — ima ih 2."],
  },
]);

const g8PyramidVolume = inputOrChoice("g8PyramidVolume", (rng, format) => {
  const a = rng.pick([3, 6, 9]);
  const H = rng.int(3, 10);
  const B = a * a;
  const answer = (B * H) / 3;
  return numberQ(rng, format, {
    prompt: `Pravilna četvorostrana piramida ima ivicu osnove ${a} cm i visinu ${H} cm. Kolika je njena zapremina u cm³?`,
    answer,
    distractors: [B * H, answer * 3, answer + a, answer + 1, answer - 1, Math.round((B * H) / 2)],
    explanation: `Osnova je kvadrat: B = a² = ${B} cm². Zapremina piramide je V = (B × H) ÷ 3 = (${B} × ${H}) ÷ 3 = ${answer} cm³.`,
    steps: [`Površina osnove: B = ${a}² = ${B} cm².`, `V = (B × H) ÷ 3 = (${B} × ${H}) ÷ 3 = ${answer} cm³.`],
  });
});

const g8PyramidLateral = inputOrChoice("g8PyramidLateral", (rng, format) => {
  const a = rng.int(4, 10);
  const s = rng.int(6, 12);
  const O = 4 * a;
  const answer = (O * s) / 2;
  return numberQ(rng, format, {
    prompt: `Pravilna četvorostrana piramida ima ivicu osnove ${a} cm i apotemu (visinu bočne strane) ${s} cm. Kolika je površina omotača?`,
    answer,
    distractors: [O * s, answer + a * s, answer - 2, answer + 2, a * s, answer / 2],
    explanation: `Osnova je kvadrat obima O = 4 × ${a} = ${O} cm. Omotač je M = (O × s) ÷ 2 = (${O} × ${s}) ÷ 2 = ${answer} cm².`,
    steps: [`Obim osnove: O = 4 × ${a} = ${O} cm.`, `M = (O × s) ÷ 2 = (${O} × ${s}) ÷ 2 = ${answer} cm².`],
  });
});

const g8PyramidApothem = inputOrChoice("g8PyramidApothem", (rng, format) => {
  const triples: Array<[number, number, number]> = [
    [3, 4, 5],
    [6, 8, 10],
    [5, 12, 13],
    [8, 15, 17],
    [9, 12, 15],
    [4, 3, 5],
  ];
  const [r, H, s] = rng.pick(triples);
  const a = 2 * r;
  return numberQ(rng, format, {
    prompt: `Visina pravilne četvorostrane piramide je ${H} cm, a ivica osnove ${a} cm. Kolika je apotema piramide (visina bočne strane)?`,
    answer: s,
    distractors: [s + 1, s - 1, H + r, Math.round(Math.sqrt(H * H + a * a)), s + 2, r],
    explanation: `Apotema osnove je r = a ÷ 2 = ${r} cm. Trougao sa visinom H, apotemom osnove r i apotemom piramide s je pravougli: s² = H² + r² = ${H}² + ${r}² = ${H * H} + ${r * r} = ${s * s}, pa je s = √${s * s} = ${s} cm.`,
    steps: [
      `Apotema osnove: r = ${a} ÷ 2 = ${r} cm.`,
      `Pitagorina teorema: s² = H² + r² = ${H * H} + ${r * r} = ${s * s}.`,
      `s = √${s * s} = ${s} cm.`,
    ],
  });
});

const g8PyramidFacts = poolTemplate("g8PyramidFacts", [
  {
    prompt: "Zapremina piramide je…",
    answer: "V = (B × H) / 3",
    wrong: ["V = B × H", "V = B + H", "V = 3 × B × H"],
    explanation: "Zapremina piramide je trećina proizvoda površine osnove i visine: V = (B × H) / 3.",
    steps: ["Piramida je trećina prizme sa istom osnovom i visinom.", "Zato je V = (B × H) / 3."],
  },
  {
    prompt: "Površina piramide je…",
    answer: "P = B + M",
    wrong: ["P = 2B + M", "P = B × H", "P = 2B + 2M"],
    explanation: "Piramida ima jednu osnovu B i omotač M, pa je P = B + M.",
    steps: ["Površinu čine osnova i bočne strane.", "Zato je P = B + M."],
  },
  {
    prompt: "Apotema pravilne piramide je…",
    answer: "visina bočne strane",
    wrong: ["ivica osnove", "visina piramide", "poluprečnik osnove"],
    explanation: "Apotema pravilne piramide je visina jedne bočne strane (spuštena iz vrha na ivicu osnove).",
    steps: ["Bočna strana je jednakokraki trougao.", "Visina tog trougla je apotema piramide."],
  },
  {
    prompt: "Osnova pravilne piramide je…",
    answer: "pravilan mnogougao",
    wrong: ["krug", "proizvoljan trougao", "kvadar"],
    explanation: "Pravilna piramida ima za osnovu pravilan mnogougao, a vrh joj se projektuje u centar osnove.",
    steps: ["Reč „pravilna“ znači da je osnova pravilan mnogougao.", "Bočne strane su podudarni jednakokraki trouglovi."],
  },
  {
    prompt: "Koliko temena ima četvorostrana piramida?",
    answer: "5",
    wrong: ["4", "8", "6"],
    explanation: "Četvorostrana piramida ima 4 temena osnove i 1 vrh: ukupno 5 temena.",
    steps: ["Osnova je četvorougao — 4 temena.", "Dodaj vrh piramide: 4 + 1 = 5."],
  },
  {
    prompt: "Koliko ivica ima četvorostrana piramida?",
    answer: "8",
    wrong: ["4", "12", "6"],
    explanation: "Četvorostrana piramida ima 4 ivice osnove i 4 bočne ivice: ukupno 8.",
    steps: ["Osnova ima 4 ivice.", "Iz svakog temena osnove ide po jedna bočna ivica ka vrhu: još 4 → ukupno 8."],
  },
  {
    prompt: "Bočne strane pravilne piramide su…",
    answer: "podudarni jednakokraki trouglovi",
    wrong: ["kvadrati", "pravougaonici", "krugovi"],
    explanation: "Bočne strane pravilne piramide su podudarni jednakokraki trouglovi.",
    steps: ["Vrh je iznad centra osnove, pa su sve bočne ivice jednake.", "Zato su bočne strane jednakokraki trouglovi sa jednakim kracima."],
  },
  {
    prompt: "Omotač piramide računa se kao…",
    answer: "M = (O × s) / 2",
    wrong: ["M = O × H", "M = B × s", "M = O + s"],
    explanation: "Omotač pravilne piramide je M = (obim osnove × apotema) / 2 = (O × s) / 2.",
    steps: ["Svaka bočna strana je trougao sa osnovicom a i visinom s.", "Zbir površina svih bočnih strana je (O × s) / 2."],
  },
  {
    prompt: "Odnos između apoteme piramide s, visine H i apoteme osnove r je…",
    answer: "s² = H² + r²",
    wrong: ["s² = H² − r²", "s = H + r", "H² = s² + r²"],
    explanation: "Visina piramide H, apotema osnove r i apotema piramide s obrazuju pravougli trougao, pa je s hipotenuza: s² = H² + r².",
    steps: ["Zamisli trougao kroz vrh piramide i sredinu ivice osnove.", "H i r su katete, a s je hipotenuza → s² = H² + r²."],
  },
  {
    prompt: "Da li je visina pravilne piramide normalna na osnovu?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Visina pravilne piramide spaja vrh sa centrom osnove i normalna je na ravan osnove.",
    steps: ["Vrh se projektuje u centar osnove.", "Zato je duž od vrha do centra normalna na osnovu."],
  },
]);

/* ------------------------------ Valjak ------------------------------- */

const g8CylinderVolume = inputOrChoice("g8CylinderVolume", (rng, format) => {
  const r = rng.int(2, 7);
  const H = rng.int(3, 10);
  const answer = round2(r * r * H * PI);
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Poluprečnik osnove valjka je ${r} cm, a visina ${H} cm. Kolika je zapremina valjka? (Koristi π ≈ 3,14.)`,
    answer,
    distractors: [round2(answer * 2), round2(answer / 2), round2(answer / 3), round2(2 * r * PI * H), round2(answer + PI), r * r * H],
    explanation: `Zapremina valjka je V = r²πH = ${r}² × 3,14 × ${H} = ${r * r} × 3,14 × ${H} = ${decimalText(answer)} cm³.`,
    steps: ["Zapiši formulu: V = r² × π × H.", `Uvrsti: V = ${r * r} × 3,14 × ${H} = ${decimalText(answer)} cm³.`],
  });
});

const g8CylinderSurface = inputOrChoice("g8CylinderSurface", (rng, format) => {
  const r = rng.int(2, 6);
  const H = rng.int(3, 10);
  const answer = round2(2 * r * PI * (r + H));
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Poluprečnik osnove valjka je ${r} cm, a visina ${H} cm. Kolika je površina valjka? (Koristi π ≈ 3,14.)`,
    answer,
    distractors: [round2(answer / 2), round2(2 * r * PI * H), round2(2 * r * r * PI), round2(answer + PI), round2(answer * 2), round2(r * r * PI * H)],
    explanation: `Površina valjka je P = 2rπ(r + H) = 2 × ${r} × 3,14 × (${r} + ${H}) = ${decimalText(answer)} cm².`,
    steps: ["Zapiši formulu: P = 2rπ(r + H).", `Uvrsti: P = 2 × ${r} × 3,14 × ${r + H} = ${decimalText(answer)} cm².`],
  });
});

const g8CylinderLateral = inputOrChoice("g8CylinderLateral", (rng, format) => {
  const r = rng.int(2, 6);
  const H = rng.int(3, 10);
  const answer = round2(2 * r * PI * H);
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Poluprečnik osnove valjka je ${r} cm, a visina ${H} cm. Kolika je površina omotača valjka? (Koristi π ≈ 3,14.)`,
    answer,
    distractors: [round2(answer * 2), round2(answer / 2), round2(2 * r * PI * (r + H)), round2(r * r * PI), round2(answer + PI), round2(r * r * PI * H)],
    explanation: `Omotač valjka je pravougaonik dimenzija 2rπ i H: M = 2rπH = 2 × ${r} × 3,14 × ${H} = ${decimalText(answer)} cm².`,
    steps: ["Zapiši formulu: M = 2rπH.", `Uvrsti: M = 2 × ${r} × 3,14 × ${H} = ${decimalText(answer)} cm².`],
  });
});

const g8CylinderFacts = poolTemplate("g8CylinderFacts", [
  {
    prompt: "Omotač valjka razvijen u ravan je…",
    answer: "pravougaonik",
    wrong: ["krug", "trougao", "kružni isečak"],
    explanation: "Kada razvijemo omotač valjka, dobijamo pravougaonik dimenzija 2rπ (obim osnove) i H (visina).",
    steps: ["Omotač sečeš po jednoj izvodnici i rasklopiš.", "Dobijaš pravougaonik čija je dužina obim osnove 2rπ, a širina visina H."],
  },
  {
    prompt: "Osni presek valjka je…",
    answer: "pravougaonik stranica 2r i H",
    wrong: ["krug poluprečnika r", "trougao", "kvadrat stranice r"],
    explanation: "Presek valjka ravni koja sadrži osu je pravougaonik dimenzija 2r × H.",
    steps: ["Ravan preseka prolazi kroz osu valjka.", "Presek seče osnove po prečnicima dužine 2r, a visina mu je H."],
  },
  {
    prompt: "Zapremina valjka je…",
    answer: "V = r²πH",
    wrong: ["V = 2rπH", "V = (r²πH) / 3", "V = 2r²π + 2rπH"],
    explanation: "Zapremina valjka je proizvod površine osnove r²π i visine H: V = r²πH.",
    steps: ["Osnova valjka je krug površine B = r²π.", "Zapremina je V = B × H = r²πH."],
  },
  {
    prompt: "Površina valjka je…",
    answer: "P = 2rπ(r + H)",
    wrong: ["P = 2rπH", "P = r²πH", "P = rπ(r + s)"],
    explanation: "Površinu valjka čine dve osnove (2r²π) i omotač (2rπH): P = 2r²π + 2rπH = 2rπ(r + H).",
    steps: ["Dve osnove: 2r²π. Omotač: 2rπH.", "Izvuci zajedničko 2rπ: P = 2rπ(r + H)."],
  },
  {
    prompt: "Koliko osnova ima valjak?",
    answer: "2",
    wrong: ["1", "3", "0"],
    explanation: "Valjak ima dve podudarne kružne osnove (donju i gornju).",
    steps: ["Valjak nastaje obrtanjem pravougaonika.", "Njegove donja i gornja strana su dva podudarna kruga."],
  },
  {
    prompt: "Valjak nastaje obrtanjem…",
    answer: "pravougaonika oko jedne stranice",
    wrong: ["trougla oko katete", "polukruga oko prečnika", "kvadrata oko dijagonale"],
    explanation: "Valjak nastaje obrtanjem pravougaonika oko jedne njegove stranice (ose).",
    steps: ["Zamisli pravougaonik koji se obrće oko stranice.", "Stranica ostaje osa, a suprotna stranica opisuje omotač valjka."],
  },
  {
    prompt: "Omotač valjka računa se kao…",
    answer: "M = 2rπH",
    wrong: ["M = r²πH", "M = 2r²π", "M = rπs"],
    explanation: "Omotač valjka je M = 2rπH (obim osnove puta visina).",
    steps: ["Razvijen omotač je pravougaonik 2rπ × H.", "Zato je M = 2rπ × H."],
  },
  {
    prompt: "Da li je osni presek valjka uvek pravougaonik?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Svaki osni presek valjka je pravougaonik stranica 2r i H.",
    steps: ["Osni presek sadrži prečnike obe osnove.", "Bočne ivice preseka su izvodnice dužine H, normalne na prečnike → pravougaonik."],
  },
  {
    prompt: "Osnove valjka su…",
    answer: "dva podudarna kruga",
    wrong: ["dva kvadrata", "jedan krug", "pravougaonici"],
    explanation: "Osnove valjka su dva podudarna kruga u paralelnim ravnima.",
    steps: ["Valjak ima gornju i donju osnovu.", "Obe su kružnice istog poluprečnika r — podudarni krugovi."],
  },
]);

/* ------------------------------- Kupa -------------------------------- */

const g8ConeVolume = inputOrChoice("g8ConeVolume", (rng, format) => {
  const r = rng.pick([3, 6, 9]);
  const H = rng.int(3, 10);
  const answer = round2((r * r * PI * H) / 3);
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Poluprečnik osnove kupe je ${r} cm, a visina ${H} cm. Kolika je zapremina kupe? (Koristi π ≈ 3,14.)`,
    answer,
    distractors: [round2(answer * 3), round2(answer / 2), round2(r * r * PI * H), round2(2 * r * PI * H), round2(answer + PI), r * r * H],
    explanation: `Zapremina kupe je V = (r²πH) ÷ 3 = (${r * r} × 3,14 × ${H}) ÷ 3 = ${decimalText(answer)} cm³.`,
    steps: ["Zapiši formulu: V = (r² × π × H) ÷ 3.", `Uvrsti: V = (${r * r} × 3,14 × ${H}) ÷ 3 = ${decimalText(answer)} cm³.`],
  });
});

const g8ConeSurface = inputOrChoice("g8ConeSurface", (rng, format) => {
  const r = rng.int(2, 6);
  const s = rng.int(r + 2, 12);
  const answer = round2(r * PI * (r + s));
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Poluprečnik osnove kupe je ${r} cm, a izvodnica ${s} cm. Kolika je površina kupe? (Koristi π ≈ 3,14.)`,
    answer,
    distractors: [round2(answer * 2), round2(answer / 2), round2(r * PI * s), round2(r * r * PI), round2(answer + PI), round2(r * r * PI * s)],
    explanation: `Površina kupe je P = rπ(r + s) = ${r} × 3,14 × (${r} + ${s}) = ${decimalText(answer)} cm².`,
    steps: ["Zapiši formulu: P = rπ(r + s).", `Uvrsti: P = ${r} × 3,14 × ${r + s} = ${decimalText(answer)} cm².`],
  });
});

const g8ConeGeneratrix = inputOrChoice("g8ConeGeneratrix", (rng, format) => {
  const triples: Array<[number, number, number]> = [
    [3, 4, 5],
    [6, 8, 10],
    [5, 12, 13],
    [9, 12, 15],
    [8, 15, 17],
    [4, 3, 5],
  ];
  const [r, H, s] = rng.pick(triples);
  return numberQ(rng, format, {
    prompt: `Poluprečnik osnove kupe je ${r} cm, a visina ${H} cm. Kolika je izvodnica kupe?`,
    answer: s,
    distractors: [r + H, s + 1, s - 1, s + 2, Math.round(s / 2), Math.abs(H - r)],
    explanation: `Izvodnica, visina i poluprečnik osnove obrazuju pravougli trougao: s² = r² + H² = ${r * r} + ${H * H} = ${s * s}, pa je s = √${s * s} = ${s} cm.`,
    steps: ["Zapiši: s² = r² + H².", `s² = ${r}² + ${H}² = ${r * r} + ${H * H} = ${s * s}.`, `s = √${s * s} = ${s} cm.`],
  });
});

const g8ConeFacts = poolTemplate("g8ConeFacts", [
  {
    prompt: "Izvodnica kupe je…",
    answer: "duž koja spaja vrh sa tačkom na kružnici osnove",
    wrong: ["duž koja spaja centar osnove sa vrhom", "prečnik osnove", "najkraća tetiva osnove"],
    explanation: "Izvodnica kupe (s) je duž koja spaja vrh kupe sa bilo kojom tačkom kružnice osnove.",
    steps: ["Vrh kupe je jedna krajnja tačka izvodnice.", "Druga krajnja tačka je na kružnici osnove."],
  },
  {
    prompt: "Osni presek kupe je…",
    answer: "jednakokraki trougao",
    wrong: ["pravougaonik", "krug", "jednakostranični trougao"],
    explanation: "Osni presek kupe je jednakokraki trougao: osnovica je 2r, a kraci su izvodnice s.",
    steps: ["Ravan preseka prolazi kroz osu kupe i vrh.", "Presek seče osnovu po prečniku 2r, a kraci su dve izvodnice s → jednakokraki trougao."],
  },
  {
    prompt: "Omotač kupe razvijen u ravan je…",
    answer: "kružni isečak",
    wrong: ["pravougaonik", "trougao", "krug"],
    explanation: "Razvijen omotač kupe je kružni isečak poluprečnika s (izvodnica).",
    steps: ["Zamisli da isečeš kupu po izvodnici i rasklopiš omotač.", "Dobijaš deo kruga — kružni isečak."],
  },
  {
    prompt: "Zapremina kupe je…",
    answer: "V = (r²πH) / 3",
    wrong: ["V = r²πH", "V = rπH", "V = (r²πH) × 3"],
    explanation: "Zapremina kupe je trećina zapremine valjka sa istom osnovom i visinom: V = (r²πH) / 3.",
    steps: ["Kupa je trećina valjka sa istim poluprečnikom i visinom.", "Zato je V = (r²πH) / 3."],
  },
  {
    prompt: "Površina kupe je…",
    answer: "P = rπ(r + s)",
    wrong: ["P = r²π + 2rπH", "P = r²πH", "P = 2rπ(r + H)"],
    explanation: "Površinu kupe čine osnova (r²π) i omotač (rπs): P = r²π + rπs = rπ(r + s).",
    steps: ["Osnova: r²π. Omotač: rπs.", "Izvuci zajedničko rπ: P = rπ(r + s)."],
  },
  {
    prompt: "Za izvodnicu kupe važi…",
    answer: "s² = r² + H²",
    wrong: ["s² = H² − r²", "s = r + H", "r² = s² + H²"],
    explanation: "Poluprečnik osnove r, visina H i izvodnica s obrazuju pravougli trougao sa hipotenuzom s: s² = r² + H².",
    steps: ["Visina je normalna na osnovu, pa je normalna i na poluprečnik osnove.", "Zato je trougao (r, H, s) pravougli sa hipotenuzom s."],
  },
  {
    prompt: "Omotač kupe računa se kao…",
    answer: "M = rπs",
    wrong: ["M = 2rπH", "M = r²π", "M = rπ(r + s)"],
    explanation: "Omotač kupe je M = rπs (poluprečnik osnove puta π puta izvodnica).",
    steps: ["Razvijen omotač je kružni isečak poluprečnika s i dužine luka 2rπ.", "Površina isečka je (2rπ × s) ÷ 2 = rπs."],
  },
  {
    prompt: "Kupa nastaje obrtanjem…",
    answer: "pravouglog trougla oko katete",
    wrong: ["pravougaonika oko stranice", "polukruga oko prečnika", "kvadrata oko dijagonale"],
    explanation: "Kupa nastaje obrtanjem pravouglog trougla oko jedne njegove katete (ose).",
    steps: ["Zamisli pravougli trougao koji se obrće oko katete.", "Druga kateta opisuje kružnicu osnove, a hipotenuza omotač."],
  },
  {
    prompt: "Da li je osni presek kupe jednakokraki trougao?",
    answer: "Da",
    wrong: ["Ne"],
    count: 2,
    explanation: "Osni presek kupe ima osnovicu 2r i dva jednaka kraka — izvodnice s, pa je jednakokraki trougao.",
    steps: ["Ravan kroz osu seče kupu po trouglu.", "Kraci su izvodnice iste dužine s, pa je trougao jednakokraki."],
  },
]);

/* ------------------------------- Lopta ------------------------------- */

const g8SphereSurface = inputOrChoice("g8SphereSurface", (rng, format) => {
  const r = rng.int(2, 10);
  const answer = round2(4 * r * r * PI);
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Poluprečnik lopte je ${r} cm. Kolika je površina lopte? (Koristi π ≈ 3,14.)`,
    answer,
    distractors: [round2(answer * 2), round2(answer / 2), round2(r * r * PI), round2(2 * r * PI), round2(answer + PI), round2((4 / 3) * r * r * r * PI)],
    explanation: `Površina lopte je P = 4r²π = 4 × ${r}² × 3,14 = ${decimalText(answer)} cm².`,
    steps: ["Zapiši formulu: P = 4r²π.", `Uvrsti: P = 4 × ${r * r} × 3,14 = ${decimalText(answer)} cm².`],
  });
});

const g8SphereVolume = inputOrChoice("g8SphereVolume", (rng, format) => {
  const r = rng.pick([3, 6, 9]);
  const answer = round2((4 / 3) * r * r * r * PI);
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Poluprečnik lopte je ${r} cm. Kolika je zapremina lopte? (Koristi π ≈ 3,14.)`,
    answer,
    distractors: [round2(answer * 2), round2(answer / 2), round2(4 * r * r * PI), round2(answer + PI), round2((2 / 3) * r * r * r * PI), round2(answer + 3.14)],
    explanation: `Zapremina lopte je V = (4/3)r³π = (4/3) × ${r}³ × 3,14 = ${decimalText(answer)} cm³.`,
    steps: ["Zapiši formulu: V = (4/3)r³π.", `Uvrsti: V = (4/3) × ${r * r * r} × 3,14 = ${decimalText(answer)} cm³.`],
  });
});

const g8Hemisphere = inputOrChoice("g8Hemisphere", (rng, format) => {
  const r = rng.pick([3, 6, 9]);
  if (rng.chance(0.5)) {
    const answer = round2(3 * r * r * PI);
    return numberQ(rng, format, {
      kind: "decimal",
      prompt: `Polulopta ima poluprečnik ${r} cm. Kolika je njena površina? (Koristi π ≈ 3,14.)`,
      answer,
      distractors: [round2(2 * r * r * PI), round2(4 * r * r * PI), round2(answer / 2), round2(answer * 2), round2(answer + PI), round2((2 / 3) * r * r * r * PI)],
      explanation: `Površina polulopte je P = 3r²π = 3 × ${r}² × 3,14 = ${decimalText(answer)} cm².`,
      steps: ["Formula za površinu polulopte je P = 3r²π (ravan krug r²π + polovina površine lopte 2r²π).", `Uvrsti: P = 3 × ${r * r} × 3,14 = ${decimalText(answer)} cm².`],
    });
  }
  const answer = round2((2 / 3) * r * r * r * PI);
  return numberQ(rng, format, {
    kind: "decimal",
    prompt: `Polulopta ima poluprečnik ${r} cm. Kolika je njena zapremina? (Koristi π ≈ 3,14.)`,
    answer,
    distractors: [round2(answer * 2), round2(answer / 2), round2(3 * r * r * PI), round2(answer + PI), round2((4 / 3) * r * r * r * PI), round2(answer + 3.14)],
    explanation: `Zapremina polulopte je V = (2/3)r³π = (2/3) × ${r}³ × 3,14 = ${decimalText(answer)} cm³.`,
    steps: ["Polulopta je polovina lopte, pa je V = (1/2) × (4/3)r³π = (2/3)r³π.", `Uvrsti: V = (2/3) × ${r * r * r} × 3,14 = ${decimalText(answer)} cm³.`],
  });
});

const g8SphereFacts = poolTemplate("g8SphereFacts", [
  {
    prompt: "Površina lopte je…",
    answer: "P = 4r²π",
    wrong: ["P = 2r²π", "P = (4/3)r³π", "P = r²π"],
    explanation: "Površina lopte poluprečnika r je P = 4r²π.",
    steps: ["Zapamti formulu za površinu lopte.", "P = 4 × r² × π."],
  },
  {
    prompt: "Zapremina lopte je…",
    answer: "V = (4/3)r³π",
    wrong: ["V = 4r²π", "V = (2/3)r³π", "V = r²πH"],
    explanation: "Zapremina lopte poluprečnika r je V = (4/3)r³π.",
    steps: ["Zapamti formulu za zapreminu lopte.", "V = (4/3) × r³ × π."],
  },
  {
    prompt: "Veliki krug lopte je…",
    answer: "presek lopte ravni koja prolazi kroz centar",
    wrong: ["najmanji krug na površi lopte", "krug koji ne sadrži centar", "osni presek valjka"],
    explanation: "Veliki krug lopte nastaje presekom lopte ravni koja prolazi kroz centar lopte; njegov poluprečnik je r.",
    steps: ["Preseci loptu ravni kroz centar.", "Dobijeni krug ima poluprečnik jednak poluprečniku lopte — to je veliki krug."],
  },
  {
    prompt: "Poluprečnik velikog kruga jednak je…",
    answer: "poluprečniku lopte r",
    wrong: ["prečniku lopte 2r", "poluprečniku r / 2", "visini lopte"],
    explanation: "Veliki krug dobija se presekom kroz centar, pa mu je poluprečnik jednak poluprečniku lopte r.",
    steps: ["Ravan preseka prolazi kroz centar lopte.", "Rastojanje od centra do svake tačke tog kruga je r."],
  },
  {
    prompt: "Površina velikog kruga lopte je…",
    answer: "r²π",
    wrong: ["4r²π", "2r²π", "(4/3)r³π"],
    explanation: "Veliki krug je krug poluprečnika r, pa mu je površina r²π.",
    steps: ["Poluprečnik velikog kruga je r.", "Površina kruga je r²π."],
  },
  {
    prompt: "Lopta nastaje obrtanjem…",
    answer: "polukruga oko svog prečnika",
    wrong: ["pravouglog trougla oko katete", "pravougaonika oko stranice", "kruga oko tetive"],
    explanation: "Lopta nastaje obrtanjem polukruga oko njegovog prečnika (ose).",
    steps: ["Zamisli polukrug koji se obrće oko svog prečnika.", "Prečnik je osa, a polukrug opisuje loptu."],
  },
  {
    prompt: "Površina polulopte je…",
    answer: "3r²π",
    wrong: ["2r²π", "4r²π", "r²π"],
    explanation: "Površinu polulopte čine ravan krug (r²π) i polovina površine lopte (2r²π): ukupno 3r²π.",
    steps: ["Ravni deo (osnova polulopte): r²π.", "Zakrivljeni deo: polovina od 4r²π = 2r²π, pa je ukupno r²π + 2r²π = 3r²π."],
  },
  {
    prompt: "Zapremina polulopte je…",
    answer: "(2/3)r³π",
    wrong: ["(4/3)r³π", "(1/3)r³π", "2r²π"],
    explanation: "Polulopta je polovina lopte, pa je V = (1/2) × (4/3)r³π = (2/3)r³π.",
    steps: ["Zapremina lopte je (4/3)r³π.", "Podeli sa 2: (2/3)r³π."],
  },
  {
    prompt: "Koliko poluprečnika ima prečnik lopte?",
    answer: "2",
    wrong: ["1", "3", "4"],
    explanation: "Prečnik lopte je dva puta veći od poluprečnika: d = 2r.",
    steps: ["Centar deli prečnik na dva jednaka dela.", "Svaki deo je poluprečnik → prečnik ima 2 poluprečnika."],
  },
]);

export const grade8Templates: GradivoQuizTemplate[] = [
  g8SimilarityScale,
  g8Tales,
  g8SimilarTrianglesSide,
  g8SimilarityFacts,
  g8EuclidLeg,
  g8EuclidHeight,
  g8EuclidProjection,
  g8EuclidFacts,
  g8LinearEquationBrackets,
  g8LinearEquationFractions,
  g8LinearEquationAbs,
  g8LinearEquationWord,
  g8LinearInequality,
  g8IntervalNotation,
  g8DoubleInequality,
  g8FunctionValue,
  g8FunctionZero,
  g8FunctionSign,
  g8FunctionFacts,
  g8SystemChoice,
  g8SystemElimination,
  g8SystemXInput,
  g8SystemWord,
  g8SystemSolutionCount,
  g8SystemWordProblem,
  g8PrismVolume,
  g8PrismSurface,
  g8PrismLateral,
  g8PrismFacts,
  g8PyramidVolume,
  g8PyramidLateral,
  g8PyramidApothem,
  g8PyramidFacts,
  g8CylinderVolume,
  g8CylinderSurface,
  g8CylinderLateral,
  g8CylinderFacts,
  g8ConeVolume,
  g8ConeSurface,
  g8ConeGeneratrix,
  g8ConeFacts,
  g8SphereSurface,
  g8SphereVolume,
  g8Hemisphere,
  g8SphereFacts,
];
