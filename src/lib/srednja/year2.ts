import type { SrednjaYear } from "./types";

/**
 * 2. razred srednje škole — complete Serbian high-school mathematics content.
 * Units: exponential & logarithmic functions, trigonometry, analytic geometry,
 * stereometry, combinatorics & probability.
 */
export const year2: SrednjaYear = {
  year: 2,
  title: "2. razred srednje škole",
  tagline:
    "Eksponencijalne i logaritamske funkcije, trigonometrija, analitička geometrija, stereometrija i verovatnoća.",
  intro:
    "Drugi razred srednje škole povezuje algebru i geometriju u zaokruženu celinu: proširuje stepene na realne izložioce i uvodi eksponencijalne i logaritamske funkcije, zatim kroz trigonometrijsku kružnicu, adicione formule i sinusnu i kosinusnu teoremu rešava trouglove. Sledi analitička geometrija u ravni sa vektorima, pravom i kružnicom, stereometrija sa prizmom, piramidom, valjkom, kupom i loptom, i na kraju kombinatorika i verovatnoća.",
  units: [
    { id: "s2-eksponencijalne-logaritamske", title: "Eksponencijalne i logaritamske funkcije" },
    { id: "s2-trigonometrija", title: "Trigonometrija" },
    { id: "s2-analiticka-geometrija", title: "Analitička geometrija u ravni" },
    { id: "s2-stereometrija", title: "Stereometrija" },
    { id: "s2-kombinatorika", title: "Kombinatorika i verovatnoća" },
  ],
  lessons: [
    {
      slug: "stepeni-sa-realnim-izloziocem",
      unitId: "s2-eksponencijalne-logaritamske",
      title: "Stepeni sa realnim izložiocem",
      summary:
        "Naučićeš šta znači stepen sa realnim izložiocem, kako se računa sa racionalnim izložiocima i kako se porede stepeni.",
      plainTalk:
        "Stepen sa realnim izložiocem je prirodno produženje stepenovanja: za osnovu a > 0 i realan broj x, a^x je dobro definisan broj, pri čemu je a^(1/n) = ⁿ√a i a^(m/n) = ⁿ√(a^m) = (ⁿ√a)^m. Kada je izložilac negativan, a^(−x) = 1/a^x, a za izložilac nula važi a⁰ = 1. Za računanje koristiš ista pravila kao kod celih izložilaca: stepene sa istom osnovom množiš sabiranjem izložilaca, a stepen stepena računaš množenjem izložilaca.",
      why: "Stepeni sa realnim izložiocima su osnova za eksponencijalne funkcije, kamatni račun, radioaktivni raspad i sve formule koje koriste korene zapisane kao stepene.",
      uses: [
        "Računanje kamate i eksponencijalnog rasta populacije",
        "Zapisivanje korena kao stepena u algebri i analizi",
        "Radioaktivni raspad i poluvreme raspada u fizici",
      ],
      notes: [
        {
          title: "Definicija stepena",
          text: "Za osnovu a > 0 i realan broj x stepen a^x je definisan tako da su sačuvana pravila stepenovanja; za iracionalan izložilac koristi se granična vrednost nizova racionalnih izložilaca. Posebno je a⁰ = 1 i a¹ = a.",
          formula: "a > 0, x ∈ ℝ → a^x ∈ (0, ∞)",
        },
        {
          title: "Pravila stepenovanja",
          text: "Stepeni sa istom osnovom množe se tako što se izložioci saberu, dele oduzimanjem, a stepen stepena množenjem izložilaca. Isti izložilac raspoređuje se na proizvod i količnik.",
          formula: "a^x · a^y = a^(x + y) · (a^x)^y = a^(xy) · (ab)^x = a^x b^x",
        },
        {
          title: "Racionalni izložilac",
          text: "Izložilac oblika m/n znači koren: imenilac n je koren, a brojilac m je stepen. Redosled nije važan jer važi ⁿ√(a^m) = (ⁿ√a)^m.",
          formula: "a^(m/n) = ⁿ√(a^m) = (ⁿ√a)^m (a > 0)",
        },
        {
          title: "Negativan izložilac",
          text: "Negativan izložilac ne pravi broj negativnim, već prebacuje stepen u imenilac razlomka. Zato je a^(−x) uvek pozitivno za a > 0, a izraz a⁰ = 1 važi za svako a > 0.",
          formula: "a^(−x) = [[1/a^x]] · a⁰ = 1 (a > 0)",
        },
        {
          title: "Upoređivanje stepena",
          text: "Za osnovu veću od 1 stepen je rastuća funkcija izložioca, pa veći izložilac daje veći stepen. Za osnovu između 0 i 1 monotonost je opadajuća, pa veći izložilac daje manji stepen.",
          formula: "a > 1: x < y ⇔ a^x < a^y · 0 < a < 1: x < y ⇔ a^x > a^y",
        },
      ],
      examples: [
        {
          problem: "Izračunaj vrednost izraza (8^(2/3) · 16^(−3/4)) : 4^(1/2).",
          steps: [
            { work: "8^(2/3) = (2³)^(2/3) = 2² = 4.", note: "Osnovu 8 zapiši kao 2³." },
            { work: "16^(−3/4) = (2⁴)^(−3/4) = 2^(−3) = 1/8.", note: "Negativan izložilac daje recipročnu vrednost." },
            { work: "4^(1/2) = (2²)^(1/2) = 2.", note: "Kvadratni koren broja 4 je 2." },
            { work: "(4 · 1/8) : 2 = (1/2) : 2 = 1/4.", note: "Prvo pomnoži, zatim podeli." },
          ],
          answer: "1/4",
        },
        {
          problem: "Uprosti izraz (a^(1/3) · a^(5/6)) : a^(1/2) za a > 0, pa rezultat zapiši i pomoću korena.",
          steps: [
            { work: "a^(1/3) · a^(5/6) = a^(1/3 + 5/6) = a^(7/6).", note: "Saberi izložioce: 2/6 + 5/6 = 7/6." },
            { work: "a^(7/6) : a^(1/2) = a^(7/6 − 3/6) = a^(4/6) = a^(2/3).", note: "Oduzmi izložioce: 1/2 = 3/6." },
            { work: "a^(2/3) = ³√(a²).", note: "Imenilac 3 znači kubni koren, brojilac 2 stepen." },
          ],
          answer: "a^(2/3) = ³√(a²)",
        },
        {
          problem: "Izračunaj vrednost izraza 27^(−1/3) + (1/16)^(−1/2) − 25^(1/2).",
          steps: [
            { work: "27^(−1/3) = 1/³√27 = 1/3.", note: "a^(−1/3) = 1/³√a." },
            { work: "(1/16)^(−1/2) = 16^(1/2) = 4.", note: "Negativan izložilac obrće razlomak." },
            { work: "25^(1/2) = √25 = 5.", note: "Kvadratni koren broja 25 je 5." },
            { work: "1/3 + 4 − 5 = 1/3 − 1 = −2/3.", note: "Saberi i oduzmi dobijene vrednosti." },
          ],
          answer: "−2/3",
        },
      ],
      watchOut: [
        "Izložilac m/n nije množenje: 8^(2/3) = (³√8)² = 4, a ne 8 · 2/3.",
        "Negativan izložilac ne daje negativan broj: 2^(−3) = 1/8, a ne −8.",
        "Kod množenja stepena sa istom osnovom izložioce sabiraš: 2^(1/2) · 2^(1/2) = 2¹ = 2, a ne 4.",
      ],
      keyPoints: [
        "a⁰ = 1 i a^(−x) = 1/a^x za svako a > 0.",
        "a^(m/n) = ⁿ√(a^m) = (ⁿ√a)^m.",
        "a^x · a^y = a^(x + y), (a^x)^y = a^(xy), (ab)^x = a^x b^x.",
        "Za a > 1 stepen raste sa izložiocem, a za 0 < a < 1 opada.",
      ],
      quiz: [
        {
          prompt: "Kolika je vrednost izraza 16^(3/4)?",
          answer: "8",
          options: ["12", "8", "64", "6"],
          explanation: "16^(3/4) = (⁴√16)³ = 2³ = 8.",
          steps: ["Zapiši 16 = 2⁴, pa je 16^(3/4) = (2⁴)^(3/4) = 2³.", "Izračunaj 2³ = 8."],
        },
        {
          prompt: "Koliko je 8^(2/3) + 27^(1/3)?",
          answer: "7",
          kind: "integer",
          explanation: "8^(2/3) = (³√8)² = 2² = 4 i 27^(1/3) = ³√27 = 3, pa je zbir 7.",
          steps: ["Izračunaj 8^(2/3) = 2² = 4.", "Izračunaj 27^(1/3) = 3.", "Saberi: 4 + 3 = 7."],
        },
        {
          prompt: "Koliko je 16^(−3/4)? (Odgovor upiši kao razlomak.)",
          answer: "1/8",
          kind: "fraction",
          explanation: "16^(−3/4) = 1/16^(3/4) = 1/2³ = 1/8.",
          steps: [
            "Negativan izložilac daje recipročnu vrednost: 16^(−3/4) = 1/16^(3/4).",
            "16^(3/4) = (⁴√16)³ = 2³ = 8.",
            "Zato je 16^(−3/4) = 1/8.",
          ],
        },
        {
          prompt: "Za a > 0 i realne brojeve x i y, koja jednakost je uvek tačna?",
          answer: "a^x · a^y = a^(x + y)",
          options: ["a^x · a^y = a^(xy)", "(a^x)^y = a^(x + y)", "a^x · a^y = a^(x + y)", "a^x : a^y = a^(xy)"],
          explanation: "Pri množenju stepena sa istom osnovom izložioci se sabiraju, pa je a^x · a^y = a^(x + y).",
          steps: [
            "Podseti se pravila za stepene sa istom osnovom.",
            "Množenje znači sabiranje izložilaca: a^x · a^y = a^(x + y).",
          ],
        },
        {
          prompt: "Ako je 0 < a < 1 i x < y, tada je:",
          answer: "a^x > a^y",
          options: ["a^x < a^y", "a^x = a^y", "ne može se uporediti", "a^x > a^y"],
          explanation: "Funkcija f(t) = a^t je za 0 < a < 1 strogo opadajuća, pa iz x < y sledi a^x > a^y.",
          steps: ["Za osnovu između 0 i 1 stepen je opadajuća funkcija.", "Iz x < y sledi a^x > a^y."],
        },
      ],
    },
    {
      slug: "eksponencijalna-funkcija-i-jednacine",
      unitId: "s2-eksponencijalne-logaritamske",
      title: "Eksponencijalna funkcija i jednačine",
      summary:
        "Naučićeš svojstva eksponencijalne funkcije f(x) = aˣ i kako se rešavaju eksponencijalne jednačine i nejednačine.",
      plainTalk:
        "Eksponencijalna funkcija f(x) = aˣ za a > 0 i a ≠ 1 opisuje situacije u kojima se nešto množi istim faktorom u jednakim vremenskim intervalima, kao što je rast bakterija ili kamata. Njen grafik uvek prolazi kroz tačku (0, 1), nikada ne dodiruje x-osu i za osnovu veću od 1 raste, dok za osnovu između 0 i 1 opada. Zato su eksponencijalne funkcije jedna-na-jedan: iz aˣ = aʸ sledi x = y, što nam omogućava da jednačine rešavamo svođenjem na istu osnovu.",
      why: "Eksponencijalni modeli opisuju rast populacije, kamatu, radioaktivni raspad i hlađenje, a jednačine sa stepenima čest su deo prijemnih i takmičarskih zadataka.",
      uses: [
        "Modelovanje rasta populacije i bakterija kroz vreme",
        "Obračun složenih kamata u ekonomiji i bankarstvu",
        "Računanje radioaktivnog raspada i poluvremena u fizici",
      ],
      notes: [
        {
          title: "Definicija funkcije",
          text: "Eksponencijalna funkcija je f(x) = aˣ, gde je osnova a > 0 i a ≠ 1. Domen je skup svih realnih brojeva ℝ, a skup vrednosti je interval (0, ∞), jer je aˣ uvek strogo pozitivno. Posebno važna osnova je broj e ≈ 2,71828.",
          formula: "f(x) = aˣ, a > 0, a ≠ 1 · D = ℝ, V = (0, ∞)",
        },
        {
          title: "Monotonost i grafik",
          text: "Grafik prolazi kroz tačku (0, 1) i x-osa mu je horizontalna asimptota. Za a > 1 funkcija je strogo rastuća, a za 0 < a < 1 strogo opadajuća, pa je svaka eksponencijalna funkcija injektivna.",
          formula: "a > 1 → raste · 0 < a < 1 → opada",
        },
        {
          title: "Ekvivalentnost stepena",
          text: "Kako je eksponencijalna funkcija jedna-na-jedan, stepeni sa istom osnovom jednaki su samo kada su im izložioci jednaki. To svojstvo koristimo za rešavanje jednačina svodljivih na oblik a^(f(x)) = a^(g(x)).",
          formula: "a^x = a^y ⇔ x = y (a > 0, a ≠ 1)",
        },
        {
          title: "Smena t = aˣ",
          text: "Jednačine kod kojih se aˣ javlja u kvadratnom obliku rešavamo smenom t = aˣ, pri čemu mora biti t > 0. Dobijena rešenja kvadratne jednačine koja nisu pozitivna odbacujemo.",
          formula: "t = aˣ, t > 0 · a^(2x) = (aˣ)² = t²",
        },
        {
          title: "Eksponencijalne nejednačine",
          text: "Kada obe strane nejednačine svedemo na istu osnovu, za osnovu veću od 1 znak nejednakosti ostaje isti, a za osnovu između 0 i 1 znak se obrće.",
          formula: "a > 1: a^x < a^y ⇔ x < y · 0 < a < 1: a^x < a^y ⇔ x > y",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu 2^(x − 1) = 8.",
          steps: [
            { work: "Zapiši 8 kao stepen broja 2: 8 = 2³.", note: "Cilj je ista osnova na obe strane." },
            { work: "2^(x − 1) = 2³, pa je x − 1 = 3.", note: "Funkcija 2ˣ je injektivna." },
            { work: "Dobija se x = 4.", note: "Provera: 2³ = 8." },
          ],
          answer: "x = 4",
        },
        {
          problem: "Reši jednačinu 9ˣ − 4 · 3ˣ + 3 = 0.",
          steps: [
            { work: "Smena t = 3ˣ, t > 0; tada je 9ˣ = (3²)ˣ = (3ˣ)² = t².", note: "9ˣ prepiši kao (3ˣ)²." },
            { work: "t² − 4t + 3 = 0 → (t − 1)(t − 3) = 0 → t = 1 ili t = 3.", note: "Oba rešenja su pozitivna." },
            { work: "3ˣ = 1 → x = 0; 3ˣ = 3 → x = 1.", note: "Vrati smenu i reši po x." },
          ],
          answer: "x = 0 ili x = 1",
        },
        {
          problem: "Reši nejednačinu (1/3)^(2x − 1) ≥ 1/9.",
          steps: [
            { work: "Zapiši 1/9 = (1/3)², pa je (1/3)^(2x − 1) ≥ (1/3)².", note: "Ista osnova 1/3." },
            { work: "Osnova 1/3 je između 0 i 1, pa se znak obrće: 2x − 1 ≤ 2.", note: "Opadajuća funkcija obrće nejednakost." },
            { work: "2x ≤ 3 → x ≤ 3/2.", note: "Rešenje je interval (−∞, 3/2]." },
          ],
          answer: "x ≤ 3/2, tj. x ∈ (−∞, 3/2]",
        },
      ],
      watchOut: [
        "Kod nejednačine sa osnovom između 0 i 1 smer znaka se obrće: (1/2)ˣ > (1/2)³ daje x < 3.",
        "Nakon smene t = aˣ mora ostati t > 0, pa negativna i nula rešenja kvadratne jednačine odbacujemo.",
        "Stepen aˣ je uvek pozitivan, pa jednačina 2ˣ = −4 nema realno rešenje.",
      ],
      keyPoints: [
        "f(x) = aˣ (a > 0, a ≠ 1): domen ℝ, slike (0, ∞), grafik prolazi kroz (0, 1).",
        "Za a > 1 funkcija raste, za 0 < a < 1 opada, pa važi aˣ = aʸ ⇔ x = y.",
        "Jednačine: svesti na istu osnovu ili uvesti smenu t = aˣ > 0.",
        "Nejednačine: osnova > 1 čuva smer, a osnova između 0 i 1 obrće znak.",
      ],
      quiz: [
        {
          prompt: "Kolika je vrednost f(3) za funkciju f(x) = (1/2)ˣ?",
          answer: "1/8",
          options: ["1/6", "6", "1/8", "8"],
          explanation: "f(3) = (1/2)³ = 1/2³ = 1/8.",
          steps: ["Uvrsti x = 3: f(3) = (1/2)³.", "Izračunaj (1/2)³ = 1/8."],
        },
        {
          prompt: "Reši jednačinu 3^(x + 1) = 27. Koliko je x?",
          answer: "2",
          kind: "integer",
          explanation: "27 = 3³, pa iz 3^(x + 1) = 3³ sledi x + 1 = 3 i x = 2.",
          steps: ["Zapiši 27 = 3³.", "Izjednači izložioce: x + 1 = 3.", "Oduzmi 1: x = 2."],
        },
        {
          prompt: "Reši jednačinu 4ˣ = 2^(x + 3). Koliko je x?",
          answer: "3",
          kind: "integer",
          explanation: "4ˣ = (2²)ˣ = 2^(2x), pa je 2x = x + 3 i x = 3.",
          steps: ["Zapiši 4ˣ = 2^(2x).", "Izjednači izložioce: 2x = x + 3.", "Reši: x = 3."],
        },
        {
          prompt: "Za koje vrednosti osnove a je eksponencijalna funkcija f(x) = aˣ opadajuća?",
          answer: "0 < a < 1",
          options: ["a > 1", "0 < a < 1", "a > 0", "a = 1"],
          explanation: "Eksponencijalna funkcija je opadajuća kada je osnova između 0 i 1, tj. 0 < a < 1.",
          steps: ["Podseti se monotonosti funkcije f(x) = aˣ.", "Opada za 0 < a < 1, a raste za a > 1."],
        },
        {
          prompt: "Rešenje nejednačine (1/2)ˣ > 1/8 je:",
          answer: "x < 3",
          options: ["x > 3", "x < −3", "x > −3", "x < 3"],
          explanation: "1/8 = (1/2)³, a osnova 1/2 je manja od 1, pa se znak obrće: x < 3.",
          steps: ["Zapiši 1/8 = (1/2)³.", "Za osnovu 1/2 < 1 iz (1/2)ˣ > (1/2)³ sledi x < 3."],
        },
      ],
    },
    {
      slug: "logaritmi-i-logaritamske-funkcije",
      unitId: "s2-eksponencijalne-logaritamske",
      title: "Logaritmi i logaritamske funkcije",
      summary:
        "Naučićeš definiciju logaritma, pravila za računanje sa logaritmima i svojstva logaritamske funkcije f(x) = log_a x.",
      plainTalk:
        "Logaritam je operacija obrnuta od stepenovanja: log_a b je izložilac na koji treba podići osnovu a da bi dobio broj b. Drugim rečima, log_a b = x znači isto što i aˣ = b, zbog čega logaritam možemo da izračunamo samo za pozitivne brojeve i osnovu a > 0, a ≠ 1. Pravila za logaritme su prepisana pravila za stepene: logaritam proizvoda je zbir logaritama, količnika razlika, a stepen izlazi ispred logaritma.",
      why: "Logaritmi pojednostavljuju računanje sa velikim brojevima i stepenima, a logaritamska funkcija je neophodna u rešavanju eksponencijalnih jednačina, akustici, hemiji i statistici.",
      uses: [
        "Rešavanje eksponencijalnih jednačina primenom logaritama",
        "Računanje pH vrednosti i jačine zvuka u decibelima",
        "Prirodni logaritam u izračunavanju kamate i rasta",
      ],
      notes: [
        {
          title: "Definicija logaritma",
          text: "Logaritam broja b po osnovi a je izložilac x za koji važi aˣ = b. Zato je logaritam definisan samo za b > 0 i osnovu a > 0, a ≠ 1, a njegova vrednost može biti bilo koji realan broj.",
          formula: "log_a b = x ⇔ aˣ = b (a > 0, a ≠ 1, b > 0)",
        },
        {
          title: "Osnovne vrednosti",
          text: "Logaritam broja 1 je uvek 0 jer je a⁰ = 1, a logaritam same osnove je 1 jer je a¹ = a. Iz definicije slede i identiteti log_a aˣ = x i a^(log_a x) = x za x > 0.",
          formula: "log_a 1 = 0 · log_a a = 1 · log_a aˣ = x · a^(log_a x) = x",
        },
        {
          title: "Pravila logaritama",
          text: "Logaritam proizvoda jednak je zbiru logaritama faktora, logaritam količnika razlici logaritama, a izložilac iz stepena prelazi ispred logaritma. Sva pravila važe samo za pozitivne argumente.",
          formula:
            "log_a(xy) = log_a x + log_a y · log_a(x/y) = log_a x − log_a y · log_a xⁿ = n log_a x",
        },
        {
          title: "Dekadni i prirodni logaritam",
          text: "Dekadni logaritam log x je logaritam po osnovi 10, a prirodni logaritam ln x je logaritam po osnovi broja e ≈ 2,71828. Obe oznake se u praksi koriste bez ispisivanja osnove.",
          formula: "log x = log₁₀ x · ln x = log_e x · e ≈ 2,71828",
        },
        {
          title: "Logaritamska funkcija",
          text: "Funkcija f(x) = log_a x je inverzna funkciji aˣ: domen joj je (0, ∞), skup vrednosti ℝ, a grafik prolazi kroz tačku (1, 0). Za a > 1 funkcija raste, a za 0 < a < 1 opada.",
          formula: "f(x) = log_a x: D = (0, ∞), V = ℝ",
        },
      ],
      examples: [
        {
          problem: "Izračunaj vrednost izraza log₂ 8 + log₃ (1/9) − log₅ √5.",
          steps: [
            { work: "log₂ 8 = 3 jer je 2³ = 8.", note: "Definicija logaritma." },
            { work: "log₃ (1/9) = log₃ 3^(−2) = −2.", note: "1/9 = 3^(−2)." },
            { work: "log₅ √5 = log₅ 5^(1/2) = 1/2.", note: "√5 = 5^(1/2)." },
            { work: "3 − 2 − 1/2 = 1 − 1/2 = 1/2.", note: "Saberi i oduzmi vrednosti." },
          ],
          answer: "1/2",
        },
        {
          problem: "Izračunaj 2 log₅ 10 − log₅ 4.",
          steps: [
            { work: "2 log₅ 10 = log₅ 10² = log₅ 100.", note: "Izložilac ide ispred logaritma." },
            { work: "log₅ 100 − log₅ 4 = log₅ (100/4) = log₅ 25.", note: "Razlika logaritama je logaritam količnika." },
            { work: "log₅ 25 = 2 jer je 5² = 25.", note: "Definicija logaritma." },
          ],
          answer: "2",
        },
        {
          problem: "Izračunaj log₄ 32 i log_(1/5) 125.",
          steps: [
            { work: "log₄ 32 = log_(2²) 2⁵ = (5/2) · log₂ 2 = 5/2.", note: "Osnova 4 = 2², argument 32 = 2⁵." },
            { work: "Neka je x = log_(1/5) 125; tada je (1/5)ˣ = 125, tj. 5^(−x) = 5³.", note: "Pređi na eksponencijalni oblik." },
            { work: "−x = 3 → x = −3, pa je log_(1/5) 125 = −3.", note: "Provera: (1/5)^(−3) = 5³ = 125." },
          ],
          answer: "log₄ 32 = 5/2, log_(1/5) 125 = −3",
        },
      ],
      watchOut: [
        "Argument logaritma mora biti strogo pozitivan: log₂(−8) i log₂ 0 nisu definisani.",
        "Ne važi log_a(x + y) = log_a x + log_a y; pravilo sabiranja važi za proizvod: log_a(xy).",
        "Osnova logaritma mora biti pozitivna i različita od 1, pa log_(−2) 8 i log₁ 5 nisu definisani.",
      ],
      keyPoints: [
        "log_a b = x ⇔ aˣ = b, uz a > 0, a ≠ 1 i b > 0.",
        "log_a 1 = 0, log_a a = 1, log_a aˣ = x.",
        "log_a(xy) = log_a x + log_a y, log_a(x/y) = log_a x − log_a y, log_a xⁿ = n log_a x.",
        "f(x) = log_a x ima domen (0, ∞), slike ℝ i inverzna je funkciji aˣ.",
      ],
      quiz: [
        {
          prompt: "Koliko je log₃ 81?",
          answer: "4",
          kind: "integer",
          explanation: "log₃ 81 = 4 jer je 3⁴ = 81.",
          steps: ["Zapiši 81 = 3⁴.", "Zato je log₃ 81 = 4."],
        },
        {
          prompt: "Koliko je log₄ 8? (Odgovor upiši kao razlomak.)",
          answer: "3/2",
          kind: "fraction",
          explanation: "Iz 4ˣ = 8 sledi 2^(2x) = 2³, pa je 2x = 3 i x = 3/2.",
          steps: ["Pređi na jednačinu 4ˣ = 8.", "Zapiši 4 = 2² i 8 = 2³: 2^(2x) = 2³.", "Izjednači izložioce: 2x = 3, x = 3/2."],
        },
        {
          prompt: "Koliko je log₇ 1 + log₇ 7?",
          answer: "1",
          options: ["0", "7", "1", "49"],
          explanation: "log₇ 1 = 0 i log₇ 7 = 1, pa je zbir 0 + 1 = 1.",
          steps: ["Izračunaj log₇ 1 = 0 jer je 7⁰ = 1.", "Izračunaj log₇ 7 = 1 jer je 7¹ = 7.", "Saberi: 0 + 1 = 1."],
        },
        {
          prompt: "Domen funkcije f(x) = log₃(x + 2) je:",
          answer: "(−2, ∞)",
          options: ["(−∞, −2)", "(−2, ∞)", "ℝ", "[−2, ∞)"],
          explanation: "Argument logaritma mora biti pozitivan: x + 2 > 0, pa je x > −2, tj. domen je (−2, ∞).",
          steps: ["Postavi uslov x + 2 > 0.", "Reši: x > −2, pa je domen interval (−2, ∞)."],
        },
        {
          prompt: "Koliko je 2 log₂ 6 − log₂ 9?",
          answer: "2",
          options: ["1", "4", "log₂ 3", "2"],
          explanation: "2 log₂ 6 − log₂ 9 = log₂ 36 − log₂ 9 = log₂ 4 = 2.",
          steps: ["2 log₂ 6 = log₂ 36.", "log₂ 36 − log₂ 9 = log₂ (36/9) = log₂ 4.", "log₂ 4 = 2."],
        },
      ],
    },
    {
      slug: "logaritamske-jednacine-i-nejednacine",
      unitId: "s2-eksponencijalne-logaritamske",
      title: "Logaritamske jednačine i nejednačine",
      summary:
        "Naučićeš da rešavaš logaritamske jednačine i nejednačine, da poštuješ domen i da obavezno proveriš dobijena rešenja.",
      plainTalk:
        "Logaritamska jednačina se najčešće rešava tako što obe strane zapišemo kao logaritam iste osnove, pa izjednačimo argumente — ali tek pošto zapišemo uslov da svi argumenti moraju biti pozitivni. Kada u jednačini ima više logaritama, koristimo pravila za zbir i razliku logaritama da ih spojimo u jedan, a kod jednačina sa logaritmom na kvadrat uvodimo smenu. Kod nejednačina je važno da zapamtimo da se za osnovu između 0 i 1 znak nejednakosti obrće, dok za osnovu veću od 1 ostaje isti.",
      why: "Logaritamske jednačine i nejednačine su standardan deo prijemnih ispita i osnova za rešavanje problema u hemiji, akustici i finansijama, gde se nepoznata nalazi u izložiocu ili logaritmu.",
      uses: [
        "Rešavanje zadataka sa prijemnih ispita iz matematike",
        "Određivanje oblasti definisanosti složenih funkcija",
        "Računanje vremena raspada i pH granica u hemiji",
      ],
      notes: [
        {
          title: "Domen i ekvivalencija",
          text: "Jednačina log_a f(x) = log_a g(x) ekvivalentna je sa f(x) = g(x) samo uz uslov da su oba argumenta pozitivna, odnosno f(x) > 0 i g(x) > 0. Zato uslove za domen zapišemo pre rešavanja ili obavezno proverimo svako dobijeno rešenje.",
          formula: "log_a f(x) = log_a g(x) ⇔ f(x) = g(x) ∧ f(x) > 0 ∧ g(x) > 0",
        },
        {
          title: "Primena pravila logaritama",
          text: "Zbir logaritama iste osnove prelazi u logaritam proizvoda, a razlika u logaritam količnika, čime se jednačina svodi na oblik sa po jednim logaritmom na svakoj strani. Nakon toga izjednačimo argumente i proverimo rešenja.",
          formula: "log_a f(x) + log_a g(x) = log_a(f(x) · g(x)) (f > 0, g > 0)",
        },
        {
          title: "Smena t = log_a x",
          text: "Ako se u jednačini javlja log_a x i njegov kvadrat, uvodi se smena t = log_a x. Za razliku od eksponencijalne smene, ovde nema ograničenja na znak t, jer logaritam može biti bilo koji realan broj.",
          formula: "t = log_a x, t ∈ ℝ · (log_a x)² = t²",
        },
        {
          title: "Logaritamske nejednačine",
          text: "Nejednačinu log_a f(x) < log_a g(x) rešavamo tako što za osnovu a > 1 zadržimo smer (f(x) < g(x)), a za 0 < a < 1 smer obrnemo (f(x) > g(x)), uz uslov da su oba argumenta pozitivna.",
          formula:
            "a > 1: log_a f < log_a g ⇔ 0 < f < g · 0 < a < 1: log_a f < log_a g ⇔ 0 < g < f",
        },
        {
          title: "Provera rešenja",
          text: "Pravila logaritama mogu proširiti skup na kome je izraz definisan, pa se u toku rešavanja mogu pojaviti lažna rešenja. Zato svako kandidovano rešenje uvrstimo u prvobitnu jednačinu ili proverimo da li pripada domenu.",
          formula: "x = −1 ∉ (1, ∞) → odbacujemo · x = 2 ∈ (1, ∞) → prihvatamo",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu log₃(x − 1) = 2.",
          steps: [
            { work: "Uslov: x − 1 > 0 → x > 1.", note: "Argument logaritma mora biti pozitivan." },
            { work: "Pređi na eksponencijalni oblik: x − 1 = 3² = 9.", note: "log_a b = c ⇔ b = a^c." },
            { work: "x = 10, što zadovoljava uslov x > 1.", note: "Provera: log₃ 9 = 2." },
          ],
          answer: "x = 10",
        },
        {
          problem: "Reši jednačinu log₂(x − 1) + log₂ x = 1.",
          steps: [
            { work: "Uslovi: x − 1 > 0 i x > 0, pa je x > 1.", note: "Oba argumenta moraju biti pozitivna." },
            { work: "log₂((x − 1)x) = 1 → x(x − 1) = 2¹ = 2.", note: "Zbir logaritama je logaritam proizvoda." },
            { work: "x² − x − 2 = 0 → (x − 2)(x + 1) = 0 → x = 2 ili x = −1.", note: "Reši kvadratnu jednačinu." },
            { work: "x = −1 odbacujemo jer nije u domenu (x > 1), a x = 2 prihvatamo.", note: "Provera: log₂ 1 + log₂ 2 = 0 + 1 = 1." },
          ],
          answer: "x = 2",
        },
        {
          problem: "Reši nejednačinu log_(1/3)(2x − 1) > −1.",
          steps: [
            { work: "Uslov: 2x − 1 > 0 → x > 1/2.", note: "Argument mora biti pozitivan." },
            { work: "Zapiši −1 = log_(1/3) 3, pa je log_(1/3)(2x − 1) > log_(1/3) 3.", note: "(1/3)^(−1) = 3." },
            { work: "Osnova 1/3 je između 0 i 1, pa se znak obrće: 2x − 1 < 3.", note: "Opadajuća funkcija obrće nejednakost." },
            { work: "2x < 4 → x < 2; uz uslov x > 1/2 dobijamo 1/2 < x < 2.", note: "Presek uslova i rešenja." },
          ],
          answer: "x ∈ (1/2, 2)",
        },
      ],
      watchOut: [
        "Nakon izjednačavanja argumenata obavezno proveri rešenja: u jednačini log₂(x − 1) + log₂ x = 1 rešenje x = −1 se odbacuje.",
        "Kod nejednačine sa osnovom 0 < a < 1 smer se obrće, ali uslov da argument bude pozitivan i dalje važi.",
        "log_a(x²) nije isto što i (log_a x)²: prvo je dvostruki logaritam, a drugo kvadrat logaritma i zahteva smenu.",
      ],
      keyPoints: [
        "log_a f(x) = log_a g(x) ⇔ f(x) = g(x), uz f(x) > 0 i g(x) > 0.",
        "Rešenja logaritamskih jednačina obavezno proveri u domenu.",
        "Kod nejednačina: a > 1 čuva smer, a 0 < a < 1 obrće znak; argumenti ostaju pozitivni.",
        "Smena t = log_a x rešava jednačine sa logaritmom na kvadrat.",
      ],
      quiz: [
        {
          prompt: "Reši jednačinu log₂(x + 3) = 4. Koliko je x?",
          answer: "13",
          kind: "integer",
          explanation: "Iz definicije logaritma x + 3 = 2⁴ = 16, pa je x = 13, što je u domenu.",
          steps: ["Pređi na eksponencijalni oblik: x + 3 = 2⁴.", "Izračunaj x + 3 = 16, pa je x = 13."],
        },
        {
          prompt: "Reši jednačinu log₁₀ x + log₁₀ 2 = 1. Koliko je x?",
          answer: "5",
          kind: "integer",
          explanation: "log₁₀(2x) = 1, pa je 2x = 10¹ = 10 i x = 5.",
          steps: ["Spoji logaritme: log₁₀(2x) = 1.", "Pređi na eksponencijalni oblik: 2x = 10.", "Podeli sa 2: x = 5."],
        },
        {
          prompt: "Rešenja jednačine (log₂ x)² − 3 log₂ x + 2 = 0 su:",
          answer: "x = 2 ili x = 4",
          options: ["x = 1 ili x = 2", "x = 2 ili x = 4", "x = 4 ili x = 8", "x = 2 ili x = 3"],
          explanation: "Smena t = log₂ x daje t² − 3t + 2 = 0, pa je t = 1 ili t = 2, odnosno x = 2 ili x = 4.",
          steps: [
            "Uvedi smenu t = log₂ x: t² − 3t + 2 = 0.",
            "Faktoriši: (t − 1)(t − 2) = 0, pa je t = 1 ili t = 2.",
            "Vrati smenu: log₂ x = 1 → x = 2; log₂ x = 2 → x = 4.",
          ],
        },
        {
          prompt: "Rešenje nejednačine log₂(x − 1) ≤ 3 je:",
          answer: "1 < x ≤ 9",
          options: ["x ≤ 9", "x > 1", "1 < x ≤ 9", "1 ≤ x < 9"],
          explanation: "Argument mora biti pozitivan: x − 1 > 0. Tada je x − 1 ≤ 2³ = 8, pa je 1 < x ≤ 9.",
          steps: [
            "Uslov: x − 1 > 0 → x > 1.",
            "Osnova 2 > 1 čuva smer: x − 1 ≤ 2³ = 8.",
            "Dobijamo x ≤ 9, pa je rešenje 1 < x ≤ 9.",
          ],
        },
        {
          prompt: "Za 0 < a < 1 nejednačina log_a f(x) < log_a g(x) (uz f(x) > 0 i g(x) > 0) ekvivalentna je sa:",
          answer: "f(x) > g(x)",
          options: ["f(x) < g(x)", "f(x) ≤ g(x)", "f(x) = g(x)", "f(x) > g(x)"],
          explanation: "Za osnovu između 0 i 1 logaritamska funkcija opada, pa se znak nejednakosti obrće: f(x) > g(x).",
          steps: [
            "Logaritamska funkcija sa osnovom 0 < a < 1 je opadajuća.",
            "Zato iz log_a f(x) < log_a g(x) sledi f(x) > g(x).",
          ],
        },
      ],
    },
    {
      slug: "trigonometrijska-kruznica-i-funkcije",
      unitId: "s2-trigonometrija",
      title: "Trigonometrijska kružnica i funkcije",
      summary:
        "Naučićeš definicije sinusa, kosinusa, tangensa i kotangensa na trigonometrijskoj kružnici, osnovne vrednosti i identitete.",
      plainTalk:
        "Trigonometrijska kružnica je krug poluprečnika 1 sa centrom u koordinatnom početku; ako ugao α izmerimo u radijanima i obiđemo kružnicu iz tačke (1, 0), dobijamo tačku M čije su koordinate (cos α, sin α). To znači da je sinus y-koordinata, a kosinus x-koordinata te tačke, pa obe funkcije uzimaju vrednosti između −1 i 1 i ponavljaju se svakih 360°, odnosno 2π. Tangens je odnos sinusa i kosinusa, a kotangens obrnut odnos, zbog čega povremeno nisu definisani.",
      why: "Trigonometrija povezuje uglove i dužine i koristi se u geometriji, navigaciji, fizici talasa i obradi signala, a sigurno znanje vrednosti i identiteta osnova je za sve složenije trigonometrijske zadatke.",
      uses: [
        "Rešavanje zadataka sa uglovima i stranicama trougla",
        "Opisivanje periodičnih pojava kao što su talasi i oscilacije",
        "Snalaženje sa radijanima u višoj matematici i fizici",
      ],
      notes: [
        {
          title: "Trigonometrijska kružnica",
          text: "Trigonometrijska kružnica je krug poluprečnika 1 sa centrom u koordinatnom početku. Ugao α u standardnom položaju ima početnu stranu na pozitivnom delu x-ose, a tačka M u kojoj njegova završna strana seče kružnicu ima koordinate (cos α, sin α).",
          formula: "M(cos α, sin α) · pun ugao = 2π = 360° · π = 180°",
        },
        {
          title: "Definicije funkcija",
          text: "Sinus ugla je y-koordinata, a kosinus x-koordinata tačke M na jediničnoj kružnici. Tangens je količnik sinusa i kosinusa, kotangens obrnut količnik, pa tangens nije definisan kada je cos α = 0, a kotangens kada je sin α = 0.",
          formula: "tan α = [[sin α/cos α]] (cos α ≠ 0) · cot α = [[cos α/sin α]] (sin α ≠ 0)",
        },
        {
          title: "Osnovni identitet",
          text: "Kako tačka M(cos α, sin α) leži na jediničnoj kružnici čija je jednačina x² + y² = 1, njene koordinate zadovoljavaju osnovni trigonometrijski identitet. Iz njega se, uz znak prema kvadrantu, nalazi sinus iz kosinusa ili obrnuto.",
          formula: "sin²α + cos²α = 1 · sin α, cos α ∈ [−1, 1]",
        },
        {
          title: "Vrednosti za osnovne uglove",
          text: "Za uglove 30°, 45° i 60° (odnosno π/6, π/4 i π/3) vrednosti sinusa su 1/2, √2/2 i √3/2, a kosinusa obrnutim redom √3/2, √2/2 i 1/2. Tangens je 0 za 0°, √3/3 za 30°, 1 za 45° i √3 za 60°.",
          formula:
            "sin 30° = 1/2 · sin 45° = √2/2 · sin 60° = √3/2 · tan 30° = √3/3 · tan 45° = 1 · tan 60° = √3",
        },
        {
          title: "Periodičnost i parnost",
          text: "Sinus i kosinus su periodične funkcije sa osnovnim periodom 2π, a tangens i kotangens sa periodom π. Sinus je neparna funkcija, kosinus je parna, što olakšava računanje sa negativnim uglovima.",
          formula: "sin(x + 2π) = sin x · cos(x + 2π) = cos x · sin(−α) = −sin α · cos(−α) = cos α",
        },
      ],
      examples: [
        {
          problem: "Izračunaj vrednost izraza 2 sin 30° + 3 cos 60° − tan 45°.",
          steps: [
            { work: "sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.", note: "Osnovne vrednosti." },
            { work: "2 · (1/2) + 3 · (1/2) − 1 = 1 + 3/2 − 1.", note: "Uvrsti vrednosti." },
            { work: "1 + 3/2 − 1 = 3/2.", note: "Rezultat je 1,5." },
          ],
          answer: "3/2",
        },
        {
          problem: "Ako je sin α = 3/5 i α je oštar ugao, nađi cos α i tan α.",
          steps: [
            { work: "cos²α = 1 − sin²α = 1 − 9/25 = 16/25.", note: "Osnovni identitet." },
            { work: "α je u I kvadrantu, pa je cos α > 0: cos α = √(16/25) = 4/5.", note: "Znak prema kvadrantu." },
            { work: "tan α = sin α/cos α = (3/5) : (4/5) = 3/4.", note: "Količnik sinusa i kosinusa." },
          ],
          answer: "cos α = 4/5, tan α = 3/4",
        },
        {
          problem: "Izračunaj vrednost izraza sin 120° + cos 150° + tan 120°.",
          steps: [
            { work: "sin 120° = sin 60° = √3/2.", note: "II kvadrant: sinus je pozitivan." },
            { work: "cos 150° = −cos 30° = −√3/2.", note: "II kvadrant: kosinus je negativan." },
            { work: "tan 120° = −tan 60° = −√3.", note: "II kvadrant: tangens je negativan." },
            { work: "√3/2 − √3/2 − √3 = −√3.", note: "Prva dva člana se potiru." },
          ],
          answer: "−√3",
        },
      ],
      watchOut: [
        "Iz sin²α + cos²α = 1 sledi sin α = ±√(1 − cos²α); znak biraš tek kada znaš kvadrant ugla.",
        "tan α nije definisan kada je cos α = 0 (npr. α = 90° ili π/2), a cot α kada je sin α = 0.",
        "Ugao 30° odgovara π/6 radijana, a ne π/3: π radijana je 180°, pa je 180°/6 = 30°.",
      ],
      keyPoints: [
        "M(cos α, sin α) je tačka na jediničnoj kružnici; sin α i cos α su u intervalu [−1, 1].",
        "sin²α + cos²α = 1, tan α = sin α/cos α, cot α = cos α/sin α.",
        "Za 30°, 45°, 60° sinus je 1/2, √2/2, √3/2, a kosinus √3/2, √2/2, 1/2.",
        "sin je neparna, cos parna; period je 2π za sin i cos, a π za tan i cot.",
      ],
      quiz: [
        {
          prompt: "Koliko je sin 30° + cos 60°?",
          answer: "1",
          kind: "integer",
          explanation: "sin 30° = 1/2 i cos 60° = 1/2, pa je zbir 1/2 + 1/2 = 1.",
          steps: ["Uvrsti sin 30° = 1/2 i cos 60° = 1/2.", "Saberi: 1/2 + 1/2 = 1."],
        },
        {
          prompt: "Ako je cos α = 4/5 i α je oštar ugao, koliko je tan α? (Odgovor upiši kao razlomak.)",
          answer: "3/4",
          kind: "fraction",
          explanation: "sin α = √(1 − 16/25) = 3/5, pa je tan α = (3/5)/(4/5) = 3/4.",
          steps: [
            "Iz sin²α = 1 − cos²α = 1 − 16/25 = 9/25 sledi sin α = 3/5 (oštar ugao).",
            "Izračunaj tan α = sin α / cos α = (3/5) : (4/5) = 3/4.",
          ],
        },
        {
          prompt: "Koliko je tan 60° · cos 30°?",
          answer: "3/2",
          options: ["1", "3/2", "√3/2", "3"],
          explanation: "tan 60° = √3 i cos 30° = √3/2, pa je proizvod √3 · √3/2 = 3/2.",
          steps: ["Uvrsti tan 60° = √3 i cos 30° = √3/2.", "Pomnoži: √3 · (√3/2) = 3/2."],
        },
        {
          prompt: "Na trigonometrijskoj kružnici, apscisa tačke M koja odgovara uglu α jednaka je:",
          answer: "cos α",
          options: ["sin α", "tan α", "cos α", "cot α"],
          explanation: "Tačka M na trigonometrijskoj kružnici ima koordinate (cos α, sin α), pa je apscisa jednaka cos α.",
          steps: ["Zapiši koordinate tačke M(cos α, sin α).", "Apscisa je x-koordinata, dakle cos α."],
        },
        {
          prompt: "Koja jednakost važi za svako α?",
          answer: "sin(−α) = −sin α",
          options: ["sin(−α) = sin α", "cos(−α) = −cos α", "cos(−α) = sin α", "sin(−α) = −sin α"],
          explanation: "Sinus je neparna funkcija pa je sin(−α) = −sin α, dok je kosinus parna funkcija i važi cos(−α) = cos α.",
          steps: ["Podseti se parnosti: sinus je neparan, kosinus je paran.", "Zato je sin(−α) = −sin α i cos(−α) = cos α."],
        },
      ],
    },
    {
      slug: "adicione-formule",
      unitId: "s2-trigonometrija",
      title: "Adicione formule",
      summary:
        "Naučićeš adicione formule za sinus, kosinus i tangens, formule dvostrukog ugla i kako se primenjuju u računanju.",
      plainTalk:
        "Adicione formule pokazuju kako se sinus, kosinus i tangens zbira ili razlike dva ugla izražavaju preko vrednosti tih pojedinačnih uglova. One su kao „alat“ koji nam omogućava da izračunamo vrednosti za uglove kao što su 15°, 75° ili 105° polazeći od poznatih uglova 30°, 45° i 60°. Iz njih direktno slede i formule dvostrukog ugla, koje su među najčešće korišćenim trigonometrijskim identitetima.",
      why: "Adicione formule omogućavaju izračunavanje trigonometrijskih vrednosti složenih uglova, pojednostavljivanje izraza i rešavanje jednačina, a neophodne su u analizi talasa i u integralnom računu.",
      uses: [
        "Računanje tačnih vrednosti za uglove 15°, 75° i 105°",
        "Pojednostavljivanje trigonometrijskih izraza u zadacima",
        "Opisivanje zbira i razlike oscilacija u fizici",
      ],
      notes: [
        {
          title: "Sinus zbira i razlike",
          text: "Sinus zbira dva ugla jednak je proizvodu sinusa prvog i kosinusa drugog uvećanom za proizvod kosinusa prvog i sinusa drugog. Kod razlike se u formuli pojavljuje minus, pa se znakovi poklapaju sa znakom između uglova.",
          formula: "sin(α ± β) = sin α cos β ± cos α sin β",
        },
        {
          title: "Kosinus zbira i razlike",
          text: "Kosinus zbira je proizvod kosinusa umanjen za proizvod sinusa, dok je kod kosinusa razlike taj znak obrnut. Obratiti pažnju: znak u formuli za kosinus je suprotan znaku između uglova.",
          formula:
            "cos(α + β) = cos α cos β − sin α sin β · cos(α − β) = cos α cos β + sin α sin β",
        },
        {
          title: "Tangens zbira i razlike",
          text: "Tangens zbira dobija se deljenjem formule za sinus zbirom formula za kosinus i izražava se preko tangenasa pojedinačnih uglova. Formula važi kada su svi tangensi definisani i kada imenilac nije nula.",
          formula: "tan(α ± β) = [[tan α ± tan β/1 ∓ tan α tan β]]",
        },
        {
          title: "Dvostruki ugao",
          text: "Kada u adicionim formulama stavimo β = α, dobijamo formule dvostrukog ugla. Kosinus dvostrukog ugla ima tri oblika, pa biramo onaj koji odgovara podacima iz zadatka.",
          formula:
            "sin 2α = 2 sin α cos α · cos 2α = cos²α − sin²α = 2 cos²α − 1 = 1 − 2 sin²α · tan 2α = [[2 tan α/1 − tan²α]]",
        },
        {
          title: "Polovljenje ugla",
          text: "Iz oblika kosinusa dvostrukog ugla slede formule za kvadrat sinusa i kosinusa polovine ugla. One su korisne kada treba izračunati tačnu vrednost za ugao čiji je dvostruki ugao poznat.",
          formula: "sin²[[α/2]] = [[1 − cos α/2]] · cos²[[α/2]] = [[1 + cos α/2]]",
        },
      ],
      examples: [
        {
          problem: "Izračunaj tačnu vrednost sin 75°.",
          steps: [
            { work: "Zapiši 75° = 45° + 30°.", note: "Zbir poznatih uglova." },
            { work: "sin 75° = sin 45° cos 30° + cos 45° sin 30°.", note: "Adiciona formula za sinus zbira." },
            { work: "= (√2/2)(√3/2) + (√2/2)(1/2) = √6/4 + √2/4.", note: "Uvrsti vrednosti." },
            { work: "= (√6 + √2)/4.", note: "Spoji razlomke." },
          ],
          answer: "(√6 + √2)/4",
        },
        {
          problem: "Ako je sin α = 4/5 i cos β = 3/5, pri čemu su α i β oštri uglovi, izračunaj sin(α + β).",
          steps: [
            { work: "Iz sin α = 4/5 i α oštar sledi cos α = 3/5.", note: "cos²α = 1 − 16/25 = 9/25." },
            { work: "Iz cos β = 3/5 i β oštar sledi sin β = 4/5.", note: "sin²β = 1 − 9/25 = 16/25." },
            { work: "sin(α + β) = sin α cos β + cos α sin β.", note: "Adiciona formula." },
            { work: "= (4/5)(3/5) + (3/5)(4/5) = 12/25 + 12/25 = 24/25.", note: "Rezultat je 0,96." },
          ],
          answer: "sin(α + β) = 24/25",
        },
        {
          problem: "Ako je cos α = 1/3 i α je u prvom kvadrantu, izračunaj cos 2α i sin 2α.",
          steps: [
            { work: "cos 2α = 2 cos²α − 1 = 2 · (1/9) − 1 = 2/9 − 9/9 = −7/9.", note: "Formula dvostrukog ugla sa kosinusom." },
            { work: "sin α = √(1 − 1/9) = √(8/9) = 2√2/3.", note: "Prvi kvadrant, sinus pozitivan." },
            { work: "sin 2α = 2 sin α cos α = 2 · (2√2/3) · (1/3) = 4√2/9.", note: "Formula za sinus dvostrukog ugla." },
          ],
          answer: "cos 2α = −7/9, sin 2α = 4√2/9",
        },
      ],
      watchOut: [
        "U formuli za kosinus zbira znak je obrnut: cos(α + β) = cos α cos β − sin α sin β, a ne sa plusom.",
        "Adicione formule ne važe „po komponentama“: sin(α + β) nije jednako sin α + sin β.",
        "cos 2α ima tri oblika; ako je poznat cos α, koristi 2 cos²α − 1, a ne cos²α − sin²α bez računanja sinusa.",
      ],
      keyPoints: [
        "sin(α ± β) = sin α cos β ± cos α sin β.",
        "cos(α ± β) = cos α cos β ∓ sin α sin β.",
        "tan(α ± β) = (tan α ± tan β)/(1 ∓ tan α tan β).",
        "sin 2α = 2 sin α cos α; cos 2α = cos²α − sin²α = 2 cos²α − 1 = 1 − 2 sin²α.",
      ],
      quiz: [
        {
          prompt: "Ako je sin α = 3/5 i α je oštar ugao, koliko je cos 2α? (Odgovor upiši kao razlomak.)",
          answer: "7/25",
          kind: "fraction",
          explanation: "cos 2α = 1 − 2 sin²α = 1 − 2 · 9/25 = 1 − 18/25 = 7/25.",
          steps: ["Uvrsti sin α = 3/5 u cos 2α = 1 − 2 sin²α.", "Izračunaj 1 − 2 · (9/25) = 1 − 18/25 = 7/25."],
        },
        {
          prompt: "Ako je tan α = 2, koliko je tan 2α? (Odgovor upiši kao razlomak.)",
          answer: "-4/3",
          kind: "fraction",
          explanation: "tan 2α = 2 tan α / (1 − tan²α) = 4/(1 − 4) = −4/3.",
          steps: [
            "Uvrsti tan α = 2 u formulu tan 2α = 2 tan α / (1 − tan²α).",
            "Dobija se 4/(1 − 4) = 4/(−3) = −4/3.",
          ],
        },
        {
          prompt: "Kolika je tačna vrednost cos 75°?",
          answer: "(√6 − √2)/4",
          options: ["(√6 + √2)/4", "(√6 − √2)/4", "(√2 − √6)/4", "(√3 + 1)/4"],
          explanation: "cos 75° = cos(45° + 30°) = cos 45° cos 30° − sin 45° sin 30° = (√6 − √2)/4.",
          steps: [
            "Zapiši 75° = 45° + 30° i primeni formulu za kosinus zbira.",
            "Izračunaj (√2/2)(√3/2) − (√2/2)(1/2) = (√6 − √2)/4.",
          ],
        },
        {
          prompt: "Kolika je tačna vrednost tan 75°?",
          answer: "2 + √3",
          options: ["2 − √3", "√3 − 2", "1 + √3", "2 + √3"],
          explanation: "tan 75° = tan(45° + 30°) = (1 + √3/3)/(1 − √3/3) = (3 + √3)/(3 − √3) = 2 + √3.",
          steps: [
            "Primeni tan(45° + 30°) = (tan 45° + tan 30°)/(1 − tan 45° tan 30°).",
            "Dobija se (1 + √3/3)/(1 − √3/3) = (3 + √3)/(3 − √3).",
            "Racionališi: ((3 + √3)²)/(9 − 3) = (12 + 6√3)/6 = 2 + √3.",
          ],
        },
        {
          prompt: "Koja jednakost je tačna za svako α i β?",
          answer: "cos(α + β) = cos α cos β − sin α sin β",
          options: [
            "cos(α + β) = cos α cos β + sin α sin β",
            "sin(α + β) = sin α cos β − cos α sin β",
            "cos(α + β) = cos α cos β − sin α sin β",
            "sin(α − β) = sin α cos β + cos α sin β",
          ],
          explanation: "U formuli za kosinus zbira znak je obrnut od zbira: cos(α + β) = cos α cos β − sin α sin β, dok je sin(α + β) = sin α cos β + cos α sin β.",
          steps: [
            "Uporedi adicione formule za sinus i kosinus.",
            "Kosinus zbira: cos(α + β) = cos α cos β − sin α sin β; sinus zbira: sin(α + β) = sin α cos β + cos α sin β.",
          ],
        },
      ],
    },
    {
      slug: "trigonometrijske-jednacine",
      unitId: "s2-trigonometrija",
      title: "Trigonometrijske jednačine",
      summary:
        "Naučićeš da rešavaš osnovne trigonometrijske jednačine sin x = a, cos x = a, tan x = a i cot x = a i da zapisuješ opšta rešenja.",
      plainTalk:
        "Trigonometrijske jednačine rešavamo tako što ih svedemo na osnovni oblik, na primer sin x = 1/2, a zatim pronađemo sve uglove koji zadovoljavaju tu jednakost. Pošto su sinus i kosinus periodične funkcije, rešenja se ponavljaju svakih 360°, odnosno 2π, pa ih zapisujemo u obliku nizova sa celobrojnim parametrom k. Kod tangensa i kotangensa period je 180°, odnosno π, a ako je u zadatku dat ograničen interval, iz opšteg rešenja izdvajamo samo one uglove koji u njega pripadaju.",
      why: "Trigonometrijske jednačine su neizostavne u fizici pri analizi oscilacija, talasa i naizmenične struje, a redovno se pojavljuju i na prijemnim ispitima i takmičenjima.",
      uses: [
        "Nalaženje trenutaka kada je klatno u ravnotežnom položaju",
        "Rešavanje jednačina u analizi naizmenične struje i talasa",
        "Zadaci sa prijemnih ispita i trigonometrijske nejednakosti",
      ],
      notes: [
        {
          title: "Jednačina sin x = a",
          text: "Za |a| > 1 jednačina sin x = a nema rešenja jer sinus uzima vrednosti samo između −1 i 1. Za |a| ≤ 1 rešenja se dobijaju preko funkcije arcsin i ponavljaju svakih 2π, pri čemu postoje dva niza rešenja simetrična u odnosu na π/2.",
          formula: "sin x = a, |a| ≤ 1: x = arcsin a + 2kπ ili x = π − arcsin a + 2kπ, k ∈ ℤ",
        },
        {
          title: "Jednačina cos x = a",
          text: "Kosinus je parna funkcija, pa rešenja jednačine cos x = a dolaze u parovima ± arccos a i ponavljaju se svakih 2π. Kao i kod sinusa, za |a| > 1 realnih rešenja nema.",
          formula: "cos x = a, |a| ≤ 1: x = ± arccos a + 2kπ, k ∈ ℤ",
        },
        {
          title: "Jednačina tan x = a i cot x = a",
          text: "Tangens i kotangens uzimaju sve realne vrednosti, ali im je osnovni period π, a ne 2π. Zato se svako rešenje dobijeno preko arctan ili arccot ponavlja za kπ, uz uslov da su funkcije definisane.",
          formula: "tan x = a ⇔ x = arctan a + kπ, k ∈ ℤ · cot x = a ⇔ x = arccot a + kπ, k ∈ ℤ",
        },
        {
          title: "Specijalne vrednosti",
          text: "Za najčešće vrednosti sinusa i kosinusa (0, 1/2, √2/2, √3/2, 1 i njihove negative) rešenja treba znati napamet, jer se zadaci najčešće svode upravo na njih. Na primer, sin x = 1/2 daje x = π/6 + 2kπ ili x = 5π/6 + 2kπ.",
          formula:
            "sin x = 0 ⇔ x = kπ · cos x = 0 ⇔ x = π/2 + kπ · sin x = 1 ⇔ x = π/2 + 2kπ · cos x = −1 ⇔ x = π + 2kπ",
        },
        {
          title: "Svođenje i smena",
          text: "Složenije jednačine svodimo na osnovni oblik faktorisanjem, primenom adicionih formula ili smenom t = sin x, odnosno t = cos x. Za smenu mora važiti |t| ≤ 1, a rešenja izvan tog opsega odbacujemo.",
          formula: "t = sin x ili t = cos x, |t| ≤ 1",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu 2 sin x − 1 = 0.",
          steps: [
            { work: "2 sin x = 1 → sin x = 1/2.", note: "Izrazi sinus." },
            { work: "Osnovni uglovi su π/6 i π − π/6 = 5π/6.", note: "Sinus je 1/2 u I i II kvadrantu." },
            { work: "Dodaj period 2kπ: x = π/6 + 2kπ ili x = 5π/6 + 2kπ, k ∈ ℤ.", note: "Opšte rešenje." },
          ],
          answer: "x = π/6 + 2kπ ili x = 5π/6 + 2kπ, k ∈ ℤ",
        },
        {
          problem: "Reši jednačinu 2 cos²x − cos x = 0.",
          steps: [
            { work: "Faktoriši: cos x(2 cos x − 1) = 0.", note: "Zajednički faktor cos x." },
            { work: "cos x = 0 → x = π/2 + kπ, k ∈ ℤ.", note: "Nule kosinusa." },
            { work: "2 cos x − 1 = 0 → cos x = 1/2 → x = ±π/3 + 2kπ, k ∈ ℤ.", note: "cos(π/3) = 1/2." },
          ],
          answer: "x = π/2 + kπ ili x = ±π/3 + 2kπ, k ∈ ℤ",
        },
        {
          problem: "Reši jednačinu sin x = −1/2 na intervalu [0, 2π].",
          steps: [
            { work: "Osnovni ugao za sin x = 1/2 je π/6.", note: "Sinus je negativan u III i IV kvadrantu." },
            { work: "Na [0, 2π] rešenja su x = π + π/6 = 7π/6 i x = 2π − π/6 = 11π/6.", note: "Dodaj π u III, odnosno oduzmi od 2π u IV kvadrantu." },
            { work: "Provera: sin(7π/6) = −1/2 i sin(11π/6) = −1/2.", note: "Oba ugla pripadaju intervalu." },
          ],
          answer: "x = 7π/6 i x = 11π/6",
        },
      ],
      watchOut: [
        "Jednačina sin x = a ima rešenja samo za |a| ≤ 1; na primer sin x = 3/2 nema rešenja.",
        "Kod sinusa i kosinusa ne zaboravi oba niza rešenja: sin x = 1/2 daje i π/6 + 2kπ i 5π/6 + 2kπ.",
        "Kod tangensa i kotangensa period je π, pa se dodaje kπ, a ne 2kπ.",
      ],
      keyPoints: [
        "sin x = a: x = arcsin a + 2kπ ili x = π − arcsin a + 2kπ, k ∈ ℤ (|a| ≤ 1).",
        "cos x = a: x = ± arccos a + 2kπ, k ∈ ℤ (|a| ≤ 1).",
        "tan x = a: x = arctan a + kπ; cot x = a: x = arccot a + kπ, k ∈ ℤ.",
        "Smena t = sin x ili t = cos x mora zadovoljiti |t| ≤ 1.",
      ],
      quiz: [
        {
          prompt: "Koliko rešenja jednačine sin x = 1/2 ima na intervalu [0, 2π]?",
          answer: "2",
          kind: "integer",
          explanation: "Na intervalu [0, 2π] rešenja su x = π/6 i x = 5π/6, dakle ima ih 2.",
          steps: ["Nađi uglove u [0, 2π] sa sinusom 1/2: π/6 i 5π/6.", "Broj rešenja je 2."],
        },
        {
          prompt: "Za koliko stepeni se najmanje razlikuju dva susedna rešenja jednačine tan x = 1?",
          answer: "180",
          kind: "integer",
          explanation: "Osnovni period tangensa je π radijana, što iznosi 180°, pa se susedna rešenja razlikuju za 180°.",
          steps: ["Period tangensa je π.", "Pretvori u stepene: π = 180°."],
        },
        {
          prompt: "Opšte rešenje jednačine tan x = √3 je:",
          answer: "x = π/3 + kπ, k ∈ ℤ",
          options: ["x = π/3 + 2kπ, k ∈ ℤ", "x = π/6 + kπ, k ∈ ℤ", "x = 2π/3 + kπ, k ∈ ℤ", "x = π/3 + kπ, k ∈ ℤ"],
          explanation: "tan(π/3) = √3, a period tangensa je π, pa je x = π/3 + kπ, k ∈ ℤ.",
          steps: ["Nađi osnovni ugao: tan(π/3) = √3.", "Dodaj period π: x = π/3 + kπ, k ∈ ℤ."],
        },
        {
          prompt: "Rešenje jednačine 2 cos²x = 1 koje pripada intervalu [0, π/2] je:",
          answer: "π/4",
          options: ["π/6", "π/4", "π/3", "3π/4"],
          explanation: "cos²x = 1/2, pa je cos x = √2/2 u intervalu [0, π/2], odnosno x = π/4.",
          steps: [
            "Podeli sa 2: cos²x = 1/2.",
            "Na [0, π/2] kosinus je pozitivan, pa je cos x = √2/2.",
            "Iz cos x = √2/2 sledi x = π/4.",
          ],
        },
        {
          prompt: "Skup svih rešenja jednačine sin x = 0 je:",
          answer: "x = kπ, k ∈ ℤ",
          options: ["x = π/2 + kπ, k ∈ ℤ", "x = 2kπ, k ∈ ℤ", "x = kπ, k ∈ ℤ", "x = π/4 + kπ, k ∈ ℤ"],
          explanation: "Sinus je nula u tačkama 0, π, 2π, ..., pa je opšte rešenje x = kπ, k ∈ ℤ.",
          steps: ["Nule sinusa su 0, π, 2π, ...", "Zapiši ih u obliku x = kπ, k ∈ ℤ."],
        },
      ],
    },
    {
      slug: "sinusna-i-kosinusna-teorema",
      unitId: "s2-trigonometrija",
      title: "Sinusna i kosinusna teorema",
      summary:
        "Naučićeš sinusnu i kosinusnu teoremu i kako da pomoću njih izračunaš stranice, uglove, poluprečnik opisane kružnice i površinu trougla.",
      plainTalk:
        "Sinusna i kosinusna teorema povezuju stranice i uglove proizvoljnog trougla, ne samo pravouglog. Sinusna teorema kaže da su odnosi stranica i sinusa njima naspramnih uglova stalni i jednaki prečniku opisane kružnice, pa je zgodna kada znaš ugao i njemu naspramnu stranicu. Kosinusna teorema je uopštenje Pitagorine teoreme: kvadrat stranice jednak je zbiru kvadrata druge dve stranice umanjenom za dvostruki proizvod tih stranica i kosinusa ugla između njih.",
      why: "Ove dve teoreme omogućavaju rešavanje svakog trougla, pa se koriste u geodeziji, navigaciji, astronomiji i tehničkim proračunima, a čest su deo prijemnih ispita.",
      uses: [
        "Računanje nepoznatih stranica i uglova proizvoljnog trougla",
        "Određivanje rastojanja u geodeziji i navigaciji",
        "Nalaženje poluprečnika opisane kružnice i površine trougla",
      ],
      notes: [
        {
          title: "Sinusna teorema",
          text: "Odnos stranice i sinusa naspramnog ugla isti je za sve tri stranice trougla i jednak je prečniku (dvostrukom poluprečniku) kružnice opisane oko trougla. Koristi se kada su poznati ugao i stranica naspram njega.",
          formula: "[[a/sin α]] = [[b/sin β]] = [[c/sin γ]] = 2R",
        },
        {
          title: "Kosinusna teorema",
          text: "Kvadrat bilo koje stranice trougla jednak je zbiru kvadrata druge dve stranice umanjenom za dvostruki proizvod tih stranica i kosinusa ugla koji one zaklapaju. Iz nje se izračunava treća stranica iz dve stranice i ugla između njih, ali i ugao iz sve tri stranice.",
          formula: "a² = b² + c² − 2bc cos α · cos α = [[b² + c² − a²/2bc]]",
        },
        {
          title: "Pitagorina teorema kao poseban slučaj",
          text: "Ako je ugao α pravi (α = 90°), tada je cos α = 0, pa kosinusna teorema prelazi u a² = b² + c². Za oštar ugao kosinus je pozitivan pa je a² < b² + c², a za tup ugao je a² > b² + c².",
          formula: "α = 90° ⇒ a² = b² + c²",
        },
        {
          title: "Površina trougla",
          text: "Površina trougla može se izračunati kao polovina proizvoda dve stranice i sinusa ugla između njih, preko poluprečnika opisane kružnice i proizvoda svih stranica, ili kao proizvod poluobima i poluprečnika upisane kružnice.",
          formula: "P = [[ab sin γ/2]] = [[abc/4R]] = r · s, s = [[a + b + c/2]]",
        },
        {
          title: "Rešavanje trougla",
          text: "Trougao je određen sa tri elementa, od kojih je barem jedan stranica. Za SUS i SSS koristimo kosinusnu teoremu, za USU i UUS sinusnu, dok kod SSU (dve stranice i ugao naspram jedne) sinusna teorema može dati nula, jedno ili dva rešenja.",
          formula: "SUS, SSS → kosinusna teorema · USU, UUS → sinusna teorema · SSU → 0, 1 ili 2 rešenja",
        },
      ],
      examples: [
        {
          problem: "U trouglu su b = 7 cm, c = 5 cm i α = 60°. Nađi stranicu a.",
          steps: [
            { work: "a² = b² + c² − 2bc cos α.", note: "Kosinusna teorema." },
            { work: "a² = 7² + 5² − 2 · 7 · 5 · cos 60° = 49 + 25 − 70 · (1/2).", note: "Uvrsti poznate vrednosti." },
            { work: "a² = 74 − 35 = 39 → a = √39 cm ≈ 6,24 cm.", note: "Dužina je pozitivna." },
          ],
          answer: "a = √39 cm ≈ 6,24 cm",
        },
        {
          problem: "U trouglu su a = 8 cm, α = 45° i β = 60°. Nađi stranicu b.",
          steps: [
            { work: "Po sinusnoj teoremi: b/sin β = a/sin α.", note: "Uparivanje stranice i naspramnog ugla." },
            { work: "b = a · sin β / sin α = 8 · (√3/2) / (√2/2).", note: "Uvrsti vrednosti." },
            { work: "b = 8 · √3/√2 = 8 · √6/2 = 4√6 cm ≈ 9,80 cm.", note: "Racionališi koren." },
          ],
          answer: "b = 4√6 cm ≈ 9,80 cm",
        },
        {
          problem: "Trougao ima stranice a = 5 cm, b = 7 cm i c = 8 cm. Nađi njegov najveći ugao.",
          steps: [
            { work: "Najveći ugao je naspram najveće stranice c = 8, dakle tražimo γ.", note: "Veća stranica leži naspram većeg ugla." },
            { work: "cos γ = (a² + b² − c²)/(2ab) = (25 + 49 − 64)/(2 · 5 · 7) = 10/70 = 1/7.", note: "Kosinusna teorema rešena po cos γ." },
            { work: "γ = arccos(1/7) ≈ 81,79°.", note: "Kosinus je pozitivan, pa je ugao oštar." },
          ],
          answer: "γ ≈ 81,79°",
        },
      ],
      watchOut: [
        "U kosinusnoj teoremi a² = b² + c² − 2bc cos α ugao α je onaj koji zaklapaju stranice b i c, odnosno naspram stranice a; ne mešaj ga sa uglovima β i γ.",
        "Kod sinusne teoreme sinus nije injektivan na (0, π), pa kod SSU zadatka sin β = 1/2 daje β = 30° ili 150°; proveri da li oba ugla mogu da postoje u trouglu.",
        "U kosinusnoj teoremi svi sabirci idu sa minusom: a² = b² + c² − 2bc cos α, a ne + 2bc cos α.",
      ],
      keyPoints: [
        "Sinusna teorema: a/sin α = b/sin β = c/sin γ = 2R.",
        "Kosinusna teorema: a² = b² + c² − 2bc cos α.",
        "Za α = 90° kosinusna teorema prelazi u Pitagorinu: a² = b² + c².",
        "Površina: P = (1/2) ab sin γ = abc/(4R) = r·s.",
      ],
      quiz: [
        {
          prompt: "U trouglu su b = 4 cm, c = 6 cm i α = 60°. Koliko je a² (u cm²)?",
          answer: "28",
          kind: "integer",
          explanation: "a² = 4² + 6² − 2 · 4 · 6 · cos 60° = 16 + 36 − 48 · (1/2) = 52 − 24 = 28.",
          steps: [
            "Primeni kosinusnu teoremu: a² = b² + c² − 2bc cos α.",
            "Uvrsti: 16 + 36 − 2 · 4 · 6 · (1/2) = 52 − 24 = 28.",
          ],
        },
        {
          prompt: "U trouglu su a = 6 cm, α = 30° i β = 90°. Koliko je b u cm?",
          answer: "12",
          kind: "integer",
          explanation: "Po sinusnoj teoremi b = a · sin β / sin α = 6 · 1 / (1/2) = 12 cm.",
          steps: ["Zapiši b/sin β = a/sin α.", "Uvrsti: b = 6 · sin 90° / sin 30° = 6 · 1 / (1/2) = 12."],
        },
        {
          prompt: "U trouglu su a = 3 cm, b = 5 cm i ugao γ = 120° između njih. Stranica c je:",
          answer: "7 cm",
          options: ["√19 cm", "7 cm", "8 cm", "6 cm"],
          explanation: "c² = 3² + 5² − 2 · 3 · 5 · cos 120° = 9 + 25 − 30 · (−1/2) = 49, pa je c = 7 cm.",
          steps: [
            "Uvrsti u kosinusnu teoremu: c² = 9 + 25 − 30 · (−1/2).",
            "Izračunaj c² = 34 + 15 = 49, pa je c = 7 cm.",
          ],
        },
        {
          prompt: "Površina trougla sa stranicama b = 6 cm i c = 8 cm i uglom α = 30° između njih je:",
          answer: "12 cm²",
          options: ["24 cm²", "48 cm²", "12 cm²", "6 cm²"],
          explanation: "P = (1/2) · 6 · 8 · sin 30° = 24 · (1/2) = 12 cm².",
          steps: ["Primeni P = (1/2) bc sin α.", "Izračunaj P = (1/2) · 6 · 8 · (1/2) = 12 cm²."],
        },
        {
          prompt: "Sinusna teorema glasi:",
          answer: "a/sin α = b/sin β = c/sin γ = 2R",
          options: [
            "a/sin α = b/sin β = c/sin γ = R",
            "a² = b² + c² − 2bc cos α",
            "a/sin β = b/sin α = c/sin γ = 2R",
            "a/sin α = b/sin β = c/sin γ = 2R",
          ],
          explanation: "Odnosi stranica i sinusa naspramnih uglova jednaki su prečniku opisane kružnice 2R.",
          steps: [
            "Podseti se: stranica se uparuje sa sinusom naspramnog ugla.",
            "Zato je a/sin α = b/sin β = c/sin γ = 2R.",
          ],
        },
      ],
    },
    {
      slug: "primene-trigonometrije-u-geometriji",
      unitId: "s2-trigonometrija",
      title: "Primene trigonometrije u geometriji",
      summary:
        "Naučićeš kako se trigonometrija primenjuje na pravougli i jednakokraki trougao, pravilne mnogouglove, površine figura i uglove elevacije.",
      plainTalk:
        "Trigonometrija je najkorisnija kada neku geometrijsku figuru uspešno podelimo na pravougli trougao: tada katete i hipotenuza postaju sinus, kosinus i tangens poznatog ugla. U jednakokrakom i pravilnom mnogouglu visina iz temena osnove deli figuru na dva podudarna pravougla trougla, pa se nepoznate dužine i površine nalaze gotovo automatski. Isti pristup rešava i praktične zadatke sa uglovima elevacije i depresije, gde je tangens ugla odnos visine i horizontalnog rastojanja.",
      why: "Primene trigonometrije omogućavaju merenje nepristupačnih visina i rastojanja, proračun površina pravilnih figura i rešavanje geometrijskih zadataka koji se često pojavljuju na prijemnim ispitima.",
      uses: [
        "Računanje visine zgrade, drveta ili planine pomoću ugla gledanja",
        "Određivanje površine pravilnog mnogougla i trougla",
        "Rešavanje geometrijskih zadataka sa jednakokrakim trouglom",
      ],
      notes: [
        {
          title: "Pravougli trougao",
          text: "U pravouglom trouglu sa katetama a i b, hipotenuzom c i uglom α naspram katete a važi da je sinus odnos naspramne katete i hipotenuze, kosinus odnos nalegle katete i hipotenuze, a tangens odnos naspramne i nalegle katete.",
          formula:
            "sin α = [[a/c]] = [[naspramna/hipotenuza]] · cos α = [[b/c]] = [[nalegla/hipotenuza]] · tan α = [[a/b]] = [[naspramna/nalegla]]",
        },
        {
          title: "Jednakokraki i jednakostranični trougao",
          text: "U jednakokrakom trouglu visina na osnovicu deli ugao pri vrhu na pola i osnovicu na dva jednaka dela, pa nastaju dva podudarna pravougla trougla. U jednakostraničnom trouglu stranice a visina je a√3/2, a površina a²√3/4.",
          formula: "h = [[a√3/2]] · P = [[a²√3/4]]",
        },
        {
          title: "Površina preko trigonometrije",
          text: "Površina trougla jednaka je polovini proizvoda dve stranice i sinusa ugla između njih, a površina paralelograma proizvodu susednih stranica i sinusa ugla između njih. Za romb sa stranicom a i uglom α važi P = a² sin α.",
          formula: "P△ = [[ab sin γ/2]] · P▱ = ab sin α · P_romba = a² sin α",
        },
        {
          title: "Pravilan mnogougao",
          text: "Pravilan n-tougao upisan u krug poluprečnika R deli se na n jednakih jednakokrakih trouglova sa uglom 360°/n pri centru. Stranica je a = 2R sin(180°/n), apotema r = R cos(180°/n), a površina je polovina proizvoda obima i apoteme.",
          formula: "a = 2R sin[[180°/n]] · r = R cos[[180°/n]] · P = [[n a r/2]]",
        },
        {
          title: "Ugao elevacije i depresije",
          text: "Ugao elevacije je ugao između horizontalne linije gledanja i pravca prema objektu koji je iznad posmatrača, a ugao depresije je ugao prema objektu ispod posmatrača. U pravouglom trouglu koji obrazuju posmatrač, podnožje objekta i vrh objekta važi tan α = visina / horizontalno rastojanje.",
          formula: "tan α = [[h/d]] · h = d · tan α",
        },
      ],
      examples: [
        {
          problem: "U pravouglom trouglu hipotenuza je c = 10 cm, a ugao α naspram katete a iznosi 30°. Nađi katete i površinu trougla.",
          steps: [
            { work: "a = c · sin α = 10 · sin 30° = 10 · (1/2) = 5 cm.", note: "Kateta naspram ugla α." },
            { work: "b = c · cos α = 10 · cos 30° = 10 · (√3/2) = 5√3 cm.", note: "Nalegla kateta." },
            { work: "P = (1/2) · a · b = (1/2) · 5 · 5√3 = 25√3/2 cm² ≈ 21,65 cm².", note: "Površina pravouglog trougla." },
          ],
          answer: "a = 5 cm, b = 5√3 cm, P = 25√3/2 cm² ≈ 21,65 cm²",
        },
        {
          problem: "Sa tačke na tlu udaljene 20 m od podnožja zgrade ugao elevacije vrha zgrade je 60°. Kolika je visina zgrade?",
          steps: [
            { work: "Zgrada, rastojanje do podnožja i linija gledanja obrazuju pravougli trougao.", note: "Ugao elevacije je na tlu, naspram visine." },
            { work: "tan 60° = h / 20 → h = 20 · tan 60° = 20√3 m.", note: "tan α = naspramna / nalegla kateta." },
            { work: "h ≈ 20 · 1,732 = 34,64 m.", note: "Približna vrednost." },
          ],
          answer: "h = 20√3 m ≈ 34,64 m",
        },
        {
          problem: "Kolika je površina pravilnog šestougla upisanog u krug poluprečnika R = 6 cm?",
          steps: [
            { work: "Centralni ugao je 360°/6 = 60°, pa je stranica a = 2R sin 30° = 2 · 6 · (1/2) = 6 cm.", note: "Za šestougao važi a = R." },
            { work: "Apotema r = R cos 30° = 6 · (√3/2) = 3√3 cm.", note: "Rastojanje od centra do stranice." },
            { work: "P = (1/2) · n · a · r = (1/2) · 6 · 6 · 3√3 = 54√3 cm² ≈ 93,53 cm².", note: "Podeljen na 6 jednakostraničnih trouglova." },
          ],
          answer: "P = 54√3 cm² ≈ 93,53 cm²",
        },
      ],
      watchOut: [
        "Kod ugla elevacije koristi tan α = visina / horizontalno rastojanje, a ne sinus, jer je kosa linija gledanja hipotenuza.",
        "U jednakokrakom trouglu visina na osnovicu deli ugao na pola i osnovicu na dva jednaka dela; u pravouglom trouglu koristi polovinu ugla i polovinu osnovice.",
        "Površina trougla preko dve stranice i ugla zahteva ugao između tih stranica: P = (1/2) ab sin γ, a ne bilo koji ugao trougla.",
      ],
      keyPoints: [
        "U pravouglom trouglu: kateta naspram α je c sin α, a nalegla kateta je c cos α.",
        "P△ = (1/2) ab sin γ; P▱ = ab sin α; P romba = a² sin α.",
        "Pravilan n-tougao: a = 2R sin(180°/n), r = R cos(180°/n), P = (1/2) n a r.",
        "Ugao elevacije: tan α = visina / horizontalno rastojanje.",
      ],
      quiz: [
        {
          prompt: "U pravouglom trouglu hipotenuza je 12 cm, a ugao naspram katete a je 30°. Koliko je a u cm?",
          answer: "6",
          kind: "integer",
          explanation: "a = c sin 30° = 12 · (1/2) = 6 cm.",
          steps: ["Kateta naspram ugla je proizvod hipotenuze i sinusa ugla.", "Izračunaj a = 12 · (1/2) = 6 cm."],
        },
        {
          prompt: "U trouglu su b = 8 cm, c = 5 cm i ugao α = 30° između njih. Kolika je površina trougla u cm²?",
          answer: "10",
          kind: "integer",
          explanation: "P = (1/2) · 8 · 5 · sin 30° = 20 · (1/2) = 10 cm².",
          steps: ["Primeni P = (1/2) bc sin α.", "Izračunaj P = (1/2) · 8 · 5 · (1/2) = 10 cm²."],
        },
        {
          prompt: "Ugao elevacije vrha stuba sa tačke na tlu udaljene 12 m od podnožja je 45°. Kolika je visina stuba?",
          answer: "12 m",
          options: ["6 m", "12 m", "12√3 m", "6√3 m"],
          explanation: "h = 12 · tan 45° = 12 · 1 = 12 m.",
          steps: ["Zapiši tan 45° = h / 12.", "Izračunaj h = 12 · 1 = 12 m."],
        },
        {
          prompt: "Površina pravilnog šestougla stranice a = 4 cm je:",
          answer: "24√3 cm²",
          options: ["12√3 cm²", "16√3 cm²", "24√3 cm²", "96√3 cm²"],
          explanation: "Šestougao se sastoji od 6 jednakostraničnih trouglova, pa je P = 6 · (a²√3/4) = 6 · (16√3/4) = 24√3 cm².",
          steps: ["Površina jednakostraničnog trougla stranice 4 je 4√3 cm².", "Pomnoži sa 6: 6 · 4√3 = 24√3 cm²."],
        },
        {
          prompt: "U trouglu sa stranicama a i b i uglom γ između njih, površina je:",
          answer: "(1/2) ab sin γ",
          options: ["(1/2) ab cos γ", "ab sin γ", "(1/2) ab tan γ", "(1/2) ab sin γ"],
          explanation: "Površina trougla jednaka je polovini proizvoda dve stranice i sinusa ugla između njih: P = (1/2) ab sin γ.",
          steps: ["Visina na stranicu a jednaka je b sin γ.", "Zato je P = (1/2) · a · b sin γ."],
        },
      ],
    },
    {
      slug: "rastojanje-sredina-duzi-i-vektori",
      unitId: "s2-analiticka-geometrija",
      title: "Rastojanje, sredina duži i vektori",
      summary:
        "Naučićeš rastojanje između tačaka, koordinate sredine duži i težišta trougla, kao i osnovne operacije sa vektorima u ravni.",
      plainTalk:
        "U koordinatnoj ravni svaka tačka ima svoje koordinate, pa se rastojanje između dve tačke računa pomoću Pitagorine teoreme kao kvadratni koren zbira kvadrata razlika x-koordinata i y-koordinata. Sredina duži je tačka čije su koordinate aritmetičke sredine odgovarajućih koordinata krajnjih tačaka, a vektor od tačke A do tačke B zapisujemo kao par brojeva (x₂ − x₁, y₂ − y₁). Vektore možemo sabirati, oduzimati i množiti brojem, a njihov intenzitet je dužina odgovarajuće duži.",
      why: "Koordinatni zapis rastojanja i vektora omogućava da geometrijske probleme rešavamo računski, bez konstrukcije, što je osnova analitičke geometrije, fizike i računarske grafike.",
      uses: [
        "Izračunavanje rastojanja između tačaka na karti ili u koordinatnom sistemu",
        "Određivanje sredine duži i težišta trougla iz koordinata temena",
        "Sabiranje vektora sila i brzina u fizici",
      ],
      notes: [
        {
          title: "Rastojanje između tačaka",
          text: "Rastojanje između dve tačke u koordinatnoj ravni izračunava se primenom Pitagorine teoreme na pravougli trougao čije su katete razlike x-koordinata i y-koordinata tih tačaka. Rastojanje je uvek nenegativno.",
          formula: "d(A, B) = √((x₂ − x₁)² + (y₂ − y₁)²)",
        },
        {
          title: "Sredina duži",
          text: "Sredina duži AB je tačka S koja duž deli na dva jednaka dela. Njene koordinate jednake su aritmetičkim sredinama odgovarajućih koordinata tačaka A i B.",
          formula: "S([[x₁ + x₂/2]], [[y₁ + y₂/2]])",
        },
        {
          title: "Težište trougla",
          text: "Težište trougla je tačka u kojoj se seku sve tri težišnice, a njegove koordinate su aritmetičke sredine koordinata sva tri temena. Težište deli svaku težišnicu u odnosu 2 : 1 računajući od temena.",
          formula: "T([[x₁ + x₂ + x₃/3]], [[y₁ + y₂ + y₃/3]])",
        },
        {
          title: "Vektori i operacije",
          text: "Vektor AB ima koordinate kraj minus početak, a njegov intenzitet je dužina duži AB. Vektori se sabiraju i oduzimaju po koordinatama, a množenje vektora skalarom množi svaku koordinatu tim brojem.",
          formula:
            "AB = (x₂ − x₁, y₂ − y₁) · |AB| = √(x² + y²) · a ± b = (a₁ ± b₁, a₂ ± b₂) · k·a = (k a₁, k a₂)",
        },
        {
          title: "Jednaki i suprotni vektori",
          text: "Dva vektora su jednaka ako imaju iste koordinate, bez obzira na to gde im je početna tačka; to znači da ih možemo prenositi paralelno. Vektor BA je suprotan vektoru AB, odnosno BA = −AB.",
          formula: "BA = −AB · AB = CD ⇔ B − A = D − C",
        },
      ],
      examples: [
        {
          problem: "Date su tačke A(−2, 3) i B(4, −5). Nađi rastojanje AB i sredinu duži AB.",
          steps: [
            { work: "d(A, B) = √((4 − (−2))² + (−5 − 3)²) = √(6² + (−8)²).", note: "Razlike koordinata." },
            { work: "d(A, B) = √(36 + 64) = √100 = 10.", note: "Rastojanje je 10." },
            { work: "S = ((−2 + 4)/2, (3 + (−5))/2) = (2/2, −2/2) = (1, −1).", note: "Aritmetičke sredine koordinata." },
          ],
          answer: "d(A, B) = 10, S(1, −1)",
        },
        {
          problem: "Dati su vektori a = (6, 4) i b = (2, 0). Nađi vektor c = 2a − 3b i njegov intenzitet.",
          steps: [
            { work: "2a = (12, 8), 3b = (6, 0).", note: "Množenje vektora skalarom." },
            { work: "c = 2a − 3b = (12 − 6, 8 − 0) = (6, 8).", note: "Oduzmi koordinate." },
            { work: "|c| = √(6² + 8²) = √(36 + 64) = √100 = 10.", note: "Intenzitet vektora." },
          ],
          answer: "c = (6, 8), |c| = 10",
        },
        {
          problem: "Trougao ima temena A(1, 2), B(5, −1) i C(−3, 4). Nađi koordinate težišta T.",
          steps: [
            { work: "x_T = (1 + 5 + (−3))/3 = 3/3 = 1.", note: "Aritmetička sredina x-koordinata." },
            { work: "y_T = (2 + (−1) + 4)/3 = 5/3.", note: "Aritmetička sredina y-koordinata." },
          ],
          answer: "T(1, 5/3)",
        },
      ],
      watchOut: [
        "Rastojanje koristi razlike koordinata na kvadrat: (x₂ − x₁)², a ne zbir (x₂ + x₁)².",
        "Sredina duži deli zbirove koordinata sa 2, a težište trougla sa 3; ne pomešaj ove imenioce.",
        "Vektor AB je „kraj minus početak“, dakle (x₂ − x₁, y₂ − y₁), a ne (x₁ − x₂, y₁ − y₂) — to je vektor BA.",
      ],
      keyPoints: [
        "d(A, B) = √((x₂ − x₁)² + (y₂ − y₁)²).",
        "Sredina duži: S((x₁ + x₂)/2, (y₁ + y₂)/2); težište: T((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).",
        "Vektor AB = (x₂ − x₁, y₂ − y₁), a intenzitet |AB| = √(x² + y²).",
        "Vektori se sabiraju po koordinatama, a množenje skalarom k množi svaku koordinatu sa k.",
      ],
      quiz: [
        {
          prompt: "Koliko je rastojanje između tačaka A(1, 2) i B(7, 10)?",
          answer: "10",
          kind: "integer",
          explanation: "d = √((7 − 1)² + (10 − 2)²) = √(36 + 64) = √100 = 10.",
          steps: ["Izračunaj razlike koordinata: 7 − 1 = 6 i 10 − 2 = 8.", "d = √(6² + 8²) = √100 = 10."],
        },
        {
          prompt: "Data su vektori a = (2, 3) i b = (1, 1). Koliko je intenzitet vektora a + b?",
          answer: "5",
          kind: "integer",
          explanation: "a + b = (3, 4), pa je |a + b| = √(3² + 4²) = √25 = 5.",
          steps: ["Saberi koordinate: a + b = (2 + 1, 3 + 1) = (3, 4).", "Izračunaj intenzitet: √(9 + 16) = 5."],
        },
        {
          prompt: "Sredina duži AB, gde je A(−3, 4) i B(5, −2), jeste tačka:",
          answer: "(1, 1)",
          options: ["(2, 1)", "(1, 1)", "(−1, 3)", "(4, −3)"],
          explanation: "S = ((−3 + 5)/2, (4 + (−2))/2) = (2/2, 2/2) = (1, 1).",
          steps: ["Saberi x-koordinate i podeli sa 2: (−3 + 5)/2 = 1.", "Saberi y-koordinate i podeli sa 2: (4 − 2)/2 = 1."],
        },
        {
          prompt: "Težište trougla sa temenima A(0, 0), B(6, 3) i C(3, 9) je:",
          answer: "(3, 4)",
          options: ["(9, 12)", "(4, 3)", "(3, 4)", "(2, 4)"],
          explanation: "x = (0 + 6 + 3)/3 = 3 i y = (0 + 3 + 9)/3 = 4, pa je T(3, 4).",
          steps: ["x_T = (0 + 6 + 3)/3 = 9/3 = 3.", "y_T = (0 + 3 + 9)/3 = 12/3 = 4."],
        },
        {
          prompt: "Vektor AB određen tačkama A(x₁, y₁) i B(x₂, y₂) ima koordinate:",
          answer: "(x₂ − x₁, y₂ − y₁)",
          options: ["(x₁ − x₂, y₁ − y₂)", "(x₁ + x₂, y₁ + y₂)", "(x₂ − y₁, y₂ − x₁)", "(x₂ − x₁, y₂ − y₁)"],
          explanation: "Vektor od A do B dobija se oduzimanjem koordinata početne tačke od koordinata krajnje tačke: (x₂ − x₁, y₂ − y₁).",
          steps: ["Početna tačka je A, krajnja B.", "Zato je AB = (x₂ − x₁, y₂ − y₁)."],
        },
      ],
    },
    {
      slug: "jednacina-prave-i-medjusobni-polozaj-pravih",
      unitId: "s2-analiticka-geometrija",
      title: "Jednačina prave i međusobni položaj pravih",
      summary:
        "Naučićeš oblike jednačine prave, koeficijent pravca, uslove paralelnosti i normalnosti i kako se nalazi presek dve prave.",
      plainTalk:
        "Prava u koordinatnoj ravni najčešće se zapisuje u eksplicitnom obliku y = kx + n, gde broj k pokazuje koliko se y promeni kada se x poveća za jedan, a n je mesto gde prava seče y-osu. Ako znaš dve tačke kroz koje prava prolazi, koeficijent pravca dobijaš kao količnik razlike y-koordinata i razlike x-koordinata, a zatim jednačinu sastavljaš pomoću jedne od tačaka. Dve prave su paralelne kada imaju isti koeficijent pravca, a normalne kada je proizvod njihovih koeficijenata pravca jednak −1.",
      why: "Jednačina prave je osnovni alat analitičke geometrije: njome se opisuju kretanja, trendovi i odnosi veličina, a koristi se u fizici, ekonomiji i računarskoj grafici.",
      uses: [
        "Modelovanje linearnog trenda i stope promene u ekonomiji",
        "Određivanje preseka putanja i pravaca u navigaciji",
        "Projektovanje puteva i krovnih nagiba preko koeficijenta pravca",
      ],
      notes: [
        {
          title: "Eksplicitni oblik prave",
          text: "Prava y = kx + n ima koeficijent pravca k koji je jednak tangensu ugla koji prava zaklapa sa pozitivnim smerom x-ose. Broj n je odsečak na y-osi, odnosno y-koordinata tačke u kojoj prava seče y-osu.",
          formula: "y = kx + n · k = tan α = [[y₂ − y₁/x₂ − x₁]]",
        },
        {
          title: "Implicitni oblik prave",
          text: "Opšti ili implicitni oblik jednačine prave je Ax + By + C = 0, gde A i B nisu oba nula. Iz njega se koeficijent pravca dobija kao k = −A/B (za B ≠ 0), a vektor (A, B) je normalan na pravu.",
          formula: "Ax + By + C = 0 · k = −[[A/B]] · normala (A, B)",
        },
        {
          title: "Prava kroz dve tačke",
          text: "Ako prava prolazi kroz tačke A(x₁, y₁) i B(x₂, y₂) sa x₁ ≠ x₂, njen koeficijent pravca je k = (y₂ − y₁)/(x₂ − x₁), a jednačina se zapisuje u obliku y − y₁ = k(x − x₁).",
          formula:
            "k = [[y₂ − y₁/x₂ − x₁]] · y − y₁ = k(x − x₁) · [[y − y₁/y₂ − y₁]] = [[x − x₁/x₂ − x₁]]",
        },
        {
          title: "Paralelnost i normalnost",
          text: "Dve prave sa koeficijentima pravca k₁ i k₂ su paralelne ako su im koeficijenti jednaki, a normalne ako im je proizvod koeficijenata −1. U implicitnom obliku paralelnost znači proporcionalnost koeficijenata A i B, a normalnost A₁A₂ + B₁B₂ = 0.",
          formula: "p₁ ∥ p₂ ⇔ k₁ = k₂ · p₁ ⊥ p₂ ⇔ k₁ · k₂ = −1",
        },
        {
          title: "Ugao između pravih",
          text: "Ugao između dve prave koje se seku računa se preko apsolutne vrednosti tangensa razlike njihovih koeficijenata pravca. Formula nije pogodna za normalne prave jer je imenilac tada nula, pa se tada ugao odmah prepoznaje kao 90°.",
          formula: "tan φ = |[[k₂ − k₁/1 + k₁ k₂]]|",
        },
      ],
      examples: [
        {
          problem: "Nađi jednačinu prave koja prolazi kroz tačke A(1, 2) i B(3, 8).",
          steps: [
            { work: "k = (8 − 2)/(3 − 1) = 6/2 = 3.", note: "Koeficijent pravca kroz dve tačke." },
            { work: "y − y₁ = k(x − x₁) → y − 2 = 3(x − 1).", note: "Tačka A(1, 2)." },
            { work: "y − 2 = 3x − 3 → y = 3x − 1.", note: "Sredi u eksplicitni oblik." },
            { work: "Provera za B: 3 · 3 − 1 = 8.", note: "Tačka B zadovoljava jednačinu." },
          ],
          answer: "y = 3x − 1",
        },
        {
          problem: "Data je prava 2x − 3y + 6 = 0. Nađi njen koeficijent pravca i jednačinu prave kroz tačku P(1, −2) koja je normalna na nju.",
          steps: [
            { work: "3y = 2x + 6 → y = (2/3)x + 2, pa je k = 2/3.", note: "Prebaci u eksplicitni oblik." },
            { work: "Normalna prava ima koeficijent k⊥ = −1/k = −3/2.", note: "Uslov normalnosti k · k⊥ = −1." },
            { work: "y − (−2) = (−3/2)(x − 1) → y + 2 = (−3/2)x + 3/2.", note: "Tačka P(1, −2)." },
            { work: "y = (−3/2)x − 1/2, odnosno 3x + 2y + 1 = 0.", note: "Provera: 3 · 1 + 2 · (−2) + 1 = 0." },
          ],
          answer: "k = 2/3; normalna prava: y = (−3/2)x − 1/2, tj. 3x + 2y + 1 = 0",
        },
        {
          problem: "Nađi presečnu tačku pravih 2x + 3y = 12 i x − y = 1.",
          steps: [
            { work: "Iz druge jednačine izrazi x: x = y + 1.", note: "Metod zamene." },
            { work: "Uvrsti u prvu: 2(y + 1) + 3y = 12 → 5y + 2 = 12 → y = 2.", note: "Reši po y." },
            { work: "x = y + 1 = 2 + 1 = 3.", note: "Vrati y u izraz za x." },
            { work: "Provera: 2 · 3 + 3 · 2 = 12 i 3 − 2 = 1.", note: "Tačka (3, 2) zadovoljava obe jednačine." },
          ],
          answer: "Presek je tačka (3, 2)",
        },
      ],
      watchOut: [
        "Za normalne prave važi k₁ · k₂ = −1, a ne k₁ = −k₂; horizontalna i vertikalna prava su normalne iako vertikalna nema koeficijent pravca.",
        "U implicitnom obliku Ax + By + C = 0 koeficijent pravca je k = −A/B, a normalni vektor je (A, B), a ne (B, A).",
        "Ako je x₁ = x₂, prava je vertikalna i njena jednačina je x = x₁; tada koeficijent pravca nije definisan.",
      ],
      keyPoints: [
        "y = kx + n: k je koeficijent pravca, n je odsečak na y-osi.",
        "Ax + By + C = 0: normalni vektor je (A, B), a k = −A/B (B ≠ 0).",
        "Kroz dve tačke: k = (y₂ − y₁)/(x₂ − x₁), y − y₁ = k(x − x₁).",
        "Paralelne prave: k₁ = k₂; normalne prave: k₁ · k₂ = −1.",
      ],
      quiz: [
        {
          prompt: "Prava prolazi kroz tačke A(1, 2) i B(4, 11). Koliki je njen koeficijent pravca k?",
          answer: "3",
          kind: "integer",
          explanation: "k = (11 − 2)/(4 − 1) = 9/3 = 3.",
          steps: ["Izračunaj razliku y-koordinata: 11 − 2 = 9.", "Izračunaj razliku x-koordinata: 4 − 1 = 3.", "Podeli: k = 9/3 = 3."],
        },
        {
          prompt: "Data je prava y = −2x + 5. Kolika je vrednost koeficijenta pravca prave koja je normalna na nju? (Odgovor upiši kao razlomak.)",
          answer: "1/2",
          kind: "fraction",
          explanation: "Za normalnu pravu k⊥ = −1/k = −1/(−2) = 1/2.",
          steps: ["Očitaj k = −2 iz jednačine y = −2x + 5.", "Izračunaj k⊥ = −1/k = −1/(−2) = 1/2."],
        },
        {
          prompt: "Prava kroz tačku A(2, −1) paralelna pravoj y = 3x + 4 ima jednačinu:",
          answer: "y = 3x − 7",
          options: ["y = 3x + 1", "y = 3x − 7", "y = −3x + 5", "y = 3x − 5"],
          explanation: "Paralelna prava ima k = 3, pa iz y − (−1) = 3(x − 2) sledi y = 3x − 7.",
          steps: [
            "Koeficijent pravca je k = 3.",
            "Uvrsti tačku A(2, −1): y + 1 = 3(x − 2).",
            "Sredi: y = 3x − 6 − 1 = 3x − 7.",
          ],
        },
        {
          prompt: "Presek pravih 2x + y = 7 i x − y = 2 jeste tačka:",
          answer: "(3, 1)",
          options: ["(1, 3)", "(3, 2)", "(3, 1)", "(2, 3)"],
          explanation: "Sabiranjem jednačina dobija se 3x = 9, x = 3, a zatim y = 1, pa je presek (3, 1).",
          steps: [
            "Saberi jednačine: (2x + y) + (x − y) = 7 + 2 → 3x = 9 → x = 3.",
            "Iz x − y = 2 sledi y = 3 − 2 = 1.",
            "Provera: 2 · 3 + 1 = 7.",
          ],
        },
        {
          prompt: "Prave y = k₁x + n₁ i y = k₂x + n₂ su paralelne (kada se ne poklapaju) ako i samo ako je:",
          answer: "k₁ = k₂",
          options: ["k₁ · k₂ = −1", "k₁ = −k₂", "k₁ · k₂ = 1", "k₁ = k₂"],
          explanation: "Paralelne prave zaklapaju isti ugao sa x-osom, pa imaju jednake koeficijente pravca: k₁ = k₂.",
          steps: ["Podseti se uslova paralelnosti pravih u eksplicitnom obliku.", "Prave su paralelne kada je k₁ = k₂."],
        },
      ],
    },
    {
      slug: "kruznica-i-njeni-oblici",
      unitId: "s2-analiticka-geometrija",
      title: "Kružnica i njeni oblici",
      summary:
        "Naučićeš kanonski i opšti oblik jednačine kružnice, kako se iz njih čitaju centar i poluprečnik i kako se dopunom do kvadrata prelazi iz jednog u drugi.",
      plainTalk:
        "Kružnica je skup svih tačaka u ravni koje su na istom rastojanju r od jedne fiksne tačke C, koju zovemo centar. Ako je centar C(p, q), tada udaljenost proizvoljne tačke (x, y) od centra zapisujemo pomoću Pitagorine teoreme, pa dobijamo kanonsku jednačinu (x − p)² + (y − q)² = r². Kada raširimo te zagrade, dobijamo opšti oblik x² + y² + Dx + Ey + F = 0, iz koga centar čitamo kao (−D/2, −E/2), a poluprečnik računamo dopunom do kvadrata.",
      why: "Kružnica je jedan od najvažnijih geometrijskih objekata i modeluje kretanje po krugu, talasne frontove i mehaničke delove, a jednačina kružnice je standardan deo zadataka iz analitičke geometrije.",
      uses: [
        "Određivanje centra i poluprečnika kružne putanje iz jednačine",
        "Provera da li tačka pripada kružnici zadatoj jednačinom",
        "Zadaci analitičke geometrije na prijemnim ispitima",
      ],
      notes: [
        {
          title: "Definicija kružnice",
          text: "Kružnica sa centrom C(p, q) i poluprečnikom r > 0 je skup svih tačaka M(x, y) ravni za koje je rastojanje CM jednako r. Kružnica je linija, dok je krug skup svih tačaka unutar i na kružnici; obim kružnice je 2rπ, a površina kruga r²π.",
          formula: "CM = r ⇔ √((x − p)² + (y − q)²) = r",
        },
        {
          title: "Kanonski oblik",
          text: "Kvadriranjem jednakosti CM = r dobijamo kanonsku (centriranu) jednačinu kružnice. Iz nje se centar C(p, q) i poluprečnik r čitaju direktno, pri čemu treba paziti na znakove u zagradama.",
          formula: "(x − p)² + (y − q)² = r² · centar C(p, q), poluprečnik r",
        },
        {
          title: "Opšti oblik",
          text: "Raširivanjem kanonskog oblika dobija se opšti oblik jednačine kružnice u kome su koeficijenti uz x² i y² jednaki 1, a nema člana xy. Iz njega se centar dobija kao (−D/2, −E/2), a poluprečnik kao polovina korena iz D² + E² − 4F, uz uslov da je taj izraz pozitivan.",
          formula: "x² + y² + Dx + Ey + F = 0 · C(−[[D/2]], −[[E/2]]) · r = [[√(D² + E² − 4F)/2]]",
        },
        {
          title: "Dopuna do kvadrata",
          text: "Da bismo iz opšteg oblika dobili kanonski, članove sa x grupišemo i dodajemo polovinu koeficijenta na kvadrat, isto činimo za y, a taj isti broj dodajemo i na desnu stranu jednačine. Tako se leva strana pretvara u zbir dva potpuna kvadrata.",
          formula: "x² + Dx = (x + [[D/2]])² − [[D²/4]]",
        },
        {
          title: "Kružnica kroz tačku",
          text: "Tačka A(x₀, y₀) pripada kružnici ako i samo ako je (x₀ − p)² + (y₀ − q)² = r²; ako je izraz manji od r², tačka je unutar kruga, a ako je veći, nalazi se izvan kružnice. Ako su poznati centar i jedna tačka kružnice, poluprečnik je rastojanje centra od te tačke.",
          formula: "A(x₀, y₀) ∈ k ⇔ (x₀ − p)² + (y₀ − q)² = r²",
        },
      ],
      examples: [
        {
          problem: "Nađi centar i poluprečnik kružnice (x − 3)² + (y + 2)² = 25.",
          steps: [
            { work: "Uporedi sa kanonskim oblikom (x − p)² + (y − q)² = r².", note: "p = 3, q = −2." },
            { work: "Centar je C(3, −2), a r² = 25 → r = 5.", note: "Poluprečnik je pozitivan koren." },
          ],
          answer: "C(3, −2), r = 5",
        },
        {
          problem: "Kružnica je zadata jednačinom x² + y² − 6x + 4y − 12 = 0. Odredi centar, poluprečnik i proveri da li tačka A(2, 2) pripada kružnici.",
          steps: [
            { work: "Grupiši: (x² − 6x) + (y² + 4y) = 12.", note: "Prebaci slobodan član." },
            { work: "Dopuni do kvadrata: (x² − 6x + 9) + (y² + 4y + 4) = 12 + 9 + 4 = 25.", note: "Dodaj 9 i 4 na obe strane." },
            { work: "(x − 3)² + (y + 2)² = 25 → C(3, −2), r = 5.", note: "Kanonski oblik." },
            { work: "Za A(2, 2): (2 − 3)² + (2 + 2)² = 1 + 16 = 17 ≠ 25, pa A nije na kružnici (unutar je kruga).", note: "17 < 25." },
          ],
          answer: "C(3, −2), r = 5; tačka A(2, 2) ne pripada kružnici (nalazi se unutar kruga)",
        },
        {
          problem: "Nađi jednačinu kružnice sa centrom C(−1, 4) koja prolazi kroz tačku A(2, 0).",
          steps: [
            { work: "r² = (2 − (−1))² + (0 − 4)² = 3² + (−4)² = 9 + 16 = 25.", note: "Rastojanje centra od tačke A." },
            { work: "r = 5, pa je (x + 1)² + (y − 4)² = 25.", note: "Uvrsti p = −1, q = 4, r² = 25." },
          ],
          answer: "(x + 1)² + (y − 4)² = 25",
        },
      ],
      watchOut: [
        "Iz (x − p)² + (y − q)² = r² centar je (p, q): kod (x + 3)² centar ima x = −3, a ne 3.",
        "Poluprečnik je r = √(desne strane), a ne r²; iz x² + y² = 25 sledi r = 5.",
        "U opštem obliku centar je (−D/2, −E/2) sa suprotnim znakom od koeficijenata D i E.",
      ],
      keyPoints: [
        "Kanonski oblik: (x − p)² + (y − q)² = r², centar C(p, q), poluprečnik r.",
        "Opšti oblik: x² + y² + Dx + Ey + F = 0, centar C(−D/2, −E/2).",
        "Poluprečnik: r = (1/2)√(D² + E² − 4F), uz D² + E² − 4F > 0.",
        "Dopuna do kvadrata prevodi opšti oblik u kanonski.",
      ],
      quiz: [
        {
          prompt: "Koliki je poluprečnik kružnice (x − 2)² + (y + 5)² = 49?",
          answer: "7",
          kind: "integer",
          explanation: "Iz kanonskog oblika r² = 49, pa je r = √49 = 7.",
          steps: ["Uporedi sa (x − p)² + (y − q)² = r² i očitaj r² = 49.", "Izračunaj r = √49 = 7."],
        },
        {
          prompt: "Kružnica je zadata jednačinom x² + y² − 4x + 6y − 3 = 0. Kolika je apscisa njenog centra?",
          answer: "2",
          kind: "integer",
          explanation: "Iz D = −4 apscisa centra je p = −D/2 = −(−4)/2 = 2.",
          steps: ["Očitaj D = −4.", "Izračunaj p = −D/2 = 4/2 = 2."],
        },
        {
          prompt: "Centar kružnice (x + 1)² + (y − 4)² = 9 je:",
          answer: "(−1, 4)",
          options: ["(1, −4)", "(−1, 4)", "(−1, −4)", "(1, 4)"],
          explanation: "Kanonski oblik (x − p)² + (y − q)² = r² daje p = −1 i q = 4, pa je centar (−1, 4).",
          steps: [
            "Zapiši (x + 1)² = (x − (−1))², pa je p = −1.",
            "Iz (y − 4)² sledi q = 4, pa je centar (−1, 4).",
          ],
        },
        {
          prompt: "Kružnica x² + y² + 2x − 8y + 8 = 0 ima centar i poluprečnik:",
          answer: "C(−1, 4), r = 3",
          options: ["C(1, −4), r = 3", "C(−1, 4), r = 9", "C(−1, 4), r = 3", "C(−2, 8), r = 3"],
          explanation: "Dopuna do kvadrata daje (x + 1)² + (y − 4)² = 9, pa je C(−1, 4) i r = 3.",
          steps: ["D = 2, E = −8, F = 8 → p = −1, q = 4.", "r² = (−1)² + 4² − 8 = 1 + 16 − 8 = 9, pa je r = 3."],
        },
        {
          prompt: "Tačka A(0, 3) u odnosu na kružnicu x² + y² = 9:",
          answer: "pripada kružnici",
          options: ["nalazi se unutar kružnice", "nalazi se izvan kružnice", "centar je kružnice", "pripada kružnici"],
          explanation: "Uvrsti A(0, 3): 0² + 3² = 9, pa jednakost važi i tačka A pripada kružnici.",
          steps: ["Izračunaj 0² + 3² = 9.", "Dobijena vrednost jednaka je desnoj strani 9, pa tačka pripada kružnici."],
        },
      ],
    },
    {
      slug: "medjusobni-polozaj-prave-i-kruznice",
      unitId: "s2-analiticka-geometrija",
      title: "Međusobni položaj prave i kružnice",
      summary:
        "Naučićeš kako se pomoću rastojanja centra od prave određuje da li je prava sečica, tangenta ili ne seče kružnicu, i kako se piše tangenta.",
      plainTalk:
        "Da bismo utvrdili kako prava stoji prema kružnici, ne moramo da rešavamo sistem jednačina: dovoljno je da izračunamo rastojanje d od centra kružnice do prave i uporedimo ga sa poluprečnikom r. Ako je d manje od r, prava ulazi u kružnicu i seče je u dve tačke; ako je d jednako r, prava je tangenta i dodiruje kružnicu u tačno jednoj tački; ako je d veće od r, prava je spoljašnja i nema zajedničkih tačaka. Tangenta je uvek normalna na poluprečnik u tački dodira, što nam daje i jednostavnu jednačinu tangente.",
      why: "Određivanje odnosa prave i kružnice koristi se u geometriji, konstrukcijama, kinematici i računarskoj grafici, a zadaci sa tangentom i sečicom redovni su na prijemnim ispitima.",
      uses: [
        "Ispitivanje da li prava putanje seče kružnu oblast",
        "Nalaženje jednačine tangente u zadatoj tački kružnice",
        "Računanje dužine tangente iz tačke van kružnice",
      ],
      notes: [
        {
          title: "Rastojanje tačke od prave",
          text: "Rastojanje tačke M(x₀, y₀) od prave Ax + By + C = 0 jednako je apsolutnoj vrednosti izraza Ax₀ + By₀ + C podeljenoj korenom iz A² + B². Pre primene formule pravu obavezno prebaci u opšti oblik Ax + By + C = 0.",
          formula: "d = [[|A x₀ + B y₀ + C|/√(A² + B²)]]",
        },
        {
          title: "Položaj prave i kružnice",
          text: "Neka je d rastojanje centra kružnice od prave, a r poluprečnik kružnice. Ako je d < r, prava je sečica i ima dve zajedničke tačke sa kružnicom; ako je d = r, prava je tangenta sa jednom zajedničkom tačkom; ako je d > r, prava ne seče kružnicu.",
          formula: "d < r → sečica · d = r → tangenta · d > r → nema preseka",
        },
        {
          title: "Tangenta u tački kružnice",
          text: "Tangenta na kružnicu u tački T je normalna na poluprečnik CT, pa za tangentu u tački T(x₀, y₀) kružnice (x − p)² + (y − q)² = r² važi da je vektor (x₀ − p, y₀ − q) normalni vektor tangente. Posebno, tangenta na x² + y² = r² u tački T(x₀, y₀) ima jednačinu x₀x + y₀y = r².",
          formula: "(x₀ − p)(x − p) + (y₀ − q)(y − q) = r² · x₀x + y₀y = r²",
        },
        {
          title: "Dužina tangente",
          text: "Ako je M tačka van kružnice sa centrom C i poluprečnikom r, a T dodirna tačka tangente iz M, tada je trougao MTC pravougli u T. Zato je dužina tangente t = √(MC² − r²) po Pitagorinoj teoremi.",
          formula: "t = √(MC² − r²) · t² = MC² − r²",
        },
        {
          title: "Presek prave i kružnice",
          text: "Zajedničke tačke prave y = kx + n i kružnice nalazimo tako što y iz jednačine prave uvrstimo u jednačinu kružnice i rešimo dobijenu kvadratnu jednačinu po x. Ako je diskriminanta pozitivna, postoje dve tačke preseka, ako je nula jedna, a ako je negativna preseka nema.",
          formula: "Δ = b² − 4ac · Δ > 0 → 2 tačke · Δ = 0 → tangenta · Δ < 0 → nema preseka",
        },
      ],
      examples: [
        {
          problem: "Odredi položaj prave y = x + 1 prema kružnici x² + y² = 25 i nađi njihove zajedničke tačke.",
          steps: [
            { work: "Prebaci pravu u opšti oblik: x − y + 1 = 0; centar je C(0, 0), r = 5.", note: "A = 1, B = −1, C = 1." },
            { work: "d = |0 − 0 + 1|/√(1² + (−1)²) = 1/√2 = √2/2 ≈ 0,71.", note: "Rastojanje centra od prave." },
            { work: "d < r jer je 0,71 < 5, pa je prava sečica.", note: "Dve zajedničke tačke." },
            { work: "Uvrsti y = x + 1: x² + (x + 1)² = 25 → 2x² + 2x − 24 = 0 → x² + x − 12 = 0 → x = 3 ili x = −4.", note: "Kvadratna jednačina." },
            { work: "Za x = 3, y = 4; za x = −4, y = −3. Preseci su (3, 4) i (−4, −3).", note: "Provera: 3² + 4² = 25 i (−4)² + (−3)² = 25." },
          ],
          answer: "Prava je sečica; preseci su (3, 4) i (−4, −3)",
        },
        {
          problem: "Nađi dužinu tangente iz tačke M(6, 2) na kružnicu (x − 1)² + (y + 1)² = 16.",
          steps: [
            { work: "Centar je C(1, −1), a poluprečnik r = 4.", note: "Iz kanonskog oblika." },
            { work: "MC² = (6 − 1)² + (2 − (−1))² = 25 + 9 = 34.", note: "Rastojanje na kvadrat." },
            { work: "t = √(MC² − r²) = √(34 − 16) = √18 = 3√2 ≈ 4,24.", note: "Pitagorina teorema u trouglu MTC." },
          ],
          answer: "t = 3√2 ≈ 4,24",
        },
        {
          problem: "Odredi jednačinu tangente na kružnicu x² + y² = 25 u tački T(3, 4).",
          steps: [
            { work: "Proveri da T pripada kružnici: 3² + 4² = 9 + 16 = 25.", note: "Tačka je na kružnici." },
            { work: "Tangenta u T(x₀, y₀) na x² + y² = r² glasi x₀x + y₀y = r².", note: "Normalni vektor je (x₀, y₀) = (3, 4)." },
            { work: "Zameni x₀ = 3, y₀ = 4, r² = 25: 3x + 4y = 25.", note: "Provera: 3 · 3 + 4 · 4 = 25." },
          ],
          answer: "3x + 4y = 25",
        },
      ],
      watchOut: [
        "Tangenta ima sa kružnicom tačno jednu zajedničku tačku i normalna je na poluprečnik u tački dodira.",
        "Pre računanja rastojanja centra od prave prebaci pravu u oblik Ax + By + C = 0; apsolutna vrednost čuva rastojanje pozitivnim.",
        "Za tangentu iz spoljašnje tačke M važi t² = MC² − r², a ne t² = MC² + r².",
      ],
      keyPoints: [
        "d = |Ax₀ + By₀ + C|/√(A² + B²) za pravu Ax + By + C = 0 i tačku M(x₀, y₀).",
        "d < r sečica (dve tačke), d = r tangenta (jedna tačka), d > r prava ne seče kružnicu.",
        "Tangenta u T(x₀, y₀) na x² + y² = r²: x₀x + y₀y = r².",
        "Dužina tangente iz M: t = √(MC² − r²).",
      ],
      quiz: [
        {
          prompt: "Koliko je rastojanje centra kružnice x² + y² = 25 od prave 3x + 4y − 25 = 0?",
          answer: "5",
          kind: "integer",
          explanation: "d = |3 · 0 + 4 · 0 − 25|/√(3² + 4²) = 25/5 = 5.",
          steps: ["Uvrsti centar (0, 0) u formulu za rastojanje: |−25|/√(9 + 16).", "Izračunaj 25/5 = 5."],
        },
        {
          prompt: "Iz tačke M udaljene 10 cm od centra kružnice poluprečnika 6 cm povučena je tangenta. Kolika je njena dužina u cm?",
          answer: "8",
          kind: "integer",
          explanation: "t = √(MC² − r²) = √(10² − 6²) = √(100 − 36) = √64 = 8 cm.",
          steps: ["Zapiši t² = MC² − r² = 100 − 36 = 64.", "Izračunaj t = √64 = 8 cm."],
        },
        {
          prompt: "Prava y = 2x + 10 prema kružnici x² + y² = 20 je:",
          answer: "tangenta",
          options: ["sečica", "tangenta", "prava koja ne seče kružnicu", "prečnik kružnice"],
          explanation: "U opštem obliku 2x − y + 10 = 0 rastojanje centra je d = 10/√5 = 2√5, a r = √20 = 2√5, pa je d = r i prava je tangenta.",
          steps: [
            "Prebaci pravu u oblik 2x − y + 10 = 0.",
            "Izračunaj d = |10|/√(2² + (−1)²) = 10/√5 = 2√5.",
            "Poluprečnik je r = √20 = 2√5, pa je d = r, odnosno prava je tangenta.",
          ],
        },
        {
          prompt: "Tangenta na kružnicu x² + y² = 13 u tački T(2, 3) ima jednačinu:",
          answer: "2x + 3y = 13",
          options: ["3x + 2y = 13", "2x − 3y = 13", "2x + 3y = 13", "2x + 3y = 0"],
          explanation: "Za kružnicu x² + y² = r² tangenta u T(x₀, y₀) glasi x₀x + y₀y = r², pa je 2x + 3y = 13.",
          steps: [
            "Proveri: 2² + 3² = 13, pa T pripada kružnici.",
            "Uvrsti x₀ = 2, y₀ = 3, r² = 13: 2x + 3y = 13.",
          ],
        },
        {
          prompt: "Ako je rastojanje centra kružnice od prave manje od poluprečnika (d < r), prava je:",
          answer: "sečica",
          options: ["tangenta", "prava koja ne seče kružnicu", "osa simetrije", "sečica"],
          explanation: "Kada je rastojanje centra od prave manje od poluprečnika, prava ulazi u kružnicu i seče je u dve tačke, pa je sečica.",
          steps: [
            "Uporedi d i r: uslov je d < r.",
            "Prava tada ima dve zajedničke tačke sa kružnicom i zove se sečica.",
          ],
        },
      ],
    },
    {
      slug: "vektori-i-skalarni-proizvod",
      unitId: "s2-analiticka-geometrija",
      title: "Vektori i skalarni proizvod",
      summary:
        "Naučićeš skalarni proizvod vektora u koordinatnom i geometrijskom obliku, ugao između vektora i uslove normalnosti i kolinearnosti.",
      plainTalk:
        "Skalarni proizvod dva vektora je broj koji nam govori koliko se ti vektori „poklapaju“ po pravcu: računa se kao zbir proizvoda odgovarajućih koordinata, ali i kao proizvod njihovih intenziteta pomnožen kosinusom ugla između njih. Ako je skalarni proizvod pozitivan, ugao je oštar; ako je nula, vektori su normalni; a ako je negativan, ugao je tup. Iz te iste formule dobijamo kosinus ugla između vektora, pa skalarni proizvod koristimo i za dokazivanje da su neke duži normalne ili da je trougao pravougli.",
      why: "Skalarni proizvod je osnovni alat za rad sa silama, brzinama i uglovima u fizici i inženjerstvu, a u geometriji omogućava jednostavno dokazivanje normalnosti i računanje uglova.",
      uses: [
        "Računanje rada sile kao skalarnog proizvoda sile i pomeraja",
        "Dokazivanje da je trougao pravougli preko normalnih vektora",
        "Nalaženje ugla između pravaca i vektora u ravni",
      ],
      notes: [
        {
          title: "Vektori i intenzitet",
          text: "Vektor u ravni zapisujemo uređenim parom brojeva (a₁, a₂), a njegov intenzitet je dužina tog vektora. Sabiranje, oduzimanje i množenje skalarom rade se po koordinatama.",
          formula: "a = (a₁, a₂) · |a| = √(a₁² + a₂²) · a ± b = (a₁ ± b₁, a₂ ± b₂) · k·a = (k a₁, k a₂)",
        },
        {
          title: "Skalarni proizvod",
          text: "Skalarni proizvod dva vektora je realan broj jednak zbiru proizvoda odgovarajućih koordinata, a istovremeno i proizvodu intenziteta tih vektora i kosinusa ugla između njih. Skalarni proizvod nije vektor.",
          formula: "a · b = a₁b₁ + a₂b₂ = |a| · |b| · cos φ",
        },
        {
          title: "Ugao između vektora",
          text: "Kosinus ugla između dva nenula vektora dobija se deljenjem skalarnog proizvoda proizvodom njihovih intenziteta. Ako je rezultat pozitivan, ugao je oštar, ako je nula pravi, a ako je negativan tup.",
          formula:
            "cos φ = [[a · b/|a| · |b|]] = [[a₁b₁ + a₂b₂/√(a₁² + a₂²) · √(b₁² + b₂²)]]",
        },
        {
          title: "Normalnost i kolinearnost",
          text: "Dva nenula vektora su normalna ako je njihov skalarni proizvod jednak nuli, jer je tada cos φ = 0. Vektori su kolinearni (paralelni) ako su im koordinate proporcionalne, odnosno ako je determinanta sastavljena od njihovih koordinata jednaka nuli.",
          formula: "a ⊥ b ⇔ a · b = 0 · a ∥ b ⇔ a₁b₂ − a₂b₁ = 0",
        },
        {
          title: "Projekcija vektora",
          text: "Projekcija vektora a na pravac vektora b je broj jednak proizvodu intenziteta vektora a i kosinusa ugla između a i b. Ako je taj broj negativan, projekcija je usmerena suprotno od vektora b.",
          formula: "proj_b a = [[a · b/|b|]] = |a| cos φ",
        },
      ],
      examples: [
        {
          problem: "Nađi skalarni proizvod i ugao između vektora a = (1, √3) i b = (2, 0).",
          steps: [
            { work: "a · b = 1 · 2 + √3 · 0 = 2.", note: "Koordinatni oblik skalarnog proizvoda." },
            { work: "|a| = √(1² + (√3)²) = √4 = 2, |b| = √(2² + 0²) = 2.", note: "Intenziteti vektora." },
            { work: "cos φ = (a · b)/(|a| · |b|) = 2/(2 · 2) = 1/2.", note: "Ugao između vektora." },
            { work: "φ = 60° = π/3.", note: "Kosinus 1/2 odgovara uglu od 60°." },
          ],
          answer: "a · b = 2, φ = 60° (π/3)",
        },
        {
          problem: "Za koje vrednosti x je vektor a = (x, 3) normalan na vektor b = (2, −4)?",
          steps: [
            { work: "a · b = x · 2 + 3 · (−4) = 2x − 12.", note: "Izračunaj skalarni proizvod." },
            { work: "Normalnost znači a · b = 0 → 2x − 12 = 0.", note: "Uslov a ⊥ b." },
            { work: "2x = 12 → x = 6.", note: "Provera: (6, 3) · (2, −4) = 12 − 12 = 0." },
          ],
          answer: "x = 6",
        },
        {
          problem: "Dokazi da je trougao sa temenima A(0, 0), B(4, 2) i C(−1, 2) pravougli.",
          steps: [
            { work: "AB = (4 − 0, 2 − 0) = (4, 2), AC = (−1 − 0, 2 − 0) = (−1, 2).", note: "Vektori duži iz temena A." },
            { work: "AB · AC = 4 · (−1) + 2 · 2 = −4 + 4 = 0.", note: "Skalarni proizvod." },
            { work: "Vektori AB i AC su normalni, pa je ugao BAC pravi (90°).", note: "Trougao je pravougli." },
            { work: "Provera: BC² = 5² = 25, a AB² + AC² = 20 + 5 = 25.", note: "Pitagorina teorema važi." },
          ],
          answer: "Trougao je pravougli; ugao kod temena A iznosi 90°",
        },
      ],
      watchOut: [
        "Skalarni proizvod je broj, a ne vektor: a · b = a₁b₁ + a₂b₂, dok je, na primer, 2a vektor.",
        "Normalnost znači a · b = 0 (za nenula vektore); paralelnost znači a₁b₂ − a₂b₁ = 0, a ne a · b = 0.",
        "Ako je skalarni proizvod negativan, ugao između vektora je tup (veći od 90°), jer je cos φ tada negativan.",
      ],
      keyPoints: [
        "a · b = a₁b₁ + a₂b₂ = |a| |b| cos φ.",
        "|a| = √(a₁² + a₂²); sabiranje i množenje skalarom po koordinatama.",
        "cos φ = (a · b)/(|a| |b|).",
        "a ⊥ b ⇔ a · b = 0; a ∥ b ⇔ a₁b₂ − a₂b₁ = 0.",
      ],
      quiz: [
        {
          prompt: "Dati su vektori a = (2, 3) i b = (4, −1). Koliko je a · b?",
          answer: "5",
          kind: "integer",
          explanation: "a · b = 2 · 4 + 3 · (−1) = 8 − 3 = 5.",
          steps: ["Pomnoži odgovarajuće koordinate: 2 · 4 = 8 i 3 · (−1) = −3.", "Saberi: 8 − 3 = 5."],
        },
        {
          prompt: "Za koje x je vektor (x, −2) normalan na vektor (3, 6)?",
          answer: "4",
          kind: "integer",
          explanation: "Skalarni proizvod mora biti nula: 3x + (−2) · 6 = 0 → 3x = 12 → x = 4.",
          steps: ["Zapiši uslov normalnosti: (x, −2) · (3, 6) = 0.", "Izračunaj 3x − 12 = 0, pa je x = 4."],
        },
        {
          prompt: "Intenzitet vektora a = (−3, 4) je:",
          answer: "5",
          options: ["7", "5", "√7", "25"],
          explanation: "|a| = √((−3)² + 4²) = √(9 + 16) = √25 = 5.",
          steps: ["Kvadriraj koordinate: (−3)² = 9 i 4² = 16.", "Saberi i korenuj: √(9 + 16) = √25 = 5."],
        },
        {
          prompt: "Ugao između vektora a = (1, 0) i b = (1, 1) je:",
          answer: "45°",
          options: ["30°", "60°", "45°", "90°"],
          explanation: "a · b = 1, |a| = 1, |b| = √2, pa je cos φ = 1/√2 = √2/2 i φ = 45°.",
          steps: [
            "Izračunaj a · b = 1 · 1 + 0 · 1 = 1.",
            "Izračunaj |a| = 1 i |b| = √2, pa je cos φ = 1/√2 = √2/2.",
            "Zaključi da je φ = 45°.",
          ],
        },
        {
          prompt: "Vektori a i b su međusobno normalni ako i samo ako je:",
          answer: "a · b = 0",
          options: ["a · b = 1", "|a| = |b|", "a · b = |a| |b|", "a · b = 0"],
          explanation: "Za nenula vektore normalnost znači da je ugao 90°, pa je cos φ = 0 i a · b = |a| |b| · 0 = 0.",
          steps: ["Ugao između normalnih vektora je 90°.", "Tada je cos 90° = 0, pa je a · b = |a| |b| cos 90° = 0."],
        },
      ],
    },
    {
      slug: "poliedri-prizma-i-piramida",
      unitId: "s2-stereometrija",
      title: "Poliedri: prizma i piramida",
      summary:
        "Naučićeš formule za površinu i zapreminu prizme i piramide, uključujući pravilne prizme i piramide, i vezu visine i apoteme.",
      plainTalk:
        "Prizma nastaje kada osnovu pomerimo paralelno u visinu, pa ima dve podudarne osnove i bočne strane koje su paralelogrami; njena zapremina je proizvod površine osnove i visine, a površina je zbir dve osnove i omotača. Piramida se sužava ka vrhu, pa joj je zapremina tačno trećina zapremine prizme sa istom osnovom i visinom. Kod pravilne piramide vrh se projektuje u centar pravilne osnove, pa visina piramide, apotema bočne strane i apotema osnove obrazuju pravougli trougao.",
      why: "Proračun površine i zapremine prizme i piramide potreban je u arhitekturi, građevini i dizajnu pakovanja, a ove formule čine osnovu stereometrije i često se proveravaju na prijemnim ispitima.",
      uses: [
        "Izračunavanje materijala za izradu kutije ili šatora",
        "Proračun zapremine građevinskih objekata i skladišta",
        "Rešavanje stereometrijskih zadataka sa pravilnom piramidom",
      ],
      notes: [
        {
          title: "Prizma",
          text: "Prizma ima dve paralelne i podudarne osnove površine B i bočne strane koje su paralelogrami. Površina prizme je zbir površina dve osnove i omotača M, a zapremina je proizvod površine osnove i visine H (rastojanja između ravni osnova).",
          formula: "P = 2B + M · V = B · H",
        },
        {
          title: "Pravilna prizma",
          text: "Pravilna prizma je uspravna prizma čija je osnova pravilan mnogougao, pa su bočne strane podudarni pravougaonici. Omotač je tada jednak proizvodu obima osnove O i visine H.",
          formula: "M = O · H · P = 2B + O · H",
        },
        {
          title: "Piramida",
          text: "Piramida ima jednu osnovu površine B i bočne strane koje su trouglovi sa zajedničkim vrhom. Površina je zbir osnove i omotača, a zapremina je trećina proizvoda površine osnove i visine H (rastojanja vrha od ravni osnove).",
          formula: "P = B + M · V = [[B · H/3]]",
        },
        {
          title: "Pravilna piramida",
          text: "Kod pravilne piramide osnova je pravilan mnogougao, a podnožje visine je centar osnove. Apotema bočne strane s je visina bočnog trougla; ako je r apotema osnove (rastojanje centra od stranice osnove), tada s, H i r obrazuju pravougli trougao.",
          formula: "s² = H² + r² · M = [[O · s/2]]",
        },
        {
          title: "Kocka i kvadar",
          text: "Kocka je pravilna četvorostrana prizma čije su sve ivice jednake a, pa je njena površina šest puta veća od površine jedne strane, a zapremina a³. Kvadar ima tri različite ivice a, b i c, pa mu se površina računa kao zbir površina tri para podudarnih pravougaonika.",
          formula: "kocka: P = 6a², V = a³ · kvadar: P = 2(ab + bc + ac), V = abc",
        },
      ],
      examples: [
        {
          problem: "Pravilna četvorostrana prizma ima stranicu osnove a = 4 cm i visinu H = 6 cm. Nađi njenu površinu i zapreminu.",
          steps: [
            { work: "Osnova je kvadrat: B = a² = 4² = 16 cm², O = 4a = 16 cm.", note: "Površina i obim osnove." },
            { work: "Omotač: M = O · H = 16 · 6 = 96 cm².", note: "Četiri podudarne bočne strane." },
            { work: "P = 2B + M = 2 · 16 + 96 = 128 cm².", note: "Dve osnove i omotač." },
            { work: "V = B · H = 16 · 6 = 96 cm³.", note: "Zapremina prizme." },
          ],
          answer: "P = 128 cm², V = 96 cm³",
        },
        {
          problem: "Pravilna četvorostrana piramida ima stranicu osnove a = 6 cm i visinu H = 4 cm. Nađi apotemu bočne strane, površinu i zapreminu.",
          steps: [
            { work: "Apotema osnove je r = a/2 = 3 cm.", note: "Rastojanje centra kvadrata od stranice." },
            { work: "s² = H² + r² = 4² + 3² = 25 → s = 5 cm.", note: "Pravougli trougao visina–apotema." },
            { work: "B = 36 cm², M = 4 · (a · s/2) = 2 · 6 · 5 = 60 cm², P = 36 + 60 = 96 cm².", note: "Četiri podudarna trougla u omotaču." },
            { work: "V = (1/3) · B · H = (1/3) · 36 · 4 = 48 cm³.", note: "Zapremina piramide." },
          ],
          answer: "s = 5 cm, P = 96 cm², V = 48 cm³",
        },
        {
          problem: "Pravilna trouglasta prizma ima stranicu osnove a = 6 cm i visinu H = 10 cm. Nađi površinu i zapreminu.",
          steps: [
            { work: "Osnova je jednakostranični trougao: B = a²√3/4 = 36√3/4 = 9√3 cm².", note: "Površina jednakostraničnog trougla." },
            { work: "O = 3a = 18 cm, M = O · H = 18 · 10 = 180 cm².", note: "Tri podudarne bočne strane." },
            { work: "P = 2B + M = 18√3 + 180 cm².", note: "Dve osnove i omotač." },
            { work: "V = B · H = 9√3 · 10 = 90√3 cm³.", note: "Zapremina prizme." },
          ],
          answer: "P = (180 + 18√3) cm², V = 90√3 cm³",
        },
      ],
      watchOut: [
        "Kod piramide je zapremina trećina proizvoda osnove i visine: V = (1/3) B · H, a ne B · H kao kod prizme.",
        "Visina piramide H i apotema bočne strane s nisu isto; za pravilnu piramidu važi s² = H² + r², gde je r apotema osnove.",
        "Površina pravilne prizme je P = 2B + O · H: ne zaboravi da postoje dve osnove, a omotač je obim osnove puta visina.",
      ],
      keyPoints: [
        "Prizma: P = 2B + M, V = B · H; pravilna uspravna prizma: M = O · H.",
        "Piramida: P = B + M, V = (1/3) B · H.",
        "Pravilna piramida: s² = H² + r², gde je r apotema osnove.",
        "Kocka: P = 6a², V = a³; kvadar: P = 2(ab + bc + ac), V = abc.",
      ],
      quiz: [
        {
          prompt: "Pravilna četvorostrana prizma ima osnovnu ivicu a = 5 cm i visinu H = 8 cm. Kolika je njena zapremina u cm³?",
          answer: "200",
          kind: "integer",
          explanation: "B = a² = 25 cm², V = B · H = 25 · 8 = 200 cm³.",
          steps: ["Izračunaj površinu kvadrata osnove: B = 5² = 25 cm².", "Pomnoži visinom: V = 25 · 8 = 200 cm³."],
        },
        {
          prompt: "Pravilna četvorostrana piramida ima osnovnu ivicu a = 8 cm i visinu H = 3 cm. Kolika je apotema bočne strane u cm?",
          answer: "5",
          kind: "integer",
          explanation: "r = a/2 = 4 cm, pa je s = √(H² + r²) = √(9 + 16) = 5 cm.",
          steps: ["Apotema osnove je r = 8/2 = 4 cm.", "Izračunaj s = √(3² + 4²) = √25 = 5 cm."],
        },
        {
          prompt: "Pravilna četvorostrana piramida ima osnovnu ivicu 6 cm i visinu 4 cm. Njena zapremina je:",
          answer: "48 cm³",
          options: ["144 cm³", "48 cm³", "96 cm³", "24 cm³"],
          explanation: "B = 6² = 36 cm², V = (1/3) · 36 · 4 = 48 cm³.",
          steps: ["Izračunaj površinu osnove: B = 36 cm².", "Uvrsti u V = (1/3) B · H = (1/3) · 36 · 4 = 48 cm³."],
        },
        {
          prompt: "Pravilna trouglasta prizma ima osnovnu ivicu a = 4 cm i visinu H = 5 cm. Površina njene osnove je:",
          answer: "4√3 cm²",
          options: ["8√3 cm²", "16√3 cm²", "4√3 cm²", "2√3 cm²"],
          explanation: "Osnova je jednakostranični trougao: B = a²√3/4 = 16√3/4 = 4√3 cm².",
          steps: ["Uvrsti a = 4 u formulu za površinu jednakostraničnog trougla.", "Izračunaj 16√3/4 = 4√3 cm²."],
        },
        {
          prompt: "Zapremina prizme računa se po formuli:",
          answer: "V = B · H",
          options: ["V = (1/3) B · H", "V = 2B + M", "V = O · H", "V = B · H"],
          explanation: "Zapremina prizme je proizvod površine osnove B i visine H, dok je V = (1/3) B · H formula za piramidu.",
          steps: [
            "Podseti se: prizma ima dve podudarne osnove i isti poprečni presek po visini.",
            "Zato je V = B · H.",
          ],
        },
      ],
    },
    {
      slug: "obrtna-tela-valjak-kupa-i-lopta",
      unitId: "s2-stereometrija",
      title: "Obrtna tela: valjak, kupa i lopta",
      summary:
        "Naučićeš formule za površinu i zapreminu valjka, kupe i lopte, vezu izvodnice i visine kupe i njihove osne preseke.",
      plainTalk:
        "Valjak nastaje obrtanjem pravougaonika oko jedne stranice, pa ima dve podudarne kružne osnove i omotač koji se razvija u pravougaonik; njegova zapremina je proizvod površine kruga osnove i visine. Kupa nastaje obrtanjem pravouglog trougla, pa joj je izvodnica s kosa stranica koja sa poluprečnikom r i visinom H obrazuje pravougli trougao, a zapremina joj je trećina zapremine valjka istih dimenzija. Lopta je skup tačaka u prostoru jednako udaljenih od centra, a njena površina je četiri puta veća od površine velikog kruga.",
      why: "Valjak, kupa i lopta modeluju sude, cevi, krovove, kotrljajuće ležaje i planete, pa su njihove formule neophodne u tehnici, arhitekturi i svakodnevnoj praksi.",
      uses: [
        "Računanje zapremine konzerve, cevi ili rezervoara",
        "Određivanje materijala za izradu kupe ili loptastog balona",
        "Zadaci sa osnim presecima i izvodnicom kupe na ispitu",
      ],
      notes: [
        {
          title: "Valjak",
          text: "Pravi valjak ima dve podudarne kružne osnove poluprečnika r i visinu H (rastojanje između osnova). Omotač mu je 2rπH, površina je zbir dve osnove i omotača, a zapremina proizvod površine osnove r²π i visine.",
          formula: "P = 2rπ(r + H) · M = 2rπH · V = r²πH",
        },
        {
          title: "Kupa",
          text: "Prava kupa ima kružnu osnovu poluprečnika r, vrh i izvodnicu s koja spaja vrh sa tačkom na kružnici osnove. Izvodnica, poluprečnik i visina H obrazuju pravougli trougao, omotač je rπs, a zapremina je trećina proizvoda r²π i visine H.",
          formula: "s² = r² + H² · P = rπ(r + s) · M = rπs · V = [[r²πH/3]]",
        },
        {
          title: "Lopta",
          text: "Lopta poluprečnika r ima površinu jednaku četiri puta većoj površini velikog kruga (4r²π), a zapremina je četiri trećine proizvoda r³π. Lopta je telo ograničeno sferom, tj. skup svih tačaka na rastojanju najviše r od centra.",
          formula: "P = 4r²π · V = [[4r³π/3]]",
        },
        {
          title: "Osni preseci",
          text: "Osni presek valjka je pravougaonik sa stranicama 2r i H, pa mu je površina 2rH. Osni presek kupe je jednakokraki trougao sa osnovicom 2r i kracima s, a osni presek lopte je krug poluprečnika r.",
          formula: "valjak: 2r × H · kupa: (2r, s, s) · lopta: krug(r)",
        },
        {
          title: "Odnos zapremina",
          text: "Ako kupa, polulopta i valjak imaju isti poluprečnik r, a valjak i kupa i visinu H = r, tada je njihova zapremina u odnosu 1 : 2 : 3. Ovo je poznato Arhimedovo otkriće o odnosu lopte i njoj opisanog valjka.",
          formula: "V_kupa : V_polulopte : V_valjka = 1 : 2 : 3 (H = r) · V_lopte = [[2/3]] V_opisanog valjka (H = 2r)",
        },
      ],
      examples: [
        {
          problem: "Valjak ima poluprečnik osnove r = 3 cm i visinu H = 5 cm. Nađi površinu i zapreminu valjka.",
          steps: [
            { work: "P = 2rπ(r + H) = 2 · 3π · (3 + 5) = 48π cm².", note: "Dve osnove i omotač." },
            { work: "V = r²πH = 3²π · 5 = 45π cm³.", note: "Površina osnove puta visina." },
            { work: "P ≈ 150,80 cm², V ≈ 141,37 cm³.", note: "Približne vrednosti sa π ≈ 3,1416." },
          ],
          answer: "P = 48π cm² ≈ 150,80 cm², V = 45π cm³ ≈ 141,37 cm³",
        },
        {
          problem: "Kupa ima poluprečnik osnove r = 6 cm i visinu H = 8 cm. Nađi izvodnicu, površinu i zapreminu.",
          steps: [
            { work: "s = √(r² + H²) = √(36 + 64) = √100 = 10 cm.", note: "Pitagorina teorema u osnom preseku." },
            { work: "P = rπ(r + s) = 6π(6 + 10) = 96π cm².", note: "Osnova i omotač." },
            { work: "V = (1/3) r²πH = (1/3) · 36π · 8 = 96π cm³.", note: "Trećina zapremine valjka." },
          ],
          answer: "s = 10 cm, P = 96π cm², V = 96π cm³",
        },
        {
          problem: "Lopta ima poluprečnik r = 6 cm. Nađi njenu površinu i zapreminu.",
          steps: [
            { work: "P = 4r²π = 4 · 36π = 144π cm².", note: "Površina lopte." },
            { work: "V = (4/3) r³π = (4/3) · 216π = 288π cm³.", note: "Zapremina lopte." },
          ],
          answer: "P = 144π cm², V = 288π cm³",
        },
      ],
      watchOut: [
        "Kod kupe izvodnica s nije ista kao visina H: s² = r² + H², pa se u omotaču M = rπs koristi s, a u zapremini H.",
        "Površina lopte je 4r²π, a zapremina (4/3) r³π; ne pomešaj ta dva izraza.",
        "Površina valjka uključuje dve osnove: P = 2r²π + 2rπH, dok je omotač samo 2rπH.",
      ],
      keyPoints: [
        "Valjak: P = 2rπ(r + H), M = 2rπH, V = r²πH.",
        "Kupa: s² = r² + H², P = rπ(r + s), V = (1/3) r²πH.",
        "Lopta: P = 4r²π, V = (4/3) r³π.",
        "Osni presek valjka je pravougaonik 2r × H, kupe jednakokraki trougao (2r, s, s), lopte krug poluprečnika r.",
      ],
      quiz: [
        {
          prompt: "Valjak ima poluprečnik r = 2 cm i visinu H = 9 cm. Koliko je V/π u cm³?",
          answer: "36",
          kind: "integer",
          explanation: "V = r²πH = 4π · 9 = 36π cm³, pa je V/π = 36.",
          steps: ["Izračunaj V = 2²π · 9 = 36π cm³.", "Podeli sa π: V/π = 36."],
        },
        {
          prompt: "Kupa ima poluprečnik osnove r = 3 cm i visinu H = 4 cm. Kolika je izvodnica s u cm?",
          answer: "5",
          kind: "integer",
          explanation: "s = √(r² + H²) = √(9 + 16) = √25 = 5 cm.",
          steps: ["Zapiši s² = r² + H² = 9 + 16 = 25.", "Izračunaj s = √25 = 5 cm."],
        },
        {
          prompt: "Lopta poluprečnika r = 3 cm ima površinu:",
          answer: "36π cm²",
          options: ["12π cm²", "36π cm²", "9π cm²", "27π cm²"],
          explanation: "P = 4r²π = 4 · 9π = 36π cm².",
          steps: ["Kvadriraj poluprečnik: 3² = 9.", "Pomnoži sa 4π: 4 · 9π = 36π cm²."],
        },
        {
          prompt: "Kupa ima poluprečnik r = 3 cm i visinu H = 4 cm. Njena zapremina je:",
          answer: "12π cm³",
          options: ["36π cm³", "16π cm³", "12π cm³", "15π cm³"],
          explanation: "V = (1/3) r²πH = (1/3) · 9π · 4 = 12π cm³.",
          steps: ["Izračunaj r²πH = 9π · 4 = 36π.", "Podeli sa 3: V = 12π cm³."],
        },
        {
          prompt: "Za kupu sa poluprečnikom osnove r, visinom H i izvodnicom s važi:",
          answer: "s² = r² + H²",
          options: ["s² = r² − H²", "s = r + H", "H² = r² + s²", "s² = r² + H²"],
          explanation: "Izvodnica, poluprečnik i visina kupe obrazuju pravougli trougao, pa je s hipotenuza i važi s² = r² + H².",
          steps: [
            "Zamisli osni presek kupe: poluprečnik i visina su katete, izvodnica je hipotenuza.",
            "Primeni Pitagorinu teoremu: s² = r² + H².",
          ],
        },
      ],
    },
    {
      slug: "povrsine-i-zapremine-slozenih-tela",
      unitId: "s2-stereometrija",
      title: "Površine i zapremine složenih tela",
      summary:
        "Naučićeš kako se računaju površina i zapremina složenih tela sastavljenih od prizmi, piramida, valjaka, kupa i lopti.",
      plainTalk:
        "Složeno telo je sastavljeno od više jednostavnih tela, na primer kuća se sastoji od kvadra i piramide, a kapsula od valjka i dve polulopte. Za zapreminu je pravilo jednostavno: izračunamo zapreminu svakog dela i saberemo ih, a ako je neki deo izdubljen ili šupljina, njegovu zapreminu oduzmemo. Kod površine moramo biti pažljiviji: sabiramo samo spoljašnje površine, dok delovi kojima se dva tela dodiruju ne ulaze u površinu složenog tela.",
      why: "Većina stvarnih predmeta nije idealan valjak ili kocka, pa se njihova površina i zapremina nalaze rastavljanjem na jednostavna tela, što je čest tip zadatka na ispitima i u praksi.",
      uses: [
        "Računanje zapremine i površine kuće sa krovom",
        "Određivanje materijala za kapsule, silose i rezervoare",
        "Zadaci sa kombinacijom valjka i kupe na ispitima",
      ],
      notes: [
        {
          title: "Zapremina složenog tela",
          text: "Ako se složeno telo može podeliti na delove koji se ne preklapaju, njegova zapremina je zbir zapremina tih delova. Ako telo ima šupljinu ili izdubljeni deo, zapremina tog dela se od osnovne zapremine oduzima.",
          formula: "V = V₁ + V₂ + ... · sa šupljinom: V = V₁ − V₂",
        },
        {
          title: "Površina složenog tela",
          text: "Površina složenog tela obuhvata samo spoljašnje površi svih delova. Kada se dva dela spajaju po nekoj površi, ta dodirna površina nije deo površine složenog tela i ne sme se računati, pa se od zbira površina delova oduzima dvostruka dodirna površina.",
          formula: "P = P₁ + P₂ − 2 · P_dodira",
        },
        {
          title: "Kombinacija valjka i kupe",
          text: "Kada se kupa osnovom nalepi na gornju osnovu valjka, poluprečnik im je zajednički r. Zapremina je zbir zapremina valjka i kupe, a površina se sastoji od donje osnove valjka, omotača valjka i omotača kupe — gornja osnova valjka i osnova kupe nisu spoljašnje.",
          formula:
            "V = r²πH₁ + [[r²πH₂/3]] (H₁ visina valjka, H₂ visina kupe) · P = r²π + 2rπH₁ + rπs",
        },
        {
          title: "Kapsula",
          text: "Kapsula se sastoji od valjka poluprečnika r i visine H i dve polulopte poluprečnika r koje su nalegle na njegove osnove. Dve polulopte zajedno čine loptu, pa je zapremina kapsule zbir zapremine valjka i lopte, a površina zbir omotača valjka i površine lopte.",
          formula: "V = r²πH + [[4r³π/3]] · P = 2rπH + 4r²π",
        },
        {
          title: "Sličnost tela",
          text: "Ako se sve dužine na telu uvećaju k puta, tada se sve površine uvećavaju k² puta, a zapremine k³ puta. Zato dva puta veća kocka ima četiri puta veću površinu i osam puta veću zapreminu.",
          formula: "P₁ : P₂ = k² · V₁ : V₂ = k³",
        },
      ],
      examples: [
        {
          problem: "Kuća ima oblik kvadra dimenzija 8 m × 6 m × 3 m i krova u obliku četvorostrane piramide visine 2 m čija je osnova gornja strana kvadra. Kolika je zapremina kuće?",
          steps: [
            { work: "Zapremina kvadra: V₁ = 8 · 6 · 3 = 144 m³.", note: "Prizma sa pravougaonom osnovom." },
            { work: "Osnova krova je 8 · 6 = 48 m², pa je V₂ = (1/3) · 48 · 2 = 32 m³.", note: "Zapremina piramide." },
            { work: "Ukupno: V = V₁ + V₂ = 144 + 32 = 176 m³.", note: "Saberi zapremine delova." },
          ],
          answer: "V = 176 m³",
        },
        {
          problem: "Metalni deo se sastoji od valjka poluprečnika 3 cm i visine 10 cm i kupe koja svojom osnovom nalegne na gornju osnovu valjka, istog poluprečnika 3 cm i visine 4 cm. Nađi zapreminu i površinu tela.",
          steps: [
            { work: "V_valjka = 3²π · 10 = 90π cm³; V_kupe = (1/3) · 3²π · 4 = 12π cm³.", note: "Zapremine delova." },
            { work: "V = 90π + 12π = 102π cm³.", note: "Saberi zapremine." },
            { work: "Izvodnica kupe: s = √(3² + 4²) = 5 cm.", note: "Potrebna za omotač kupe." },
            {
              work: "P = 3²π + 2 · 3π · 10 + 3π · 5 = 9π + 60π + 15π = 84π cm².",
              note: "Donja osnova valjka, omotač valjka i omotač kupe; gornja osnova i osnova kupe su unutrašnje.",
            },
          ],
          answer: "V = 102π cm³, P = 84π cm²",
        },
        {
          problem: "Kapsula se sastoji od valjka poluprečnika r = 3 cm i visine H = 6 cm i dve polulopte poluprečnika 3 cm na krajevima. Nađi njenu zapreminu i površinu.",
          steps: [
            { work: "V_valjka = r²πH = 9π · 6 = 54π cm³.", note: "Deo u obliku valjka." },
            { work: "Dve polulopte čine loptu: V_lopte = (4/3) r³π = (4/3) · 27π = 36π cm³.", note: "Ukupno V = 54π + 36π = 90π cm³." },
            { work: "Omotač valjka: 2rπH = 2 · 3π · 6 = 36π cm².", note: "Bez osnova valjka." },
            { work: "Površina lopte: 4r²π = 4 · 9π = 36π cm², pa je P = 36π + 36π = 72π cm².", note: "Ukupna spoljašnja površina." },
          ],
          answer: "V = 90π cm³, P = 72π cm²",
        },
      ],
      watchOut: [
        "Kod složenog tela dodirne površine (tamo gde se delovi dodiruju) ne ulaze u površinu; inače ćeš ih prebrojati dvaput.",
        "Zapremina se sabira samo za delove bez preklapanja; ako je deo izdubljen (šupljina), njegova zapremina se oduzima.",
        "Kada se kupa i valjak spajaju po osnovama, poluprečnik im je isti, ali visina kupe ostaje H kupe i ne sabira se sa visinom valjka u formuli za kupu.",
      ],
      keyPoints: [
        "Zapremina složenog tela: V = V₁ + V₂ + ... (ili V = V₁ − V₂ za šupljinu).",
        "Površina: sabiraju se samo spoljašnje površi; dodirne površi se ne računaju.",
        "Kapsula: valjak + dve polulopte = valjak + lopta istog poluprečnika.",
        "Ako se dužine uvećaju k puta, površina raste k², a zapremina k³ puta.",
      ],
      quiz: [
        {
          prompt: "Kvadar dimenzija 5 cm × 4 cm × 3 cm i kocka ivice 2 cm spojeni su u jedno telo. Kolika je ukupna zapremina u cm³?",
          answer: "68",
          kind: "integer",
          explanation: "V_kvadra = 5 · 4 · 3 = 60 cm³, V_kocke = 2³ = 8 cm³, pa je ukupno 60 + 8 = 68 cm³.",
          steps: [
            "Izračunaj zapreminu kvadra: 5 · 4 · 3 = 60 cm³.",
            "Izračunaj zapreminu kocke: 2³ = 8 cm³.",
            "Saberi: 60 + 8 = 68 cm³.",
          ],
        },
        {
          prompt: "Valjak poluprečnika 3 cm i visine 5 cm spojen je sa kupom istog poluprečnika i visine 4 cm tako da su im osnove spojene. Koliko je V/π u cm³?",
          answer: "57",
          kind: "integer",
          explanation: "V = r²πH₁ + (1/3) r²πH₂ = 9π · 5 + (1/3) · 9π · 4 = 45π + 12π = 57π, pa je V/π = 57.",
          steps: [
            "Izračunaj zapreminu valjka: 9π · 5 = 45π cm³.",
            "Izračunaj zapreminu kupe: (1/3) · 9π · 4 = 12π cm³.",
            "Saberi: V = 57π cm³, pa je V/π = 57.",
          ],
        },
        {
          prompt: "Kapsula se sastoji od valjka poluprečnika 2 cm i visine 5 cm i dve polulopte poluprečnika 2 cm. Njena površina je:",
          answer: "36π cm²",
          options: ["20π cm²", "36π cm²", "28π cm²", "44π cm²"],
          explanation: "Omotač valjka je 2rπH = 2 · 2π · 5 = 20π, a površina lopte 4r²π = 4 · 4π = 16π, pa je P = 36π cm².",
          steps: [
            "Izračunaj omotač valjka: 2 · 2π · 5 = 20π cm².",
            "Dve polulopte daju loptu površine 4 · 2²π = 16π cm².",
            "Saberi: 20π + 16π = 36π cm².",
          ],
        },
        {
          prompt: "Ako se sve ivice kocke uvećaju 3 puta, njena zapremina se uveća:",
          answer: "27 puta",
          options: ["9 puta", "3 puta", "6 puta", "27 puta"],
          explanation: "Zapremina se uvećava za k³ puta, pa za k = 3 važi 3³ = 27 puta.",
          steps: ["Zapremina se menja sa k³.", "Izračunaj 3³ = 27."],
        },
        {
          prompt: "Kod složenog tela sastavljenog od dva dela koja se dodiruju po površi, površina tela se dobija kao:",
          answer: "zbir spoljašnjih površina delova bez dodirne površine",
          options: [
            "zbir ukupnih površina oba dela",
            "razlika površina delova",
            "zbir spoljašnjih površina delova bez dodirne površine",
            "proizvod površina delova",
          ],
          explanation: "Dodirna površina se nalazi unutar složenog tela, pa se ne uračunava; sabiraju se samo spoljašnje površine delova.",
          steps: [
            "Zamisli dva tela zalepljena po jednoj strani.",
            "Ta strana više nije spoljašnja, pa se ne računa u površinu.",
          ],
        },
      ],
    },
    {
      slug: "preseci-i-mreze-tela",
      unitId: "s2-stereometrija",
      title: "Preseci i mreže tela",
      summary:
        "Naučićeš kako izgledaju mreže prizme, piramide, valjka i kupe i kako se određuju preseci tela ravnima, uključujući osne preseke i presek lopte.",
      plainTalk:
        "Mreža tela je kao da telo presečeš po nekoliko ivica i rasklopiš njegovu površ u ravan: tako od prizme dobijaš dve osnove i niz pravougaonika, a od piramide osnovu i niz trouglova. Presek tela ravni je figura koju dobiješ kada telo presečeš jednom ravni; najvažniji su osni preseci, jer prolaze kroz osu obrtnog tela, pa valjak daje pravougaonik, kupa jednakokraki trougao, a lopta krug. Površina tela jednaka je zbiru površina svih delova njegove mreže, a iz osnog preseka često najlakše izračunaš nepoznate dimenzije.",
      why: "Razumevanje mreža i preseka pomaže u prostornom razmišljanju, izradi modela i pakovanja, a zadaci sa presecima kocke, kupe i lopte redovno se pojavljuju na prijemnim ispitima.",
      uses: [
        "Izrada mreže kutije, piramide ili valjka od kartona",
        "Određivanje oblika i dimenzija preseka tela ravni",
        "Računanje poluprečnika preseka lopte na zadatom rastojanju od centra",
      ],
      notes: [
        {
          title: "Mreža prizme i piramide",
          text: "Mreža prizme sastoji se od dve podudarne osnove i onoliko pravougaonika koliko osnova ima stranica, a mreža piramide od jedne osnove i onoliko trouglova koliko osnova ima stranica. Površina tela jednaka je zbiru površina svih figura u mreži.",
          formula:
            "P (pravilna prizma) = 2B + n · a · H · P (pravilna piramida) = B + n · [[a · s/2]]",
        },
        {
          title: "Mreža valjka i kupe",
          text: "Mreža valjka sastoji se od dva kruga poluprečnika r (osnove) i pravougaonika dimenzija 2rπ i H (omotač), jer se omotač razvija u pravougaonik čija je dužina jednaka obimu osnove. Mreža kupe sastoji se od kruga poluprečnika r i kružnog isečka poluprečnika s, pa je omotač rπs.",
          formula: "valjak: 2 kruga(r) + pravougaonik 2rπ × H · kupa: krug(r) + isečak(s) · M = rπs",
        },
        {
          title: "Osni preseci obrtnih tela",
          text: "Osni presek valjka je pravougaonik sa stranicama 2r i H, pa mu je površina 2rH. Osni presek kupe je jednakokraki trougao sa osnovicom 2r i kracima s, čija je površina rH, a osni presek lopte je krug poluprečnika r.",
          formula: "P_valjka = 2rH · P_kupe = rH · P_lopte = r²π",
        },
        {
          title: "Presek lopte ravni",
          text: "Presek lopte ravni koja je na rastojanju d od centra (d < r) jeste krug. Njegov poluprečnik ρ je kateta pravouglog trougla čija je hipotenuza poluprečnik lopte r, a druga kateta rastojanje d, pa je ρ = √(r² − d²); ako ravan prolazi kroz centar, presek je veliki krug poluprečnika r.",
          formula: "ρ = √(r² − d²) · d = 0 → ρ = r",
        },
        {
          title: "Dijagonalni presek i telesna dijagonala",
          text: "Dijagonalni presek kvadra je pravougaonik čije su stranice jedna ivica i dijagonala osnove, pa je njegova dijagonala telesna dijagonala kvadra. Telesna dijagonala kocke je a√3, a dijagonalni presek kroz dve naspramne ivice ima površinu a²√2.",
          formula: "D = √(a² + b² + c²) · kocka: D = a√3, P_dijag = a²√2",
        },
      ],
      examples: [
        {
          problem: "Pravilna četvorostrana piramida ima osnovnu ivicu a = 4 cm i apotemu s = 6 cm. Odredi površinu njene mreže.",
          steps: [
            { work: "Mreža se sastoji od kvadrata osnove i četiri podudarna trougla.", note: "Bočne strane su jednakokraki trouglovi sa osnovicom a i visinom s." },
            { work: "P_osnove = a² = 4² = 16 cm².", note: "Površina kvadrata." },
            { work: "P_bočne = 4 · (a · s/2) = 4 · (4 · 6/2) = 4 · 12 = 48 cm².", note: "Četiri trougla." },
            { work: "P = 16 + 48 = 64 cm².", note: "Zbir površina svih delova mreže." },
          ],
          answer: "P = 64 cm²",
        },
        {
          problem: "Lopta poluprečnika r = 10 cm presečena je ravni na rastojanju d = 6 cm od centra. Koliki je poluprečnik preseka i njegova površina?",
          steps: [
            { work: "Poluprečnik preseka je ρ = √(r² − d²) = √(100 − 36) = √64 = 8 cm.", note: "Pitagorina teorema u preseku." },
            { work: "Površina preseka je kruga: P = ρ²π = 64π cm².", note: "Presek je krug." },
          ],
          answer: "ρ = 8 cm, P = 64π cm²",
        },
        {
          problem: "Kocka ima ivicu a = 3 cm. Nađi površinu dijagonalnog preseka kroz dve naspramne ivice i dužinu telesne dijagonale.",
          steps: [
            { work: "Dijagonalni presek je pravougaonik sa stranicama a = 3 cm i a√2 = 3√2 cm.", note: "Druga stranica je dijagonala osnove kvadrata." },
            { work: "P = a · a√2 = 3 · 3√2 = 9√2 cm².", note: "Površina pravougaonika." },
            { work: "Telesna dijagonala: D = a√3 = 3√3 cm.", note: "D = √(a² + a² + a²) = a√3." },
          ],
          answer: "P = 9√2 cm², D = 3√3 cm",
        },
      ],
      watchOut: [
        "Mreža valjka nije dva pravougaonika i krug: omotač je jedan pravougaonik dimenzija 2rπ × H, a osnove su dva kruga.",
        "Osni presek kupe je jednakokraki trougao sa osnovicom 2r i kracima s, a ne krug.",
        "Presek lopte ravni koja ne prolazi kroz centar ima poluprečnik ρ = √(r² − d²), manji od r — to nije veliki krug.",
      ],
      keyPoints: [
        "Mreža prizme: 2 osnove + n pravougaonika; piramide: 1 osnova + n trouglova.",
        "Mreža valjka: 2 kruga + pravougaonik 2rπ × H; kupe: krug + kružni isečak.",
        "Osni presek valjka je pravougaonik 2r × H, kupe jednakokraki trougao (2r, s, s), lopte krug poluprečnika r.",
        "Presek lopte na rastojanju d od centra: krug poluprečnika √(r² − d²); telesna dijagonala kvadra D = √(a² + b² + c²).",
      ],
      quiz: [
        {
          prompt: "Kvadar ima dimenzije 2 cm, 3 cm i 6 cm. Kolika je telesna dijagonala u cm?",
          answer: "7",
          kind: "integer",
          explanation: "D = √(2² + 3² + 6²) = √(4 + 9 + 36) = √49 = 7 cm.",
          steps: ["Kvadriraj ivice: 4, 9 i 36.", "Saberi i korenuj: √(4 + 9 + 36) = √49 = 7 cm."],
        },
        {
          prompt: "Lopta poluprečnika 13 cm presečena je ravni na rastojanju 5 cm od centra. Koliki je poluprečnik preseka u cm?",
          answer: "12",
          kind: "integer",
          explanation: "ρ = √(r² − d²) = √(169 − 25) = √144 = 12 cm.",
          steps: ["Zapiši ρ² = 13² − 5² = 169 − 25 = 144.", "Izračunaj ρ = √144 = 12 cm."],
        },
        {
          prompt: "Omotač valjka poluprečnika r = 3 cm i visine H = 5 cm razvijen u ravan je pravougaonik dimenzija:",
          answer: "6π cm × 5 cm",
          options: ["3π cm × 5 cm", "6π cm × 5 cm", "6π cm × 10 cm", "9π cm × 5 cm"],
          explanation: "Dužina pravougaonika jednaka je obimu osnove 2rπ = 6π cm, a širina visini H = 5 cm.",
          steps: ["Izračunaj obim osnove: 2rπ = 2 · 3π = 6π cm.", "Druga stranica pravougaonika je visina H = 5 cm."],
        },
        {
          prompt: "Osni presek kupe poluprečnika r = 4 cm i visine H = 3 cm je:",
          answer: "jednakokraki trougao sa osnovicom 8 cm i kracima 5 cm",
          options: [
            "jednakokraki trougao sa osnovicom 8 cm i kracima 3 cm",
            "krug poluprečnika 4 cm",
            "jednakokraki trougao sa osnovicom 8 cm i kracima 5 cm",
            "pravougaonik 8 cm × 3 cm",
          ],
          explanation: "Osnovica osnog preseka je 2r = 8 cm, a kraci su izvodnice s = √(4² + 3²) = 5 cm.",
          steps: [
            "Izračunaj prečnik osnove: 2r = 8 cm.",
            "Izračunaj izvodnicu: s = √(4² + 3²) = 5 cm.",
            "Presek je jednakokraki trougao (8, 5, 5).",
          ],
        },
        {
          prompt: "Mreža pravilne četvorostrane piramide sastoji se od:",
          answer: "kvadrata i četiri podudarna trougla",
          options: [
            "kvadrata i četiri pravougaonika",
            "dva kvadrata i četiri trougla",
            "kvadrata i tri trougla",
            "kvadrata i četiri podudarna trougla",
          ],
          explanation: "Osnova pravilne četvorostrane piramide je kvadrat, a omotač čine četiri podudarna jednakokraka trougla.",
          steps: [
            "Prebroj strane osnove: kvadrat ima 4 stranice.",
            "Zato omotač ima 4 podudarna trougla, a mreža kvadrat i 4 trougla.",
          ],
        },
      ],
    },
    {
      slug: "permutacije-varijacije-i-kombinacije",
      unitId: "s2-kombinatorika",
      title: "Permutacije, varijacije i kombinacije",
      summary:
        "Naučićeš pravilo proizvoda, permutacije, varijacije i kombinacije sa ponavljanjem i bez ponavljanja i kada se koja koristi.",
      plainTalk:
        "Kombinatorika broji na koliko načina se mogu izabrati ili rasporediti elementi, a osnovno oruđe je pravilo proizvoda: ako izbor ima više koraka, broj mogućnosti tih koraka se množi. Ako raspoređujemo sve elemente nekog skupa i redosled je važan, govorimo o permutacijama; ako biramo samo neke elemente i redosled je važan, to su varijacije; a ako redosled nije važan, to su kombinacije. Razlika između varijacija i kombinacija je samo u tome što se kod kombinacija isti izbor računa samo jednom, pa broj varijacija delimo faktorijelom broja izabranih elemenata.",
      why: "Kombinatorika je osnova za računanje verovatnoće, optimalno planiranje rasporeda i rešavanje problema u informatici, genetici i sportskim takmičenjima, a zadaci sa kombinacijama redovni su na prijemnim ispitima.",
      uses: [
        "Brojanje mogućih rasporeda i šifara u informatici",
        "Izračunavanje broja kombinacija u sportskim i lutrijskim igrama",
        "Priprema za prijemni ispit i takmičenja iz matematike",
      ],
      notes: [
        {
          title: "Pravilo proizvoda",
          text: "Ako se izbor sastoji od nekoliko uzastopnih koraka, pri čemu prvi korak ima n₁ mogućnosti, drugi n₂, i tako do k-tog koraka, tada je ukupan broj načina jednak proizvodu svih tih mogućnosti. Ovo pravilo je polazna osnova za sve formule kombinatorike.",
          formula: "n₁ · n₂ · ... · n_k",
        },
        {
          title: "Permutacije",
          text: "Permutacije su raspoređivanje svih n različitih elemenata na n mesta, pri čemu je redosled važan i svaki element se koristi tačno jednom. Broj permutacija je n faktorijel, a faktorijel broja 0 definiše se kao 1.",
          formula: "Pₙ = n! = n · (n − 1) · ... · 2 · 1, uz dogovor 0! = 1",
        },
        {
          title: "Varijacije",
          text: "Varijacije bez ponavljanja su uređeni izbori k različitih elemenata iz skupa od n elemenata, pa je redosled važan, a elementi se ne ponavljaju. Ako je ponavljanje dozvoljeno, svaki od k elemenata može biti bilo koji od n elemenata, pa ima nᵏ varijacija.",
          formula: "V(n, k) = [[n!/(n − k)!]] · V sa ponavljanjem = nᵏ",
        },
        {
          title: "Kombinacije",
          text: "Kombinacije bez ponavljanja su neuređeni izbori k elemenata iz skupa od n elemenata, pa se dve kombinacije koje sadrže iste elemente u različitom redosledu smatraju istim. Zato je broj kombinacija jednak broju varijacija podeljenom sa k!, a važi i simetrija C(n, k) = C(n, n − k).",
          formula: "C(n, k) = [[n!/k!(n − k)!]] = [[V(n, k)/k!]] · C(n, k) = C(n, n − k)",
        },
        {
          title: "Kombinacije sa ponavljanjem",
          text: "Ako biramo k elemenata iz n vrsta, redosled nije važan, a elementi mogu da se ponavljaju, broj takvih izbora dobija se kao kombinacije bez ponavljanja od n + k − 1 elemenata, uzetih k po k.",
          formula: "C sa ponavljanjem(n, k) = C(n + k − 1, k)",
        },
      ],
      examples: [
        {
          problem: "Koliko ima različitih petocifrenih brojeva koji se mogu napisati od cifara 1, 2, 3, 4, 5, pri čemu se svaka cifra koristi tačno jednom?",
          steps: [
            { work: "Raspoređujemo svih 5 različitih cifara na 5 mesta, pa je reč o permutacijama.", note: "Redosled je važan, svi elementi se koriste." },
            { work: "P₅ = 5! = 5 · 4 · 3 · 2 · 1 = 120.", note: "Izračunaj faktorijel." },
          ],
          answer: "120",
        },
        {
          problem: "U odeljenju je 10 učenika. Koliko se može izabrati tim od 3 učenika (redosled nije bitan), a koliko načina ima da se izaberu predsednik, potpredsednik i blagajnik?",
          steps: [
            { work: "Tim od 3 učenika je kombinacija: C(10, 3) = (10 · 9 · 8)/(3 · 2 · 1) = 720/6 = 120.", note: "Redosled nije važan." },
            { work: "Predsednik, potpredsednik i blagajnik su uređene role: V(10, 3) = 10 · 9 · 8 = 720.", note: "Redosled je važan." },
            { work: "Provera: V(10, 3) = C(10, 3) · 3! = 120 · 6 = 720.", note: "Varijacije su kombinacije puta permutacije izabranih." },
          ],
          answer: "Tim: 120 načina; role: 720 načina",
        },
        {
          problem: "Koliko ima četvorocifrenih PIN kodova od cifara 0–9 ako se cifre mogu ponavljati, a koliko ako se cifre ne smeju ponavljati?",
          steps: [
            { work: "Sa ponavljanjem: svaka od 4 cifara ima 10 mogućnosti, pa je 10⁴ = 10000.", note: "Pravilo proizvoda; vodeća nula je dozvoljena u PIN-u." },
            { work: "Bez ponavljanja: V(10, 4) = 10 · 9 · 8 · 7 = 5040.", note: "Uređen izbor 4 različite cifre." },
          ],
          answer: "Sa ponavljanjem: 10000; bez ponavljanja: 5040",
        },
      ],
      watchOut: [
        "Kod varijacija je redosled bitan, a kod kombinacija nije: C(n, k) = V(n, k)/k!.",
        "Permutacije su samo poseban slučaj varijacija: Pₙ = V(n, n) = n!, pri čemu je 0! = 1.",
        "Ako se elementi mogu ponavljati, broj varijacija je nᵏ, a ne n!/(n − k)!.",
      ],
      keyPoints: [
        "Pravilo proizvoda: mogućnosti uzastopnih koraka se množe.",
        "Permutacije: Pₙ = n! (uz 0! = 1).",
        "Varijacije bez ponavljanja: V(n, k) = n!/(n − k)!; sa ponavljanjem: nᵏ.",
        "Kombinacije: C(n, k) = n!/(k!(n − k)!), C(n, k) = C(n, n − k).",
      ],
      quiz: [
        {
          prompt: "Koliko je C(8, 3)?",
          answer: "56",
          kind: "integer",
          explanation: "C(8, 3) = (8 · 7 · 6)/(3 · 2 · 1) = 336/6 = 56.",
          steps: ["Zapiši C(8, 3) = 8!/(3! · 5!).", "Izračunaj (8 · 7 · 6)/(3 · 2 · 1) = 336/6 = 56."],
        },
        {
          prompt: "Na koliko načina 5 učenika može da stane u red?",
          answer: "120",
          kind: "integer",
          explanation: "Raspored 5 različitih učenika je permutacija: 5! = 120.",
          steps: ["Prepoznaj permutaciju od 5 elemenata.", "Izračunaj 5! = 5 · 4 · 3 · 2 · 1 = 120."],
        },
        {
          prompt: "Koliko ima tročlanih timova koji se mogu izabrati iz grupe od 7 učenika?",
          answer: "35",
          options: ["210", "35", "105", "21"],
          explanation: "Tim je neuređen izbor 3 od 7 učenika: C(7, 3) = (7 · 6 · 5)/(3 · 2 · 1) = 35.",
          steps: [
            "Redosled nije važan, pa koristi kombinacije: C(7, 3).",
            "Izračunaj (7 · 6 · 5)/6 = 210/6 = 35.",
          ],
        },
        {
          prompt: "Koja je formula za broj kombinacija bez ponavljanja C(n, k)?",
          answer: "C(n, k) = n!/(k!(n − k)!)",
          options: [
            "C(n, k) = n!/(n − k)!",
            "C(n, k) = nᵏ",
            "C(n, k) = n!/(k!(n − k)!)",
            "C(n, k) = n · k",
          ],
          explanation: "Kombinacije se dobijaju deljenjem varijacija sa k!: V(n, k)/k! = n!/(k!(n − k)!).",
          steps: [
            "Kreni od varijacija: V(n, k) = n!/(n − k)!.",
            "Podeli sa k! jer redosled nije važan: C(n, k) = n!/(k!(n − k)!).",
          ],
        },
        {
          prompt: "Ako je C(n, 2) = 15, tada je n jednako:",
          answer: "6",
          options: ["5", "7", "30", "6"],
          explanation: "n(n − 1)/2 = 15 → n² − n − 30 = 0 → (n − 6)(n + 5) = 0, pa je n = 6.",
          steps: [
            "Zapiši C(n, 2) = n(n − 1)/2 = 15.",
            "Reši n² − n − 30 = 0: n = 6 ili n = −5.",
            "Broj elemenata mora biti prirodan broj, pa je n = 6.",
          ],
        },
      ],
    },
    {
      slug: "binomna-teorema",
      unitId: "s2-kombinatorika",
      title: "Binomna teorema",
      summary:
        "Naučićeš binomnu teoremu, opšti član razvoja, binomne koeficijente i kako se nalazi član ili koeficijent uz zadati stepen.",
      plainTalk:
        "Kada stepenujemo zbir (a + b)ⁿ, umesto da sve množimo ručno, možemo da koristimo binomnu teoremu koja nam kaže da je rezultat zbir od n + 1 člana oblika binomni koeficijent puta stepen a puta stepen b. Koeficijenti su upravo brojevi iz Paskalovog trougla, odnosno kombinacije C(n, k), pa je zato ovaj deo matematike usko povezan sa kombinatorikom. Opšti član razvoja omogućava da direktno nađemo samo onaj član koji nam treba, na primer član uz x³ ili konstantni član, bez ispisivanja celog razvoja.",
      why: "Binomna teorema pojednostavljuje stepenovanje zbira, koristi se u računanju verovatnoća sa ponavljanjem, u algebri i analizi, a zadaci sa opštim članom redovni su na prijemnim ispitima.",
      uses: [
        "Računanje verovatnoće kod ponavljanja nezavisnih ogleda",
        "Nalaženje koeficijenta uz zadati stepen u razvoju binoma",
        "Određivanje zbira binomnih koeficijenata i osobina Paskalovog trougla",
      ],
      notes: [
        {
          title: "Binomna teorema",
          text: "Za svaki prirodan broj n i realne brojeve a i b, n-ti stepen zbira predstavlja se kao zbir od n + 1 člana u kojima se stepeni a smanjuju, a stepeni b povećavaju. Koeficijenti uz te članove su binomni koeficijenti C(n, k).",
          formula: "(a + b)ⁿ = C(n, 0)aⁿ + C(n, 1)a^(n−1)b + ... + C(n, n)bⁿ",
        },
        {
          title: "Opšti član",
          text: "Opšti član razvoja dobija se tako što se od n stepena a oduzme k, a b se stepenuje sa k, pri čemu k uzima vrednosti od 0 do n. Prvi član odgovara k = 0, drugi k = 1, pa je zato član sa indeksom k + 1.",
          formula: "T_{k+1} = C(n, k) a^(n−k) b^k, k = 0, 1, ..., n",
        },
        {
          title: "Osobine binomnih koeficijenata",
          text: "Binomni koeficijenti su simetrični, pa je koeficijent uz k-ti član jednak koeficijentu koji odgovara n − k. Zbir svih binomnih koeficijenata u razvoju je 2ⁿ, a zbir koeficijenata sa parnim i sa neparnim k jednak je 2^(n−1).",
          formula: "C(n, k) = C(n, n − k) · C(n, 0) + C(n, 1) + ... + C(n, n) = 2ⁿ",
        },
        {
          title: "Paskalov trougao",
          text: "Paskalov trougao formira se tako što su na krajevima svakog reda jedinice, a svaki unutrašnji broj je zbir dva broja neposredno iznad njega. Red sa indeksom n sadrži baš binomne koeficijente C(n, 0) do C(n, n).",
          formula: "C(n, k) = C(n − 1, k − 1) + C(n − 1, k)",
        },
        {
          title: "Razlika (a − b)ⁿ",
          text: "Kada je u zagradi razlika, drugi sabirak je −b, pa se u opštem članu stepenuje (−b)^k. Zbog toga se znaci članova u razvoju naizmenično smenjuju, počevši od plusa.",
          formula: "(a − b)ⁿ = C(n, 0)aⁿ − C(n, 1)a^(n−1)b + C(n, 2)a^(n−2)b² − ... + (−1)ⁿ bⁿ",
        },
      ],
      examples: [
        {
          problem: "Raširi (x + 2)⁴ pomoću binomne teoreme.",
          steps: [
            { work: "Koeficijenti za n = 4 su C(4, 0) = 1, C(4, 1) = 4, C(4, 2) = 6, C(4, 3) = 4, C(4, 4) = 1.", note: "Red 1, 4, 6, 4, 1 iz Paskalovog trougla." },
            { work: "(x + 2)⁴ = x⁴ + 4x³ · 2 + 6x² · 2² + 4x · 2³ + 2⁴.", note: "Opšti član sa a = x, b = 2." },
            { work: "= x⁴ + 8x³ + 24x² + 32x + 16.", note: "Izračunaj stepene broja 2." },
            { work: "Provera za x = 1: 1 + 8 + 24 + 32 + 16 = 81 = (1 + 2)⁴.", note: "Kontrola tačnosti razvoja." },
          ],
          answer: "x⁴ + 8x³ + 24x² + 32x + 16",
        },
        {
          problem: "Nađi peti član u razvoju (2x − 3)⁶.",
          steps: [
            { work: "Opšti član: T_{k+1} = C(6, k) (2x)^(6 − k) (−3)^k.", note: "a = 2x, b = −3, n = 6." },
            { work: "Peti član odgovara k = 4, pa je T₅ = C(6, 4) (2x)² (−3)⁴.", note: "Indeks člana je k + 1." },
            { work: "C(6, 4) = 15, (2x)² = 4x², (−3)⁴ = 81.", note: "Izračunaj svaki faktor." },
            { work: "T₅ = 15 · 4x² · 81 = 60 · 81 x² = 4860x².", note: "Pomnoži koeficijente." },
          ],
          answer: "T₅ = 4860x²",
        },
        {
          problem: "Odredi koeficijent uz x³ u razvoju (x + 2)⁵.",
          steps: [
            { work: "Opšti član: T_{k+1} = C(5, k) x^(5 − k) 2^k.", note: "a = x, b = 2, n = 5." },
            { work: "Za x³ mora biti 5 − k = 3, pa je k = 2.", note: "Izjednači izložilac broja x sa 3." },
            { work: "Koeficijent je C(5, 2) · 2² = 10 · 4 = 40.", note: "Ne pisati x³, traži se samo koeficijent." },
          ],
          answer: "40",
        },
      ],
      watchOut: [
        "U opštem članu T_{k+1} indeks je k + 1, a ne k: peti član odgovara k = 4.",
        "Koeficijent člana nije isto što i sam član: pitanje „koeficijent uz x³“ traži samo broj, bez x³.",
        "Kod (a − b)ⁿ minus se stepenuje zajedno sa b: (−b)^k, pa se znaci naizmenično smenjuju.",
      ],
      keyPoints: [
        "(a + b)ⁿ = C(n, 0)aⁿ + C(n, 1)a^(n−1)b + ... + C(n, n)bⁿ.",
        "Opšti član: T_{k+1} = C(n, k) a^(n−k) b^k.",
        "Zbir svih binomnih koeficijenata je 2ⁿ; C(n, k) = C(n, n − k).",
        "Paskalov trougao: C(n, k) = C(n − 1, k − 1) + C(n − 1, k).",
      ],
      quiz: [
        {
          prompt: "Koliki je zbir svih binomnih koeficijenata u razvoju (a + b)⁶?",
          answer: "64",
          kind: "integer",
          explanation: "Zbir svih binomnih koeficijenata je 2ⁿ, pa za n = 6 iznosi 2⁶ = 64.",
          steps: ["Podseti se da je zbir koeficijenata 2ⁿ.", "Izračunaj 2⁶ = 64."],
        },
        {
          prompt: "Koliki je koeficijent uz x² u razvoju (x + 3)⁴?",
          answer: "54",
          kind: "integer",
          explanation: "T_{k+1} = C(4, k) x^(4−k) 3^k; za x² je k = 2, pa je koeficijent C(4, 2) · 3² = 6 · 9 = 54.",
          steps: ["Iz uslova 4 − k = 2 sledi k = 2.", "Izračunaj C(4, 2) · 3² = 6 · 9 = 54."],
        },
        {
          prompt: "Treći član u razvoju (x + 1)⁵ je:",
          answer: "10x³",
          options: ["5x³", "10x³", "10x²", "5x⁴"],
          explanation: "T₃ = C(5, 2) x^(5−2) · 1² = 10x³.",
          steps: ["Treći član odgovara k = 2.", "Izračunaj T₃ = C(5, 2) x³ = 10x³."],
        },
        {
          prompt: "Konstantni član u razvoju (x + 1/x)⁶ je:",
          answer: "20",
          options: ["15", "6", "20", "10"],
          explanation: "T_{k+1} = C(6, k) x^(6−k) x^(−k) = C(6, k) x^(6−2k); konstantni član je za k = 3 i iznosi C(6, 3) = 20.",
          steps: [
            "Zapiši opšti član: T_{k+1} = C(6, k) x^(6−2k).",
            "Izjednači izložilac sa 0: 6 − 2k = 0 → k = 3.",
            "Izračunaj C(6, 3) = 20.",
          ],
        },
        {
          prompt: "Opšti član u razvoju (a + b)ⁿ je:",
          answer: "T_{k+1} = C(n, k) a^(n−k) b^k",
          options: [
            "T_{k+1} = C(n, k) a^(n−k) b^k",
            "T_k = C(n, k) a^(n−k) b^k",
            "T_{k+1} = C(n, k + 1) a^(n−k) b^k",
            "T_{k+1} = n · C(n, k) a^(n−k) b^k",
          ],
          explanation: "Opšti član je T_{k+1} = C(n, k) a^(n−k) b^k, za k = 0, 1, ..., n.",
          steps: [
            "U k-tom koraku biramo k faktora b i n − k faktora a.",
            "Zato je T_{k+1} = C(n, k) a^(n−k) b^k.",
          ],
        },
      ],
    },
    {
      slug: "klasicna-verovatnoca",
      unitId: "s2-kombinatorika",
      title: "Klasična verovatnoća",
      summary:
        "Naučićeš klasičnu definiciju verovatnoće, osnovne osobine, suprotan događaj i pravilo sabiranja za događaje koji se ne poklapaju.",
      plainTalk:
        "Verovatnoća događaja A u klasičnom smislu je broj koji nam govori koliko je taj događaj verovatan, a računa se kao količnik broja povoljnih i broja svih mogućih jednako verovatnih ishoda. Na primer, kada bacamo kockicu, svih ishoda ima šest, pa je verovatnoća da padne paran broj tri šestine, odnosno jedna polovina. Verovatnoća je uvek između 0 i 1, a verovatnoća suprotnog događaja je jedinica minus verovatnoća prvobitnog događaja — to je često najbrži put do rešenja.",
      why: "Klasična verovatnoća pomaže da procenimo šanse u igrama, sportu, osiguranju i nauci, a umeće pravilnog brojanja povoljnih ishoda osnova je za statistiku i sve složenije modele verovatnoće.",
      uses: [
        "Računanje šansi kod bacanja kockice, novčića i izvlačenja kuglica",
        "Procena rizika i verovatnoće ishoda u svakodnevnim odlukama",
        "Priprema za zadatke verovatnoće na prijemnom ispitu",
      ],
      notes: [
        {
          title: "Klasična verovatnoća",
          text: "U klasičnom modelu svi ishodi slučajnog ogleda su jednako verovatni, a skup svih ishoda Ω ima n elemenata. Verovatnoća događaja A jednaka je količniku broja m povoljnih ishoda i broja n svih mogućih ishoda.",
          formula: "P(A) = [[m/n]] = [[broj povoljnih ishoda/broj svih ishoda]]",
        },
        {
          title: "Osobine verovatnoće",
          text: "Verovatnoća bilo kog događaja je nenegativan broj koji nije veći od 1. Nemoguć događaj ima verovatnoću 0, a siguran događaj verovatnoću 1; događaj i njegov suprotni događaj A′ zajedno pokrivaju sve ishode.",
          formula: "0 ≤ P(A) ≤ 1 · P(∅) = 0 · P(Ω) = 1 · P(A′) = 1 − P(A)",
        },
        {
          title: "Sabiranje verovatnoća",
          text: "Verovatnoća događaja A ili B jednaka je zbiru njihovih verovatnoća umanjenom za verovatnoću da se oba ostvare istovremeno. Ako se događaji ne mogu istovremeno ostvariti, taj presek je nemoguć pa izostaje oduzimanje.",
          formula:
            "P(A ∪ B) = P(A) + P(B) − P(A ∩ B) · A ∩ B = ∅ ⇒ P(A ∪ B) = P(A) + P(B)",
        },
        {
          title: "Brojanje ishoda",
          text: "Kada je ogled složen, broj svih i broj povoljnih ishoda najlakše nalazimo pravilom proizvoda, varijacijama ili kombinacijama. Kod dve kockice ima 6² = 36 uređenih ishoda, a kod tri bacanja novčića 2³ = 8 ishoda.",
          formula: "dve kockice: n = 6² = 36 · tri novčića: n = 2³ = 8",
        },
        {
          title: "Suprotni događaj u računu",
          text: "Kada je teško direktno izbrojati povoljne ishode, često je lakše izračunati verovatnoću suprotnog događaja i oduzeti je od 1. Ovo posebno pomaže kod izraza „bar jedan“, jer je suprotan događaj „nijedan“.",
          formula: "P(bar jedan) = 1 − P(nijedan)",
        },
      ],
      examples: [
        {
          problem: "Baca se jedna kockica. Kolika je verovatnoća da padne paran broj ili broj veći od 4?",
          steps: [
            { work: "Skup ishoda Ω = {1, 2, 3, 4, 5, 6}, n = 6.", note: "Svi ishodi su jednako verovatni." },
            { work: "A = {2, 4, 6} (paran), B = {5, 6} (veći od 4), pa je A ∪ B = {2, 4, 5, 6}.", note: "Presek A ∩ B = {6}." },
            { work: "m = 4, pa je P(A ∪ B) = 4/6 = 2/3.", note: "Ili: P(A) + P(B) − P(A ∩ B) = 3/6 + 2/6 − 1/6 = 4/6." },
          ],
          answer: "P = 2/3",
        },
        {
          problem: "Bacaju se dve kockice. Kolika je verovatnoća da je zbir tačaka 7?",
          steps: [
            { work: "Ukupan broj ishoda je n = 6 · 6 = 36.", note: "Uređeni parovi (a, b)." },
            { work: "Povoljni parovi: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1), ima ih 6.", note: "Prva kockica može biti 1 do 6, druga je određena." },
            { work: "P = 6/36 = 1/6.", note: "Podeli brojilac i imenilac sa 6." },
          ],
          answer: "P = 1/6",
        },
        {
          problem: "U kutiji je 5 crvenih i 3 plave kuglice. Na slučajan način se izvlače 2 kuglice. Kolika je verovatnoća da su obe crvene?",
          steps: [
            { work: "Ukupan broj načina da se izaberu 2 kuglice od 8 je C(8, 2) = (8 · 7)/2 = 28.", note: "Redosled izvlačenja nije bitan." },
            { work: "Broj povoljnih izbora je C(5, 2) = (5 · 4)/2 = 10.", note: "Biramo 2 od 5 crvenih." },
            { work: "P = 10/28 = 5/14.", note: "Podeli sa 2." },
          ],
          answer: "P = 5/14",
        },
      ],
      watchOut: [
        "Verovatnoća mora biti između 0 i 1: nikada nije negativna niti veća od 1, pa je 5/4 nemoguća verovatnoća.",
        "Kod dve kockice ukupan broj ishoda je 36 (uređeni parovi), a ne 12 ili 21; par (2, 5) i (5, 2) su različiti ishodi.",
        "Kada računaš P(A ∪ B), ne sabiraj samo P(A) + P(B) ako se događaji mogu ostvariti istovremeno — oduzmi P(A ∩ B).",
      ],
      keyPoints: [
        "P(A) = broj povoljnih ishoda / broj svih jednako verovatnih ishoda.",
        "0 ≤ P(A) ≤ 1, P(Ω) = 1, P(∅) = 0, P(A′) = 1 − P(A).",
        "P(A ∪ B) = P(A) + P(B) − P(A ∩ B); za disjunktne događaje P(A ∪ B) = P(A) + P(B).",
        "Za dve kockice Ω ima 36 ishoda, a za tri bacanja novčića 8 ishoda.",
      ],
      quiz: [
        {
          prompt: "Baca se jedna kockica. Kolika je verovatnoća da padne broj veći od 4? (Odgovor upiši kao razlomak.)",
          answer: "1/3",
          kind: "fraction",
          explanation: "Brojevi veći od 4 su 5 i 6, dakle 2 povoljna ishoda od 6, pa je P = 2/6 = 1/3.",
          steps: ["Prebroj povoljne ishode: 5 i 6, ima ih 2.", "Izračunaj P = 2/6 = 1/3."],
        },
        {
          prompt: "U kutiji su 4 crvene i 6 plavih kuglica. Izvlači se jedna kuglica. Kolika je verovatnoća da ona bude plava? (Odgovor upiši kao razlomak.)",
          answer: "3/5",
          kind: "fraction",
          explanation: "Ukupno je 10 kuglica, od kojih je 6 plavih, pa je P = 6/10 = 3/5.",
          steps: ["Ukupan broj ishoda je 4 + 6 = 10.", "Povoljnih je 6, pa je P = 6/10 = 3/5."],
        },
        {
          prompt: "Bacaju se dve kockice. Kolika je verovatnoća da je zbir tačaka 8?",
          answer: "5/36",
          options: ["1/6", "5/36", "7/36", "1/9"],
          explanation: "Zbir 8 daju parovi (2, 6), (3, 5), (4, 4), (5, 3), (6, 2), dakle 5 od 36 ishoda, pa je P = 5/36.",
          steps: [
            "Ukupno je 36 uređenih parova.",
            "Zbir 8 daje 5 parova: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2).",
            "Zato je P = 5/36.",
          ],
        },
        {
          prompt: "Ako je P(A) = 0,35, tada je verovatnoća suprotnog događaja P(A′) jednaka:",
          answer: "0,65",
          options: ["0,35", "0,75", "0,65", "0,5"],
          explanation: "Suprotni događaj ima verovatnoću P(A′) = 1 − P(A) = 1 − 0,35 = 0,65.",
          steps: ["Primeni P(A′) = 1 − P(A).", "Izračunaj 1 − 0,35 = 0,65."],
        },
        {
          prompt: "Za dva događaja A i B koji se ne mogu istovremeno ostvariti (A ∩ B = ∅) važi:",
          answer: "P(A ∪ B) = P(A) + P(B)",
          options: [
            "P(A ∪ B) = P(A) · P(B)",
            "P(A ∪ B) = P(A) + P(B) − 1",
            "P(A ∪ B) = 1 − P(A) − P(B)",
            "P(A ∪ B) = P(A) + P(B)",
          ],
          explanation: "Kada je A ∩ B = ∅, tada je P(A ∩ B) = 0, pa iz opšteg pravila sabiranja ostaje P(A ∪ B) = P(A) + P(B).",
          steps: [
            "Podseti se opšteg pravila: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
            "Za A ∩ B = ∅ je P(A ∩ B) = 0, pa je P(A ∪ B) = P(A) + P(B).",
          ],
        },
      ],
    },
    {
      slug: "uslovna-verovatnoca-i-nezavisnost",
      unitId: "s2-kombinatorika",
      title: "Uslovna verovatnoća i nezavisnost",
      summary:
        "Naučićeš uslovnu verovatnoću, pravilo množenja, nezavisnost događaja, formulu totalne verovatnoće i Bajesovu formulu.",
      plainTalk:
        "Uslovna verovatnoća P(A|B) govori nam kolika je verovatnoća događaja A ako već znamo da se događaj B ostvario; računa se tako što verovatnoću preseka A ∩ B podelimo verovatnoćom uslova B. Ovo je moćan način razmišljanja jer nam omogućava da iskoristimo dodatnu informaciju i suzimo skup mogućih ishoda. Dva događaja su nezavisna ako ostvarenje jednog ne utiče na verovatnoću drugog, što znači da je verovatnoća njihovog preseka jednaka proizvodu pojedinačnih verovatnoća; u suprotnom su zavisni.",
      why: "Uslovna verovatnoća i nezavisnost koriste se u medicinskoj dijagnostici, testiranju, mašinskom učenju i analizi rizika, a formule totalne verovatnoće i Bajesova formula omogućavaju donošenje odluka na osnovu novih podataka.",
      uses: [
        "Tumačenje rezultata medicinskih testova pomoću Bajesove formule",
        "Procena rizika u osiguranju i kontroli kvaliteta proizvodnje",
        "Rešavanje zadataka sa uslovnom verovatnoćom na ispitima",
      ],
      notes: [
        {
          title: "Uslovna verovatnoća",
          text: "Uslovna verovatnoća P(A|B) je verovatnoća da se ostvari događaj A pod pretpostavkom da se događaj B već ostvario. Računa se kao količnik verovatnoće preseka A ∩ B i verovatnoće uslova B, pa formula važi samo kada je P(B) > 0.",
          formula: "P(A|B) = [[P(A ∩ B)/P(B)]], P(B) > 0",
        },
        {
          title: "Pravilo množenja",
          text: "Iz definicije uslovne verovatnoće sledi pravilo množenja koje povezuje verovatnoću preseka dva događaja sa uslovnom verovatnoćom. Može se primeniti u oba smera, u zavisnosti od toga koji uslov je poznat.",
          formula: "P(A ∩ B) = P(B) · P(A|B) = P(A) · P(B|A)",
        },
        {
          title: "Nezavisnost događaja",
          text: "Događaji A i B su nezavisni ako ostvarenje jednog ne menja verovatnoću drugog, odnosno ako je uslovna verovatnoća P(A|B) jednaka P(A). Ekvivalentan uslov je da je verovatnoća preseka jednaka proizvodu pojedinačnih verovatnoća.",
          formula: "A i B nezavisni ⇔ P(A ∩ B) = P(A) · P(B) ⇔ P(A|B) = P(A) (P(B) > 0)",
        },
        {
          title: "Formula totalne verovatnoće",
          text: "Ako se događaji B₁ i B₂ međusobno ne poklapaju i zajedno pokrivaju sve moguće ishode, tada se verovatnoća događaja A računa kao zbir uslovnih verovatnoća pomnoženih verovatnoćama tih uslova. Ovo je formula totalne verovatnoće.",
          formula: "P(A) = P(A|B₁)P(B₁) + P(A|B₂)P(B₂)",
        },
        {
          title: "Bajesova formula",
          text: "Bajesova formula omogućava da od uslovne verovatnoće P(A|B) pređemo na obrnutu uslovnu verovatnoću P(B|A), koristeći formulu totalne verovatnoće za izračunavanje imenioca. Koristi se za ažuriranje verovatnoće hipoteze kada dobijemo novu informaciju.",
          formula: "P(B₁|A) = [[P(A|B₁)P(B₁)/P(A)]]",
        },
      ],
      examples: [
        {
          problem: "U kutiji je 10 kuglica: 4 crvene i 6 plavih. Dve crvene i jedna plava kuglica su velike, ostale su male. Izvučena je crvena kuglica. Kolika je verovatnoća da je ona velika?",
          steps: [
            { work: "P(crvena) = 4/10.", note: "Četiri crvene od ukupno 10 kuglica." },
            { work: "P(velika i crvena) = 2/10.", note: "Dve velike crvene kuglice." },
            { work: "P(velika | crvena) = P(velika i crvena)/P(crvena) = (2/10)/(4/10) = 2/4 = 1/2.", note: "Uslovna verovatnoća." },
          ],
          answer: "P(velika | crvena) = 1/2",
        },
        {
          problem: "Bacaju se novčić i kockica. Događaj A: padne pismo; događaj B: padne broj veći od 4. Ispitaj da li su A i B nezavisni i nađi P(A ∩ B).",
          steps: [
            { work: "P(A) = 1/2, P(B) = 2/6 = 1/3.", note: "Povoljni ishodi za B su 5 i 6." },
            { work: "Skup svih ishoda ima 2 · 6 = 12 elemenata, a A ∩ B ima 1 · 2 = 2 ishoda, pa je P(A ∩ B) = 2/12 = 1/6.", note: "Nezavisni ogledi." },
            { work: "P(A) · P(B) = (1/2) · (1/3) = 1/6 = P(A ∩ B), pa su A i B nezavisni.", note: "Ispunjen uslov nezavisnosti." },
          ],
          answer: "A i B su nezavisni; P(A ∩ B) = 1/6",
        },
        {
          problem: "Mašina 1 proizvodi 60% delova, a mašina 2 proizvodi 40%. Kod mašine 1 je 2% škarta, a kod mašine 2 je 5% škarta. Nađi verovatnoću da je slučajno izabran deo škart i verovatnoću da je taj deo sa mašine 1 ako znamo da je škart.",
          steps: [
            { work: "P(M₁) = 0,60, P(M₂) = 0,40; P(Š|M₁) = 0,02, P(Š|M₂) = 0,05.", note: "Prepiši podatke kao verovatnoće." },
            { work: "P(Š) = 0,60 · 0,02 + 0,40 · 0,05 = 0,012 + 0,020 = 0,032.", note: "Formula totalne verovatnoće." },
            { work: "P(M₁|Š) = P(Š|M₁)P(M₁)/P(Š) = 0,012/0,032 = 12/32 = 3/8 = 0,375.", note: "Bajesova formula." },
          ],
          answer: "P(Š) = 0,032 (3,2%); P(M₁|Š) = 3/8 = 0,375",
        },
      ],
      watchOut: [
        "P(A|B) nije isto što i P(B|A): verovatnoća da je velika ako je crvena nije ista kao verovatnoća da je crvena ako je velika.",
        "Događaji su nezavisni samo ako je P(A ∩ B) = P(A) · P(B); disjunktni događaji (A ∩ B = ∅) nisu nezavisni, jer je tada P(A ∩ B) = 0.",
        "U uslovnoj verovatnoći deli se verovatnoćom uslova P(B), a ne P(A): P(A|B) = P(A ∩ B)/P(B).",
      ],
      keyPoints: [
        "P(A|B) = P(A ∩ B)/P(B), za P(B) > 0.",
        "P(A ∩ B) = P(B) · P(A|B) = P(A) · P(B|A).",
        "Nezavisni događaji: P(A ∩ B) = P(A) · P(B), odnosno P(A|B) = P(A).",
        "Formula totalne verovatnoće: P(A) = Σ P(A|Bᵢ)P(Bᵢ); Bajes: P(Bᵢ|A) = P(A|Bᵢ)P(Bᵢ)/P(A).",
      ],
      quiz: [
        {
          prompt: "Ako je P(A ∩ B) = 0,3 i P(B) = 0,6, koliko je P(A|B)?",
          answer: "0.5",
          kind: "decimal",
          explanation: "P(A|B) = P(A ∩ B)/P(B) = 0,3/0,6 = 0,5.",
          steps: ["Uvrsti vrednosti u formulu P(A|B) = P(A ∩ B)/P(B).", "Izračunaj 0,3 : 0,6 = 0,5."],
        },
        {
          prompt: "Bacaju se dve kockice. Ako znamo da je zbir tačaka 8, kolika je verovatnoća da je na prvoj kockici palo 3? (Odgovor upiši kao razlomak.)",
          answer: "1/5",
          kind: "fraction",
          explanation: "Zbir 8 daje 5 uređenih parova: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2); samo je (3, 5) povoljan, pa je P = 1/5.",
          steps: [
            "Napiši sve parove sa zbirom 8: ima ih 5.",
            "Samo u paru (3, 5) prva kockica je 3, pa je P = 1/5.",
          ],
        },
        {
          prompt: "Događaji A i B su nezavisni, P(A) = 0,4 i P(B) = 0,5. Kolika je P(A ∩ B)?",
          answer: "0,2",
          options: ["0,9", "0,2", "0,1", "0,45"],
          explanation: "Za nezavisne događaje P(A ∩ B) = P(A) · P(B) = 0,4 · 0,5 = 0,2.",
          steps: ["Primeni uslov nezavisnosti: P(A ∩ B) = P(A) · P(B).", "Izračunaj 0,4 · 0,5 = 0,2."],
        },
        {
          prompt: "Ako su A i B nezavisni, P(A) = 1/3 i P(B) = 1/4, koliko je P(A ∪ B)?",
          answer: "1/2",
          options: ["7/12", "1/12", "1/2", "2/3"],
          explanation: "P(A ∩ B) = 1/3 · 1/4 = 1/12, pa je P(A ∪ B) = 1/3 + 1/4 − 1/12 = 4/12 + 3/12 − 1/12 = 6/12 = 1/2.",
          steps: [
            "Izračunaj P(A ∩ B) = (1/3) · (1/4) = 1/12.",
            "Primeni P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 1/3 + 1/4 − 1/12.",
            "Dobija se 4/12 + 3/12 − 1/12 = 6/12 = 1/2.",
          ],
        },
        {
          prompt: "Ako je P(B) > 0, uslovna verovatnoća P(A|B) računa se kao:",
          answer: "P(A ∩ B)/P(B)",
          options: ["P(A ∩ B)/P(A)", "P(A) · P(B)", "P(A ∪ B)/P(B)", "P(A ∩ B)/P(B)"],
          explanation: "Po definiciji uslovne verovatnoće P(A|B) = P(A ∩ B)/P(B), za P(B) > 0.",
          steps: [
            "Podseti se definicije uslovne verovatnoće.",
            "Deli se verovatnoćom uslova: P(A|B) = P(A ∩ B)/P(B).",
          ],
        },
      ],
    },
  ],
};
