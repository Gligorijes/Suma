import type { SrednjaQuizItem } from "../types";

/** 5 additional practice questions for every year-2 lesson (keyed by lesson slug). */
export const year2Practice: Record<string, SrednjaQuizItem[]> = {
  "stepeni-sa-realnim-izloziocem": [
    {
      prompt: "Koliko je 81^(3/4) − 32^(2/5)?",
      answer: "23",
      kind: "integer",
      explanation: "81^(3/4) = (3⁴)^(3/4) = 3³ = 27, a 32^(2/5) = (2⁵)^(2/5) = 2² = 4, pa je razlika 27 − 4 = 23.",
      steps: [
        "Zapiši 81 = 3⁴, pa je 81^(3/4) = 3^(4 · 3/4) = 3³ = 27.",
        "Zapiši 32 = 2⁵, pa je 32^(2/5) = 2^(5 · 2/5) = 2² = 4.",
        "Oduzmi: 27 − 4 = 23.",
      ],
    },
    {
      prompt: "Koliko je 8^(−2/3) + 4^(−1/2)? (Odgovor upiši kao razlomak.)",
      answer: "3/4",
      kind: "fraction",
      explanation: "8^(−2/3) = 1/8^(2/3) = 1/2² = 1/4, a 4^(−1/2) = 1/√4 = 1/2, pa je zbir 1/4 + 1/2 = 3/4.",
      steps: [
        "Negativan izložilac daje recipročnu vrednost: 8^(−2/3) = 1/(³√8)² = 1/2² = 1/4.",
        "Izračunaj 4^(−1/2) = 1/√4 = 1/2.",
        "Saberi: 1/4 + 1/2 = 1/4 + 2/4 = 3/4.",
      ],
    },
    {
      prompt: "Koliko je (3^(1/2))⁴ · 3^(−1)?",
      answer: "3",
      kind: "integer",
      explanation: "Stepen stepena množi izložioce: (3^(1/2))⁴ = 3² = 9, a 3^(−1) = 1/3, pa je 9 · 1/3 = 3.",
      steps: [
        "Izračunaj (3^(1/2))⁴ = 3^((1/2) · 4) = 3² = 9.",
        "Zapiši 3^(−1) = 1/3.",
        "Pomnoži: 9 · 1/3 = 3.",
      ],
    },
    {
      prompt: "Koji od navedenih brojeva je najveći?",
      answer: "3^(1/3)",
      options: ["2^(1/2)", "5^(1/5)", "4^(1/4)", "3^(1/3)"],
      explanation:
        "Stepenovanjem na zajedničke izložioce dobija se 3^(1/3) > 2^(1/2) = 4^(1/4) > 5^(1/5): 3² = 9 > 2³ = 8, 3⁴ = 81 > 4³ = 64 i 3⁵ = 243 > 5³ = 125.",
      steps: [
        "Uporedi 2^(1/2) i 3^(1/3): posle stepenovanja sa 6 dobija se 2³ = 8 < 3² = 9, pa je 3^(1/3) veći.",
        "Uporedi 3^(1/3) sa 4^(1/4): stepenovanjem sa 12 dobija se 3⁴ = 81 > 4³ = 64, pa je 3^(1/3) veći.",
        "Uporedi 3^(1/3) sa 5^(1/5): stepenovanjem sa 15 dobija se 3⁵ = 243 > 5³ = 125, pa je 3^(1/3) najveći.",
      ],
    },
    {
      prompt: "Ako je a > 1 i x < y, tada je:",
      answer: "a^x < a^y",
      options: ["a^x > a^y", "a^x < a^y", "a^x = a^y", "ne može se uporediti"],
      explanation: "Za osnovu a > 1 funkcija f(t) = a^t je strogo rastuća, pa iz x < y sledi a^x < a^y.",
      steps: [
        "Za osnovu veću od 1 stepen je rastuća funkcija izložioca.",
        "Zato iz x < y sledi a^x < a^y.",
      ],
    },
  ],

  "eksponencijalna-funkcija-i-jednacine": [
    {
      prompt: "Reši jednačinu 2^(x + 2) − 2ˣ = 48. Koliko je x?",
      answer: "4",
      kind: "integer",
      explanation:
        "2^(x + 2) = 4 · 2ˣ, pa jednačina postaje 4 · 2ˣ − 2ˣ = 3 · 2ˣ = 48, odakle je 2ˣ = 16 i x = 4.",
      steps: [
        "Zapiši 2^(x + 2) = 2ˣ · 2² = 4 · 2ˣ.",
        "Grupiši: 4 · 2ˣ − 2ˣ = 3 · 2ˣ = 48.",
        "Podeli sa 3: 2ˣ = 16 = 2⁴, pa je x = 4.",
      ],
    },
    {
      prompt: "Koliko je zbir svih realnih rešenja jednačine 4ˣ − 3 · 2ˣ + 2 = 0?",
      answer: "1",
      kind: "integer",
      explanation:
        "Smena t = 2ˣ > 0 daje t² − 3t + 2 = 0, pa je t = 1 ili t = 2. Tada je x = 0 ili x = 1, a njihov zbir je 1.",
      steps: [
        "Uvedi smenu t = 2ˣ, t > 0; tada je 4ˣ = t², pa je t² − 3t + 2 = 0.",
        "Faktoriši: (t − 1)(t − 2) = 0, pa je t = 1 ili t = 2 (oba su pozitivna).",
        "Vrati smenu: 2ˣ = 1 → x = 0, 2ˣ = 2 → x = 1.",
        "Saberi rešenja: 0 + 1 = 1.",
      ],
    },
    {
      prompt:
        "Vrednost uloga posle t godina data je formulom V(t) = 1000 · 1,05ᵗ (u dinarima). Koliko je V(2)? (Odgovor upiši kao decimalan broj.)",
      answer: "1102.5",
      kind: "decimal",
      explanation: "Uvrsti t = 2: V(2) = 1000 · 1,05² = 1000 · 1,1025 = 1102,5 dinara.",
      steps: ["Izračunaj 1,05² = 1,1025.", "Pomnoži sa 1000: V(2) = 1000 · 1,1025 = 1102,5."],
    },
    {
      prompt: "Grafik funkcije f(x) = (2/3)ˣ seče y-osu u tački:",
      answer: "(0, 1)",
      options: ["(1, 0)", "(0, 0)", "(0, 1)", "(2/3, 0)"],
      explanation: "Presek sa y-osom ima x = 0, pa je f(0) = (2/3)⁰ = 1; tražena tačka je (0, 1).",
      steps: ["Na y-osi je x = 0.", "Izračunaj f(0) = (2/3)⁰ = 1.", "Zato grafik seče y-osu u tački (0, 1)."],
    },
    {
      prompt: "Rešenje nejednačine 2^(x − 1) < 1/4 je:",
      answer: "x < −1",
      options: ["x > −1", "x < 1", "x > 1", "x < −1"],
      explanation:
        "Zapiši 1/4 = 2^(−2), pa je 2^(x − 1) < 2^(−2). Osnova 2 je veća od 1, pa se smer čuva: x − 1 < −2, odnosno x < −1.",
      steps: [
        "Zapiši 1/4 kao stepen broja 2: 1/4 = 2^(−2).",
        "Kako je osnova 2 > 1, iz 2^(x − 1) < 2^(−2) sledi x − 1 < −2.",
        "Dodaj 1: x < −1.",
      ],
    },
  ],

  "logaritmi-i-logaritamske-funkcije": [
    {
      prompt: "Koliko je log₃ 27 + log₂ (1/8)?",
      answer: "0",
      kind: "integer",
      explanation:
        "log₃ 27 = 3 jer je 3³ = 27, a log₂ (1/8) = −3 jer je 2^(−3) = 1/8, pa je zbir 3 + (−3) = 0.",
      steps: [
        "Izračunaj log₃ 27 = 3.",
        "Zapiši 1/8 = 2^(−3), pa je log₂ (1/8) = −3.",
        "Saberi: 3 + (−3) = 0.",
      ],
    },
    {
      prompt: "Koliko je log₈ 4? (Odgovor upiši kao razlomak.)",
      answer: "2/3",
      kind: "fraction",
      explanation: "Iz 8ˣ = 4 sledi 2^(3x) = 2², pa je 3x = 2 i x = 2/3.",
      steps: [
        "Pređi na jednačinu 8ˣ = 4.",
        "Zapiši 8 = 2³ i 4 = 2²: 2^(3x) = 2².",
        "Izjednači izložioce: 3x = 2, pa je x = 2/3.",
      ],
    },
    {
      prompt: "Koliko je log₆ 4 + log₆ 9?",
      answer: "2",
      kind: "integer",
      explanation:
        "Zbir logaritama iste osnove je logaritam proizvoda: log₆ 4 + log₆ 9 = log₆ (4 · 9) = log₆ 36 = 2.",
      steps: [
        "Primeni pravilo: log₆ 4 + log₆ 9 = log₆ (4 · 9).",
        "Izračunaj 4 · 9 = 36, pa je log₆ 36 = 2 jer je 6² = 36.",
      ],
    },
    {
      prompt: "Koliko je log_(1/2) 8?",
      answer: "−3",
      options: ["3", "−3", "1/3", "−1/3"],
      explanation:
        "Neka je x = log_(1/2) 8. Tada je (1/2)ˣ = 8, odnosno 2^(−x) = 2³, pa je −x = 3 i x = −3.",
      steps: [
        "Pređi na eksponencijalni oblik: (1/2)ˣ = 8.",
        "Zapiši (1/2)ˣ = 2^(−x) i 8 = 2³, pa je 2^(−x) = 2³.",
        "Izjednači izložioce: −x = 3, pa je x = −3.",
      ],
    },
    {
      prompt: "Domen funkcije f(x) = log_(1/2)(5 − x) je:",
      answer: "(−∞, 5)",
      options: ["(5, ∞)", "(−∞, 5]", "(−∞, 5)", "[5, ∞)"],
      explanation:
        "Argument logaritma mora biti strogo pozitivan: 5 − x > 0, odnosno x < 5, pa je domen interval (−∞, 5).",
      steps: ["Postavi uslov 5 − x > 0.", "Reši: −x > −5, pa je x < 5.", "Zato je domen (−∞, 5)."],
    },
  ],

  "logaritamske-jednacine-i-nejednacine": [
    {
      prompt: "Reši jednačinu log₅(x − 2) = 2. Koliko je x?",
      answer: "27",
      kind: "integer",
      explanation: "Iz definicije logaritma x − 2 = 5² = 25, pa je x = 27, što zadovoljava uslov x − 2 > 0.",
      steps: [
        "Uslov: x − 2 > 0, odnosno x > 2.",
        "Pređi na eksponencijalni oblik: x − 2 = 5² = 25.",
        "Dodaj 2: x = 27, što je u domenu.",
      ],
    },
    {
      prompt: "Reši jednačinu log₂ x + log₂(x − 2) = 3. Koliko je x?",
      answer: "4",
      kind: "integer",
      explanation:
        "Uslov je x > 2. Zbir logaritama daje log₂(x(x − 2)) = 3, pa je x(x − 2) = 8, x² − 2x − 8 = 0, odakle x = 4 ili x = −2; u domenu je samo x = 4.",
      steps: [
        "Uslovi: x > 0 i x − 2 > 0, pa je x > 2.",
        "Spoji logaritme: log₂(x(x − 2)) = 3, pa je x(x − 2) = 2³ = 8.",
        "Reši x² − 2x − 8 = 0: (x − 4)(x + 2) = 0, pa je x = 4 ili x = −2.",
        "x = −2 odbacujemo jer nije u domenu (x > 2), pa je rešenje x = 4.",
      ],
    },
    {
      prompt: "Koliko je proizvod svih realnih rešenja jednačine (log₃ x)² − 4 log₃ x + 3 = 0?",
      answer: "81",
      kind: "integer",
      explanation:
        "Smena t = log₃ x daje t² − 4t + 3 = 0, pa je t = 1 ili t = 3. Tada je x = 3 ili x = 27, a njihov proizvod je 3 · 27 = 81.",
      steps: [
        "Uvedi smenu t = log₃ x: jednačina postaje t² − 4t + 3 = 0.",
        "Faktoriši: (t − 1)(t − 3) = 0, pa je t = 1 ili t = 3.",
        "Vrati smenu: log₃ x = 1 → x = 3; log₃ x = 3 → x = 27.",
        "Pomnoži rešenja: 3 · 27 = 81.",
      ],
    },
    {
      prompt: "Rešenje nejednačine log_(1/2)(x − 1) < 2 je:",
      answer: "x > 5/4",
      options: ["1 < x < 5/4", "x > 5/4", "x < 5/4", "x > 2"],
      explanation:
        "Uslov je x > 1. Zapiši 2 = log_(1/2) (1/4); kako je osnova 1/2 manja od 1, smer se obrće: x − 1 > 1/4, pa je x > 5/4.",
      steps: [
        "Uslov: x − 1 > 0, odnosno x > 1.",
        "Zapiši 2 = log_(1/2) (1/4), pa je log_(1/2)(x − 1) < log_(1/2)(1/4).",
        "Osnova 1/2 je između 0 i 1, pa se znak obrće: x − 1 > 1/4.",
        "Dobija se x > 5/4, što automatski zadovoljava i uslov x > 1.",
      ],
    },
    {
      prompt: "Reši jednačinu log₂(x − 3) + log₂(x + 3) = 4. Koliko je x?",
      answer: "x = 5",
      options: ["x = −5", "x = 5 ili x = −5", "nema rešenja", "x = 5"],
      explanation:
        "Uslov je x > 3. Jednačina postaje log₂(x² − 9) = 4, pa je x² − 9 = 16 i x² = 25. Kandidati su x = 5 i x = −5, ali uslov x > 3 zadovoljava samo x = 5.",
      steps: [
        "Uslovi: x − 3 > 0 i x + 3 > 0, pa je x > 3.",
        "Spoji logaritme: log₂((x − 3)(x + 3)) = 4, odnosno log₂(x² − 9) = 4.",
        "Pređi na eksponencijalni oblik: x² − 9 = 2⁴ = 16, pa je x² = 25 i x = ±5.",
        "x = −5 odbacujemo jer nije u domenu (x > 3), pa je x = 5.",
      ],
    },
  ],

  "trigonometrijska-kruznica-i-funkcije": [
    {
      prompt: "Ako je sin α = 5/13 i α je oštar ugao, koliko je cos α? (Odgovor upiši kao razlomak.)",
      answer: "12/13",
      kind: "fraction",
      explanation:
        "Iz sin²α + cos²α = 1 sledi cos²α = 1 − 25/169 = 144/169. Kako je α oštar ugao, cos α > 0, pa je cos α = 12/13.",
      steps: [
        "Izračunaj sin²α = (5/13)² = 25/169.",
        "cos²α = 1 − 25/169 = 144/169.",
        "α je oštar, pa je cos α = √(144/169) = 12/13.",
      ],
    },
    {
      prompt: "Koliko je sin 90° + cos 180° − tan 45°?",
      answer: "-1",
      kind: "integer",
      explanation: "sin 90° = 1, cos 180° = −1 i tan 45° = 1, pa je 1 + (−1) − 1 = −1.",
      steps: [
        "Uvrsti vrednosti: sin 90° = 1, cos 180° = −1, tan 45° = 1.",
        "Izračunaj 1 + (−1) − 1 = −1.",
      ],
    },
    {
      prompt: "Koliko je sin 150° · cos 120°? (Odgovor upiši kao razlomak.)",
      answer: "-1/4",
      kind: "fraction",
      explanation:
        "sin 150° = sin 30° = 1/2, a cos 120° = −cos 60° = −1/2, pa je proizvod (1/2) · (−1/2) = −1/4.",
      steps: [
        "Svedi na oštar ugao: sin 150° = sin(180° − 30°) = sin 30° = 1/2.",
        "cos 120° = cos(180° − 60°) = −cos 60° = −1/2.",
        "Pomnoži: (1/2) · (−1/2) = −1/4.",
      ],
    },
    {
      prompt: "Tačka M koja na trigonometrijskoj kružnici odgovara uglu α = 2π/3 nalazi se u:",
      answer: "II kvadrantu",
      options: ["I kvadrantu", "II kvadrantu", "III kvadrantu", "IV kvadrantu"],
      explanation:
        "Ugao 2π/3 iznosi 120°. Kako je 90° < 120° < 180°, odnosno π/2 < 2π/3 < π, tačka M se nalazi u II kvadrantu.",
      steps: [
        "Pretvori u stepene: 2π/3 = 2 · 180°/3 = 120°.",
        "Ugao 120° je između 90° i 180°, pa pripada II kvadrantu.",
      ],
    },
    {
      prompt: "Koja od navedenih vrednosti je jednaka sin 120°?",
      answer: "√3/2",
      options: ["−√3/2", "−1/2", "1/2", "√3/2"],
      explanation:
        "Ugao 120° je u II kvadrantu, gde je sinus pozitivan, pa je sin 120° = sin(180° − 60°) = sin 60° = √3/2.",
      steps: [
        "Zapiši 120° = 180° − 60°.",
        "Sinus je u II kvadrantu pozitivan: sin 120° = sin 60°.",
        "Uvrsti sin 60° = √3/2.",
      ],
    },
  ],

  "adicione-formule": [
    {
      prompt: "Ako je cos α = 3/5 i α je oštar ugao, koliko je cos 2α? (Odgovor upiši kao razlomak.)",
      answer: "-7/25",
      kind: "fraction",
      explanation:
        "Koristi oblik cos 2α = 2 cos²α − 1: cos 2α = 2 · (9/25) − 1 = 18/25 − 25/25 = −7/25.",
      steps: [
        "Uvrsti cos α = 3/5 u cos 2α = 2 cos²α − 1.",
        "Izračunaj 2 · (9/25) − 1 = 18/25 − 25/25 = −7/25.",
      ],
    },
    {
      prompt: "Ako je sin α = 3/5 i α je oštar ugao, koliko je sin 2α? (Odgovor upiši kao razlomak.)",
      answer: "24/25",
      kind: "fraction",
      explanation:
        "Iz sin α = 3/5 i α oštar sledi cos α = 4/5, pa je sin 2α = 2 sin α cos α = 2 · (3/5) · (4/5) = 24/25.",
      steps: [
        "Izračunaj cos α = √(1 − 9/25) = √(16/25) = 4/5 (α je oštar).",
        "Primeni sin 2α = 2 sin α cos α.",
        "Izračunaj 2 · (3/5) · (4/5) = 24/25.",
      ],
    },
    {
      prompt: "Koliko je 4 sin 15° cos 15°?",
      answer: "1",
      kind: "integer",
      explanation:
        "Kako je 2 sin 15° cos 15° = sin 30° = 1/2, množenjem sa 2 dobija se 4 sin 15° cos 15° = 2 · 1/2 = 1.",
      steps: [
        "Zapiši 4 sin 15° cos 15° = 2 · (2 sin 15° cos 15°).",
        "Primeni formulu dvostrukog ugla: 2 sin 15° cos 15° = sin 30° = 1/2.",
        "Pomnoži: 2 · 1/2 = 1.",
      ],
    },
    {
      prompt: "Izraženo preko sin α, cos 2α je jednako:",
      answer: "1 − 2 sin²α",
      options: ["1 − 2 sin²α", "2 sin²α − 1", "1 − 2 cos²α", "2 sin α cos α"],
      explanation: "Iz cos 2α = cos²α − sin²α i cos²α = 1 − sin²α sledi cos 2α = 1 − 2 sin²α.",
      steps: [
        "Kreni od cos 2α = cos²α − sin²α.",
        "Zameni cos²α = 1 − sin²α: cos 2α = 1 − sin²α − sin²α.",
        "Dobija se cos 2α = 1 − 2 sin²α.",
      ],
    },
    {
      prompt:
        "Ako je sin α = 3/5 i cos β = 5/13, pri čemu su α i β oštri uglovi, koliko je sin(α + β)?",
      answer: "63/65",
      options: ["33/65", "63/65", "−16/65", "16/65"],
      explanation:
        "Iz uslova sledi cos α = 4/5 i sin β = 12/13. Tada je sin(α + β) = sin α cos β + cos α sin β = (3/5)(5/13) + (4/5)(12/13) = 15/65 + 48/65 = 63/65.",
      steps: [
        "Nađi cos α = √(1 − 9/25) = 4/5 i sin β = √(1 − 25/169) = 12/13 (oba ugla su oštra).",
        "Primeni adicionu formulu: sin(α + β) = sin α cos β + cos α sin β.",
        "Izračunaj (3/5)(5/13) + (4/5)(12/13) = 15/65 + 48/65 = 63/65.",
      ],
    },
  ],

  "trigonometrijske-jednacine": [
    {
      prompt: "Koliko rešenja jednačine sin x = 0 ima na intervalu [0, 4π]?",
      answer: "5",
      kind: "integer",
      explanation:
        "Rešenja su x = kπ, pa na intervalu [0, 4π] odgovaraju k = 0, 1, 2, 3, 4, odnosno x = 0, π, 2π, 3π, 4π — ukupno 5 rešenja.",
      steps: [
        "Opšte rešenje je x = kπ, k ∈ ℤ.",
        "Na [0, 4π] su k = 0, 1, 2, 3, 4.",
        "Ima ih 5.",
      ],
    },
    {
      prompt: "Koliko je najmanje pozitivno rešenje jednačine 2 cos x − 1 = 0 u stepenima?",
      answer: "60",
      kind: "integer",
      explanation:
        "Jednačina daje cos x = 1/2. Najmanji pozitivan ugao sa kosinusom 1/2 je 60° (odnosno π/3 radijana).",
      steps: [
        "Izrazi kosinus: 2 cos x = 1, pa je cos x = 1/2.",
        "Najmanji pozitivan ugao sa kosinusom 1/2 je π/3.",
        "Pretvori u stepene: π/3 = 60°.",
      ],
    },
    {
      prompt: "Koliko rešenja jednačine sin 2x = 1/2 ima na intervalu [0, 2π)?",
      answer: "4",
      kind: "integer",
      explanation:
        "Neka je t = 2x. Kada x prolazi [0, 2π), t prolazi [0, 4π). Na tom intervalu sin t = 1/2 ima četiri rešenja: t = π/6, 5π/6, 13π/6, 17π/6, pa i polazna jednačina ima 4 rešenja.",
      steps: [
        "Uvedi t = 2x; za x ∈ [0, 2π) je t ∈ [0, 4π).",
        "Reši sin t = 1/2 na [0, 4π): t = π/6, 5π/6, 13π/6, 17π/6.",
        "Svako t daje tačno jedno x = t/2 u [0, 2π), pa ima 4 rešenja.",
      ],
    },
    {
      prompt: "Opšte rešenje jednačine cos x = −1 je:",
      answer: "x = π + 2kπ, k ∈ ℤ",
      options: [
        "x = π + kπ, k ∈ ℤ",
        "x = π + 2kπ, k ∈ ℤ",
        "x = π/2 + 2kπ, k ∈ ℤ",
        "x = −π/2 + kπ, k ∈ ℤ",
      ],
      explanation:
        "Kosinus je −1 samo u tački (−1, 0) na trigonometrijskoj kružnici, tj. za x = π. Pošto je period kosinusa 2π, opšte rešenje je x = π + 2kπ, k ∈ ℤ.",
      steps: [
        "Na kružnici je cos x = −1 za ugao π.",
        "Period kosinusa je 2π, pa se rešenje ponavlja svakih 2π.",
        "Zato je x = π + 2kπ, k ∈ ℤ.",
      ],
    },
    {
      prompt: "Jednačina sin x = 3/2:",
      answer: "nema realnih rešenja",
      options: [
        "ima dva rešenja na [0, 2π]",
        "ima jedno rešenje",
        "nema realnih rešenja",
        "ima beskonačno mnogo rešenja",
      ],
      explanation:
        "Za svako realno x važi −1 ≤ sin x ≤ 1, pa sinus ne može biti 3/2; zato jednačina nema realnih rešenja.",
      steps: [
        "Podseti se da je skup vrednosti funkcije sinus interval [−1, 1].",
        "Kako je 3/2 > 1, jednakost sin x = 3/2 nije moguća ni za jedno realno x.",
      ],
    },
  ],

  "sinusna-i-kosinusna-teorema": [
    {
      prompt:
        "U trouglu su stranice a = 4 cm, b = 6 cm i c = 8 cm. Koliko je cos γ, gde je γ ugao naspram stranice c? (Odgovor upiši kao razlomak.)",
      answer: "-1/4",
      kind: "fraction",
      explanation:
        "Po kosinusnoj teoremi cos γ = (a² + b² − c²)/(2ab) = (16 + 36 − 64)/(2 · 4 · 6) = −12/48 = −1/4.",
      steps: [
        "Zapiši kosinusnu teoremu za stranicu c: c² = a² + b² − 2ab cos γ.",
        "Izrazi cos γ = (a² + b² − c²)/(2ab).",
        "Uvrsti: (16 + 36 − 64)/48 = −12/48 = −1/4.",
      ],
    },
    {
      prompt:
        "U trouglu je poluprečnik opisane kružnice R = 5 cm, a stranica a = 6 cm. Koliko je sin α, gde je α ugao naspram stranice a? (Odgovor upiši kao decimalan broj.)",
      answer: "0.6",
      kind: "decimal",
      explanation: "Iz sinusne teoreme a/sin α = 2R sledi sin α = a/(2R) = 6/(2 · 5) = 6/10 = 0,6.",
      steps: [
        "Zapiši sinusnu teoremu u obliku a/sin α = 2R.",
        "Izrazi sin α = a/(2R).",
        "Uvrsti: sin α = 6/10 = 0,6.",
      ],
    },
    {
      prompt:
        "U trouglu su stranice a = 4 cm i b = 6 cm, a ugao γ između njih iznosi 150°. Kolika je površina trougla u cm²?",
      answer: "6",
      kind: "integer",
      explanation: "P = (1/2) ab sin γ = (1/2) · 4 · 6 · sin 150° = 12 · (1/2) = 6 cm².",
      steps: [
        "Primeni formulu P = (1/2) ab sin γ.",
        "Izračunaj sin 150° = sin 30° = 1/2.",
        "Uvrsti: P = (1/2) · 4 · 6 · (1/2) = 6 cm².",
      ],
    },
    {
      prompt: "U trouglu su a = 6 cm, b = 10 cm i ugao γ = 60° između njih. Kolika je stranica c?",
      answer: "2√19 cm",
      options: ["4√19 cm", "√136 cm", "2√19 cm", "14 cm"],
      explanation:
        "c² = a² + b² − 2ab cos γ = 36 + 100 − 2 · 6 · 10 · (1/2) = 136 − 60 = 76, pa je c = √76 = 2√19 cm.",
      steps: [
        "Primeni kosinusnu teoremu: c² = 6² + 10² − 2 · 6 · 10 · cos 60°.",
        "Izračunaj c² = 36 + 100 − 60 = 76.",
        "Korenuj: c = √76 = √(4 · 19) = 2√19 cm.",
      ],
    },
    {
      prompt: "U trouglu su a = 8 cm, α = 30° i β = 45°. Kolika je stranica b?",
      answer: "8√2 cm",
      options: ["4√2 cm", "8√3 cm", "16√2 cm", "8√2 cm"],
      explanation:
        "Po sinusnoj teoremi b/sin β = a/sin α, pa je b = a sin β/sin α = 8 · (√2/2)/(1/2) = 8√2 cm.",
      steps: [
        "Iz sinusne teoreme izrazi b = a · sin β/sin α.",
        "Uvrsti: b = 8 · (√2/2)/(1/2).",
        "Izračunaj: 8 · (√2/2) · 2 = 8√2 cm.",
      ],
    },
  ],

  "primene-trigonometrije-u-geometriji": [
    {
      prompt:
        "U jednakokrakom trouglu krak je 10 cm, a ugao pri vrhu iznosi 120°. Kolika je visina koja odgovara osnovici u cm?",
      answer: "5",
      kind: "integer",
      explanation:
        "Visina deli ugao pri vrhu na dva ugla od 60° i obrazuje pravougli trougao sa krakom kao hipotenuzom. Zato je visina = 10 · cos 60° = 10 · (1/2) = 5 cm.",
      steps: [
        "Visina na osnovicu polovi ugao pri vrhu: 120° : 2 = 60°.",
        "U pravouglom trouglu krak od 10 cm je hipotenuza, a visina je nalegla kateta uz ugao od 60°.",
        "Izračunaj h = 10 · cos 60° = 10 · (1/2) = 5 cm.",
      ],
    },
    {
      prompt:
        "Sa vrha litice visoke 40 m ugao depresije prema čamcu iznosi 45°. Koliko je horizontalno rastojanje od podnožja litice do čamca u metrima?",
      answer: "40",
      kind: "integer",
      explanation:
        "Ugao depresije je 45°, a u pravouglom trouglu je tan 45° = visina/rastojanje. Zato je 1 = 40/d, pa je d = 40 m.",
      steps: [
        "Visina litice je naspramna kateta, a traženo rastojanje nalegla kateta: tan 45° = 40/d.",
        "Kako je tan 45° = 1, sledi 1 = 40/d.",
        "Zato je d = 40 m.",
      ],
    },
    {
      prompt: "Kolika je površina romba sa stranicom a = 6 cm i uglom α = 30°?",
      answer: "18",
      kind: "integer",
      explanation: "Površina romba je P = a² sin α = 6² · sin 30° = 36 · (1/2) = 18 cm².",
      steps: [
        "Zapiši formulu za površinu romba: P = a² sin α.",
        "Uvrsti a = 6 i sin 30° = 1/2: P = 36 · (1/2).",
        "Izračunaj P = 18 cm².",
      ],
    },
    {
      prompt: "Pravilan trougao upisan u krug poluprečnika R = 6 cm. Kolika je njegova stranica?",
      answer: "6√3 cm",
      options: ["6 cm", "3√3 cm", "6√3 cm", "12√3 cm"],
      explanation:
        "Za pravilan n-tougao upisan u krug važi a = 2R sin(180°/n). Za n = 3 je a = 2 · 6 · sin 60° = 12 · (√3/2) = 6√3 cm.",
      steps: [
        "Centralni ugao se deli na n = 3 jednaka dela, pa je ugao u formuli 180°/3 = 60°.",
        "Primeni a = 2R sin(180°/n) = 2 · 6 · sin 60°.",
        "Izračunaj a = 12 · (√3/2) = 6√3 cm.",
      ],
    },
    {
      prompt: "Kod ugla elevacije α, visina objekta h i horizontalno rastojanje d zadovoljavaju:",
      answer: "h = d tan α",
      options: ["h = d sin α", "h = d cos α", "d = h tan α", "h = d tan α"],
      explanation:
        "U pravouglom trouglu koji obrazuju visina, horizontalno rastojanje i linija gledanja, h je naspramna kateta, d nalegla kateta, pa je tan α = h/d, odnosno h = d tan α.",
      steps: [
        "Uoči pravougli trougao: h je naspramna kateta ugla α, a d nalegla kateta.",
        "Zato je tan α = h/d.",
        "Pomnoži sa d: h = d tan α.",
      ],
    },
  ],

  "rastojanje-sredina-duzi-i-vektori": [
    {
      prompt: "Koliko je rastojanje između tačaka A(−2, −3) i B(3, 9)?",
      answer: "13",
      kind: "integer",
      explanation:
        "d(A, B) = √((3 − (−2))² + (9 − (−3))²) = √(5² + 12²) = √(25 + 144) = √169 = 13.",
      steps: [
        "Izračunaj razlike koordinata: 3 − (−2) = 5 i 9 − (−3) = 12.",
        "d = √(5² + 12²) = √(25 + 144) = √169.",
        "Korenuj: d = 13.",
      ],
    },
    {
      prompt: "Data su vektori a = (2, 3) i b = (−2, −2). Koliko je intenzitet vektora 2a − b?",
      answer: "10",
      kind: "integer",
      explanation:
        "2a = (4, 6), pa je 2a − b = (4 − (−2), 6 − (−2)) = (6, 8). Intenzitet je √(6² + 8²) = √100 = 10.",
      steps: [
        "Pomnoži skalarom: 2a = (4, 6).",
        "Oduzmi koordinate: 2a − b = (4 + 2, 6 + 2) = (6, 8).",
        "Izračunaj intenzitet: √(36 + 64) = √100 = 10.",
      ],
    },
    {
      prompt: "Tačka S(3, −1) je sredina duži AB. Ako je A(−1, 2), koliko je y-koordinata tačke B?",
      answer: "-4",
      kind: "integer",
      explanation:
        "Za sredinu duži važi y_S = (y_A + y_B)/2, pa je −1 = (2 + y_B)/2, odakle je 2 + y_B = −2 i y_B = −4.",
      steps: [
        "Zapiši formulu za y-koordinatu sredine: −1 = (2 + y_B)/2.",
        "Pomnoži sa 2: −2 = 2 + y_B.",
        "Oduzmi 2: y_B = −4.",
      ],
    },
    {
      prompt: "Težište trougla je T(2, 1). Dva temena su A(0, 2) i B(5, 0). Koje su koordinate trećeg temena C?",
      answer: "(1, 1)",
      options: ["(1, 1)", "(3, 1)", "(1, −1)", "(−1, 3)"],
      explanation:
        "Koordinate težišta su aritmetičke sredine koordinata temena: (0 + 5 + x_C)/3 = 2 daje x_C = 1, a (2 + 0 + y_C)/3 = 1 daje y_C = 1. Zato je C(1, 1).",
      steps: [
        "Za x-koordinatu: (0 + 5 + x_C)/3 = 2, pa je 5 + x_C = 6 i x_C = 1.",
        "Za y-koordinatu: (2 + 0 + y_C)/3 = 1, pa je 2 + y_C = 3 i y_C = 1.",
        "Zato je C(1, 1).",
      ],
    },
    {
      prompt: "Vektori a = (4, −2) i b = (−2, 1) su:",
      answer: "kolinearni",
      options: ["normalni", "jednaki", "kolinearni", "nula vektori"],
      explanation:
        "Važi b = −(1/2)a, pa su vektori kolinearni (paralelni). Nisu jednaki jer im se koordinate razlikuju, a nisu ni normalni jer je a · b = −8 − 2 = −10 ≠ 0.",
      steps: [
        "Izračunaj a · b = 4 · (−2) + (−2) · 1 = −10 ≠ 0, pa nisu normalni.",
        "Proveri proporcionalnost: (−2)/4 = 1/(−2) = −1/2, pa je b = −(1/2)a.",
        "Zato su vektori kolinearni, ali nisu jednaki.",
      ],
    },
  ],

  "jednacina-prave-i-medjusobni-polozaj-pravih": [
    {
      prompt: "Prava prolazi kroz tačke A(−2, 5) i B(3, −5). Koliki je njen koeficijent pravca k?",
      answer: "-2",
      kind: "integer",
      explanation: "k = (y_B − y_A)/(x_B − x_A) = (−5 − 5)/(3 − (−2)) = −10/5 = −2.",
      steps: [
        "Izračunaj razliku y-koordinata: −5 − 5 = −10.",
        "Izračunaj razliku x-koordinata: 3 − (−2) = 5.",
        "Podeli: k = −10/5 = −2.",
      ],
    },
    {
      prompt: "Data je prava 3x + 4y − 12 = 0. Kolika je x-koordinata tačke u kojoj ona seče x-osu?",
      answer: "4",
      kind: "integer",
      explanation: "Na x-osi je y = 0, pa jednačina postaje 3x − 12 = 0, odakle je 3x = 12 i x = 4.",
      steps: ["Uvrsti y = 0: 3x + 4 · 0 − 12 = 0.", "Dobija se 3x = 12.", "Podeli sa 3: x = 4."],
    },
    {
      prompt: "Data je prava 2x − 5y + 10 = 0. Koliki je njen koeficijent pravca k? (Odgovor upiši kao razlomak.)",
      answer: "2/5",
      kind: "fraction",
      explanation: "Iz 2x − 5y + 10 = 0 sledi 5y = 2x + 10, odnosno y = (2/5)x + 2, pa je k = 2/5.",
      steps: ["Prebaci članove: 5y = 2x + 10.", "Podeli sa 5: y = (2/5)x + 2.", "Očitaj koeficijent pravca: k = 2/5."],
    },
    {
      prompt: "Prava kroz tačku P(−1, 3) koja je normalna na pravu y = 2x + 1 ima jednačinu:",
      answer: "x + 2y − 5 = 0",
      options: ["x + 2y − 5 = 0", "x − 2y + 7 = 0", "2x + y − 1 = 0", "x + 2y + 5 = 0"],
      explanation:
        "Normalna prava ima koeficijent k⊥ = −1/2. Kroz P(−1, 3): y − 3 = −(1/2)(x + 1), odnosno 2y − 6 = −x − 1, što daje x + 2y − 5 = 0.",
      steps: [
        "Iz y = 2x + 1 očitaj k = 2, pa normalna prava ima k⊥ = −1/2.",
        "Uvrsti tačku P(−1, 3): y − 3 = −(1/2)(x + 1).",
        "Pomnoži sa 2 i sredi: 2y − 6 = −x − 1, pa je x + 2y − 5 = 0.",
      ],
    },
    {
      prompt: "Prave 2x − 3y + 6 = 0 i 4x − 6y + 1 = 0 su:",
      answer: "paralelne i različite",
      options: [
        "seku se pod pravim uglom",
        "paralelne i različite",
        "poklapaju se",
        "seku se pod uglom od 45°",
      ],
      explanation:
        "Koeficijenti uz x i y su proporcionalni (4 : 2 = (−6) : (−3) = 2), pa su prave paralelne. Slobodni članovi nisu proporcionalni (1 : 6 ≠ 2), odnosno odsečci na y-osi su 2 i 1/6, pa se prave ne poklapaju.",
      steps: [
        "Prebaci u eksplicitni oblik: y = (2/3)x + 2 i y = (2/3)x + 1/6.",
        "Koeficijenti pravca su jednaki (k = 2/3), pa su prave paralelne.",
        "Odsečci 2 i 1/6 su različiti, pa se prave ne poklapaju.",
      ],
    },
  ],

  "kruznica-i-njeni-oblici": [
    {
      prompt: "Kružnica ima centar C(−2, 3) i prolazi kroz tačku A(1, 7). Koliki je njen poluprečnik r?",
      answer: "5",
      kind: "integer",
      explanation:
        "Poluprečnik je rastojanje centra od tačke A: r = √((1 − (−2))² + (7 − 3)²) = √(3² + 4²) = √25 = 5.",
      steps: [
        "Izračunaj razlike koordinata: 1 − (−2) = 3 i 7 − 3 = 4.",
        "r = √(3² + 4²) = √(9 + 16) = √25.",
        "Korenuj: r = 5.",
      ],
    },
    {
      prompt: "Kružnica je zadata jednačinom x² + y² + 6x − 4y − 3 = 0. Koliki je njen poluprečnik r?",
      answer: "4",
      kind: "integer",
      explanation:
        "Dopuna do kvadrata daje (x + 3)² + (y − 2)² = 3 + 9 + 4 = 16, pa je r² = 16 i r = 4.",
      steps: [
        "Grupiši članove: (x² + 6x) + (y² − 4y) = 3.",
        "Dopuni do kvadrata: (x + 3)² − 9 + (y − 2)² − 4 = 3, pa je (x + 3)² + (y − 2)² = 16.",
        "Iz r² = 16 sledi r = 4.",
      ],
    },
    {
      prompt: "Tačka A(k, 4) pripada kružnici x² + y² = 25. Koliko je k ako je k > 0?",
      answer: "3",
      kind: "integer",
      explanation: "Uvrsti koordinate tačke: k² + 4² = 25, pa je k² = 9. Kako je k > 0, dobija se k = 3.",
      steps: [
        "Uvrsti x = k, y = 4 u jednačinu kružnice: k² + 16 = 25.",
        "Oduzmi 16: k² = 9.",
        "Iz uslova k > 0 sledi k = 3.",
      ],
    },
    {
      prompt: "Jednačina kružnice sa centrom C(2, −3) i poluprečnikom r = 4 je:",
      answer: "(x − 2)² + (y + 3)² = 16",
      options: [
        "(x + 2)² + (y − 3)² = 16",
        "(x − 2)² + (y − 3)² = 16",
        "(x − 2)² + (y + 3)² = 16",
        "(x − 2)² + (y + 3)² = 8",
      ],
      explanation:
        "Kanonski oblik je (x − p)² + (y − q)² = r². Za p = 2, q = −3 i r² = 16 dobija se (x − 2)² + (y + 3)² = 16.",
      steps: [
        "Uvrsti p = 2 i q = −3: (x − 2)² + (y − (−3))² = r².",
        "Zapiši (y + 3)² i izračunaj r² = 4² = 16.",
        "Dobija se (x − 2)² + (y + 3)² = 16.",
      ],
    },
    {
      prompt: "U odnosu na kružnicu x² + y² − 2x + 4y − 4 = 0, tačka M(−1, 0):",
      answer: "nalazi se unutar kruga",
      options: [
        "pripada kružnici",
        "nalazi se unutar kruga",
        "nalazi se izvan kružnice",
        "centar je kružnice",
      ],
      explanation:
        "Dopunom do kvadrata dobija se (x − 1)² + (y + 2)² = 9, pa je centar C(1, −2) i r = 3. Rastojanje CM = √((−2)² + 2²) = √8 < 3, pa je tačka M unutar kruga.",
      steps: [
        "Dopuni do kvadrata: (x − 1)² + (y + 2)² = 4 + 1 + 4 = 9, pa je C(1, −2), r = 3.",
        "Izračunaj CM² = (−1 − 1)² + (0 − (−2))² = 4 + 4 = 8.",
        "Kako je CM = √8 < 3 = r, tačka M se nalazi unutar kruga.",
      ],
    },
  ],

  "medjusobni-polozaj-prave-i-kruznice": [
    {
      prompt:
        "Koliko je rastojanje centra kružnice (x − 1)² + (y + 2)² = 16 od prave 3x + 4y − 5 = 0?",
      answer: "2",
      kind: "integer",
      explanation:
        "Centar je C(1, −2). Rastojanje je d = |3 · 1 + 4 · (−2) − 5|/√(3² + 4²) = |3 − 8 − 5|/5 = 10/5 = 2.",
      steps: [
        "Očitaj centar kružnice: C(1, −2).",
        "Uvrsti u formulu: d = |3 · 1 + 4 · (−2) − 5|/√(9 + 16).",
        "Izračunaj d = |−10|/5 = 10/5 = 2.",
      ],
    },
    {
      prompt:
        "Iz tačke M(5, 5) povučena je tangenta na kružnicu (x − 2)² + (y − 1)² = 9. Kolika je dužina te tangente?",
      answer: "4",
      kind: "integer",
      explanation:
        "Centar je C(2, 1), a r = 3. MC² = (5 − 2)² + (5 − 1)² = 9 + 16 = 25, pa je dužina tangente t = √(MC² − r²) = √(25 − 9) = √16 = 4.",
      steps: [
        "Očitaj centar C(2, 1) i poluprečnik r = 3.",
        "Izračunaj MC² = (5 − 2)² + (5 − 1)² = 9 + 16 = 25.",
        "Primeni t² = MC² − r² = 25 − 9 = 16, pa je t = 4.",
      ],
    },
    {
      prompt: "Prava y = x + n je tangenta na kružnicu x² + y² = 8. Koliko je n ako je n > 0?",
      answer: "4",
      kind: "integer",
      explanation:
        "U opštem obliku prava je x − y + n = 0. Centar je (0, 0), a r = √8 = 2√2. Uslov tangentnosti je d = r: n/√2 = 2√2, pa je n = 4.",
      steps: [
        "Prebaci pravu u opšti oblik: x − y + n = 0.",
        "Rastojanje centra (0, 0) od prave je d = |n|/√(1² + (−1)²) = n/√2 (jer je n > 0).",
        "Izjednači sa r = √8 = 2√2: n/√2 = 2√2, pa je n = 4.",
      ],
    },
    {
      prompt: "Prava x + y − 4 = 0 prema kružnici (x − 2)² + (y − 1)² = 4 je:",
      answer: "sečica",
      options: ["tangenta", "sečica", "prava koja ne seče kružnicu", "prečnik kružnice"],
      explanation:
        "Centar je C(2, 1), a r = 2. Rastojanje d = |2 + 1 − 4|/√(1² + 1²) = 1/√2 = √2/2 ≈ 0,71. Kako je d < r, prava je sečica.",
      steps: [
        "Očitaj centar C(2, 1) i poluprečnik r = 2.",
        "Izračunaj d = |2 + 1 − 4|/√2 = 1/√2 = √2/2.",
        "Kako je √2/2 < 2, tj. d < r, prava seče kružnicu u dve tačke i sečica je.",
      ],
    },
    {
      prompt: "Tangenta na kružnicu (x − 1)² + (y − 2)² = 5 u tački T(3, 3) ima jednačinu:",
      answer: "2x + y = 9",
      options: ["2x + y = 5", "x + 2y = 9", "2x + y = 9", "3x + 3y = 5"],
      explanation:
        "Proveri da T pripada kružnici: (3 − 1)² + (3 − 2)² = 4 + 1 = 5. Tangenta je normalna na poluprečnik CT = (2, 1), pa je 2(x − 1) + 1(y − 2) = 5, odnosno 2x + y = 9.",
      steps: [
        "Proveri: (3 − 1)² + (3 − 2)² = 5, pa T(3, 3) pripada kružnici.",
        "Vektor od centra C(1, 2) do T je (2, 1), pa je normalni vektor tangente (2, 1).",
        "Zapiši tangentu: 2(x − 1) + 1(y − 2) = 5, pa je 2x − 2 + y − 2 = 5, odnosno 2x + y = 9.",
      ],
    },
  ],

  "vektori-i-skalarni-proizvod": [
    {
      prompt: "Dati su vektori a = (3, −4) i b = (2, 5). Koliko je a · b?",
      answer: "-14",
      kind: "integer",
      explanation: "a · b = 3 · 2 + (−4) · 5 = 6 − 20 = −14.",
      steps: [
        "Pomnoži odgovarajuće koordinate: 3 · 2 = 6 i (−4) · 5 = −20.",
        "Saberi: 6 − 20 = −14.",
      ],
    },
    {
      prompt: "Za koje x su vektori a = (x, 3) i b = (4, −2) kolinearni?",
      answer: "-6",
      kind: "integer",
      explanation:
        "Uslov kolinearnosti je a₁b₂ − a₂b₁ = 0: x · (−2) − 3 · 4 = 0, pa je −2x − 12 = 0 i x = −6.",
      steps: [
        "Zapiši uslov kolinearnosti: x · (−2) − 3 · 4 = 0.",
        "Dobija se −2x − 12 = 0, odnosno −2x = 12.",
        "Podeli sa −2: x = −6.",
      ],
    },
    {
      prompt: "Kolika je projekcija vektora a = (6, 8) na pravac vektora b = (3, 4)?",
      answer: "10",
      kind: "integer",
      explanation:
        "Projekcija je proj_b a = (a · b)/|b|. Izračunaj a · b = 6 · 3 + 8 · 4 = 18 + 32 = 50 i |b| = √(3² + 4²) = 5, pa je projekcija 50/5 = 10.",
      steps: [
        "Izračunaj skalarni proizvod: a · b = 18 + 32 = 50.",
        "Izračunaj intenzitet vektora b: |b| = √(9 + 16) = 5.",
        "Podeli: proj_b a = 50/5 = 10.",
      ],
    },
    {
      prompt: "Ugao između vektora a = (1, √3) i b = (1, −√3) je:",
      answer: "120°",
      options: ["60°", "90°", "120°", "150°"],
      explanation:
        "a · b = 1 · 1 + √3 · (−√3) = 1 − 3 = −2, a |a| = √(1 + 3) = 2 i |b| = 2. Zato je cos φ = −2/(2 · 2) = −1/2, pa je φ = 120°.",
      steps: [
        "Izračunaj a · b = 1 − 3 = −2.",
        "Izračunaj |a| = 2 i |b| = 2.",
        "cos φ = −2/4 = −1/2, pa je ugao φ = 120°.",
      ],
    },
    {
      prompt: "Ako je skalarni proizvod dva nenula vektora negativan, tada je ugao između njih:",
      answer: "tup",
      options: ["oštar", "tup", "prav", "razvijen (180°)"],
      explanation:
        "Iz a · b = |a| |b| cos φ sledi da je cos φ negativan, a to znači da je ugao φ između 90° i 180°, odnosno tup.",
      steps: [
        "Zapiši a · b = |a| |b| cos φ; intenziteti su pozitivni.",
        "Negativan proizvod znači da je cos φ < 0.",
        "Za ugao između vektora to znači 90° < φ < 180°, pa je ugao tup.",
      ],
    },
  ],

  "poliedri-prizma-i-piramida": [
    {
      prompt:
        "Pravilna četvorostrana prizma ima osnovnu ivicu a = 6 cm i visinu H = 10 cm. Kolika je njena površina u cm²?",
      answer: "312",
      kind: "integer",
      explanation:
        "Osnova je kvadrat: B = 6² = 36 cm², a omotač M = 4aH = 4 · 6 · 10 = 240 cm². Površina je P = 2B + M = 72 + 240 = 312 cm².",
      steps: [
        "Izračunaj površinu osnove: B = a² = 36 cm².",
        "Izračunaj omotač: M = 4aH = 4 · 6 · 10 = 240 cm².",
        "Saberi: P = 2 · 36 + 240 = 312 cm².",
      ],
    },
    {
      prompt:
        "Pravilna četvorostrana piramida ima osnovnu ivicu a = 10 cm i apotemu bočne strane s = 13 cm. Kolika je njena visina H u cm?",
      answer: "12",
      kind: "integer",
      explanation:
        "Apotema osnove je r = a/2 = 5 cm. Iz s² = H² + r² sledi H = √(s² − r²) = √(169 − 25) = √144 = 12 cm.",
      steps: [
        "Izračunaj apotemu osnove: r = 10/2 = 5 cm.",
        "Iz Pitagorine teoreme: H² = s² − r² = 13² − 5² = 169 − 25 = 144.",
        "Korenuj: H = 12 cm.",
      ],
    },
    {
      prompt: "Kvadar ima dimenzije 3 cm, 4 cm i 12 cm. Kolika je njegova površina u cm²?",
      answer: "192",
      kind: "integer",
      explanation:
        "P = 2(ab + bc + ac) = 2(3 · 4 + 4 · 12 + 3 · 12) = 2(12 + 48 + 36) = 2 · 96 = 192 cm².",
      steps: [
        "Izračunaj površine tri različite strane: 3 · 4 = 12, 4 · 12 = 48 i 3 · 12 = 36.",
        "Saberi: 12 + 48 + 36 = 96.",
        "Pomnoži sa 2: P = 2 · 96 = 192 cm².",
      ],
    },
    {
      prompt:
        "Pravilna šestostrana prizma ima osnovnu ivicu a = 2 cm i visinu H = 5 cm. Kolika je površina njene osnove?",
      answer: "6√3 cm²",
      options: ["12√3 cm²", "6√3 cm²", "24√3 cm²", "3√3 cm²"],
      explanation:
        "Pravilan šestougao se sastoji od 6 jednakostraničnih trouglova stranice a = 2, pa je B = 6 · (a²√3/4) = 6 · (4√3/4) = 6√3 cm².",
      steps: [
        "Površina jednog jednakostraničnog trougla stranice 2 je 2²√3/4 = √3 cm².",
        "Pomnoži sa 6 trouglova: B = 6√3 cm².",
        "Visina prizme H = 5 cm nije potrebna jer se traži samo površina osnove.",
      ],
    },
    {
      prompt:
        "Pravilna četvorostrana piramida ima osnovnu ivicu a = 12 cm i visinu H = 8 cm. Kolika je površina jedne bočne strane (jednog trougla) u cm²?",
      answer: "60 cm²",
      options: ["120 cm²", "30 cm²", "48 cm²", "60 cm²"],
      explanation:
        "Apotema osnove je r = a/2 = 6 cm, pa je apotema bočne strane s = √(H² + r²) = √(64 + 36) = 10 cm. Površina jednog bočnog trougla je a · s/2 = 12 · 10/2 = 60 cm².",
      steps: [
        "Izračunaj apotemu osnove: r = 12/2 = 6 cm.",
        "Izračunaj apotemu bočne strane: s = √(8² + 6²) = √100 = 10 cm.",
        "Površina jednog trougla: (a · s)/2 = (12 · 10)/2 = 60 cm².",
      ],
    },
  ],

  "obrtna-tela-valjak-kupa-i-lopta": [
    {
      prompt: "Valjak ima poluprečnik r = 4 cm i visinu H = 6 cm. Koliko je P/π u cm²?",
      answer: "80",
      kind: "integer",
      explanation: "P = 2rπ(r + H) = 2 · 4π · (4 + 6) = 80π cm², pa je P/π = 80.",
      steps: [
        "Zapiši formulu: P = 2rπ(r + H).",
        "Uvrsti r = 4 i H = 6: P = 2 · 4π · 10 = 80π cm².",
        "Podeli sa π: P/π = 80.",
      ],
    },
    {
      prompt: "Lopta ima zapreminu 36π cm³. Koliki je njen poluprečnik r u cm?",
      answer: "3",
      kind: "integer",
      explanation: "Iz V = (4/3) r³π sledi (4/3) r³ = 36, pa je r³ = 27 i r = 3 cm.",
      steps: [
        "Zapiši jednačinu: (4/3) r³π = 36π.",
        "Podeli sa π i pomnoži sa 3/4: r³ = 36 · 3/4 = 27.",
        "Korenuj: r = 3 cm.",
      ],
    },
    {
      prompt: "Kupa ima poluprečnik r = 5 cm i izvodnicu s = 13 cm. Kolika je njena visina H u cm?",
      answer: "12",
      kind: "integer",
      explanation:
        "Iz s² = r² + H² sledi H = √(s² − r²) = √(13² − 5²) = √(169 − 25) = √144 = 12 cm.",
      steps: ["Zapiši s² = r² + H².", "Uvrsti: H² = 13² − 5² = 169 − 25 = 144.", "Korenuj: H = 12 cm."],
    },
    {
      prompt: "Kupa ima poluprečnik r = 3 cm i visinu H = 4 cm. Kolika je površina kupe?",
      answer: "24π cm²",
      options: ["15π cm²", "24π cm²", "33π cm²", "39π cm²"],
      explanation:
        "Izvodnica je s = √(3² + 4²) = 5 cm, pa je P = rπ(r + s) = 3π(3 + 5) = 24π cm².",
      steps: [
        "Izračunaj izvodnicu: s = √(3² + 4²) = 5 cm.",
        "Primeni P = rπ(r + s) = 3π · (3 + 5).",
        "Izračunaj P = 3π · 8 = 24π cm².",
      ],
    },
    {
      prompt: "Lopta poluprečnika r = 2 cm ima zapreminu:",
      answer: "32π/3 cm³",
      options: ["32π/3 cm³", "16π/3 cm³", "32π cm³", "8π/3 cm³"],
      explanation: "V = (4/3) r³π = (4/3) · 2³π = (4/3) · 8π = 32π/3 cm³.",
      steps: ["Izračunaj r³ = 2³ = 8.", "Pomnoži sa 4π/3: V = (4 · 8π)/3 = 32π/3 cm³."],
    },
  ],

  "povrsine-i-zapremine-slozenih-tela": [
    {
      prompt:
        "Kuća ima oblik kvadra dimenzija 10 m × 8 m × 3 m i krova u obliku četvorostrane piramide visine 3 m čija je osnova gornja strana kvadra. Kolika je ukupna zapremina kuće u m³?",
      answer: "320",
      kind: "integer",
      explanation:
        "Zapremina kvadra je 10 · 8 · 3 = 240 m³, a piramide (1/3) · (10 · 8) · 3 = 80 m³. Ukupna zapremina je 240 + 80 = 320 m³.",
      steps: [
        "Izračunaj zapreminu kvadra: V₁ = 10 · 8 · 3 = 240 m³.",
        "Izračunaj zapreminu piramide: V₂ = (1/3) · 80 · 3 = 80 m³.",
        "Saberi: V = 240 + 80 = 320 m³.",
      ],
    },
    {
      prompt:
        "Kapsula se sastoji od valjka poluprečnika r = 3 cm i visine H = 10 cm i dve polulopte poluprečnika r = 3 cm. Koliko je V/π u cm³?",
      answer: "126",
      kind: "integer",
      explanation:
        "V_valjka = r²πH = 9π · 10 = 90π cm³, a dve polulopte čine loptu zapremine (4/3) · 27π = 36π cm³. Ukupno V = 126π cm³, pa je V/π = 126.",
      steps: [
        "Izračunaj zapreminu valjka: V₁ = 3²π · 10 = 90π cm³.",
        "Dve polulopte čine loptu: V₂ = (4/3) · 3³π = 36π cm³.",
        "Saberi: V = 90π + 36π = 126π cm³, pa je V/π = 126.",
      ],
    },
    {
      prompt: "Ako se sve ivice kocke uvećaju 2 puta, koliko puta se uveća njena površina?",
      answer: "4",
      kind: "integer",
      explanation: "Kod sličnih tela površina se uvećava k² puta. Za k = 2 to je 2² = 4 puta.",
      steps: [
        "Zapamti da se kod uvećanja dužina k puta površina uvećava k² puta.",
        "Provera: P = 6a², a posle uvećanja P′ = 6(2a)² = 24a² = 4 · 6a².",
        "Zato se površina uveća 4 puta.",
      ],
    },
    {
      prompt:
        "Kuća se sastoji od kvadra i piramide na njegovoj gornjoj osnovi. Koja površina NE ulazi u spoljašnju površinu kuće?",
      answer: "gornja osnova kvadra i osnova piramide",
      options: [
        "donja osnova kvadra",
        "omotač kvadra",
        "omotač piramide",
        "gornja osnova kvadra i osnova piramide",
      ],
      explanation:
        "Gornja osnova kvadra i osnova piramide se poklapaju i nalaze se unutar tela, pa nisu deo spoljašnje površine; spoljašnju površinu čine omotač kvadra, donja osnova kvadra i omotač piramide.",
      steps: [
        "Zamisli kuću kao kvadar na koji je sa gornje strane nalegla piramida.",
        "Dodirna površina (gornja osnova kvadra i osnova piramide) je unutrašnja i ne vidi se spolja.",
        "Zato se ta površina ne uračunava u spoljašnju površinu kuće.",
      ],
    },
    {
      prompt: "Dva slična tela imaju odnos zapremina 8 : 27. Koliki je odnos njihovih površina?",
      answer: "4 : 9",
      options: ["2 : 3", "8 : 27", "4 : 9", "16 : 81"],
      explanation:
        "Odnos zapremina sličnih tela je k³, pa iz k³ = 8/27 sledi k = 2/3. Odnos površina je k² = (2/3)² = 4/9, odnosno 4 : 9.",
      steps: [
        "Iz V₁ : V₂ = k³ i 8 : 27 = 2³ : 3³ zaključi da je odnos dužina k = 2 : 3.",
        "Odnos površina je k² = 2² : 3².",
        "Dobija se 4 : 9.",
      ],
    },
  ],

  "preseci-i-mreze-tela": [
    {
      prompt:
        "Osni presek valjka je pravougaonik površine 60 cm². Ako je poluprečnik osnove r = 5 cm, kolika je visina valjka H u cm?",
      answer: "6",
      kind: "integer",
      explanation:
        "Osni presek valjka je pravougaonik sa stranicama 2r = 10 cm i H, pa je 2r · H = 60, odnosno 10H = 60 i H = 6 cm.",
      steps: [
        "Izračunaj prečnik osnove: 2r = 2 · 5 = 10 cm.",
        "Površina osnog preseka je 2r · H = 60, pa je 10H = 60.",
        "Podeli sa 10: H = 6 cm.",
      ],
    },
    {
      prompt:
        "Lopta poluprečnika r = 10 cm presečena je ravni na rastojanju d = 8 cm od centra. Kolika je površina preseka podeljena sa π (u cm²)?",
      answer: "36",
      kind: "integer",
      explanation:
        "Poluprečnik preseka je ρ = √(r² − d²) = √(100 − 64) = √36 = 6 cm. Površina preseka je 36π cm², pa je P/π = 36.",
      steps: [
        "Izračunaj poluprečnik preseka: ρ = √(10² − 8²) = √36 = 6 cm.",
        "Površina preseka je ρ²π = 36π cm².",
        "Podeli sa π: P/π = 36.",
      ],
    },
    {
      prompt:
        "Kocka ima ivicu a = 5 cm. Površina dijagonalnog preseka kroz dve naspramne ivice iznosi k√2 cm². Koliko je k?",
      answer: "25",
      kind: "integer",
      explanation:
        "Dijagonalni presek je pravougaonik sa stranicama a = 5 cm i a√2 = 5√2 cm, pa je njegova površina a²√2 = 25√2 cm². Zato je k = 25.",
      steps: [
        "Dijagonala osnove kvadrata je a√2, pa su stranice preseka a i a√2.",
        "Površina preseka je a · a√2 = a²√2 = 5²√2 = 25√2 cm².",
        "Uporedi sa k√2: k = 25.",
      ],
    },
    {
      prompt: "Osni presek kupe je jednakokraki trougao sa osnovicom 12 cm i kracima 10 cm. Kolika je visina kupe?",
      answer: "8 cm",
      options: ["8 cm", "6 cm", "10 cm", "4 cm"],
      explanation:
        "Visina kupe je visina tog jednakokrakog trougla i deli osnovicu na dva dela od po 6 cm. Zato je H = √(10² − 6²) = √(100 − 36) = √64 = 8 cm.",
      steps: [
        "Osnovica osnog preseka je 2r = 12 cm, pa je r = 6 cm.",
        "Kraci su izvodnice s = 10 cm, pa je H² = s² − r² = 100 − 36 = 64.",
        "Korenuj: H = 8 cm.",
      ],
    },
    {
      prompt: "Mreža kupe sastoji se od:",
      answer: "kruga i kružnog isečka",
      options: [
        "kruga i pravougaonika",
        "dva kruga i pravougaonika",
        "kruga i kružnog isečka",
        "kvadrata i četiri trougla",
      ],
      explanation:
        "Mrežu kupe čine osnova (krug poluprečnika r) i omotač koji se razvija u kružni isečak poluprečnika s (dužine luka 2rπ).",
      steps: [
        "Osnova kupe je krug poluprečnika r.",
        "Omotač kupe se razvija u kružni isečak poluprečnika s, pa je mreža krug i kružni isečak.",
      ],
    },
  ],

  "permutacije-varijacije-i-kombinacije": [
    {
      prompt: "Koliko je V(7, 2)?",
      answer: "42",
      kind: "integer",
      explanation: "V(7, 2) = 7 · 6 = 42, jer biramo 2 različita elementa od 7 i redosled je važan.",
      steps: [
        "Zapiši formulu za varijacije bez ponavljanja: V(n, k) = n · (n − 1) · ... · (n − k + 1).",
        "Uvrsti n = 7, k = 2: V(7, 2) = 7 · 6.",
        "Izračunaj V(7, 2) = 42.",
      ],
    },
    {
      prompt:
        "Koliko se trocifrenih brojeva sa svim različitim ciframa može napisati od cifara 1, 2, 3, 4, 5?",
      answer: "60",
      kind: "integer",
      explanation:
        "Biramo 3 različite cifre od 5 i raspoređujemo ih na 3 mesta, pa je reč o varijacijama: V(5, 3) = 5 · 4 · 3 = 60.",
      steps: [
        "Za stotine može biti bilo koja od 5 cifara.",
        "Za desetice ostaju 4 cifre, a za jedinice 3 cifre.",
        "Pomnoži: 5 · 4 · 3 = 60.",
      ],
    },
    {
      prompt: "U odeljenju je 8 učenika. Na koliko načina se mogu izabrati predsednik i njegov zamenik?",
      answer: "56",
      kind: "integer",
      explanation:
        "Redosled je važan jer su uloge različite, pa je broj načina V(8, 2) = 8 · 7 = 56.",
      steps: [
        "Predsednika biramo na 8 načina.",
        "Zamenika biramo između preostalih 7 učenika.",
        "Pomnoži: 8 · 7 = 56.",
      ],
    },
    {
      prompt: "Koliko ima različitih petočlanih odbora koji se mogu izabrati iz grupe od 9 učenika?",
      answer: "126",
      options: ["126", "15120", "630", "252"],
      explanation:
        "Redosled u odboru nije važan, pa je reč o kombinacijama: C(9, 5) = C(9, 4) = (9 · 8 · 7 · 6)/(4 · 3 · 2 · 1) = 3024/24 = 126.",
      steps: [
        "Prepoznaj neuređen izbor: C(9, 5).",
        "Iskoristi simetriju C(9, 5) = C(9, 4).",
        "Izračunaj (9 · 8 · 7 · 6)/24 = 3024/24 = 126.",
      ],
    },
    {
      prompt:
        "Šifra se sastoji od 3 slova engleske abecede (26 slova), pri čemu se slova mogu ponavljati. Koliko različitih šifara ima?",
      answer: "17576",
      options: ["15600", "17576", "2600", "676"],
      explanation:
        "Za svako od 3 mesta ima po 26 mogućnosti, a ponavljanje je dozvoljeno, pa je broj šifara 26³ = 26 · 26 · 26 = 17576.",
      steps: [
        "Svako od 3 mesta može biti bilo koje od 26 slova.",
        "Primeni pravilo proizvoda: 26 · 26 · 26.",
        "Izračunaj: 26² = 676 i 676 · 26 = 17576.",
      ],
    },
  ],

  "binomna-teorema": [
    {
      prompt: "Koliki je koeficijent uz x² u razvoju (x − 2)⁵?",
      answer: "-80",
      kind: "integer",
      explanation:
        "Opšti član je T_{k+1} = C(5, k) x^(5 − k) (−2)^k. Za x² je 5 − k = 2, pa je k = 3. Koeficijent je C(5, 3) · (−2)³ = 10 · (−8) = −80.",
      steps: [
        "Zapiši opšti član: T_{k+1} = C(5, k) x^(5 − k) (−2)^k.",
        "Iz uslova 5 − k = 2 sledi k = 3.",
        "Izračunaj C(5, 3) · (−2)³ = 10 · (−8) = −80.",
      ],
    },
    {
      prompt: "Koliki je koeficijent uz x⁴ u razvoju (2x + 1)⁶?",
      answer: "240",
      kind: "integer",
      explanation:
        "Opšti član je T_{k+1} = C(6, k) (2x)^(6 − k) · 1^k. Za x⁴ je 6 − k = 4, pa je k = 2. Koeficijent je C(6, 2) · 2⁴ = 15 · 16 = 240.",
      steps: [
        "Zapiši opšti član: T_{k+1} = C(6, k) (2x)^(6 − k).",
        "Iz uslova 6 − k = 4 sledi k = 2.",
        "Izračunaj C(6, 2) · 2⁴ = 15 · 16 = 240.",
      ],
    },
    {
      prompt:
        "Ako je n prirodan broj i C(n, 0) + C(n, 1) + ... + C(n, n) = 128, koliko je n?",
      answer: "7",
      kind: "integer",
      explanation:
        "Zbir svih binomnih koeficijenata u razvoju (a + b)ⁿ je 2ⁿ, pa iz 2ⁿ = 128 = 2⁷ sledi n = 7.",
      steps: [
        "Podseti se da je zbir svih binomnih koeficijenata 2ⁿ.",
        "Reši 2ⁿ = 128: kako je 2⁷ = 128, dobija se n = 7.",
      ],
    },
    {
      prompt: "Četvrti član u razvoju (x − 1)⁶ je:",
      answer: "−20x³",
      options: ["20x³", "−20x³", "15x²", "−15x³"],
      explanation:
        "Četvrti član odgovara k = 3: T₄ = C(6, 3) x^(6 − 3) (−1)³ = 20 · x³ · (−1) = −20x³.",
      steps: [
        "Za četvrti član je k + 1 = 4, pa je k = 3.",
        "Uvrsti u opšti član: C(6, 3) x³ (−1)³.",
        "Izračunaj: 20 · x³ · (−1) = −20x³.",
      ],
    },
    {
      prompt: "Koliko je C(5, 1) + C(5, 3) + C(5, 5)?",
      answer: "16",
      options: ["10", "32", "16", "15"],
      explanation:
        "C(5, 1) = 5, C(5, 3) = 10 i C(5, 5) = 1, pa je zbir 5 + 10 + 1 = 16 (to je i 2^(5 − 1), zbir koeficijenata uz neparne stepene).",
      steps: [
        "Izračunaj pojedinačno: C(5, 1) = 5, C(5, 3) = 10, C(5, 5) = 1.",
        "Saberi: 5 + 10 + 1 = 16.",
        "Provera: zbir koeficijenata sa neparnim k u redu n = 5 iznosi 2^(5 − 1) = 16.",
      ],
    },
  ],

  "klasicna-verovatnoca": [
    {
      prompt:
        "Novčić se baca dva puta. Kolika je verovatnoća da padne bar jedan grb? (Odgovor upiši kao razlomak.)",
      answer: "3/4",
      kind: "fraction",
      explanation:
        "Mogući ishodi su (grb, grb), (grb, pismo), (pismo, grb) i (pismo, pismo), ukupno 4. Bar jedan grb daju prva tri ishoda, pa je P = 3/4.",
      steps: [
        "Nabroji sve ishode: (grb, grb), (grb, pismo), (pismo, grb), (pismo, pismo) — ukupno 4.",
        "Povoljni su prva tri ishoda, jer samo (pismo, pismo) nema grb.",
        "Zato je P = 3/4.",
      ],
    },
    {
      prompt:
        "Bacaju se dve kockice. Kolika je verovatnoća da je zbir tačaka manji od 5? (Odgovor upiši kao razlomak.)",
      answer: "1/6",
      kind: "fraction",
      explanation:
        "Ukupno je 36 uređenih ishoda. Zbir manji od 5 daju parovi za zbir 2: (1, 1); za zbir 3: (1, 2), (2, 1); za zbir 4: (1, 3), (3, 1), (2, 2) — ukupno 6 povoljnih ishoda, pa je P = 6/36 = 1/6.",
      steps: [
        "Ukupan broj ishoda je 6 · 6 = 36.",
        "Prebroj povoljne parove: 1 za zbir 2, 2 za zbir 3 i 3 za zbir 4, ukupno 6.",
        "P = 6/36 = 1/6.",
      ],
    },
    {
      prompt:
        "U kutiji su 5 crvenih i 3 plave kuglice. Izvlače se dve kuglice bez vraćanja. Kolika je verovatnoća da su obe plave? (Odgovor upiši kao razlomak.)",
      answer: "3/28",
      kind: "fraction",
      explanation:
        "Ukupan broj načina da se izaberu 2 kuglice od 8 je C(8, 2) = 28, a povoljnih je C(3, 2) = 3 (dve od tri plave), pa je P = 3/28.",
      steps: [
        "Izračunaj ukupan broj izbora dve kuglice: C(8, 2) = (8 · 7)/2 = 28.",
        "Izračunaj povoljne izbore (obe plave): C(3, 2) = 3.",
        "P = 3/28.",
      ],
    },
    {
      prompt: "Baca se jedna kockica. Kolika je verovatnoća da padne složen broj?",
      answer: "1/3",
      options: ["1/6", "1/2", "1/3", "2/3"],
      explanation:
        "Složeni brojevi na kockici su 4 i 6 (dok 1 nije ni prost ni složen, a 2, 3 i 5 su prosti). Povoljna su 2 ishoda od 6, pa je P = 2/6 = 1/3.",
      steps: [
        "Nabroji složene brojeve od 1 do 6: to su 4 i 6, dakle 2 povoljna ishoda.",
        "Ukupno je 6 ishoda, pa je P = 2/6.",
        "Skrati: P = 1/3.",
      ],
    },
    {
      prompt:
        "U kutiji su 3 crvene, 4 plave i 5 zelenih kuglica. Izvlači se jedna kuglica. Kolika je verovatnoća da ona nije zelena?",
      answer: "7/12",
      options: ["5/12", "7/12", "1/3", "3/4"],
      explanation:
        "Ukupno je 3 + 4 + 5 = 12 kuglica, a nije zelena 3 + 4 = 7 kuglica (crvene i plave), pa je P = 7/12. Isto se dobija preko suprotnog događaja: 1 − 5/12 = 7/12.",
      steps: [
        "Izračunaj ukupan broj kuglica: 3 + 4 + 5 = 12.",
        "Nije zelena ako je crvena ili plava: 3 + 4 = 7 povoljnih ishoda.",
        "Zato je P = 7/12.",
      ],
    },
  ],

  "uslovna-verovatnoca-i-nezavisnost": [
    {
      prompt: "Ako je P(A) = 0,7 i P(B|A) = 0,4, koliko je P(A ∩ B)?",
      answer: "0.28",
      kind: "decimal",
      explanation: "Iz pravila množenja P(A ∩ B) = P(A) · P(B|A) = 0,7 · 0,4 = 0,28.",
      steps: [
        "Zapiši pravilo množenja: P(A ∩ B) = P(A) · P(B|A).",
        "Uvrsti: P(A ∩ B) = 0,7 · 0,4.",
        "Izračunaj: P(A ∩ B) = 0,28.",
      ],
    },
    {
      prompt:
        "U kutiji su 4 crvene i 6 plavih kuglica. Izvučena je plava kuglica i nije vraćena u kutiju. Kolika je verovatnoća da je sledeća izvučena kuglica crvena? (Odgovor upiši kao razlomak.)",
      answer: "4/9",
      kind: "fraction",
      explanation:
        "Posle izvlačenja plave kuglice u kutiji ostaje 4 crvene i 5 plavih kuglica, ukupno 9. Zato je verovatnoća da je sledeća crvena 4/9.",
      steps: [
        "Posle uklanjanja jedne plave kuglice ostaje 4 crvene i 5 plavih, ukupno 9 kuglica.",
        "Povoljni ishodi su 4 crvene kuglice.",
        "Zato je tražena verovatnoća 4/9.",
      ],
    },
    {
      prompt:
        "Mašina proizvodi 70% delova prve klase i 30% druge klase. Kod prve klase je 2% škarta, a kod druge 4% škarta. Kolika je verovatnoća da je slučajno izabran deo škart? (Odgovor upiši kao decimalan broj.)",
      answer: "0.026",
      kind: "decimal",
      explanation:
        "Po formuli totalne verovatnoće P(Š) = 0,7 · 0,02 + 0,3 · 0,04 = 0,014 + 0,012 = 0,026.",
      steps: [
        "Zapiši verovatnoće klasa: P(I) = 0,7, P(II) = 0,3; uslovne verovatnoće škarta: P(Š|I) = 0,02, P(Š|II) = 0,04.",
        "Primeni formulu totalne verovatnoće: P(Š) = P(I)P(Š|I) + P(II)P(Š|II).",
        "Izračunaj: 0,7 · 0,02 + 0,3 · 0,04 = 0,014 + 0,012 = 0,026.",
      ],
    },
    {
      prompt: "Ako je P(A) = 0,5, P(B) = 0,4 i P(A ∩ B) = 0,1, kolika je P(A|B)?",
      answer: "1/4",
      options: ["1/4", "1/5", "1/2", "2/5"],
      explanation:
        "Po definiciji uslovne verovatnoće P(A|B) = P(A ∩ B)/P(B) = 0,1/0,4 = 1/4.",
      steps: [
        "Primeni formulu P(A|B) = P(A ∩ B)/P(B).",
        "Uvrsti: P(A|B) = 0,1/0,4 = 1/4.",
      ],
    },
    {
      prompt: "Ako je P(A) > 0 i P(B) > 0, događaji A i B su nezavisni ako i samo ako je:",
      answer: "P(A|B) = P(A)",
      options: ["P(A|B) = P(B)", "P(A ∩ B) = 0", "P(A ∪ B) = 1", "P(A|B) = P(A)"],
      explanation:
        "Nezavisnost znači da ostvarenje događaja B ne menja verovatnoću događaja A, tj. P(A|B) = P(A), što je ekvivalentno sa P(A ∩ B) = P(A) · P(B).",
      steps: [
        "Podseti se da su A i B nezavisni kada je P(A ∩ B) = P(A) · P(B).",
        "Tada je P(A|B) = P(A ∩ B)/P(B) = P(A) · P(B)/P(B) = P(A).",
        "Zato je uslov nezavisnosti P(A|B) = P(A).",
      ],
    },
  ],
};
