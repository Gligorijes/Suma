import type { SrednjaQuizItem } from "../types";

/** 5 additional practice questions for every year-4 lesson (keyed by lesson slug). */
export const year4Practice: Record<string, SrednjaQuizItem[]> = {
  "neodredjeni-integral-i-tablica": [
    {
      prompt: "Koliko je ∫(3eˣ − 2/x) dx za x > 0?",
      answer: "3eˣ − 2 ln x + C",
      options: ["3eˣ − 2/x² + C", "3eˣ + 2 ln x + C", "eˣ − 2 ln x + C", "3eˣ − 2 ln x + C"],
      explanation:
        "Integralimo član po član: ∫3eˣ dx = 3eˣ, a za x > 0 je ∫(2/x) dx = 2 ln x. Zbir je 3eˣ − 2 ln x + C; izvod toga je 3eˣ − 2/x, što je polazni integrand.",
      steps: [
        "Raščlanimo integral: ∫3eˣ dx − ∫(2/x) dx.",
        "Primenimo tablicu: ∫3eˣ dx = 3eˣ i ∫(2/x) dx = 2 ln x za x > 0.",
        "Dobijamo 3eˣ − 2 ln x + C; provera: (3eˣ − 2 ln x + C)′ = 3eˣ − 2/x.",
      ],
    },
    {
      prompt:
        "Funkcija F(x) = 2x³ − 3x² + 6x + C je primitivna za f(x) = 6x² − 6x + 6. Koliko je F(2) − F(1), nezavisno od konstante C?",
      answer: "11",
      kind: "integer",
      explanation:
        "F(2) = 2·8 − 3·4 + 6·2 + C = 16 + C, a F(1) = 2 − 3 + 6 + C = 5 + C. Razlika je (16 + C) − (5 + C) = 11, pa se konstanta C poništava.",
      steps: [
        "Uvrsti x = 2: F(2) = 2·2³ − 3·2² + 6·2 + C = 16 − 12 + 12 + C = 16 + C.",
        "Uvrsti x = 1: F(1) = 2·1³ − 3·1² + 6·1 + C = 2 − 3 + 6 + C = 5 + C.",
        "Oduzmi: F(2) − F(1) = (16 + C) − (5 + C) = 11.",
      ],
    },
    {
      prompt: "Koja je primitivna funkcija funkcije f(x) = 1/√x na intervalu (0, ∞)?",
      answer: "2√x + C",
      options: ["√x + C", "(2/3)x^{3/2} + C", "2√x + C", "−2√x + C"],
      explanation:
        "Zapišimo 1/√x = x^{−1/2}; tada je ∫x^{−1/2} dx = x^{1/2}/(1/2) + C = 2√x + C. Izvod funkcije 2√x je 1/√x, pa je odgovor tačan.",
      steps: [
        "Prepiši integrand kao stepen: 1/√x = x^{−1/2}.",
        "Povećaj izložilac za 1 i podeli novim izložiocem: x^{1/2}/(1/2) + C = 2√x + C.",
        "Provera: (2√x)′ = 2·1/(2√x) = 1/√x.",
      ],
    },
    {
      prompt: "Odredi realan broj a tako da važi ∫a·x² dx = 4x³ + C.",
      answer: "12",
      kind: "integer",
      explanation:
        "Integral a·x² je a·x³/3 + C. Izjednačavanjem sa 4x³ + C dobijamo a/3 = 4, pa je a = 12. Provera: (4x³)′ = 12x².",
      steps: [
        "Integralimo: ∫a·x² dx = a·x³/3 + C.",
        "Izjednači sa 4x³ + C: a/3 = 4.",
        "Pomnoži sa 3: a = 12. Provera: izvod od 4x³ je 12x².",
      ],
    },
    {
      prompt: "Šta nije u redu sa zapisom ∫x² dx = x³/3?",
      answer: "Nedostaje konstanta C, pa je zapis samo jedna primitivna funkcija, a ne cela familija.",
      options: [
        "Zapis je potpun i tačan.",
        "Nedostaje konstanta C, pa je zapis samo jedna primitivna funkcija, a ne cela familija.",
        "Umesto x³/3 treba 3x³, jer se deli novim izložiocem.",
        "Izvod funkcije x³/3 nije x², već x²/3.",
      ],
      explanation:
        "Neodređeni integral je skup svih primitivnih funkcija, pa se obavezno piše + C. Izvod funkcije x³/3 jeste x², ali bez C dobijamo samo jednu primitivnu funkciju.",
      steps: [
        "Proveri izvod: (x³/3)′ = 3x²/3 = x², pa je x³/3 zaista primitivna funkcija.",
        "Neodređeni integral obuhvata sve primitivne funkcije koje se razlikuju za konstantu.",
        "Zato je ispravan zapis ∫x² dx = x³/3 + C.",
      ],
    },
  ],
  "metoda-smene": [
    {
      prompt: "Koliko je ∫e^{5x} dx?",
      answer: "e^{5x}/5 + C",
      options: ["5e^{5x} + C", "e^{5x} + C", "e^{5x}/5 + C", "5x·e^{5x} + C"],
      explanation:
        "Smena u = 5x daje du = 5 dx, odnosno dx = du/5. Tada je ∫e^{5x} dx = (1/5)∫eᵘ du = (1/5)e^{5x} + C.",
      steps: [
        "Uvedi smenu u = 5x, pa je du = 5 dx i dx = du/5.",
        "(1/5)∫eᵘ du = (1/5)eᵘ + C.",
        "Vrati u = 5x: e^{5x}/5 + C. Provera: (e^{5x}/5)′ = e^{5x}.",
      ],
    },
    {
      prompt:
        "Funkcija F(x) = (1/3)(x² + 3)^{3/2} + C je primitivna za f(x) = x√(x² + 3). Koliko je F(1) ako je C = 0? Odgovor upiši kao nesvodljiv razlomak.",
      answer: "8/3",
      kind: "fraction",
      explanation:
        "Uvrstimo x = 1: F(1) = (1/3)(1 + 3)^{3/2} = (1/3)·4^{3/2}. Pošto je 4^{3/2} = (√4)³ = 2³ = 8, dobijamo F(1) = 8/3.",
      steps: [
        "Uvrsti x = 1: F(1) = (1/3)(1² + 3)^{3/2} = (1/3)·4^{3/2}.",
        "Izračunaj 4^{3/2} = (√4)³ = 2³ = 8.",
        "F(1) = 8/3. Provera: F′(x) = (1/3)·(3/2)(x² + 3)^{1/2}·2x = x√(x² + 3).",
      ],
    },
    {
      prompt: "Koliko je ∫(2x + 1)⁵ dx?",
      answer: "(2x + 1)⁶/12 + C",
      options: ["(2x + 1)⁶/6 + C", "(2x + 1)⁶/12 + C", "(2x + 1)⁶/2 + C", "12(2x + 1)⁶ + C"],
      explanation:
        "Smena u = 2x + 1 daje du = 2 dx, pa je dx = du/2. Zato je ∫(2x + 1)⁵ dx = (1/2)·u⁶/6 + C = (2x + 1)⁶/12 + C.",
      steps: [
        "u = 2x + 1, du = 2 dx, dx = du/2.",
        "∫(2x + 1)⁵ dx = (1/2)∫u⁵ du = (1/2)·u⁶/6 + C.",
        "Vrati u = 2x + 1: (2x + 1)⁶/12 + C.",
      ],
    },
    {
      prompt: "Odredi realan broj a tako da važi ∫a·x(x² + 1)⁴ dx = (x² + 1)⁵ + C.",
      answer: "10",
      kind: "integer",
      explanation:
        "Smena u = x² + 1 daje du = 2x dx, pa je ∫a·x(x² + 1)⁴ dx = (a/2)·(x² + 1)⁵/5 + C = (a/10)(x² + 1)⁵ + C. Izjednačavanjem sa (x² + 1)⁵ + C sledi a/10 = 1, odnosno a = 10.",
      steps: [
        "u = x² + 1, du = 2x dx → x dx = du/2.",
        "Integral postaje (a/2)∫u⁴ du = (a/2)·u⁵/5 + C = (a/10)(x² + 1)⁵ + C.",
        "Uporedi sa (x² + 1)⁵ + C: a/10 = 1, pa je a = 10. Provera: ((x² + 1)⁵)′ = 10x(x² + 1)⁴.",
      ],
    },
    {
      prompt: "Koliko je ∫sin(3x) dx?",
      answer: "−cos(3x)/3 + C",
      options: ["−3 cos(3x) + C", "cos(3x)/3 + C", "−cos(3x) + C", "−cos(3x)/3 + C"],
      explanation:
        "Smena u = 3x daje du = 3 dx, pa je ∫sin(3x) dx = (1/3)∫sin u du = −(1/3)cos u + C = −cos(3x)/3 + C.",
      steps: [
        "u = 3x, du = 3 dx, dx = du/3.",
        "(1/3)∫sin u du = −(1/3)cos u + C.",
        "Vrati u = 3x: −cos(3x)/3 + C. Provera: (−cos(3x)/3)′ = sin(3x).",
      ],
    },
  ],
  "parcijalna-integracija": [
    {
      prompt: "Koliko je ∫x·e^{2x} dx?",
      answer: "e^{2x}(2x − 1)/4 + C",
      options: [
        "e^{2x}(2x + 1)/4 + C",
        "e^{2x}(2x − 1)/4 + C",
        "e^{2x}(x − 1)/2 + C",
        "x e^{2x}/2 − e^{2x} + C",
      ],
      explanation:
        "Uzmimo u = x i dv = e^{2x} dx, pa je du = dx i v = e^{2x}/2. Tada je ∫x e^{2x} dx = x e^{2x}/2 − (1/2)∫e^{2x} dx = x e^{2x}/2 − e^{2x}/4 + C = e^{2x}(2x − 1)/4 + C.",
      steps: [
        "u = x, dv = e^{2x} dx → du = dx, v = e^{2x}/2.",
        "∫x e^{2x} dx = x e^{2x}/2 − ∫(e^{2x}/2) dx.",
        "= x e^{2x}/2 − e^{2x}/4 + C = e^{2x}(2x − 1)/4 + C.",
        "Provera: (e^{2x}(2x − 1)/4)′ = (2e^{2x}(2x − 1) + 2e^{2x})/4 = x e^{2x}.",
      ],
    },
    {
      prompt:
        "Funkcija F(x) = e^{2x}(2x − 1)/4 + C je primitivna za f(x) = x·e^{2x}. Koliko je F(0) ako je C = 0? Upiši decimalni broj.",
      answer: "-0.25",
      kind: "decimal",
      explanation:
        "Uvrstimo x = 0: F(0) = e⁰(2·0 − 1)/4 = 1·(−1)/4 = −1/4 = −0.25.",
      steps: [
        "Uvrsti x = 0: F(0) = e⁰(0 − 1)/4.",
        "e⁰ = 1, pa je F(0) = −1/4.",
        "Zapiši decimalno: −1/4 = −0.25.",
      ],
    },
    {
      prompt: "Koliko je ∫x·ln x dx za x > 0?",
      answer: "(x²/4)(2 ln x − 1) + C",
      options: [
        "(x²/4)(2 ln x − 1) + C",
        "(x²/2)(ln x − 1) + C",
        "(x²/4)(2 ln x + 1) + C",
        "(x²/2) ln x − x²/2 + C",
      ],
      explanation:
        "Uzmimo u = ln x i dv = x dx, pa je du = dx/x i v = x²/2. Sledi ∫x ln x dx = (x²/2) ln x − (1/2)∫x dx = (x²/2) ln x − x²/4 + C = (x²/4)(2 ln x − 1) + C.",
      steps: [
        "u = ln x, dv = x dx → du = dx/x, v = x²/2.",
        "∫x ln x dx = (x²/2) ln x − ∫(x²/2)·(1/x) dx = (x²/2) ln x − (1/2)∫x dx.",
        "Dobijamo (x²/2) ln x − x²/4 + C = (x²/4)(2 ln x − 1) + C.",
      ],
    },
    {
      prompt: "Koliko je ∫eˣ·sin x dx?",
      answer: "(eˣ/2)(sin x − cos x) + C",
      options: [
        "(eˣ/2)(sin x + cos x) + C",
        "eˣ·sin x + C",
        "(eˣ/2)(cos x − sin x) + C",
        "(eˣ/2)(sin x − cos x) + C",
      ],
      explanation:
        "Neka je I = ∫eˣ sin x dx. Parcijalnom integracijom (u = sin x, dv = eˣ dx) dobijamo I = eˣ sin x − ∫eˣ cos x dx. Za J = ∫eˣ cos x dx na isti način važi J = eˣ cos x + I, pa je I = eˣ sin x − eˣ cos x − I, odnosno 2I = eˣ(sin x − cos x) i I = (eˣ/2)(sin x − cos x) + C.",
      steps: [
        "u = sin x, dv = eˣ dx → I = eˣ sin x − ∫eˣ cos x dx.",
        "Za J = ∫eˣ cos x dx parcijalna integracija daje J = eˣ cos x + ∫eˣ sin x dx = eˣ cos x + I.",
        "Zameni u prvu jednakost: I = eˣ sin x − (eˣ cos x + I), pa je 2I = eˣ(sin x − cos x).",
        "I = (eˣ/2)(sin x − cos x) + C. Provera: izvod je (eˣ/2)(sin x − cos x) + (eˣ/2)(cos x + sin x) = eˣ sin x.",
      ],
    },
    {
      prompt:
        "Funkcija F(x) = x ln x − x + C je primitivna za f(x) = ln x na (0, ∞). Koliko je F(e) − F(1)?",
      answer: "1",
      kind: "integer",
      explanation:
        "F(e) = e·ln e − e + C = e − e + C = C, a F(1) = 1·ln 1 − 1 + C = −1 + C. Zato je F(e) − F(1) = C − (−1 + C) = 1.",
      steps: [
        "Izračunaj F(e): ln e = 1, pa je F(e) = e·1 − e + C = C.",
        "Izračunaj F(1): ln 1 = 0, pa je F(1) = 0 − 1 + C = −1 + C.",
        "Oduzmi: F(e) − F(1) = C − (−1 + C) = 1.",
      ],
    },
  ],
  "odredjeni-integral-i-njutn-lajbnicova-formula": [
    {
      prompt: "Koliko je ∫₀² (3x² + 2x) dx?",
      answer: "12",
      kind: "integer",
      explanation:
        "Primitivna funkcija je F(x) = x³ + x². Po Njutn–Lajbnicovoj formuli ∫₀² (3x² + 2x) dx = F(2) − F(0) = (8 + 4) − 0 = 12.",
      steps: [
        "Nađi primitivnu funkciju: ∫(3x² + 2x) dx = x³ + x² + C.",
        "Uvrsti granice: F(2) = 2³ + 2² = 8 + 4 = 12, a F(0) = 0.",
        "Rezultat je F(2) − F(0) = 12 − 0 = 12.",
      ],
    },
    {
      prompt: "Koliko je ∫₀^{π/2} sin x dx?",
      answer: "1",
      options: ["0", "2", "1", "−1"],
      explanation:
        "Primitivna funkcija za sin x je −cos x, pa je ∫₀^{π/2} sin x dx = (−cos x)|₀^{π/2} = −cos(π/2) − (−cos 0) = 0 + 1 = 1.",
      steps: [
        "F(x) = −cos x.",
        "F(π/2) = −cos(π/2) = 0, a F(0) = −cos 0 = −1.",
        "F(π/2) − F(0) = 0 − (−1) = 1.",
      ],
    },
    {
      prompt: "Koliko je ∫₀¹ (x³ + x) dx? Odgovor upiši kao nesvodljiv razlomak.",
      answer: "3/4",
      kind: "fraction",
      explanation:
        "Primitivna funkcija je F(x) = x⁴/4 + x²/2. Tada je F(1) = 1/4 + 1/2 = 3/4, a F(0) = 0, pa je integral 3/4.",
      steps: [
        "Integralimo član po član: ∫(x³ + x) dx = x⁴/4 + x²/2 + C.",
        "F(1) = 1/4 + 1/2 = 3/4, F(0) = 0.",
        "∫₀¹ (x³ + x) dx = 3/4 − 0 = 3/4.",
      ],
    },
    {
      prompt: "Koliko je ∫₀² |x − 1| dx?",
      answer: "1",
      kind: "integer",
      explanation:
        "Na [0, 1] je |x − 1| = 1 − x, a na [1, 2] je |x − 1| = x − 1. Zato je integral jednak 1/2 + 1/2 = 1.",
      steps: [
        "Razdvoji interval u nuli izraza pod apsolutnom vrednošću, x = 1.",
        "∫₀¹ (1 − x) dx = (x − x²/2)|₀¹ = 1 − 1/2 = 1/2.",
        "∫₁² (x − 1) dx = (x²/2 − x)|₁² = (2 − 2) − (1/2 − 1) = 1/2.",
        "Saberi: 1/2 + 1/2 = 1.",
      ],
    },
    {
      prompt:
        "Za neparnu neprekidnu funkciju f važi f(−x) = −f(x). Koliko je ∫₋ₐᵃ f(x) dx za a > 0?",
      answer: "0",
      options: ["2∫₀ᵃ f(x) dx", "0", "−∫₀ᵃ f(x) dx", "a·f(a)"],
      explanation:
        "Integral neparne funkcije po simetričnom intervalu je nula: površina levo od ose y poništava se sa površinom desno od nje, jer je f(−x) = −f(x). Formalno, smena t = −x daje ∫₋ₐ⁰ f(x) dx = −∫₀ᵃ f(t) dt.",
      steps: [
        "Podeli integral: ∫₋ₐᵃ f(x) dx = ∫₋ₐ⁰ f(x) dx + ∫₀ᵃ f(x) dx.",
        "U prvom integralu uvedi smenu t = −x: ∫₋ₐ⁰ f(x) dx = ∫₀ᵃ f(−t) dt = −∫₀ᵃ f(t) dt.",
        "Sabiranjem dobijamo −∫₀ᵃ f(t) dt + ∫₀ᵃ f(x) dx = 0.",
      ],
    },
  ],
  "primene-povrsine-zapremine-i-rad": [
    {
      prompt:
        "Kolika je površina oblasti između grafika y = x² i y = x³ na segmentu [0, 1]? Odgovor upiši kao nesvodljiv razlomak.",
      answer: "1/12",
      kind: "fraction",
      explanation:
        "Na [0, 1] je x² ≥ x³, pa je gornja funkcija y = x², a donja y = x³. Površina je P = ∫₀¹ (x² − x³) dx = (x³/3 − x⁴/4)|₀¹ = 1/3 − 1/4 = 1/12.",
      steps: [
        "Uporedi funkcije na [0, 1]: za 0 ≤ x ≤ 1 važi x² ≥ x³.",
        "Postavi integral: P = ∫₀¹ (x² − x³) dx.",
        "P = (x³/3 − x⁴/4)|₀¹ = 1/3 − 1/4 = 1/12.",
      ],
    },
    {
      prompt: "Kolika je površina oblasti između grafika y = x² i prave y = 4?",
      answer: "32/3",
      options: ["16/3", "8/3", "32/3", "64/3"],
      explanation:
        "Grafovi se seku za x² = 4, odnosno x = −2 i x = 2. Prava y = 4 je iznad parabole na [−2, 2], pa je P = ∫₋₂² (4 − x²) dx = (4x − x³/3)|₋₂² = 32/3.",
      steps: [
        "Nađi preseke: x² = 4 → x = −2 ili x = 2; oblast je simetrična.",
        "P = ∫₋₂² (4 − x²) dx = 2∫₀² (4 − x²) dx.",
        "2·(4x − x³/3)|₀² = 2·(8 − 8/3) = 2·(16/3) = 32/3.",
      ],
    },
    {
      prompt: "Kolika je zapremina tela koje nastaje rotacijom grafika y = x² oko ose x za x ∈ [0, 1]?",
      answer: "π/5",
      options: ["π/4", "π/5", "π/3", "2π/5"],
      explanation:
        "Koristimo formulu V = π∫ₐᵇ f(x)² dx sa f(x) = x². Tada je V = π∫₀¹ x⁴ dx = π·(x⁵/5)|₀¹ = π/5.",
      steps: [
        "Kvadriraj funkciju: f(x)² = (x²)² = x⁴.",
        "V = π∫₀¹ x⁴ dx = π·(x⁵/5)|₀¹.",
        "V = π·(1/5 − 0) = π/5.",
      ],
    },
    {
      prompt:
        "Za istezanje opruge za 0,3 m od prirodne dužine utrošen je rad 18 J. Kolika je konstanta opruge k u njutnima po metru?",
      answer: "400",
      kind: "integer",
      explanation:
        "Za oprugu važi F(x) = kx, pa je rad W = ∫₀^{0,3} kx dx = k·(0,3)²/2 = 0,045k. Iz 0,045k = 18 sledi k = 400 N/m.",
      steps: [
        "Rad opruge: W = ∫₀^{0,3} kx dx = k·(x²/2)|₀^{0,3}.",
        "Uvrsti s = 0,3 m: W = k·0,09/2 = 0,045k.",
        "Reši 0,045k = 18: k = 18/0,045 = 400 N/m.",
      ],
    },
    {
      prompt:
        "Telo se kreće duž ose x od x = 0 do x = 4 m pod dejstvom promenljive sile F(x) = 2x + 3 N. Koliki rad je izvršen? Upiši broj džula.",
      answer: "28",
      kind: "integer",
      explanation:
        "Rad promenljive sile je W = ∫₀⁴ (2x + 3) dx = (x² + 3x)|₀⁴ = 16 + 12 = 28 J.",
      steps: [
        "Postavi integral: W = ∫₀⁴ (2x + 3) dx.",
        "Primitivna funkcija je x² + 3x.",
        "W = (4² + 3·4) − 0 = 16 + 12 = 28 J.",
      ],
    },
  ],
  "osnovni-pojmovi-i-red-jednacine": [
    {
      prompt: "Koliki je red diferencijalne jednačine x²y″ + (y′)³ − 4y = sin x?",
      answer: "2",
      options: ["1", "2", "3", "6"],
      explanation:
        "Red određuje najviši izvod koji se pojavljuje: to je y″ (drugi izvod). Stepen (y′)³ ne utiče na red, pa je jednačina drugog reda.",
      steps: [
        "Pronađi sve izvode u jednačini: y′ i y″.",
        "Najviši izvod je y″, a to je izvod drugog reda.",
        "Zato je red jednačine 2, bez obzira na (y′)³.",
      ],
    },
    {
      prompt:
        "Za diferencijalnu jednačinu y′ = 6x² opšte rešenje je y = 2x³ + C. Ako je y(1) = 5, koliko je y(2)?",
      answer: "19",
      kind: "integer",
      explanation:
        "Iz y(1) = 5 sledi 2·1³ + C = 5, pa je C = 3 i partikularno rešenje je y = 2x³ + 3. Tada je y(2) = 2·8 + 3 = 19.",
      steps: [
        "Uvrsti x = 1: 2·1³ + C = 5 → 2 + C = 5 → C = 3.",
        "Partikularno rešenje je y = 2x³ + 3.",
        "Uvrsti x = 2: y(2) = 2·2³ + 3 = 16 + 3 = 19.",
      ],
    },
    {
      prompt: "Koja funkcija je rešenje diferencijalne jednačine y″ + 4y = 0?",
      answer: "y = sin(2x)",
      options: ["y = sin(4x)", "y = e^{2x}", "y = sin(2x)", "y = x² + 4"],
      explanation:
        "Za y = sin(2x) je y′ = 2 cos(2x), a y″ = −4 sin(2x). Zato je y″ + 4y = −4 sin(2x) + 4 sin(2x) = 0 za svako x. Za y = sin(4x) bilo bi y″ + 4y = −12 sin(4x) ≠ 0.",
      steps: [
        "Diferenciraj y = sin(2x): y′ = 2 cos(2x).",
        "Drugi izvod: y″ = −4 sin(2x).",
        "Zameni u jednačinu: −4 sin(2x) + 4 sin(2x) = 0, pa je rešenje tačno.",
      ],
    },
    {
      prompt:
        "Koliko nezavisnih proizvoljnih konstanti sadrži opšte rešenje diferencijalne jednačine y⁽⁴⁾ − 2y″ + y = 0?",
      answer: "4",
      kind: "integer",
      explanation:
        "Najviši izvod u jednačini je y⁽⁴⁾, pa je jednačina četvrtog reda. Opšte rešenje reda n sadrži tačno n nezavisnih konstanti, dakle 4.",
      steps: [
        "Pronađi najviši izvod: y⁽⁴⁾, pa je red jednačine 4.",
        "Broj nezavisnih konstanti u opštem rešenju jednak je redu jednačine.",
        "Zato opšte rešenje sadrži 4 konstante.",
      ],
    },
    {
      prompt:
        "Za jednačinu y′ = 2x opšte rešenje je y = x² + C. Koje partikularno rešenje prolazi kroz tačku (1, 4)?",
      answer: "y = x² + 3",
      options: ["y = x² + 3", "y = x² + 4", "y = x² + 1", "y = x² − 3"],
      explanation:
        "Uvrstimo x = 1 i y = 4 u opšte rešenje: 4 = 1² + C, pa je C = 3. Partikularno rešenje je y = x² + 3; provera: 1² + 3 = 4.",
      steps: [
        "Uvrsti tačku (1, 4): 4 = 1² + C.",
        "Dobijamo C = 3.",
        "Partikularno rešenje je y = x² + 3, jer je (x² + 3)′ = 2x.",
      ],
    },
  ],
  "jednacine-sa-razdvajanjem-promenljivih": [
    {
      prompt: "Koliko je opšte rešenje diferencijalne jednačine y′ = y·cos x?",
      answer: "y = C·e^{sin x}",
      options: ["y = C·e^{cos x}", "y = C·sin x", "y = C·e^{sin x}", "y = sin x + C"],
      explanation:
        "Razdvajanjem za y ≠ 0 dobijamo dy/y = cos x dx, pa je ln|y| = sin x + C₁ i y = C·e^{sin x}. Provera: y′ = C·cos x·e^{sin x} = y·cos x.",
      steps: [
        "Razdvoji promenljive: dy/y = cos x dx.",
        "Integrali: ln|y| = sin x + C₁.",
        "Eksponenciraj: y = C·e^{sin x}. Provera: y′ = C·cos x·e^{sin x} = y·cos x.",
      ],
    },
    {
      prompt: "Reši jednačinu y′ = 2x/y za y > 0 uz početni uslov y(0) = 1. Koliko je y(2)?",
      answer: "3",
      kind: "integer",
      explanation:
        "Razdvajanjem: y dy = 2x dx, pa je y²/2 = x² + C, odnosno y² = 2x² + C₁. Iz y(0) = 1 sledi C₁ = 1, pa je y = √(2x² + 1) i y(2) = √(8 + 1) = 3.",
      steps: [
        "Množi sa y: y dy = 2x dx, pa je y²/2 = x² + C → y² = 2x² + C₁.",
        "Uvrsti y(0) = 1: 1 = 0 + C₁ → C₁ = 1.",
        "y = √(2x² + 1), pa je y(2) = √(2·4 + 1) = √9 = 3.",
      ],
    },
    {
      prompt: "Koja su konstantna rešenja diferencijalne jednačine y′ = (y − 2)(y + 1)?",
      answer: "y = 2 i y = −1",
      options: ["Samo y = 2", "y = 2 i y = −1", "y = 2 i y = 1", "Nema konstantnih rešenja"],
      explanation:
        "Konstantna funkcija ima izvod y′ = 0, pa mora biti (y − 2)(y + 1) = 0. Odatle je y = 2 ili y = −1, i obe konstantne funkcije zaista zadovoljavaju jednačinu.",
      steps: [
        "Za konstantno rešenje y = c važi y′ = 0.",
        "Uvrsti u jednačinu: 0 = (c − 2)(c + 1).",
        "Proizvod je nula za c = 2 ili c = −1, pa su to konstantna rešenja.",
      ],
    },
    {
      prompt:
        "Rešenje jednačine y′ = y² zadovoljava početni uslov y(0) = 1/3. Koliko je y(1)? Upiši decimalni broj.",
      answer: "0.5",
      kind: "decimal",
      explanation:
        "Razdvajanjem dy/y² = dx dobijamo −1/y = x + C. Iz y(0) = 1/3 sledi −3 = C, pa je −1/y = x − 3 i y = 1/(3 − x). Tada je y(1) = 1/2 = 0.5.",
      steps: [
        "dy/y² = dx → ∫y^{−2} dy = ∫dx → −1/y = x + C.",
        "Uvrsti x = 0, y = 1/3: −3 = C, pa je y = 1/(3 − x).",
        "y(1) = 1/(3 − 1) = 1/2 = 0.5.",
      ],
    },
    {
      prompt: "Koliko je opšte rešenje diferencijalne jednačine y′ = y²?",
      answer: "y = 1/(C − x)",
      options: ["y = C·eˣ", "y = C − x", "y = x + C", "y = 1/(C − x)"],
      explanation:
        "Za y ≠ 0 razdvajamo dy/y² = dx, pa je −1/y = x + C₁. Rešavanjem po y dobijamo y = −1/(x + C₁), što možemo zapisati i kao y = 1/(C − x). Provera: y′ = 1/(C − x)² = y².",
      steps: [
        "Razdvoji: dy/y² = dx.",
        "Integrali: −1/y = x + C₁, pa je y = −1/(x + C₁).",
        "Preimenuj konstantu (−C₁ = C): y = 1/(C − x). Provera: y′ = 1/(C − x)² = y².",
      ],
    },
  ],
  "linearna-diferencijalna-jednacina-prvog-reda": [
    {
      prompt: "Koji je integracioni faktor za jednačinu y′ − 3y = x?",
      answer: "e^{−3x}",
      options: ["e^{3x}", "e^{−3x}", "−3x", "e^{x/3}"],
      explanation:
        "Jednačina je u obliku y′ + P(x)y = Q(x) sa P(x) = −3. Integracioni faktor je μ(x) = e^{∫P(x)dx} = e^{∫−3 dx} = e^{−3x}.",
      steps: [
        "Pročitaj koeficijent uz y: P(x) = −3.",
        "μ(x) = e^{∫P(x)dx} = e^{−3x}.",
        "Provera: (e^{−3x}y)′ = e^{−3x}y′ − 3e^{−3x}y = e^{−3x}(y′ − 3y).",
      ],
    },
    {
      prompt: "Rešenje jednačine y′ − 4y = 0 zadovoljava početni uslov y(0) = 2. Koliko je y(ln 2)?",
      answer: "32",
      kind: "integer",
      explanation:
        "Homogena jednačina y′ = 4y ima opšte rešenje y = C·e^{4x}. Iz y(0) = 2 sledi C = 2, pa je y(ln 2) = 2·e^{4 ln 2} = 2·(e^{ln 2})⁴ = 2·2⁴ = 32.",
      steps: [
        "Razdvoji: dy/y = 4 dx → ln|y| = 4x + C₁ → y = C·e^{4x}.",
        "y(0) = 2 → C·e⁰ = 2 → C = 2.",
        "y(ln 2) = 2·e^{4 ln 2} = 2·2⁴ = 2·16 = 32.",
      ],
    },
    {
      prompt: "Koliko je opšte rešenje diferencijalne jednačine y′ + 2y = 4?",
      answer: "y = 2 + C·e^{−2x}",
      options: ["y = 2 + C·e^{−2x}", "y = 2 + C·e^{2x}", "y = 4 + C·e^{−2x}", "y = C·e^{−2x}"],
      explanation:
        "Homogena jednačina y′ + 2y = 0 ima rešenje C·e^{−2x}, a partikularno rešenje nehomogene je konstanta y = 2 jer je 0 + 2·2 = 4. Zato je opšte rešenje y = 2 + C·e^{−2x}.",
      steps: [
        "Reši homogenu jednačinu: y′ + 2y = 0 → y_h = C·e^{−2x}.",
        "Nađi partikularno rešenje y_p = 2: y_p′ + 2y_p = 0 + 4 = 4.",
        "Opšte rešenje je y = y_h + y_p = 2 + C·e^{−2x}.",
      ],
    },
    {
      prompt:
        "Rešenje jednačine y′ + 2y = 6eˣ zadovoljava početni uslov y(0) = 1. Koliko je y(ln 2)? Upiši decimalni broj.",
      answer: "3.75",
      kind: "decimal",
      explanation:
        "Integracioni faktor je μ = e^{2x}, pa je (e^{2x}y)′ = 6e^{3x} i e^{2x}y = 2e^{3x} + C, odnosno y = 2eˣ + C·e^{−2x}. Iz y(0) = 1 sledi 2 + C = 1, pa je C = −1 i y = 2eˣ − e^{−2x}. Tada je y(ln 2) = 2·2 − e^{−2 ln 2} = 4 − 1/4 = 3.75.",
      steps: [
        "μ(x) = e^{∫2 dx} = e^{2x}; pomnoži jednačinu: (e^{2x}y)′ = 6e^{3x}.",
        "Integrali: e^{2x}y = 2e^{3x} + C → y = 2eˣ + C·e^{−2x}.",
        "y(0) = 1 → 2 + C = 1 → C = −1, pa je y = 2eˣ − e^{−2x}.",
        "y(ln 2) = 2·2 − e^{−2 ln 2} = 4 − 1/4 = 3.75.",
      ],
    },
    {
      prompt:
        "Šta dobijamo kada linearnu jednačinu y′ + P(x)y = Q(x) pomnožimo integracionim faktorom μ(x) = e^{∫P(x)dx}?",
      answer: "Levu stranu možemo zapisati kao izvod proizvoda (μ(x)·y)′.",
      options: [
        "Jednačina postaje homogena sa Q = 0.",
        "Dobijamo y′ = μ(x)·Q(x).",
        "Levu stranu možemo zapisati kao izvod proizvoda (μ(x)·y)′.",
        "Integracioni faktor uklanja konstantu C.",
      ],
      explanation:
        "Po pravilu izvoda proizvoda je (μy)′ = μy′ + μ′y, a μ′ = Pμ, pa je (μy)′ = μ(y′ + Py). Množenjem cela jednačina postaje (μ·y)′ = μ·Q.",
      steps: [
        "Izračunaj izvod faktora: μ′ = (e^{∫P dx})′ = P·e^{∫P dx} = P·μ.",
        "Tada je (μy)′ = μy′ + μ′y = μ(y′ + Py).",
        "Zato posle množenja važi (μ·y)′ = μ·Q, pa obe strane možemo integraliti.",
      ],
    },
  ],
  "primene-u-fizici-i-tehnici": [
    {
      prompt:
        "Radioaktivni uzorak mase 100 g ima poluvreme 8 godina. Koliko grama uzorka ostane posle 24 godine? Upiši decimalni broj.",
      answer: "12.5",
      kind: "decimal",
      explanation:
        "Protekla su 24 : 8 = 3 poluvremena, pa ostaje 100·(1/2)³ = 100/8 = 12.5 g.",
      steps: ["Broj poluvremena: 24/8 = 3.", "Preostala masa: N = 100·(1/2)³ = 100/8.", "N = 12.5 g."],
    },
    {
      prompt:
        "Količina bakterija raste po zakonu N(t) = N₀·e^{kt}. Ako se broj bakterija udvostruči za 3 sata, koliko je k?",
      answer: "(ln 2)/3",
      options: ["3 ln 2", "(ln 3)/2", "(ln 2)/3", "ln 2"],
      explanation:
        "Udvostručavanje znači N(3) = 2N₀, pa iz N₀e^{3k} = 2N₀ sledi e^{3k} = 2. Logaritmovanjem je 3k = ln 2, odnosno k = (ln 2)/3.",
      steps: [
        "Uvrsti t = 3 i N(3) = 2N₀: N₀e^{3k} = 2N₀.",
        "Podeli sa N₀: e^{3k} = 2.",
        "Primeni ln: 3k = ln 2 → k = (ln 2)/3.",
      ],
    },
    {
      prompt:
        "Telo temperature 80 °C hladi se u prostoriji temperature 20 °C po zakonu T(t) = 20 + 60e^{−kt}. Posle 15 minuta temperatura tela je 50 °C. Kolika je temperatura tela posle 30 minuta? Upiši broj stepeni.",
      answer: "35",
      kind: "integer",
      explanation:
        "Iz T(15) = 50 sledi 20 + 60e^{−15k} = 50, pa je e^{−15k} = 1/2. Zato je e^{−30k} = (e^{−15k})² = 1/4 i T(30) = 20 + 60·1/4 = 35 °C.",
      steps: [
        "Uvrsti T(15) = 50: 20 + 60e^{−15k} = 50 → 60e^{−15k} = 30.",
        "e^{−15k} = 1/2, pa je e^{−30k} = (1/2)² = 1/4.",
        "T(30) = 20 + 60·(1/4) = 20 + 15 = 35 °C.",
      ],
    },
    {
      prompt:
        "U kolu RL je R = 2 Ω, L = 4 H i E = 10 V, a struja na početku je nula. Struja je data sa I(t) = (E/R)(1 − e^{−Rt/L}). Kolika je struja u amperima u trenutku t = 2 ln 4 s? Upiši decimalni broj.",
      answer: "3.75",
      kind: "decimal",
      explanation:
        "E/R = 10/2 = 5 A, a Rt/L = 2t/4 = t/2. Za t = 2 ln 4 je e^{−t/2} = e^{−ln 4} = 1/4, pa je I = 5·(1 − 1/4) = 5·3/4 = 3.75 A.",
      steps: [
        "Izračunaj E/R = 10/2 = 5 i eksponent Rt/L = (2/4)t = t/2.",
        "Uvrsti t = 2 ln 4: e^{−t/2} = e^{−ln 4} = 1/4.",
        "I(2 ln 4) = 5·(1 − 1/4) = 5·3/4 = 3.75 A.",
      ],
    },
    {
      prompt:
        "Telo mase m pada iz mirovanja pod silom teže mg, a sila otpora sredine je kv. Koja je granična brzina tela?",
      answer: "mg/k",
      options: ["k/(mg)", "mg/k", "g/k", "mk/g"],
      explanation:
        "Jednačina kretanja je m·v′ = mg − kv, pa je v(t) = (mg/k)(1 − e^{−kt/m}). Kada t → ∞, eksponencijalni član teži nuli, pa granična brzina iznosi mg/k.",
      steps: [
        "Postavi drugi Njutnov zakon: m·v′ = mg − kv.",
        "Rešenje iz mirovanja je v(t) = (mg/k)(1 − e^{−kt/m}).",
        "Kada t → ∞, e^{−kt/m} → 0, pa v → mg/k.",
      ],
    },
  ],
  "matrice-i-operacije-sa-matricama": [
    {
      prompt:
        "Date su matrice A = [2, −1; 0, 3] i B = [1, 4; −2, 1]. Koliki je element u prvoj vrsti i drugoj koloni matrice AB?",
      answer: "7",
      kind: "integer",
      explanation:
        "Element (1, 2) matrice AB je skalarni proizvod prve vrste A (2, −1) i druge kolone B (4, 1): 2·4 + (−1)·1 = 8 − 1 = 7.",
      steps: [
        "Uzmi prvu vrstu A: (2, −1).",
        "Uzmi drugu kolonu B: (4, 1).",
        "Skalarni proizvod: 2·4 + (−1)·1 = 8 − 1 = 7.",
      ],
    },
    {
      prompt: "Za matrice A = [3, −1; 2, 4] i B = [1, 2; −1, 0], koliko je 2A − B?",
      answer: "[5, −4; 5, 8]",
      options: ["[5, 0; 3, 8]", "[7, 0; 3, 8]", "[5, −4; 5, 8]", "[5, −4; 5, −8]"],
      explanation:
        "Pomnožimo A skalarom 2: 2A = [6, −2; 4, 8]. Zatim oduzmemo B element po element: 2A − B = [6 − 1, −2 − 2; 4 − (−1), 8 − 0] = [5, −4; 5, 8].",
      steps: [
        "Pomnoži svaki element matrice A sa 2: 2A = [6, −2; 4, 8].",
        "Oduzmi B = [1, 2; −1, 0] element po element.",
        "Dobijamo [6 − 1, −2 − 2; 4 + 1, 8 − 0] = [5, −4; 5, 8].",
      ],
    },
    {
      prompt: "Ako je matrica A tipa 2×4, a matrica B tipa 4×3, šta važi za proizvod BA?",
      answer: "Nije definisan",
      options: ["Tipa je 3×4", "Tipa je 4×4", "Nije definisan", "Tipa je 2×3"],
      explanation:
        "Za proizvod BA broj kolona matrice B mora biti jednak broju vrsta matrice A. B ima 3 kolone, a A ima 2 vrste, pa se 3 ≠ 2 i proizvod BA nije definisan. (Proizvod AB jeste definisan i tipa je 2×3.)",
      steps: [
        "Pročitaj tipove: B je 4×3 (3 kolone), A je 2×4 (2 vrste).",
        "Uporedi unutrašnje dimenzije za BA: 3 ≠ 2.",
        "Zato BA nije definisan; AB bi bio definisan i tipa 2×3.",
      ],
    },
    {
      prompt:
        "Date su matrice A = [1, 2; 0, −1; 3, 1] i B = [2, 0; 1, 4]. Koliki je element u trećoj vrsti i drugoj koloni matrice AB?",
      answer: "4",
      kind: "integer",
      explanation:
        "Element (3, 2) matrice AB je skalarni proizvod treće vrste A (3, 1) i druge kolone B (0, 4): 3·0 + 1·4 = 4.",
      steps: [
        "Uzmi treću vrstu A: (3, 1).",
        "Uzmi drugu kolonu B: (0, 4).",
        "Skalarni proizvod: 3·0 + 1·4 = 0 + 4 = 4.",
      ],
    },
    {
      prompt: "Za matrice A = [1, 2; 3, 4] i B = [0, 1; 1, 0], koliko je (AB)ᵀ?",
      answer: "[2, 4; 1, 3]",
      options: ["[2, 1; 4, 3]", "[2, 4; 1, 3]", "[1, 4; 3, 2]", "[0, 1; 1, 0]"],
      explanation:
        "Pomnožimo: AB = [2, 1; 4, 3], pa transponovanjem vrsta i kolona dobijamo (AB)ᵀ = [2, 4; 1, 3]. Isti rezultat daje i BᵀAᵀ = B Aᵀ.",
      steps: [
        "Izračunaj AB: prva vrsta [1, 2] puta kolone B daje [2, 1], druga vrsta [3, 4] daje [4, 3], pa je AB = [2, 1; 4, 3].",
        "Transponuj AB: vrste postaju kolone, pa je (AB)ᵀ = [2, 4; 1, 3].",
        "Provera preko (AB)ᵀ = BᵀAᵀ: B Aᵀ = [0, 1; 1, 0]·[1, 3; 2, 4] = [2, 4; 1, 3].",
      ],
    },
  ],
  "determinante-i-inverzna-matrica": [
    {
      prompt: "Kolika je determinanta matrice [4, −1, 2; 3, 0, 1; −2, 5, 1]?",
      answer: "15",
      kind: "integer",
      explanation:
        "Razvijanjem po prvoj vrsti: det = 4·(0·1 − 1·5) − (−1)·(3·1 − 1·(−2)) + 2·(3·5 − 0·(−2)) = 4·(−5) + 1·5 + 2·15 = −20 + 5 + 30 = 15.",
      steps: [
        "Razvij po prvoj vrsti: det = 4·C₁₁ + (−1)·C₁₂ + 2·C₁₃.",
        "C₁₁ = 0·1 − 1·5 = −5, C₁₂ = −(3·1 − 1·(−2)) = −5, C₁₃ = 3·5 − 0·(−2) = 15.",
        "det = 4·(−5) + (−1)·(−5) + 2·15 = −20 + 5 + 30 = 15.",
      ],
    },
    {
      prompt: "Kolika je inverzna matrica matrice A = [1, 2; 3, 4]?",
      answer: "[−2, 1; 3/2, −1/2]",
      options: [
        "[2, −1; −3/2, 1/2]",
        "[4, −2; −3, 1]",
        "[−2, 1; 3/2, −1/2]",
        "[−2, 1; −3/2, −1/2]",
      ],
      explanation:
        "Determinanta je det A = 1·4 − 2·3 = −2. Zamenom mesta dijagonalnim elementima i promenom znaka elementima izvan glavne dijagonale dobijamo A⁻¹ = (1/(−2))·[4, −2; −3, 1] = [−2, 1; 3/2, −1/2].",
      steps: [
        "Izračunaj det A = 1·4 − 2·3 = 4 − 6 = −2.",
        "Formiraj adjugovanu matricu: [4, −2; −3, 1].",
        "Podeli determinantom −2: A⁻¹ = [−2, 1; 3/2, −1/2]. Provera: A·A⁻¹ = [1, 0; 0, 1].",
      ],
    },
    {
      prompt: "A je kvadratna matrica reda 2 i važi det A = 3. Koliko je det(2A)?",
      answer: "12",
      kind: "integer",
      explanation:
        "Množenjem matrice reda 2 skalarom 2 svaka od dve vrste množi se sa 2, pa se determinanta množi sa 2·2 = 4. Zato je det(2A) = 2²·det A = 4·3 = 12.",
      steps: [
        "Svaka vrsta matrice A pomnoži se brojem 2, a determinanta je višelinearna po vrstama.",
        "Zato izvlačenje faktora 2 iz svake od 2 vrste daje faktor 2² = 4.",
        "det(2A) = 4·det A = 4·3 = 12.",
      ],
    },
    {
      prompt: "Za kvadratnu matricu A reda 3 važi det A = 0. Šta od navedenog sigurno važi?",
      answer: "A nema inverznu matricu.",
      options: [
        "A ima inverznu matricu A⁻¹.",
        "A nema inverznu matricu.",
        "det Aᵀ ≠ 0.",
        "Svaki sistem A·X = B ima jedinstveno rešenje.",
      ],
      explanation:
        "Kvadratna matrica ima inverznu ako i samo ako je njena determinanta različita od nule. Pošto je det A = 0, matrica A je singularna i nema inverznu; pritom je i det Aᵀ = det A = 0, a sistem A·X = B može biti nemoguć ili imati beskonačno rešenja.",
      steps: [
        "Uslov invertibilnosti: det A ≠ 0.",
        "Ovde je det A = 0, pa A nema inverznu matricu.",
        "Dodatno, det Aᵀ = det A = 0, a sistem A·X = B nema jedinstveno rešenje.",
      ],
    },
    {
      prompt: "Za koju vrednost k je matrica [1, k; 4, 9] singularna? Upiši decimalni broj.",
      answer: "2.25",
      kind: "decimal",
      explanation:
        "Matrica je singularna kada je njena determinanta nula: det = 1·9 − k·4 = 9 − 4k = 0. Odatle je 4k = 9, pa je k = 9/4 = 2.25.",
      steps: [
        "Izračunaj determinantu: det[1, k; 4, 9] = 1·9 − k·4 = 9 − 4k.",
        "Postavi uslov singularnosti: 9 − 4k = 0.",
        "4k = 9 → k = 9/4 = 2.25.",
      ],
    },
  ],
  "sistemi-linearnih-jednacina-gausov-metod": [
    {
      prompt: "Reši sistem 2x + y = 8, x − y = 1. Koliko je x + y?",
      answer: "5",
      kind: "integer",
      explanation:
        "Sabiranjem jednačina dobijamo 3x = 9, pa je x = 3. Iz druge jednačine je y = x − 1 = 2, pa je x + y = 3 + 2 = 5.",
      steps: [
        "Saberi jednačine: (2x + y) + (x − y) = 8 + 1 → 3x = 9.",
        "x = 3; iz x − y = 1 sledi y = 2.",
        "Provera: 2·3 + 2 = 8; x + y = 3 + 2 = 5.",
      ],
    },
    {
      prompt: "Koliko rešenja ima sistem x + 2y = 4, 2x + 4y = 9?",
      answer: "Nema rešenja",
      options: ["Jedinstveno rešenje", "Beskonačno mnogo rešenja", "Nema rešenja", "Tačno dva rešenja"],
      explanation:
        "Pomnožimo prvu jednačinu sa 2: 2x + 4y = 8. Druga jednačina glasi 2x + 4y = 9, pa oduzimanjem dobijamo 0 = 1, što je nemoguće. Sistem je nesaglasan i nema rešenja.",
      steps: [
        "Pomnoži prvu jednačinu sa 2: 2x + 4y = 8.",
        "Oduzmi od druge jednačine 2x + 4y = 9: 0 = 1.",
        "Dobijena protivrečnost znači da sistem nema rešenja.",
      ],
    },
    {
      prompt:
        "Sistem x + y + z = 4, 2x − y + z = 1, x + 2y − z = 4 ima jedinstveno rešenje. Koliko je y?",
      answer: "2",
      kind: "integer",
      explanation:
        "Eliminacijom promenljive x: R₂ − 2R₁ daje −3y − z = −7, odnosno 3y + z = 7, a R₃ − R₁ daje y − 2z = 0. Iz druge je y = 2z, pa 3·2z + z = 7, odnosno 7z = 7, z = 1 i y = 2. Tada je x = 4 − y − z = 1, pa je rešenje (1, 2, 1).",
      steps: [
        "Zapiši proširenu matricu [1, 1, 1 | 4; 2, −1, 1 | 1; 1, 2, −1 | 4].",
        "R₂ − 2R₁ daje [0, −3, −1 | −7], a R₃ − R₁ daje [0, 1, −2 | 0].",
        "Iz druge nove vrste y = 2z; uvrsti u 3y + z = 7: 7z = 7 → z = 1, y = 2.",
        "Provera: x = 4 − 2 − 1 = 1; 2·1 − 2 + 1 = 1 i 1 + 4 − 1 = 4, pa je y = 2.",
      ],
    },
    {
      prompt:
        "Za sistem od dve jednačine sa dve nepoznate determinanta sistema je D = −2, a determinanta D_y = 6. Koliko je y po Kramerovom pravilu?",
      answer: "−3",
      options: ["3", "−3", "−1/3", "1/3"],
      explanation: "Kramerovo pravilo kaže y = D_y/D, uz uslov D ≠ 0. Ovde je y = 6/(−2) = −3.",
      steps: [
        "Proveri uslov: D = −2 ≠ 0, pa je Kramerovo pravilo primenljivo.",
        "Uvrsti u formulu: y = D_y/D = 6/(−2).",
        "Izračunaj: y = −3.",
      ],
    },
    {
      prompt: "Koliki je rang matrice A = [1, 2, 3; 2, 4, 6; 1, 0, 1]?",
      answer: "2",
      kind: "integer",
      explanation:
        "Druga vrsta je dvostruka prva vrsta, pa se elementarnim transformacijama poništava. Prva i treća vrsta su linearno nezavisne jer je minor det[1, 2; 1, 0] = −2 ≠ 0, pa je rang matrice 2.",
      steps: [
        "Uoči da je druga vrsta [2, 4, 6] = 2·[1, 2, 3], pa je zavisna od prve.",
        "Posle transformacije R₂ ← R₂ − 2R₁ dobijamo nultu vrstu, a ostaju vrste [1, 2, 3] i [1, 0, 1].",
        "Minor iz prve i treće vrste i prve dve kolone je det[1, 2; 1, 0] = −2 ≠ 0, pa je rang 2.",
      ],
    },
  ],
  "uvod-u-sopstvene-vrednosti-i-vektore": [
    {
      prompt: "Koliki je zbir sopstvenih vrednosti matrice A = [7, −2; 3, 4]?",
      answer: "11",
      kind: "integer",
      explanation:
        "Zbir sopstvenih vrednosti matrice jednak je njenom tragu, odnosno zbiru elemenata na glavnoj dijagonali: λ₁ + λ₂ = 7 + 4 = 11.",
      steps: [
        "Nađi trag matrice: tr A = 7 + 4 = 11.",
        "Po osobinama sopstvenih vrednosti važi λ₁ + λ₂ = tr A.",
        "Zato je zbir sopstvenih vrednosti 11.",
      ],
    },
    {
      prompt: "Kolike su sopstvene vrednosti matrice A = [6, 2; 0, 1]?",
      answer: "6 i 1",
      options: ["6 i 2", "3 i 2", "0 i 1", "6 i 1"],
      explanation:
        "Za gornju trouglastu matricu sopstvene vrednosti su elementi na glavnoj dijagonali. Provera preko karakteristične jednačine: det[6 − λ, 2; 0, 1 − λ] = (6 − λ)(1 − λ) = 0, pa je λ = 6 ili λ = 1.",
      steps: [
        "Formiraj A − λI = [6 − λ, 2; 0, 1 − λ].",
        "Determinanta trouglaste matrice je proizvod dijagonalnih elemenata: (6 − λ)(1 − λ) = 0.",
        "Rešenja su λ₁ = 6 i λ₂ = 1.",
      ],
    },
    {
      prompt:
        "Koji vektor je sopstveni vektor matrice A = [2, 3; 0, 2] koji odgovara sopstvenoj vrednosti λ = 2?",
      answer: "(1, 0)",
      options: ["(0, 1)", "(1, 1)", "(1, 0)", "(3, 2)"],
      explanation:
        "Rešimo (A − 2I)v = 0: matrica A − 2I je [0, 3; 0, 0], pa je 3v₂ = 0, odnosno v₂ = 0, a v₁ je slobodno. Nenulti vektori su oblika t(1, 0), pa je (1, 0) sopstveni vektor. Provera: A(1, 0) = (2, 0) = 2(1, 0).",
      steps: [
        "Izračunaj A − 2I = [0, 3; 0, 0].",
        "Jednačina (A − 2I)v = 0 daje 3v₂ = 0, pa je v₂ = 0, a v₁ proizvoljno različito od nule.",
        "Zato je v = t(1, 0), a iz ponuđenih vektora to je (1, 0). Provera: A(1, 0) = (2, 0) = 2(1, 0).",
      ],
    },
    {
      prompt:
        "Za matricu A = [1, 3; 3, 1] sopstvene vrednosti su λ₁ i λ₂. Koliko je λ₁² + λ₂²?",
      answer: "20",
      kind: "integer",
      explanation:
        "Trag matrice je tr A = 1 + 1 = 2, a determinanta det A = 1·1 − 3·3 = −8. Zato je λ₁ + λ₂ = 2 i λ₁λ₂ = −8, pa je λ₁² + λ₂² = (λ₁ + λ₂)² − 2λ₁λ₂ = 4 + 16 = 20.",
      steps: [
        "Izračunaj tr A = 2 i det A = 1 − 9 = −8.",
        "Po Vijetovim vezama za karakterističnu jednačinu: λ₁ + λ₂ = 2, λ₁λ₂ = −8.",
        "λ₁² + λ₂² = (λ₁ + λ₂)² − 2λ₁λ₂ = 4 − 2·(−8) = 20.",
        "Provera: λ₁ = 4, λ₂ = −2, pa je 16 + 4 = 20.",
      ],
    },
    {
      prompt: "Matrica A reda 2 ima sopstvene vrednosti λ₁ = 2 i λ₂ = −3. Koliko je det A?",
      answer: "−6",
      options: ["6", "−6", "5", "−1"],
      explanation:
        "Proizvod sopstvenih vrednosti kvadratne matrice jednak je njenoj determinanti: det A = λ₁·λ₂ = 2·(−3) = −6. Zbir sopstvenih vrednosti bio bi trag matrice, 2 + (−3) = −1.",
      steps: [
        "Podseti se veze: λ₁·λ₂ = det A.",
        "Uvrsti vrednosti: det A = 2·(−3).",
        "det A = −6.",
      ],
    },
  ],
  "sistematizacija-algebra-i-funkcije": [
    {
      prompt: "Koliki je domen funkcije f(x) = √(x + 1)/(x − 2)?",
      answer: "[−1, 2) ∪ (2, ∞)",
      options: ["[−1, ∞)", "(−1, 2) ∪ (2, ∞)", "[−1, 2) ∪ (2, ∞)", "[−1, 2]"],
      explanation:
        "Potkoreni izraz mora biti nenegativan: x + 1 ≥ 0, pa je x ≥ −1. Imenilac ne sme biti nula: x − 2 ≠ 0, pa je x ≠ 2. Presek uslova je [−1, 2) ∪ (2, ∞).",
      steps: [
        "Uslov za koren: x + 1 ≥ 0 → x ≥ −1.",
        "Uslov za imenilac: x − 2 ≠ 0 → x ≠ 2.",
        "Presek: x ∈ [−1, 2) ∪ (2, ∞).",
      ],
    },
    {
      prompt: "Date su funkcije f(x) = x² + 1 i g(x) = 2x − 3. Koliko je (f∘g)(1)?",
      answer: "2",
      kind: "integer",
      explanation:
        "Kompozicija (f∘g)(x) = f(g(x)) prvo primenjuje g. Za x = 1 je g(1) = 2·1 − 3 = −1, a zatim f(−1) = (−1)² + 1 = 2.",
      steps: [
        "Izračunaj unutrašnju funkciju: g(1) = 2·1 − 3 = −1.",
        "Uvrsti u spoljašnju funkciju: f(−1) = (−1)² + 1 = 1 + 1 = 2.",
        "Zato je (f∘g)(1) = 2.",
      ],
    },
    {
      prompt: "Reši jednačinu log₂ x + log₂(x − 2) = 3. Koliko je x?",
      answer: "4",
      kind: "integer",
      explanation:
        "Domen: x > 0 i x − 2 > 0, dakle x > 2. Zbir logaritama je log₂(x(x − 2)) = 3, pa je x(x − 2) = 2³ = 8, odnosno x² − 2x − 8 = 0. Rešenja su x = 4 i x = −2; x = −2 ne pripada domenu, pa je x = 4. Provera: log₂ 4 + log₂ 2 = 2 + 1 = 3.",
      steps: [
        "Zapiši domen: x > 0 i x − 2 > 0 → x > 2.",
        "log₂(x(x − 2)) = 3 → x(x − 2) = 8 → x² − 2x − 8 = 0.",
        "Faktoriši: (x − 4)(x + 2) = 0 → x = 4 ili x = −2.",
        "x = −2 odbacujemo zbog domena; provera za x = 4: log₂ 4 + log₂ 2 = 2 + 1 = 3.",
      ],
    },
    {
      prompt: "Kvadratna jednačina x² − 7x + 10 = 0 ima rešenja x₁ i x₂. Koliko je 1/x₁ + 1/x₂?",
      answer: "7/10",
      options: ["10/7", "−7/10", "7/10", "3/10"],
      explanation:
        "Po Vijetovim formulama je x₁ + x₂ = 7 i x₁x₂ = 10. Tada je 1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = 7/10. Provera: rešenja su 2 i 5, pa je 1/2 + 1/5 = 7/10.",
      steps: [
        "Pročitaj Vijetove formule: x₁ + x₂ = −(−7)/1 = 7, x₁x₂ = 10/1 = 10.",
        "Dovedi izraz na zajednički imenilac: 1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂).",
        "Uvrsti: 7/10. Provera: 1/2 + 1/5 = 5/10 + 2/10 = 7/10.",
      ],
    },
    {
      prompt: "Koje je rešenje nejednačine (x − 1)(x + 2) < 0?",
      answer: "x ∈ (−2, 1)",
      options: ["x ∈ (−∞, −2) ∪ (1, ∞)", "x ∈ (−2, 1)", "x ∈ [−2, 1]", "x ∈ (−1, 2)"],
      explanation:
        "Nule faktora su x = 1 i x = −2. Izraz je negativan između nula, pa je rešenje x ∈ (−2, 1); provera za x = 0 daje (0 − 1)(0 + 2) = −2 < 0.",
      steps: [
        "Nađi nule faktora: x − 1 = 0 → x = 1 i x + 2 = 0 → x = −2.",
        "Odredi znak po intervalima: za x < −2 izraz je pozitivan, na (−2, 1) negativan, za x > 1 pozitivan.",
        "Nejednakost je stroga, pa su nule isključene; rešenje je x ∈ (−2, 1).",
      ],
    },
  ],
  "sistematizacija-geometrija-i-trigonometrija": [
    {
      prompt: "U trouglu su stranice a = 3 i b = 5, a ugao između njih je γ = 120°. Kolika je stranica c?",
      answer: "7",
      kind: "integer",
      explanation:
        "Po kosinusnoj teoremi c² = a² + b² − 2ab·cos γ = 9 + 25 − 2·3·5·cos 120°. Pošto je cos 120° = −1/2, dobijamo c² = 34 + 15 = 49, pa je c = 7.",
      steps: [
        "Uvrsti u kosinusnu teoremu: c² = 3² + 5² − 2·3·5·cos 120°.",
        "cos 120° = −1/2, pa je c² = 9 + 25 + 15 = 49.",
        "Dužina je pozitivna: c = √49 = 7.",
      ],
    },
    {
      prompt: "U trouglu su stranice a = 4, b = 6 i c = 8. Koliko je cos γ, gde je γ ugao naspram stranice c?",
      answer: "−1/4",
      options: ["1/4", "−1/2", "−1/4", "−3/4"],
      explanation:
        "Iz kosinusne teoreme c² = a² + b² − 2ab·cos γ sledi cos γ = (a² + b² − c²)/(2ab) = (16 + 36 − 64)/(2·4·6) = −12/48 = −1/4.",
      steps: [
        "Izrazi kosinus: cos γ = (a² + b² − c²)/(2ab).",
        "Uvrsti: (4² + 6² − 8²)/(2·4·6) = (16 + 36 − 64)/48 = −12/48.",
        "Skrati: cos γ = −1/4 (ugao γ je tup, jer je c² > a² + b²).",
      ],
    },
    {
      prompt: "U trouglu su stranice a = 8 i b = 5, a ugao između njih je γ = 30°. Kolika je površina trougla u cm²?",
      answer: "10",
      kind: "integer",
      explanation:
        "Površina trougla je P = (1/2)·a·b·sin γ = (1/2)·8·5·sin 30° = 20·(1/2) = 10 cm².",
      steps: [
        "Formula: P = (1/2)·a·b·sin γ.",
        "Uvrsti: P = (1/2)·8·5·sin 30° = 20·(1/2).",
        "P = 10 cm².",
      ],
    },
    {
      prompt: "Ako je cos x = −3/5 i ugao x je u drugom kvadrantu, koliko je sin x?",
      answer: "4/5",
      options: ["−4/5", "4/5", "3/4", "−3/4"],
      explanation:
        "Iz sin²x + cos²x = 1 sledi sin²x = 1 − 9/25 = 16/25. U drugom kvadrantu je sinus pozitivan, pa je sin x = 4/5.",
      steps: [
        "Izračunaj sin²x = 1 − cos²x = 1 − (−3/5)² = 1 − 9/25 = 16/25.",
        "U drugom kvadrantu je sin x > 0.",
        "Zato je sin x = √(16/25) = 4/5.",
      ],
    },
    {
      prompt:
        "Koliko je rastojanje tačke A(−1, 2) od prave 4x − 3y + 1 = 0? Upiši decimalni broj.",
      answer: "1.8",
      kind: "decimal",
      explanation:
        "Koristimo formulu d = |Ax₀ + By₀ + C|/√(A² + B²): d = |4·(−1) − 3·2 + 1|/√(4² + (−3)²) = |−4 − 6 + 1|/5 = 9/5 = 1.8.",
      steps: [
        "Uvrsti tačku u brojilac: |4·(−1) − 3·2 + 1| = |−4 − 6 + 1| = |−9| = 9.",
        "Izračunaj imenilac: √(4² + (−3)²) = √25 = 5.",
        "d = 9/5 = 1.8.",
      ],
    },
  ],
  "sistematizacija-nizovi-analiza-i-verovatnoca": [
    {
      prompt: "U aritmetičkom nizu je a₁ = 5 i d = 3. Koliko je zbir prvih 6 članova S₆?",
      answer: "75",
      kind: "integer",
      explanation:
        "Šesti član je a₆ = a₁ + 5d = 5 + 15 = 20. Zbir prvih 6 članova je S₆ = 6·(a₁ + a₆)/2 = 3·(5 + 20) = 75.",
      steps: [
        "Nađi šesti član: a₆ = 5 + (6 − 1)·3 = 5 + 15 = 20.",
        "Primeni formulu S₆ = 6·(a₁ + a₆)/2 = 3·(5 + 20).",
        "S₆ = 3·25 = 75. Provera: S₆ = 3·(2·5 + 5·3) = 3·25 = 75.",
      ],
    },
    {
      prompt: "Koliki je zbir beskonačnog geometrijskog niza 8 + 4 + 2 + 1 + …?",
      answer: "16",
      options: ["12", "14", "16", "∞"],
      explanation:
        "Prvi član je b₁ = 8, a količnik q = 4/8 = 1/2. Pošto je |q| < 1, zbir je S = b₁/(1 − q) = 8/(1 − 1/2) = 8/(1/2) = 16.",
      steps: [
        "Pročitaj b₁ = 8 i izračunaj količnik q = 4/8 = 1/2.",
        "Proveri uslov konvergencije: |1/2| < 1, pa zbir postoji.",
        "S = b₁/(1 − q) = 8/(1/2) = 16.",
      ],
    },
    {
      prompt: "Koliko je lim_{x→0} (1 − cos x)/x²?",
      answer: "1/2",
      options: ["0", "1/4", "1/2", "1"],
      explanation:
        "Koristimo identitet 1 − cos x = 2 sin²(x/2): tada je (1 − cos x)/x² = 2·(sin(x/2)/(x/2))²·(1/4). Kada x → 0, sin(x/2)/(x/2) → 1, pa je limes 2·1·(1/4) = 1/2.",
      steps: [
        "Zameni 1 − cos x = 2 sin²(x/2).",
        "Prepiši: (1 − cos x)/x² = 2 sin²(x/2)/x² = 2·(sin(x/2)/(x/2))²·(x²/4)/x² = (1/2)·(sin(x/2)/(x/2))².",
        "Kada x → 0, sin(x/2)/(x/2) → 1, pa je limes 1/2.",
      ],
    },
    {
      prompt: "Koliko je izvod funkcije f(x) = x·ln x u tački x = e?",
      answer: "2",
      kind: "integer",
      explanation:
        "Po pravilu za izvod proizvoda: f′(x) = 1·ln x + x·(1/x) = ln x + 1. Za x = e je f′(e) = ln e + 1 = 1 + 1 = 2.",
      steps: [
        "f′(x) = (x)′·ln x + x·(ln x)′ = ln x + x·(1/x).",
        "Sredi: f′(x) = ln x + 1.",
        "Uvrsti x = e: f′(e) = ln e + 1 = 1 + 1 = 2.",
      ],
    },
    {
      prompt:
        "Kolika je verovatnoća da pri tri bacanja poštenog novčića tačno dva puta padne pismo? Odgovor upiši kao nesvodljiv razlomak.",
      answer: "3/8",
      kind: "fraction",
      explanation:
        "Ukupno je 2³ = 8 jednako verovatnih ishoda. Povoljni su oni sa tačno dva pisma: C(3, 2) = 3 ishoda (pismo, pismo, glava u tri rasporeda). Zato je P = 3/8.",
      steps: [
        "Broj svih ishoda tri bacanja: 2·2·2 = 8.",
        "Broj povoljnih ishoda: izaberi 2 od 3 bacanja za pismo, C(3, 2) = 3.",
        "P = 3/8.",
      ],
    },
  ],
  "zadaci-sa-prijemnih-rokova-ftn-i-pmf": [
    {
      prompt: "Reši jednačinu 2^{2x} − 5·2ˣ + 4 = 0. Koliko je x₁ + x₂ (zbir svih rešenja)?",
      answer: "2",
      kind: "integer",
      explanation:
        "Smena t = 2ˣ, t > 0 daje t² − 5t + 4 = 0, pa je (t − 1)(t − 4) = 0 i t = 1 ili t = 4. Tada je x = 0 ili x = 2, a zbir je 0 + 2 = 2.",
      steps: [
        "Uvedi smenu t = 2ˣ > 0: jednačina postaje t² − 5t + 4 = 0.",
        "Faktoriši: (t − 1)(t − 4) = 0 → t = 1 ili t = 4 (oba su pozitivna).",
        "Vrati smenu: 2ˣ = 1 → x = 0; 2ˣ = 4 → x = 2. Zbir je 0 + 2 = 2.",
      ],
    },
    {
      prompt: "Koje je rešenje nejednačine (x + 1)/(x − 2) ≥ 0?",
      answer: "(−∞, −1] ∪ (2, ∞)",
      options: ["(−∞, −1] ∪ (2, ∞)", "[−1, 2)", "(−1, 2)", "(−∞, −1) ∪ [2, ∞)"],
      explanation:
        "Kritične tačke su x = −1 (nula brojioca, uključena) i x = 2 (nula imenioca, isključena). Znak izraza je pozitivan za x < −1 i za x > 2, pa je rešenje (−∞, −1] ∪ (2, ∞).",
      steps: [
        "Nađi kritične tačke: x + 1 = 0 → x = −1; x − 2 = 0 → x = 2, pri čemu x = 2 nije u domenu.",
        "Odredi znak: za x = −2 izraz je (−)/(−) > 0; za x = 0 je (+)/(−) < 0; za x = 3 je (+)/(+) > 0.",
        "Uključi nulu brojioca −1, isključi 2: rešenje je (−∞, −1] ∪ (2, ∞).",
      ],
    },
    {
      prompt:
        "Kolika je površina pravouglog trougla sa hipotenuzom c = 13 cm i katetom a = 5 cm? Upiši broj kvadratnih centimetara.",
      answer: "30",
      kind: "integer",
      explanation:
        "Po Pitagorinoj teoremi druga kateta je b = √(c² − a²) = √(169 − 25) = √144 = 12 cm. Površina je P = a·b/2 = 5·12/2 = 30 cm².",
      steps: [
        "Izračunaj drugu katetu: b = √(13² − 5²) = √(169 − 25) = √144 = 12 cm.",
        "Površina pravouglog trougla: P = a·b/2.",
        "P = 5·12/2 = 60/2 = 30 cm².",
      ],
    },
    {
      prompt: "Koliko je lim_{x→1} (x³ − 1)/(x − 1)?",
      answer: "3",
      options: ["0", "1", "3", "∞"],
      explanation:
        "Izraz je oblika 0/0, pa rastavimo brojilac: x³ − 1 = (x − 1)(x² + x + 1). Kada skratimo faktor x − 1, dobijamo lim_{x→1} (x² + x + 1) = 1 + 1 + 1 = 3.",
      steps: [
        "Faktoriši razliku kubova: x³ − 1 = (x − 1)(x² + x + 1).",
        "Skrati za x ≠ 1: (x³ − 1)/(x − 1) = x² + x + 1.",
        "Uvrsti x = 1: 1² + 1 + 1 = 3.",
      ],
    },
    {
      prompt: "Koliko se petočlanih timova može izabrati od 8 učenika? Upiši broj timova.",
      answer: "56",
      kind: "integer",
      explanation:
        "Redosled članova tima nije važan, pa biramo kombinacije: C(8, 5) = 8!/(5!·3!) = (8·7·6)/(3·2·1) = 56.",
      steps: [
        "Redosled nije važan, pa koristimo kombinacije C(8, 5).",
        "C(8, 5) = 8!/(5!·(8 − 5)!) = 8!/(5!·3!).",
        "C(8, 5) = (8·7·6)/(3·2·1) = 336/6 = 56.",
      ],
    },
  ],
  "simulacije-pod-vremenom-i-analiza-gresaka": [
    {
      prompt:
        "Na prijemnom ispitu ukupno vreme je 120 minuta, a ukupno bodova je 80. Ako se vreme raspodeli srazmerno bodovima, koliko minuta otpada na zadatak koji nosi 6 bodova?",
      answer: "9",
      kind: "integer",
      explanation:
        "Na jedan bod otpada 120/80 = 1,5 minuta, pa na zadatak sa 6 bodova otpada 6·1,5 = 9 minuta.",
      steps: ["Vreme po bodu: 120/80 = 1,5 minuta.", "Za 6 bodova: 6·1,5 = 9 minuta."],
    },
    {
      prompt:
        "Učenik je rešavao nejednačinu −2x > 6 i dobio x > −3. Koja je ispravna analiza greške?",
      answer: "Greška je u deljenju negativnim brojem: treba okrenuti znak nejednakosti, pa je x < −3.",
      options: [
        "Rešenje je tačno jer se znak ne menja.",
        "Greška je u deljenju negativnim brojem: treba okrenuti znak nejednakosti, pa je x < −3.",
        "Greška je u oduzimanju, treba x > 3.",
        "Treba dodati −6 na obe strane i dobiti x < 3.",
      ],
      explanation:
        "Kada se obe strane nejednačine dele negativnim brojem −2, znak nejednakosti se okreće: −2x > 6 deljenjem sa −2 daje x < −3. Provera za x = −4: −2·(−4) = 8 > 6 je tačno.",
      steps: [
        "Podeli obe strane nejednačine −2x > 6 brojem −2.",
        "Zbog negativnog delioca znak > prelazi u <: x < −3.",
        "Provera: x = −4 daje 8 > 6, što je tačno, dok x = 0 daje 0 > 6, što nije tačno.",
      ],
    },
    {
      prompt: "Reši jednačinu √(3x + 1) = x − 1. Koliko je jedino ispravno rešenje?",
      answer: "5",
      kind: "integer",
      explanation:
        "Kvadriranjem dobijamo 3x + 1 = (x − 1)² = x² − 2x + 1, odnosno x² − 5x = 0, pa je x = 0 ili x = 5. Za x = 0 je leva strana √1 = 1, a desna −1, pa je x = 0 lažno rešenje. Za x = 5 je √16 = 4 = 5 − 1, pa je jedino rešenje x = 5.",
      steps: [
        "Kvadriraj: 3x + 1 = x² − 2x + 1 → x² − 5x = 0 → x(x − 5) = 0.",
        "Kandidati su x = 0 i x = 5; uslov x − 1 ≥ 0 zahteva x ≥ 1.",
        "Provera za x = 5: √(15 + 1) = √16 = 4 i 5 − 1 = 4, pa je rešenje x = 5.",
      ],
    },
    {
      prompt: "Posle analize grešaka u računu, šta je najbolji sledeći korak za popravku?",
      answer: "Rešiti sličan zadatak za dan ili dva bez gledanja u rešenje i proveriti postupak.",
      options: [
        "Preći na nove zadatke i nadati se da se greška neće ponoviti.",
        "Naučiti rešenje napamet bez razumevanja koraka.",
        "Rešiti sličan zadatak za dan ili dva bez gledanja u rešenje i proveriti postupak.",
        "Preskočiti sve slične zadatke na ispitu.",
      ],
      explanation:
        "Greška se najbolje otklanja ponavljanjem istog tipa zadatka nakon kratke pauze, bez gledanja u rešenje, pa proverom postupka. Tako se proverava da li je greška zaista otklonjena, a ne samo prepoznata.",
      steps: [
        "Zapiši tačan postupak i uzrok greške (znanje, račun ili vreme).",
        "Za dan ili dva reši sličan zadatak samostalno, bez gledanja u rešenje.",
        "Proveri postupak i rezultat; tek ako je tačan, greška je otklonjena.",
      ],
    },
    {
      prompt: "Koje je rešenje nejednačine x² − 5x + 6 > 0?",
      answer: "x ∈ (−∞, 2) ∪ (3, ∞)",
      options: [
        "x ∈ (2, 3)",
        "x ∈ (−∞, 2] ∪ [3, ∞)",
        "x ∈ [2, 3]",
        "x ∈ (−∞, 2) ∪ (3, ∞)",
      ],
      explanation:
        "Faktorišimo: x² − 5x + 6 = (x − 2)(x − 3). Proizvod je pozitivan izvan intervala između nula, pa je rešenje x < 2 ili x > 3, odnosno (−∞, 2) ∪ (3, ∞).",
      steps: [
        "Faktoriši trinom: x² − 5x + 6 = (x − 2)(x − 3).",
        "Nule su x = 2 i x = 3; parabola je okrenuta nagore, pa je izraz pozitivan za x < 2 i x > 3.",
        "Nejednakost je stroga, pa su nule isključene: x ∈ (−∞, 2) ∪ (3, ∞).",
      ],
    },
  ],
};
