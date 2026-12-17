import type { SrednjaQuizItem } from "../types";

/** 5 additional practice questions for every year-3 lesson (keyed by lesson slug). */
export const year3Practice: Record<string, SrednjaQuizItem[]> = {
  "aritmeticki-niz": [
    {
      prompt: "U aritmetičkom nizu je a₅ = 17 i a₁₁ = 41. Koliko je prvi član a₁?",
      answer: "1",
      kind: "integer",
      explanation: "Razlika je d = (a₁₁ − a₅)/(11 − 5) = (41 − 17)/6 = 4, pa je a₁ = a₅ − 4d = 17 − 16 = 1.",
      steps: [
        "Odredi razliku: d = (41 − 17)/(11 − 5) = 24/6 = 4.",
        "Iz a₅ = a₁ + 4d sledi a₁ = 17 − 4·4 = 1.",
        "Provera: a₁₁ = 1 + 10·4 = 41.",
      ],
    },
    {
      prompt: "Koliki je zbir svih članova aritmetičkog niza 5, 9, 13, ..., 97?",
      answer: "1224",
      kind: "integer",
      explanation:
        "Prvi član je a₁ = 5, razlika d = 4, a poslednji član je 97 = 5 + (n − 1)·4, odakle je n = 24. Zbir je S₂₄ = (24/2)(5 + 97) = 12·102 = 1224.",
      steps: [
        "Odredi d = 9 − 5 = 4.",
        "Iz 97 = 5 + (n − 1)·4 sledi n − 1 = 23, pa je n = 24.",
        "Izračunaj S₂₄ = (24/2)(5 + 97) = 12·102 = 1224.",
      ],
    },
    {
      prompt: "Ako je opšti član aritmetičkog niza aₙ = 3n − 7, kolika je razlika tog niza d?",
      answer: "3",
      options: ["−3", "7", "3", "−7"],
      explanation:
        "Razlika je aₙ₊₁ − aₙ = (3(n + 1) − 7) − (3n − 7) = 3n + 3 − 7 − 3n + 7 = 3.",
      steps: [
        "Zapiši sledeći član: aₙ₊₁ = 3(n + 1) − 7 = 3n − 4.",
        "Oduzmi: aₙ₊₁ − aₙ = (3n − 4) − (3n − 7) = 3.",
      ],
    },
    {
      prompt: "Brojevi 4, x i 18 su tri uzastopna člana aritmetičkog niza. Koliko je x?",
      answer: "11",
      options: ["7", "11", "14", "22"],
      explanation:
        "Srednji član aritmetičkog niza je aritmetička sredina susednih članova, pa je x = (4 + 18)/2 = 22/2 = 11.",
      steps: [
        "Postavi jednakost 2x = 4 + 18.",
        "Izračunaj 2x = 22, pa je x = 11.",
        "Provera: razlike su 11 − 4 = 7 i 18 − 11 = 7, pa su članovi zaista uzastopni.",
      ],
    },
    {
      prompt:
        "Prvi član aritmetičkog niza je 1,5, a peti član je 7,5. Kolika je razlika niza d? Odgovor napiši kao decimalan broj.",
      answer: "1.5",
      kind: "decimal",
      explanation: "Za peti član važi a₅ = a₁ + 4d, pa je 7,5 = 1,5 + 4d. Sledi 4d = 6, odnosno d = 1,5.",
      steps: [
        "Uvrsti poznate vrednosti: 7,5 = 1,5 + 4d.",
        "Oduzmi 1,5: 4d = 6.",
        "Podeli sa 4: d = 1,5.",
      ],
    },
  ],
  "geometrijski-niz": [
    {
      prompt: "U geometrijskom nizu je a₁ = 5 i q = −2. Koliko je četvrti član a₄?",
      answer: "-40",
      kind: "integer",
      explanation: "Opšti član je aₙ = a₁·qⁿ⁻¹, pa je a₄ = 5·(−2)³ = 5·(−8) = −40.",
      steps: [
        "Uvrsti n = 4: a₄ = 5·(−2)⁴⁻¹ = 5·(−2)³.",
        "Izračunaj (−2)³ = −8.",
        "Pomnoži: a₄ = 5·(−8) = −40.",
      ],
    },
    {
      prompt: "Koliki je zbir prvih šest članova geometrijskog niza sa a₁ = 2 i q = 3?",
      answer: "728",
      kind: "integer",
      explanation:
        "Za q ≠ 1 zbir prvih n članova je Sₙ = a₁(qⁿ − 1)/(q − 1). Za n = 6, a₁ = 2 i q = 3 dobijamo S₆ = 2·(3⁶ − 1)/(3 − 1) = 2·728/2 = 728.",
      steps: [
        "Izračunaj 3⁶ = 729, pa je 3⁶ − 1 = 728.",
        "Uvrsti u formulu: S₆ = 2·728/(3 − 1).",
        "Podeli: S₆ = 1456/2 = 728.",
      ],
    },
    {
      prompt: "U geometrijskom nizu sa pozitivnim članovima je a₁ = 3 i a₄ = 24. Koliko je količnik q?",
      answer: "2",
      options: ["3", "4", "2", "8"],
      explanation: "Iz a₄ = a₁·q³ sledi 24 = 3·q³, odnosno q³ = 8. Pošto su članovi pozitivni, q = 2.",
      steps: [
        "Podeli a₄ sa a₁: q³ = 24/3 = 8.",
        "Koreni: q = 2 jer je 2³ = 8.",
        "Provera: 3, 6, 12, 24 zaista ima količnik 2.",
      ],
    },
    {
      prompt: "Za koji količnik q beskonačan geometrijski niz sa a₁ ≠ 0 ima konačan zbir?",
      answer: "|q| < 1",
      options: ["q > 1", "|q| < 1", "q < −1", "|q| ≥ 1"],
      explanation:
        "Beskonačan geometrijski niz konvergira samo kada apsolutna vrednost količnika zadovoljava |q| < 1; tada je zbir S = a₁/(1 − q).",
      steps: [
        "Članovi niza su a₁·qⁿ⁻¹; za konačan zbir oni moraju da teže nuli.",
        "qⁿ → 0 važi tačno za |q| < 1, pa je tada S = a₁/(1 − q).",
      ],
    },
    {
      prompt:
        "Koliki je zbir beskonačnog geometrijskog niza sa a₁ = 4 i q = −1/2? Odgovor napiši kao redukovan razlomak.",
      answer: "8/3",
      kind: "fraction",
      explanation:
        "Pošto je |q| = 1/2 < 1, niz konvergira i zbir je S = a₁/(1 − q) = 4/(1 + 1/2) = 4/(3/2) = 8/3.",
      steps: [
        "Proveri uslov: |−1/2| = 1/2 < 1, pa zbir postoji.",
        "Uvrsti u formulu: S = 4/(1 − (−1/2)) = 4/(3/2).",
        "Izračunaj: 4·(2/3) = 8/3.",
      ],
    },
  ],
  "matematicka-indukcija": [
    {
      prompt:
        "Koristeći formulu 1² + 2² + ... + n² = n(n + 1)(2n + 1)/6, izračunaj 1² + 2² + ... + 10².",
      answer: "385",
      kind: "integer",
      explanation: "Za n = 10 formula daje 10·11·21/6 = 2310/6 = 385.",
      steps: [
        "Uvrsti n = 10: 10·(10 + 1)·(2·10 + 1)/6.",
        "Izračunaj brojilac: 10·11·21 = 2310.",
        "Podeli sa 6: 2310/6 = 385.",
      ],
    },
    {
      prompt:
        "Ako važi formula 1³ + 2³ + ... + n³ = (n(n + 1)/2)², koliko je 1³ + 2³ + ... + 5³?",
      answer: "225",
      kind: "integer",
      explanation: "Za n = 5 unutrašnja zagrada je 5·6/2 = 15, pa je zbir kubova 15² = 225.",
      steps: [
        "Izračunaj 5·(5 + 1)/2 = 5·6/2 = 15.",
        "Kvadriraj: 15² = 225.",
      ],
    },
    {
      prompt: "Šta predstavlja indukcijska pretpostavka u dokazu matematičkom indukcijom?",
      answer: "Tvrdnju da P(n) važi za n = k za neko k ≥ n₀",
      options: [
        "Tvrdnju da P(n) važi za sve n ∈ ℕ",
        "Proveru baze P(n₀)",
        "Tvrdnju da P(n) važi za n = k za neko k ≥ n₀",
        "Tvrdnju koju tek treba dokazati za n = k + 1",
      ],
      explanation:
        "U indukcijskom koraku pretpostavljamo da tvrdnja P(k) važi za neko proizvoljno k ≥ n₀, a zatim iz te pretpostavke dokazujemo P(k + 1).",
      steps: [
        "Baza je provera P(n₀) i ona prethodi pretpostavci.",
        "Indukcijska pretpostavka glasi: P(k) važi za neko k ≥ n₀.",
        "Cilj koraka je da se iz P(k) izvede P(k + 1).",
      ],
    },
    {
      prompt:
        "U dokazu indukcijom da je 3²ⁿ⁺¹ + 2ⁿ⁺² deljivo sa 7, pretpostavka je da je 3²ᵏ⁺¹ + 2ᵏ⁺² = 7m. Čemu je tada jednako 3²ᵏ⁺³ + 2ᵏ⁺³?",
      answer: "7(9m − 2ᵏ⁺²)",
      options: [
        "7(9m + 2ᵏ⁺²)",
        "9·7m + 2·2ᵏ⁺²",
        "7(2m − 9·2ᵏ⁺²)",
        "7(9m − 2ᵏ⁺²)",
      ],
      explanation:
        "Prepišimo izraz preko pretpostavke: 3²ᵏ⁺³ + 2ᵏ⁺³ = 9·3²ᵏ⁺¹ + 2·2ᵏ⁺² = 9(3²ᵏ⁺¹ + 2ᵏ⁺²) − 7·2ᵏ⁺² = 9·7m − 7·2ᵏ⁺² = 7(9m − 2ᵏ⁺²).",
      steps: [
        "Zapiši 3²ᵏ⁺³ = 9·3²ᵏ⁺¹ i 2ᵏ⁺³ = 2·2ᵏ⁺².",
        "Dodaj i oduzmi 9·2ᵏ⁺²: 9(3²ᵏ⁺¹ + 2ᵏ⁺²) − 7·2ᵏ⁺².",
        "Uvrsti pretpostavku 3²ᵏ⁺¹ + 2ᵏ⁺² = 7m: 9·7m − 7·2ᵏ⁺² = 7(9m − 2ᵏ⁺²).",
      ],
    },
    {
      prompt:
        "Ako je 1 + 4 + 7 + ... + (3n − 2) = n(3n − 1)/2, koliki je zbir prvih 8 članova tog niza?",
      answer: "92",
      kind: "integer",
      explanation: "Za n = 8 formula daje 8·(3·8 − 1)/2 = 8·23/2 = 4·23 = 92.",
      steps: [
        "Uvrsti n = 8 u formulu: 8·(24 − 1)/2.",
        "Izračunaj 8·23/2 = 184/2 = 92.",
        "Provera: poslednji član je 22, pa je zbir 8·(1 + 22)/2 = 92.",
      ],
    },
  ],
  "rekurentni-nizovi-i-granicna-vrednost-niza": [
    {
      prompt: "Rekurentni niz zadat je sa a₁ = 3 i aₙ₊₁ = aₙ + 2n. Koliko je a₄?",
      answer: "15",
      kind: "integer",
      explanation: "Računamo redom: a₂ = 3 + 2·1 = 5, a₃ = 5 + 2·2 = 9, a₄ = 9 + 2·3 = 15.",
      steps: [
        "Za n = 1: a₂ = a₁ + 2·1 = 3 + 2 = 5.",
        "Za n = 2: a₃ = 5 + 4 = 9.",
        "Za n = 3: a₄ = 9 + 6 = 15.",
      ],
    },
    {
      prompt:
        "Koliko je limₙ→∞ (5n² + 3)/(2n² − n + 1)? Odgovor napiši kao redukovan razlomak.",
      answer: "5/2",
      kind: "fraction",
      explanation:
        "Podeli brojilac i imenilac sa n²: (5 + 3/n²)/(2 − 1/n + 1/n²). Kada n → ∞, svi članovi sa 1/n teže nuli, pa je granica 5/2.",
      steps: [
        "Podeli svaki član sa n²: (5 + 3/n²)/(2 − 1/n + 1/n²).",
        "Iskoristi lim 1/n = 0 i lim 1/n² = 0.",
        "Dobija se 5/2.",
      ],
    },
    {
      prompt: "Koliko je limₙ→∞ (3n + 2)/(n² + 1)?",
      answer: "0",
      options: ["3", "1/3", "0", "∞"],
      explanation:
        "Podeli brojilac i imenilac sa n²: (3/n + 2/n²)/(1 + 1/n²) → 0/1 = 0. Stepen imenioca je veći od stepena brojioca, pa granica iznosi 0.",
      steps: [
        "Podeli sa n²: (3/n + 2/n²)/(1 + 1/n²).",
        "Kada n → ∞, brojilac teži 0, a imenilac 1.",
        "Granica je 0/1 = 0.",
      ],
    },
    {
      prompt:
        "Niz je zadat sa a₁ = 1 i aₙ₊₁ = √(aₙ + 2), pri čemu su svi članovi pozitivni. Ako niz konvergira ka L, koliko je L?",
      answer: "2",
      options: ["1", "2", "4", "−1"],
      explanation:
        "Granica zadovoljava L = √(L + 2), pa je L² = L + 2, odnosno L² − L − 2 = 0. Rešenja su L = 2 i L = −1; pošto su članovi pozitivni, L = 2.",
      steps: [
        "Uvrsti granicu u rekurentnu vezu: L = √(L + 2).",
        "Kvadriraj: L² = L + 2, pa je L² − L − 2 = 0.",
        "Faktoriši: (L − 2)(L + 1) = 0; rešenje L = −1 otpada jer su članovi pozitivni, pa je L = 2.",
      ],
    },
    {
      prompt: "Koliko je limₙ→∞ (1 + 2/n)ⁿ?",
      answer: "e²",
      options: ["e", "2e", "e²", "1"],
      explanation:
        "Koristimo važan limes limₙ→∞ (1 + 1/n)ⁿ = e. Zapiši (1 + 2/n)ⁿ = ((1 + 2/n)^(n/2))²; izraz u zagradi teži e, pa granica iznosi e².",
      steps: [
        "Prepiši izraz: (1 + 2/n)ⁿ = [(1 + 2/n)^(n/2)]².",
        "Kada n → ∞, izraz (1 + 2/n)^(n/2) teži broju e.",
        "Zato granica iznosi e².",
      ],
    },
  ],
  "granicna-vrednost-funkcije": [
    {
      prompt: "Koliko je limₓ→₂ (x² + x − 6)/(x − 2)?",
      answer: "5",
      kind: "integer",
      explanation:
        "Faktoriši brojilac: x² + x − 6 = (x − 2)(x + 3). Za x ≠ 2 izraz je jednak x + 3, pa granica iznosi 2 + 3 = 5.",
      steps: [
        "Uvrsti x = 2 da proveriš oblik: (4 + 2 − 6)/(2 − 2) = 0/0.",
        "Faktoriši: (x² + x − 6)/(x − 2) = (x − 2)(x + 3)/(x − 2) = x + 3.",
        "Uvrsti x = 2: 2 + 3 = 5.",
      ],
    },
    {
      prompt: "Koliko je limₓ→₀ (1 − cos x)/x²? Odgovor napiši kao redukovan razlomak.",
      answer: "1/2",
      kind: "fraction",
      explanation:
        "Pomnoži brojilac i imenilac sa 1 + cos x: (1 − cos²x)/(x²(1 + cos x)) = (sin x/x)²·1/(1 + cos x). Kada x → 0, dobija se 1²·1/(1 + 1) = 1/2.",
      steps: [
        "Proširi razlomak sa 1 + cos x: (1 − cos²x)/(x²(1 + cos x)).",
        "Iskoristi 1 − cos²x = sin²x: (sin x/x)²·1/(1 + cos x).",
        "Pusti x → 0: 1²·1/(1 + 1) = 1/2.",
      ],
    },
    {
      prompt: "Koliko je limₓ→₀ sin(2x)/sin(3x)?",
      answer: "2/3",
      options: ["3/2", "1", "2/3", "0"],
      explanation:
        "Zapiši sin(2x)/sin(3x) = (sin(2x)/(2x))·(3x/sin(3x))·(2/3). Kada x → 0, prva dva faktora teže 1, pa je granica 2/3.",
      steps: [
        "Proširi izraz: sin(2x)/sin(3x) = (sin(2x)/(2x))·(3x/sin(3x))·(2/3).",
        "Iskoristi lim sin u/u = 1 za u → 0: prva dva faktora teže 1.",
        "Dobija se 1·1·(2/3) = 2/3.",
      ],
    },
    {
      prompt: "Funkcija f(x) = (x² − 1)/(x − 1) definisana je za x ≠ 1. Koliko je limₓ→₁ f(x)?",
      answer: "2",
      options: ["0", "2", "1", "ne postoji"],
      explanation:
        "Za x ≠ 1 važi (x² − 1)/(x − 1) = (x − 1)(x + 1)/(x − 1) = x + 1, pa je granica limₓ→₁ (x + 1) = 2. Vrednost f(1) nije potrebna za postojanje granice.",
      steps: [
        "Faktoriši brojilac: x² − 1 = (x − 1)(x + 1).",
        "Skrati x − 1 za x ≠ 1: f(x) = x + 1.",
        "Uvrsti x = 1: granica je 1 + 1 = 2.",
      ],
    },
    {
      prompt: "Koliko je limₓ→∞ (3x² + 5)/(x³ − 2x + 1)?",
      answer: "0",
      options: ["∞", "3", "1/3", "0"],
      explanation:
        "Podeli brojilac i imenilac sa x³: (3/x + 5/x³)/(1 − 2/x² + 1/x³). Kada x → ∞, brojilac teži 0, a imenilac 1, pa je granica 0.",
      steps: [
        "Podeli sve članove sa x³: (3/x + 5/x³)/(1 − 2/x² + 1/x³).",
        "Članovi sa 1/x, 1/x² i 1/x³ teže nuli.",
        "Granica je 0/1 = 0.",
      ],
    },
  ],
  "neprekidnost-i-asimptote": [
    {
      prompt: "Koliko je limₓ→₁ (x³ − 1)/(x² − 1)? Odgovor napiši kao redukovan razlomak.",
      answer: "3/2",
      kind: "fraction",
      explanation:
        "Faktoriši: x³ − 1 = (x − 1)(x² + x + 1) i x² − 1 = (x − 1)(x + 1). Za x ≠ 1 izraz je (x² + x + 1)/(x + 1), pa granica iznosi (1 + 1 + 1)/(1 + 1) = 3/2.",
      steps: [
        "Faktoriši brojilac i imenilac: (x − 1)(x² + x + 1)/((x − 1)(x + 1)).",
        "Skrati x − 1 za x ≠ 1: (x² + x + 1)/(x + 1).",
        "Uvrsti x = 1: 3/2.",
      ],
    },
    {
      prompt:
        "Kolika je vrednost parametra a za koju funkcija f(x) = (ax + 1)/(x − 3) ima horizontalnu asimptotu y = 4?",
      answer: "4",
      kind: "integer",
      explanation:
        "Za x → ±∞ podeli brojilac i imenilac sa x: (a + 1/x)/(1 − 3/x) → a. Horizontalna asimptota je y = a, pa iz y = 4 sledi a = 4.",
      steps: [
        "Podeli brojilac i imenilac sa x: (a + 1/x)/(1 − 3/x).",
        "Kada x → ±∞, granica je a/1 = a, pa je horizontalna asimptota y = a.",
        "Izjednači sa y = 4: a = 4.",
      ],
    },
    {
      prompt: "Koja je vertikalna asimptota grafika funkcije f(x) = (x² − 4)/(x² − 3x + 2)?",
      answer: "x = 1",
      options: ["x = 2", "x = 1", "x = −1", "x = −2"],
      explanation:
        "Faktoriši: f(x) = (x − 2)(x + 2)/((x − 1)(x − 2)) = (x + 2)/(x − 1) za x ≠ 2. U x = 2 je otklonjiv prekid, a u x = 1 imenilac je 0, a brojilac 3 ≠ 0, pa je x = 1 vertikalna asimptota.",
      steps: [
        "Faktoriši brojilac i imenilac: (x − 2)(x + 2)/((x − 1)(x − 2)).",
        "Skrati x − 2: za x ≠ 2 važi f(x) = (x + 2)/(x − 1), pa je u x = 2 otklonjiv prekid.",
        "Nula imenioca x = 1 nije nula brojioca (1 + 2 = 3 ≠ 0), pa je x = 1 vertikalna asimptota.",
      ],
    },
    {
      prompt: "Koja je kosa asimptota grafika funkcije f(x) = (2x² + 5x + 2)/(x + 1)?",
      answer: "y = 2x + 3",
      options: ["y = 2x + 5", "y = 2x − 3", "y = x + 3", "y = 2x + 3"],
      explanation:
        "Podeli polinome: 2x² + 5x + 2 = (x + 1)(2x + 3) − 1, pa je f(x) = 2x + 3 − 1/(x + 1). Kada x → ±∞, član −1/(x + 1) teži nuli, pa je kosa asimptota y = 2x + 3.",
      steps: [
        "Podeli brojilac sa x + 1: 2x² + 5x + 2 = (x + 1)(2x + 3) − 1.",
        "Zapiši funkciju: f(x) = 2x + 3 − 1/(x + 1).",
        "Za x → ±∞ razlomak teži nuli, pa je asimptota y = 2x + 3.",
      ],
    },
    {
      prompt: "Kakav prekid ima funkcija f(x) = |x|/x u tački x = 0?",
      answer: "skok",
      options: ["otklonjiv prekid", "skok", "beskonačan prekid", "nema prekid"],
      explanation:
        "Za x < 0 je f(x) = −1, a za x > 0 je f(x) = 1. Leva granica je −1, desna je 1; obe su konačne ali različite, pa je u x = 0 skok.",
      steps: [
        "Izračunaj levu granicu: za x → 0⁻ je |x| = −x, pa f(x) = −1.",
        "Izračunaj desnu granicu: za x → 0⁺ je |x| = x, pa f(x) = 1.",
        "Leva i desna granica su konačne i različite (−1 ≠ 1), pa je prekid skok.",
      ],
    },
  ],
  "definicija-izvoda-i-tangenta": [
    {
      prompt: "Koliko je f′(2) za funkciju f(x) = 2x² − 3x + 1?",
      answer: "5",
      kind: "integer",
      explanation: "Izvod je f′(x) = 4x − 3, pa je f′(2) = 4·2 − 3 = 8 − 3 = 5.",
      steps: [
        "Diferenciraj član po član: f′(x) = 4x − 3.",
        "Uvrsti x = 2: f′(2) = 8 − 3 = 5.",
      ],
    },
    {
      prompt:
        "Telo se kreće pravolinijski tako da je pređeni put s(t) = 3t² − 2t metri, gde je t vreme u sekundama. Kolika je trenutna brzina u trenutku t = 3 s?",
      answer: "16",
      kind: "integer",
      explanation:
        "Trenutna brzina je izvod puta: v(t) = s′(t) = 6t − 2. Za t = 3 dobijamo v(3) = 6·3 − 2 = 18 − 2 = 16 m/s.",
      steps: [
        "Nađi izvod puta: v(t) = (3t² − 2t)′ = 6t − 2.",
        "Uvrsti t = 3: v(3) = 18 − 2 = 16.",
        "Brzina je 16 m/s.",
      ],
    },
    {
      prompt: "Koja je jednačina tangente na krivu y = x² + 1 u tački sa apscisom x₀ = 2?",
      answer: "y = 4x − 3",
      options: ["y = 4x + 1", "y = 4x − 3", "y = 4x + 5", "y = 2x + 1"],
      explanation:
        "f(2) = 2² + 1 = 5 i f′(x) = 2x, pa je f′(2) = 4. Tangenta je y − 5 = 4(x − 2), odnosno y = 4x − 3.",
      steps: [
        "Izračunaj tačku dodira: f(2) = 4 + 1 = 5.",
        "Izračunaj koeficijent pravca: f′(x) = 2x, pa je f′(2) = 4.",
        "Uvrsti u y − f(x₀) = f′(x₀)(x − x₀): y − 5 = 4(x − 2), pa je y = 4x − 3.",
      ],
    },
    {
      prompt: "Koliko je izvod funkcije f(x) = 1/x u tački x = 2?",
      answer: "−1/4",
      options: ["1/4", "−1/2", "−4", "−1/4"],
      explanation:
        "Zapiši f(x) = x⁻¹; tada je f′(x) = −x⁻² = −1/x². Za x = 2 dobija se f′(2) = −1/2² = −1/4.",
      steps: [
        "Prepiši: f(x) = x⁻¹, pa je f′(x) = −1·x⁻² = −1/x².",
        "Uvrsti x = 2: f′(2) = −1/(2²).",
        "Izračunaj: −1/4.",
      ],
    },
    {
      prompt: "Koja od navedenih tvrdnji je uvek tačna?",
      answer: "Ako funkcija ima izvod u x₀, tada je neprekidna u x₀.",
      options: [
        "Ako je funkcija neprekidna u x₀, tada nužno ima izvod u x₀.",
        "Ako funkcija nije neprekidna u x₀, tada sigurno ima izvod u x₀.",
        "Ako funkcija ima izvod u x₀, tada je neprekidna u x₀.",
        "Funkcija uvek ima izvod u svakoj tački svog domena.",
      ],
      explanation:
        "Diferencijabilnost je jači uslov od neprekidnosti: iz postojanja izvoda u x₀ sledi neprekidnost u x₀. Obrnuto ne važi, kao kod f(x) = |x| u x = 0.",
      steps: [
        "Zapamti implikaciju: f′(x₀) postoji ⇒ f je neprekidna u x₀.",
        "Kontraprimer za obrnut smer je f(x) = |x|, koja je neprekidna u 0, ali nema izvod u 0.",
        "Zato je jedina uvek tačna tvrdnja ona koja iz izvoda zaključuje neprekidnost.",
      ],
    },
  ],
  "pravila-diferenciranja-i-slozena-funkcija": [
    {
      prompt: "Koliko je f′(1) za funkciju f(x) = (x³ + 2x)(x² − 1)?",
      answer: "6",
      kind: "integer",
      explanation:
        "Po pravilu proizvoda: f′(x) = (3x² + 2)(x² − 1) + (x³ + 2x)·2x. Za x = 1: 5·0 + 3·2 = 6.",
      steps: [
        "Nađi izvode faktora: (x³ + 2x)′ = 3x² + 2 i (x² − 1)′ = 2x.",
        "Primeni pravilo proizvoda: f′(x) = (3x² + 2)(x² − 1) + (x³ + 2x)·2x.",
        "Uvrsti x = 1: 5·0 + 3·2 = 6.",
      ],
    },
    {
      prompt: "Koliko je f′(2) za funkciju f(x) = (3x − 1)⁴?",
      answer: "1500",
      kind: "integer",
      explanation:
        "Složena funkcija: f′(x) = 4(3x − 1)³·3 = 12(3x − 1)³. Za x = 2: f′(2) = 12·5³ = 12·125 = 1500.",
      steps: [
        "Spoljašnja funkcija je u⁴, a unutrašnja u = 3x − 1.",
        "Izvod je f′(x) = 4(3x − 1)³·3 = 12(3x − 1)³.",
        "Uvrsti x = 2: 12·5³ = 12·125 = 1500.",
      ],
    },
    {
      prompt: "Koliko je izvod funkcije f(x) = e²ˣ⁺¹?",
      answer: "2e²ˣ⁺¹",
      options: ["e²ˣ⁺¹", "2e²ˣ⁺¹", "e²", "2x·e²ˣ⁺¹"],
      explanation:
        "Složena funkcija: izvod spoljašnje funkcije eᵘ je eᵘ, a izvod unutrašnje 2x + 1 je 2, pa je f′(x) = 2e²ˣ⁺¹.",
      steps: [
        "Prepoznaj u = 2x + 1, pa je f(x) = eᵘ.",
        "Izvod je eᵘ·u′ = e²ˣ⁺¹·2.",
        "Zato je f′(x) = 2e²ˣ⁺¹.",
      ],
    },
    {
      prompt: "Koliko je izvod funkcije f(x) = ln(x² + 1)?",
      answer: "2x/(x² + 1)",
      options: ["1/(x² + 1)", "(2x + 1)/(x² + 1)", "2x/(x² + 1)", "2x·ln(x² + 1)"],
      explanation: "Za složenu funkciju ln(u) sa u = x² + 1 izvod je u′/u = 2x/(x² + 1).",
      steps: [
        "Spoljašnja funkcija je ln u, a unutrašnja u = x² + 1.",
        "Izvod je (1/u)·u′ = (1/(x² + 1))·2x.",
        "Sredi: 2x/(x² + 1).",
      ],
    },
    {
      prompt: "Koliko je izvod funkcije f(x) = x²·sin x?",
      answer: "2x sin x + x² cos x",
      options: ["2x cos x", "2x sin x − x² cos x", "x² cos x", "2x sin x + x² cos x"],
      explanation: "Pravilo proizvoda: (x²)′·sin x + x²·(sin x)′ = 2x·sin x + x²·cos x.",
      steps: [
        "Odredi izvode faktora: (x²)′ = 2x i (sin x)′ = cos x.",
        "Primeni (f·g)′ = f′g + fg′: 2x·sin x + x²·cos x.",
      ],
    },
  ],
  "monotonija-ekstremi-i-optimizacija": [
    {
      prompt: "Kolika je vrednost lokalnog maksimuma funkcije f(x) = x³ − 12x?",
      answer: "16",
      kind: "integer",
      explanation:
        "f′(x) = 3x² − 12 = 3(x − 2)(x + 2), pa su kritične tačke x = −2 i x = 2. f″(x) = 6x, pa je f″(−2) = −12 < 0 i u x = −2 je lokalni maksimum. Vrednost je f(−2) = −8 + 24 = 16.",
      steps: [
        "Nađi izvod: f′(x) = 3x² − 12 = 3(x − 2)(x + 2).",
        "Reši f′(x) = 0: x = −2 ili x = 2.",
        "Nađi f″(x) = 6x; f″(−2) = −12 < 0, pa je u x = −2 maksimum.",
        "Izračunaj vrednost: f(−2) = (−2)³ − 12·(−2) = −8 + 24 = 16.",
      ],
    },
    {
      prompt: "Kolika je minimalna vrednost funkcije f(x) = x² − 6x + 5 na skupu ℝ?",
      answer: "-4",
      kind: "integer",
      explanation: "Teme parabole je u x = −b/2a = 6/2 = 3, pa je minimalna vrednost f(3) = 9 − 18 + 5 = −4.",
      steps: [
        "Izračunaj koordinatu x temena: x = −(−6)/(2·1) = 3.",
        "Uvrsti x = 3: f(3) = 9 − 18 + 5 = −4.",
        "Pošto je vodeći koeficijent pozitivan, to je minimalna vrednost.",
      ],
    },
    {
      prompt: "Na kom intervalu funkcija f(x) = x³ − 3x² opada?",
      answer: "(0, 2)",
      options: ["(−∞, 0)", "(2, ∞)", "(0, 2)", "(−2, 0)"],
      explanation:
        "f′(x) = 3x² − 6x = 3x(x − 2). Izvod je negativan između nula x = 0 i x = 2, pa funkcija opada na intervalu (0, 2).",
      steps: [
        "Nađi izvod: f′(x) = 3x² − 6x = 3x(x − 2).",
        "Nule izvoda su x = 0 i x = 2.",
        "Za 0 < x < 2 je x > 0 i x − 2 < 0, pa je f′(x) < 0 i funkcija opada na (0, 2).",
      ],
    },
    {
      prompt: "Kolika je najmanja vrednost funkcije f(x) = x + 9/x za x > 0?",
      answer: "6",
      kind: "integer",
      explanation:
        "f′(x) = 1 − 9/x² = 0 daje x² = 9, pa je za x > 0 kritična tačka x = 3. Pošto je f″(x) = 18/x³ > 0, to je minimum, a f(3) = 3 + 9/3 = 6.",
      steps: [
        "Nađi izvod: f′(x) = 1 − 9/x².",
        "Reši f′(x) = 0: x² = 9, pa je x = 3 (jer je x > 0).",
        "Proveri f″(x) = 18/x³ > 0, pa je u x = 3 minimum.",
        "Izračunaj f(3) = 3 + 3 = 6.",
      ],
    },
    {
      prompt: "Ako je f′(c) = 0 i f″(c) < 0, tada funkcija u tački c ima...",
      answer: "lokalni maksimum",
      options: ["lokalni minimum", "tačka infleksije", "nema ekstrema", "lokalni maksimum"],
      explanation:
        "Kada je prvi izvod u c jednak nuli, a drugi izvod negativan, funkcija je u okolini c konkavna, pa je u c lokalni maksimum.",
      steps: [
        "Uslov f′(c) = 0 čini c kritičnom tačkom.",
        "Pošto je f″(c) < 0, grafik je u c konkavan (otvoren nadole).",
        "Zato funkcija u c ima lokalni maksimum.",
      ],
    },
  ],
  "lopitalovo-pravilo": [
    {
      prompt: "Koliko je limₓ→₀ (e³ˣ − 1)/sin x?",
      answer: "3",
      kind: "integer",
      explanation:
        "Oblik je 0/0. Po Lopitalovom pravilu limₓ→₀ (e³ˣ − 1)/sin x = limₓ→₀ (3e³ˣ)/cos x = 3·1/1 = 3.",
      steps: [
        "Proveri oblik: e⁰ − 1 = 0 i sin 0 = 0, pa je 0/0.",
        "Diferenciraj brojilac i imenilac: (e³ˣ − 1)′ = 3e³ˣ i (sin x)′ = cos x.",
        "Uvrsti x = 0: 3e⁰/cos 0 = 3/1 = 3.",
      ],
    },
    {
      prompt:
        "Koliko je limₓ→₀ (ln(1 + x) − x)/x²? Odgovor napiši kao redukovan razlomak.",
      answer: "-1/2",
      kind: "fraction",
      explanation:
        "Oblik je 0/0. Posle prve primene Lopitalovog pravila dobija se (1/(1 + x) − 1)/(2x) = (−x/(1 + x))/(2x) = −1/(2(1 + x)), pa granica iznosi −1/2.",
      steps: [
        "Proveri oblik: ln 1 − 0 = 0 i x² = 0, pa je 0/0.",
        "Primeni Lopital: limₓ→₀ (1/(1 + x) − 1)/(2x).",
        "Sredi brojilac: 1/(1 + x) − 1 = −x/(1 + x), pa je izraz −x/(2x(1 + x)) = −1/(2(1 + x)).",
        "Uvrsti x = 0: −1/2.",
      ],
    },
    {
      prompt: "Koliko je limₓ→∞ x·e⁻ˣ?",
      answer: "0",
      options: ["1", "e", "0", "∞"],
      explanation:
        "Prepiši x·e⁻ˣ = x/eˣ; oblik je ∞/∞. Po Lopitalovom pravilu limₓ→∞ x/eˣ = limₓ→∞ 1/eˣ = 0.",
      steps: [
        "Prepiši proizvod kao količnik: x·e⁻ˣ = x/eˣ.",
        "Za x → ∞ imamo oblik ∞/∞, pa primeni Lopital: (x)′/(eˣ)′ = 1/eˣ.",
        "Kada x → ∞, 1/eˣ → 0.",
      ],
    },
    {
      prompt: "Koliko je limₓ→₀ (tg x)/x?",
      answer: "1",
      options: ["0", "1", "∞", "π/2"],
      explanation:
        "Oblik je 0/0. Po Lopitalovom pravilu limₓ→₀ tg x/x = limₓ→₀ (1/cos²x)/1 = 1/1 = 1.",
      steps: [
        "Proveri oblik: tg 0 = 0 i x = 0, pa je 0/0.",
        "Izvod brojioca je 1/cos²x, a izvod imenioca je 1.",
        "Uvrsti x = 0: (1/1²)/1 = 1.",
      ],
    },
    {
      prompt:
        "Za koji od navedenih izraza Lopitalovo pravilo NIJE direktno primenljivo jer izraz nije neodređeni oblik 0/0 ili ∞/∞?",
      answer: "limₓ→₁ (x + 1)/(x + 2)",
      options: [
        "limₓ→₀ sin x/x",
        "limₓ→∞ ln x/x",
        "limₓ→₁ (x + 1)/(x + 2)",
        "limₓ→₀ (eˣ − 1)/x",
      ],
      explanation:
        "Lopitalovo pravilo direktno važi samo za oblike 0/0 i ∞/∞. U izrazu limₓ→₁ (x + 1)/(x + 2) direktnom zamenom dobijamo 2/3, pa granica nije neodređena; ostali izrazi daju 0/0, ∞/∞ i 0/0.",
      steps: [
        "Proveri oblik svakog izraza direktnom zamenom.",
        "sin x/x i (eˣ − 1)/x daju 0/0, a ln x/x daje ∞/∞.",
        "Za (x + 1)/(x + 2) pri x → 1 dobija se 2/3, pa pravilo nije potrebno niti primenljivo.",
      ],
    },
  ],
  "algebarski-oblik-i-operacije": [
    {
      prompt: "Koliko je imaginarni deo broja z = (1 + 2i)(3 − i)?",
      answer: "5",
      kind: "integer",
      explanation:
        "(1 + 2i)(3 − i) = 3 − i + 6i − 2i² = 3 + 5i + 2 = 5 + 5i, pa je imaginarni deo 5.",
      steps: [
        "Pomnoži kao binome: 3 − i + 6i − 2i².",
        "Zameni i² = −1: 3 + 5i + 2 = 5 + 5i.",
        "Pročitaj imaginarni deo: 5.",
      ],
    },
    {
      prompt: "Koliko je imaginarni deo broja (2 − i)³?",
      answer: "-11",
      kind: "integer",
      explanation:
        "(2 − i)² = 4 − 4i + i² = 3 − 4i. Tada je (2 − i)³ = (3 − 4i)(2 − i) = 6 − 3i − 8i + 4i² = 2 − 11i, pa je imaginarni deo −11.",
      steps: [
        "Kvadriraj: (2 − i)² = 4 − 4i − 1 = 3 − 4i.",
        "Pomnoži sa (2 − i): (3 − 4i)(2 − i) = 6 − 3i − 8i + 4i².",
        "Sredi: 6 − 11i − 4 = 2 − 11i, pa je imaginarni deo −11.",
      ],
    },
    {
      prompt: "Koliko je (1 + i)² + (1 − i)²?",
      answer: "0",
      options: ["2i", "0", "−2i", "4"],
      explanation:
        "(1 + i)² = 1 + 2i + i² = 2i, a (1 − i)² = 1 − 2i + i² = −2i. Njihov zbir je 2i − 2i = 0.",
      steps: [
        "Izračunaj (1 + i)² = 2i.",
        "Izračunaj (1 − i)² = −2i.",
        "Saberi: 2i + (−2i) = 0.",
      ],
    },
    {
      prompt: "Koliko je i²⁰²⁷?",
      answer: "−i",
      options: ["1", "−1", "i", "−i"],
      explanation:
        "Stepeni broja i ponavljaju se sa periodom 4. Podeli 2027 sa 4: 2027 = 4·506 + 3, pa je i²⁰²⁷ = i³ = −i.",
      steps: [
        "Podeli eksponent sa 4: 2027 = 4·506 + 3.",
        "Ostatak 3 znači i²⁰²⁷ = i³.",
        "Pošto je i³ = i²·i = −i, rezultat je −i.",
      ],
    },
    {
      prompt: "Za koje realno x je broj z = x + (x − 2)i čisto imaginaran (realni deo jednak nuli)?",
      answer: "x = 0",
      options: ["x = 0", "x = 2", "x = −2", "x = 1"],
      explanation:
        "Realni deo broja z je x, pa je za čisto imaginaran broj potrebno x = 0. Tada je z = −2i, čiji je realni deo 0, pa je uslov zadovoljen.",
      steps: [
        "Pročitaj realni deo: Re(z) = x.",
        "Postavi uslov za čisto imaginaran broj: x = 0.",
        "Proveri imaginarni deo: za x = 0 je z = 0 + (0 − 2)i = −2i ≠ 0, pa je broj zaista čisto imaginaran.",
      ],
    },
  ],
  "konjugovano-kompleksni-brojevi-i-moduo": [
    {
      prompt: "Koliko je moduo broja z = 7 + 24i?",
      answer: "25",
      kind: "integer",
      explanation: "|z| = √(7² + 24²) = √(49 + 576) = √625 = 25.",
      steps: [
        "Kvadriraj delove: 7² = 49 i 24² = 576.",
        "Saberi: 49 + 576 = 625.",
        "Koreni: √625 = 25.",
      ],
    },
    {
      prompt:
        "Koliko je imaginarni deo broja (2 + 3i)/(1 − 2i)? Odgovor napiši kao redukovan razlomak.",
      answer: "7/5",
      kind: "fraction",
      explanation:
        "Pomnoži brojilac i imenilac konjugatom imenioca 1 + 2i: (2 + 3i)(1 + 2i)/((1 − 2i)(1 + 2i)) = (−4 + 7i)/5 = −4/5 + (7/5)i. Imaginarni deo je 7/5.",
      steps: [
        "Izračunaj brojilac: (2 + 3i)(1 + 2i) = 2 + 4i + 3i + 6i² = −4 + 7i.",
        "Imenilac: (1 − 2i)(1 + 2i) = 1² + 2² = 5.",
        "Podeli: (−4 + 7i)/5 = −4/5 + (7/5)i, pa je imaginarni deo 7/5.",
      ],
    },
    {
      prompt: "Koliko je (2 − i)/(2 + i)?",
      answer: "3/5 − 4/5 i",
      options: ["3/5 + 4/5 i", "3/5 − 4/5 i", "1", "−3/5 + 4/5 i"],
      explanation:
        "Pomnoži konjugatom imenioca 2 − i: (2 − i)²/((2 + i)(2 − i)) = (4 − 4i + i²)/5 = (3 − 4i)/5 = 3/5 − 4/5 i.",
      steps: [
        "Brojilac: (2 − i)(2 − i) = 4 − 4i + i² = 3 − 4i.",
        "Imenilac: (2 + i)(2 − i) = 4 + 1 = 5.",
        "Podeli: (3 − 4i)/5 = 3/5 − 4/5 i.",
      ],
    },
    {
      prompt:
        "Koliko je rastojanje između tačaka z₁ = 2 + 3i i z₂ = −1 − i u kompleksnoj ravni?",
      answer: "5",
      options: ["3", "4", "5", "7"],
      explanation:
        "Rastojanje je |z₁ − z₂| = |(2 + 3i) − (−1 − i)| = |3 + 4i| = √(3² + 4²) = √25 = 5.",
      steps: [
        "Oduzmi: z₁ − z₂ = (2 + 3i) − (−1 − i) = 3 + 4i.",
        "Izračunaj moduo: |3 + 4i| = √(9 + 16).",
        "Koreni: √25 = 5.",
      ],
    },
    {
      prompt: "Ako je z = a + bi, čemu je jednako z − z̄?",
      answer: "2bi",
      options: ["2a", "0", "2b", "2bi"],
      explanation:
        "Konjugat je z̄ = a − bi, pa je z − z̄ = (a + bi) − (a − bi) = a + bi − a + bi = 2bi.",
      steps: [
        "Zapiši konjugat: z̄ = a − bi.",
        "Oduzmi: (a + bi) − (a − bi) = a + bi − a + bi.",
        "Sredi: 2bi.",
      ],
    },
  ],
  "trigonometrijski-oblik-i-moavrova-formula": [
    {
      prompt: "Koliko je (−1 + i)⁸?",
      answer: "16",
      kind: "integer",
      explanation:
        "Broj −1 + i ima moduo √2 i argument 3π/4, pa je (−1 + i)⁸ = (√2)⁸(cos(8·3π/4) + i sin(8·3π/4)) = 16·(cos 6π + i sin 6π) = 16.",
      steps: [
        "Zapiši u trigonometrijskom obliku: −1 + i = √2(cos 3π/4 + i sin 3π/4).",
        "Primeni Moavrovu formulu: moduo (√2)⁸ = 2⁴ = 16, ugao 8·3π/4 = 6π.",
        "cos 6π = 1 i sin 6π = 0, pa je rezultat 16.",
      ],
    },
    {
      prompt:
        "Koliki je argument broja z = 1 − i√3 u stepenima, u intervalu [0°, 360°)? Odgovor napiši kao ceo broj.",
      answer: "300",
      kind: "integer",
      explanation:
        "Moduo je r = √(1 + 3) = 2, pa je cos φ = 1/2 i sin φ = −√3/2. Tačka je u četvrtom kvadrantu, pa je φ = 300° (ili −60°).",
      steps: [
        "Izračunaj moduo: r = √(1² + (−√3)²) = √4 = 2.",
        "Odredi cos φ = 1/2 i sin φ = −√3/2.",
        "Ugao u četvrtom kvadrantu je φ = 300°.",
      ],
    },
    {
      prompt: "Kako se broj z = √3 + i zapisuje u trigonometrijskom obliku?",
      answer: "2(cos π/6 + i sin π/6)",
      options: [
        "2(cos π/3 + i sin π/3)",
        "√3(cos π/6 + i sin π/6)",
        "2(cos π/6 + i sin π/6)",
        "2(cos 5π/6 + i sin 5π/6)",
      ],
      explanation:
        "r = √((√3)² + 1²) = √4 = 2, cos φ = √3/2 i sin φ = 1/2, pa je φ = π/6. Zato je z = 2(cos π/6 + i sin π/6).",
      steps: [
        "Izračunaj moduo: r = √(3 + 1) = 2.",
        "Odredi ugao: cos φ = √3/2 i sin φ = 1/2 daju φ = π/6.",
        "Zapiši oblik: z = 2(cos π/6 + i sin π/6).",
      ],
    },
    {
      prompt: "Koliko je (2(cos π/6 + i sin π/6))⁶?",
      answer: "−64",
      options: ["−64", "64", "−64i", "32"],
      explanation:
        "Moavrova formula: 2⁶(cos(6·π/6) + i sin(6·π/6)) = 64(cos π + i sin π) = 64·(−1) = −64.",
      steps: [
        "Stepenuj moduo: 2⁶ = 64.",
        "Pomnoži argument stepenom: 6·π/6 = π.",
        "Izračunaj: 64(cos π + i sin π) = 64·(−1 + 0i) = −64.",
      ],
    },
    {
      prompt:
        "Kako se dele dva kompleksna broja z₁ = r₁(cos φ₁ + i sin φ₁) i z₂ = r₂(cos φ₂ + i sin φ₂), pri čemu je z₂ ≠ 0?",
      answer: "Moduli se podele, a argumenti oduzmu.",
      options: [
        "Moduli se podele, a argumenti saberu.",
        "Moduli se oduzmu, a argumenti podele.",
        "Moduli se pomnože, a argumenti oduzmu.",
        "Moduli se podele, a argumenti oduzmu.",
      ],
      explanation:
        "Kod deljenja u trigonometrijskom obliku količnik ima moduo r₁/r₂ i argument φ₁ − φ₂, pa se moduli dele, a argumenti oduzimaju.",
      steps: [
        "Podeli brojeve u trigonometrijskom obliku: moduo količnika je r₁/r₂.",
        "Argument količnika je razlika argumenata φ₁ − φ₂.",
        "Zato se moduli dele, a argumenti oduzimaju.",
      ],
    },
  ],
  "korenovanje-kompleksnih-brojeva": [
    {
      prompt: "Koliki je moduo svakog rešenja jednačine z⁴ = 81?",
      answer: "3",
      kind: "integer",
      explanation:
        "Iz z⁴ = 81 sledi |z|⁴ = 81, pa je |z| = 3. Sva četiri korena leže na kružnici poluprečnika 3.",
      steps: [
        "Primeni moduo na obe strane: |z|⁴ = 81.",
        "Koreni: |z| = 3 jer je 3⁴ = 81.",
        "Svi koreni imaju isti moduo 3.",
      ],
    },
    {
      prompt:
        "Jedno rešenje kvadratne jednačine x² + 6x + 13 = 0 u skupu ℂ ima pozitivan imaginarni deo. Koliki je taj imaginarni deo?",
      answer: "2",
      kind: "integer",
      explanation:
        "Diskriminanta je D = 6² − 4·1·13 = 36 − 52 = −16, pa je x = (−6 ± √(−16))/2 = (−6 ± 4i)/2 = −3 ± 2i. Rešenje sa pozitivnim imaginarnim delom je −3 + 2i, pa je imaginarni deo 2.",
      steps: [
        "Izračunaj diskriminantu: D = 36 − 52 = −16.",
        "Koren diskriminante je √(−16) = 4i, pa je x = (−6 ± 4i)/2.",
        "Sredi: x = −3 ± 2i; pozitivan imaginarni deo je 2.",
      ],
    },
    {
      prompt: "Koja su sva rešenja jednačine z³ = 27 u skupu ℂ?",
      answer: "3, −3/2 + (3√3/2)i, −3/2 − (3√3/2)i",
      options: [
        "3, 3/2 + (3√3/2)i, 3/2 − (3√3/2)i",
        "3, −3 ± 3√3 i",
        "3, −3/2 + (3√3/2)i, −3/2 − (3√3/2)i",
        "−3, 3/2 + (3√3/2)i, 3/2 − (3√3/2)i",
      ],
      explanation:
        "27 = 27(cos 0 + i sin 0), pa je |z| = 3, a argumenti su (0 + 2kπ)/3 za k = 0, 1, 2: 0, 2π/3 i 4π/3. Koreni su 3, 3(−1/2 + i√3/2) = −3/2 + (3√3/2)i i −3/2 − (3√3/2)i.",
      steps: [
        "Zapiši 27 = 27(cos 0 + i sin 0); moduo korena je 27^(1/3) = 3.",
        "Argumenti su 0, 2π/3 i 4π/3.",
        "Prvi koren je 3, drugi je 3(−1/2 + i√3/2) = −3/2 + (3√3/2)i.",
        "Treći koren je konjugovan: −3/2 − (3√3/2)i.",
      ],
    },
    {
      prompt: "Kakav raspored u kompleksnoj ravni imaju rešenja jednačine z⁵ = 1?",
      answer: "pravilan petougao na jediničnoj kružnici",
      options: [
        "pravilan petougao na kružnici poluprečnika 5",
        "pravilnu petokraku zvezdu na jediničnoj kružnici",
        "kvadrat na jediničnoj kružnici",
        "pravilan petougao na jediničnoj kružnici",
      ],
      explanation:
        "Koreni jednačine z⁵ = 1 imaju moduo 1 i argumente 2kπ/5 za k = 0, 1, 2, 3, 4, pa obrazuju pravilan petougao na jediničnoj kružnici.",
      steps: [
        "Svi koreni imaju moduo 1, pa leže na jediničnoj kružnici.",
        "Argumenti se razlikuju za 2π/5, pa su susedni koreni jednako udaljeni.",
        "Pet korena zato obrazuju pravilan petougao na jediničnoj kružnici.",
      ],
    },
    {
      prompt: "Rešenja jednačine x² − 4x + 13 = 0 u skupu ℂ su...",
      answer: "2 ± 3i",
      options: ["2 ± 3i", "−2 ± 3i", "4 ± 6i", "2 ± 6i"],
      explanation:
        "D = (−4)² − 4·1·13 = 16 − 52 = −36, pa je √D = 6i. Rešenja su x = (4 ± 6i)/2 = 2 ± 3i.",
      steps: [
        "Izračunaj diskriminantu: D = 16 − 52 = −36.",
        "Koren je √(−36) = 6i.",
        "Uvrsti u formulu: x = (4 ± 6i)/2 = 2 ± 3i.",
      ],
    },
  ],
  "kruznica-i-elipsa": [
    {
      prompt: "Koliki je poluprečnik kružnice x² + y² + 8x − 6y = 0?",
      answer: "5",
      kind: "integer",
      explanation:
        "Dopuni do kvadrata: (x + 4)² − 16 + (y − 3)² − 9 = 0, odnosno (x + 4)² + (y − 3)² = 25. Poluprečnik je r = 5, a centar (−4, 3).",
      steps: [
        "Grupiši članove: (x² + 8x) + (y² − 6y) = 0.",
        "Dopuni: (x + 4)² − 16 + (y − 3)² − 9 = 0.",
        "Sredi: (x + 4)² + (y − 3)² = 25, pa je r = √25 = 5.",
      ],
    },
    {
      prompt:
        "Koliki je ekscentricitet elipse x²/100 + y²/36 = 1? Odgovor napiši kao redukovan razlomak.",
      answer: "4/5",
      kind: "fraction",
      explanation:
        "Ovde je a² = 100 i b² = 36, pa je a = 10, b = 6 i c = √(100 − 36) = 8. Ekscentricitet je e = c/a = 8/10 = 4/5.",
      steps: [
        "Pročitaj poluose: a = √100 = 10 i b = √36 = 6.",
        "Izračunaj c = √(a² − b²) = √(100 − 36) = √64 = 8.",
        "Podeli: e = c/a = 8/10 = 4/5.",
      ],
    },
    {
      prompt: "Koje su žiže elipse 16x² + 25y² = 400?",
      answer: "(±3, 0)",
      options: ["(±3, 0)", "(0, ±3)", "(±4, 0)", "(±5, 0)"],
      explanation:
        "Podeli jednačinu sa 400: x²/25 + y²/16 = 1. Sledi a = 5, b = 4 i c = √(25 − 16) = 3, pa su žiže na osi x u (±3, 0).",
      steps: [
        "Podeli sa 400: 16x²/400 + 25y²/400 = 1, odnosno x²/25 + y²/16 = 1.",
        "Pročitaj a = 5 i b = 4, pa je c = √(25 − 16) = 3.",
        "Pošto je veća poluosa na osi x, žiže su (±3, 0).",
      ],
    },
    {
      prompt: "Elipsa ima veliku poluosu a = 13 i ekscentricitet e = 5/13. Kolika je njena mala poluosa b?",
      answer: "12",
      options: ["5", "12", "8", "24"],
      explanation:
        "Iz e = c/a sledi c = e·a = (5/13)·13 = 5. Tada je b² = a² − c² = 169 − 25 = 144, pa je b = 12.",
      steps: [
        "Izračunaj c = e·a = (5/13)·13 = 5.",
        "Primeni b² = a² − c² = 13² − 5² = 169 − 25 = 144.",
        "Koreni: b = 12.",
      ],
    },
    {
      prompt: "Koja od navedenih tačaka pripada kružnici (x − 1)² + (y + 2)² = 25?",
      answer: "(4, 2)",
      options: ["(4, 1)", "(1, 2)", "(4, 2)", "(−3, 0)"],
      explanation:
        "Kružnica ima centar (1, −2) i poluprečnik 5. Za tačku (4, 2): (4 − 1)² + (2 + 2)² = 9 + 16 = 25, pa ona pripada kružnici. Ostale tačke daju 18, 16 i 20.",
      steps: [
        "Uvrsti (4, 2): (4 − 1)² + (2 + 2)² = 3² + 4² = 25, pa tačka pripada kružnici.",
        "Proveri (4, 1): 3² + 3² = 18 ≠ 25.",
        "Proveri (1, 2): 0² + 4² = 16 ≠ 25, a (−3, 0): (−4)² + 2² = 20 ≠ 25.",
      ],
    },
  ],
  hiperbola: [
    {
      prompt: "Hiperbola ima žiže (±10, 0) i temena (±6, 0). Koliko je b²?",
      answer: "64",
      kind: "integer",
      explanation:
        "Iz žiža je c = 10, a iz temena a = 6. Za hiperbolu važi c² = a² + b², pa je b² = c² − a² = 100 − 36 = 64.",
      steps: [
        "Pročitaj c = 10 i a = 6.",
        "Uvrsti u c² = a² + b²: 100 = 36 + b².",
        "Oduzmi: b² = 64.",
      ],
    },
    {
      prompt:
        "Koliki je ekscentricitet hiperbole 16x² − 9y² = 144? Odgovor napiši kao redukovan razlomak.",
      answer: "5/3",
      kind: "fraction",
      explanation:
        "Podeli jednačinu sa 144: x²/9 − y²/16 = 1. Sledi a = 3, b = 4 i c = √(9 + 16) = 5, pa je e = c/a = 5/3.",
      steps: [
        "Podeli sa 144: 16x²/144 − 9y²/144 = 1, odnosno x²/9 − y²/16 = 1.",
        "Pročitaj a = 3 i b = 4, pa je c = √(9 + 16) = 5.",
        "Izračunaj e = c/a = 5/3.",
      ],
    },
    {
      prompt: "Koje su asimptote hiperbole 4x² − 9y² = 36?",
      answer: "y = ±(2/3)x",
      options: ["y = ±(3/2)x", "y = ±(2/3)x", "y = ±(4/9)x", "y = ±(9/4)x"],
      explanation:
        "Podeli sa 36: x²/9 − y²/4 = 1. Sledi a = 3 i b = 2, pa su asimptote y = ±(b/a)x = ±(2/3)x.",
      steps: [
        "Podeli sa 36: x²/9 − y²/4 = 1.",
        "Pročitaj a = √9 = 3 i b = √4 = 2.",
        "Uvrsti u y = ±(b/a)x: y = ±(2/3)x.",
      ],
    },
    {
      prompt: "Hiperbola x²/25 − y²/144 = 1 ima žiže...",
      answer: "(±13, 0)",
      options: ["(±12, 0)", "(0, ±13)", "(±5, 0)", "(±13, 0)"],
      explanation:
        "Ovde je a² = 25 i b² = 144, pa je a = 5, b = 12 i c = √(25 + 144) = √169 = 13. Pošto je pozitivan član uz x², žiže su na osi x: (±13, 0).",
      steps: [
        "Pročitaj a = 5 i b = 12.",
        "Izračunaj c = √(a² + b²) = √(25 + 144) = √169 = 13.",
        "Žiže su na osi x: (±13, 0).",
      ],
    },
    {
      prompt: "Šta važi za hiperbolu y²/9 − x²/16 = 1?",
      answer: "otvara se gore i dole, a asimptote su y = ±(3/4)x",
      options: [
        "otvara se levo i desno, a asimptote su y = ±(4/3)x",
        "otvara se gore i dole, a asimptote su y = ±(4/3)x",
        "otvara se gore i dole, a asimptote su y = ±(3/4)x",
        "otvara se levo i desno, a asimptote su y = ±(3/4)x",
      ],
      explanation:
        "Pozitivan član je uz y², pa se hiperbola otvara gore i dole, sa a = 3 duž ose y i b = 4 duž ose x. Asimptote su y = ±(a/b)x = ±(3/4)x.",
      steps: [
        "Prepoznaj da je y² pozitivan član, pa su temena (0, ±3) i hiperbola se otvara gore i dole.",
        "Pročitaj a = 3 i b = 4; za ovaj oblik asimptote su y = ±(a/b)x.",
        "Izračunaj koeficijent: a/b = 3/4, pa je y = ±(3/4)x.",
      ],
    },
  ],
  parabola: [
    {
      prompt: "Za parabolu y² = 20x, koliko je rastojanje žiže od temena?",
      answer: "5",
      kind: "integer",
      explanation:
        "Iz y² = 2px sledi 2p = 20, pa je p = 10. Žiža je F(p/2, 0) = F(5, 0), a teme je (0, 0), pa je rastojanje 5.",
      steps: [
        "Izjednači 2p = 20, pa je p = 10.",
        "Žiža je F(p/2, 0) = F(5, 0), a teme (0, 0).",
        "Rastojanje je 5.",
      ],
    },
    {
      prompt: "Kolika je koordinata y temena parabole y = 2x² − 8x + 11?",
      answer: "3",
      kind: "integer",
      explanation:
        "Koordinata x temena je −b/2a = 8/(2·2) = 2. Tada je y = 2·2² − 8·2 + 11 = 8 − 16 + 11 = 3.",
      steps: [
        "Izračunaj koordinatu x temena: x = −(−8)/(2·2) = 8/4 = 2.",
        "Uvrsti x = 2 u funkciju: y = 2·4 − 16 + 11.",
        "Izračunaj: y = 8 − 16 + 11 = 3.",
      ],
    },
    {
      prompt: "Koja je direktrisa parabole x² = −16y?",
      answer: "y = 4",
      options: ["y = −4", "y = 4", "y = 8", "x = 4"],
      explanation:
        "Iz 2p = 16 sledi p = 8 i p/2 = 4. Pošto je znak negativan, parabola se otvara nadole, žiža je (0, −4), a direktrisa y = 4.",
      steps: [
        "Izjednači 2p = 16, pa je p = 8 i p/2 = 4.",
        "Parabola x² = −2py otvara se nadole, pa je žiža (0, −4).",
        "Direktrisa je sa suprotne strane temena: y = 4.",
      ],
    },
    {
      prompt: "Na kojoj pravoj leži osa simetrije parabole y = x² − 8x + 5?",
      answer: "x = 4",
      options: ["x = −4", "x = 8", "x = 4", "y = 4"],
      explanation:
        "Osa simetrije parabole y = ax² + bx + c je prava x = −b/2a. Za a = 1 i b = −8 dobija se x = 8/2 = 4.",
      steps: [
        "Pročitaj koeficijente: a = 1 i b = −8.",
        "Uvrsti u x = −b/2a: x = −(−8)/(2·1).",
        "Izračunaj: x = 8/2 = 4.",
      ],
    },
    {
      prompt: "Parabola ima žižu F(0, 3) i direktrisu y = −3. Koja je njena jednačina?",
      answer: "x² = 12y",
      options: ["x² = 12y", "x² = 6y", "y² = 12x", "x² = −12y"],
      explanation:
        "Teme je na sredini između žiže i direktrise, pa je (0, 0), a parabola se otvara nagore. Rastojanje od temena do žiže je p/2 = 3, pa je p = 6 i jednačina x² = 2py = 12y.",
      steps: [
        "Nađi teme: sredina između F(0, 3) i prave y = −3 je (0, 0).",
        "Žiža je iznad temena, pa se parabola otvara nagore i važi p/2 = 3, odnosno p = 6.",
        "Uvrsti u x² = 2py: x² = 2·6·y = 12y.",
      ],
    },
  ],
  "jednacine-i-osobine-konusnih-preseka": [
    {
      prompt:
        "Kolika je vrednost diskriminante Δ = B² − 4AC za krivu 2x² + 3xy − 2y² + x − 1 = 0?",
      answer: "25",
      kind: "integer",
      explanation:
        "Ovde je A = 2, B = 3 i C = −2, pa je Δ = 3² − 4·2·(−2) = 9 + 16 = 25.",
      steps: [
        "Pročitaj koeficijente: A = 2, B = 3, C = −2.",
        "Uvrsti u formulu: Δ = 3² − 4·2·(−2).",
        "Izračunaj: Δ = 9 + 16 = 25.",
      ],
    },
    {
      prompt: "Koliki je poluprečnik kružnice x² + y² − 6x + 8y = 0?",
      answer: "5",
      kind: "integer",
      explanation:
        "Dopuni do kvadrata: (x − 3)² − 9 + (y + 4)² − 16 = 0, odnosno (x − 3)² + (y + 4)² = 25. Poluprečnik je r = 5.",
      steps: [
        "Grupiši: (x² − 6x) + (y² + 8y) = 0.",
        "Dopuni: (x − 3)² − 9 + (y + 4)² − 16 = 0.",
        "Sredi: (x − 3)² + (y + 4)² = 25, pa je r = √25 = 5.",
      ],
    },
    {
      prompt: "Koju krivu predstavlja jednačina 4x² + 9y² − 8x + 36y + 4 = 0?",
      answer: "elipsu",
      options: ["kružnicu", "elipsu", "parabolu", "hiperbolu"],
      explanation:
        "Dopunjavanjem do kvadrata: 4(x − 1)² + 9(y + 2)² = 36, odnosno (x − 1)²/9 + (y + 2)²/4 = 1. Pošto su koeficijenti uz kvadrate različiti i oba pozitivna, kriva je elipsa.",
      steps: [
        "Grupiši i dopuni: 4(x² − 2x) + 9(y² + 4y) = −4.",
        "4((x − 1)² − 1) + 9((y + 2)² − 4) = −4 daje 4(x − 1)² + 9(y + 2)² = 36.",
        "Podeli sa 36: (x − 1)²/9 + (y + 2)²/4 = 1; pošto je 9 ≠ 4, a oba člana su pozitivna, to je elipsa.",
      ],
    },
    {
      prompt: "Koji je centar krive x² + 4y² + 6x − 8y + 9 = 0?",
      answer: "(−3, 1)",
      options: ["(3, −1)", "(−3, −1)", "(−3, 1)", "(3, 1)"],
      explanation:
        "Dopunjavanjem do kvadrata: (x + 3)² − 9 + 4((y − 1)² − 1) + 9 = 0, odnosno (x + 3)² + 4(y − 1)² = 4. Centar je (−3, 1).",
      steps: [
        "Grupiši: (x² + 6x) + 4(y² − 2y) = −9.",
        "Dopuni: (x + 3)² − 9 + 4((y − 1)² − 1) = −9.",
        "Sredi: (x + 3)² + 4(y − 1)² = 4, pa je centar (−3, 1).",
      ],
    },
    {
      prompt: "Koja je jednačina tangente na kružnicu x² + y² = 25 u tački M(3, 4)?",
      answer: "3x + 4y = 25",
      options: ["4x + 3y = 25", "3x + 4y = 5", "x + y = 7", "3x + 4y = 25"],
      explanation:
        "Za kružnicu x² + y² = r² tangenta u tački (x₀, y₀) glasi x₀x + y₀y = r². Za M(3, 4) i r² = 25 dobija se 3x + 4y = 25.",
      steps: [
        "Proveri da tačka pripada kružnici: 3² + 4² = 9 + 16 = 25.",
        "Primeni formulu tangente x₀x + y₀y = r².",
        "Uvrsti x₀ = 3, y₀ = 4 i r² = 25: 3x + 4y = 25.",
      ],
    },
  ],
  "slucajna-promenljiva-i-raspodele": [
    {
      prompt:
        "Slučajna promenljiva X uzima vrednosti −1, 0 i 1 sa verovatnoćama 0,3, 0,2 i 0,5. Koliko je E(X)? Odgovor napiši kao decimalan broj.",
      answer: "0.2",
      kind: "decimal",
      explanation: "E(X) = (−1)·0,3 + 0·0,2 + 1·0,5 = −0,3 + 0 + 0,5 = 0,2.",
      steps: [
        "Pomnoži svaku vrednost njenom verovatnoćom: −0,3; 0; 0,5.",
        "Saberi: −0,3 + 0 + 0,5 = 0,2.",
        "Provera zbira verovatnoća: 0,3 + 0,2 + 0,5 = 1.",
      ],
    },
    {
      prompt:
        "Slučajna promenljiva X uzima vrednosti 2, 4 i 6 sa verovatnoćama 0,25, 0,5 i 0,25. Koliko je D(X)?",
      answer: "2",
      kind: "integer",
      explanation:
        "E(X) = 2·0,25 + 4·0,5 + 6·0,25 = 0,5 + 2 + 1,5 = 4, a E(X²) = 4·0,25 + 16·0,5 + 36·0,25 = 1 + 8 + 9 = 18. Zato je D(X) = 18 − 4² = 2.",
      steps: [
        "Izračunaj E(X) = 0,5 + 2 + 1,5 = 4.",
        "Izračunaj E(X²) = 1 + 8 + 9 = 18.",
        "Primeni D(X) = E(X²) − (E(X))² = 18 − 16 = 2.",
      ],
    },
    {
      prompt:
        "Slučajna promenljiva X ima raspodelu P(X = −2) = 0,2, P(X = 0) = 0,3 i P(X = 2) = 0,5. Koliko je F(0) = P(X ≤ 0)?",
      answer: "0,5",
      options: ["0,2", "0,3", "0,5", "0,8"],
      explanation:
        "Funkcija raspodele F(0) sabira verovatnoće svih vrednosti koje su manje ili jednake 0: P(X = −2) + P(X = 0) = 0,2 + 0,3 = 0,5.",
      steps: [
        "Odredi vrednosti koje zadovoljavaju X ≤ 0: to su −2 i 0.",
        "Saberi njihove verovatnoće: 0,2 + 0,3 = 0,5.",
      ],
    },
    {
      prompt: "Ako je E(X) = 2 i D(X) = 5, koliko je E(4X + 1) i D(4X + 1)?",
      answer: "9 i 80",
      options: ["9 i 20", "8 i 80", "9 i 16", "9 i 80"],
      explanation:
        "E(4X + 1) = 4·E(X) + 1 = 4·2 + 1 = 9, a D(4X + 1) = 4²·D(X) = 16·5 = 80.",
      steps: [
        "Iskoristi linearnost očekivanja: E(4X + 1) = 4·2 + 1 = 9.",
        "Iskoristi D(aX + b) = a²D(X): D(4X + 1) = 16·5 = 80.",
      ],
    },
    {
      prompt:
        "Ako slučajna promenljiva X ima standardnu devijaciju σ(X) = 3, kolika je standardna devijacija slučajne promenljive Y = −2X + 5?",
      answer: "6",
      options: ["6", "−6", "3", "12"],
      explanation:
        "Disperzija se množi kvadratom koeficijenta: D(Y) = (−2)²·D(X) = 4·9 = 36, pa je σ(Y) = √36 = 6. Znak koeficijenta ne utiče na standardnu devijaciju.",
      steps: [
        "Zapiši D(X) = σ(X)² = 3² = 9.",
        "Izračunaj D(Y) = (−2)²·D(X) = 4·9 = 36.",
        "Koreni: σ(Y) = √36 = 6.",
      ],
    },
  ],
  "binomna-raspodela": [
    {
      prompt: "Koliko je C(7, 3)?",
      answer: "35",
      kind: "integer",
      explanation: "C(7, 3) = 7!/(3!·4!) = (7·6·5)/(3·2·1) = 210/6 = 35.",
      steps: [
        "Zapiši C(7, 3) = (7·6·5)/(3·2·1).",
        "Izračunaj brojilac 210 i imenilac 6.",
        "Podeli: 210/6 = 35.",
      ],
    },
    {
      prompt:
        "X ima binomnu raspodelu B(4, 1/2). Koliko je P(X = 0)? Odgovor napiši kao decimalan broj.",
      answer: "0.0625",
      kind: "decimal",
      explanation:
        "P(X = 0) = C(4, 0)·(1/2)⁰·(1/2)⁴ = 1·1·1/16 = 1/16 = 0,0625.",
      steps: [
        "Uvrsti n = 4, p = 1/2, q = 1/2 i k = 0 u formulu P(X = k) = C(n, k)pᵏqⁿ⁻ᵏ.",
        "Dobija se C(4, 0)·1·(1/2)⁴ = 1/16.",
        "Pretvori u decimalni broj: 1/16 = 0,0625.",
      ],
    },
    {
      prompt: "X ima binomnu raspodelu B(10, 0,2). Koliko je E(X)?",
      answer: "2",
      options: ["0,2", "2", "8", "1,6"],
      explanation: "Za binomnu raspodelu E(X) = n·p = 10·0,2 = 2.",
      steps: ["Pročitaj n = 10 i p = 0,2.", "Izračunaj E(X) = n·p = 10·0,2 = 2."],
    },
    {
      prompt:
        "Kolika je verovatnoća da se pri bacanju pravilnog novčića 4 puta glava javi bar jednom?",
      answer: "15/16",
      options: ["1/16", "4/16", "15/16", "1/2"],
      explanation:
        "Suprotan događaj je da nijednom ne padne glava; njegova verovatnoća je (1/2)⁴ = 1/16. Zato je P(X ≥ 1) = 1 − 1/16 = 15/16.",
      steps: [
        "Prepoznaj suprotan događaj: nijedna glava u 4 bacanja.",
        "Izračunaj P(X = 0) = (1/2)⁴ = 1/16.",
        "Oduzmi od 1: 1 − 1/16 = 15/16.",
      ],
    },
    {
      prompt: "X ima binomnu raspodelu B(5, 1/3). Koliko je D(X)?",
      answer: "10/9",
      options: ["5/3", "10/3", "5/9", "10/9"],
      explanation:
        "Za binomnu raspodelu D(X) = n·p·(1 − p). Za n = 5 i p = 1/3: D(X) = 5·(1/3)·(2/3) = 10/9.",
      steps: [
        "Pročitaj n = 5 i p = 1/3, pa je 1 − p = 2/3.",
        "Pomnoži: 5·(1/3)·(2/3) = 10/9.",
      ],
    },
  ],
  "mere-centralne-tendencije-i-rasipanja": [
    {
      prompt:
        "Podaci su 3, 5, 8, 10. Kolika je aritmetička sredina? Odgovor napiši kao decimalan broj.",
      answer: "6.5",
      kind: "decimal",
      explanation:
        "Zbir podataka je 3 + 5 + 8 + 10 = 26, a broj podataka je 4, pa je x̄ = 26/4 = 6,5.",
      steps: ["Saberi podatke: 3 + 5 + 8 + 10 = 26.", "Podeli brojem podataka: 26/4 = 6,5."],
    },
    {
      prompt:
        "Podaci su 1, 2, 3, 6. Kolika je varijansa za populaciju? Odgovor napiši kao redukovan razlomak.",
      answer: "7/2",
      kind: "fraction",
      explanation:
        "Sredina je (1 + 2 + 3 + 6)/4 = 12/4 = 3. Odstupanja su −2, −1, 0, 3, pa je σ² = (4 + 1 + 0 + 9)/4 = 14/4 = 7/2.",
      steps: [
        "Izračunaj sredinu: (1 + 2 + 3 + 6)/4 = 3.",
        "Kvadriraj odstupanja: (−2)² + (−1)² + 0² + 3² = 4 + 1 + 0 + 9 = 14.",
        "Podeli sa 4: σ² = 14/4 = 7/2.",
      ],
    },
    {
      prompt: "Kolika je medijana niza 1, 2, 2, 3, 4, 10?",
      answer: "2,5",
      options: ["2", "2,5", "3", "3,5"],
      explanation:
        "Niz je već uređen i ima 6 članova, pa je medijana prosek trećeg i četvrtog člana: (2 + 3)/2 = 2,5.",
      steps: [
        "Uredi niz (već je uređen): 1, 2, 2, 3, 4, 10.",
        "Nađi srednja dva člana: to su 2 i 3.",
        "Izračunaj medijanu: (2 + 3)/2 = 2,5.",
      ],
    },
    {
      prompt: "Koliki je opseg (raspon) podataka 12, 7, 15, 9, 21, 14?",
      answer: "14",
      options: ["9", "12", "14", "21"],
      explanation: "Najveći podatak je 21, a najmanji 7, pa je opseg R = 21 − 7 = 14.",
      steps: [
        "Nađi najveću vrednost: 21.",
        "Nađi najmanju vrednost: 7.",
        "Izračunaj razliku: R = 21 − 7 = 14.",
      ],
    },
    {
      prompt:
        "Skup podataka ima aritmetičku sredinu 40 i standardnu devijaciju 6. Koliki je koeficijent varijacije tog skupa?",
      answer: "15%",
      options: ["15%", "6,7%", "12%", "24%"],
      explanation:
        "Koeficijent varijacije je KV = (s/x̄)·100% = (6/40)·100% = 0,15·100% = 15%.",
      steps: [
        "Podeli standardnu devijaciju sredinom: 6/40 = 0,15.",
        "Pomnoži sa 100%: 0,15·100% = 15%.",
      ],
    },
  ],
  "osnove-statistike-i-interpretacija-podataka": [
    {
      prompt:
        "U anketi je 45 od 180 učenika izabralo matematiku kao omiljeni predmet. Koliko procenata učenika je izabralo matematiku?",
      answer: "25",
      kind: "integer",
      explanation:
        "Relativna frekvencija je 45/180 = 0,25, pa u procentima iznosi 0,25·100% = 25%.",
      steps: [
        "Podeli broj učenika koji su izabrali matematiku ukupnim brojem: 45/180 = 0,25.",
        "Pomnoži sa 100%: 0,25·100% = 25%.",
      ],
    },
    {
      prompt:
        "U kružnom dijagramu kategorija zauzima sektor od 126°. Kolika je relativna frekvencija te kategorije? Odgovor napiši kao decimalan broj.",
      answer: "0.35",
      kind: "decimal",
      explanation:
        "Ugao sektora je relativna frekvencija puta 360°, pa je relativna frekvencija 126°/360° = 0,35.",
      steps: [
        "Postavi jednakost: relativna frekvencija·360° = 126°.",
        "Podeli: 126/360 = 0,35.",
      ],
    },
    {
      prompt:
        "Grupisani podaci su u klasama [20, 30) sa frekvencijom 4 i [30, 40) sa frekvencijom 6. Kolika je približna aritmetička sredina preko sredina klasa?",
      answer: "31",
      options: ["30", "31", "32", "35"],
      explanation:
        "Sredine klasa su 25 i 35, pa je x̄ ≈ (4·25 + 6·35)/(4 + 6) = (100 + 210)/10 = 310/10 = 31.",
      steps: [
        "Odredi sredine klasa: (20 + 30)/2 = 25 i (30 + 40)/2 = 35.",
        "Izračunaj težinski zbir: 4·25 + 6·35 = 100 + 210 = 310.",
        "Podeli ukupnom frekvencijom: 310/10 = 31.",
      ],
    },
    {
      prompt:
        "U tabeli frekvencija vrednost 1 ima frekvenciju 3, vrednost 2 frekvenciju 7, a vrednost 3 frekvenciju 5. Kolika je relativna frekvencija vrednosti 2, izražena u procentima?",
      answer: "46,7%",
      options: ["33,3%", "50%", "46,7%", "66,7%"],
      explanation:
        "Ukupan broj podataka je N = 3 + 7 + 5 = 15. Relativna frekvencija vrednosti 2 je 7/15 ≈ 0,4667, odnosno približno 46,7%.",
      steps: [
        "Izračunaj ukupnu frekvenciju: N = 3 + 7 + 5 = 15.",
        "Podeli frekvenciju vrednosti 2 ukupnom: 7/15 ≈ 0,4667.",
        "Pomnoži sa 100%: približno 46,7%.",
      ],
    },
    {
      prompt:
        "Na grafikonu prodaje vertikalna osa ne počinje od nule, već od 90, a najveća vrednost je 100. Šta je najveći rizik takvog prikaza?",
      answer: "Razlika između vrednosti izgleda vizuelno uvećana.",
      options: [
        "Podaci postaju netačni.",
        "Razlika između vrednosti izgleda vizuelno uvećana.",
        "Aritmetička sredina se ne može izračunati.",
        "Grafikon postaje histogram.",
      ],
      explanation:
        "Kada vertikalna osa ne počinje od nule, i mala razlika između vrednosti može izgledati kao ogromna promena, pa grafik može stvoriti pogrešnu sliku o podacima iako su same vrednosti tačne.",
      steps: [
        "Proveri gde počinje vertikalna osa: ovde je to 90, a ne 0.",
        "Razlika od samo nekoliko jedinica zauzima veliki deo visine grafika.",
        "Zato čitalac može preuveličati razliku; podaci pritom ostaju tačni, ali je prikaz obmanjujući.",
      ],
    },
  ],
};
