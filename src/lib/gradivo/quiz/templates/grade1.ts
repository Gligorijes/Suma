import {
  capitalize,
  choiceQ,
  fixedChoiceQ,
  inputOrChoice,
  numberQ,
  poolTemplate,
  quizTemplate,
  srPlural,
} from "../helpers";
import type { GradivoPoolItem, GradivoQuizTemplate } from "../types";

/* ------------------------------------------------------------------ */
/* 1. razred — prostor, skupovi, linije, tela, brojevi do 100, mere   */
/* ------------------------------------------------------------------ */

/* ---------------------------- Prostor ----------------------------- */

const RELATION_WHY: Record<string, string> = {
  ispred: "„Ispred“ znači na prednjoj strani, bliže onome koji gleda.",
  iza: "„Iza“ znači sa zadnje strane, dalje od onoga koji gleda.",
  iznad: "„Iznad“ znači na višem mestu, iznad predmeta.",
  ispod: "„Ispod“ znači na nižem mestu, pod predmetom.",
  na: "„Na“ znači da se nešto nalazi odozgo na predmetu.",
  u: "„U“ znači unutar nečega.",
  pored: "„Pored“ znači odmah uz nešto.",
  levo: "„Levo od“ znači na levu stranu od predmeta.",
  desno: "„Desno od“ znači na desnu stranu od predmeta.",
};

function spatialItem(prompt: string, answer: string, wrong: string[]): GradivoPoolItem {
  const relation = answer.split(" ")[0];
  return {
    prompt,
    answer,
    wrong,
    explanation: `Tačan odgovor je „${answer}“. ${RELATION_WHY[relation] ?? "Položaj opisujemo u odnosu na drugi predmet."}`,
    steps: [
      "Pažljivo pročitaj gde se predmet nalazi u rečenici.",
      `U rečenici piše da je ${answer}, pa je tačan odgovor: ${answer}.`,
    ],
  };
}

const g1Spatial = poolTemplate("g1Spatial", [
  spatialItem("Knjiga je na polici. Gde je knjiga?", "na polici", ["ispod police", "iza police", "u polici"]),
  spatialItem("Mačka spava ispod kreveta. Gde je mačka?", "ispod kreveta", ["na krevetu", "iznad kreveta", "iza kreveta"]),
  spatialItem("Marko stoji iza vrata. Gde stoji Marko?", "iza vrata", ["ispred vrata", "na vratima", "iznad vrata"]),
  spatialItem("Ana sedi ispred televizora. Gde sedi Ana?", "ispred televizora", ["iza televizora", "na televizoru", "iznad televizora"]),
  spatialItem("Olovka je u pernici. Gde je olovka?", "u pernici", ["na pernici", "ispod pernice", "iza pernice"]),
  spatialItem("Slika visi iznad kauča. Gde visi slika?", "iznad kauča", ["ispod kauča", "na kauču", "iza kauča"]),
  spatialItem("Bicikl je pored drveta. Gde je bicikl?", "pored drveta", ["na drvetu", "u drvetu", "iznad drveta"]),
  spatialItem("Pas leži levo od kućice. Gde leži pas?", "levo od kućice", ["desno od kućice", "u kućici", "na kućici"]),
  spatialItem("Cveće raste ispred kuće. Gde raste cveće?", "ispred kuće", ["iza kuće", "na kući", "ispod kuće"]),
  spatialItem("Jabuka je u korpi. Gde je jabuka?", "u korpi", ["na korpi", "ispod korpe", "iza korpe"]),
  spatialItem("Sat visi na zidu. Gde visi sat?", "na zidu", ["u zidu", "ispod zida", "iza zida"]),
  spatialItem("Tigar je u kavezu. Gde je tigar?", "u kavezu", ["na kavezu", "ispod kaveza", "iza kaveza"]),
]);

const HEIGHT_NAMES = [
  "Marko",
  "Ana",
  "Luka",
  "Mia",
  "Petar",
  "Sofija",
  "Jovan",
  "Iva",
  "Nikola",
  "Lena",
  "Ognjen",
  "Maša",
];

const g1HeightChain = quizTemplate("g1HeightChain", ["choice"], (rng) => {
  const [first, second, third] = rng.shuffle(HEIGHT_NAMES).slice(0, 3);
  const which = rng.pick(["najviši", "najniži", "srednji"] as const);
  const answer = which === "najviši" ? first : which === "najniži" ? third : second;
  return choiceQ(rng, {
    prompt: `${first} je viši od ${second}, a ${second} je viši od ${third}. Ko je ${which}?`,
    answer,
    distractors: [first, second, third].filter((name) => name !== answer),
    count: 3,
    explanation: `Poređujemo po visini: ${first} > ${second} > ${third}. Zato je ${answer} ${which}.`,
    steps: [
      `Zapiši poređenje od najvišeg ka najnižem: ${first} > ${second} > ${third}.`,
      `Sa tog spiska pročitaj ko je ${which}: ${answer}.`,
    ],
  });
});

/* ---------------------------- Skupovi ----------------------------- */

const g1SetMembership = quizTemplate("g1SetMembership", ["choice"], (rng) => {
  const pool = Array.from({ length: 9 }, (_, i) => i + 1);
  const A = rng.shuffle(pool).slice(0, rng.int(3, 4)).sort((x, y) => x - y);
  const member = rng.chance(0.5);
  let x: number;
  if (member) {
    x = rng.pick(A);
  } else {
    const outside = pool.filter((value) => !A.includes(value));
    x = rng.pick(outside);
  }
  const yes = `${x} ∈ A`;
  const no = `${x} ∉ A`;
  return choiceQ(rng, {
    prompt: `Skup A = {${A.join(", ")}}. Šta važi za broj ${x}?`,
    answer: member ? yes : no,
    distractors: [member ? no : yes],
    count: 2,
    explanation: "Znak ∈ znači „pripada skupu“, a znak ∉ znači „ne pripada skupu“.",
    steps: [
      `Skup A sadrži brojeve ${A.join(", ")}.`,
      member
        ? `Broj ${x} je među njima, pa pišemo ${x} ∈ A.`
        : `Broj ${x} nije među njima, pa pišemo ${x} ∉ A.`,
    ],
  });
});

const g1Subset = quizTemplate("g1Subset", ["choice"], (rng) => {
  const pool = rng.shuffle(Array.from({ length: 9 }, (_, i) => i + 1));
  const sizeA = rng.int(3, 5);
  const A = pool.slice(0, sizeA).sort((x, y) => x - y);
  const outsidePool = pool.slice(sizeA);
  const isSubset = rng.chance(0.5);
  let B: number[];
  let outsider: number | null = null;
  if (isSubset) {
    B = rng.shuffle(A).slice(0, rng.int(1, Math.min(3, A.length))).sort((x, y) => x - y);
  } else {
    const take = rng.shuffle(A).slice(0, rng.int(2, 3));
    outsider = rng.pick(outsidePool);
    B = [...take, outsider].sort((x, y) => x - y);
  }
  const answer = isSubset ? "Da" : "Ne";
  return choiceQ(rng, {
    prompt: `Skup A = {${A.join(", ")}}, skup B = {${B.join(", ")}}. Da li je skup B podskup skupa A?`,
    answer,
    distractors: [isSubset ? "Ne" : "Da"],
    count: 2,
    explanation:
      "Skup B je podskup skupa A ako se svaki element skupa B nalazi i u skupu A.",
    steps: isSubset
      ? [
          "Podskup znači da je svaki element skupa B ujedno i element skupa A.",
          `Svi elementi skupa B (${B.join(", ")}) nalaze se u skupu A, pa pišemo B ⊆ A.`,
        ]
      : [
          "Podskup znači da je svaki element skupa B ujedno i element skupa A.",
          `Element ${outsider} je u skupu B, ali nije u skupu A, pa B nije podskup skupa A.`,
        ],
  });
});

const g1SetCount = inputOrChoice("g1SetCount", (rng, format) => {
  const pool = rng.shuffle(Array.from({ length: 9 }, (_, i) => i + 1));
  const elements = pool.slice(0, rng.int(3, 6)).sort((x, y) => x - y);
  const answer = elements.length;
  return numberQ(rng, format, {
    prompt: `Koliko elemenata ima skup {${elements.join(", ")}}?`,
    answer,
    distractors: [answer + 1, answer - 1, answer + 2],
    explanation: "Elemente skupa prebrojavamo jedan po jedan; svaki broj u zagradi je jedan element.",
    steps: [
      `Prebroj sve brojeve u zagradi: ${elements.join(", ")}.`,
      `Skup ima ${answer} ${srPlural(answer, "element", "elementa", "elemenata")}.`,
    ],
  });
});

/* --------------------- Linije, figure i tela ---------------------- */

const g1Lines = poolTemplate("g1Lines", [
  {
    prompt: "Kako se zove najkraći put između dve tačke?",
    answer: "duž",
    wrong: ["prava linija", "kriva linija", "poluprava"],
    explanation: "Duž je deo prave između dve tačke i upravo je to najkraći put između njih.",
    steps: ["Seti se da prava nema krajeve, a duž ima dva kraja.", "Najkraći put između dve tačke zove se duž."],
  },
  {
    prompt: "Kako se zove linija koja se ne krivi i nema ni početak ni kraj?",
    answer: "prava linija",
    wrong: ["kriva linija", "duž", "izlomljena linija"],
    explanation: "Prava linija je ravna i produžava se u nedogled na obe strane.",
    steps: ["Prava je uvek ravna — ne krivi se.", "Nema krajeve, pa se nastavlja beskonačno."],
  },
  {
    prompt: "Kako se zove linija koja se sastoji od više duži koje se spajaju?",
    answer: "izlomljena linija",
    wrong: ["prava linija", "kriva linija", "krug"],
    explanation: "Izlomljena linija nastaje spajanjem više duži koje menjaju pravac.",
    steps: ["Zamisli liniju koja ide pravo, pa skrene, pa opet pravo.", "Takva linija se zove izlomljena."],
  },
  {
    prompt: "Kako se zove linija koja stalno menja pravac?",
    answer: "kriva linija",
    wrong: ["prava linija", "duž", "izlomljena linija"],
    explanation: "Kriva linija se zaobljava i stalno menja pravac.",
    steps: ["Prava linija se ne krivi, a izlomljena se sastoji od pravih duži.", "Linija koja se zaobljava je kriva linija."],
  },
  {
    prompt: "Šta ima samo položaj, a nema ni dužinu ni širinu?",
    answer: "tačka",
    wrong: ["duž", "prava", "krug"],
    explanation: "Tačka je najmanji geometrijski pojam — obeležava samo mesto u prostoru.",
    steps: ["Duž ima dužinu, a krug površinu.", "Ono što ima samo položaj je tačka."],
  },
  {
    prompt: "Kako se zove linija čiji se krajevi spajaju?",
    answer: "zatvorena linija",
    wrong: ["otvorena linija", "duž", "prava linija"],
    explanation: "Ako krajeve linije spojimo, dobijamo zatvorenu liniju.",
    steps: ["Otvorena linija ima slobodne krajeve.", "Kada se krajevi spoje, linija je zatvorena."],
  },
  {
    prompt: "Kako se zove linija čiji se krajevi ne spajaju?",
    answer: "otvorena linija",
    wrong: ["zatvorena linija", "krug", "kvadrat"],
    explanation: "Kod otvorene linije krajevi nisu spojeni.",
    steps: ["Zatvorena linija nema slobodne krajeve.", "Linija čiji se krajevi ne spajaju je otvorena."],
  },
  {
    prompt: "Koliko krajeva ima duž?",
    answer: "2",
    wrong: ["1", "3", "0"],
    explanation: "Duž je ograničena sa dve tačke, pa ima dva kraja.",
    steps: ["Duž AB ima tačku A na jednom kraju i tačku B na drugom.", "Zato duž ima 2 kraja."],
  },
]);

const g1Shapes = poolTemplate("g1Shapes", [
  {
    prompt: "Koja figura je okrugla i nema stranice?",
    answer: "krug",
    wrong: ["kvadrat", "trougao", "pravougaonik"],
    explanation: "Krug je okrugla figura bez stranica i temena.",
    steps: ["Kvadrat, trougao i pravougaonik imaju stranice.", "Figura bez stranica je krug."],
  },
  {
    prompt: "Koja figura ima 3 stranice?",
    answer: "trougao",
    wrong: ["kvadrat", "pravougaonik", "krug"],
    explanation: "Trougao ima tri stranice i tri temena.",
    steps: ["Predznanje: „trougao“ znači figura sa tri ugla.", "Zato trougao ima 3 stranice."],
  },
  {
    prompt: "Koja figura ima 4 jednake stranice?",
    answer: "kvadrat",
    wrong: ["pravougaonik", "trougao", "krug"],
    explanation: "Kvadrat ima četiri stranice i sve četiri su jednake dužine.",
    steps: ["Pravougaonik ima 4 stranice, ali nisu sve jednake.", "Figura sa 4 jednake stranice je kvadrat."],
  },
  {
    prompt: "Koja figura ima 4 stranice, ali samo naspramne jednake?",
    answer: "pravougaonik",
    wrong: ["kvadrat", "trougao", "krug"],
    explanation: "Kod pravougaonika su naspramne stranice jednake, a susedne mogu biti različite.",
    steps: ["Kvadrat ima sve 4 stranice jednake.", "Ako su jednake samo naspramne stranice, figura je pravougaonik."],
  },
  {
    prompt: "Koliko stranica ima trougao?",
    answer: "3",
    wrong: ["4", "2", "5"],
    explanation: "Trougao ima tri stranice.",
    steps: ["Oblik trougla ima tri prave duži.", "Zato trougao ima 3 stranice."],
  },
  {
    prompt: "Koliko stranica ima kvadrat?",
    answer: "4",
    wrong: ["3", "5", "6"],
    explanation: "Kvadrat ima četiri jednake stranice.",
    steps: ["Kvadrat je četvorougao.", "Zato ima 4 stranice."],
  },
  {
    prompt: "Koliko stranica ima pravougaonik?",
    answer: "4",
    wrong: ["3", "5", "6"],
    explanation: "Pravougaonik je četvorougao, pa ima četiri stranice.",
    steps: ["Naspramne stranice pravougaonika su jednake.", "Ukupno ima 4 stranice."],
  },
  {
    prompt: "Koja figura nema ni stranice ni temena?",
    answer: "krug",
    wrong: ["kvadrat", "trougao", "pravougaonik"],
    explanation: "Krug je zaobljen, pa nema stranice ni temena.",
    steps: ["Sve figure sa pravim dužima imaju stranice i temena.", "Krug je zaobljen, pa nema ni stranice ni temena."],
  },
]);

/* ------------------------ Geometrijska tela ----------------------- */

const SOLID_BODIES = ["lopta", "valjak", "kupa", "kocka", "kvadar"];

const g1Solids = poolTemplate(
  "g1Solids",
  [
    { acc: "fudbalsku loptu", name: "lopta", body: "lopta" },
    { acc: "limenku", name: "limenka", body: "valjak" },
    { acc: "sladoled u kornetu", name: "sladoled u kornetu", body: "kupa" },
    { acc: "kockicu za igru", name: "kockica za igru", body: "kocka" },
    { acc: "ciglu", name: "cigla", body: "kvadar" },
    { acc: "konzervu", name: "konzerva", body: "valjak" },
    { acc: "akvarijum", name: "akvarijum", body: "kvadar" },
    { acc: "tenisku loptu", name: "teniska lopta", body: "lopta" },
    { acc: "kocku šećera", name: "kocka šećera", body: "kocka" },
    { acc: "kornet za sladoled", name: "kornet za sladoled", body: "kupa" },
  ].map(({ acc, name, body }) => ({
    prompt: `Koje geometrijsko telo liči na ${acc}?`,
    answer: body,
    wrong: SOLID_BODIES.filter((item) => item !== body),
    explanation: `Predmet (${name}) ima oblik geometrijskog tela koje zovemo ${body}.`,
    steps: [
      "Priseti se kako izgledaju lopta, valjak, kupa, kocka i kvadar.",
      `Oblik predmeta „${name}“ odgovara telu ${body}.`,
    ],
  })),
);

const FLAT_FIGURES = ["krug", "trougao", "kvadrat", "pravougaonik"];
const SOLID_FIGURES = ["lopta", "valjak", "kupa", "kocka", "kvadar"];

const g1FlatOrSolid = poolTemplate("g1FlatOrSolid", [
  ...FLAT_FIGURES.map((name) => ({
    prompt: `Da li je ${name} ravna figura ili telo?`,
    answer: "Ravna figura",
    wrong: ["Telo"],
    count: 2,
    explanation: `${capitalize(name)} je ravna figura: ima površinu, ali ne zauzima prostor kao telo.`,
    steps: [`${capitalize(name)} pripada ravnim figurama.`, "Zato je tačan odgovor: Ravna figura."],
  })),
  ...SOLID_FIGURES.map((name) => ({
    prompt: `Da li je ${name} ravna figura ili telo?`,
    answer: "Telo",
    wrong: ["Ravna figura"],
    count: 2,
    explanation: `${capitalize(name)} je geometrijsko telo: zauzima prostor i ima zapreminu.`,
    steps: [`${capitalize(name)} pripada geometrijskim telima.`, "Zato je tačan odgovor: Telo."],
  })),
]);

/* ------------------------- Brojevi do 10 -------------------------- */

const g1CompareTo10 = quizTemplate("g1CompareTo10", ["choice"], (rng) => {
  const a = rng.int(0, 10);
  const b = rng.chance(0.18) ? a : rng.int(0, 10);
  const symbol = a < b ? "<" : a > b ? ">" : "=";
  return fixedChoiceQ({
    prompt: `Koji znak treba da stoji na mestu ?: ${a} ? ${b}`,
    answer: symbol,
    options: ["<", ">", "="],
    explanation: `Broj ${a} je ${a < b ? "manji" : a > b ? "veći" : "jednak"} od broja ${b}, pa pišemo ${a} ${symbol} ${b}.`,
    steps: [
      `Uporedi brojeve ${a} i ${b} na brojevnoj polupravoj.`,
      `Manji broj je levo, veći desno: ${a} ${symbol} ${b}.`,
    ],
  });
});

const g1Neighbor = inputOrChoice("g1Neighbor", (rng, format) => {
  const isBefore = rng.chance(0.5);
  const n = isBefore ? rng.int(1, 10) : rng.int(0, 9);
  const answer = isBefore ? n - 1 : n + 1;
  const word = isBefore ? "ispred" : "iza";
  const other = isBefore ? n + 1 : n - 1;
  return numberQ(rng, format, {
    prompt: `Koji broj je odmah ${word} broja ${n}?`,
    answer,
    distractors: [other, answer + 2, answer - 2, n],
    explanation: `Broj odmah ${word} broja ${n} je ${answer}. Na brojevnoj polupravoj on je odmah pored broja ${n}.`,
    steps: [
      isBefore
        ? `Broj ispred broja ${n} je za 1 manji: ${n} − 1 = ${answer}.`
        : `Broj iza broja ${n} je za 1 veći: ${n} + 1 = ${answer}.`,
      `Zato je odgovor ${answer}.`,
    ],
  });
});

const ORDINAL_WORDS = [
  "prvi",
  "drugi",
  "treći",
  "četvrti",
  "peti",
  "šesti",
  "sedmi",
  "osmi",
  "deveti",
  "deseti",
];

const g1Ordinal = quizTemplate("g1Ordinal", ["choice"], (rng) => {
  const n = rng.int(1, 10);
  const answer = ORDINAL_WORDS[n - 1];
  return choiceQ(rng, {
    prompt: `Koji je po redu broj ${n} u nizu 1, 2, 3, 4, 5, 6, 7, 8, 9, 10?`,
    answer,
    distractors: ORDINAL_WORDS.filter((word) => word !== answer),
    explanation: `Redni broj ${n} piše se rečima „${answer}“.`,
    steps: [
      "Redom brojimo: 1 — prvi, 2 — drugi, 3 — treći, 4 — četvrti, 5 — peti…",
      `Broj ${n} je ${answer} po redu.`,
    ],
  });
});

const g1NumberSequence = inputOrChoice("g1NumberSequence", (rng, format) => {
  const length = rng.int(4, 5);
  const start = rng.int(1, 11 - length);
  const values = Array.from({ length }, (_, i) => start + i);
  const missingIndex = rng.int(1, length - 2);
  const answer = values[missingIndex];
  const shown = values.map((value, index) => (index === missingIndex ? "?" : String(value))).join(", ");
  return numberQ(rng, format, {
    prompt: `Koji broj nedostaje u nizu: ${shown}?`,
    answer,
    distractors: [answer + 1, answer - 1, answer + 2, values[length - 1] + 1],
    explanation: "Brojevi u nizu se povećavaju za 1, pa nedostaje broj koji je između svojih suseda.",
    steps: [
      "Posmatraj brojeve pre i posle znaka pitanja.",
      `Brojevi se povećavaju za 1: ${values.join(", ")}. Zato nedostaje ${answer}.`,
    ],
  });
});

/* ------------------ Sabiranje i oduzimanje do 10 ------------------ */

const g1AddSubTo10 = inputOrChoice("g1AddSubTo10", (rng, format) => {
  const addition = rng.chance(0.5);
  if (addition) {
    const a = rng.int(1, 9);
    const b = rng.int(1, 10 - a);
    const answer = a + b;
    return numberQ(rng, format, {
      prompt: `Koliko je ${a} + ${b}?`,
      answer,
      distractors: [answer + 1, answer - 1, answer + 2, Math.abs(a - b), answer + 3],
      explanation: `Od broja ${a} nastavi da brojiš još ${b} mesta i stižeš do ${answer}.`,
      steps: [`Pođi od broja ${a}.`, `Dodaj ${b} jedan po jedan: ${a} + ${b} = ${answer}.`],
    });
  }
  const a = rng.int(2, 10);
  const b = rng.int(1, a - 1);
  const answer = a - b;
  return numberQ(rng, format, {
    prompt: `Koliko je ${a} − ${b}?`,
    answer,
    distractors: [answer + 1, answer + 2, answer - 1, a + b, Math.abs(answer - 2)],
    explanation: `Od broja ${a} oduzmi ${b} tako što ćeš brojati unazad ${b} mesta: dobijaš ${answer}.`,
    steps: [`Pođi od broja ${a}.`, `Broji unazad ${b} mesta: ${a} − ${b} = ${answer}.`],
  });
});

const g1MakeTen = inputOrChoice("g1MakeTen", (rng, format) => {
  const a = rng.int(1, 9);
  const answer = 10 - a;
  return numberQ(rng, format, {
    prompt: `Koliko treba dodati broju ${a} da bi dobio 10?`,
    answer,
    distractors: [a, answer + 1, answer - 1, 10 + a, Math.max(0, answer - 2)],
    explanation: `Brojevi ${a} i ${answer} su dopuna do 10: ${a} + ${answer} = 10.`,
    steps: [
      `Računamo koliko nedostaje do 10: 10 − ${a} = ${answer}.`,
      `Provera: ${a} + ${answer} = 10.`,
    ],
  });
});

/* ------------------------- Brojevi do 20 -------------------------- */

function makeTensTemplate(id: string, max: number): GradivoQuizTemplate {
  return inputOrChoice(id, (rng, format) => {
    const mode = rng.int(0, 2);
    if (mode === 0) {
      const n = rng.int(10, max);
      const tens = Math.floor(n / 10);
      return numberQ(rng, format, {
        prompt: `Koliko desetica ima broj ${n}?`,
        answer: tens,
        distractors: [n % 10, tens + 1, tens - 1, n],
        explanation: `Broj ${n} = ${tens} ${srPlural(tens, "desetica", "desetice", "desetica")} + ${n % 10} ${srPlural(n % 10, "jedinica", "jedinice", "jedinica")}.`,
        steps: [
          `Napiši broj ${n} kao zbir desetica i jedinica.`,
          `Desetica ima ${tens}, a jedinica ${n % 10}.`,
        ],
      });
    }
    if (mode === 1) {
      const n = rng.int(10, max);
      const tens = Math.floor(n / 10);
      const ones = n % 10;
      const answer = ones;
      const prefix = rng.chance(0.5) ? `Koliko jedinica ima broj ${n}?` : `${n} = ${tens} ${srPlural(tens, "desetica", "desetice", "desetica")} + ? jedinica. Koliko jedinica nedostaje?`;
      return numberQ(rng, format, {
        prompt: prefix,
        answer,
        distractors: [tens, ones + 1, ones - 1, n - tens],
        explanation: `Broj ${n} = ${tens} desetica + ${ones} jedinica, pa jedinica ima ${ones}.`,
        steps: [
          `Rastavi ${n} na desetice i jedinice: ${n} = ${tens * 10} + ${ones}.`,
          `Broj jedinica je ${ones}.`,
        ],
      });
    }
    const tens = rng.int(1, Math.floor(max / 10));
    const maxOnes = Math.min(9, max - tens * 10);
    const ones = rng.int(0, maxOnes);
    const answer = tens * 10 + ones;
    return numberQ(rng, format, {
      prompt: `Koji broj ima ${tens} ${srPlural(tens, "deseticu", "desetice", "desetica")} i ${ones} ${srPlural(ones, "jedinicu", "jedinice", "jedinica")}?`,
      answer,
      distractors: [ones * 10 + tens, answer + 10, answer - 10, tens + ones],
      explanation: `${tens} ${srPlural(tens, "desetica", "desetice", "desetica")} je ${tens * 10}, a ${ones} ${srPlural(ones, "jedinica", "jedinice", "jedinica")} je ${ones}. Zajedno: ${answer}.`,
      steps: [`Izračunaj desetice: ${tens} × 10 = ${tens * 10}.`, `Dodaj jedinice: ${tens * 10} + ${ones} = ${answer}.`],
    });
  });
}

const g1TensAndOnes20 = makeTensTemplate("g1TensAndOnes20", 20);
const g1TensAndOnes100 = makeTensTemplate("g1TensAndOnes100", 99);

const g1AddSubTo20 = inputOrChoice("g1AddSubTo20", (rng, format) => {
  const addition = rng.chance(0.5);
  if (addition) {
    const a = rng.int(6, 9);
    const b = rng.int(11 - a, 9);
    const answer = a + b;
    const first = 10 - a;
    const second = b - first;
    return numberQ(rng, format, {
      prompt: `Koliko je ${a} + ${b}?`,
      answer,
      distractors: [answer + 1, answer - 1, answer + 10, first + b, answer - 2],
      explanation: `Prelazak preko desetice: dopuni ${a} do 10 sa ${first}, a od ${b} ostaje ${second}. Zato je ${a} + ${b} = 10 + ${second} = ${answer}.`,
      steps: [
        `Dopuni ${a} do 10: ${a} + ${first} = 10.`,
        `Rastavi ${b} na ${first} + ${second}.`,
        `10 + ${second} = ${answer}.`,
      ],
    });
  }
  const a = rng.int(11, 18);
  const b = rng.int(a - 9, 9);
  const answer = a - b;
  const first = a - 10;
  const second = b - first;
  return numberQ(rng, format, {
    prompt: `Koliko je ${a} − ${b}?`,
    answer,
    distractors: [answer + 1, answer - 1, answer + 10, a + b - 10, answer + 2],
    explanation: `Prelazak preko desetice: prvo oduzmi ${first} da dođeš do 10, a onda još ${second}. Zato je ${a} − ${b} = 10 − ${second} = ${answer}.`,
    steps: [
      `Oduzmi ${first} da dođeš do 10: ${a} − ${first} = 10.`,
      `Rastavi ${b} na ${first} + ${second}.`,
      `10 − ${second} = ${answer}.`,
    ],
  });
});

/* ------------------------- Brojevi do 100 ------------------------- */

const g1CompareTo100 = quizTemplate("g1CompareTo100", ["choice"], (rng) => {
  const a = rng.int(10, 99);
  const b = rng.chance(0.15) ? a : rng.int(10, 99);
  const symbol = a < b ? "<" : a > b ? ">" : "=";
  return fixedChoiceQ({
    prompt: `Koji znak treba da stoji na mestu ?: ${a} ? ${b}`,
    answer: symbol,
    options: ["<", ">", "="],
    explanation: `Prvo uporedi desetice, a ako su jednake uporedi jedinice: ${a} ${symbol} ${b}.`,
    steps: [
      `Desetice broja ${a} su ${Math.floor(a / 10)}, a broja ${b} su ${Math.floor(b / 10)}.`,
      `Ako su desetice jednake, uporedi jedinice. Zato je ${a} ${symbol} ${b}.`,
    ],
  });
});

const g1AddSubTens = inputOrChoice("g1AddSubTens", (rng, format) => {
  const addition = rng.chance(0.5);
  if (addition) {
    const x = rng.int(1, 8);
    const y = rng.int(1, 10 - x);
    const a = x * 10;
    const b = y * 10;
    const answer = (x + y) * 10;
    return numberQ(rng, format, {
      prompt: `Koliko je ${a} + ${b}?`,
      answer,
      distractors: [answer + 10, answer - 10, answer + 20, x * 10 + y, x * 100],
      explanation: `Saberi desetice: ${x} desetica + ${y} desetica = ${x + y} desetica = ${answer}.`,
      steps: [`${a} je ${x} desetica, a ${b} je ${y} desetica.`, `${x} + ${y} = ${x + y}, pa je zbir ${x + y} desetica, odnosno ${answer}.`],
    });
  }
  const x = rng.int(2, 9);
  const y = rng.int(1, x - 1);
  const a = x * 10;
  const b = y * 10;
  const answer = (x - y) * 10;
  return numberQ(rng, format, {
    prompt: `Koliko je ${a} − ${b}?`,
    answer,
    distractors: [answer + 10, answer - 10, answer + 20, x * 10 + y, answer - 5],
    explanation: `Oduzmi desetice: ${x} desetica − ${y} desetica = ${x - y} desetica = ${answer}.`,
    steps: [`${a} je ${x} desetica, a ${b} je ${y} desetica.`, `${x} − ${y} = ${x - y}, pa je razlika ${x - y} desetica, odnosno ${answer}.`],
  });
});

const g1TwoDigitOnes = inputOrChoice("g1TwoDigitOnes", (rng, format) => {
  const tens = rng.int(1, 9);
  const addition = rng.chance(0.5);
  if (addition) {
    const ones = rng.int(1, 8);
    const b = rng.int(1, 9 - ones);
    const a = tens * 10 + ones;
    const answer = a + b;
    return numberQ(rng, format, {
      prompt: `Koliko je ${a} + ${b}?`,
      answer,
      distractors: [answer + 1, answer - 1, answer + 10, a + b + 2, a - b],
      explanation: `Saberi samo jedinice: ${ones} + ${b} = ${ones + b}, a desetica ostaje ${tens}. Zato je ${a} + ${b} = ${answer}.`,
      steps: [`Rastavi ${a} = ${tens * 10} + ${ones}.`, `Saberi jedinice: ${ones} + ${b} = ${ones + b}.`, `${tens * 10} + ${ones + b} = ${answer}.`],
    });
  }
  const ones = rng.int(2, 9);
  const b = rng.int(1, ones - 1);
  const a = tens * 10 + ones;
  const answer = a - b;
  return numberQ(rng, format, {
    prompt: `Koliko je ${a} − ${b}?`,
    answer,
    distractors: [answer + 1, answer - 1, answer + 10, a + b, answer - 10],
    explanation: `Oduzmi samo jedinice: ${ones} − ${b} = ${ones - b}, a desetica ostaje ${tens}. Zato je ${a} − ${b} = ${answer}.`,
    steps: [`Rastavi ${a} = ${tens * 10} + ${ones}.`, `Oduzmi jedinice: ${ones} − ${b} = ${ones - b}.`, `${tens * 10} + ${ones - b} = ${answer}.`],
  });
});

/* ------------------------- Dužina i novac ------------------------- */

interface LengthUnit {
  nom: string;
  few: string;
  many: string;
  genPl: string;
}

const LENGTH_UNITS: Record<"m" | "dm" | "cm", LengthUnit> = {
  m: { nom: "metar", few: "metra", many: "metara", genPl: "metara" },
  dm: { nom: "decimetar", few: "decimetra", many: "decimetara", genPl: "decimetara" },
  cm: { nom: "centimetar", few: "centimetra", many: "centimetara", genPl: "centimetara" },
};

const LENGTH_FACTS: Array<{ big: "m" | "dm"; small: "dm" | "cm" }> = [
  { big: "m", small: "dm" },
  { big: "dm", small: "cm" },
  { big: "m", small: "cm" },
];

const LENGTH_FACTOR: Record<string, number> = { "m:dm": 10, "dm:cm": 10, "m:cm": 100 };

const g1LengthConvert = inputOrChoice("g1LengthConvert", (rng, format) => {
  const fact = rng.pick(LENGTH_FACTS);
  const factor = LENGTH_FACTOR[`${fact.big}:${fact.small}`];
  const big = LENGTH_UNITS[fact.big];
  const small = LENGTH_UNITS[fact.small];
  const n = rng.int(2, 9);
  const forward = rng.chance(0.65);
  if (forward) {
    const answer = n * factor;
    return numberQ(rng, format, {
      prompt: `Koliko ${small.genPl} ima ${n} ${srPlural(n, big.nom, big.few, big.many)}?`,
      answer,
      distractors: [n * (factor === 100 ? 10 : 100), answer + factor, answer - factor, n + factor, answer + 10],
      explanation: `1 ${big.nom} = ${factor} ${small.genPl}, pa ${n} ${srPlural(n, big.nom, big.few, big.many)} ima ${n} × ${factor} = ${answer} ${small.genPl}.`,
      steps: [`Zapiši: 1 ${big.nom} = ${factor} ${small.genPl}.`, `Pomnoži sa ${n}: ${n} × ${factor} = ${answer}.`],
    });
  }
  const m = n * factor;
  const answer = n;
  return numberQ(rng, format, {
    prompt: `Koliko ${big.genPl} ima ${m} ${srPlural(m, small.nom, small.few, small.many)}?`,
    answer,
    distractors: [n + 1, n - 1, n * 10, n * 2, n + 10],
    explanation: `1 ${big.nom} = ${factor} ${small.genPl}, pa ${m} ${small.genPl} delimo sa ${factor}: ${m} ÷ ${factor} = ${answer}.`,
    steps: [`Zapiši: 1 ${big.nom} = ${factor} ${small.genPl}.`, `Podeli: ${m} ÷ ${factor} = ${answer} ${srPlural(answer, big.nom, big.few, big.many)}.`],
  });
});

const g1Money = inputOrChoice("g1Money", (rng, format) => {
  if (rng.chance(0.7)) {
    const paid = rng.pick([100, 200, 500, 1000, 2000]);
    const possibleChange = [10, 20, 30, 40, 50, 60, 70, 80, 90, 130, 150, 250, 350, 450].filter(
      (value) => value <= paid - 50,
    );
    const answer = rng.pick(possibleChange);
    const price = paid - answer;
    return numberQ(rng, format, {
      prompt: `Ana je platila ${paid} dinara. Čokolada košta ${price} dinara. Koliko je dinara dobila kao kusur?`,
      answer,
      distractors: [paid + price, answer + 10, answer - 10, answer + 100, paid - price + 10],
      explanation: `Kusur = plaćeno − cena = ${paid} − ${price} = ${answer} dinara.`,
      steps: [`Zapiši: kusur = plaćeno − cena.`, `Izračunaj: ${paid} − ${price} = ${answer} dinara.`],
    });
  }
  const n = rng.int(1, 5);
  const answer = n * 100;
  return numberQ(rng, format, {
    prompt: `Koliko para ima ${n} ${srPlural(n, "dinar", "dinara", "dinara")}?`,
    answer,
    distractors: [n * 10, answer + 100, answer - 100, n * 50, answer + 10],
    explanation: `1 dinar = 100 para, pa ${n} ${srPlural(n, "dinar", "dinara", "dinara")} ima ${n} × 100 = ${answer} para.`,
    steps: ["Zapiši: 1 dinar = 100 para.", `Pomnoži: ${n} × 100 = ${answer} para.`],
  });
});

/* ------------------------------ Vreme ----------------------------- */

const TIME_FACTS = [
  { big: ["sedmica", "sedmice", "sedmica"], small: "dana", factor: 7, nMin: 2, nMax: 6 },
  { big: ["godina", "godine", "godina"], small: "meseci", factor: 12, nMin: 2, nMax: 5 },
  { big: ["dan", "dana", "dana"], small: "sata", factor: 24, nMin: 2, nMax: 5 },
  { big: ["sat", "sata", "sati"], small: "minuta", factor: 60, nMin: 2, nMax: 5 },
];

const g1TimeUnits = inputOrChoice("g1TimeUnits", (rng, format) => {
  const fact = rng.pick(TIME_FACTS);
  const n = rng.int(fact.nMin, fact.nMax);
  const answer = n * fact.factor;
  const bigForm = srPlural(n, fact.big[0], fact.big[1], fact.big[2]);
  return numberQ(rng, format, {
    prompt: `Koliko ${fact.small} ima ${n} ${bigForm}?`,
    answer,
    distractors: [answer + fact.factor, answer - fact.factor, answer + 10, answer + 2, answer * 2],
    explanation: `1 ${fact.big[0]} ima ${fact.factor} ${fact.small}, pa ${n} ${bigForm} ima ${n} × ${fact.factor} = ${answer} ${fact.small}.`,
    steps: ["Priseti se koliko manjih jedinica ima jedna veća.", `${n} × ${fact.factor} = ${answer} ${fact.small}.`],
  });
});

const g1ClockFullHour = inputOrChoice("g1ClockFullHour", (rng, format) => {
  const hour = rng.int(1, 12);
  return numberQ(rng, format, {
    prompt: `Kratka kazaljka pokazuje ${hour}, a duga kazaljka pokazuje 12. Koliko je sati?`,
    answer: hour,
    distractors: [hour + 1, hour - 1, hour + 2, 12 - hour, hour * 2 <= 12 ? hour * 2 : hour + 3],
    explanation: "Kada duga kazaljka pokazuje 12, prošao je tačno ceo sat, pa sat pokazuje onaj broj na koji pokazuje kratka kazaljka.",
    steps: [
      "Duga kazaljka na broju 12 znači da je tačno ceo sat.",
      `Kratka kazaljka pokazuje ${hour}, pa je ${hour} sati.`,
    ],
  });
});

export const grade1Templates: GradivoQuizTemplate[] = [
  g1Spatial,
  g1HeightChain,
  g1SetMembership,
  g1Subset,
  g1SetCount,
  g1Lines,
  g1Shapes,
  g1Solids,
  g1FlatOrSolid,
  g1CompareTo10,
  g1Neighbor,
  g1Ordinal,
  g1NumberSequence,
  g1AddSubTo10,
  g1MakeTen,
  g1TensAndOnes20,
  g1TensAndOnes100,
  g1AddSubTo20,
  g1CompareTo100,
  g1AddSubTens,
  g1TwoDigitOnes,
  g1LengthConvert,
  g1Money,
  g1TimeUnits,
  g1ClockFullHour,
];
