import type { SrednjaYear } from "./types";

export const year3: SrednjaYear = {
  year: 3,
  title: "3. razred srednje škole",
  tagline: "Nizovi, granične vrednosti i izvodi, kompleksni brojevi, konusni preseci, verovatnoća i statistika.",
  intro:
    "Treći razred srednje škole spaja algebru, analizu, geometriju i obradu podataka: učiš aritmetički i geometrijski niz, matematičku indukciju i granične vrednosti, zatim granicu funkcije, izvod i njegove primene na monotoniju, ekstreme i optimizaciju. Upoznaješ kompleksne brojeve u algebarskom i trigonometrijskom obliku, konusne preseke i njihove jednačine, a na kraju slučajne promenljive, binomnu raspodelu i osnovne statističke mere.",
  units: [
    { id: "s3-nizovi", title: "Nizovi" },
    { id: "s3-izvod", title: "Granične vrednosti i izvod" },
    { id: "s3-kompleksni", title: "Kompleksni brojevi" },
    { id: "s3-konusni-preseci", title: "Konusni preseci" },
    { id: "s3-verovatnoca-statistika", title: "Verovatnoća i statistika" },
  ],
  lessons: [
    {
      slug: "aritmeticki-niz",
      unitId: "s3-nizovi",
      title: "Aritmetički niz",
      summary: "Naučićeš definiciju, opšti član i zbir prvih n članova aritmetičkog niza i primenićeš ih u zadacima.",
      plainTalk:
        "Aritmetički niz nastaje kada svakom članu dodaješ isti broj d — to je razlika niza. Zato je svaki član jednak prvom članu uvećanom za onoliko razlika koliko koraka ima do njega: aₙ = a₁ + (n − 1)d. Zbir prvih n članova računamo pametno, kao da svaki član zamenimo prosekom prvog i poslednjeg, pa je Sₙ = (n/2)(a₁ + aₙ).",
      why: "Aritmetički nizovi modeluju ravnomerno uvećanje ili smanjenje — štednju sa stalnim mesečnim ulogom, redove sedišta u amfiteatru, ravnomerno kočenje — i česta su tema prijemnih ispita.",
      uses: [
        "Računanje ukupnog broja sedišta u amfiteatru sa ravnomernim povećanjem redova",
        "Planiranje štednje sa stalnim mesečnim uplatama tokom više godina",
        "Zadaci sa prijemnih ispita o zbiru prvih n članova niza",
      ],
      notes: [
        {
          title: "Definicija",
          text: "Niz je funkcija definisana na skupu prirodnih brojeva. Aritmetički niz karakteriše stalna razlika d između svakog člana i prethodnog člana.",
          formula: "aₙ₊₁ − aₙ = d (d ∈ ℝ)",
        },
        {
          title: "Opšti član",
          text: "Svaki član aritmetičkog niza dobijamo iz prvog člana dodavanjem n − 1 razlika. Razliku možemo izračunati i iz bilo koja dva poznata člana.",
          formula: "aₙ = a₁ + (n − 1)d · d = [[aₖ − aₘ/k − m]] (k ≠ m)",
        },
        {
          title: "Zbir prvih n članova",
          text: "Zbir prvih n članova računamo kao proizvod broja članova i proseka prvog i poslednjeg člana, odnosno preko prvog člana i razlike.",
          formula: "Sₙ = [[n/2]](a₁ + aₙ) = [[n/2]](2a₁ + (n − 1)d)",
        },
        {
          title: "Aritmetička sredina",
          text: "Svaki član aritmetičkog niza osim prvog i poslednjeg jeste aritmetička sredina svog prethodnika i sledbenika. To svojstvo koristimo da odredimo nepoznatu vrednost u nizu.",
          formula: "aₙ = [[aₙ₋₁ + aₙ₊₁/2]] ⇔ 2aₙ = aₙ₋₁ + aₙ₊₁",
        },
        {
          title: "Monotonija niza",
          text: "Pošto je aₙ = d·n + (a₁ − d), članovi su linearna funkcija indeksa n. Za d > 0 niz strogo raste, za d < 0 strogo opada, a za d = 0 svi članovi su jednaki.",
          formula: "d > 0 → rastući · d < 0 → opadajući · d = 0 → konstantan",
        },
      ],
      examples: [
        {
          problem: "U aritmetičkom nizu je a₃ = 11 i a₈ = 26. Odrediti prvi član, razliku, dvadeseti član i zbir prvih 20 članova.",
          steps: [
            {
              work: "d = (a₈ − a₃)/(8 − 3) = (26 − 11)/5 = 15/5 = 3.",
              note: "Razlika je količnik razlike članova i razlike indeksa.",
            },
            {
              work: "a₁ = a₃ − 2d = 11 − 2·3 = 5.",
              note: "Iz a₃ = a₁ + 2d izrazimo a₁.",
            },
            {
              work: "a₂₀ = a₁ + 19d = 5 + 19·3 = 5 + 57 = 62.",
              note: "Opšti član za n = 20.",
            },
            {
              work: "S₂₀ = (20/2)(a₁ + a₂₀) = 10·(5 + 62) = 10·67 = 670.",
              note: "Zbir prvih 20 članova.",
            },
          ],
          answer: "a₁ = 5, d = 3, a₂₀ = 62, S₂₀ = 670.",
        },
        {
          problem: "U amfiteatru prvi red ima 12 sedišta, a svaki sledeći red 3 sedišta više od prethodnog. Koliko sedišta ima ukupno 30 redova?",
          steps: [
            {
              work: "a₁ = 12, d = 3, n = 30.",
              note: "Broj sedišta po redovima obrazuje aritmetički niz.",
            },
            {
              work: "a₃₀ = 12 + 29·3 = 12 + 87 = 99.",
              note: "Poslednji red ima 99 sedišta.",
            },
            {
              work: "S₃₀ = (30/2)(12 + 99) = 15·111 = 1665.",
              note: "Zbir svih 30 članova niza.",
            },
          ],
          answer: "Ukupno 1665 sedišta.",
        },
        {
          problem: "Odrediti x tako da brojevi 2x + 1, 3x + 4 i 5x + 9 budu uzastopni članovi aritmetičkog niza.",
          steps: [
            {
              work: "2(3x + 4) = (2x + 1) + (5x + 9)",
              note: "Srednji član je aritmetička sredina susednih.",
            },
            {
              work: "6x + 8 = 7x + 10",
              note: "Sredimo obe strane.",
            },
            {
              work: "6x − 7x = 10 − 8, pa je x = −2",
              note: "Prebacimo nepoznate na jednu stranu.",
            },
            {
              work: "Članovi su −3, −2, −1, pa je d = 1.",
              note: "Provera: niz je aritmetički.",
            },
          ],
          answer: "x = −2, a članovi su −3, −2, −1.",
        },
      ],
      watchOut: [
        "Razliku niza računaj kao (aₖ − aₘ)/(k − m), a ne obrnuto: (26 − 11)/(8 − 3) = 3, dok bi obrnut redosled dao −3.",
        "U zbiru Sₙ = (n/2)(a₁ + aₙ) poslednji član je aₙ, a ne a₁ + nd; za a₁ = 5, d = 3 i n = 20 važi a₂₀ = 62.",
        "Kod aritmetičke sredine dva broja deli se sa 2: iz 2·aₙ = aₙ₋₁ + aₙ₊₁ sledi aₙ = (aₙ₋₁ + aₙ₊₁)/2.",
      ],
      keyPoints: [
        "Aritmetički niz: aₙ₊₁ − aₙ = d za svako n.",
        "Opšti član: aₙ = a₁ + (n − 1)d.",
        "Zbir: Sₙ = (n/2)(a₁ + aₙ) = (n/2)(2a₁ + (n − 1)d).",
        "Svaki član je aritmetička sredina susednih; d > 0 znači rastući niz.",
      ],
      quiz: [
        {
          prompt: "U aritmetičkom nizu je a₁ = 7 i d = 4. Koliko je a₁₂?",
          answer: "51",
          kind: "integer",
          explanation: "Opšti član je aₙ = a₁ + (n − 1)d, pa je a₁₂ = 7 + 11·4 = 51.",
          steps: [
            "Uvrsti a₁ = 7, d = 4 i n = 12 u formulu aₙ = a₁ + (n − 1)d.",
            "Izračunaj 7 + 11·4 = 7 + 44 = 51.",
          ],
        },
        {
          prompt: "Koliki je zbir prvih 10 članova aritmetičkog niza sa a₁ = 2 i a₁₀ = 29?",
          answer: "155",
          options: ["145", "155", "160", "310"],
          explanation: "Za n = 10 je n/2 = 5, pa je S₁₀ = 5·(a₁ + a₁₀) = 5·(2 + 29) = 5·31 = 155.",
          steps: [
            "Primeni formulu Sₙ = (n/2)(a₁ + aₙ) sa n = 10.",
            "Izračunaj 5·31 = 155.",
          ],
        },
        {
          prompt: "Članovi aritmetičkog niza su a₄ = 13 i a₉ = 33. Kolika je razlika d?",
          answer: "4",
          kind: "integer",
          explanation: "Razlika je d = (a₉ − a₄)/(9 − 4) = (33 − 13)/5 = 20/5 = 4.",
          steps: [
            "Izračunaj razliku članova: a₉ − a₄ = 33 − 13 = 20.",
            "Podeli razlikom indeksa: 20/(9 − 4) = 20/5 = 4.",
          ],
        },
        {
          prompt: "Za aritmetički niz sa razlikom d = −5 važi da je niz...",
          answer: "opadajući",
          options: ["rastući", "konstantan", "opadajući", "periodičan"],
          explanation: "Kada je razlika d negativna, svaki sledeći član je manji od prethodnog, pa je niz strogo opadajući.",
          steps: [
            "Seti se da je aₙ₊₁ − aₙ = d.",
            "Pošto je d = −5 < 0, svaki sledeći član je manji, pa niz opada.",
          ],
        },
        {
          prompt: "Koliki je zbir aritmetičkog niza 3, 7, 11, ..., 59?",
          answer: "465",
          kind: "integer",
          explanation: "Prvi član je a₁ = 3, razlika d = 4, a poslednji član aₙ = 59. Iz 59 = 3 + (n − 1)·4 sledi n = 15, pa je S₁₅ = (15/2)(3 + 59) = 15·31 = 465.",
          steps: [
            "Odredi d = 7 − 3 = 4 i broj članova: 59 = 3 + (n − 1)·4 daje n − 1 = 14, pa je n = 15.",
            "Primeni formulu: S₁₅ = (15/2)(3 + 59) = 15·31 = 465.",
          ],
        },
      ],
    },
    {
      slug: "geometrijski-niz",
      unitId: "s3-nizovi",
      title: "Geometrijski niz",
      summary: "Naučićeš definiciju, opšti član, zbir i zbir beskonačnog geometrijskog niza, kao i uslove konvergencije.",
      plainTalk:
        "Geometrijski niz dobijamo kada svaki član pomnožimo istim brojem q — to je količnik niza. Zato članovi rastu ili opadaju eksponencijalno: aₙ = a₁·qⁿ⁻¹. Zbir prvih n članova računamo formulom Sₙ = a₁(qⁿ − 1)/(q − 1) za q ≠ 1, a kada je |q| < 1 članovi teže nuli pa beskonačan zbir iznosi S = a₁/(1 − q).",
      why: "Geometrijski nizovi opisuju procentualni rast i opadanje — kamatu, radioaktivni raspad, širenje virusa — i omogućavaju da beskonačne periodične decimale zapišemo kao razlomke.",
      uses: [
        "Računanje kamate i procentualnog rasta ili pada populacije",
        "Pretvaranje beskonačnih periodičnih decimala u razlomke",
        "Modelovanje radioaktivnog raspada i širenja infekcije",
      ],
      notes: [
        {
          title: "Definicija",
          text: "Geometrijski niz je niz u kome je količnik svakog člana i prethodnog člana stalan i jednak q. Svi članovi niza moraju biti različiti od nule.",
          formula: "aₙ₊₁ = aₙ · q, q = [[aₙ₊₁/aₙ]] ≠ 0",
        },
        {
          title: "Opšti član",
          text: "Svaki član dobijamo množenjem prvog člana sa q onoliko puta koliko ima koraka do njega. Iz dva poznata člana količnik nalazimo korenom, vodeći računa o znaku.",
          formula: "aₙ = a₁ · qⁿ⁻¹ · aₙ = aₘ · qⁿ⁻ᵐ",
        },
        {
          title: "Zbir prvih n članova",
          text: "Za q ≠ 1 zbir prvih n članova je a₁ puta (qⁿ − 1) podeljeno sa q − 1. Za q = 1 niz je konstantan pa je zbir jednak n·a₁.",
          formula: "Sₙ = [[a₁(qⁿ − 1)/q − 1]] (q ≠ 1) · Sₙ = n·a₁ (q = 1)",
        },
        {
          title: "Beskonačan zbir",
          text: "Ako je |q| < 1, članovi qⁿ teže nuli pa niz konvergira i zbir svih članova je konačan. Za |q| ≥ 1 niz divergira, osim trivijalnog slučaja a₁ = 0.",
          formula: "S = [[a₁/1 − q]] (|q| < 1)",
        },
        {
          title: "Geometrijska sredina",
          text: "Kvadrat srednjeg od tri uzastopna člana geometrijskog niza jednak je proizvodu susednih članova. To važi i kada su članovi negativni, jer se znak kvadrira.",
          formula: "aₙ² = aₙ₋₁ · aₙ₊₁",
        },
      ],
      examples: [
        {
          problem: "U geometrijskom nizu je a₁ = 3 i q = 2. Odrediti sedmi član i zbir prvih osam članova.",
          steps: [
            { work: "a₇ = a₁·q⁶ = 3·2⁶ = 3·64 = 192.", note: "Opšti član sa n = 7." },
            {
              work: "S₈ = a₁(q⁸ − 1)/(q − 1) = 3·(256 − 1)/(2 − 1) = 3·255 = 765.",
              note: "Zbir prvih 8 članova.",
            },
            {
              work: "Provera: 3 + 6 + 12 + 24 + 48 + 96 + 192 + 384 = 765.",
              note: "Sabiranje potvrđuje rezultat.",
            },
          ],
          answer: "a₇ = 192, S₈ = 765.",
        },
        {
          problem: "Zapisati beskonačnu periodičnu decimalu 0,454545... kao razlomak.",
          steps: [
            {
              work: "0,4545... = 0,45 + 0,0045 + 0,000045 + ...",
              note: "Decimala je zbir beskonačno mnogo članova.",
            },
            { work: "a₁ = 45/100, q = 1/100, pa je |q| < 1.", note: "Svaki sledeći član je 100 puta manji." },
            {
              work: "S = (45/100)/(1 − 1/100) = (45/100)·(100/99) = 45/99 = 5/11.",
              note: "Skratimo brojilac i imenilac sa 9.",
            },
          ],
          answer: "0,454545... = 5/11.",
        },
        {
          problem: "Odrediti x tako da brojevi x, x + 2 i x + 6 budu uzastopni članovi geometrijskog niza.",
          steps: [
            { work: "(x + 2)² = x(x + 6)", note: "Kvadrat srednjeg člana jednak je proizvodu susednih." },
            { work: "x² + 4x + 4 = x² + 6x", note: "Razvijemo kvadrat i proizvod." },
            { work: "2x = 4, pa je x = 2", note: "Skratimo x² i prebacimo članove." },
            { work: "Članovi su 2, 4, 8, pa je q = 2.", note: "Provera: 4 = 2·2 i 8 = 4·2." },
          ],
          answer: "x = 2, a članovi niza su 2, 4, 8.",
        },
      ],
      watchOut: [
        "Kod zbira prvih n članova formula Sₙ = a₁(qⁿ − 1)/(q − 1) važi za q ≠ 1; ako je q = 1, nemoj deliti nulom već iskoristi Sₙ = n·a₁.",
        "Beskonačni zbir S = a₁/(1 − q) postoji samo kada je |q| < 1; za q = 2 taj izraz nema smisla jer niz divergira.",
        "Kod geometrijske sredine srednji član se kvadrira, a ne uzima kao prosek: između 2 i 8 srednji član je 4, a aritmetička sredina bi bila 5.",
      ],
      keyPoints: [
        "Geometrijski niz: aₙ₊₁ = aₙ·q, aₙ = a₁·qⁿ⁻¹.",
        "Zbir: Sₙ = a₁(qⁿ − 1)/(q − 1) za q ≠ 1, odnosno Sₙ = n·a₁ za q = 1.",
        "Beskonačan zbir S = a₁/(1 − q) konvergira samo za |q| < 1.",
        "Za tri uzastopna člana važi aₙ² = aₙ₋₁·aₙ₊₁.",
      ],
      quiz: [
        {
          prompt: "Koliko je peti član geometrijskog niza sa a₁ = 2 i q = 3?",
          answer: "162",
          kind: "integer",
          explanation: "Peti član je a₅ = a₁·q⁴ = 2·3⁴ = 2·81 = 162.",
          steps: ["Uvrsti n = 5: a₅ = 2·3^(5 − 1).", "Izračunaj 3⁴ = 81, pa je a₅ = 2·81 = 162."],
        },
        {
          prompt: "Koliki je zbir prvih pet članova geometrijskog niza sa a₁ = 1 i q = 2?",
          answer: "31",
          options: ["16", "31", "32", "63"],
          explanation: "S₅ = a₁(q⁵ − 1)/(q − 1) = 1·(32 − 1)/(2 − 1) = 31.",
          steps: [
            "Primeni formulu za zbir sa n = 5, a₁ = 1 i q = 2.",
            "Izračunaj (32 − 1)/1 = 31.",
          ],
        },
        {
          prompt: "Koliko je zbir beskonačnog geometrijskog niza sa a₁ = 6 i q = −1/3? Odgovor napiši kao redukovan razlomak.",
          answer: "9/2",
          kind: "fraction",
          explanation: "Pošto je |q| = 1/3 < 1, zbir je S = a₁/(1 − q) = 6/(1 + 1/3) = 6/(4/3) = 9/2.",
          steps: [
            "Proveri konvergenciju: |−1/3| = 1/3 < 1.",
            "Izračunaj S = 6/(1 − (−1/3)) = 6/(4/3) = 18/4 = 9/2.",
          ],
        },
        {
          prompt: "U geometrijskom nizu sa pozitivnim članovima je a₃ = 12 i a₅ = 48. Koliko je a₄?",
          answer: "24",
          options: ["18", "36", "60", "24"],
          explanation: "Srednji član je geometrijska sredina susednih: a₄² = a₃·a₅ = 12·48 = 576, pa je a₄ = 24 jer su članovi pozitivni.",
          steps: [
            "Pomnoži a₃·a₅ = 12·48 = 576.",
            "Koreni: a₄ = √576 = 24, jer su svi članovi pozitivni.",
          ],
        },
        {
          prompt: "Šta važi za geometrijski niz sa količnikom q = −2?",
          answer: "Divergira i naizmenično menja znak.",
          options: [
            "Konvergira ka 0.",
            "Konstantan je.",
            "Divergira i naizmenično menja znak.",
            "Konvergira ka a₁.",
          ],
          explanation: "Pošto je |q| = 2 > 1, niz divergira, a negativan količnik čini da se znakovi članova naizmenično menjaju.",
          steps: [
            "Izračunaj |q| = 2 > 1, pa niz nema konačnu granicu.",
            "Zbog q < 0 članovi naizmenično menjaju znak.",
          ],
        },
      ],
    },
    {
      slug: "matematicka-indukcija",
      unitId: "s3-nizovi",
      title: "Matematička indukcija",
      summary: "Naučićeš princip matematičke indukcije i kako se njime dokazuju tvrdnje o sumama, nejednakostima i deljivosti.",
      plainTalk:
        "Matematička indukcija je kao domine: ako prva domina padne i ako svaka padajuća domina obori sledeću, onda će sve domine pasti. U dokazu prvo proverimo bazu — tvrdnju za početni prirodan broj n₀, najčešće n = 1 — a zatim u indukcijskom koraku pretpostavimo da tvrdnja važi za n = k i pomoću te pretpostavke dokažemo da važi i za n = k + 1.",
      why: "Indukcija je osnovni matematički način da dokažeš da neka formula važi za sve prirodne brojeve, a ne samo za prvih nekoliko koje si proverio; neophodna je na takmičenjima i na studijama matematike i tehnike.",
      uses: [
        "Dokazivanje formula za zbir prvih n prirodnih brojeva ili kvadrata",
        "Dokazivanje nejednakosti kao što je Bernulijeva nejednakost",
        "Dokazivanje deljivosti izraza i rešavanje zadataka sa takmičenja",
      ],
      notes: [
        {
          title: "Baza indukcije",
          text: "Prvi korak je provera tvrdnje P(n) za najmanji prirodan broj n₀ za koji tvrdimo da važi. Najčešće je to n = 1, ali može biti i neki drugi prirodan broj.",
          formula: "baza: proveri P(n₀)",
        },
        {
          title: "Indukcijski korak",
          text: "Pretpostavimo da je tvrdnja P(k) tačna za neko proizvoljno k ≥ n₀ (indukcijska pretpostavka) i zatim dokažemo da iz nje sledi P(k + 1). Time je tvrdnja dokazana za sve n ≥ n₀.",
          formula: "P(k) ⇒ P(k + 1)",
        },
        {
          title: "Zbir prvih n brojeva",
          text: "Kod suma u koraku indukcije iskoristimo pretpostavku za zbir do k i dodamo sledeći član, a zatim algebarski sredimo izraz tako da dobijemo formulu za k + 1.",
          formula: "1 + 2 + … + n = [[n(n + 1)/2]]",
        },
        {
          title: "Bernulijeva nejednakost",
          text: "Za svaki realan broj x ≥ −1 i svaki prirodan broj n važi (1 + x)ⁿ ≥ 1 + nx. U koraku indukcije nejednakost za k pomnožimo sa (1 + x) koji je nenegativan i dodajemo član x.",
          formula: "(1 + x)ⁿ ≥ 1 + n·x (x ≥ −1)",
        },
        {
          title: "Deljivost",
          text: "Da bismo dokazali da je izraz aₙ deljiv sa m, u koraku indukcije aₖ₊₁ prepisujemo preko aₖ u obliku aₖ₊₁ = aₖ + m·t, jer je tada izraz očigledno umnožak broja m.",
          formula: "aₖ₊₁ = aₖ + m·t ⇒ m | aₖ₊₁",
        },
      ],
      examples: [
        {
          problem: "Dokazati matematičkom indukcijom da je 1 + 3 + 5 + … + (2n − 1) = n² za sve n ∈ ℕ.",
          steps: [
            {
              work: "Baza: za n = 1 leva strana je 1, a desna 1² = 1, pa tvrdnja važi.",
              note: "Proverili smo početni slučaj.",
            },
            {
              work: "Pretpostavka: neka je 1 + 3 + 5 + … + (2k − 1) = k².",
              note: "Indukcijska pretpostavka za n = k.",
            },
            {
              work: "Korak: 1 + 3 + … + (2k − 1) + (2(k + 1) − 1) = k² + 2k + 1 = (k + 1)².",
              note: "Iskoristili smo pretpostavku i dodali sledeći neparan broj.",
            },
            {
              work: "Dobili smo tačno formulu za n = k + 1, pa tvrdnja važi za sve n ∈ ℕ.",
              note: "Završen indukcijski korak.",
            },
          ],
          answer: "Tvrdnja važi za sve prirodne brojeve n.",
        },
        {
          problem: "Dokazati da je 2ⁿ > n za sve n ∈ ℕ.",
          steps: [
            { work: "Baza: za n = 1 je 2¹ = 2 > 1, pa tvrdnja važi.", note: "Provera za n = 1." },
            { work: "Pretpostavka: neka je 2ᵏ > k za neko k ∈ ℕ.", note: "Indukcijska pretpostavka." },
            {
              work: "2ᵏ⁺¹ = 2·2ᵏ > 2k = k + k ≥ k + 1, jer je k ≥ 1.",
              note: "Pomnožili smo pretpostavku sa 2 i iskoristili k ≥ 1.",
            },
            { work: "Dakle 2ᵏ⁺¹ > k + 1, pa tvrdnja važi za sve n ∈ ℕ.", note: "Zaključak indukcije." },
          ],
          answer: "2ⁿ > n za sve n ∈ ℕ.",
        },
        {
          problem: "Dokazati da je 3²ⁿ⁺¹ + 2ⁿ⁺² deljivo sa 7 za sve n ∈ ℕ.",
          steps: [
            {
              work: "Baza: za n = 1 je 3³ + 2³ = 27 + 8 = 35 = 7·5, pa tvrdnja važi.",
              note: "Provera za n = 1.",
            },
            {
              work: "Pretpostavka: neka je 3²ᵏ⁺¹ + 2ᵏ⁺² = 7m za neko m ∈ ℤ.",
              note: "Indukcijska pretpostavka.",
            },
            {
              work: "3²ᵏ⁺³ + 2ᵏ⁺³ = 9·3²ᵏ⁺¹ + 2·2ᵏ⁺² = 9(3²ᵏ⁺¹ + 2ᵏ⁺²) − 7·2ᵏ⁺².",
              note: "Dodali smo i oduzeli 9·2ᵏ⁺² da bismo izdvojili izraz za k.",
            },
            {
              work: "= 9·7m − 7·2ᵏ⁺² = 7(9m − 2ᵏ⁺²), što je deljivo sa 7.",
              note: "Izraz smo zapisali kao umnožak broja 7.",
            },
          ],
          answer: "Izraz je deljiv sa 7 za sve n ∈ ℕ.",
        },
      ],
      watchOut: [
        "Nemoj preskočiti bazu: provera za n = 1 (ili n₀) je obavezan prvi korak svakog dokaza indukcijom.",
        "U koraku indukcije ne pretpostavljaj ono što dokazuješ: pretpostavka važi za n = k, a dokazuješ tvrdnju za n = k + 1.",
        "Kod Bernulijeve nejednakosti proveri uslov x ≥ −1; za x < −1 tvrdnja ne mora da važi.",
      ],
      keyPoints: [
        "Indukcija ima bazu P(n₀) i korak P(k) ⇒ P(k + 1).",
        "Zbir prvih n brojeva je 1 + 2 + … + n = n(n + 1)/2.",
        "Bernulijeva nejednakost: (1 + x)ⁿ ≥ 1 + nx za x ≥ −1.",
        "Kod deljivosti izraz za k + 1 prepisujemo preko izraza za k.",
      ],
      quiz: [
        {
          prompt: "Šta se prvo proverava u dokazu matematičkom indukcijom?",
          answer: "Baza, tj. tvrdnja za početnu vrednost n₀",
          options: [
            "Korak za n = k + 1",
            "Baza, tj. tvrdnja za početnu vrednost n₀",
            "Granična vrednost niza",
            "Pretpostavka za n = k",
          ],
          explanation: "Dokaz počinje proverom tvrdnje za najmanji prirodan broj n₀, najčešće n = 1, što je baza indukcije.",
          steps: [
            "Baza pokazuje da tvrdnja važi za prvi slučaj.",
            "Zatim se u koraku indukcije dokazuje prelaz sa k na k + 1.",
          ],
        },
        {
          prompt: "Koliko je 1 + 2 + 3 + ... + 20?",
          answer: "210",
          kind: "integer",
          explanation: "Zbir prvih n prirodnih brojeva je n(n + 1)/2, pa je za n = 20 zbir 20·21/2 = 210.",
          steps: ["Uvrsti n = 20 u formulu n(n + 1)/2.", "Izračunaj 20·21/2 = 420/2 = 210."],
        },
        {
          prompt: "Ako je 1 + 3 + 5 + ... + (2n − 1) = n², koliki je zbir prvih 10 neparnih prirodnih brojeva?",
          answer: "100",
          kind: "integer",
          explanation: "Za n = 10 zbir prvih 10 neparnih brojeva je 10² = 100.",
          steps: [
            "Prepoznaj da je 10. neparan broj 2·10 − 1 = 19.",
            "Primeni formulu: 1 + 3 + ... + 19 = 10² = 100.",
          ],
        },
        {
          prompt: "U indukcijskom koraku pretpostavljamo da tvrdnja važi za n = k. Šta zatim treba dokazati?",
          answer: "Da tvrdnja važi za n = k + 1.",
          options: [
            "Da tvrdnja važi za n = 1.",
            "Da tvrdnja važi za sve n odjednom.",
            "Da je tvrdnja netačna za n = k + 1.",
            "Da tvrdnja važi za n = k + 1.",
          ],
          explanation: "Indukcijski korak je implikacija P(k) ⇒ P(k + 1): iz pretpostavke za n = k dokazujemo tvrdnju za n = k + 1.",
          steps: [
            "Indukcijska pretpostavka je tvrdnja P(k) za neko k ≥ n₀.",
            "Cilj koraka je da se dokaže P(k + 1).",
          ],
        },
        {
          prompt: "Ako je 1 + 2 + ... + k = k(k + 1)/2, čemu je jednako 1 + 2 + ... + k + (k + 1)?",
          answer: "(k + 1)(k + 2)/2",
          options: ["(k + 1)²/2", "k(k + 1)/2 + k", "(k + 1)(k + 2)/2", "(k + 1)(k − 2)/2"],
          explanation: "Saberemo k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2.",
          steps: [
            "Izvuci zajednički faktor (k + 1): k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1).",
            "Sredi zagradu: (k + 1)(k + 2)/2.",
          ],
        },
      ],
    },
    {
      slug: "rekurentni-nizovi-i-granicna-vrednost-niza",
      unitId: "s3-nizovi",
      title: "Rekurentni nizovi i granična vrednost niza",
      summary: "Naučićeš kako se zadaju rekurentni nizovi, šta je granična vrednost niza i kako se računaju limesi i granice rekurentnih nizova.",
      plainTalk:
        "Rekurentni niz je niz kod koga svaki član računamo po pravilu iz prethodnih članova — kao Fibonačijev niz, gde je svaki broj zbir prethodna dva. Granična vrednost niza govori čemu se članovi približavaju kada indeks n postaje ogroman: niz može da konvergira ka konačnom broju ili da divergira. Kod limesa koristimo pravila za sabiranje, množenje i deljenje, a kod rekurentnih nizova koji konvergiraju granicu tražimo rešavanjem jednačine L = f(L).",
      why: "Granična vrednost niza je most ka graničnoj vrednosti funkcije i izvodu, a rekurentni nizovi se koriste za modelovanje populacije, kamate i algoritama koji se ponavljaju korak po korak.",
      uses: [
        "Izračunavanje granice niza zadatog rekurentnom formulom",
        "Modelovanje populacije i kamate kroz ponavljajuće korake",
        "Osnova za razumevanje limesa funkcija i redova u analizi",
      ],
      notes: [
        {
          title: "Rekurentni niz",
          text: "Niz je zadat rekurentno kada je dat jedan ili više početnih članova i pravilo po kome se svaki sledeći član računa iz prethodnih. Poznati primer je Fibonačijev niz.",
          formula: "a₁ = 1, a₂ = 1, aₙ₊₂ = aₙ₊₁ + aₙ",
        },
        {
          title: "Granična vrednost niza",
          text: "Broj L je granična vrednost niza (aₙ) ako za svako ε > 0 postoji n₀ tako da su za sve n > n₀ članovi aₙ na rastojanju manjem od ε od L. Niz sa konačnom granicom je konvergentan, inače je divergentan.",
          formula: "limₙ→∞ aₙ = L ⇔ (∀ε > 0)(∃n₀)(n > n₀ ⇒ |aₙ − L| < ε)",
        },
        {
          title: "Svojstva limesa",
          text: "Ako nizovi (aₙ) i (bₙ) konvergiraju ka A i B, tada njihov zbir, razlika i proizvod konvergiraju ka A ± B i A·B, a količnik ka A/B kada je B ≠ 0.",
          formula: "lim (aₙ ± bₙ) = A ± B · lim (aₙ·bₙ) = A·B · lim [[aₙ/bₙ]] = [[A/B]]",
        },
        {
          title: "Važni limesi",
          text: "Od posebnog značaja su granice stepenih i eksponencijalnih izraza: 1/n teži nuli, qⁿ teži nuli za |q| < 1, a izraz (1 + 1/n)ⁿ teži broju e.",
          formula: "limₙ→∞ [[1/n]] = 0 · limₙ→∞ qⁿ = 0 (|q| < 1) · limₙ→∞ (1 + [[1/n]])ⁿ = e",
        },
        {
          title: "Granica rekurentnog niza",
          text: "Ako niz zadat sa aₙ₊₁ = f(aₙ) konvergira ka L, tada i aₙ₊₁ teži ka L, pa L mora da zadovoljava jednačinu L = f(L). Dobijeno rešenje proveravamo u odnosu na vrednosti članova niza.",
          formula: "aₙ₊₁ = f(aₙ), aₙ → L ⇒ L = f(L)",
        },
      ],
      examples: [
        {
          problem: "Odrediti graničnu vrednost niza aₙ = (3n² + 2n − 1)/(n² + 5).",
          steps: [
            {
              work: "Podelimo brojilac i imenilac sa n²: aₙ = (3 + 2/n − 1/n²)/(1 + 5/n²).",
              note: "Najviši stepen u oba izraza je n².",
            },
            {
              work: "Kada n → ∞, članovi 2/n, 1/n² i 5/n² teže nuli.",
              note: "Koristimo lim 1/n = 0.",
            },
            { work: "lim aₙ = (3 + 0 − 0)/(1 + 0) = 3.", note: "Granica je količnik vodećih koeficijenata." },
          ],
          answer: "limₙ→∞ aₙ = 3.",
        },
        {
          problem: "Niz je zadat sa a₁ = 1 i aₙ₊₁ = (aₙ + 3)/2. Izračunati nekoliko prvih članova i odrediti graničnu vrednost ako postoji.",
          steps: [
            {
              work: "a₂ = (1 + 3)/2 = 2, a₃ = (2 + 3)/2 = 2,5, a₄ = (2,5 + 3)/2 = 2,75.",
              note: "Članovi se približavaju broju 3.",
            },
            { work: "Pretpostavimo da niz konvergira ka L; tada i aₙ₊₁ → L.", note: "Granica rekurentnog niza." },
            { work: "L = (L + 3)/2 → 2L = L + 3 → L = 3.", note: "Rešavamo jednačinu L = f(L)." },
            {
              work: "Niz je rastući (aₙ < 3 ⇒ aₙ₊₁ > aₙ) i ograničen odozgo brojem 3, pa zaista konvergira ka 3.",
              note: "Monoton i ograničen niz je konvergentan.",
            },
          ],
          answer: "limₙ→∞ aₙ = 3.",
        },
        {
          problem: "Odrediti graničnu vrednost niza aₙ = (2n + 1)/(3n − 2) + (0,8)ⁿ.",
          steps: [
            {
              work: "Za prvi deo podeli brojilac i imenilac sa n: (2 + 1/n)/(3 − 2/n) → 2/3.",
              note: "Granica racionalnog izraza u beskonačnosti.",
            },
            { work: "Za drugi deo: 0 < 0,8 < 1, pa (0,8)ⁿ → 0.", note: "Stepen broja između 0 i 1 teži nuli." },
            { work: "lim aₙ = 2/3 + 0 = 2/3.", note: "Zbir limesa." },
          ],
          answer: "limₙ→∞ aₙ = 2/3.",
        },
      ],
      watchOut: [
        "Kod limesa racionalnog izraza ne uvrštavaj ∞ direktno: podeli brojilac i imenilac najvišim stepenom n i tek onda pusti n → ∞.",
        "Kada tražiš granicu rekurentnog niza preko L = f(L), dobijaš kandidata za granicu; potrebno je da niz zaista konvergira, na primer da je monoton i ograničen.",
        "Niz sa količnikom q = −2 divergira iako izraz qⁿ izgleda jednostavno; qⁿ → 0 važi samo za |q| < 1.",
      ],
      keyPoints: [
        "Granična vrednost niza opisuje ponašanje članova za n → ∞.",
        "Racionalne izraze delimo najvišim stepenom n; lim 1/n = 0.",
        "qⁿ → 0 za |q| < 1, a (1 + 1/n)ⁿ → e.",
        "Za rekurentni niz koji konvergira važi L = f(L).",
      ],
      quiz: [
        {
          prompt: "Koliko je limₙ→∞ (2n + 5)/(4n − 1)? Odgovor napiši kao redukovan razlomak.",
          answer: "1/2",
          kind: "fraction",
          explanation: "Podeli brojilac i imenilac sa n: (2 + 5/n)/(4 − 1/n) → 2/4 = 1/2.",
          steps: [
            "Podeli svaki član sa n: (2 + 5/n)/(4 − 1/n).",
            "Članovi 5/n i 1/n teže nuli, pa je granica 2/4 = 1/2.",
          ],
        },
        {
          prompt: "Koliko je limₙ→∞ (0,7)ⁿ?",
          answer: "0",
          options: ["1", "0,7", "∞", "0"],
          explanation: "Pošto je 0 < 0,7 < 1, stepen (0,7)ⁿ teži nuli kada n → ∞.",
          steps: ["Proveri uslov: |0,7| < 1.", "Zato (0,7)ⁿ → 0."],
        },
        {
          prompt: "Rekurentni niz je zadat sa a₁ = 2 i aₙ₊₁ = 2aₙ + 1. Koliko je a₄?",
          answer: "23",
          kind: "integer",
          explanation: "Redom računamo: a₂ = 2·2 + 1 = 5, a₃ = 2·5 + 1 = 11, a₄ = 2·11 + 1 = 23.",
          steps: [
            "Izračunaj a₂ = 2·2 + 1 = 5.",
            "Izračunaj a₃ = 2·5 + 1 = 11, a₄ = 2·11 + 1 = 23.",
          ],
        },
        {
          prompt: "Niz je zadat sa a₁ = 4 i aₙ₊₁ = (aₙ + 6)/2. Ako niz konvergira ka L, koliko je L?",
          answer: "6",
          options: ["4", "5", "6", "12"],
          explanation: "Granica zadovoljava L = (L + 6)/2, pa je 2L = L + 6 i L = 6.",
          steps: [
            "Uvrsti L u rekurentnu vezu: L = (L + 6)/2.",
            "Pomnoži sa 2: 2L = L + 6, odakle je L = 6.",
          ],
        },
        {
          prompt: "Šta važi za svaki monoton i ograničen niz realnih brojeva?",
          answer: "Uvek je konvergentan.",
          options: [
            "Uvek divergira.",
            "Uvek je konvergentan.",
            "Konvergira samo ako je rastući.",
            "Nema graničnu vrednost.",
          ],
          explanation: "Teorema o monotonim nizovima kaže da svaki monoton i ograničen niz realnih brojeva ima konačnu graničnu vrednost.",
          steps: [
            "Monoton niz je rastući ili opadajući, a ograničen znači da postoje gornja i donja granica.",
            "Takav niz ne može da divergira, pa konvergira ka konačnom broju.",
          ],
        },
      ],
    },
    {
      slug: "granicna-vrednost-funkcije",
      unitId: "s3-izvod",
      title: "Granična vrednost funkcije",
      summary: "Naučićeš pojam granične vrednosti funkcije, jednostrane granice, tehnike za neodređene oblike i važne limese.",
      plainTalk:
        "Granična vrednost funkcije u tački a govori čemu se vrednosti f(x) približavaju kada se x približava broju a — bez obzira da li je funkcija u a uopšte definisana. Ako se pritom dobije izraz poput 0/0 ili ∞/∞, to nije odgovor: izraz najpre sredimo faktorisanjem, racionalizacijom ili deljenjem najvišim stepenom, pa tek onda pustimo x da teži a. Posebno su korisni standardni limesi sin x/x → 1, (eˣ − 1)/x → 1 i (1 + 1/x)ˣ → e.",
      why: "Granična vrednost funkcije je osnov za definiciju neprekidnosti, asimptota i izvoda, pa se bez nje ne mogu razumeti ni tangente ni ispitivanje funkcija.",
      uses: [
        "Ispitivanje ponašanja funkcije u tačkama gde nije definisana",
        "Određivanje asimptota grafika i granica u beskonačnosti",
        "Priprema za izračunavanje izvoda i primenu Lopitalovog pravila",
      ],
      notes: [
        {
          title: "Pojam granične vrednosti",
          text: "Broj L je granična vrednost funkcije f u tački a ako se vrednosti f(x) približavaju broju L kada se x približava a, nezavisno od toga da li je f definisana u a.",
          formula: "limₓ→ₐ f(x) = L",
        },
        {
          title: "Jednostrane granice",
          text: "Funkcija ima granicu L u tački a ako i samo ako postoje leve i desne granice u a i jednake su L. Ako se one razlikuju, granica ne postoji.",
          formula: "limₓ→ₐ f(x) = L ⇔ limₓ→ₐ⁻ f(x) = limₓ→ₐ⁺ f(x) = L",
        },
        {
          title: "Neodređeni oblici",
          text: "Ako uvrstavanje x = a da oblik 0/0 ili ∞/∞, izraz transformišemo faktorisanjem, racionalizacijom ili deljenjem najvišim stepenom. Za neprekidne funkcije važi direktna zamena.",
          formula: "[[0/0]], [[∞/∞]] → sredi izraz pa uvrsti",
        },
        {
          title: "Važni limesi",
          text: "Standardni limesi trigonometrijskih, eksponencijalnih i logaritamskih funkcija u nuli koriste se direktno ili posle smene promenljive.",
          formula: "limₓ→₀ [[sin x/x]] = 1 · limₓ→₀ [[eˣ − 1/x]] = 1 · limₓ→₀ [[ln(1 + x)/x]] = 1",
        },
        {
          title: "Granica u beskonačnosti",
          text: "Kada x → ±∞, kod racionalnih funkcija delimo brojilac i imenilac najvišim stepenom x; članovi oblika 1/xᵏ teže nuli, a važi i limₓ→±∞ (1 + 1/x)ˣ = e.",
          formula: "limₓ→∞ [[1/x]] = 0 · limₓ→∞ (1 + [[1/x]])ˣ = e",
        },
      ],
      examples: [
        {
          problem: "Izračunati limₓ→₂ (x² − 4)/(x − 2).",
          steps: [
            {
              work: "Uvrštavanjem x = 2 dobijamo oblik (4 − 4)/(2 − 2) = 0/0.",
              note: "Neodređen oblik, ne možemo direktno da uvrštavamo.",
            },
            {
              work: "(x² − 4)/(x − 2) = (x − 2)(x + 2)/(x − 2) = x + 2 za x ≠ 2.",
              note: "Razlika kvadrata i skraćivanje faktora.",
            },
            { work: "limₓ→₂ (x + 2) = 2 + 2 = 4.", note: "Sada je funkcija neprekidna pa uvrštavamo x = 2." },
          ],
          answer: "limₓ→₂ (x² − 4)/(x − 2) = 4.",
        },
        {
          problem: "Izračunati limₓ→₀ (√(1 + x) − 1)/x.",
          steps: [
            {
              work: "Pomnožimo brojilac i imenilac sa √(1 + x) + 1.",
              note: "Racionalizacija brojioca.",
            },
            {
              work: "((√(1 + x) − 1)(√(1 + x) + 1))/(x(√(1 + x) + 1)) = (1 + x − 1)/(x(√(1 + x) + 1)) = x/(x(√(1 + x) + 1)).",
              note: "Koristimo (a − b)(a + b) = a² − b².",
            },
            {
              work: "= 1/(√(1 + x) + 1) → 1/(1 + 1) = 1/2 kada x → 0.",
              note: "Skratili smo x i uvrstili x = 0.",
            },
          ],
          answer: "limₓ→₀ (√(1 + x) − 1)/x = 1/2.",
        },
        {
          problem: "Izračunati limₓ→₀ sin(3x)/x.",
          steps: [
            {
              work: "sin(3x)/x = 3·sin(3x)/(3x).",
              note: "Proširimo izraz da dobijemo oblik sin u/u.",
            },
            { work: "Neka je u = 3x; kada x → 0, tada i u → 0.", note: "Smena promenljive." },
            { work: "lim = 3·limᵤ→₀ sin u/u = 3·1 = 3.", note: "Važi lim sin u/u = 1." },
          ],
          answer: "limₓ→₀ sin(3x)/x = 3.",
        },
        {
          problem: "Izračunati limₓ→∞ (2x³ − x)/(4x³ + 5x²).",
          steps: [
            {
              work: "Podelimo brojilac i imenilac sa x³: (2 − 1/x²)/(4 + 5/x).",
              note: "Najviši stepen je x³.",
            },
            { work: "Kada x → ∞, članovi 1/x² i 5/x teže nuli.", note: "lim 1/xᵏ = 0 za k > 0." },
            { work: "Granica je 2/4 = 1/2.", note: "Količnik vodećih koeficijenata." },
          ],
          answer: "limₓ→∞ (2x³ − x)/(4x³ + 5x²) = 1/2.",
        },
      ],
      watchOut: [
        "Kod racionalizacije pomnoži i brojilac i imenilac izrazom √(1 + x) + 1, a ne samo brojilac, inače se promeni vrednost izraza.",
        "Kod sin(3x)/x nije granica 1 već 3: prvo proširi izraz na 3·sin(3x)/(3x) da bi argument i imenilac bili jednaki.",
        "Granica funkcije u tački a ne zavisi od vrednosti f(a); funkcija može imati granicu u a iako u a nije definisana.",
      ],
      keyPoints: [
        "limₓ→ₐ f(x) = L opisuje ponašanje f(x) blizu a, bez obzira na f(a).",
        "Granica postoji akko su leve i desne granice konačne i jednake.",
        "Za 0/0 i ∞/∞ sredi izraz: faktoriši, racionalizuj ili deli najvišim stepenom.",
        "Važni limesi: sin x/x → 1, (eˣ − 1)/x → 1, (1 + 1/x)ˣ → e.",
      ],
      quiz: [
        {
          prompt: "Koliko je limₓ→₃ (x² − 9)/(x − 3)?",
          answer: "6",
          kind: "integer",
          explanation: "Razliku kvadrata faktorizujemo: (x² − 9)/(x − 3) = x + 3 za x ≠ 3, pa je granica 3 + 3 = 6.",
          steps: [
            "Faktoriši brojilac: x² − 9 = (x − 3)(x + 3).",
            "Skrati x − 3 i uvrsti x = 3: 3 + 3 = 6.",
          ],
        },
        {
          prompt: "Koliko je limₓ→∞ (4x² + 3x − 1)/(2x² − x + 5)?",
          answer: "2",
          options: ["0", "1/2", "2", "∞"],
          explanation: "Podeli brojilac i imenilac sa x²: (4 + 3/x − 1/x²)/(2 − 1/x + 5/x²) → 4/2 = 2.",
          steps: [
            "Podeli sve članove sa x².",
            "Članovi sa 1/x i 1/x² teže nuli, pa je granica 4/2 = 2.",
          ],
        },
        {
          prompt: "Koliko je limₓ→₀ (√(4 + x) − 2)/x? Odgovor napiši kao redukovan razlomak.",
          answer: "1/4",
          kind: "fraction",
          explanation: "Racionalizacijom: ((4 + x) − 4)/(x(√(4 + x) + 2)) = 1/(√(4 + x) + 2) → 1/(2 + 2) = 1/4.",
          steps: [
            "Pomnoži brojilac i imenilac sa √(4 + x) + 2.",
            "Dobija se x/(x(√(4 + x) + 2)) = 1/(√(4 + x) + 2).",
            "Uvrsti x = 0: 1/(2 + 2) = 1/4.",
          ],
        },
        {
          prompt: "Koliko je limₓ→₀ sin(5x)/x?",
          answer: "5",
          options: ["0", "1", "5", "1/5"],
          explanation: "Napiši sin(5x)/x = 5·sin(5x)/(5x); kako sin(5x)/(5x) → 1, granica je 5.",
          steps: [
            "Proširi izraz na 5·sin(5x)/(5x).",
            "Iskoristi lim sin u/u = 1 za u = 5x → 0, pa je granica 5·1 = 5.",
          ],
        },
        {
          prompt: "Funkcija f ima granicu L u tački a ako i samo ako...",
          answer: "postoje leva i desna granica u a i obe su jednake L",
          options: [
            "postoji f(a) i jednaka je L",
            "postoje leva i desna granica u a i obe su jednake L",
            "funkcija je rastuća u okolini a",
            "leva granica je veća od desne",
          ],
          explanation: "Granica u tački postoji tačno kada postoje obe jednostrane granice i imaju istu vrednost L; vrednost f(a) pritom nije uslov.",
          steps: [
            "Leva granica opisuje približavanje sa x < a, desna sa x > a.",
            "One moraju biti konačne i jednake da bi postojala granica u a.",
          ],
        },
      ],
    },
    {
      slug: "neprekidnost-i-asimptote",
      unitId: "s3-izvod",
      title: "Neprekidnost i asimptote",
      summary: "Naučićeš neprekidnost funkcije, vrste prekida i kako se određuju vertikalna, horizontalna i kosa asimptota grafika.",
      plainTalk:
        "Funkcija je neprekidna u tački ako njen grafik možemo da nacrtamo bez podizanja olovke — formalno, granična vrednost u toj tački mora biti jednaka vrednosti funkcije. Kada se grafik negde prekine, prekid može biti otklonjiv (samo je rupa), skok ili beskonačan prekid. Asimptote su prave kojima se grafik približava: vertikalna x = a nastaje kod beskonačnog prekida, horizontalna y = b opisuje ponašanje za x → ±∞, a kosa y = kx + n je granična prava za velike |x|.",
      why: "Neprekidnost i asimptote daju globalnu sliku funkcije i neophodne su za crtanje grafika, ispitivanje funkcija i rešavanje jednačina i nejednačina.",
      uses: [
        "Ispitivanje toka funkcije i crtanje njenog grafika",
        "Određivanje domena i ponašanja racionalnih funkcija u beskonačnosti",
        "Provera uslova za primenu teorema o međuvrednosti i ekstremima",
      ],
      notes: [
        {
          title: "Neprekidnost u tački",
          text: "Funkcija f je neprekidna u tački a ako je definisana u a, ako postoji granična vrednost limₓ→ₐ f(x) i ako je ta granica jednaka f(a).",
          formula: "limₓ→ₐ f(x) = f(a)",
        },
        {
          title: "Vrste prekida",
          text: "Otklonjiv prekid nastaje kada granica postoji ali f(a) nije definisana ili je različita od nje; kod skoka su leve i desne granice konačne ali različite; kod beskonačnog prekida bar jedna jednostrana granica je +∞ ili −∞.",
        },
        {
          title: "Vertikalna asimptota",
          text: "Prava x = a je vertikalna asimptota ako f(x) → +∞ ili f(x) → −∞ kada x teži ka a sa leve ili desne strane. Kod racionalnih funkcija kandidati su nule imenioca u kojima brojilac nije nula.",
          formula: "limₓ→ₐ± f(x) = ±∞ ⇒ x = a",
        },
        {
          title: "Horizontalna asimptota",
          text: "Prava y = b je horizontalna asimptota ako f(x) → b kada x → +∞ ili x → −∞. Za racionalne funkcije, ako su stepeni brojioca i imenioca jednaki, b je količnik vodećih koeficijenata.",
          formula: "limₓ→±∞ f(x) = b ⇒ y = b",
        },
        {
          title: "Kosa asimptota",
          text: "Prava y = kx + n sa k ≠ 0 je kosa asimptota ako postoje konačne granice k = lim f(x)/x i n = lim (f(x) − kx) kada x → ±∞. Ako je k = 0 dobijamo horizontalnu asimptotu.",
          formula: "k = limₓ→±∞ [[f(x)/x]] · n = limₓ→±∞ (f(x) − k·x)",
        },
      ],
      examples: [
        {
          problem: "Ispitati neprekidnost funkcije f(x) = (x² − 1)/(x − 1) u tački x = 1.",
          steps: [
            {
              work: "f(1) nije definisana jer imenilac x − 1 tada iznosi 0.",
              note: "Funkcija nema vrednost u x = 1.",
            },
            { work: "Za x ≠ 1: f(x) = (x − 1)(x + 1)/(x − 1) = x + 1.", note: "Faktorisanje i skraćivanje." },
            {
              work: "limₓ→₁ f(x) = 1 + 1 = 2, pa granica postoji i konačna je.",
              note: "Granica ne zavisi od vrednosti u tački.",
            },
            {
              work: "Pošto f(1) nije definisana, x = 1 je otklonjiv prekid (rupa u grafiku u tački (1, 2)).",
              note: "Prekid se otklanja definisanjem f(1) = 2.",
            },
          ],
          answer: "x = 1 je otklonjiv prekid; granica je 2.",
        },
        {
          problem: "Odrediti asimptote grafika funkcije f(x) = (2x + 1)/(x − 3).",
          steps: [
            {
              work: "Vertikalna asimptota: imenilac je 0 za x = 3, a brojilac je tada 2·3 + 1 = 7 ≠ 0.",
              note: "Kandidat za vertikalnu asimptotu je nula imenioca.",
            },
            {
              work: "Kada x → 3⁺, f(x) → +∞; kada x → 3⁻, f(x) → −∞, pa je x = 3 vertikalna asimptota.",
              note: "Proverili smo ponašanje sa obe strane.",
            },
            {
              work: "Horizontalna asimptota: podeli brojilac i imenilac sa x: (2 + 1/x)/(1 − 3/x) → 2.",
              note: "Granica za x → ±∞ je 2.",
            },
            {
              work: "y = 2 je horizontalna asimptota. Kosa asimptota ne postoji jer je k = lim f(x)/x = 0.",
              note: "Horizontalna asimptota je specijalan slučaj k = 0.",
            },
          ],
          answer: "Vertikalna asimptota x = 3, horizontalna asimptota y = 2.",
        },
        {
          problem: "Odrediti asimptote funkcije f(x) = (x² + 2x + 3)/(x + 1).",
          steps: [
            {
              work: "f(x) = ((x + 1)² + 2)/(x + 1) = x + 1 + 2/(x + 1).",
              note: "Deljenjem polinoma dobijamo linearni deo i pravi razlomak.",
            },
            {
              work: "Kada x → −1, član 2/(x + 1) → ±∞, pa je x = −1 vertikalna asimptota.",
              note: "Brojilac u x = −1 je 1 − 2 + 3 = 2 ≠ 0.",
            },
            {
              work: "Kada x → ±∞, 2/(x + 1) → 0, pa f(x) − (x + 1) → 0.",
              note: "Grafik se približava pravoj y = x + 1.",
            },
            {
              work: "Kosa asimptota je y = x + 1; horizontalne nema jer f(x) → ±∞.",
              note: "Koeficijenti su k = 1 i n = 1.",
            },
          ],
          answer: "Vertikalna asimptota x = −1, kosa asimptota y = x + 1.",
        },
      ],
      watchOut: [
        "Kod vertikalne asimptote nije dovoljno da imenilac bude 0: ako je i brojilac 0, proveri granicu — moguće je da je prekid otklonjiv, kao kod (x² − 1)/(x − 1) u x = 1.",
        "Kosu asimptotu traži posebno za x → +∞ i za x → −∞; koeficijenti k i n mogu biti različiti na dve strane.",
        "Horizontalna asimptota y = b ne znači da f(x) nikada ne dodiruje pravu y = b; znači samo da joj se vrednosti približavaju za velike |x|.",
      ],
      keyPoints: [
        "f je neprekidna u a akko je definisana u a i limₓ→ₐ f(x) = f(a).",
        "Prekidi su otklonjivi, skok ili beskonačni.",
        "Vertikalna asimptota x = a: f(x) → ±∞ kad x → a±.",
        "Kosa asimptota y = kx + n: k = lim f(x)/x, n = lim (f(x) − kx).",
      ],
      quiz: [
        {
          prompt: "Koliko je limₓ→₂ (x² − 5x + 6)/(x − 2)?",
          answer: "-1",
          kind: "integer",
          explanation: "Faktoriši brojilac: x² − 5x + 6 = (x − 2)(x − 3), pa je granica limₓ→₂ (x − 3) = −1.",
          steps: [
            "Faktoriši: (x² − 5x + 6)/(x − 2) = (x − 2)(x − 3)/(x − 2) = x − 3 za x ≠ 2.",
            "Uvrsti x = 2: 2 − 3 = −1.",
          ],
        },
        {
          prompt: "Koja je vertikalna asimptota grafika funkcije f(x) = (x + 1)/(x + 4)?",
          answer: "x = −4",
          options: ["x = 1", "x = −1", "x = 4", "x = −4"],
          explanation: "Imenilac je 0 za x = −4, a brojilac tada iznosi −4 + 1 = −3 ≠ 0, pa je x = −4 vertikalna asimptota.",
          steps: [
            "Reši x + 4 = 0, pa je kandidat x = −4.",
            "Proveri brojilac: (−4) + 1 = −3 ≠ 0, pa je x = −4 vertikalna asimptota.",
          ],
        },
        {
          prompt: "Koliko je y-koordinata horizontalne asimptote funkcije f(x) = (3x − 2)/(x + 5)?",
          answer: "3",
          kind: "integer",
          explanation: "Za x → ±∞ podeli brojilac i imenilac sa x: (3 − 2/x)/(1 + 5/x) → 3, pa je horizontalna asimptota y = 3.",
          steps: [
            "Podeli brojilac i imenilac sa x.",
            "Granica je 3/1 = 3, pa je y-koordinata horizontalne asimptote 3.",
          ],
        },
        {
          prompt: "Koja je kosa asimptota funkcije f(x) = (x² + 4x + 1)/(x + 2)?",
          answer: "y = x + 2",
          options: ["y = x − 2", "y = x + 2", "y = 2x + 1", "y = x + 4"],
          explanation: "Polinom delimo: x² + 4x + 1 = (x + 2)² − 3, pa je f(x) = x + 2 − 3/(x + 2). Kada x → ±∞, razlomak teži nuli pa je kosa asimptota y = x + 2.",
          steps: [
            "Napiši brojilac preko (x + 2): x² + 4x + 1 = (x + 2)² − 3.",
            "Tada je f(x) = x + 2 − 3/(x + 2), a član −3/(x + 2) teži nuli za x → ±∞.",
          ],
        },
        {
          prompt: "Funkcija f(x) = (x² − 9)/(x − 3) ima u tački x = 3...",
          answer: "otklonjiv prekid",
          options: ["otklonjiv prekid", "skok", "beskonačan prekid", "nema prekid jer je f(3) = 6"],
          explanation: "f(3) nije definisana, a limₓ→₃ (x² − 9)/(x − 3) = limₓ→₃ (x + 3) = 6, pa je u x = 3 otklonjiv prekid.",
          steps: [
            "Proveri f(3): imenilac je 0, pa f(3) nije definisana.",
            "Izračunaj granicu: (x − 3)(x + 3)/(x − 3) = x + 3 → 6, pa je prekid otklonjiv.",
          ],
        },
      ],
    },
    {
      slug: "definicija-izvoda-i-tangenta",
      unitId: "s3-izvod",
      title: "Definicija izvoda i tangenta",
      summary: "Naučićeš definiciju izvoda kao graničnu vrednost količnika priraštaja, njegovo geometrijsko značenje i jednačinu tangente.",
      plainTalk:
        "Izvod funkcije u tački meri kako se brzo vrednost funkcije menja kada se x malo pomeri: to je granična vrednost količnika priraštaja f′(x) = lim (f(x + h) − f(x))/h kada h → 0. Geometrijski, izvod u tački x₀ je koeficijent pravca tangente na grafik u toj tački, pa tangenta ima jednačinu y − f(x₀) = f′(x₀)(x − x₀). U fizici izvod puta po vremenu daje trenutnu brzinu.",
      why: "Izvod je jedan od najvažnijih pojmova matematike: njime ispitujemo monotoniju, ekstreme i optimalne vrednosti, a koristi se u fizici, ekonomiji i inženjerstvu.",
      uses: [
        "Računanje trenutne brzine i ubrzanja u fizici",
        "Određivanje jednačine tangente i normale na krivu",
        "Ispitivanje toka funkcije i rešavanje problema optimizacije",
      ],
      notes: [
        {
          title: "Definicija izvoda",
          text: "Izvod funkcije f u tački x je granična vrednost količnika priraštaja funkcije i priraštaja argumenta kada priraštaj argumenta teži nuli. Oznaka je f′(x).",
          formula: "f′(x) = limₕ→₀ [[f(x + h) − f(x)/h]]",
        },
        {
          title: "Tangenta",
          text: "Tangenta na grafik funkcije u tački (x₀, f(x₀)) je prava kroz tu tačku čiji je koeficijent pravca f′(x₀). Jednačinu tangente dobijamo u obliku tačka–koeficijent.",
          formula: "y − f(x₀) = f′(x₀)(x − x₀)",
        },
        {
          title: "Diferencijabilnost i neprekidnost",
          text: "Ako funkcija ima izvod u tački x₀, tada je u njoj neprekidna. Obrnuto ne važi: funkcija f(x) = |x| je neprekidna u nuli, ali nema izvod u nuli jer su leve i desne granice količnika priraštaja −1 i 1.",
          formula: "f′(x₀) postoji ⇒ f je neprekidna u x₀",
        },
        {
          title: "Osnovni izvodi",
          text: "Iz definicije se dobijaju izvodi elementarnih funkcija koje najčešće koristimo: izvod konstante je 0, izvod stepena je n·xⁿ⁻¹, a izvodi sinusa, kosinusa, eksponencijalne i logaritamske funkcije dati su u formuli.",
          formula: "(xⁿ)′ = n·xⁿ⁻¹ · (sin x)′ = cos x · (cos x)′ = −sin x · (eˣ)′ = eˣ · (ln x)′ = [[1/x]]",
        },
        {
          title: "Normala",
          text: "Normala je prava kroz tačku dodira koja je okomita na tangentu. Ako je f′(x₀) ≠ 0, njen koeficijent pravca je negativna recipročna vrednost koeficijenta tangente.",
          formula: "kₙ = −[[1/f′(x₀)]] · kₙ · f′(x₀) = −1",
        },
      ],
      examples: [
        {
          problem: "Po definiciji izvoda naći izvod funkcije f(x) = x².",
          steps: [
            {
              work: "f(x + h) − f(x) = (x + h)² − x² = x² + 2xh + h² − x² = 2xh + h².",
              note: "Izračunamo priraštaj funkcije.",
            },
            {
              work: "Količnik priraštaja: (2xh + h²)/h = 2x + h za h ≠ 0.",
              note: "Podelimo sa h.",
            },
            { work: "f′(x) = limₕ→₀ (2x + h) = 2x.", note: "Pustimo h → 0." },
          ],
          answer: "f′(x) = 2x.",
        },
        {
          problem: "Naći jednačinu tangente na krivu y = x³ − 2x u tački sa apscisom x₀ = 1.",
          steps: [
            {
              work: "f(1) = 1³ − 2·1 = −1, pa je tačka dodira (1, −1).",
              note: "Izračunamo y-koordinatu tačke.",
            },
            {
              work: "f′(x) = 3x² − 2, pa je f′(1) = 3·1² − 2 = 1.",
              note: "Izvod je koeficijent pravca tangente.",
            },
            {
              work: "y − (−1) = 1·(x − 1), odnosno y + 1 = x − 1.",
              note: "Jednačina tangente kroz tačku (1, −1).",
            },
            { work: "y = x − 2.", note: "Sređen oblik jednačine tangente." },
          ],
          answer: "y = x − 2.",
        },
        {
          problem: "Telo se kreće pravolinijski tako da je pređeni put u metrima s(t) = t² + 3t, gde je t vreme u sekundama. Kolika je trenutna brzina u trenutku t = 2 s?",
          steps: [
            {
              work: "Trenutna brzina je izvod puta po vremenu: v(t) = s′(t).",
              note: "Fizičko značenje izvoda.",
            },
            { work: "v(t) = (t²)′ + (3t)′ = 2t + 3.", note: "Izvod zbira i stepena." },
            { work: "v(2) = 2·2 + 3 = 7 m/s.", note: "Uvrstimo t = 2." },
          ],
          answer: "v(2) = 7 m/s.",
        },
      ],
      watchOut: [
        "Izvod je granična vrednost, a ne količnik (f(x + h) − f(x))/h za neko h: tek posle sređivanja pustimo h → 0.",
        "Kod tangente u x₀ = 1 za y = x³ − 2x tačka dodira je (1, −1), a ne (1, 0): u jednačini tangente mora da figuriše f(x₀).",
        "Iz neprekidnosti ne sledi da izvod postoji: f(x) = |x| je neprekidna u 0, ali f′(0) ne postoji.",
      ],
      keyPoints: [
        "f′(x) = limₕ→₀ (f(x + h) − f(x))/h.",
        "f′(x₀) je koeficijent pravca tangente u tački (x₀, f(x₀)).",
        "Tangenta: y − f(x₀) = f′(x₀)(x − x₀).",
        "Diferencijabilna funkcija je neprekidna, obrnuto ne važi.",
      ],
      quiz: [
        {
          prompt: "Koliki je izvod funkcije f(x) = x² u tački x = 5?",
          answer: "10",
          kind: "integer",
          explanation: "Za f(x) = x² važi f′(x) = 2x, pa je f′(5) = 2·5 = 10.",
          steps: ["Izračunaj izvod: f′(x) = 2x.", "Uvrsti x = 5: f′(5) = 10."],
        },
        {
          prompt: "Koja je jednačina tangente na grafik y = x² u tački x₀ = 3?",
          answer: "y = 6x − 9",
          options: ["y = 6x + 9", "y = 6x", "y = 6x − 9", "y = 3x"],
          explanation: "f(3) = 9, a f′(x) = 2x pa je f′(3) = 6. Tangenta je y − 9 = 6(x − 3), odnosno y = 6x − 9.",
          steps: [
            "Izračunaj f(3) = 3² = 9 i f′(3) = 2·3 = 6.",
            "Uvrsti u y − f(x₀) = f′(x₀)(x − x₀): y − 9 = 6(x − 3).",
            "Sredi: y = 6x − 18 + 9 = 6x − 9.",
          ],
        },
        {
          prompt: "Koliko je f′(2) za funkciju f(x) = x³?",
          answer: "12",
          kind: "integer",
          explanation: "Izvod je f′(x) = 3x², pa je f′(2) = 3·2² = 3·4 = 12.",
          steps: ["Primeni (xⁿ)′ = n·xⁿ⁻¹: f′(x) = 3x².", "Uvrsti x = 2: f′(2) = 3·4 = 12."],
        },
        {
          prompt: "Šta predstavlja f′(x₀) geometrijski?",
          answer: "Koeficijent pravca tangente na grafik u tački x₀",
          options: [
            "Koeficijent pravca tangente na grafik u tački x₀",
            "Vrednost funkcije u tački x₀",
            "Nulu funkcije u tački x₀",
            "Površinu ispod grafika do tačke x₀",
          ],
          explanation: "Izvod funkcije u tački jednak je koeficijentu pravca tangente na njen grafik u tački (x₀, f(x₀)).",
          steps: [
            "Tangenta u tački (x₀, f(x₀)) ima koeficijent pravca f′(x₀).",
            "Zato je jednačina tangente y − f(x₀) = f′(x₀)(x − x₀).",
          ],
        },
        {
          prompt: "Za funkciju f(x) = |x| u tački x = 0 važi...",
          answer: "neprekidna je, ali nema izvod",
          options: [
            "neprekidna je i ima izvod",
            "neprekidna je, ali nema izvod",
            "nije neprekidna, ali ima izvod",
            "nije neprekidna i nema izvod",
          ],
          explanation: "Funkcija |x| je neprekidna u 0, ali količnik priraštaja ima levu granicu −1 i desnu granicu 1, pa izvod u 0 ne postoji.",
          steps: [
            "Proveri neprekidnost: limₓ→₀ |x| = 0 = |0|, pa je neprekidna.",
            "Leva granica količnika priraštaja je −1, desna je 1; one se razlikuju pa f′(0) ne postoji.",
          ],
        },
      ],
    },
    {
      slug: "pravila-diferenciranja-i-slozena-funkcija",
      unitId: "s3-izvod",
      title: "Pravila diferenciranja i složena funkcija",
      summary: "Naučićeš pravila za izvod zbira, proizvoda i količnika i izvod složene funkcije, i primenićeš ih na elementarne funkcije.",
      plainTalk:
        "Većina funkcija nastaje kombinovanjem jednostavnih: sabiranjem, množenjem, deljenjem ili stavljanjem jedne funkcije u drugu. Za svaku od tih operacija postoji pravilo za izvod: zbir se diferencira član po član, proizvod po formuli f′g + fg′, količnik po formuli (f′g − fg′)/g², a kod složene funkcije izvod je proizvod izvoda spoljašnje i unutrašnje funkcije. Zato je ključno da prepoznaš koja je funkcija spoljašnja, a koja unutrašnja.",
      why: "Pravila diferenciranja omogućavaju da izvod bilo koje elementarne funkcije nađeš brzo i sigurno, bez vraćanja na graničnu vrednost količnika priraštaja.",
      uses: [
        "Računanje izvoda polinoma, racionalnih, trigonometrijskih i eksponencijalnih funkcija",
        "Određivanje tangente na krivu koja je zadata složenim izrazom",
        "Rešavanje zadataka sa brzinom i promenom veličine u fizici i tehnici",
      ],
      notes: [
        {
          title: "Zbir, razlika i stalni činilac",
          text: "Izvod zbira ili razlike jednak je zbiru ili razlici izvoda, a stalan činilac možemo izvući ispred izvoda.",
          formula: "(f ± g)′ = f′ ± g′ · (c·f)′ = c·f′",
        },
        {
          title: "Pravilo proizvoda",
          text: "Izvod proizvoda nije proizvod izvoda: prvi faktor ostaje nepromenjen uz izvod drugog, plus drugi faktor uz izvod prvog.",
          formula: "(f·g)′ = f′·g + f·g′",
        },
        {
          title: "Pravilo količnika",
          text: "Izvod količnika računamo po formuli u kojoj je u brojiocu izvod brojioca puta imenilac minus brojilac puta izvod imenioca, a u imeniocu je kvadrat imenioca.",
          formula: "([[f/g]])′ = [[f′g − f g′/g²]] (g ≠ 0)",
        },
        {
          title: "Izvod složene funkcije",
          text: "Ako je y = f(g(x)), gde je g unutrašnja, a f spoljašnja funkcija, tada je izvod jednak proizvodu izvoda spoljašnje funkcije računatog u g(x) i izvoda unutrašnje funkcije.",
          formula: "(f(g(x)))′ = f′(g(x)) · g′(x)",
        },
        {
          title: "Osnovni izvodi",
          text: "Tablicu izvoda koristimo uz pravila: za stepene, trigonometrijske, eksponencijalne i logaritamske funkcije važe sledeće formule, pri čemu za ln x mora biti x > 0.",
          formula: "(xⁿ)′ = n·xⁿ⁻¹ · (sin x)′ = cos x · (tg x)′ = [[1/cos² x]] · (eˣ)′ = eˣ · (ln x)′ = [[1/x]]",
        },
      ],
      examples: [
        {
          problem: "Naći izvod funkcije f(x) = (x² + 1)(x³ − x).",
          steps: [
            {
              work: "f′(x) = (x² + 1)′·(x³ − x) + (x² + 1)·(x³ − x)′",
              note: "Pravilo proizvoda (f·g)′ = f′g + fg′.",
            },
            {
              work: "= 2x·(x³ − x) + (x² + 1)·(3x² − 1)",
              note: "Izvod svakog faktora.",
            },
            { work: "= 2x⁴ − 2x² + 3x⁴ + 2x² − 1 = 5x⁴ − 1", note: "Sredimo izraz." },
            {
              work: "Provera: f(x) = x⁵ − x, pa je f′(x) = 5x⁴ − 1.",
              note: "Kada prvo pomnožimo zagrade, dobijamo isti rezultat.",
            },
          ],
          answer: "f′(x) = 5x⁴ − 1.",
        },
        {
          problem: "Naći izvod funkcije f(x) = (2x + 1)/(x² + 1).",
          steps: [
            {
              work: "f′(x) = (2·(x² + 1) − (2x + 1)·2x)/(x² + 1)²",
              note: "Pravilo količnika uz f′ = 2 i g′ = 2x.",
            },
            { work: "= (2x² + 2 − 4x² − 2x)/(x² + 1)²", note: "Sredimo brojilac." },
            { work: "= (−2x² − 2x + 2)/(x² + 1)²", note: "Saberemo slične članove." },
            { work: "= −2(x² + x − 1)/(x² + 1)²", note: "Možemo izvući −2 ispred." },
          ],
          answer: "f′(x) = (−2x² − 2x + 2)/(x² + 1)².",
        },
        {
          problem: "Naći izvod funkcije f(x) = sin(3x² + 1).",
          steps: [
            {
              work: "Spoljašnja funkcija je sin u, a unutrašnja u = 3x² + 1.",
              note: "Prepoznamo složenu funkciju.",
            },
            { work: "(sin u)′ = cos u, a u′ = 6x.", note: "Izvod spoljašnje i unutrašnje funkcije." },
            {
              work: "f′(x) = cos(3x² + 1)·6x = 6x·cos(3x² + 1).",
              note: "Pomnožimo izvode.",
            },
          ],
          answer: "f′(x) = 6x·cos(3x² + 1).",
        },
        {
          problem: "Naći izvod funkcije f(x) = (2x + 3)⁵.",
          steps: [
            {
              work: "Spoljašnja funkcija je u⁵, a unutrašnja u = 2x + 3.",
              note: "Složena funkcija stepena.",
            },
            { work: "(u⁵)′ = 5u⁴, a u′ = 2.", note: "Izvod stepena i linearne funkcije." },
            { work: "f′(x) = 5(2x + 3)⁴·2 = 10(2x + 3)⁴.", note: "Pomnožimo." },
          ],
          answer: "f′(x) = 10(2x + 3)⁴.",
        },
      ],
      watchOut: [
        "Izvod proizvoda nije f′·g′: za (x² + 1)(x³ − x) izvod je 5x⁴ − 1, a ne 2x(3x² − 1).",
        "Kod količnika pazi na redosled u brojiocu: f′g − fg′, a ne fg′ − f′g; znak je bitan.",
        "Kod složene funkcije ne zaboravi izvod unutrašnje funkcije: (sin(3x² + 1))′ = 6x·cos(3x² + 1), a ne samo cos(3x² + 1).",
      ],
      keyPoints: [
        "(f ± g)′ = f′ ± g′, (c·f)′ = c·f′.",
        "(f·g)′ = f′g + fg′, (f/g)′ = (f′g − fg′)/g².",
        "Složena funkcija: (f(g(x)))′ = f′(g(x))·g′(x).",
        "Osnovni izvodi: (xⁿ)′ = nxⁿ⁻¹, (sin x)′ = cos x, (eˣ)′ = eˣ, (ln x)′ = 1/x.",
      ],
      quiz: [
        {
          prompt: "Koliko je f′(1) za funkciju f(x) = (x² + 1)(x + 2)?",
          answer: "8",
          kind: "integer",
          explanation: "Po pravilu proizvoda: f′(x) = 2x(x + 2) + (x² + 1)·1 = 3x² + 4x + 1, pa je f′(1) = 3 + 4 + 1 = 8.",
          steps: [
            "Izračunaj f′(x) = 2x(x + 2) + (x² + 1).",
            "Sredi: f′(x) = 3x² + 4x + 1, pa je f′(1) = 8.",
          ],
        },
        {
          prompt: "Kako glasi pravilo za izvod složene funkcije y = f(g(x))?",
          answer: "f′(g(x)) · g′(x)",
          options: ["f′(x) · g′(x)", "f′(g(x)) + g′(x)", "f(g′(x)) · g′(x)", "f′(g(x)) · g′(x)"],
          explanation: "Izvod složene funkcije je proizvod izvoda spoljašnje funkcije u g(x) i izvoda unutrašnje funkcije g′(x).",
          steps: [
            "Spoljašnja funkcija je f, a unutrašnja g.",
            "Pravilo glasi (f(g(x)))′ = f′(g(x))·g′(x).",
          ],
        },
        {
          prompt: "Za funkciju f(x) = (2x + 1)⁵ koliko je f′(0)?",
          answer: "10",
          kind: "integer",
          explanation: "f′(x) = 5(2x + 1)⁴·2 = 10(2x + 1)⁴, pa je f′(0) = 10·1⁴ = 10.",
          steps: [
            "Primeni izvod složene funkcije: f′(x) = 5(2x + 1)⁴·2.",
            "Uvrsti x = 0: f′(0) = 10·1 = 10.",
          ],
        },
        {
          prompt: "Koliko je izvod funkcije f(x) = sin(2x)?",
          answer: "2 cos(2x)",
          options: ["cos(2x)", "−2 cos(2x)", "2 cos(2x)", "2 sin(2x)"],
          explanation: "Složena funkcija: izvod sinusa je kosinus, a izvod unutrašnje funkcije 2x je 2, pa je f′(x) = 2 cos(2x).",
          steps: [
            "Neka je u = 2x; tada je (sin u)′ = cos u, a u′ = 2.",
            "Pomnoži: f′(x) = cos(2x)·2 = 2 cos(2x).",
          ],
        },
        {
          prompt: "Koliko je izvod funkcije f(x) = (x + 1)/(x − 1)?",
          answer: "−2/(x − 1)²",
          options: ["2/(x − 1)²", "−2/(x − 1)²", "1", "−2/(x + 1)²"],
          explanation: "Po pravilu količnika: ((x + 1)′·(x − 1) − (x + 1)·(x − 1)′)/(x − 1)² = ((x − 1) − (x + 1))/(x − 1)² = −2/(x − 1)².",
          steps: [
            "Za f = x + 1 i g = x − 1 važi f′ = 1 i g′ = 1.",
            "Brojilac: 1·(x − 1) − (x + 1)·1 = x − 1 − x − 1 = −2, pa je izvod −2/(x − 1)².",
          ],
        },
      ],
    },
    {
      slug: "monotonija-ekstremi-i-optimizacija",
      unitId: "s3-izvod",
      title: "Monotonija, ekstremi i optimizacija",
      summary: "Naučićeš kako znak prvog i drugog izvoda određuje monotoniju i lokalne ekstreme i kako se rešavaju problemi optimizacije.",
      plainTalk:
        "Izvod nam govori da li funkcija raste ili opada: gde je f′(x) > 0 grafik se penje, a gde je f′(x) < 0 spušta se. Tačke u kojima izvod menja znak su lokalni ekstremi — maksimum kada se znak menja sa + na −, odnosno minimum kada se menja sa − na +. U problemima optimizacije tim postupkom nalazimo najveću ili najmanju vrednost neke veličine: zapišemo funkciju jednog argumenta, nađemo izvod, ispitamo kritične tačke i proverimo da li je rešenje smisleno.",
      why: "Ispitivanje monotonije i ekstrema omogućava da nacrtaš grafik funkcije i rešiš praktične probleme u kojima treba maksimizirati površinu ili prihod ili minimizirati troškove i potrošnju materijala.",
      uses: [
        "Određivanje dimenzija ograde ili kutije sa najvećom površinom ili zapreminom",
        "Ispitivanje toka funkcije i crtanje grafika",
        "Računanje maksimalne dobiti ili minimalnih troškova u ekonomiji",
      ],
      notes: [
        {
          title: "Monotonija",
          text: "Na intervalu na kome je f′(x) > 0 funkcija strogo raste, a na intervalu na kome je f′(x) < 0 strogo opada. Na intervalima između kritičnih tačaka znak izvoda je stalan.",
          formula: "f′ > 0 ⇒ rastuća · f′ < 0 ⇒ opadajuća",
        },
        {
          title: "Kritične tačke",
          text: "Kritične tačke su tačke u kojima je f′(x) = 0 ili izvod ne postoji, a funkcija je u njima neprekidna. Samo takve tačke mogu biti lokalni ekstremi.",
          formula: "f′(c) = 0 ili f′(c) ne postoji",
        },
        {
          title: "Prvi izvod i ekstremi",
          text: "U kritičnoj tački c posmatramo znak izvoda levo i desno: ako f′ prelazi sa + na −, c je lokalni maksimum; ako prelazi sa − na +, c je lokalni minimum; ako se znak ne menja, ekstrema nema.",
          formula: "+ → −: lokalni maksimum · − → +: lokalni minimum",
        },
        {
          title: "Drugi izvod",
          text: "Ako je f′(c) = 0 i f″(c) > 0, funkcija je u c konveksna pa je c lokalni minimum; ako je f″(c) < 0, funkcija je u c konkavna pa je c lokalni maksimum. Ako je f″(c) = 0, test drugim izvodom ne odlučuje.",
          formula: "f′(c) = 0: f″(c) > 0 ⇒ minimum · f″(c) < 0 ⇒ maksimum",
        },
        {
          title: "Optimizacija",
          text: "U problemima optimizacije najpre izrazimo veličinu koju optimizujemo kao funkciju jedne promenljive, odredimo njen domen, nađemo kritične tačke i uporedimo vrednosti na krajevima domena i u kritičnim tačkama.",
          formula: "max/min f(x) na D: ispitaj f′ i rubove domena",
        },
      ],
      examples: [
        {
          problem: "Ispitati monotoniju i lokalne ekstreme funkcije f(x) = x³ − 3x.",
          steps: [
            { work: "f′(x) = 3x² − 3 = 3(x − 1)(x + 1).", note: "Izvod je kvadratna funkcija." },
            { work: "f′(x) = 0 za x = −1 i x = 1, pa su to kritične tačke.", note: "Nule izvoda." },
            {
              work: "Za x < −1 je f′ > 0; za −1 < x < 1 je f′ < 0; za x > 1 je f′ > 0.",
              note: "Znak izvoda po intervalima.",
            },
            { work: "f raste na (−∞, −1) i (1, ∞), a opada na (−1, 1).", note: "Monotonija iz znaka prvog izvoda." },
            {
              work: "U x = −1 je f′ prešao sa + na − pa je lokalni maksimum f(−1) = 2; u x = 1 je prešao sa − na + pa je lokalni minimum f(1) = −2.",
              note: "Provera: f″(x) = 6x, f″(−1) = −6 < 0, f″(1) = 6 > 0.",
            },
          ],
          answer: "Raste na (−∞, −1) ∪ (1, ∞), opada na (−1, 1); lokalni maksimum je 2 u x = −1, a lokalni minimum −2 u x = 1.",
        },
        {
          problem: "Pravougaoni prostor ograđuje se žicom dužine 40 m uz reku, tako da reka čini jednu stranu, a žica preostale tri strane. Koje dimenzije daju najveću površinu?",
          steps: [
            {
              work: "Neka su stranice okomite na reku dužine x, a stranica paralelna reci dužine y = 40 − 2x.",
              note: "Žica pokriva dve stranice x i jednu stranicu y.",
            },
            {
              work: "Površina je P(x) = x·y = x(40 − 2x) = 40x − 2x², za 0 < x < 20.",
              note: "Površina kao funkcija jedne promenljive.",
            },
            { work: "P′(x) = 40 − 4x = 0 ⇒ x = 10.", note: "Kritična tačka." },
            {
              work: "P″(x) = −4 < 0, pa je x = 10 tačka lokalnog maksimuma; tada je y = 40 − 20 = 20.",
              note: "Drugi izvod potvrđuje maksimum.",
            },
            { work: "P(10) = 10·20 = 200 m².", note: "Najveća površina." },
          ],
          answer: "Stranice su 10 m i 20 m, a najveća površina iznosi 200 m².",
        },
        {
          problem: "Odrediti najmanju vrednost funkcije f(x) = x + 4/x za x > 0.",
          steps: [
            { work: "f′(x) = 1 − 4/x².", note: "Izvod zbira i stepena x⁻¹." },
            {
              work: "f′(x) = 0 ⇒ 1 = 4/x² ⇒ x² = 4 ⇒ x = 2 (jer je x > 0).",
              note: "Jedina kritična tačka u domenu.",
            },
            {
              work: "f″(x) = 8/x³, pa je f″(2) = 1 > 0, odakle je x = 2 tačka minimuma.",
              note: "Drugi izvod je pozitivan.",
            },
            { work: "f(2) = 2 + 4/2 = 2 + 2 = 4.", note: "Vrednost funkcije u minimumu." },
          ],
          answer: "Najmanja vrednost je 4 i postiže se za x = 2.",
        },
      ],
      watchOut: [
        "Kritična tačka ne mora biti ekstrem: za f(x) = x³ je f′(0) = 0, ali izvod ne menja znak pa u x = 0 nema ekstrema.",
        "Znak izvoda proveravaj na obe strane kritične tačke, a ne samo u samoj tački, gde je izvod jednak nuli.",
        "Kod optimizacije proveri domen i krajnje slučajeve: x = 10 u problemu sa žicom od 40 m daje y = 20, pa je 0 < 10 < 20 zaista dozvoljeno.",
      ],
      keyPoints: [
        "f′ > 0 na intervalu ⇒ funkcija raste; f′ < 0 ⇒ opada.",
        "Ekstrem je u kritičnoj tački u kojoj f′ menja znak.",
        "Ako je f′(c) = 0 i f″(c) > 0, c je minimum; ako je f″(c) < 0, c je maksimum.",
        "Optimizacija: funkcija jednog argumenta, domen, izvod, kritične tačke, provera.",
      ],
      quiz: [
        {
          prompt: "Za funkciju f(x) = x³ − 3x kolika je vrednost lokalnog minimuma?",
          answer: "-2",
          kind: "integer",
          explanation: "f′(x) = 3x² − 3 = 0 daje x = ±1. U x = 1 izvod prelazi sa − na + pa je lokalni minimum f(1) = 1 − 3 = −2.",
          steps: [
            "Reši f′(x) = 3x² − 3 = 0, pa je x = −1 ili x = 1.",
            "Proveri znak izvoda: u x = 1 prelazi sa − na +, pa je minimum f(1) = 1 − 3 = −2.",
          ],
        },
        {
          prompt: "Na kom intervalu funkcija f(x) = x² − 4x + 1 raste?",
          answer: "(2, ∞)",
          options: ["(−∞, 2)", "(−2, ∞)", "(2, ∞)", "(4, ∞)"],
          explanation: "f′(x) = 2x − 4, pa je f′(x) > 0 za x > 2. Funkcija raste na intervalu (2, ∞).",
          steps: [
            "Izračunaj izvod: f′(x) = 2x − 4.",
            "Reši nejednačinu 2x − 4 > 0: x > 2, pa funkcija raste na (2, ∞).",
          ],
        },
        {
          prompt: "Kolika je x-koordinata tačke lokalnog maksimuma funkcije f(x) = −x² + 6x − 1?",
          answer: "3",
          kind: "integer",
          explanation: "f′(x) = −2x + 6 = 0 daje x = 3. Pošto je f″(x) = −2 < 0, u x = 3 je lokalni maksimum.",
          steps: [
            "Reši f′(x) = −2x + 6 = 0: x = 3.",
            "Proveri f″(x) = −2 < 0, pa je u x = 3 lokalni maksimum.",
          ],
        },
        {
          prompt: "Za funkciju f(x) = x³ u tački x = 0 važi...",
          answer: "nije ekstrem",
          options: ["lokalni minimum", "lokalni maksimum", "nije ekstrem", "prekid"],
          explanation: "f′(x) = 3x² ≥ 0, pa je izvod nula u 0 ali ne menja znak — funkcija svuda raste, pa u x = 0 nema ekstrema.",
          steps: [
            "Izračunaj f′(x) = 3x², pa je f′(0) = 0.",
            "Izvod je nenegativan sa obe strane nule, pa se znak ne menja i ekstrema nema.",
          ],
        },
        {
          prompt: "Zbir dva nenegativna broja je 14. Koliki je najveći mogući proizvod?",
          answer: "49",
          kind: "integer",
          explanation: "Brojevi su x i 14 − x, a proizvod P(x) = x(14 − x) = 14x − x². Iz P′(x) = 14 − 2x = 0 sledi x = 7, pa je P(7) = 7·7 = 49.",
          steps: [
            "Zapiši P(x) = x(14 − x) = 14x − x².",
            "Reši P′(x) = 14 − 2x = 0: x = 7; P″(x) = −2 < 0 pa je to maksimum.",
            "Izračunaj P(7) = 7·7 = 49.",
          ],
        },
      ],
    },
    {
      slug: "lopitalovo-pravilo",
      unitId: "s3-izvod",
      title: "Lopitalovo pravilo",
      summary: "Naučićeš Lopitalovo pravilo za neodređene oblike 0/0 i ∞/∞ i kako da svedeš ostale neodređene oblike na ta dva oblika.",
      plainTalk:
        "Kada granica funkcije dovodi do oblika 0/0 ili ∞/∞, umesto dugih algebarskih transformacija možemo da iskoristimo izvode: Lopitalovo pravilo kaže da je granica količnika f/g jednaka granici količnika izvoda f′/g′, pod uslovom da taj drugi limes postoji. Pravilo se može primeniti više puta, ali samo dok dobijamo neodređene oblike 0/0 ili ∞/∞. Ostale oblike kao što su 0·∞, ∞ − ∞, 1^∞, 0⁰ i ∞⁰ prvo transformišemo u pogodan oblik.",
      why: "Lopitalovo pravilo znatno ubrzava računanje granica u analizi i često je najbrži put do tačnog rešenja na ispitima i prijemnim zadacima.",
      uses: [
        "Brzo računanje granica oblika 0/0 i ∞/∞",
        "Izračunavanje limesa eksponencijalnih i logaritamskih izraza",
        "Određivanje asimptota i ponašanja funkcija u beskonačnosti",
      ],
      notes: [
        {
          title: "Osnovni oblik pravila",
          text: "Ako f(x) i g(x) teže ka 0 ili ka ±∞ kada x → a, i ako je g′(x) ≠ 0 blizu a, tada je granica količnika f/g jednaka granici količnika izvoda, kada ta granica postoji.",
          formula: "lim [[f(x)/g(x)]] = lim [[f′(x)/g′(x)]] za [[0/0]] ili [[∞/∞]]",
        },
        {
          title: "Uslovi primene",
          text: "Pravilo se primenjuje samo na neodređene oblike 0/0 i ∞/∞ i zahteva da su f i g diferencijabilne u okolini tačke a, osim možda u a, i da je g′(x) ≠ 0 u toj okolini. Pre svake primene proverimo oblik.",
          formula: "oblik mora biti [[0/0]] ili [[∞/∞]] · g′(x) ≠ 0",
        },
        {
          title: "Oblik 0 · ∞",
          text: "Proizvod f·g koji daje 0·∞ prepisujemo kao količnik f/(1/g) ili g/(1/f), čime dobijamo oblik 0/0 ili ∞/∞. Često je lakše onu funkciju koja je jednostavnija za izvod prebaciti u imenilac.",
          formula: "f·g = [[f/1/g]] → oblik [[0/0]]",
        },
        {
          title: "Oblik ∞ − ∞",
          text: "Razliku dva izraza koji oba teže ka +∞ svedemo na zajednički imenilac ili racionalizacijom, pa dobijeni količnik ima oblik 0/0 ili ∞/∞ na koji primenimo pravilo.",
        },
        {
          title: "Oblici 1^∞, 0⁰ i ∞⁰",
          text: "Kod stepena y = f(x)^g(x) najpre logaritmujemo: ln y = g(x)·ln f(x), izračunamo granicu L = lim ln y, a zatim je granica polaznog izraza e^L.",
          formula: "y = fᵍ ⇒ ln y = g·ln f · lim y = e^L (L = lim ln y)",
        },
      ],
      examples: [
        {
          problem: "Izračunati limₓ→₀ (sin x)/x.",
          steps: [
            {
              work: "Za x → 0 i brojilac sin x → 0 i imenilac x → 0, pa imamo oblik 0/0.",
              note: "Proveravamo oblik pre primene pravila.",
            },
            {
              work: "limₓ→₀ sin x/x = limₓ→₀ (sin x)′/(x)′ = limₓ→₀ cos x/1.",
              note: "Lopitalovo pravilo.",
            },
            { work: "= cos 0 = 1.", note: "Funkcija cos x je neprekidna u 0." },
          ],
          answer: "limₓ→₀ (sin x)/x = 1.",
        },
        {
          problem: "Izračunati limₓ→∞ (ln x)/x.",
          steps: [
            {
              work: "Kada x → ∞, i ln x → ∞ i x → ∞, pa je oblik ∞/∞.",
              note: "Neodređen oblik ∞/∞.",
            },
            {
              work: "limₓ→∞ (ln x)/x = limₓ→∞ (1/x)/1.",
              note: "Izvod brojioca je 1/x, izvod imenioca je 1.",
            },
            { work: "= limₓ→∞ 1/x = 0.", note: "Stepen u imeniocu raste brže od logaritma." },
          ],
          answer: "limₓ→∞ (ln x)/x = 0.",
        },
        {
          problem: "Izračunati limₓ→₀⁺ x·ln x.",
          steps: [
            {
              work: "Kada x → 0⁺, x → 0, a ln x → −∞, pa je oblik 0·(−∞), koji je neodređen.",
              note: "Proizvod nule i beskonačnosti nije određen.",
            },
            { work: "Prepišimo x·ln x = (ln x)/(1/x).", note: "Sada je oblik −∞/∞." },
            {
              work: "limₓ→₀⁺ (ln x)/(1/x) = limₓ→₀⁺ (1/x)/(−1/x²) = limₓ→₀⁺ (−x).",
              note: "Lopitalovo pravilo: izvod ln x je 1/x, izvod x⁻¹ je −x⁻².",
            },
            { work: "Kada x → 0⁺, −x → 0, pa je granica 0.", note: "Konačan rezultat." },
          ],
          answer: "limₓ→₀⁺ x·ln x = 0.",
        },
        {
          problem: "Izračunati limₓ→₀ (eˣ − 1 − x)/x².",
          steps: [
            {
              work: "Za x → 0: e⁰ − 1 − 0 = 0 i x² → 0, pa je oblik 0/0.",
              note: "Prva provera oblika.",
            },
            {
              work: "Primenimo Lopitalovo pravilo: limₓ→₀ (eˣ − 1)/(2x).",
              note: "Izvod brojioca je eˣ − 1, izvod imenioca 2x.",
            },
            {
              work: "Za x → 0 ponovo dobijamo 0/0, pa primenimo pravilo još jednom: limₓ→₀ eˣ/2.",
              note: "Druga primena pravila.",
            },
            { work: "= e⁰/2 = 1/2.", note: "Konačan rezultat." },
          ],
          answer: "limₓ→₀ (eˣ − 1 − x)/x² = 1/2.",
        },
      ],
      watchOut: [
        "Pre primene Lopitalovog pravila obavezno proveri oblik: na količnik oblika 1/0 ili ∞/1 pravilo se ne primenjuje jer takva granica nije neodređena.",
        "Kod oblika 0·∞ ne primenjuj pravilo direktno na proizvod, već ga prepiši kao količnik, na primer x·ln x = (ln x)/(1/x).",
        "Ako posle diferenciranja brojioca i imenioca granica ne postoji, to ne znači da polazna granica ne postoji; Lopitalovo pravilo daje dovoljan, ali ne i neophodan uslov.",
      ],
      keyPoints: [
        "Lopital: lim f/g = lim f′/g′ za oblike 0/0 i ∞/∞.",
        "Pre svake primene proveri da li je oblik zaista neodređen.",
        "0·∞ i ∞−∞ svedi na količnik; 1^∞, 0⁰, ∞⁰ logaritmuj.",
        "Pravilo može da se primeni više puta zaredom.",
      ],
      quiz: [
        {
          prompt: "Koliko je limₓ→₀ (e²ˣ − 1)/x?",
          answer: "2",
          kind: "integer",
          explanation: "Oblik je 0/0; po Lopitalovom pravilu limₓ→₀ (e²ˣ − 1)/x = limₓ→₀ 2e²ˣ/1 = 2.",
          steps: [
            "Proveri oblik: e⁰ − 1 = 0 i x → 0, pa je 0/0.",
            "Izvod brojioca je 2e²ˣ, izvod imenioca 1, pa je granica 2e⁰ = 2.",
          ],
        },
        {
          prompt: "Koliko je limₓ→∞ (ln x)/√x?",
          answer: "0",
          options: ["1", "2", "∞", "0"],
          explanation: "Oblik je ∞/∞. Izvodi su (ln x)′ = 1/x i (√x)′ = 1/(2√x), pa je količnik (1/x)·2√x = 2/√x → 0.",
          steps: [
            "Primeni Lopitalovo pravilo: lim (1/x)/(1/(2√x)).",
            "Sredi količnik: (1/x)·2√x = 2/√x, što teži 0 kada x → ∞.",
          ],
        },
        {
          prompt: "Koliko je limₓ→₀ (sin x − x)/x³? Odgovor napiši kao redukovan razlomak.",
          answer: "-1/6",
          kind: "fraction",
          explanation: "Oblik 0/0. Prva primena daje (cos x − 1)/(3x²), druga −sin x/(6x), a treća −cos x/6 → −1/6.",
          steps: [
            "Prvo Lopital: (cos x − 1)/(3x²), ponovo oblik 0/0.",
            "Drugo Lopital: (−sin x)/(6x), pa treće: (−cos x)/6 → −1/6.",
          ],
        },
        {
          prompt: "Koliko je limₓ→₀ (1 + x)^(1/x)?",
          answer: "e",
          options: ["1", "e", "0", "∞"],
          explanation: "Oblik je 1^∞. Logaritmovanjem: ln y = ln(1 + x)/x → 1 (Lopital: (1/(1 + x))/1 → 1), pa je lim y = e¹ = e.",
          steps: [
            "Neka je y = (1 + x)^(1/x); tada je ln y = ln(1 + x)/x.",
            "Lopital za ln(1 + x)/x: (1/(1 + x))/1 → 1, pa ln y → 1.",
            "Zato y → e¹ = e.",
          ],
        },
        {
          prompt: "Na koji od navedenih oblika se Lopitalovo pravilo može direktno primeniti?",
          answer: "0/0",
          options: ["0 · ∞", "1^∞", "0/0", "∞ − ∞"],
          explanation: "Lopitalovo pravilo direktno važi za količnike oblika 0/0 i ∞/∞; ostale oblike prvo moramo transformisati.",
          steps: [
            "Pravilo je namenjeno količnicima f/g sa neodređenim oblicima 0/0 ili ∞/∞.",
            "Oblici 0·∞, 1^∞ i ∞−∞ nisu količnici tih tipova, pa se prvo svode na pogodan oblik.",
          ],
        },
      ],
    },
    {
      slug: "algebarski-oblik-i-operacije",
      unitId: "s3-kompleksni",
      title: "Algebarski oblik i operacije",
      summary: "Naučićeš šta je kompleksan broj, kako se zapisuje u algebarskom obliku i kako se sabira, oduzima, množi i stepenuje.",
      plainTalk:
        "Kompleksni brojevi proširuju realne brojeve tako što uvode imaginarnu jedinicu i za koju važi i² = −1. Svaki kompleksan broj zapisujemo u algebarskom obliku z = a + bi, gde su a i b realni brojevi — a je realni, a b imaginarni deo. Sa kompleksnim brojevima računamo kao sa binomima, samo što svako i² zamenimo sa −1; stepeni jedinice i se ponavljaju u ciklusu dužine 4.",
      why: "Kompleksni brojevi omogućavaju da rešimo jednačine koje nemaju realna rešenja, kao što je x² + 1 = 0, i osnova su za trigonometriju, elektrotehniku i obradu signala.",
      uses: [
        "Rešavanje kvadratnih jednačina sa negativnom diskriminantom",
        "Računanje sa naizmeničnim strujama i impedansom u elektrotehnici",
        "Osnova za rad sa kompleksnim ravnima i analitičkim funkcijama",
      ],
      notes: [
        {
          title: "Skup ℂ",
          text: "Kompleksni broj zapisujemo u algebarskom obliku z = a + bi, gde su a i b realni brojevi, a i imaginarna jedinica za koju važi i² = −1. Broj a je realni, a b imaginarni deo broja z.",
          formula: "z = a + b·i, a, b ∈ ℝ, i² = −1",
        },
        {
          title: "Jednakost",
          text: "Dva kompleksna broja su jednaka ako i samo ako su im jednaki i realni i imaginarni delovi. Zato iz jedne kompleksne jednakosti dobijamo dve realne jednačine.",
          formula: "a + b·i = c + d·i ⇔ a = c ∧ b = d",
        },
        {
          title: "Sabiranje i oduzimanje",
          text: "Kompleksne brojeve sabiramo i oduzimamo tako što odvojeno saberemo, odnosno oduzmemo realne delove i imaginarne delove.",
          formula: "(a + b·i) ± (c + d·i) = (a ± c) + (b ± d)·i",
        },
        {
          title: "Množenje",
          text: "Kompleksne brojeve množimo kao binome, raspodeljujući svaki član prvog na svaki član drugog, pri čemu svaki i² zamenjujemo sa −1.",
          formula: "(a + b·i)(c + d·i) = (a·c − b·d) + (a·d + b·c)·i",
        },
        {
          title: "Stepeni jedinice i",
          text: "Stepeni broja i ponavljaju se u ciklusu dužine 4: i¹ = i, i² = −1, i³ = −i, i⁴ = 1. Za stepen iⁿ podelimo n sa 4 i iskoristimo dobijeni ostatak.",
          formula: "i¹ = i · i² = −1 · i³ = −i · i⁴ = 1 · iⁿ⁺⁴ = iⁿ",
        },
      ],
      examples: [
        {
          problem: "Dati su kompleksni brojevi z₁ = 4 − 3i i z₂ = −2 + 5i. Izračunati z₁ + z₂, z₁ − z₂ i z₁·z₂.",
          steps: [
            { work: "z₁ + z₂ = (4 − 2) + (−3 + 5)i = 2 + 2i.", note: "Saberemo realne i imaginarne delove." },
            { work: "z₁ − z₂ = (4 − (−2)) + (−3 − 5)i = 6 − 8i.", note: "Oduzmemo realne i imaginarne delove." },
            {
              work: "z₁·z₂ = (4 − 3i)(−2 + 5i) = −8 + 20i + 6i − 15i².",
              note: "Množimo kao binome.",
            },
            { work: "= −8 + 26i + 15 = 7 + 26i.", note: "Zamenimo i² = −1, pa je −15i² = 15." },
          ],
          answer: "z₁ + z₂ = 2 + 2i, z₁ − z₂ = 6 − 8i, z₁·z₂ = 7 + 26i.",
        },
        {
          problem: "Izračunati (2 + i)³.",
          steps: [
            { work: "(2 + i)² = 4 + 4i + i² = 4 + 4i − 1 = 3 + 4i.", note: "Prvo kvadriramo binom." },
            {
              work: "(2 + i)³ = (3 + 4i)(2 + i) = 6 + 3i + 8i + 4i².",
              note: "Pomnožimo rezultat sa (2 + i).",
            },
            { work: "= 6 + 11i − 4 = 2 + 11i.", note: "Zamenimo i² = −1." },
          ],
          answer: "(2 + i)³ = 2 + 11i.",
        },
        {
          problem: "Izračunati i²⁰²⁶ i i⁷⁵.",
          steps: [
            { work: "2026 = 4·506 + 2, pa je i²⁰²⁶ = i² = −1.", note: "Delimo eksponent sa 4 i gledamo ostatak." },
            { work: "75 = 4·18 + 3, pa je i⁷⁵ = i³ = −i.", note: "Ostatak 3 odgovara stepenu i³." },
          ],
          answer: "i²⁰²⁶ = −1, i⁷⁵ = −i.",
        },
      ],
      watchOut: [
        "Ne zaboravi da je i² = −1, a ne +1: u proizvodu (4 − 3i)(−2 + 5i) član −15i² postaje +15.",
        "Kompleksni brojevi se ne mogu porediti po veličini: za razliku od realnih, za njih ne važi uređenje, pa nejednakost z₁ < z₂ nema smisla.",
        "Kod stepena jedinice i gledaj eksponent po modulu 4, a ne po modulu 2: i⁴ = 1, a i² = −1.",
      ],
      keyPoints: [
        "z = a + bi, gde je a realni, b imaginarni deo i važi i² = −1.",
        "a + bi = c + di ⇔ a = c i b = d.",
        "Množenje: kao binomi, uz i² = −1.",
        "Stepeni: i¹ = i, i² = −1, i³ = −i, i⁴ = 1, perioda je 4.",
      ],
      quiz: [
        {
          prompt: "Ako je a + 3i = 5 − bi, koliko je a + b?",
          answer: "2",
          kind: "integer",
          explanation: "Iz jednakosti kompleksnih brojeva: a = 5 i 3 = −b, pa je b = −3. Zato je a + b = 5 + (−3) = 2.",
          steps: [
            "Izjednači realne delove: a = 5.",
            "Izjednači imaginarne delove: 3 = −b, pa je b = −3 i a + b = 2.",
          ],
        },
        {
          prompt: "Koliko je (2 + 3i)(1 − i)?",
          answer: "5 + i",
          options: ["5 − i", "−1 + 5i", "5 + i", "−1 + i"],
          explanation: "(2 + 3i)(1 − i) = 2 − 2i + 3i − 3i² = 2 + i + 3 = 5 + i.",
          steps: [
            "Pomnoži kao binome: 2 − 2i + 3i − 3i².",
            "Zameni i² = −1: 2 + i + 3 = 5 + i.",
          ],
        },
        {
          prompt: "Koliko je realni deo broja (3 − 2i)²?",
          answer: "5",
          kind: "integer",
          explanation: "(3 − 2i)² = 9 − 12i + 4i² = 9 − 12i − 4 = 5 − 12i, pa je realni deo 5.",
          steps: [
            "Kvadriraj binom: 9 − 12i + 4i².",
            "Zameni i² = −1: 5 − 12i; realni deo je 5.",
          ],
        },
        {
          prompt: "Koliko je i³ + i⁴ + i⁵?",
          answer: "1",
          options: ["−1", "i", "1", "−i"],
          explanation: "i³ = −i, i⁴ = 1, i⁵ = i, pa je zbir −i + 1 + i = 1.",
          steps: ["Izračunaj stepene: i³ = −i, i⁴ = 1, i⁵ = i.", "Saberi: −i + 1 + i = 1."],
        },
        {
          prompt: "Kada su dva kompleksna broja a + bi i c + di jednaka?",
          answer: "a = c i b = d",
          options: ["a = d i b = c", "a·c = b·d", "a + b = c + d", "a = c i b = d"],
          explanation: "Dva kompleksna broja su jednaka ako i samo ako su im jednaki realni delovi i imaginarni delovi: a = c i b = d.",
          steps: ["Uporedi realne delove: a = c.", "Uporedi imaginarne delove: b = d."],
        },
      ],
    },
    {
      slug: "konjugovano-kompleksni-brojevi-i-moduo",
      unitId: "s3-kompleksni",
      title: "Konjugovano kompleksni brojevi i moduo",
      summary: "Naučićeš konjugat i moduo kompleksnog broja, njihove osobine i kako se njima koristi pri deljenju kompleksnih brojeva.",
      plainTalk:
        "Konjugat broja z = a + bi je broj z̄ = a − bi: u kompleksnoj ravni to je odraz preko realne ose. Moduo |z| = √(a² + b²) je rastojanje tačke (a, b) od koordinatnog početka, pa je uvek nenegativan realan broj. Najvažnija veza je z·z̄ = |z|² = a² + b², koja nam omogućava da deljenje kompleksnih brojeva svedemo na množenje brojiocem i imeniocem konjugatom imenioca.",
      why: "Pomoću konjugata i modula deljenje kompleksnih brojeva postaje rutinski postupak, a moduo se koristi za merenje rastojanja i amplitude u geometriji i elektrotehnici.",
      uses: [
        "Deljenje kompleksnih brojeva i sređivanje količnika",
        "Računanje rastojanja između tačaka u kompleksnoj ravni",
        "Određivanje amplitude i modula signala u elektrotehnici",
      ],
      notes: [
        {
          title: "Konjugovani broj",
          text: "Konjugat kompleksnog broja z = a + bi je broj z̄ = a − bi; u kompleksnoj ravni tačke z i z̄ simetrične su u odnosu na realnu osu.",
          formula: "z = a + b·i ⇒ z̄ = a − b·i",
        },
        {
          title: "Svojstva konjugacije",
          text: "Zbir broja i njegovog konjugata je realan i jednak dvostrukom realnom delu, a njihov proizvod je realan i jednak a² + b². Konjugacija je saglasna sa sabiranjem, množenjem i deljenjem.",
          formula: "z + z̄ = 2a · z − z̄ = 2b·i · z·z̄ = a² + b²",
        },
        {
          title: "Moduo",
          text: "Moduo kompleksnog broja z = a + bi je rastojanje tačke (a, b) od koordinatnog početka. Moduo je nenegativan realan broj i važi |z|² = z·z̄.",
          formula: "|z| = √(a² + b²) · |z|² = z·z̄",
        },
        {
          title: "Deljenje",
          text: "Količnik z₁/z₂ dobijamo tako što brojilac i imenilac pomnožimo konjugatom imenioca; imenilac tada postaje |z₂|², realan i pozitivan broj.",
          formula: "[[z₁/z₂]] = [[z₁·z̄₂/z₂·z̄₂]] = [[z₁·z̄₂/|z₂|²]] (z₂ ≠ 0)",
        },
        {
          title: "Osobine modula",
          text: "Moduo proizvoda jednak je proizvodu modula, moduo količnika količniku modula, a moduo konjugata jednak je modulu polaznog broja. Rastojanje između tačaka z₁ i z₂ je |z₁ − z₂|.",
          formula: "|z₁·z₂| = |z₁|·|z₂| · |[[z₁/z₂]]| = [[|z₁|/|z₂|]] · |z̄| = |z|",
        },
      ],
      examples: [
        {
          problem: "Za kompleksan broj z = 3 − 4i odrediti konjugat, moduo i proizvod z·z̄.",
          steps: [
            { work: "z̄ = 3 + 4i.", note: "Zamenimo znak imaginarnog dela." },
            {
              work: "|z| = √(3² + (−4)²) = √(9 + 16) = √25 = 5.",
              note: "Rastojanje tačke (3, −4) od koordinatnog početka.",
            },
            {
              work: "z·z̄ = (3 − 4i)(3 + 4i) = 3² + 4² = 9 + 16 = 25.",
              note: "Proizvod je |z|² = 5² = 25.",
            },
          ],
          answer: "z̄ = 3 + 4i, |z| = 5, z·z̄ = 25.",
        },
        {
          problem: "Izračunati (5 + i)/(2 − 3i) u algebarskom obliku.",
          steps: [
            {
              work: "Pomnožimo brojilac i imenilac konjugatom imenioca 2 + 3i.",
              note: "Konjugat imenioca je 2 + 3i.",
            },
            {
              work: "Brojilac: (5 + i)(2 + 3i) = 10 + 15i + 2i + 3i² = 10 + 17i − 3 = 7 + 17i.",
              note: "Množenje kao binomi.",
            },
            {
              work: "Imenilac: (2 − 3i)(2 + 3i) = 2² + 3² = 4 + 9 = 13.",
              note: "Proizvod je |2 − 3i|².",
            },
            {
              work: "Količnik je (7 + 17i)/13 = 7/13 + (17/13)i.",
              note: "Podelimo realni i imaginarni deo sa 13.",
            },
          ],
          answer: "(5 + i)/(2 − 3i) = 7/13 + (17/13)i.",
        },
        {
          problem: "Rešiti jednačinu z + 2z̄ = 6 − 3i u skupu ℂ.",
          steps: [
            { work: "Neka je z = a + bi; tada je z̄ = a − bi.", note: "Algebarski oblik nepoznatog broja." },
            { work: "(a + bi) + 2(a − bi) = 3a − bi.", note: "Sredimo levu stranu." },
            {
              work: "3a − bi = 6 − 3i ⇒ 3a = 6 i −b = −3.",
              note: "Izjednačimo realne i imaginarne delove.",
            },
            { work: "a = 2, b = 3, pa je z = 2 + 3i.", note: "Provera: (2 + 3i) + 2(2 − 3i) = 6 − 3i." },
          ],
          answer: "z = 2 + 3i.",
        },
      ],
      watchOut: [
        "Kod deljenja konjugatom množi i brojilac i imenilac: ako se promeni samo imenilac, vrednost količnika nije očuvana.",
        "Moduo nije kvadrat modula: |3 − 4i| = 5, a |3 − 4i|² = 25; pazi šta se tačno traži u zadatku.",
        "Konjugat menja samo znak imaginarnog dela: konjugat broja 3 − 4i je 3 + 4i, a ne −3 + 4i.",
      ],
      keyPoints: [
        "Konjugat: z̄ = a − bi; važi z·z̄ = a² + b².",
        "Moduo: |z| = √(a² + b²) ≥ 0 i |z|² = z·z̄.",
        "Deljenje: z₁/z₂ = (z₁·z̄₂)/|z₂|².",
        "|z₁z₂| = |z₁||z₂|, |z₁/z₂| = |z₁|/|z₂|, |z̄| = |z|.",
      ],
      quiz: [
        {
          prompt: "Koliko je moduo broja z = 6 − 8i?",
          answer: "10",
          kind: "integer",
          explanation: "|z| = √(6² + (−8)²) = √(36 + 64) = √100 = 10.",
          steps: ["Kvadriraj delove: 6² = 36 i (−8)² = 64.", "Saberi i koreni: √(36 + 64) = √100 = 10."],
        },
        {
          prompt: "Koliko je (1 + 2i)(1 − 2i)?",
          answer: "5",
          options: ["3", "−3", "5", "1 + 4i"],
          explanation: "(1 + 2i)(1 − 2i) = 1² + 2² = 1 + 4 = 5, jer je proizvod broja i njegovog konjugata jednak modulu na kvadrat.",
          steps: ["Prepoznaj proizvod z·z̄ za z = 1 + 2i.", "Izračunaj 1² + 2² = 5."],
        },
        {
          prompt: "Koliko je (2 + i)/(1 − i)?",
          answer: "1/2 + 3/2 i",
          options: ["3/2 + 1/2 i", "1/2 + 3/2 i", "1 + 3i", "3 − i"],
          explanation: "Pomnoži brojilac i imenilac sa 1 + i: (2 + i)(1 + i)/((1 − i)(1 + i)) = (2 + 2i + i + i²)/2 = (1 + 3i)/2 = 1/2 + 3/2 i.",
          steps: [
            "Brojilac: (2 + i)(1 + i) = 2 + 2i + i + i² = 1 + 3i.",
            "Imenilac: (1 − i)(1 + i) = 1 + 1 = 2.",
            "Podeli: (1 + 3i)/2 = 1/2 + 3/2 i.",
          ],
        },
        {
          prompt: "Koliko je imaginarni deo broja 1/(2 + 2i)? Odgovor napiši kao redukovan razlomak.",
          answer: "-1/4",
          kind: "fraction",
          explanation: "1/(2 + 2i) = (2 − 2i)/((2 + 2i)(2 − 2i)) = (2 − 2i)/(4 + 4) = (2 − 2i)/8 = 1/4 − 1/4 i, pa je imaginarni deo −1/4.",
          steps: [
            "Pomnoži brojilac i imenilac konjugatom 2 − 2i: (2 − 2i)/(4 + 4).",
            "Sredi: (2 − 2i)/8 = 1/4 − 1/4 i.",
            "Pročitaj imaginarni deo: −1/4.",
          ],
        },
        {
          prompt: "Kompleksan broj z je realan ako i samo ako...",
          answer: "z = z̄",
          options: ["z = −z̄", "z·z̄ = 0", "z = z̄", "|z| = 1"],
          explanation: "Ako je z = a + bi, tada je z = z̄ ⇔ a + bi = a − bi ⇔ 2bi = 0 ⇔ b = 0, pa je z realan.",
          steps: [
            "Uvrsti z = a + bi i z̄ = a − bi.",
            "Jednakost važi akko je b = 0, što znači da je z realan broj.",
          ],
        },
      ],
    },
    {
      slug: "trigonometrijski-oblik-i-moavrova-formula",
      unitId: "s3-kompleksni",
      title: "Trigonometrijski oblik i Moavrova formula",
      summary: "Naučićeš kako se kompleksan broj zapisuje preko modula i argumenta, kako se množi u tom obliku i primenićeš Moavrovu formulu.",
      plainTalk:
        "Svaki kompleksan broj z = a + bi možemo da predstavimo tačkom u kompleksnoj ravni; moduo r je njeno rastojanje od koordinatnog početka, a argument φ je ugao koji duž od početka do tačke zaklapa sa pozitivnim delom realne ose. Tako dobijamo trigonometrijski oblik z = r(cos φ + i sin φ). U tom obliku množenje i stepenovanje postaju jednostavni: moduli se množe, a uglovi sabiraju, što je sadržaj Moavrove formule zⁿ = rⁿ(cos nφ + i sin nφ).",
      why: "Trigonometrijski oblik i Moavrova formula omogućavaju brzo stepenovanje kompleksnih brojeva i korenovanje, a ključni su u trigonometriji, obradi signala i teoriji naizmeničnih struja.",
      uses: [
        "Stepenovanje kompleksnih brojeva velikim eksponentima pomoću Moavrove formule",
        "Rešavanje trigonometrijskih jednačina i izračunavanje zbira nizova",
        "Predstavljanje rotacija i oscilacija u geometrici i elektrotehnici",
      ],
      notes: [
        {
          title: "Moduo i argument",
          text: "Za z = a + bi ≠ 0 moduo je r = √(a² + b²), a argument φ je ugao takav da je a = r cos φ i b = r sin φ; tangens argumenta je b/a uz pravilan izbor kvadranta.",
          formula: "r = √(a² + b²) · tg φ = [[b/a]] (uz znak kvadranta)",
        },
        {
          title: "Trigonometrijski oblik",
          text: "Kompleksan broj zapisujemo kao z = r(cos φ + i sin φ), gde je r njegov moduo, a φ argument. Na primer, 1 + i = √2(cos π/4 + i sin π/4).",
          formula: "z = r(cos φ + i·sin φ), r = |z|",
        },
        {
          title: "Množenje i deljenje",
          text: "Kod množenja kompleksnih brojeva u trigonometrijskom obliku moduli se množe, a argumenti sabiraju; kod deljenja moduli se dele, a argumenti oduzimaju.",
          formula: "z₁z₂ = r₁r₂(cos(φ₁ + φ₂) + i·sin(φ₁ + φ₂))",
        },
        {
          title: "Moavrova formula",
          text: "Za svaki prirodan broj n i kompleksan broj z = r(cos φ + i sin φ) važi da je zⁿ = rⁿ(cos nφ + i sin nφ). Formula se dokazuje indukcijom i važi i za negativne eksponente.",
          formula: "(r(cos φ + i·sin φ))ⁿ = rⁿ(cos nφ + i·sin nφ)",
        },
        {
          title: "Konjugat i recipročna vrednost",
          text: "U trigonometrijskom obliku konjugat menja znak argumenta, a recipročna vrednost menja i moduo i znak argumenta.",
          formula: "z̄ = r(cos φ − i·sin φ) · [[1/z]] = [[1/r]](cos(−φ) + i·sin(−φ))",
        },
      ],
      examples: [
        {
          problem: "Zapisati broj z = −1 + i√3 u trigonometrijskom obliku.",
          steps: [
            {
              work: "r = √((−1)² + (√3)²) = √(1 + 3) = √4 = 2.",
              note: "Moduo je rastojanje od koordinatnog početka.",
            },
            {
              work: "cos φ = −1/2, sin φ = √3/2; pošto je a < 0 i b > 0, ugao je u drugom kvadrantu, pa je φ = 2π/3.",
              note: "Odredimo argument iz znakova koordinata.",
            },
            { work: "z = 2(cos 2π/3 + i sin 2π/3).", note: "Trigonometrijski oblik." },
            {
              work: "Provera: 2·(−1/2) = −1 i 2·(√3/2) = √3.",
              note: "Razvijen oblik daje polazni broj.",
            },
          ],
          answer: "z = 2(cos 2π/3 + i sin 2π/3).",
        },
        {
          problem: "Pomoću Moavrove formule izračunati (1 + i)⁸.",
          steps: [
            {
              work: "1 + i = √2(cos π/4 + i sin π/4), pa je r = √2 i φ = π/4.",
              note: "Prvo pređemo u trigonometrijski oblik.",
            },
            {
              work: "(1 + i)⁸ = (√2)⁸(cos(8·π/4) + i sin(8·π/4)) = 16(cos 2π + i sin 2π).",
              note: "Primenimo Moavrovu formulu: (√2)⁸ = 2⁴ = 16.",
            },
            { work: "cos 2π = 1, sin 2π = 0, pa je rezultat 16·(1 + 0i) = 16.", note: "Ugao 2π odgovara punom krugu." },
            { work: "Provera preko (1 + i)² = 2i: (2i)⁴ = 16i⁴ = 16.", note: "Drugi način potvrđuje rezultat." },
          ],
          answer: "(1 + i)⁸ = 16.",
        },
        {
          problem: "Izračunati z₁·z₂ ako je z₁ = 2(cos 40° + i sin 40°) i z₂ = 3(cos 20° + i sin 20°), i rezultat zapisati u algebarskom obliku.",
          steps: [
            {
              work: "z₁·z₂ = 2·3 (cos(40° + 20°) + i sin(40° + 20°)) = 6(cos 60° + i sin 60°).",
              note: "Moduli se množe, argumenti sabiraju.",
            },
            { work: "cos 60° = 1/2, sin 60° = √3/2.", note: "Vrednosti trigonometrijskih funkcija za 60°." },
            { work: "z₁·z₂ = 6(1/2 + i·√3/2) = 3 + 3√3·i.", note: "Množenjem dobijamo algebarski oblik." },
          ],
          answer: "z₁·z₂ = 3 + 3√3·i.",
        },
      ],
      watchOut: [
        "Argument nije uvek arctg(b/a) bez razmišljanja: za z = −1 + i√3 tačka je u drugom kvadrantu pa je φ = 2π/3, a ne −π/3.",
        "U Moavrovoj formuli stepenuje se i moduo: (√2)⁸ = 16, a ne ostaje √2 ispred kosinusa i sinusa.",
        "Kod sabiranja kompleksnih brojeva trigonometrijski oblik nije pogodan: sabiranje se radi u algebarskom obliku, a trigonometrijski se množi i stepenuje.",
      ],
      keyPoints: [
        "z = r(cos φ + i sin φ), r = √(a² + b²), a = r cos φ, b = r sin φ.",
        "Množenje: moduli se množe, argumenti sabiraju.",
        "Moavrova formula: zⁿ = rⁿ(cos nφ + i sin nφ).",
        "Konjugat: z̄ = r(cos φ − i sin φ).",
      ],
      quiz: [
        {
          prompt: "Koliko je moduo broja z = −12 + 5i?",
          answer: "13",
          kind: "integer",
          explanation: "|z| = √((−12)² + 5²) = √(144 + 25) = √169 = 13.",
          steps: ["Kvadriraj delove: (−12)² = 144 i 5² = 25.", "Koreni zbir: √(144 + 25) = √169 = 13."],
        },
        {
          prompt: "Koji je argument (ugao) broja z = −1 + i?",
          answer: "3π/4",
          options: ["π/4", "−π/4", "3π/4", "5π/6"],
          explanation: "Za z = −1 + i je a = −1 < 0 i b = 1 > 0, pa je tačka u drugom kvadrantu; cos φ = −√2/2 i sin φ = √2/2 daju φ = 3π/4.",
          steps: [
            "Izračunaj r = √2, pa je cos φ = −√2/2 i sin φ = √2/2.",
            "Tačka je u drugom kvadrantu, pa je ugao φ = 3π/4.",
          ],
        },
        {
          prompt: "Koliko je (1 + i)⁴?",
          answer: "-4",
          kind: "integer",
          explanation: "1 + i = √2(cos π/4 + i sin π/4), pa je (1 + i)⁴ = (√2)⁴(cos π + i sin π) = 4·(−1) = −4.",
          steps: [
            "Pređi u trigonometrijski oblik: 1 + i = √2(cos π/4 + i sin π/4).",
            "Moavrova formula: (√2)⁴ = 4 i ugao 4·π/4 = π, pa je rezultat 4(cos π + i sin π) = −4.",
          ],
        },
        {
          prompt: "Koliko je (cos 30° + i sin 30°)⁶?",
          answer: "−1",
          options: ["1", "i", "−i", "−1"],
          explanation: "Moavrova formula: (cos 30° + i sin 30°)⁶ = cos 180° + i sin 180° = −1 + 0i = −1.",
          steps: [
            "Pomnoži ugao stepenom: 6·30° = 180°.",
            "Izračunaj cos 180° + i sin 180° = −1 + 0i = −1.",
          ],
        },
        {
          prompt: "Kako se množe dva kompleksna broja u trigonometrijskom obliku?",
          answer: "Moduli se pomnože, a argumenti se saberu.",
          options: [
            "Moduli se saberu, a argumenti se pomnože.",
            "Moduli se pomnože, a argumenti se saberu.",
            "Moduli se pomnože, a argumenti se pomnože.",
            "Moduli se saberu, a argumenti se saberu.",
          ],
          explanation: "Pri množenju u trigonometrijskom obliku moduli se množe, a argumenti sabiraju, što sledi iz adicionih formula za kosinus i sinus.",
          steps: [
            "Napiši z₁ = r₁(cos φ₁ + i sin φ₁) i z₂ = r₂(cos φ₂ + i sin φ₂).",
            "Množenjem i primenom adicionih formula dobija se moduo r₁r₂ i argument φ₁ + φ₂.",
          ],
        },
      ],
    },
    {
      slug: "korenovanje-kompleksnih-brojeva",
      unitId: "s3-kompleksni",
      title: "Korenovanje kompleksnih brojeva",
      summary: "Naučićeš kako se nalaze svi n-ti koreni kompleksnog broja, kako su raspoređeni u ravni i kako se rešavaju binomne jednačine.",
      plainTalk:
        "Koren n-tog stepena kompleksnog broja z je svaki broj w za koji važi wⁿ = z. Za razliku od realnih brojeva, svaki kompleksan broj različit od nule ima tačno n različitih n-tih korena. U trigonometrijskom obliku te korene dobijamo tako što moduo korenujemo, a argument delimo sa n i zatim dodajemo 2kπ/n za k = 0, 1, ..., n − 1; u kompleksnoj ravni oni obrazuju pravilan n-tougao na kružnici poluprečnika r^(1/n).",
      why: "Korenovanje kompleksnih brojeva omogućava da rešimo jednačine oblika zⁿ = w i kvadratne jednačine sa negativnom diskriminantom, a u daljem školovanju vodi ka osnovnoj teoremi algebre i primenama u inženjerstvu.",
      uses: [
        "Rešavanje jednačina oblika zⁿ = w i binomnih jednačina",
        "Rešavanje kvadratnih jednačina sa negativnom diskriminantom",
        "Određivanje korena jedinice i njihovih geometrijskih osobina",
      ],
      notes: [
        {
          title: "n-ti koren kompleksnog broja",
          text: "Broj w je n-ti koren broja z ako je wⁿ = z. Svaki kompleksan broj z ≠ 0 ima tačno n različitih n-tih korena; dobijamo ih tako što argument z podelimo sa n i dodajemo 2kπ/n za k = 0, 1, …, n − 1.",
          formula: "wₖ = r^(1/n)(cos [[φ + 2kπ/n]] + i·sin [[φ + 2kπ/n]]), k = 0, …, n − 1",
        },
        {
          title: "Koreni jedinice",
          text: "Koreni jednačine zⁿ = 1 leže na jediničnoj kružnici i obrazuju pravilan n-tougao. Za n = 3 to su 1, −1/2 + i√3/2 i −1/2 − i√3/2.",
          formula: "wₖ = cos [[2kπ/n]] + i·sin [[2kπ/n]]",
        },
        {
          title: "Raspored korena",
          text: "Svi n-ti koreni broja z = r(cos φ + i sin φ) imaju isti moduo r^(1/n), pa leže na kružnici poluprečnika r^(1/n), a susedni koreni zaklapaju ugao 2π/n.",
          formula: "|wₖ| = r^(1/n) · ∠(wₖ, wₖ₊₁) = [[2π/n]]",
        },
        {
          title: "Kvadratna jednačina sa negativnim D",
          text: "Ako je diskriminanta D = b² − 4ac negativna, rešenja kvadratne jednačine su konjugovano kompleksni brojevi x = (−b ± i√(−D))/(2a), jer je √(−k) = i√k za k > 0.",
          formula: "x = [[−b ± i√(−D)/2a]] (D < 0)",
        },
        {
          title: "Osnovna teorema algebre",
          text: "Svaki polinom stepena n ≥ 1 sa kompleksnim koeficijentima ima tačno n kompleksnih nula, računajući višestrukost. Zato se svaki takav polinom faktoriše na linearne činioce.",
          formula: "P(z) = aₙ(z − z₁)(z − z₂)···(z − zₙ)",
        },
      ],
      examples: [
        {
          problem: "Naći sve kubne korene broja −8.",
          steps: [
            { work: "−8 = 8(cos π + i sin π), pa je r = 8 i φ = π.", note: "Zapis u trigonometrijskom obliku." },
            {
              work: "r^(1/3) = 8^(1/3) = 2, a argumenti su (π + 2kπ)/3 za k = 0, 1, 2.",
              note: "Formula za n-ti koren sa n = 3.",
            },
            {
              work: "k = 0: w₀ = 2(cos π/3 + i sin π/3) = 2(1/2 + i√3/2) = 1 + i√3.",
              note: "Prvi koren.",
            },
            { work: "k = 1: w₁ = 2(cos π + i sin π) = 2(−1 + 0i) = −2.", note: "Drugi koren." },
            {
              work: "k = 2: w₂ = 2(cos 5π/3 + i sin 5π/3) = 2(1/2 − i√3/2) = 1 − i√3.",
              note: "Treći koren; provera: (1 + i√3)³ = −8.",
            },
          ],
          answer: "Koreni su 1 + i√3, −2 i 1 − i√3.",
        },
        {
          problem: "Rešiti jednačinu x² + 2x + 5 = 0 u skupu ℂ.",
          steps: [
            {
              work: "Diskriminanta je D = 2² − 4·1·5 = 4 − 20 = −16 < 0.",
              note: "Negativna diskriminanta znači da nema realnih rešenja.",
            },
            { work: "√D = √(−16) = 4i.", note: "Koren negativnog broja je imaginaran." },
            { work: "x = (−2 ± 4i)/2 = −1 ± 2i.", note: "Formula za rešenja kvadratne jednačine." },
            {
              work: "Provera za x = −1 + 2i: (−1 + 2i)² + 2(−1 + 2i) + 5 = (−3 − 4i) + (−2 + 4i) + 5 = 0.",
              note: "(−1 + 2i)² = 1 − 4i − 4 = −3 − 4i.",
            },
          ],
          answer: "x₁ = −1 + 2i, x₂ = −1 − 2i.",
        },
        {
          problem: "Rešiti jednačinu z⁴ = 16 i opisati raspored rešenja u kompleksnoj ravni.",
          steps: [
            { work: "16 = 16(cos 0 + i sin 0), pa je r = 16 i φ = 0.", note: "Trigonometrijski oblik broja 16." },
            {
              work: "|w| = 16^(1/4) = 2, a argumenti su (0 + 2kπ)/4 = kπ/2 za k = 0, 1, 2, 3.",
              note: "Četiri korena na kružnici poluprečnika 2.",
            },
            {
              work: "w₀ = 2(cos 0 + i sin 0) = 2; w₁ = 2(cos π/2 + i sin π/2) = 2i.",
              note: "Prva dva korena.",
            },
            {
              work: "w₂ = 2(cos π + i sin π) = −2; w₃ = 2(cos 3π/2 + i sin 3π/2) = −2i.",
              note: "Druga dva korena.",
            },
            {
              work: "Rešenja 2, 2i, −2, −2i su temena kvadrata upisanog u kružnicu poluprečnika 2.",
              note: "Pravilan četvorougao (kvadrat).",
            },
          ],
          answer: "z = 2, 2i, −2 ili −2i; rešenja obrazuju kvadrat na kružnici poluprečnika 2.",
        },
      ],
      watchOut: [
        "Prilikom korenovanja ne uzimaj samo jedan koren: jednačina zⁿ = w (w ≠ 0) ima tačno n različitih kompleksnih rešenja, pa moraš navesti svih n.",
        "Kod kvadratne jednačine sa negativnim D ne piši √(−16) = −4, već √(−16) = 4i, jer je (4i)² = −16.",
        "Argument korena računaj po modulu 2π pre dodavanja 2kπ/n; za −8 = 8(cos π + i sin π) koristi φ = π, pa su uglovi korena π/3, π i 5π/3.",
      ],
      keyPoints: [
        "w je n-ti koren z akko je wⁿ = z; z ≠ 0 ima tačno n korena.",
        "wₖ = r^(1/n)(cos((φ + 2kπ)/n) + i sin((φ + 2kπ)/n)), k = 0, …, n − 1.",
        "Koreni leže na kružnici poluprečnika r^(1/n) i obrazuju pravilan n-tougao.",
        "Za D < 0 kvadratna jednačina ima konjugovano kompleksna rešenja x = (−b ± i√(−D))/(2a).",
      ],
      quiz: [
        {
          prompt: "Koliko različitih kompleksnih korena ima jednačina z⁵ = 1?",
          answer: "5",
          kind: "integer",
          explanation: "Jednačina z⁵ = 1 ima tačno 5 različitih kompleksnih korena — pet korena jedinice raspoređenih u temena pravilnog petougla na jediničnoj kružnici.",
          steps: [
            "Broj korena jednačine zⁿ = w (w ≠ 0) jednak je stepenu n.",
            "Za n = 5 postoji tačno 5 različitih rešenja.",
          ],
        },
        {
          prompt: "Rešenja jednačine z² = −9 u skupu ℂ su...",
          answer: "3i i −3i",
          options: ["3 i −3", "3i i −3i", "9i i −9i", "3i"],
          explanation: "Pošto je (3i)² = 9i² = −9 i (−3i)² = −9, rešenja su 3i i −3i.",
          steps: [
            "Napiši −9 = 9i², pa je z = ±√9·i.",
            "Dobija se z = 3i ili z = −3i; proveri: (3i)² = −9.",
          ],
        },
        {
          prompt: "Koliki je moduo svakog rešenja jednačine z³ = 8?",
          answer: "2",
          kind: "integer",
          explanation: "Ako je z³ = 8, tada je |z|³ = |8| = 8, pa je |z| = 8^(1/3) = 2. Sva tri korena imaju moduo 2.",
          steps: [
            "Primeni moduo na obe strane: |z³| = |z|³ = 8.",
            "Koreni: |z| = 2, pa svi koreni leže na kružnici poluprečnika 2.",
          ],
        },
        {
          prompt: "Rešenja jednačine x² + 2x + 2 = 0 su...",
          answer: "−1 + i i −1 − i",
          options: ["1 + i i 1 − i", "−2 + i i −2 − i", "−1 + i i −1 − i", "−1 + 2i i −1 − 2i"],
          explanation: "D = 2² − 4·1·2 = 4 − 8 = −4, pa je x = (−2 ± √(−4))/2 = (−2 ± 2i)/2 = −1 ± i.",
          steps: [
            "Izračunaj diskriminantu: D = 4 − 8 = −4.",
            "Koren diskriminante je 2i, pa je x = (−2 ± 2i)/2 = −1 ± i.",
          ],
        },
        {
          prompt: "Koliki ugao zaklapaju susedni koreni jednačine zⁿ = w (w ≠ 0) posmatrani iz koordinatnog početka?",
          answer: "2π/n",
          options: ["π/n", "2π/n", "π", "nπ"],
          explanation: "Argumenti susednih korena razlikuju se za 2π/n, pa oni obrazuju pravilan n-tougao i zaklapaju ugao 2π/n iz centra.",
          steps: [
            "Argumenti korena su (φ + 2kπ)/n za k = 0, 1, …, n − 1.",
            "Razlika između susednih argumenata je 2π/n.",
          ],
        },
      ],
    },
    {
      slug: "kruznica-i-elipsa",
      unitId: "s3-konusni-preseci",
      title: "Kružnica i elipsa",
      summary: "Naučićeš jednačine kružnice i elipse, kako se iz njih čitaju centar, poluose, žiže i ekscentricitet i kako se dopunjuje do kvadrata.",
      plainTalk:
        "Kružnica je skup tačaka koje su jednako udaljene od jedne tačke — centra; njena jednačina (x − p)² + (y − q)² = r² direktno pokazuje centar i poluprečnik. Elipsa je skup tačaka kod kojih je zbir rastojanja od dve žiže stalan i iznosi 2a; njena standardna jednačina je x²/a² + y²/b² = 1, gde je a veća, a b manja poluosa i važi b² = a² − c². Iz opšteg oblika jednačine centar i poluprečnik ili poluose dobijamo dopunjavanjem do kvadrata.",
      why: "Kružnica i elipsa su najčešći krivi oblici u tehnici — od točkova i zupčanika do planeta i eliptičnih svodova — a njihove jednačine su osnov za analitičku geometriju i ispitivanje krivih.",
      uses: [
        "Određivanje centra i poluprečnika kružne putanje ili zupčanika",
        "Modelovanje planeta i satelitskih orbita elipsom",
        "Rešavanje zadataka sa prijemnih ispita o jednačini kružnice i elipse",
      ],
      notes: [
        {
          title: "Kružnica",
          text: "Kružnica je skup tačaka u ravni koje su jednako udaljene od centra S(p, q) za poluprečnik r > 0. U jednačini (x − p)² + (y − q)² = r² znak ispred p i q pokazuje smer pomeranja centra.",
          formula: "(x − p)² + (y − q)² = r²",
        },
        {
          title: "Opšti oblik kružnice",
          text: "Iz opšteg oblika x² + y² + Dx + Ey + F = 0 dopunjavanjem kvadrata dobijamo centar S(−D/2, −E/2) i poluprečnik r = √(D² + E² − 4F)/2. Kružnica postoji kada je D² + E² − 4F > 0.",
          formula: "r = [[√(D² + E² − 4F)/2]] · S(−[[D/2]], −[[E/2]])",
        },
        {
          title: "Definicija elipse",
          text: "Elipsa je skup tačaka u ravni za koje je zbir rastojanja od dve fiksne tačke, žiže F₁ i F₂, stalan i jednak 2a. Žiže se nalaze na velikoj osi, simetrično u odnosu na centar.",
          formula: "|F₁M| + |F₂M| = 2a",
        },
        {
          title: "Jednačina elipse",
          text: "Elipsa sa centrom u koordinatnom početku i žižama na x-osi ima jednačinu x²/a² + y²/b² = 1, gde je a > b > 0 velika, a b mala poluosa. Važi b² = a² − c², odnosno c² = a² − b².",
          formula: "[[x²/a²]] + [[y²/b²]] = 1 · b² = a² − c²",
        },
        {
          title: "Elementi i ekscentricitet",
          text: "Temena elipse su (±a, 0) i (0, ±b), a žiže (±c, 0). Ekscentricitet e = c/a meri spljoštenost elipse i za elipsu važi 0 < e < 1; kada je c = 0 elipsa je kružnica.",
          formula: "e = [[c/a]], 0 < e < 1 · c² = a² − b²",
        },
      ],
      examples: [
        {
          problem: "Odrediti centar i poluprečnik kružnice x² + y² − 6x + 4y − 12 = 0.",
          steps: [
            { work: "(x² − 6x) + (y² + 4y) = 12", note: "Grupišemo članove sa x i sa y." },
            {
              work: "(x − 3)² − 9 + (y + 2)² − 4 = 12",
              note: "Dopunimo do kvadrata: x² − 6x = (x − 3)² − 9 i y² + 4y = (y + 2)² − 4.",
            },
            {
              work: "(x − 3)² + (y + 2)² = 12 + 9 + 4 = 25",
              note: "Prebacimo konstante na desnu stranu.",
            },
            {
              work: "Centar je S(3, −2), a poluprečnik r = √25 = 5.",
              note: "Uporedimo sa (x − p)² + (y − q)² = r².",
            },
          ],
          answer: "S(3, −2), r = 5.",
        },
        {
          problem: "Data je elipsa 9x² + 25y² = 225. Odrediti njenu jednačinu u standardnom obliku, poluose, žiže, temena i ekscentricitet.",
          steps: [
            { work: "Podelimo jednačinu sa 225: x²/25 + y²/9 = 1.", note: "Standardni oblik elipse." },
            { work: "a² = 25 ⇒ a = 5, b² = 9 ⇒ b = 3.", note: "Veća poluosa je a, manja b." },
            { work: "c² = a² − b² = 25 − 9 = 16 ⇒ c = 4.", note: "Polužno rastojanje." },
            {
              work: "Žiže su (±4, 0), temena (±5, 0) i (0, ±3), a ekscentricitet e = c/a = 4/5 = 0,8.",
              note: "Elementi elipse sa žižama na x-osi.",
            },
          ],
          answer: "x²/25 + y²/9 = 1; a = 5, b = 3, c = 4, žiže (±4, 0), temena (±5, 0) i (0, ±3), e = 0,8.",
        },
        {
          problem: "Odrediti jednačinu elipse sa žižama (±6, 0) i velikom poluosom a = 10.",
          steps: [
            {
              work: "Iz žiža čitamo c = 6, a iz uslova a = 10.",
              note: "Žiže su na x-osi pa je oblik x²/a² + y²/b² = 1.",
            },
            { work: "b² = a² − c² = 100 − 36 = 64, pa je b = 8.", note: "Veza poluosa i polužnog rastojanja." },
            { work: "Jednačina je x²/100 + y²/64 = 1.", note: "Uvrstimo a² = 100 i b² = 64." },
            { work: "Ekscentricitet je e = 6/10 = 0,6.", note: "Provera oblika elipse." },
          ],
          answer: "x²/100 + y²/64 = 1, e = 0,6.",
        },
      ],
      watchOut: [
        "Kod jednačine kružnice (x − 3)² + (y + 2)² = 25 centar je (3, −2), a ne (3, 2) ni (−3, 2): znak u zagradi je obrnut od znaka koordinate centra.",
        "Kod elipse je uvek a² > b² u standardnom obliku kada su žiže na x-osi; ne zameni poluose pri računanju c² = a² − b².",
        "Kada deliš jednačinu elipse da bi dobio standardni oblik, podeli sve članove i desnu stranu: 9x² + 25y² = 225 daje x²/25 + y²/9 = 1.",
      ],
      keyPoints: [
        "Kružnica: (x − p)² + (y − q)² = r², centar (p, q), poluprečnik r.",
        "Elipsa: x²/a² + y²/b² = 1 (a > b), žiže (±c, 0), c² = a² − b².",
        "Temena elipse: (±a, 0) i (0, ±b); ekscentricitet e = c/a ∈ (0, 1).",
        "Opšti oblik sredi dopunjavanjem do kvadrata.",
      ],
      quiz: [
        {
          prompt: "Koliki je poluprečnik kružnice (x − 2)² + (y + 3)² = 49?",
          answer: "7",
          kind: "integer",
          explanation: "Jednačina je oblika (x − p)² + (y − q)² = r², pa je r² = 49 i r = 7.",
          steps: ["Uporedi sa (x − p)² + (y − q)² = r²: r² = 49.", "Poluprečnik je r = √49 = 7."],
        },
        {
          prompt: "Koji je centar kružnice x² + y² − 4x + 6y − 3 = 0?",
          answer: "(2, −3)",
          options: ["(−2, 3)", "(2, 3)", "(2, −3)", "(−2, −3)"],
          explanation: "Dopunjavanjem kvadrata: (x − 2)² − 4 + (y + 3)² − 9 = 3, pa je (x − 2)² + (y + 3)² = 16. Centar je (2, −3).",
          steps: [
            "Grupiši: (x² − 4x) + (y² + 6y) = 3.",
            "Dopuni: (x − 2)² + (y + 3)² = 3 + 4 + 9 = 16, pa je centar (2, −3).",
          ],
        },
        {
          prompt: "Za elipsu x²/25 + y²/16 = 1 koliko je c (polužno rastojanje)?",
          answer: "3",
          kind: "integer",
          explanation: "Ovde je a² = 25 i b² = 16, pa je c² = a² − b² = 25 − 16 = 9 i c = 3.",
          steps: ["Pročitaj a² = 25 i b² = 16.", "Izračunaj c = √(25 − 16) = √9 = 3."],
        },
        {
          prompt: "Koliki je ekscentricitet elipse x²/169 + y²/25 = 1?",
          answer: "12/13",
          options: ["5/13", "13/12", "12/5", "12/13"],
          explanation: "a² = 169 ⇒ a = 13, b² = 25 ⇒ b = 5, pa je c = √(169 − 25) = √144 = 12. Ekscentricitet je e = c/a = 12/13.",
          steps: ["Izračunaj a = 13, b = 5 i c = 12.", "Primeni e = c/a = 12/13."],
        },
        {
          prompt: "Za tačku M na elipsi sa žižama F₁ i F₂ važi...",
          answer: "|F₁M| + |F₂M| = 2a",
          options: [
            "|F₁M| − |F₂M| = 2a",
            "|F₁M| = |F₂M| = a",
            "|F₁M| · |F₂M| = a²",
            "|F₁M| + |F₂M| = 2a",
          ],
          explanation: "Elipsa je skup tačaka za koje je zbir rastojanja od dve žiže stalan i jednak 2a, gde je a velika poluosa.",
          steps: [
            "Prema definiciji elipse, zbir rastojanja od žiža je konstantan.",
            "Taj zbir iznosi 2a, pa je |F₁M| + |F₂M| = 2a.",
          ],
        },
      ],
    },
    {
      slug: "hiperbola",
      unitId: "s3-konusni-preseci",
      title: "Hiperbola",
      summary: "Naučićeš definiciju i jednačinu hiperbole, njene žiže, temena, asimptote i ekscentricitet i primenićeš ih u zadacima.",
      plainTalk:
        "Hiperbola je skup tačaka kod kojih je apsolutna vrednost razlike rastojanja od dve žiže stalna i iznosi 2a. Za razliku od elipse, ovde je rastojanje žiža veće od 2a, pa je c > a i važi c² = a² + b². Standardna hiperbola x²/a² − y²/b² = 1 ima dve grane koje se otvaraju levo i desno, temena (±a, 0), žiže (±c, 0) i asimptote y = ±(b/a)x kojima se grane približavaju, ali ih nikada ne seku.",
      why: "Hiperbola modeluje veze između veličina obrnuto proporcionalnih i pojave u fizici, kao što su putanje čestica i zvuka, a njena jednačina i asimptote čest su deo zadataka na prijemnim ispitima.",
      uses: [
        "Određivanje žiža, temena i asimptota hiperbole iz njene jednačine",
        "Modelovanje fizičkih pojava sa obrnuto proporcionalnom zavisnošću",
        "Rešavanje zadataka o odnosu žiža i grana u geometriji",
      ],
      notes: [
        {
          title: "Definicija hiperbole",
          text: "Hiperbola je skup tačaka ravni za koje je apsolutna vrednost razlike rastojanja od dve fiksne tačke (žiže) stalna i iznosi 2a, pri čemu je 0 < 2a < 2c, odnosno 0 < a < c.",
          formula: "||F₁M| − |F₂M|| = 2a, 0 < a < c",
        },
        {
          title: "Jednačina hiperbole",
          text: "Hiperbola sa centrom u koordinatnom početku i žižama na x-osi ima jednačinu x²/a² − y²/b² = 1, gde je b² = c² − a², odnosno c² = a² + b².",
          formula: "[[x²/a²]] − [[y²/b²]] = 1 · c² = a² + b²",
        },
        {
          title: "Temena, žiže i ekscentricitet",
          text: "Temena hiperbole su (±a, 0), a žiže (±c, 0). Pošto je c > a, ekscentricitet e = c/a je veći od 1 i pokazuje koliko su grane otvorene.",
          formula: "e = [[c/a]] > 1",
        },
        {
          title: "Asimptote",
          text: "Prave y = (b/a)x i y = −(b/a)x su asimptote hiperbole; grane im se približavaju za velike |x|, ali ih ne seku. Asimptote se lako crtaju kroz pravougaonik sa temenima (±a, ±b).",
          formula: "y = ± [[b/a]] x",
        },
        {
          title: "Žiže na y-osi i translacija",
          text: "Ako su žiže na y-osi, uloge x i y su zamenjene pa je jednačina y²/a² − x²/b² = 1. Hiperbola sa centrom u (p, q) ima jednačinu (x − p)²/a² − (y − q)²/b² = 1.",
          formula: "[[y²/a²]] − [[x²/b²]] = 1 · [[(x − p)²/a²]] − [[(y − q)²/b²]] = 1",
        },
      ],
      examples: [
        {
          problem: "Data je hiperbola 9x² − 16y² = 144. Odrediti njenu standardnu jednačinu, poluose, žiže, temena, ekscentricitet i asimptote.",
          steps: [
            { work: "Podelimo sa 144: x²/16 − y²/9 = 1.", note: "Standardni oblik hiperbole." },
            { work: "a² = 16 ⇒ a = 4, b² = 9 ⇒ b = 3.", note: "Poluose hiperbole." },
            { work: "c² = a² + b² = 16 + 9 = 25 ⇒ c = 5.", note: "Kod hiperbole se poluose sabiraju." },
            {
              work: "Temena su (±4, 0), žiže (±5, 0), a ekscentricitet e = 5/4 = 1,25.",
              note: "Elementi hiperbole sa žižama na x-osi.",
            },
            { work: "Asimptote su y = ±(3/4)x.", note: "Koeficijent je b/a = 3/4." },
          ],
          answer: "x²/16 − y²/9 = 1; a = 4, b = 3, c = 5, temena (±4, 0), žiže (±5, 0), e = 1,25, asimptote y = ±(3/4)x.",
        },
        {
          problem: "Naći jednačinu hiperbole sa žižama (±5, 0) i temenom u (3, 0).",
          steps: [
            { work: "Iz žiža je c = 5, a iz temena a = 3.", note: "Hiperbola je sa žižama na x-osi." },
            { work: "b² = c² − a² = 25 − 9 = 16, pa je b = 4.", note: "Kod hiperbole je c² = a² + b²." },
            { work: "Jednačina je x²/9 − y²/16 = 1.", note: "Uvrstimo a² = 9 i b² = 16." },
            { work: "Asimptote su y = ±(4/3)x.", note: "Koeficijent je b/a = 4/3." },
          ],
          answer: "x²/9 − y²/16 = 1, asimptote y = ±(4/3)x.",
        },
        {
          problem: "Ispitati da li tačka M(5, 9/4) pripada hiperboli 9x² − 16y² = 144.",
          steps: [
            {
              work: "Uvrstimo x = 5 i y = 9/4 u levu stranu jednačine: 9·5² − 16·(9/4)².",
              note: "Tačka pripada hiperboli ako je jednakost zadovoljena.",
            },
            { work: "9·25 = 225, a (9/4)² = 81/16, pa je 16·(9/4)² = 81.", note: "Izračunamo oba člana." },
            { work: "225 − 81 = 144, što je jednako desnoj strani.", note: "Dobili smo tačnu jednakost." },
          ],
          answer: "Tačka M(5, 9/4) pripada datoj hiperboli.",
        },
      ],
      watchOut: [
        "Kod hiperbole važi c² = a² + b², dok je kod elipse c² = a² − b²; nemoj pomešati ove dve veze.",
        "Asimptota hiperbole x²/a² − y²/b² = 1 je y = ±(b/a)x, a ne y = ±(a/b)x: za x²/16 − y²/9 = 1 to je y = ±(3/4)x.",
        "Ako su žiže na y-osi, tada je pozitivan član uz y²: jednačina je y²/a² − x²/b² = 1, a žiže su (0, ±c).",
      ],
      keyPoints: [
        "Hiperbola: ||F₁M| − |F₂M|| = 2a, pri čemu je 0 < a < c.",
        "x²/a² − y²/b² = 1: temena (±a, 0), žiže (±c, 0), c² = a² + b².",
        "Asimptote: y = ±(b/a)x; ekscentricitet e = c/a > 1.",
        "Ako su žiže na y-osi: y²/a² − x²/b² = 1.",
      ],
      quiz: [
        {
          prompt: "Za hiperbolu x²/9 − y²/16 = 1 koliko je c?",
          answer: "5",
          kind: "integer",
          explanation: "Ovde je a² = 9 i b² = 16, pa je c² = a² + b² = 9 + 16 = 25 i c = 5.",
          steps: ["Pročitaj a² = 9 i b² = 16.", "Izračunaj c = √(9 + 16) = √25 = 5."],
        },
        {
          prompt: "Koje su asimptote hiperbole x²/25 − y²/9 = 1?",
          answer: "y = ± (3/5)x",
          options: ["y = ± (5/3)x", "y = ± (4/5)x", "y = ± (3/5)x", "y = ± (9/25)x"],
          explanation: "Iz jednačine je a = 5 i b = 3, pa su asimptote y = ±(b/a)x = ±(3/5)x.",
          steps: ["Odredi a = √25 = 5 i b = √9 = 3.", "Uvrsti u y = ±(b/a)x: y = ±(3/5)x."],
        },
        {
          prompt: "Koliki je ekscentricitet hiperbole x²/16 − y²/9 = 1? Odgovor napiši kao redukovan razlomak.",
          answer: "5/4",
          kind: "fraction",
          explanation: "a = 4, b = 3, pa je c = √(16 + 9) = 5. Ekscentricitet je e = c/a = 5/4.",
          steps: ["Izračunaj c = √(4² + 3²) = 5.", "Ekscentricitet je e = c/a = 5/4."],
        },
        {
          prompt: "Hiperbola y²/16 − x²/9 = 1 ima žiže...",
          answer: "(0, ±5)",
          options: ["(±5, 0)", "(±4, 0)", "(0, ±√7)", "(0, ±5)"],
          explanation: "Pošto je pozitivan član uz y², žiže su na y-osi; a = 4, b = 3, c = √(16 + 9) = 5, pa su žiže (0, ±5).",
          steps: [
            "Prepoznaj da su žiže na y-osi jer je y² pozitivan član.",
            "Izračunaj c = √(16 + 9) = 5, pa su žiže (0, ±5).",
          ],
        },
        {
          prompt: "Za hiperbolu sa poluosama a i b i polužnim rastojanjem c važi...",
          answer: "c² = a² + b²",
          options: ["c² = a² − b²", "c² = a² + b²", "b² = a² + c²", "a² = b² + c²"],
          explanation: "Kod hiperbole je c > a i c > b, pa je c² = a² + b²; za elipsu bi važilo c² = a² − b².",
          steps: [
            "Seti se da je kod hiperbole rastojanje žiža veće od 2a, pa je c > a.",
            "Iz b² = c² − a² sledi c² = a² + b².",
          ],
        },
      ],
    },
    {
      slug: "parabola",
      unitId: "s3-konusni-preseci",
      title: "Parabola",
      summary: "Naučićeš definiciju parabole preko žiže i direktrise, njen standardni oblik i vezu sa grafikom kvadratne funkcije.",
      plainTalk:
        "Parabola je skup tačaka u ravni koje su jednako udaljene od jedne fiksne tačke F, koju zovemo žiža, i jedne fiksne prave d, koju zovemo direktrisa. Njen najjednostavniji oblik je y² = 2px: parabola se otvara udesno, teme je u koordinatnom početku, žiža je u (p/2, 0), a direktrisa je prava x = −p/2. Grafik svake kvadratne funkcije y = ax² + bx + c je takođe parabola — otvara se nagore za a > 0, odnosno nadole za a < 0, a teme joj je u tački (−b/2a, (4ac − b²)/4a).",
      why: "Parabola je matematički model putanje projektila, ogledala i antena, a poznavanje njenog temena, žiže i direktrise olakšava ispitivanje kvadratnih funkcija i rešavanje zadataka sa prijemnih ispita.",
      uses: [
        "Modelovanje putanje projektila i vertikalnog bacanja tela",
        "Konstrukcija paraboličnih antena i reflektora",
        "Određivanje temena, ose simetrije i ekstrema kvadratne funkcije",
      ],
      notes: [
        {
          title: "Definicija parabole",
          text: "Parabola je skup tačaka u ravni koje su jednako udaljene od žiže F i direktrise d, pri čemu F ne pripada pravoj d. Rastojanje od žiže jednako je udaljenosti od direktrise.",
          formula: "|FM| = d(M, d)",
        },
        {
          title: "Standardni oblik y² = 2px",
          text: "Za p > 0 parabola y² = 2px otvara se udesno, ima teme u (0, 0), žižu u F(p/2, 0) i direktrisu x = −p/2.",
          formula: "y² = 2px · F([[p/2]], 0) · d: x = −[[p/2]]",
        },
        {
          title: "Ostali položaji",
          text: "Parabola y² = −2px otvara se ulevo, x² = 2py otvara se nagore, a x² = −2py nadole; u svakom slučaju žiža je udaljena p/2 od temena u smeru otvaranja, a direktrisa je sa suprotne strane.",
          formula: "x² = 2py · F(0, [[p/2]]) · d: y = −[[p/2]]",
        },
        {
          title: "Parabola i kvadratna funkcija",
          text: "Grafik funkcije y = ax² + bx + c je parabola sa temenom (−b/2a, (4ac − b²)/4a) i osom simetrije x = −b/2a. Za a > 0 otvorena je nagore, za a < 0 nadole.",
          formula: "T(−[[b/2a]], [[4ac − b²/4a]]) · x = −[[b/2a]]",
        },
        {
          title: "Translirana parabola",
          text: "Parabola sa temenom u (α, β) i osom paralelnom x-osi ima jednačinu (y − β)² = 2p(x − α), a sa osom paralelnom y-osi (x − α)² = 2p(y − β).",
          formula: "(y − β)² = 2p(x − α) · (x − α)² = 2p(y − β)",
        },
      ],
      examples: [
        {
          problem: "Za parabolu y² = 12x odrediti p, žižu i direktrisu.",
          steps: [
            {
              work: "Uporedimo sa y² = 2px: 2p = 12, pa je p = 6.",
              note: "Standardni oblik sa temenom u koordinatnom početku.",
            },
            { work: "Pošto je p > 0, parabola se otvara udesno.", note: "Znak uz x određuje smer otvaranja." },
            { work: "Žiža je F(p/2, 0) = F(3, 0).", note: "p/2 = 6/2 = 3." },
            { work: "Direktrisa je prava x = −p/2, odnosno x = −3.", note: "Direktrisa je sa suprotne strane temena." },
          ],
          answer: "p = 6, žiža F(3, 0), direktrisa x = −3.",
        },
        {
          problem: "Naći teme, žižu i direktrisu parabole y = x² − 4x + 5.",
          steps: [
            {
              work: "Dopunimo do kvadrata: y = (x − 2)² − 4 + 5 = (x − 2)² + 1.",
              note: "Prevodimo u oblik (x − α)² = 2p(y − β).",
            },
            {
              work: "(x − 2)² = y − 1 = 1·(y − 1), pa je α = 2, β = 1 i 2p = 1.",
              note: "Osa je paralelna y-osi, parabola se otvara nagore.",
            },
            { work: "Teme je (2, 1), a p = 1/2 pa je p/2 = 1/4.", note: "Žiža je iznad temena za p/2." },
            {
              work: "Žiža je F(2, 1 + 1/4) = (2, 5/4), a direktrisa y = 1 − 1/4 = 3/4.",
              note: "Direktrisa je ispod temena za p/2.",
            },
          ],
          answer: "Teme (2, 1), žiža (2, 5/4), direktrisa y = 3/4.",
        },
        {
          problem: "Naći jednačinu parabole sa temenom u koordinatnom početku, žižom F(0, −2) i direktrisom y = 2.",
          steps: [
            {
              work: "Pošto je žiža ispod temena, a direktrisa iznad, parabola se otvara nadole.",
              note: "Oblik je x² = −2py.",
            },
            { work: "Rastojanje žiže od temena je p/2 = 2, pa je p = 4.", note: "Iz koordinate žiže F(0, −2) sledi p/2 = 2." },
            { work: "Jednačina je x² = −2·4·y = −8y.", note: "Uvrstimo p = 4 u x² = −2py." },
            {
              work: "Provera: tačka (4, −2) pripada paraboli jer je 4² = 16 = −8·(−2), a rastojanje od F(0, −2) iznosi 4 i od prave y = 2 iznosi 4.",
              note: "Definicija je zadovoljena.",
            },
          ],
          answer: "x² = −8y.",
        },
      ],
      watchOut: [
        "Za y² = 2px žiža je u (p/2, 0), a ne u (p, 0): za y² = 16x je p = 8, pa je žiža (4, 0), a direktrisa x = −4.",
        "Kada kvadratnu funkciju prevodiš u oblik (x − α)² = 2p(y − β), pazi da je koeficijent uz (y − β) jednak 2p; za y = x² − 4x + 5 je (x − 2)² = y − 1, pa je 2p = 1.",
        "Parabola x² = −8y otvara se nadole: žiža je (0, −2), direktrisa y = 2, pa nemoj postaviti žižu na (0, 2).",
      ],
      keyPoints: [
        "Parabola: svaka tačka je jednako udaljena od žiže F i direktrise d.",
        "y² = 2px (p > 0): teme (0, 0), žiža (p/2, 0), direktrisa x = −p/2.",
        "x² = 2py: žiža (0, p/2), direktrisa y = −p/2; za −2p otvara se nadole.",
        "y = ax² + bx + c: teme (−b/2a, (4ac − b²)/4a), osa x = −b/2a.",
      ],
      quiz: [
        {
          prompt: "Kolika je x-koordinata žiže parabole y² = 16x?",
          answer: "4",
          kind: "integer",
          explanation: "Iz y² = 2px sledi 2p = 16, pa je p = 8 i p/2 = 4. Žiža je F(4, 0), pa je x-koordinata 4.",
          steps: ["Izjednači 2p = 16, pa je p = 8.", "Žiža je (p/2, 0) = (4, 0), pa je x-koordinata 4."],
        },
        {
          prompt: "Koja je direktrisa parabole y² = −8x?",
          answer: "x = 2",
          options: ["x = −2", "x = −4", "x = 2", "y = 2"],
          explanation: "Iz 2p = 8 je p = 4; parabola se otvara ulevo, žiža je (−2, 0), a direktrisa x = 2.",
          steps: [
            "Izjednači 2p = 8, pa je p = 4 i p/2 = 2.",
            "Pošto je znak negativan, parabola se otvara ulevo, pa je direktrisa x = 2.",
          ],
        },
        {
          prompt: "Kolika je y-koordinata temena parabole y = x² − 6x + 11?",
          answer: "2",
          kind: "integer",
          explanation: "x-koordinata temena je −b/2a = 6/2 = 3, a y-koordinata je y(3) = 9 − 18 + 11 = 2.",
          steps: ["Izračunaj x-koordinatu temena: x = 6/2 = 3.", "Uvrsti u funkciju: y(3) = 9 − 18 + 11 = 2."],
        },
        {
          prompt: "Koje su koordinate žiže parabole x² = 12y?",
          answer: "(0, 3)",
          options: ["(3, 0)", "(0, 6)", "(0, −3)", "(0, 3)"],
          explanation: "Iz 2p = 12 je p = 6; parabola x² = 2py otvara se nagore, pa je žiža F(0, p/2) = (0, 3).",
          steps: [
            "Izjednači 2p = 12, pa je p = 6 i p/2 = 3.",
            "Osa je y-osa, a parabola se otvara nagore, pa je žiža (0, 3).",
          ],
        },
        {
          prompt: "Tačka M pripada paraboli sa žižom F i direktrisom d ako važi...",
          answer: "|FM| = d(M, d)",
          options: ["|FM| = 2 · d(M, d)", "|FM| + d(M, d) = 2p", "|FM| = d(M, d)", "|FM| = 0"],
          explanation: "Parabola je skup tačaka koje su jednako udaljene od žiže F i direktrise d, pa je rastojanje do žiže jednako rastojanju do direktrise.",
          steps: [
            "Prema definiciji parabole, svaka njena tačka je jednako udaljena od F i od d.",
            "Zato je |FM| = d(M, d).",
          ],
        },
      ],
    },
    {
      slug: "jednacine-i-osobine-konusnih-preseka",
      unitId: "s3-konusni-preseci",
      title: "Jednačine i osobine konusnih preseka",
      summary: "Naučićeš kako se konusni preseci prepoznaju iz opšte jednačine drugog stepena, sređuju dopunjavanjem do kvadrata i primenjuju svojstva tangente.",
      plainTalk:
        "Konusni preseci — kružnica, elipsa, parabola i hiperbola — nastaju kada ravan preseče pravu kružnu kupu. Sve ih opisuje jednačina drugog stepena Ax² + Bxy + Cy² + Dx + Ey + F = 0, a tip krive najlakše prepoznajemo po diskriminanti Δ = B² − 4AC: negativna daje elipsu ili kružnicu, nula parabolu, a pozitivna hiperbolu. Kada nema mešovitog člana Bxy, dopunjavanjem do kvadrata svodimo jednačinu na standardni oblik iz koga čitamo centar ili teme, poluose, žiže i tangentu.",
      why: "Jedinstven pristup konusnim presecima omogućava da iz svake složene jednačine drugog stepena prepoznaš krivu i odrediš njene elemente, što je čest zadatak na prijemnim ispitima i u analitičkoj geometriji.",
      uses: [
        "Klasifikacija krive zadate opštom jednačinom drugog stepena",
        "Određivanje centra, temena i poluosa dopunjavanjem do kvadrata",
        "Pisanje jednačine tangente na koniku u datoj tački",
      ],
      notes: [
        {
          title: "Nastanak konusnih preseka",
          text: "Presecanjem prave kružne kupe ravni dobijamo kružnicu (ravan normalna na osu), elipsu, parabolu ili hiperbolu; degenerisani slučajevi su tačka, prava ili par pravih.",
        },
        {
          title: "Opšta jednačina drugog stepena",
          text: "Opšti oblik jednačine konusnog preseka je Ax² + Bxy + Cy² + Dx + Ey + F = 0, gde barem jedan od koeficijenata A, B, C nije nula, a tip krive određuje diskriminanta Δ = B² − 4AC.",
          formula: "Δ = B² − 4·A·C",
        },
        {
          title: "Klasifikacija krive",
          text: "Za nedegenerisane krive: Δ < 0 daje elipsu (kružnicu kada je A = C i B = 0), Δ = 0 daje parabolu, a Δ > 0 daje hiperbolu. Degenerisani slučajevi mogu biti tačka, prava ili par pravih.",
          formula: "Δ < 0: elipsa · Δ = 0: parabola · Δ > 0: hiperbola",
        },
        {
          title: "Dopunjavanje do kvadrata",
          text: "Iz opšteg oblika bez mešovitog člana Bxy dopunjavanjem kvadrata dobijamo standardni oblik sa pomeranjem (x − α)² i (y − β)², iz koga očitavamo centar ili teme i ostale elemente.",
          formula: "x² + Dx = (x + D/2)² − D²/4",
        },
        {
          title: "Tangenta na koniku",
          text: "U tački (x₀, y₀) koja pripada konici, jednačina tangente je za kružnicu (x₀ − p)(x − p) + (y₀ − q)(y − q) = r², za elipsu x₀x/a² + y₀y/b² = 1, a za parabolu y² = 2px važi y₀y = p(x + x₀).",
          formula: "[[x₀x/a²]] + [[y₀y/b²]] = 1 · y₀y = p(x + x₀)",
        },
      ],
      examples: [
        {
          problem: "Klasifikovati krivu 4x² + 9y² − 16x + 18y − 11 = 0, srediti je na standardni oblik i odrediti njene elemente.",
          steps: [
            {
              work: "Δ = B² − 4AC = 0² − 4·4·9 = −144 < 0, pa je kriva elipsa.",
              note: "Mešovitog člana nema, pa je B = 0.",
            },
            {
              work: "4(x² − 4x) + 9(y² + 2y) = 11 ⇒ 4((x − 2)² − 4) + 9((y + 1)² − 1) = 11.",
              note: "Grupisanje i dopunjavanje do kvadrata.",
            },
            {
              work: "4(x − 2)² + 9(y + 1)² = 11 + 16 + 9 = 36.",
              note: "Konstante prebacimo na desnu stranu.",
            },
            { work: "(x − 2)²/9 + (y + 1)²/4 = 1.", note: "Podelimo sa 36." },
            {
              work: "Centar je (2, −1), a = 3, b = 2, c = √(9 − 4) = √5, pa su žiže (2 ± √5, −1).",
              note: "Elipsa sa žižama na pravoj y = −1.",
            },
          ],
          answer: "Elipsa (x − 2)²/9 + (y + 1)²/4 = 1, centar (2, −1), a = 3, b = 2, žiže (2 ± √5, −1).",
        },
        {
          problem: "Klasifikovati krivu x² − 4x − 8y + 12 = 0 i odrediti njeno teme, žižu i direktrisu.",
          steps: [
            {
              work: "Δ = B² − 4AC = 0² − 4·1·0 = 0, pa je kriva parabola.",
              note: "Nema y² člana, pa je C = 0.",
            },
            {
              work: "(x − 2)² − 4 − 8y + 12 = 0 ⇒ (x − 2)² = 8y − 8 = 8(y − 1).",
              note: "Dopunimo do kvadrata po x.",
            },
            {
              work: "Teme je (2, 1), osa je paralelna y-osi, a 2p = 8 ⇒ p = 4.",
              note: "Parabola se otvara nagore.",
            },
            {
              work: "Žiža je F(2, 1 + 2) = (2, 3), a direktrisa y = 1 − 2 = −1.",
              note: "p/2 = 2, pa se žiža i direktrisa pomeraju za 2 od temena.",
            },
          ],
          answer: "Parabola (x − 2)² = 8(y − 1), teme (2, 1), žiža (2, 3), direktrisa y = −1.",
        },
        {
          problem: "Klasifikovati krivu 9x² − 16y² − 36x − 32y − 124 = 0 i odrediti njen centar, poluose, žiže i asimptote.",
          steps: [
            {
              work: "Δ = 0² − 4·9·(−16) = 576 > 0, pa je kriva hiperbola.",
              note: "Koeficijenti uz x² i y² imaju suprotne znake.",
            },
            {
              work: "9(x² − 4x) − 16(y² + 2y) = 124 ⇒ 9((x − 2)² − 4) − 16((y + 1)² − 1) = 124.",
              note: "Dopunjavanje do kvadrata.",
            },
            { work: "9(x − 2)² − 16(y + 1)² = 124 + 36 − 16 = 144.", note: "Sredimo konstante." },
            { work: "(x − 2)²/16 − (y + 1)²/9 = 1.", note: "Podelimo sa 144." },
            {
              work: "Centar (2, −1), a = 4, b = 3, c = √(16 + 9) = 5, žiže (2 ± 5, −1) tj. (7, −1) i (−3, −1), asimptote y + 1 = ±(3/4)(x − 2).",
              note: "Žiže se pomeraju duž ose paralelne x-osi.",
            },
          ],
          answer: "Hiperbola (x − 2)²/16 − (y + 1)²/9 = 1, centar (2, −1), a = 4, b = 3, žiže (7, −1) i (−3, −1), asimptote y = −1 ± (3/4)(x − 2).",
        },
        {
          problem: "Naći jednačinu tangente na elipsu x²/25 + y²/9 = 1 u tački M(3, 12/5).",
          steps: [
            {
              work: "Proverimo da tačka pripada elipsi: 3²/25 + (12/5)²/9 = 9/25 + (144/25)/9 = 9/25 + 16/25 = 1.",
              note: "Tačka (3, 12/5) leži na elipsi.",
            },
            {
              work: "Primenimo formulu tangente: x₀x/a² + y₀y/b² = 1, gde je x₀ = 3, y₀ = 12/5, a² = 25, b² = 9.",
              note: "Jednačina tangente na elipsu u tački (x₀, y₀).",
            },
            {
              work: "3x/25 + ((12/5)·y)/9 = 1 ⇒ 3x/25 + 4y/15 = 1.",
              note: "Pojednostavimo drugi član: (12/5)/9 = 12/45 = 4/15.",
            },
            {
              work: "Pomnožimo sa 75: 9x + 20y = 75, odnosno y = −(9/20)x + 15/4.",
              note: "Konačna jednačina tangente.",
            },
          ],
          answer: "9x + 20y = 75, odnosno y = −(9/20)x + 15/4.",
        },
      ],
      watchOut: [
        "Diskriminanta Δ = B² − 4AC je za parabolu nula, a ne negativna: ako u jednačini nema y² člana (C = 0) i B = 0, kriva je parabola.",
        "Kod elipse i hiperbole sa centrom van koordinatnog početka ne čitaj poluose pre dopunjavanja do kvadrata: iz 4x² + 9y² − 16x + 18y − 11 = 0 sledi (x − 2)²/9 + (y + 1)²/4 = 1, pa je a = 3.",
        "U formuli tangente x₀x/a² + y₀y/b² = 1 koordinate tačke zamenjuju jedno x i jedno y, a ne kvadriraju se: za x₀ = 3 nastaje član 3x/25.",
      ],
      keyPoints: [
        "Konusni preseci: kružnica, elipsa, parabola, hiperbola (i degenerisani slučajevi).",
        "Opšta jednačina: Ax² + Bxy + Cy² + Dx + Ey + F = 0, Δ = B² − 4AC.",
        "Δ < 0 elipsa (kružnica za A = C, B = 0); Δ = 0 parabola; Δ > 0 hiperbola.",
        "Dopunjavanjem do kvadrata čitamo centar, poluose i ostale elemente; tangenta elipse: x₀x/a² + y₀y/b² = 1.",
      ],
      quiz: [
        {
          prompt: "Kolika je vrednost diskriminante Δ = B² − 4AC za krivu x² + 4y² − 2x = 0?",
          answer: "-16",
          kind: "integer",
          explanation: "Ovde je A = 1, B = 0 i C = 4, pa je Δ = 0² − 4·1·4 = −16.",
          steps: ["Pročitaj koeficijente: A = 1, B = 0, C = 4.", "Izračunaj Δ = 0 − 4·1·4 = −16."],
        },
        {
          prompt: "Koju krivu predstavlja jednačina x² − 4y² − 2x + 3 = 0?",
          answer: "hiperbolu",
          options: ["kružnicu", "elipsu", "hiperbolu", "parabolu"],
          explanation: "A = 1, B = 0, C = −4, pa je Δ = 0 − 4·1·(−4) = 16 > 0, što odgovara hiperboli. Sređivanjem: 4y² − (x − 1)² = 2.",
          steps: [
            "Odredi A = 1, B = 0, C = −4 i Δ = 16 > 0.",
            "Pozitivan Δ znači hiperbolu; dopuna daje 4y² − (x − 1)² = 2.",
          ],
        },
        {
          prompt: "Koje je teme parabole x² − 6x − 4y + 5 = 0?",
          answer: "(3, −1)",
          options: ["(−3, −1)", "(3, 1)", "(3, −1)", "(−3, 1)"],
          explanation: "Dopunimo: (x − 3)² − 9 − 4y + 5 = 0 ⇒ (x − 3)² = 4y + 4 = 4(y + 1), pa je teme (3, −1).",
          steps: [
            "Grupiši po x: (x − 3)² − 9 − 4y + 5 = 0.",
            "Sredi: (x − 3)² = 4(y + 1), pa je teme (3, −1).",
          ],
        },
        {
          prompt: "Kolika je velika poluosa a elipse 9x² + 25y² = 225?",
          answer: "5",
          kind: "integer",
          explanation: "Podeli jednačinu sa 225: x²/25 + y²/9 = 1, pa je a² = 25 i a = 5.",
          steps: [
            "Podeli sa 225: 9x²/225 + 25y²/225 = 1, odnosno x²/25 + y²/9 = 1.",
            "Veća poluosa je a = √25 = 5.",
          ],
        },
        {
          prompt: "Šta važi za konusni presek dat opštom jednačinom Ax² + Bxy + Cy² + Dx + Ey + F = 0 kada je B² − 4AC = 0 (i kriva nije degenerisana)?",
          answer: "parabola",
          options: ["elipsa", "hiperbola", "kružnica", "parabola"],
          explanation: "Kada je diskriminanta Δ = B² − 4AC jednaka nuli, nedegenerisana kriva drugog stepena je parabola.",
          steps: [
            "Izračunaj Δ = B² − 4AC.",
            "Δ = 0 odgovara paraboli; Δ < 0 elipsi ili kružnici, a Δ > 0 hiperboli.",
          ],
        },
      ],
    },
    {
      slug: "slucajna-promenljiva-i-raspodele",
      unitId: "s3-verovatnoca-statistika",
      title: "Slučajna promenljiva i raspodele",
      summary: "Naučićeš šta je slučajna promenljiva i zakon raspodele, kako se računaju matematičko očekivanje, disperzija i standardna devijacija.",
      plainTalk:
        "Slučajna promenljiva X je brojevna veličina čija vrednost zavisi od ishoda slučajnog eksperimenta — na primer broj koji padne na kockici ili broj pogodaka na testu. Njen zakon raspodele zapisujemo tabelom vrednosti xᵢ i verovatnoća pᵢ = P(X = xᵢ), pri čemu verovatnoće moraju biti nenegativne i sabirati se do 1. Iz raspodele računamo matematičko očekivanje E(X) = Σxᵢpᵢ kao prosečnu vrednost, a disperzija D(X) = E(X²) − (E(X))² meri koliko vrednosti odstupaju od očekivanja.",
      why: "Slučajne promenljive i njihove raspodele omogućavaju da slučajne pojave opisujemo brojevima, predviđamo prosečne ishode i procenjujemo rizik, što je osnova verovatnoće, statistike i finansija.",
      uses: [
        "Računanje očekivanog dobitka u igrama na sreću i osiguranju",
        "Analiza rizika i prosečnih vrednosti u ekonomiji i finansijama",
        "Osnova za binomnu raspodelu i statističko zaključivanje",
      ],
      notes: [
        {
          title: "Slučajna promenljiva",
          text: "Slučajna promenljiva X je promenljiva veličina čija vrednost zavisi od ishoda slučajnog eksperimenta. Diskretna slučajna promenljiva uzima konačno ili prebrojivo mnogo različitih vrednosti.",
          formula: "X : Ω → ℝ",
        },
        {
          title: "Zakon raspodele",
          text: "Zakon raspodele diskretne slučajne promenljive zadajemo tabelom vrednosti x₁, x₂, …, xₙ i verovatnoća pᵢ = P(X = xᵢ). Verovatnoće su nenegativne i njihov zbir je 1.",
          formula: "pᵢ ≥ 0 i Σpᵢ = 1",
        },
        {
          title: "Funkcija raspodele",
          text: "Funkcija raspodele F(x) = P(X ≤ x) jednaka je zbiru verovatnoća svih vrednosti xᵢ koje su manje ili jednake x. Ona je stepenasta funkcija koja raste od 0 do 1.",
          formula: "F(x) = P(X ≤ x) = Σpᵢ (za sve xᵢ ≤ x)",
        },
        {
          title: "Matematičko očekivanje",
          text: "Matematičko očekivanje E(X) je prosek vrednosti slučajne promenljive u velikom broju ponavljanja eksperimenta. Za linearnu transformaciju važi E(aX + b) = aE(X) + b.",
          formula: "E(X) = Σxᵢpᵢ · E(aX + b) = a·E(X) + b",
        },
        {
          title: "Disperzija i standardna devijacija",
          text: "Disperzija D(X) meri prosečno kvadrirano odstupanje od očekivanja, a standardna devijacija σ = √D(X) ima iste jedinice kao X. Za linearnu transformaciju važi D(aX + b) = a²D(X).",
          formula: "D(X) = E(X²) − (E(X))² · σ = √D(X)",
        },
      ],
      examples: [
        {
          problem: "Slučajna promenljiva X predstavlja broj koji padne na bacanju pravilne kocke. Odrediti zakon raspodele, E(X), D(X) i σ.",
          steps: [
            {
              work: "X uzima vrednosti 1, 2, 3, 4, 5, 6, svaku sa verovatnoćom 1/6.",
              note: "Zakon raspodele pravilne kocke.",
            },
            { work: "E(X) = (1 + 2 + 3 + 4 + 5 + 6)/6 = 21/6 = 3,5.", note: "Zbir vrednosti podeljen brojem ishoda." },
            { work: "E(X²) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6.", note: "Kvadriramo vrednosti pre sabiranja." },
            {
              work: "D(X) = E(X²) − (E(X))² = 91/6 − (7/2)² = 91/6 − 49/4 = (182 − 147)/12 = 35/12 ≈ 2,92.",
              note: "Zajednički imenilac je 12.",
            },
            { work: "σ = √(35/12) ≈ 1,71.", note: "Standardna devijacija je koren disperzije." },
          ],
          answer: "E(X) = 3,5; D(X) = 35/12 ≈ 2,92; σ ≈ 1,71.",
        },
        {
          problem: "Slučajna promenljiva X zadata je raspodelom: X = −1, 0, 2 sa verovatnoćama 0,2, 0,5, 0,3. Izračunati E(X), D(X) i F(0).",
          steps: [
            { work: "Provera: 0,2 + 0,5 + 0,3 = 1.", note: "Zbir verovatnoća mora biti 1." },
            {
              work: "E(X) = (−1)·0,2 + 0·0,5 + 2·0,3 = −0,2 + 0 + 0,6 = 0,4.",
              note: "Očekivanje je zbir xᵢpᵢ.",
            },
            {
              work: "E(X²) = (−1)²·0,2 + 0²·0,5 + 2²·0,3 = 0,2 + 0 + 1,2 = 1,4.",
              note: "Kvadriramo vrednosti, a verovatnoće ostaju iste.",
            },
            { work: "D(X) = 1,4 − 0,4² = 1,4 − 0,16 = 1,24.", note: "Formula D(X) = E(X²) − (E(X))²." },
            {
              work: "F(0) = P(X ≤ 0) = P(X = −1) + P(X = 0) = 0,2 + 0,5 = 0,7.",
              note: "Saberemo verovatnoće vrednosti do 0 zaključno.",
            },
          ],
          answer: "E(X) = 0,4; D(X) = 1,24; F(0) = 0,7.",
        },
        {
          problem: "Za slučajnu promenljivu X važi E(X) = 4 i D(X) = 9. Odrediti E(2X − 3), D(2X − 3) i standardnu devijaciju slučajne promenljive Y = 2X − 3.",
          steps: [
            { work: "E(2X − 3) = 2E(X) − 3 = 2·4 − 3 = 5.", note: "Očekivanje je linearno: E(aX + b) = aE(X) + b." },
            {
              work: "D(2X − 3) = 2²·D(X) = 4·9 = 36.",
              note: "Disperzija se množi kvadratom koeficijenta, a konstanta ne utiče.",
            },
            { work: "σ(Y) = √36 = 6.", note: "Standardna devijacija je koren disperzije." },
          ],
          answer: "E(2X − 3) = 5, D(2X − 3) = 36, σ(Y) = 6.",
        },
      ],
      watchOut: [
        "Disperzija se ne računa kao E(X²) − E(X), već kao E(X²) − (E(X))²: za E(X) = 0,4 i E(X²) = 1,4 dobija se 1,4 − 0,16 = 1,24.",
        "Kod sabiranja konstante disperzija se ne menja, a kod množenja koeficijentom množi se kvadratom: D(2X − 3) = 4D(X), a ne 2D(X).",
        "Verovatnoće u zakonu raspodele moraju da se sabiraju na 1; ako zbir nije 1, raspodela nije ispravno zadata.",
      ],
      keyPoints: [
        "Zakon raspodele: vrednosti xᵢ i verovatnoće pᵢ ≥ 0 sa Σpᵢ = 1.",
        "F(x) = P(X ≤ x) je zbir verovatnoća vrednosti koje nisu veće od x.",
        "E(X) = Σxᵢpᵢ; E(aX + b) = aE(X) + b.",
        "D(X) = E(X²) − (E(X))²; σ = √D(X); D(aX + b) = a²D(X).",
      ],
      quiz: [
        {
          prompt: "Slučajna promenljiva X uzima vrednosti 1, 2 i 3 sa verovatnoćama 0,2, 0,5 i 0,3. Koliko je E(X)? Odgovor napiši kao decimalan broj.",
          answer: "2.1",
          kind: "decimal",
          explanation: "E(X) = 1·0,2 + 2·0,5 + 3·0,3 = 0,2 + 1 + 0,9 = 2,1.",
          steps: [
            "Pomnoži svaku vrednost njenom verovatnoćom: 0,2; 1,0; 0,9.",
            "Saberi: 0,2 + 1,0 + 0,9 = 2,1.",
          ],
        },
        {
          prompt: "Koliko je E(X) za bacanje pravilne kocke?",
          answer: "3,5",
          options: ["3", "4", "3,5", "3,25"],
          explanation: "E(X) = (1 + 2 + 3 + 4 + 5 + 6)/6 = 21/6 = 3,5.",
          steps: ["Saberi vrednosti: 1 + 2 + 3 + 4 + 5 + 6 = 21.", "Podeli sa 6: 21/6 = 3,5."],
        },
        {
          prompt: "Ako je E(X) = 3 i E(X²) = 13, koliko je D(X)?",
          answer: "4",
          kind: "integer",
          explanation: "D(X) = E(X²) − (E(X))² = 13 − 3² = 13 − 9 = 4.",
          steps: ["Uvrsti E(X) = 3 i E(X²) = 13 u formulu.", "Izračunaj 13 − 9 = 4."],
        },
        {
          prompt: "Ako je E(X) = 5 i D(X) = 4, koliko je E(3X − 2) i D(3X − 2)?",
          answer: "13 i 36",
          options: ["13 i 12", "10 i 36", "13 i 36", "15 i 4"],
          explanation: "E(3X − 2) = 3·5 − 2 = 13, a D(3X − 2) = 3²·D(X) = 9·4 = 36.",
          steps: ["Izračunaj E(3X − 2) = 3E(X) − 2 = 13.", "Izračunaj D(3X − 2) = 9D(X) = 36."],
        },
        {
          prompt: "Koji uslov moraju da zadovoljavaju verovatnoće p₁, ..., pₙ u zakonu raspodele diskretne slučajne promenljive?",
          answer: "pᵢ ≥ 0 i Σpᵢ = 1",
          options: [
            "pᵢ ≤ 1 i Σpᵢ = n",
            "pᵢ ≥ 0 i Σpᵢ = 1",
            "pᵢ > 0 i Σpᵢ = 0",
            "Σpᵢ = 1 bez ograničenja na pᵢ",
          ],
          explanation: "Verovatnoće pojedinih vrednosti su nenegativni brojevi i ukupna verovatnoća svih mogućih ishoda jednaka je 1.",
          steps: [
            "Svaka verovatnoća je broj između 0 i 1, pa je pᵢ ≥ 0.",
            "Svi mogući ishodi su obuhvaćeni, pa je Σpᵢ = 1.",
          ],
        },
      ],
    },
    {
      slug: "binomna-raspodela",
      unitId: "s3-verovatnoca-statistika",
      title: "Binomna raspodela",
      summary: "Naučićeš Bernulijev eksperiment, formulu binomne raspodele, očekivanje i disperziju i primenićeš ih na ponavljane eksperimente.",
      plainTalk:
        "Zamisli da isti eksperiment ponavljaš n puta nezavisno jedan od drugog, a u svakom ponavljanju zanima te samo da li se dogodio uspeh (sa verovatnoćom p) ili neuspeh (sa verovatnoćom q = 1 − p). Tada broj uspeha X ima binomnu raspodelu B(n, p), a verovatnoća da se uspeh javi tačno k puta iznosi P(X = k) = C(n, k)·pᵏ·qⁿ⁻ᵏ. Očekivani broj uspeha je E(X) = np, a disperzija D(X) = npq.",
      why: "Binomna raspodela je najvažnija raspodela za ponavljane nezavisne eksperimente — od bacanja novčića i kocke do kontrole kvaliteta i uzorkovanja u industriji i medicini.",
      uses: [
        "Računanje verovatnoće broja pogodaka u ponavljanim bacanjima novčića ili kocke",
        "Kontrola kvaliteta i broj neispravnih proizvoda u seriji",
        "Ocena šansi za tačan broj pogođenih pitanja na testu sa ponuđenim odgovorima",
      ],
      notes: [
        {
          title: "Bernulijev eksperiment",
          text: "Izvodimo n nezavisnih ponavljanja istog eksperimenta sa dva ishoda: uspeh se u svakom ponavljanju javlja sa istom verovatnoćom p, a neuspeh sa verovatnoćom q = 1 − p. Slučajna promenljiva X je broj uspeha u n ponavljanja.",
          formula: "P(uspeh) = p · P(neuspeh) = q = 1 − p",
        },
        {
          title: "Binomna raspodela",
          text: "Ako X ima binomnu raspodelu B(n, p), verovatnoća da se uspeh javi tačno k puta iznosi C(n, k)·pᵏ·qⁿ⁻ᵏ, za k = 0, 1, …, n. Zbir svih tih verovatnoća jednak je 1.",
          formula: "P(X = k) = C(n, k)·pᵏ·(1 − p)ⁿ⁻ᵏ",
        },
        {
          title: "Binomni koeficijent",
          text: "Binomni koeficijent C(n, k) broji na koliko načina se od n ponavljanja može izabrati k uspeha; računamo ga preko faktorijela ili skraćivanjem, uz C(n, 0) = C(n, n) = 1.",
          formula: "C(n, k) = [[n!/k!(n − k)!]] = [[n(n − 1)···(n − k + 1)/k!]]",
        },
        {
          title: "Očekivanje i disperzija",
          text: "Za slučajnu promenljivu X ~ B(n, p) očekivani broj uspeha je n·p, disperzija je n·p·q, a standardna devijacija je √(n·p·q).",
          formula: "E(X) = n·p · D(X) = n·p·(1 − p) · σ = √(n·p·q)",
        },
        {
          title: "Bar jedan uspeh",
          text: "Verovatnoća da se u n ponavljanja javi bar jedan uspeh je 1 − P(nijedan uspeh) = 1 − qⁿ. Suprotan događaj je često lakše izračunati.",
          formula: "P(X ≥ 1) = 1 − (1 − p)ⁿ",
        },
      ],
      examples: [
        {
          problem: "Bacamo pravilnu kocku četiri puta. Kolika je verovatnoća da se šestica javi tačno dva puta?",
          steps: [
            { work: "n = 4, p = 1/6, q = 5/6, k = 2.", note: "Radi se o binomnoj raspodeli B(4, 1/6)." },
            { work: "P(X = 2) = C(4, 2)·(1/6)²·(5/6)².", note: "Formula binomne raspodele." },
            { work: "C(4, 2) = (4·3)/(2·1) = 6.", note: "Binomni koeficijent." },
            {
              work: "P = 6·(1/36)·(25/36) = 150/1296 = 25/216 ≈ 0,116.",
              note: "Skratimo sa 6; verovatnoća je oko 11,6%.",
            },
          ],
          answer: "P(X = 2) = 25/216 ≈ 0,116.",
        },
        {
          problem: "Novčić se baca pet puta. Kolika je verovatnoća da se glava javi bar jednom? Koliko je E(X) i D(X)?",
          steps: [
            { work: "n = 5, p = 1/2, q = 1/2; X ~ B(5, 1/2).", note: "Broj glava u pet bacanja." },
            {
              work: "P(X ≥ 1) = 1 − P(X = 0) = 1 − (1/2)⁵ = 1 − 1/32 = 31/32.",
              note: "Suprotan događaj je da nijednom ne padne glava.",
            },
            { work: "E(X) = n·p = 5·1/2 = 2,5.", note: "Očekivani broj glava." },
            { work: "D(X) = n·p·q = 5·1/2·1/2 = 5/4 = 1,25.", note: "Disperzija raspodele." },
          ],
          answer: "P(X ≥ 1) = 31/32, E(X) = 2,5, D(X) = 1,25.",
        },
        {
          problem: "Test ima 10 pitanja sa po 4 ponuđena odgovora, a student pogađa nasumično. Izračunati E(X), D(X) i verovatnoću da tačno pogodi 2 pitanja.",
          steps: [
            { work: "n = 10, p = 1/4, q = 3/4; X ~ B(10, 1/4).", note: "Nasumičan izbor od 4 odgovora." },
            {
              work: "E(X) = 10·1/4 = 2,5; D(X) = 10·1/4·3/4 = 30/16 = 15/8 = 1,875.",
              note: "Očekivano 2,5 pogođenih pitanja.",
            },
            {
              work: "P(X = 2) = C(10, 2)·(1/4)²·(3/4)⁸ = 45·3⁸/4¹⁰.",
              note: "C(10, 2) = 45, a 3⁸ = 6561.",
            },
            {
              work: "= 45·6561/1048576 = 295245/1048576 ≈ 0,2816.",
              note: "Verovatnoća je oko 28,2%.",
            },
          ],
          answer: "E(X) = 2,5, D(X) = 15/8 = 1,875, P(X = 2) = 295245/1048576 ≈ 0,2816.",
        },
      ],
      watchOut: [
        "U binomnoj raspodeli stepeni verovatnoća moraju da odgovaraju broju ponavljanja: pᵏ i qⁿ⁻ᵏ, a ne pⁿ i qᵏ; za n = 4 i k = 2 to je (1/6)²·(5/6)².",
        "Verovatnoća da se uspeh javi bar jednom nije n·p: za n = 5 i p = 1/2 ona iznosi 1 − (1/2)⁵ = 31/32, a ne 5/2.",
        "Kod računanja C(n, k) ne množi n sa k: C(10, 2) = (10·9)/(2·1) = 45, a ne 20.",
      ],
      keyPoints: [
        "X ~ B(n, p): P(X = k) = C(n, k)·pᵏ·(1 − p)ⁿ⁻ᵏ.",
        "E(X) = np, D(X) = np(1 − p), σ = √(npq).",
        "P(X ≥ 1) = 1 − (1 − p)ⁿ.",
        "C(n, k) = n!/(k!(n − k)!), C(n, 0) = C(n, n) = 1.",
      ],
      quiz: [
        {
          prompt: "Kolika je verovatnoća da se pri bacanju pravilnog novčića 3 puta glava javi tačno 2 puta? Odgovor napiši kao decimalan broj.",
          answer: "0.375",
          kind: "decimal",
          explanation: "X ~ B(3, 1/2), pa je P(X = 2) = C(3, 2)·(1/2)²·(1/2)¹ = 3·(1/8) = 3/8 = 0,375.",
          steps: ["Izračunaj C(3, 2) = 3.", "Pomnoži: 3·(1/2)³ = 3/8 = 0,375."],
        },
        {
          prompt: "X ima binomnu raspodelu B(6, 1/3). Koliko je E(X)?",
          answer: "2",
          options: ["4", "3", "2", "18"],
          explanation: "Za binomnu raspodelu E(X) = n·p = 6·(1/3) = 2.",
          steps: ["Primeni E(X) = n·p sa n = 6 i p = 1/3.", "Izračunaj 6·(1/3) = 2."],
        },
        {
          prompt: "Koliko je C(5, 2)?",
          answer: "10",
          kind: "integer",
          explanation: "C(5, 2) = 5!/(2!·3!) = (5·4)/(2·1) = 20/2 = 10.",
          steps: ["Napiši C(5, 2) = (5·4)/(2·1).", "Izračunaj 20/2 = 10."],
        },
        {
          prompt: "Za slučajnu promenljivu X ~ B(n, p) disperzija D(X) iznosi...",
          answer: "np(1 − p)",
          options: ["np", "n²p", "p(1 − p)", "np(1 − p)"],
          explanation: "Kod binomne raspodele D(X) = n·p·q, gde je q = 1 − p, pa je D(X) = np(1 − p).",
          steps: ["Seti se da je q = 1 − p.", "Formula za disperziju je D(X) = n·p·q = np(1 − p)."],
        },
        {
          prompt: "Kolika je verovatnoća da se pri dva bacanja pravilne kocke javi bar jedna šestica? Odgovor napiši kao redukovan razlomak.",
          answer: "11/36",
          kind: "fraction",
          explanation: "Suprotan događaj je da nijednom ne padne šestica; njegova verovatnoća je (5/6)² = 25/36, pa je tražena verovatnoća 1 − 25/36 = 11/36.",
          steps: ["Izračunaj P(nijedna šestica) = (5/6)² = 25/36.", "Oduzmi od 1: 1 − 25/36 = 11/36."],
        },
      ],
    },
    {
      slug: "mere-centralne-tendencije-i-rasipanja",
      unitId: "s3-verovatnoca-statistika",
      title: "Mere centralne tendencije i rasipanja",
      summary: "Naučićeš aritmetičku sredinu, medijanu, modus, kvartile, varijansu, standardnu devijaciju i koeficijent varijacije.",
      plainTalk:
        "Mere centralne tendencije govore gde je sredina skupa podataka: aritmetička sredina je prosek svih vrednosti, medijana je srednja vrednost uređenog niza, a modus je najčešća vrednost. Da bismo znali koliko su podaci zbijeni ili raštrkani oko te sredine, koristimo mere rasipanja — opseg, interkvartilnu razliku, varijansu i standardnu devijaciju. Varijansa je prosečno kvadrirano odstupanje od aritmetičke sredine, a koeficijent varijacije izražava standardnu devijaciju u procentima od sredine i služi za poređenje skupova sa različitim jedinicama.",
      why: "Statističke mere omogućavaju da skup podataka opišemo sa nekoliko brojeva, uporedimo različite skupove i prepoznamo kada nas prosečna vrednost može obmanuti zbog ekstremnih podataka.",
      uses: [
        "Analiza ocena, rezultata testova i anketa u školi",
        "Poređenje varijabilnosti plata, cena i proizvodnje u ekonomiji",
        "Kontrola kvaliteta i praćenje odstupanja u proizvodnji i medicini",
      ],
      notes: [
        {
          title: "Aritmetička sredina",
          text: "Aritmetička sredina je zbir svih vrednosti podeljen njihovim brojem; za podatke sa frekvencijama x̄ = Σfᵢxᵢ/N, gde je N = Σfᵢ. Osetljiva je na ekstremno velike ili male vrednosti.",
          formula: "x̄ = [[Σxᵢ/n]] = [[Σfᵢxᵢ/N]]",
        },
        {
          title: "Medijana i modus",
          text: "Medijana Me je srednji član uređenog niza: za neparan n to je srednji član, a za n = 2m aritmetička sredina dva srednja člana. Modus Mo je vrednost sa najvećom frekvencijom; može biti više modusa ili ih nema.",
          formula: "n = 2m + 1 ⇒ Me = xₘ₊₁ · n = 2m ⇒ Me = [[xₘ + xₘ₊₁/2]]",
        },
        {
          title: "Kvartili i opseg",
          text: "Kvartili Q₁, Q₂ = Me i Q₃ dele uređeni niz na četiri približno jednaka dela, a interkvartilna razlika IQR = Q₃ − Q₁ meri rasipanje srednjih 50% podataka. Opseg (raspon) je razlika najveće i najmanje vrednosti.",
          formula: "IQR = Q₃ − Q₁ · R = xmax − xmin",
        },
        {
          title: "Varijansa i standardna devijacija",
          text: "Varijansa je prosečno kvadrirano odstupanje podataka od sredine. Za ceo skup od N podataka računamo σ² = Σ(xᵢ − x̄)²/N = Σxᵢ²/N − x̄², a za uzorak od n podataka koristimo s² = Σ(xᵢ − x̄)²/(n − 1). Standardna devijacija je koren varijanse.",
          formula: "σ² = [[Σ(xᵢ − x̄)²/N]] = [[Σxᵢ²/N]] − x̄² · σ = √σ²",
        },
        {
          title: "Koeficijent varijacije",
          text: "Koeficijent varijacije KV je standardna devijacija izražena u procentima aritmetičke sredine. Koristimo ga za poređenje rasipanja skupova sa različitim jedinicama ili znatno različitim sredinama.",
          formula: "KV = [[s/x̄]] · 100%",
        },
      ],
      examples: [
        {
          problem: "Za podatke 4, 7, 7, 9, 13 odrediti aritmetičku sredinu, medijanu, modus, varijansu i standardnu devijaciju celog skupa.",
          steps: [
            { work: "x̄ = (4 + 7 + 7 + 9 + 13)/5 = 40/5 = 8.", note: "Zbir je 40, a broj podataka 5." },
            {
              work: "Uređeni niz 4, 7, 7, 9, 13 ima 5 članova, pa je medijana treći član: Me = 7.",
              note: "Za neparan broj podataka medijana je srednji član.",
            },
            {
              work: "Vrednost 7 se javlja dva puta, više od ostalih, pa je Mo = 7.",
              note: "Modus je najfrekventnija vrednost.",
            },
            {
              work: "σ² = ((4 − 8)² + (7 − 8)² + (7 − 8)² + (9 − 8)² + (13 − 8)²)/5 = (16 + 1 + 1 + 1 + 25)/5 = 44/5 = 8,8.",
              note: "Kvadrirana odstupanja od sredine 8.",
            },
            { work: "σ = √8,8 ≈ 2,97.", note: "Standardna devijacija je koren varijanse." },
          ],
          answer: "x̄ = 8, Me = 7, Mo = 7, σ² = 8,8, σ ≈ 2,97.",
        },
        {
          problem: "U tabeli su date vrednosti obeležja 1, 2, 3, 4 sa frekvencijama 5, 10, 3, 2. Odrediti aritmetičku sredinu, medijanu, modus i varijansu.",
          steps: [
            { work: "N = 5 + 10 + 3 + 2 = 20.", note: "Ukupan broj podataka." },
            {
              work: "x̄ = (5·1 + 10·2 + 3·3 + 2·4)/20 = (5 + 20 + 9 + 8)/20 = 42/20 = 2,1.",
              note: "Zbir proizvoda fᵢxᵢ podeljen sa N.",
            },
            {
              work: "Kumulativne frekvencije su 5, 15, 18, 20; pošto je N = 20, medijana je prosek 10. i 11. podatka, a oba pripadaju vrednosti 2, pa je Me = 2.",
              note: "Deseti i jedanaesti podatak su u grupi vrednosti 2.",
            },
            { work: "Modus je 2 jer je njegova frekvencija 10 najveća.", note: "Najčešća vrednost." },
            {
              work: "Σfᵢxᵢ² = 5·1 + 10·4 + 3·9 + 2·16 = 5 + 40 + 27 + 32 = 104, pa je σ² = 104/20 − 2,1² = 5,2 − 4,41 = 0,79.",
              note: "Formula σ² = Σfᵢxᵢ²/N − x̄².",
            },
          ],
          answer: "x̄ = 2,1, Me = 2, Mo = 2, σ² = 0,79.",
        },
        {
          problem: "Skup A ima aritmetičku sredinu 50 i standardnu devijaciju 5, a skup B sredinu 20 i standardnu devijaciju 3. Koji skup ima relativno veće rasipanje?",
          steps: [
            { work: "KV(A) = (5/50)·100% = 10%.", note: "Koeficijent varijacije skupa A." },
            { work: "KV(B) = (3/20)·100% = 15%.", note: "Koeficijent varijacije skupa B." },
            {
              work: "Pošto je 15% > 10%, skup B ima relativno veće rasipanje u odnosu na svoju sredinu.",
              note: "Koeficijent varijacije je mera relativnog rasipanja.",
            },
          ],
          answer: "Skup B, jer je KV(B) = 15% > KV(A) = 10%.",
        },
      ],
      watchOut: [
        "Kod varijanse se kvadriraju odstupanja od sredine, a ne same vrednosti: za podatke 2, 4, 6 sredina je 4, a odstupanja su −2, 0, 2, pa je σ² = (4 + 0 + 4)/3 = 8/3.",
        "Medijana zahteva uređen niz: za podatke 3, 7, 2, 9, 4, 8 srednja dva člana uređenog niza 2, 3, 4, 7, 8, 9 su 4 i 7, pa je Me = 5,5.",
        "Koeficijent varijacije deli standardnu devijaciju sredinom, a ne obrnuto: KV = (s/x̄)·100%; za x̄ = 50 i s = 5 to je 10%.",
      ],
      keyPoints: [
        "x̄ = Σxᵢ/n (ili Σfᵢxᵢ/N), Me je srednji član uređenog niza, Mo je najčešća vrednost.",
        "IQR = Q₃ − Q₁, opseg R = xmax − xmin.",
        "σ² = Σ(xᵢ − x̄)²/N = Σxᵢ²/N − x̄², σ = √σ² (za uzorak s² sa n − 1).",
        "KV = (s/x̄)·100% meri relativno rasipanje.",
      ],
      quiz: [
        {
          prompt: "Podaci su 2, 4, 5, 7, 9. Kolika je aritmetička sredina? Odgovor napiši kao decimalan broj.",
          answer: "5.4",
          kind: "decimal",
          explanation: "Zbir podataka je 2 + 4 + 5 + 7 + 9 = 27, a broj podataka 5, pa je x̄ = 27/5 = 5,4.",
          steps: ["Saberi podatke: 2 + 4 + 5 + 7 + 9 = 27.", "Podeli brojem podataka: 27/5 = 5,4."],
        },
        {
          prompt: "Koja je medijana niza 3, 7, 2, 9, 4, 8?",
          answer: "5,5",
          options: ["4", "5", "5,5", "7"],
          explanation: "Uređeni niz je 2, 3, 4, 7, 8, 9; srednja dva člana su 4 i 7, pa je medijana (4 + 7)/2 = 5,5.",
          steps: [
            "Uredi niz: 2, 3, 4, 7, 8, 9.",
            "Pošto je 6 podataka, uzmi prosek trećeg i četvrtog: (4 + 7)/2 = 5,5.",
          ],
        },
        {
          prompt: "Koliki je modus niza 5, 2, 7, 2, 9, 2, 5?",
          answer: "2",
          kind: "integer",
          explanation: "Vrednost 2 se javlja tri puta, vrednost 5 dva puta, a ostale po jednom, pa je modus 2.",
          steps: [
            "Prebroj pojavljivanja: 2 se javlja 3 puta, 5 dva puta, 7 i 9 po jednom.",
            "Najfrekventnija vrednost je 2, pa je Mo = 2.",
          ],
        },
        {
          prompt: "Kolika je varijansa (za populaciju) podataka 2, 4, 6?",
          answer: "8/3",
          options: ["2", "4", "8", "8/3"],
          explanation: "Sredina je 4, odstupanja su −2, 0, 2, pa je σ² = ((−2)² + 0² + 2²)/3 = 8/3.",
          steps: [
            "Izračunaj sredinu: (2 + 4 + 6)/3 = 4.",
            "Kvadriraj odstupanja: 4, 0, 4; podeli sa 3: σ² = 8/3.",
          ],
        },
        {
          prompt: "Koja od navedenih veličina je mera centralne tendencije?",
          answer: "medijana",
          options: ["standardna devijacija", "interkvartilna razlika", "opseg", "medijana"],
          explanation: "Medijana pokazuje središnju vrednost skupa podataka, pa je mera centralne tendencije; standardna devijacija, interkvartilna razlika i opseg su mere rasipanja.",
          steps: [
            "Mere centralne tendencije opisuju sredinu podataka: to su sredina, medijana i modus.",
            "Standardna devijacija, IQR i opseg opisuju rasipanje, pa je od ponuđenih jedino medijana mera centralne tendencije.",
          ],
        },
      ],
    },
    {
      slug: "osnove-statistike-i-interpretacija-podataka",
      unitId: "s3-verovatnoca-statistika",
      title: "Osnove statistike i interpretacija podataka",
      summary: "Naučićeš kako se prikupljaju i sređuju podaci, kako se crtaju i čitaju grafikoni i kako se pravilno tumače statistički rezultati.",
      plainTalk:
        "Statistika počinje pitanjem o populaciji — celom skupu koji nas zanima — a najčešće podatke prikupljamo na uzorku koji treba da je reprezentativan. Podatke sređujemo u frekvencijske tabele, grupišemo u klase ako su numerički i prikazujemo bar grafikonom, kružnim dijagramom, histogramom ili linijskim grafikonom. Na kraju je najvažnija interpretacija: pročitaj ose i razmere, uporedi sredinu i medijanu, uoči izuzetke i ne brkaj povezanost sa uzročno-posledičnom vezom.",
      why: "U savremenom svetu podaci su svuda — u vestima, nauci, medicini i poslovanju — a statistička pismenost pomaže da prepoznaš obmanjujuće grafikone i da na osnovu podataka doneseš ispravan zaključak.",
      uses: [
        "Čitanje i kritička analiza grafikona i izveštaja u medijima",
        "Obrada rezultata anketa i školskih istraživanja",
        "Priprema za studije i budući rad sa podacima u nauci i ekonomiji",
      ],
      notes: [
        {
          title: "Populacija, uzorak i obeležja",
          text: "Populacija je skup svih jedinica koje posmatramo, a uzorak je njen deo na osnovu koga zaključujemo o populaciji. Obeležja mogu biti numerička (diskretna ili neprekidna) ili kategorijska (nominalna ili ordinalna).",
          formula: "uzorak ⊂ populacija",
        },
        {
          title: "Frekvencije",
          text: "Apsolutna frekvencija fᵢ je broj pojavljivanja vrednosti xᵢ, relativna frekvencija je fᵢ/N (često u procentima), a kumulativna frekvencija je zbir frekvencija do te vrednosti ili klase. Važi Σfᵢ = N.",
          formula: "Σfᵢ = N · relativna frekvencija = [[fᵢ/N]] · 100%",
        },
        {
          title: "Grafički prikazi",
          text: "Kategorijske podatke prikazujemo bar grafikonom i kružnim (pita) dijagramom, a numeričke histogramom, poligonom frekvencija, linijskim grafikonom ili kutijom (box-plot). Kod kružnog dijagrama ugao sektora je relativna frekvencija puta 360°.",
          formula: "ugao sektora = [[fᵢ/N]] · 360°",
        },
        {
          title: "Grupisani podaci",
          text: "Neprekidne podatke grupišemo u klase (intervale) širine h; sredina klase je prosek njenih granica, a sredinu iz grupisanih podataka procenjujemo preko sredina klasa. Dobijena vrednost je približna.",
          formula: "x̄ ≈ [[Σfᵢxᵢ/N]] · sredina klase = [[donja + gornja/2]]",
        },
        {
          title: "Interpretacija i zamke",
          text: "Pri čitanju grafikona proveri da li osa počinje od nule, da li su razmere iste i šta je prikazano; uporedi sredinu i medijanu kada postoje ekstremi, imaj u vidu da korelacija ne dokazuje kauzalnost i proveri da li je uzorak reprezentativan.",
        },
      ],
      examples: [
        {
          problem: "U odeljenju od 25 učenika ocene su: 1 (2 učenika), 2 (5), 3 (9), 4 (6), 5 (3). Napraviti tabelu relativnih frekvencija i izračunati uglove sektora za kružni dijagram.",
          steps: [
            { work: "N = 2 + 5 + 9 + 6 + 3 = 25.", note: "Ukupan broj učenika." },
            {
              work: "Relativne frekvencije: 2/25 = 0,08 (8%); 5/25 = 0,20 (20%); 9/25 = 0,36 (36%); 6/25 = 0,24 (24%); 3/25 = 0,12 (12%).",
              note: "Podelimo svaku frekvenciju sa 25.",
            },
            { work: "Provera: 8 + 20 + 36 + 24 + 12 = 100%.", note: "Zbir relativnih frekvencija je 100%." },
            {
              work: "Uglovi: 0,08·360° = 28,8°; 0,20·360° = 72°; 0,36·360° = 129,6°; 0,24·360° = 86,4°; 0,12·360° = 43,2°.",
              note: "Ugao sektora je relativna frekvencija puta 360°.",
            },
          ],
          answer: "Relativne frekvencije: 8%, 20%, 36%, 24%, 12%; uglovi: 28,8°, 72°, 129,6°, 86,4°, 43,2°.",
        },
        {
          problem: "Visine 60 učenika grupisane su u klase: [150, 160) (8 učenika), [160, 170) (22), [170, 180) (20), [180, 190) (10). Odrediti sredine klasa i približnu aritmetičku sredinu.",
          steps: [
            {
              work: "Sredine klasa: (150 + 160)/2 = 155, (160 + 170)/2 = 165, (170 + 180)/2 = 175, (180 + 190)/2 = 185.",
              note: "Sredina klase je prosek granica intervala.",
            },
            { work: "Provera broja podataka: 8 + 22 + 20 + 10 = 60.", note: "Ukupno 60 učenika." },
            {
              work: "x̄ ≈ (8·155 + 22·165 + 20·175 + 10·185)/60 = (1240 + 3630 + 3500 + 1850)/60 = 10220/60.",
              note: "Množimo frekvencije sredinama klasa.",
            },
            { work: "x̄ ≈ 170,33 cm.", note: "Približna prosečna visina učenika." },
          ],
          answer: "x̄ ≈ 170,33 cm (najfrekventnija klasa je [160, 170)).",
        },
        {
          problem: "U sedmočlanoj ekipi šest članova zarađuje po 50 000 dinara, a jedan član 400 000 dinara. Uporediti aritmetičku sredinu i medijanu i objasniti koja mera bolje opisuje tipičnu zaradu.",
          steps: [
            {
              work: "Aritmetička sredina: (6·50 000 + 400 000)/7 = 700 000/7 = 100 000 dinara.",
              note: "Ekstremna plata jako podiže prosek.",
            },
            {
              work: "Uređeni niz je 50 000, 50 000, 50 000, 50 000, 50 000, 50 000, 400 000, pa je medijana četvrti član: 50 000 dinara.",
              note: "Medijana je otporna na ekstremne vrednosti.",
            },
            {
              work: "Medijana bolje opisuje tipičnu zaradu jer 6 od 7 članova zarađuje 50 000 dinara, dok je sredina od 100 000 podignuta zbog jednog izuzetno velikog podatka.",
              note: "Zato se u ovakvim primerima koristi medijana.",
            },
          ],
          answer: "Sredina je 100 000, medijana 50 000; tipičnu zaradu bolje opisuje medijana.",
        },
      ],
      watchOut: [
        "Kružni dijagram prikazuje procente, a ne apsolutne frekvencije: kategorija sa 12% podataka ima sektor od 0,12·360° = 43,2°, bez obzira na ukupan broj podataka.",
        "Kod grupisanih podataka koristi sredine klasa, a ne granice intervala: za klasu [160, 170) sredina je 165, pa je procena sredine u primeru 170,33 cm.",
        "Iz činjenice da su dve pojave povezane ne sledi da jedna uzrokuje drugu; provera reprezentativnosti uzorka i mogućih zajedničkih uzroka je obavezna.",
      ],
      keyPoints: [
        "Populacija je ceo skup, uzorak je njen reprezentativan deo.",
        "Relativna frekvencija je fᵢ/N (u procentima fᵢ/N·100%), a ugao sektora je fᵢ/N·360°.",
        "Kategorijski podaci: bar grafikon i pita; numerički: histogram, poligon, linijski, kutija.",
        "Grupisani podaci: sredina klase i x̄ ≈ Σfᵢxᵢ/N; korelacija nije kauzalnost.",
      ],
      quiz: [
        {
          prompt: "U odeljenju od 30 učenika, 12 učenika voli košarku. Koliko procenata odeljenja voli košarku?",
          answer: "40",
          kind: "integer",
          explanation: "Relativna frekvencija je 12/30 = 0,4, pa u procentima iznosi 0,4·100% = 40%.",
          steps: [
            "Podeli broj učenika koji vole košarku ukupnim brojem: 12/30 = 0,4.",
            "Pomnoži sa 100%: 0,4·100% = 40%.",
          ],
        },
        {
          prompt: "Koliki je ugao sektora u kružnom dijagramu za kategoriju koja čini 25% podataka?",
          answer: "90°",
          options: ["45°", "90°", "60°", "120°"],
          explanation: "Ugao sektora je 0,25·360° = 90°.",
          steps: ["Pretvori procenat u razlomak: 25% = 0,25.", "Pomnoži sa 360°: 0,25·360° = 90°."],
        },
        {
          prompt: "Grupisani podaci su u klasama [10, 20) sa frekvencijom 5 i [20, 30) sa frekvencijom 15. Kolika je približna aritmetička sredina preko sredina klasa? Odgovor napiši kao decimalan broj.",
          answer: "22.5",
          kind: "decimal",
          explanation: "Sredine klasa su 15 i 25, pa je x̄ ≈ (5·15 + 15·25)/20 = (75 + 375)/20 = 450/20 = 22,5.",
          steps: [
            "Odredi sredine klasa: (10 + 20)/2 = 15 i (20 + 30)/2 = 25.",
            "Izračunaj x̄ ≈ (5·15 + 15·25)/20 = 450/20 = 22,5.",
          ],
        },
        {
          prompt: "Šta je populacija u statističkom istraživanju?",
          answer: "Ceo skup jedinica o kome želimo da zaključujemo",
          options: [
            "Deo skupa koji se anketira",
            "Tabela frekvencija",
            "Aritmetička sredina",
            "Ceo skup jedinica o kome želimo da zaključujemo",
          ],
          explanation: "Populacija je ceo skup jedinica posmatranja o kome želimo da donesemo zaključak, a uzorak je njen deo koji stvarno ispitujemo.",
          steps: [
            "Populacija obuhvata sve jedinice koje nas zanimaju.",
            "Deo populacije na kome prikupljamo podatke je uzorak.",
          ],
        },
        {
          prompt: "Grafikoni pokazuju da su prodaja sladoleda i potrošnja električne energije veće u letnjim mesecima. Šta je najispravniji zaključak?",
          answer: "Postoji povezanost, ali ne možemo zaključiti da sladoled uzrokuje potrošnju struje.",
          options: [
            "Sladoled uzrokuje veću potrošnju struje.",
            "Potrošnja struje uzrokuje prodaju sladoleda.",
            "Postoji povezanost, ali ne možemo zaključiti da sladoled uzrokuje potrošnju struje.",
            "Podaci su sigurno netačni.",
          ],
          explanation: "Korelacija između dve pojave ne dokazuje uzročno-posledičnu vezu; obe veličine mogu zavisiti od zajedničkog uzroka, na primer toplog vremena.",
          steps: [
            "Grafikoni pokazuju da se dve pojave javljaju zajedno u letnjim mesecima.",
            "Zajednička pojava ne dokazuje da jedna izaziva drugu — moguć je zajednički uzrok (toplo vreme).",
          ],
        },
      ],
    },
  ],
};
