import type { SrednjaYear } from "./types";

export const year4: SrednjaYear = {
  year: 4,
  title: "4. razred srednje škole",
  tagline: "Integrali, diferencijalne jednačine, matrice i prijemni intenziv za FTN i PMF.",
  intro: "Četvrti razred zaokružuje srednjoškolsku matematiku: učiš neodređeni i određeni integral sa primenama, diferencijalne jednačine sa razdvajanjem promenljivih i linearne jednačine prvog reda, matrice, determinante, sisteme linearnih jednačina i uvod u sopstvene vrednosti i vektore. Završna celina „Prijemni intenziv“ sistematizuje gradivo svih razreda i trenira rešavanje zadataka sa prijemnih rokova FTN i PMF pod vremenom.",
  units: [
    {
      id: "s4-integrali",
      title: "Integrali i primene",
    },
    {
      id: "s4-diferencijalne-jednacine",
      title: "Diferencijalne jednačine",
    },
    {
      id: "s4-matrice",
      title: "Matrice i linearna algebra",
    },
    {
      id: "s4-prijemni-intenziv",
      title: "Prijemni intenziv",
    },
  ],
  lessons: [
    {
      slug: "neodredjeni-integral-i-tablica",
      unitId: "s4-integrali",
      title: "Neodređeni integral i tablica",
      summary: "Naučićeš šta je primitivna funkcija i neodređeni integral, kako se proverava diferenciranjem i kako se koristi tablica osnovnih integrala.",
      plainTalk: "Neodređeni integral je obrnuti postupak od izvoda: tražimo funkciju F čiji je izvod upravo zadata funkcija f. Zato svaki rezultat pišemo sa konstantom C, jer se pri diferenciranju svaka konstanta gubi. Integral se ponaša linearno — zbir integralimo član po član, a konstante izvlačimo ispred znaka ∫. Rezultat uvek možemo proveriti tako što ga diferenciramo i vidimo da li dobijamo polaznu funkciju.",
      why: "Integrali su osnova za računanje površina, zapremina i rada, a u fizici i tehnici povezuju brzinu sa pređenim putem i silu sa izvršenim radom.",
      uses: [
        "Nalaženje funkcije puta iz date brzine kretanja",
        "Provera i priprema za računanje određenih integrala",
        "Rešavanje zadataka sa prijemnih ispita iz analize",
      ],
      notes: [
        {
          title: "Primitivna funkcija",
          text: "Funkcija F je primitivna funkcija funkcije f na intervalu I ako za svako x iz I važi F′(x) = f(x). Svaka funkcija ima beskonačno mnogo primitivnih funkcija koje se međusobno razlikuju za konstantu.",
          formula: "∫f(x) dx = F(x) + C ⇔ F′(x) = f(x)",
        },
        {
          title: "Tablica stepena",
          text: "Integral stepena funkcije dobijamo tako što izložilac povećamo za jedan i podelimo novim izložiocem. Ovaj obrazac važi za svaki realan broj n različit od −1; za n = −1 dobijamo logaritam.",
          formula: "∫xⁿ dx = [[xⁿ⁺¹/n + 1]] + C (n ≠ −1) · ∫[[1/x]] dx = ln|x| + C",
        },
        {
          title: "Eksponencijalne funkcije",
          text: "Integral eksponencijalne funkcije ostaje ista funkcija kada je osnova broj e; ako je osnova a različita od e, deli se logaritmom te osnove. Važi za a > 0 i a ≠ 1.",
          formula: "∫eˣ dx = eˣ + C · ∫aˣ dx = [[aˣ/ln a]] + C (a > 0, a ≠ 1)",
        },
        {
          title: "Trigonometrijske funkcije",
          text: "Izvod funkcije sin x je cos x, a izvod funkcije cos x je −sin x, pa su zato predznaci u tablici integrala obrnuti. Za tangens i kotangens važe obrasci dobijeni iz njihovih izvoda.",
          formula: "∫sin x dx = −cos x + C · ∫cos x dx = sin x + C · ∫[[1/cos²x]] dx = tan x + C · ∫[[1/sin²x]] dx = −cot x + C",
        },
        {
          title: "Linearnost integrala",
          text: "Integral zbira je zbir integrala, a stalan množitelj možemo izvući ispred znaka integrala. Zato svaki polinom integralimo član po član i zatim sredimo dobijeni izraz.",
          formula: "∫(αf(x) + βg(x)) dx = α∫f(x) dx + β∫g(x) dx",
        },
      ],
      examples: [
        {
          problem: "Izračunaj neodređeni integral ∫(3x² − 4x + 5) dx.",
          steps: [
            {
              work: "Integralimo član po član: ∫3x² dx − ∫4x dx + ∫5 dx.",
              note: "Integral zbira raščlanimo na zbir integrala pojedinih članova.",
            },
            {
              work: "Primenimo tablicu: 3·[[x³/3]] − 4·[[x²/2]] + 5x.",
              note: "∫xⁿ dx = [[xⁿ⁺¹/n + 1]] + C",
            },
            {
              work: "Sredimo koeficijente: x³ − 2x² + 5x + C.",
              note: "Konstanta C se dopisuje na kraju.",
            },
            {
              work: "Provera: (x³ − 2x² + 5x + C)′ = 3x² − 4x + 5.",
              note: "Dobili smo polaznu funkciju.",
            },
          ],
          answer: "x³ − 2x² + 5x + C",
        },
        {
          problem: "Izračunaj ∫(2/x + 3eˣ − 4 cos x) dx za x > 0.",
          steps: [
            {
              work: "Raščlanimo integral: ∫[[2/x]] dx + ∫3eˣ dx − ∫4 cos x dx.",
              note: "Svaki sabirak integralimo posebno, a konstante ostaju ispred znaka integrala.",
            },
            {
              work: "Izvučemo konstante i primenimo tablicu: 2 ln x + 3eˣ − 4 sin x.",
              note: "Za x > 0 je ln|x| = ln x.",
            },
            {
              work: "Dopisemo konstantu C i proverimo izvod: [[2/x]] + 3eˣ − 4 cos x.",
              note: "Izvod dobijene funkcije mora vratiti polazni integrand.",
            },
          ],
          answer: "2 ln x + 3eˣ − 4 sin x + C",
        },
        {
          problem: "Izračunaj ∫(√x + 1/x³) dx za x > 0.",
          steps: [
            {
              work: "Zapišemo stepene: √x = x^{1/2} i [[1/x³]] = x^{−3}.",
              note: "Korene i razlomke zapišimo kao stepene: √x = x^{1/2}, 1/x³ = x^{−3}.",
            },
            {
              work: "∫x^{1/2} dx = [[x^{3/2}/3/2]] = [[2/3]]x^{3/2}, a ∫x^{−3} dx = [[x^{−2}/−2]] = −[[1/2]]x^{−2}.",
              note: "Delimo novim izložiocem: 1/2 + 1 = 3/2 i −3 + 1 = −2.",
            },
            {
              work: "Sredimo: [[2/3]]x√x − [[1/2x²]] + C.",
              note: "x^{3/2} = x√x i x^{−2} = [[1/x²]].",
            },
            {
              work: "Provera: izvod je √x + x^{−3}, što je polazni integrand.",
              note: "Dobili smo polaznu funkciju pod integralom.",
            },
          ],
          answer: "[[2/3]]x√x − [[1/2x²]] + C",
        },
      ],
      watchOut: [
        "Ne zaboravi da dopišeš konstantu C: izvod konstante je nula, pa bez C dobijaš samo jednu primitivnu funkciju, a ne skup svih.",
        "Obrazac ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C ne važi za n = −1; tada je ∫(1/x) dx = ln|x| + C, a ne x⁰/0.",
        "Kod ∫cos x dx rezultat je sin x + C, a kod ∫sin x dx je −cos x + C — predznak minus ide uz kosinus.",
      ],
      keyPoints: [
        "Neodređeni integral je skup svih primitivnih funkcija: ∫f(x) dx = F(x) + C.",
        "Tablica: ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C za n ≠ −1 i ∫(1/x) dx = ln|x| + C.",
        "Integral je linearan, pa integralimo član po član.",
        "Rezultat proveravamo diferenciranjem i dobijamo polaznu funkciju.",
      ],
      quiz: [
        {
          prompt: "Šta predstavlja neodređeni integral funkcije f?",
          answer: "Skup svih primitivnih funkcija funkcije f",
          options: [
            "Prvi izvod funkcije f",
            "Površinu ispod grafika funkcije f na segmentu",
            "Skup svih primitivnih funkcija funkcije f",
            "Jednu fiksiranu primitivnu funkciju funkcije f",
          ],
          explanation: "Neodređeni integral je skup svih funkcija čiji je izvod f, zato se piše F(x) + C; određeni integral je broj, odnosno površina sa znakom.",
          steps: [
            "Podseti se: F je primitivna za f ako je F′ = f.",
            "Sve primitivne funkcije razlikuju se za konstantu, pa ih pišemo kao F(x) + C.",
          ],
        },
        {
          prompt: "Funkcija F(x) = x² + C je primitivna za f(x) = 2x. Ako je F(3) = 11, koliko je C?",
          answer: "2",
          kind: "integer",
          explanation: "Uvrstimo x = 3: F(3) = 9 + C = 11, pa je C = 2. Provera: F′(x) = 2x.",
          steps: [
            "Iz F(3) = 11 sledi 3² + C = 11.",
            "9 + C = 11, pa je C = 2.",
          ],
        },
        {
          prompt: "Koliko je ∫(1/x) dx za x > 0?",
          answer: "ln x + C",
          options: ["−1/x² + C", "ln x + C", "x ln x + C", "1/x + C"],
          explanation: "Izvod funkcije ln x je 1/x za x > 0, pa je ∫(1/x) dx = ln x + C. Funkcija −1/x² je izvod od 1/x, a ne integral.",
          steps: [
            "Podseti se da je (ln x)′ = 1/x za x > 0.",
            "Zato je ∫(1/x) dx = ln x + C.",
          ],
        },
        {
          prompt: "Funkcija F(x) = 4x√x + C je primitivna za f(x) = 6√x na (0, ∞). Koliko je F(4) ako je C = 0?",
          answer: "32",
          kind: "integer",
          explanation: "∫6√x dx = 6·x^{3/2}/(3/2) = 4x^{3/2} = 4x√x, pa je F(4) = 4·4·√4 = 4·4·2 = 32.",
          steps: [
            "Proveri: (4x^{3/2})′ = 4·(3/2)x^{1/2} = 6√x.",
            "Uvrsti x = 4: F(4) = 4·4·2 = 32.",
          ],
        },
        {
          prompt: "Koliko je ∫(2 cos x − 3 sin x) dx?",
          answer: "2 sin x + 3 cos x + C",
          options: [
            "−2 sin x + 3 cos x + C",
            "2 cos x + 3 sin x + C",
            "2 sin x + 3 cos x + C",
            "2 sin x − 3 cos x + C",
          ],
          explanation: "∫2 cos x dx = 2 sin x, a ∫(−3 sin x) dx = −3·(−cos x) = 3 cos x. Zbir je 2 sin x + 3 cos x + C.",
          steps: [
            "Integral cos x je sin x, pa je ∫2 cos x dx = 2 sin x.",
            "Integral sin x je −cos x, pa je ∫(−3 sin x) dx = 3 cos x.",
            "Saberi: 2 sin x + 3 cos x + C.",
          ],
        },
      ],
    },
    {
      slug: "metoda-smene",
      unitId: "s4-integrali",
      title: "Metoda smene",
      summary: "Naučićeš kako smenom u = g(x) da pojednostaviš integral, prepoznaš izvod unutrašnje funkcije i pravilno vratiš promenljivu x.",
      plainTalk: "Metoda smene je kao da obučeš integral u novo odelo: deo izraza proglasimo za novu promenljivu u, a njegov izvod zajedno sa dx zamenimo sa du. Trik je da u integrandu prepoznamo unutrašnju funkciju i njen izvod, eventualno pomnožen konstantom. Kada integral rešimo po u, uvek se vraćamo na polaznu promenljivu x i dopisujemo konstantu C.",
      why: "Smene pretvaraju složene integrale — stepene, korene, eksponencijalne i logaritamske izraze — u oblike iz tablice, pa su neizbežne u analizi i primenama.",
      uses: [
        "Integrali složenih funkcija u zadacima sa prijemnog ispita",
        "Računanje rada i puta kod promenljive sile i brzine",
        "Rešavanje diferencijalnih jednačina sa razdvajanjem promenljivih",
      ],
      notes: [
        {
          title: "Ideja smene",
          text: "Ako je u = g(x) diferencijabilna funkcija, tada je du = g′(x) dx. Zamenom u integralu dobijamo novi integral po promenljivoj u koji je najčešće jednostavniji od polaznog.",
          formula: "∫f(g(x))·g′(x) dx = ∫f(u) du, u = g(x)",
        },
        {
          title: "Linearna smena",
          text: "Kada je unutrašnja funkcija linearna, u = ax + b, važi du = a dx, pa je dx = du/a. Zato se posle integracije pojavljuje faktor 1/a ispred primitivne funkcije.",
          formula: "∫f(ax + b) dx = [[1/a]]·F(ax + b) + C (a ≠ 0)",
        },
        {
          title: "Prepoznavanje smene",
          text: "Smenu tražimo tamo gde se u integrandu pored složene funkcije nalazi njen izvod, makar i do konstante. Na primer, uz (x² + 1)⁵ stoji x dx, što je do konstante izvod od x² + 1.",
          formula: "∫g′(x)·f(g(x)) dx → u = g(x), du = g′(x) dx",
        },
        {
          title: "Vraćanje na x",
          text: "Posle integracije po u obavezno zamenimo u = g(x) da rešenje bude izraženo preko polazne promenljive x. Ne zaboravimo ni konstantu C, jer je reč o neodređenom integralu.",
          formula: "∫f(g(x))g′(x) dx = F(g(x)) + C, gde je F′ = f",
        },
        {
          title: "Logaritamska smena",
          text: "Oblik g′(x)/g(x) je posebno važan: smenom u = g(x) dobijamo ∫du/u = ln|u| + C. Tako se integrali sa količnikom izvoda i funkcije rešavaju u jednom koraku.",
          formula: "∫[[g′(x)/g(x)]] dx = ln|g(x)| + C (g(x) ≠ 0)",
        },
      ],
      examples: [
        {
          problem: "Izračunaj ∫(3x + 2)⁴ dx.",
          steps: [
            {
              work: "Uvedimo smenu u = 3x + 2, pa je du = 3 dx, odnosno dx = du/3.",
              note: "Linearna smena: dx = du/a.",
            },
            {
              work: "[[1/3]]∫u⁴ du = [[1/3]]·[[u⁵/5]] + C = [[u⁵/15]] + C.",
              note: "Integral po u rešavamo tablicom, a faktor 1/3 ostaje ispred.",
            },
            {
              work: "Vratimo u = 3x + 2: [[(3x + 2)⁵/15]] + C.",
              note: "Smenu zamenjujemo izrazom u = 3x + 2.",
            },
            {
              work: "Provera: izvod je [[5(3x + 2)⁴·3/15]] = (3x + 2)⁴.",
              note: "Provera pokazuje da je rezultat tačan.",
            },
          ],
          answer: "[[(3x + 2)⁵/15]] + C",
        },
        {
          problem: "Izračunaj ∫x·e^{x²} dx.",
          steps: [
            {
              work: "Smena u = x², du = 2x dx, pa je x dx = du/2.",
              note: "Izvod unutrašnje funkcije je 2x.",
            },
            {
              work: "∫x e^{x²} dx = [[1/2]]∫eᵘ du.",
              note: "Faktor 1/2 izvukli smo ispred integrala jer je x dx = du/2.",
            },
            {
              work: "= [[1/2]]eᵘ + C = [[1/2]]e^{x²} + C.",
              note: "Vraćamo u = x² i dopisujemo konstantu C.",
            },
            {
              work: "Provera: izvod je [[1/2]]·e^{x²}·2x = x e^{x²}.",
              note: "Izvod se dobija lancem: izvod e^{x²} je 2x e^{x²}.",
            },
          ],
          answer: "[[1/2]]e^{x²} + C",
        },
        {
          problem: "Izračunaj ∫[[ln x/x]] dx za x > 0.",
          steps: [
            {
              work: "Primetimo da je izvod funkcije ln x jednak 1/x, pa uzimamo smenu u = ln x.",
              note: "Kod ∫(ln x)/x dx unutrašnja funkcija je ln x, a njen izvod 1/x.",
            },
            {
              work: "Tada je du = [[1/x]] dx, pa ceo integral postaje ∫u du.",
              note: "Integral po u je tablični: ∫u du = u²/2 + C.",
            },
            {
              work: "∫u du = [[u²/2]] + C = [[(ln x)²/2]] + C.",
              note: "Vratili smo u = ln x.",
            },
          ],
          answer: "[[(ln x)²/2]] + C",
        },
      ],
      watchOut: [
        "Kod linearne smene u = ax + b mora se podeliti sa a: ∫(3x + 2)⁴ dx = (3x + 2)⁵/15 + C, a ne (3x + 2)⁵/5 + C.",
        "Smenu ne smemo ostaviti u rezultatu: ako je u = x² + 1, odgovor mora biti u x, na primer (x² + 1)⁶/6 + C.",
        "Ako smena nije linearna, dx ne zamenjujemo prosto sa du, već iz du = g′(x) dx izrazimo ceo dx zajedno sa preostalim faktorom.",
      ],
      keyPoints: [
        "Smena: u = g(x), du = g′(x) dx, ∫f(g(x))g′(x) dx = ∫f(u) du.",
        "Za linearnu smenu u = ax + b važi dx = du/a.",
        "Posle integracije vrati u = g(x) i dopiši C.",
        "Smenu prepoznajemo po unutrašnjoj funkciji i njenom izvodu (do konstante).",
      ],
      quiz: [
        {
          prompt: "Funkcija F(x) = (x² + 3)⁵ + C je primitivna za f(x) = 10x(x² + 3)⁴. Koliko je F(1) ako je C = 0?",
          answer: "1024",
          kind: "integer",
          explanation: "F(1) = (1 + 3)⁵ = 4⁵ = 1024. Provera: F′(x) = 5(x² + 3)⁴·2x = 10x(x² + 3)⁴.",
          steps: [
            "Uvrsti x = 1: F(1) = (1² + 3)⁵ = 4⁵.",
            "Izračunaj 4⁵ = 1024.",
          ],
        },
        {
          prompt: "Koliko je ∫cos(4x) dx?",
          answer: "sin(4x)/4 + C",
          options: ["4 sin(4x) + C", "−sin(4x)/4 + C", "sin(4x)/4 + C", "−4 sin(4x) + C"],
          explanation: "Smena u = 4x daje du = 4 dx, pa je ∫cos(4x) dx = (1/4)∫cos u du = (1/4) sin(4x) + C.",
          steps: [
            "Uvedi u = 4x, du = 4 dx, dx = du/4.",
            "(1/4)∫cos u du = (1/4) sin u + C = sin(4x)/4 + C.",
          ],
        },
        {
          prompt: "Izračunaj ∫(5x − 1)³ dx = (5x − 1)⁴/m + C. Koliki je pozitivan ceo broj m?",
          answer: "20",
          kind: "integer",
          explanation: "Smena u = 5x − 1 daje du = 5 dx, pa je integral (1/5)·u⁴/4 + C = u⁴/20 + C, odnosno m = 20.",
          steps: [
            "u = 5x − 1, du = 5 dx, dx = du/5.",
            "(1/5)∫u³ du = (1/5)·(u⁴/4) + C = u⁴/20 + C.",
            "Dakle m = 20.",
          ],
        },
        {
          prompt: "Koja smena je najpogodnija za integral ∫x²·e^{x³} dx?",
          answer: "u = x³",
          options: ["u = x²", "u = e^{x³}", "u = x", "u = x³"],
          explanation: "Izvod funkcije x³ je 3x², pa smena u = x³ daje du = 3x² dx i integral (1/3)∫eᵘ du. Zato je u = x³ najbolji izbor.",
          steps: [
            "Tražimo unutrašnju funkciju čiji se izvod (do konstante) pojavljuje u integrandu.",
            "Za u = x³ je du = 3x² dx, pa x² dx = du/3.",
          ],
        },
        {
          prompt: "Funkcija F(x) = (ln x)²/2 + C je primitivna za f(x) = (ln x)/x na (0, ∞). Koliko je F(e²) ako je C = 0?",
          answer: "2",
          kind: "integer",
          explanation: "F(e²) = (ln e²)²/2 = 2²/2 = 2, jer je ln e² = 2. Provera: F′(x) = (1/2)·2 ln x·(1/x) = (ln x)/x.",
          steps: [
            "Izračunaj ln e² = 2·ln e = 2.",
            "Uvrsti: F(e²) = 2²/2 = 4/2 = 2.",
          ],
        },
      ],
    },
    {
      slug: "parcijalna-integracija",
      unitId: "s4-integrali",
      title: "Parcijalna integracija",
      summary: "Naučićeš formulu parcijalne integracije ∫u dv = uv − ∫v du, kako da izabereš u i dv i kako se ponavljanjem rešavaju integrali tipa x²eˣ.",
      plainTalk: "Parcijalna integracija je obrnuta formula izvoda proizvoda: integral proizvoda dve funkcije ne računamo direktno, već ga prepisujemo u oblik u·v minus integral od v·du. Uspeh zavisi od dobrog izbora: za u uzimamo funkciju koju je lako diferencirati (logaritam, stepen), a za dv deo koji je lako integraliti (eˣ, sin x, cos x). Ponekad postupak treba ponoviti više puta, dok stepen x ne nestane.",
      why: "Mnogi integrali iz fizike i tehnike — x eˣ, x cos x, ln x — ne mogu se rešiti smenom, a parcijalna integracija ih svodi na tablične integrale.",
      uses: [
        "Integrali proizvoda polinoma i eksponencijalne funkcije",
        "Rešavanje linearnih diferencijalnih jednačina prvog reda",
        "Zadaci sa prijemnih ispita sa integralima proizvoda",
      ],
      notes: [
        {
          title: "Formula parcijalne integracije",
          text: "Ako su u(x) i v(x) diferencijabilne funkcije, izvod proizvoda (uv)′ = u′v + uv′ integracijom daje formulu parcijalne integracije. Njome integral proizvoda prebacujemo na drugi integral koji je obično jednostavniji.",
          formula: "∫u dv = u·v − ∫v du",
        },
        {
          title: "Izbor funkcija u i dv",
          text: "Za u biramo funkciju koju lakše diferenciramo, a za dv ostatak koji lako integralimo. Često pomaže redosled: logaritamska, inverzna trigonometrijska, algebarska, trigonometrijska, eksponencijalna funkcija.",
          formula: "ln x, arctan x, xⁿ → u; eˣ, sin x, cos x, dx → dv",
        },
        {
          title: "Ponavljanje postupka",
          text: "Kada se u integrandu nalazi stepen xⁿ uz eˣ ili trigonometrijsku funkciju, parcijalnu integraciju primenjujemo n puta. Svaki put izvod stepena smanji eksponent za jedan, dok izvod ostalih faktora ostaje jednostavan.",
          formula: "∫x²eˣ dx: u = x², dv = eˣ dx → x²eˣ − 2∫x eˣ dx",
        },
        {
          title: "Integral logaritma",
          text: "Funkciju ln x ne znamo direktno da integralimo, ali je lako diferenciramo. Zato uzimamo u = ln x i dv = dx, pa je v = x i du = dx/x, što daje čist rezultat.",
          formula: "∫ln x dx = x ln x − x + C (x > 0)",
        },
        {
          title: "Konstanta na kraju",
          text: "Posle parcijalne integracije i eventualnog ponavljanja postupka dobijamo izraz bez integrala; tada dopisujemo jednu konstantu C. Kod ponavljanja ne treba dodavati konstantu posle svakog koraka.",
          formula: "∫u dv = uv − ∫v du + C (C se dopisuje na kraju)",
        },
      ],
      examples: [
        {
          problem: "Izračunaj neodređeni integral ∫x·eˣ dx.",
          steps: [
            {
              work: "Izaberimo u = x i dv = eˣ dx. Tada je du = dx i v = eˣ.",
              note: "x se lakše diferencira, eˣ lakše integrali.",
            },
            {
              work: "Primenimo formulu: ∫x eˣ dx = x·eˣ − ∫eˣ·dx.",
              note: "Dobili smo ∫v du = ∫eˣ dx, koji je jednostavniji od polaznog.",
            },
            {
              work: "= x eˣ − eˣ + C = eˣ(x − 1) + C.",
              note: "Sredimo i izvučemo eˣ pred zagradu.",
            },
            {
              work: "Provera: (eˣ(x − 1))′ = eˣ(x − 1) + eˣ = x eˣ.",
              note: "Izvod proizvoda eˣ(x − 1) daje x eˣ, pa je rezultat tačan.",
            },
          ],
          answer: "eˣ(x − 1) + C",
        },
        {
          problem: "Izračunaj ∫ln x dx za x > 0.",
          steps: [
            {
              work: "Uzmimo u = ln x i dv = dx. Tada je du = [[1/x]] dx i v = x.",
              note: "Kod ln x uzimamo u = ln x, a dv = dx jer je v = x jednostavno.",
            },
            {
              work: "∫ln x dx = x ln x − ∫x·[[1/x]] dx = x ln x − ∫1 dx.",
              note: "x·(1/x) = 1, pa ostaje samo integral konstante 1.",
            },
            {
              work: "= x ln x − x + C.",
              note: "Dobili smo x ln x − x + C; ne zaboravimo konstantu.",
            },
            {
              work: "Provera: (x ln x − x)′ = ln x + x·[[1/x]] − 1 = ln x.",
              note: "Izvod x ln x je ln x + 1, pa se 1 i −1 poništavaju.",
            },
          ],
          answer: "x ln x − x + C",
        },
        {
          problem: "Izračunaj ∫x²·eˣ dx.",
          steps: [
            {
              work: "Prva parcijalna integracija: u = x², dv = eˣ dx, pa je du = 2x dx, v = eˣ.",
              note: "Kod x²eˣ za u uzimamo stepen x², a dv = eˣ dx.",
            },
            {
              work: "∫x²eˣ dx = x²eˣ − 2∫x eˣ dx.",
              note: "Preostaje integral ∫x eˣ dx, koji rešavamo još jednom parcijalnom integracijom.",
            },
            {
              work: "Ponovimo postupak za ∫x eˣ dx: u = x, dv = eˣ dx → ∫x eˣ dx = x eˣ − eˣ.",
              note: "Dobijeni izraz uvrstimo u prethodni red.",
            },
            {
              work: "= x²eˣ − 2(x eˣ − eˣ) + C = eˣ(x² − 2x + 2) + C.",
              note: "Sredili smo izraz i dobili eˣ(x² − 2x + 2) + C.",
            },
            {
              work: "Provera: (eˣ(x² − 2x + 2))′ = eˣ(x² − 2x + 2) + eˣ(2x − 2) = x²eˣ.",
              note: "Izvod zbira jednak je zbiru izvoda, pa provera daje x²eˣ.",
            },
          ],
          answer: "eˣ(x² − 2x + 2) + C",
        },
      ],
      watchOut: [
        "Kod ∫ln x dx ne treba tražiti smenu: uzmi u = ln x i dv = dx, jer je tada v = x, a du = dx/x.",
        "Ako za u izabereš eˣ kod ∫x eˣ dx, dobićeš teži integral ∫(x²/2)eˣ dx; bolje je da u = x i dv = eˣ dx.",
        "Posle druge parcijalne integracije ne zaboravi da prvi integral pomnožiš faktorom 2 (ili n) iz prethodnog koraka.",
      ],
      keyPoints: [
        "Formula: ∫u dv = uv − ∫v du.",
        "u je funkcija koju lakše diferenciramo (ln x, xⁿ), dv je ostatak koji lakše integralimo.",
        "Za x²eˣ ili x² sin x postupak ponavljamo dok stepen ne nestane.",
        "∫ln x dx = x ln x − x + C za x > 0.",
      ],
      quiz: [
        {
          prompt: "Koliko je ∫x cos x dx?",
          answer: "x sin x + cos x + C",
          options: [
            "x sin x − cos x + C",
            "x sin x + cos x + C",
            "x cos x + sin x + C",
            "−x sin x + cos x + C",
          ],
          explanation: "Uzmimo u = x i dv = cos x dx, pa je du = dx i v = sin x. Sledi ∫x cos x dx = x sin x − ∫sin x dx = x sin x + cos x + C.",
          steps: [
            "u = x, dv = cos x dx → du = dx, v = sin x.",
            "∫x cos x dx = x sin x − ∫sin x dx = x sin x − (−cos x) + C.",
            "Dobijamo x sin x + cos x + C.",
          ],
        },
        {
          prompt: "Funkcija F(x) = eˣ(x² − 2x + 2) + C je primitivna za f(x) = x²eˣ. Koliko je F(0) ako je C = 0?",
          answer: "2",
          kind: "integer",
          explanation: "F(0) = e⁰(0² − 2·0 + 2) = 1·2 = 2. Provera: F′(x) = eˣ(x² − 2x + 2) + eˣ(2x − 2) = x²eˣ.",
          steps: [
            "Uvrsti x = 0: F(0) = e⁰·(0 − 0 + 2).",
            "e⁰ = 1, pa je F(0) = 2.",
          ],
        },
        {
          prompt: "Koliko je ∫ln x dx za x > 0?",
          answer: "x ln x − x + C",
          options: ["x ln x + x + C", "x² ln x/2 + C", "ln x − x + C", "x ln x − x + C"],
          explanation: "Uzmimo u = ln x, dv = dx, pa je du = dx/x, v = x. Tada je ∫ln x dx = x ln x − ∫1 dx = x ln x − x + C.",
          steps: [
            "u = ln x, dv = dx → du = dx/x, v = x.",
            "∫ln x dx = x ln x − ∫x·(1/x) dx = x ln x − x + C.",
          ],
        },
        {
          prompt: "Funkcija F(x) = −x cos x + sin x + C je primitivna za f(x) = x sin x. Koliko je F(π/2) ako je C = 0?",
          answer: "1",
          kind: "integer",
          explanation: "F(π/2) = −(π/2)·cos(π/2) + sin(π/2) = −(π/2)·0 + 1 = 1, jer je cos(π/2) = 0 i sin(π/2) = 1.",
          steps: [
            "Izračunaj cos(π/2) = 0 i sin(π/2) = 1.",
            "Uvrsti: F(π/2) = 0 + 1 = 1.",
          ],
        },
        {
          prompt: "Koji je najbolji izbor za u u integralu ∫x² ln x dx?",
          answer: "u = ln x",
          options: ["u = x²", "u = ln x", "u = x² ln x", "u = 1"],
          explanation: "ln x se lako diferencira (du = dx/x), a teško integrali, pa ga biramo za u; tada je dv = x² dx i v = x³/3.",
          steps: [
            "Po pravilu izbora, logaritamska funkcija ima prednost za u.",
            "Sa u = ln x i dv = x² dx dobijamo ∫x² ln x dx = (x³/3) ln x − (1/3)∫x² dx.",
          ],
        },
      ],
    },
    {
      slug: "odredjeni-integral-i-njutn-lajbnicova-formula",
      unitId: "s4-integrali",
      title: "Određeni integral i Njutn–Lajbnicova formula",
      summary: "Naučićeš šta predstavlja određeni integral, kako se računa Njutn–Lajbnicovom formulom F(b) − F(a) i koje su njegove osnovne osobine.",
      plainTalk: "Određeni integral ∫ₐᵇ f(x) dx je broj koji meri površinu između grafika funkcije f i x-ose na segmentu [a, b], pri čemu se površina ispod x-ose računa sa znakom minus. Računamo ga tako što najpre nađemo bilo koju primitivnu funkciju F, a zatim izračunamo razliku F(b) − F(a) — to je Njutn–Lajbnicova formula. Za razliku od neodređenog integrala, rezultat je konkretan broj i ne sadrži konstantu C.",
      why: "Određeni integral povezuje geometriju i analizu: njime računamo površine, zapremine i rad, a osnovna je alatka u fizici, tehnici i na prijemnim ispitima.",
      uses: [
        "Računanje površine ispod grafika funkcije",
        "Izračunavanje zapremine tela rotacije u tehnici",
        "Određivanje rada promenljive sile u fizici",
      ],
      notes: [
        {
          title: "Definicija određenog integrala",
          text: "Neka je f integrabilna funkcija na segmentu [a, b]. Određeni integral ∫ₐᵇ f(x) dx definiše se kao granična vrednost zbira površina pravougaonika kada broj podeoka teži beskonačnosti; to je broj koji ne zavisi od izbora imena promenljive.",
          formula: "∫ₐᵇ f(x) dx = lim_{n→∞} Σ f(xᵢ)·Δxᵢ",
        },
        {
          title: "Njutn–Lajbnicova formula",
          text: "Ako je f neprekidna na [a, b] i F bilo koja njena primitivna funkcija, tada je određeni integral jednak razlici vrednosti F u gornjoj i donjoj granici. Konstanta C se ne piše jer se u razlici poništava.",
          formula: "∫ₐᵇ f(x) dx = F(x)|ₐᵇ = F(b) − F(a)",
        },
        {
          title: "Osnovne osobine",
          text: "Određeni integral je linearan po funkciji i aditivan po intervalu. Ako zamenimo granice, integral menja znak, a ako su granice jednake, vrednost je nula.",
          formula: "∫ₐᵇ (αf + βg) dx = α∫ₐᵇ f dx + β∫ₐᵇ g dx · ∫ₐᵇ f dx + ∫ᵇᶜ f dx = ∫ₐᶜ f dx",
        },
        {
          title: "Geometrijsko značenje",
          text: "Ako je f(x) ≥ 0 na [a, b], integral je jednak površini oblasti između grafika i x-ose. Ako je f(x) ≤ 0, integral je negativan, a površina je apsolutna vrednost integrala; konstanta 1 integrali se u dužinu intervala.",
          formula: "P = ∫ₐᵇ f(x) dx (f ≥ 0) · ∫ₐᵇ 1 dx = b − a",
        },
        {
          title: "Smena u određenom integralu",
          text: "Kada u određenom integralu uvodimo smenu u = g(x), moramo da promenimo i granice: donja granica postaje g(a), a gornja g(b). Nije potrebno vraćati se na x ako računamo direktno u novim granicama.",
          formula: "∫ₐᵇ f(g(x))g′(x) dx = ∫_{u₁}^{u₂} f(u) du, u₁ = g(a), u₂ = g(b)",
        },
      ],
      examples: [
        {
          problem: "Izračunaj određeni integral ∫₁² x² dx.",
          steps: [
            {
              work: "Nađimo primitivnu funkciju: F(x) = [[x³/3]].",
              note: "Jer je (x³/3)′ = x².",
            },
            {
              work: "Primenimo Njutn–Lajbnicovu formulu: ∫₁² x² dx = [[x³/3]]|₁² = [[8/3]] − [[1/3]].",
              note: "Granice 1 i 2 uvrstimo u primitivnu funkciju i oduzmemo.",
            },
            {
              work: "= [[7/3]].",
              note: "Rezultat je broj, bez konstante C.",
            },
          ],
          answer: "7/3",
        },
        {
          problem: "Izračunaj ∫₀^π sin x dx.",
          steps: [
            {
              work: "Primitivna funkcija za sin x je −cos x.",
              note: "Znamo da je izvod od −cos x jednak sin x.",
            },
            {
              work: "∫₀^π sin x dx = (−cos x)|₀^π = −cos π − (−cos 0).",
              note: "Gornju granicu π i donju 0 uvrstimo u −cos x.",
            },
            {
              work: "= −(−1) + 1 = 1 + 1 = 2.",
              note: "cos π = −1, cos 0 = 1.",
            },
          ],
          answer: "2",
        },
        {
          problem: "Izračunaj ∫₀¹ (3x² − 2x + 1) dx.",
          steps: [
            {
              work: "Primitivna funkcija je F(x) = x³ − x² + x.",
              note: "Integralimo član po član.",
            },
            {
              work: "F(1) = 1 − 1 + 1 = 1, a F(0) = 0.",
              note: "Izračunali smo vrednosti primitivne funkcije na obe granice.",
            },
            {
              work: "∫₀¹ (3x² − 2x + 1) dx = F(1) − F(0) = 1 − 0 = 1.",
              note: "Razlika F(1) − F(0) daje vrednost određenog integrala.",
            },
          ],
          answer: "1",
        },
      ],
      watchOut: [
        "U Njutn–Lajbnicovoj formuli računa se F(b) − F(a), a ne F(a) − F(b); pogrešan redosled menja znak rezultata.",
        "Kod ∫₀^π sin x dx vrednost je 2, a ne 0: integral trigonometrijske funkcije preko celog perioda nije uvek nula, već zavisi od intervala.",
        "Konstanta C se ne dopisuje u određenom integralu jer se u razlici F(b) − F(a) skraćuje; rezultat je uvek broj.",
      ],
      keyPoints: [
        "Njutn–Lajbnic: ∫ₐᵇ f(x) dx = F(b) − F(a) za bilo koju primitivnu F funkcije f.",
        "Integral je linearan i aditivan po intervalu, a zamena granica menja znak.",
        "Za f ≥ 0 integral je površina ispod grafika; za f ≤ 0 integral je negativan.",
        "∫ₐᵇ 1 dx = b − a.",
      ],
      quiz: [
        {
          prompt: "Koliko je ∫₁³ 2x dx?",
          answer: "8",
          kind: "integer",
          explanation: "Primitivna funkcija je F(x) = x², pa je ∫₁³ 2x dx = F(3) − F(1) = 3² − 1² = 9 − 1 = 8.",
          steps: [
            "Nađi primitivnu funkciju: F(x) = x².",
            "Izračunaj F(3) − F(1) = 9 − 1 = 8.",
          ],
        },
        {
          prompt: "Koliko je ∫₀^π cos x dx?",
          answer: "0",
          options: ["1", "−1", "2", "0"],
          explanation: "Primitivna funkcija za cos x je sin x, pa je ∫₀^π cos x dx = sin π − sin 0 = 0 − 0 = 0.",
          steps: [
            "F(x) = sin x.",
            "F(π) − F(0) = sin π − sin 0 = 0 − 0 = 0.",
          ],
        },
        {
          prompt: "Koliko je ∫₀¹ (x² + 1) dx? Odgovor upiši kao nesvodljiv razlomak.",
          answer: "4/3",
          kind: "fraction",
          explanation: "Primitivna funkcija je F(x) = x³/3 + x. Tada je F(1) − F(0) = (1/3 + 1) − 0 = 4/3.",
          steps: [
            "F(x) = x³/3 + x.",
            "F(1) = 1/3 + 1 = 4/3, F(0) = 0.",
            "Rezultat je 4/3.",
          ],
        },
        {
          prompt: "Ako je F′(x) = f(x), čemu je jednako ∫ₐᵇ f(x) dx?",
          answer: "F(b) − F(a)",
          options: ["F(a) − F(b)", "F(b) + F(a)", "F(b) − F(a)", "f(b) − f(a)"],
          explanation: "Njutn–Lajbnicova formula kaže da je određeni integral razlika vrednosti primitivne funkcije u gornjoj i donjoj granici: F(b) − F(a).",
          steps: [
            "Ako je F primitivna funkcija od f, tada je ∫f(x) dx = F(x) + C.",
            "Vrednost između granica a i b je F(b) − F(a).",
          ],
        },
        {
          prompt: "Koliko je ∫₋₁² 3x² dx?",
          answer: "9",
          kind: "integer",
          explanation: "Primitivna funkcija je F(x) = x³, pa je ∫₋₁² 3x² dx = F(2) − F(−1) = 8 − (−1) = 9.",
          steps: [
            "Primitivna funkcija je F(x) = x³.",
            "F(2) = 8, F(−1) = (−1)³ = −1.",
            "8 − (−1) = 9.",
          ],
        },
      ],
    },
    {
      slug: "primene-povrsine-zapremine-i-rad",
      unitId: "s4-integrali",
      title: "Primene: površine, zapremine i rad",
      summary: "Naučićeš da određenim integralom izračunaš površinu između dve krive, zapreminu tela rotacije i rad promenljive sile, uključujući oprugu.",
      plainTalk: "Određeni integral je alat za sabiranje beskonačno mnogo sitnih doprinosa: površina uskih traka daje površinu između krivih, zapremina tankih diskova daje zapreminu tela rotacije, a zbir sila na malim pomerajima daje izvršeni rad. Zato kod površine između grafika oduzimamo gornju funkciju od donje, kod rotacije oko x-ose množimo integral sa π i kvadriramo funkciju, a kod rada integralimo silu kao funkciju puta. Uvek prvo odredimo granice integracije i proverimo koja je funkcija iznad, odnosno koja sila deluje duž puta.",
      why: "Ove primene pokazuju zašto je integral koristan: njime se u fizici i tehnici računaju obimna i nepristupačna tela, deformacije opruga i utrošena energija.",
      uses: [
        "Računanje površine zemljišta između krivih granica",
        "Određivanje zapremine rezervoara i osnosimetričnih delova",
        "Izračunavanje rada potrebnog za sabijanje ili istezanje opruge",
      ],
      notes: [
        {
          title: "Površina između krivih",
          text: "Ako su f i g neprekidne na [a, b] i f(x) ≥ g(x) na tom segmentu, površina između njihovih grafika jednaka je integralu razlike f − g. Ako se grafovi seku, granice delimo na tačke preseka i na svakom delu uzimamo gornju minus donju funkciju.",
          formula: "P = ∫ₐᵇ (f(x) − g(x)) dx (f ≥ g) · P = ∫ₐᵇ |f(x) − g(x)| dx",
        },
        {
          title: "Zapremina tela rotacije",
          text: "Kada grafikon y = f(x) rotira oko x-ose na segmentu [a, b], telo možemo zamisliti kao niz tankih diskova poluprečnika f(x) i debljine dx. Zapremina jednog diska je πf(x)²dx, pa je ukupna zapremina integral tog izraza.",
          formula: "V = π∫ₐᵇ f(x)² dx (rotacija oko x-ose)",
        },
        {
          title: "Rad promenljive sile",
          text: "Ako sila F(x) deluje duž x-ose i menja se sa položajem, rad nije prosto F·s, već zbir malih radova F(x)dx. Zato je rad jednak određenom integralu sile od početnog do krajnjeg položaja, a jedinica je džul (J = N·m).",
          formula: "W = ∫ₐᵇ F(x) dx",
        },
        {
          title: "Opruga i Hukov zakon",
          text: "Za oprugu koja se isteže iz prirodne dužine sila je srazmerna istezanju: F(x) = kx, gde je k konstanta opruge u njutnima po metru. Rad potreban da se opruga istegne za s jednak je polovini proizvoda konstante i kvadrata istezanja.",
          formula: "W = ∫₀ˢ kx dx = [[k s²/2]]",
        },
        {
          title: "Površina ispod grafika",
          text: "Ako je f(x) ≥ 0 na [a, b], površina ispod grafika jednaka je integralu funkcije f. Kada je f(x) ≤ 0, integral je negativan, pa površinu dobijamo kao apsolutnu vrednost integrala ili integral funkcije −f.",
          formula: "P = ∫ₐᵇ f(x) dx (f ≥ 0) · P = −∫ₐᵇ f(x) dx (f ≤ 0)",
        },
      ],
      examples: [
        {
          problem: "Izračunaj površinu oblasti između grafika y = x² i y = x na segmentu [0, 1].",
          steps: [
            {
              work: "Na [0, 1] je x ≥ x², pa je gornja funkcija y = x, a donja y = x².",
              note: "Proveri: za x = 1/2 je 1/2 ≥ 1/4.",
            },
            {
              work: "P = ∫₀¹ (x − x²) dx = ([[x²/2]] − [[x³/3]])|₀¹.",
              note: "Gornja funkcija je x, a donja x², pa integralimo x − x².",
            },
            {
              work: "= ([[1/2]] − [[1/3]]) − 0 = [[1/6]].",
              note: "Površina je 1/6.",
            },
          ],
          answer: "1/6",
        },
        {
          problem: "Grafik y = x na segmentu [0, 2] rotira oko x-ose. Kolika je zapremina dobijenog tela?",
          steps: [
            {
              work: "Koristimo formulu V = π∫ₐᵇ f(x)² dx sa f(x) = x, a = 0, b = 2.",
              note: "Kod rotacije oko x-ose kvadriramo funkciju pod integralom.",
            },
            {
              work: "V = π∫₀² x² dx = π·[[x³/3]]|₀².",
              note: "f(x)² = x², pa je V = π∫₀² x² dx.",
            },
            {
              work: "= π·([[8/3]] − 0) = [[8π/3]].",
              note: "To je zapremina kupe poluprečnika 2 i visine 2: (1/3)π·2²·2 = 8π/3.",
            },
          ],
          answer: "8π/3",
        },
        {
          problem: "Opruga ima konstantu k = 200 N/m. Koliki rad je potreban da se istegne za 0,2 m od prirodne dužine?",
          steps: [
            {
              work: "Sila pri istezanju x je F(x) = kx = 200x njutna, a put ide od 0 do 0,2 m.",
              note: "Hukov zakon F = kx.",
            },
            {
              work: "W = ∫₀^{0,2} 200x dx = 200·[[x²/2]]|₀^{0,2} = 100·x²|₀^{0,2}.",
              note: "Integralimo silu F(x) = 200x; ∫200x dx = 100x².",
            },
            {
              work: "= 100·(0,2)² = 100·0,04 = 4 J.",
              note: "Uvrstimo granice 0 i 0,2 m i dobijemo 4 džula.",
            },
            {
              work: "Provera preko [[k s²/2]]: 200·0,04/2 = 4 J.",
              note: "Isti rezultat dobijamo i iz opšte formule W = k s²/2.",
            },
          ],
          answer: "4 J",
        },
      ],
      watchOut: [
        "Kod površine između krivih oduzmi donju funkciju od gornje; ako se grafovi seku unutar intervala, integral razdeli na delove i proveri koja je funkcija iznad.",
        "Kod zapremine rotacije kvadrira se cela funkcija f(x), a ne argument: za y = x + 1 to je (x + 1)², a ne x² + 1.",
        "Kod rada ne množi silu sa ukupnim putem ako se sila menja; integriši F(x) od početnog do krajnjeg položaja i pazi na jedinice (s u metrima, k u N/m).",
      ],
      keyPoints: [
        "Površina između krivih: P = ∫ₐᵇ (f − g) dx kada je f ≥ g, inače deli interval ili uzmi apsolutnu vrednost.",
        "Zapremina rotacije oko x-ose: V = π∫ₐᵇ f(x)² dx.",
        "Rad promenljive sile: W = ∫ₐᵇ F(x) dx, a za oprugu W = k s²/2.",
        "Površina ispod grafika je ∫ₐᵇ f dx za f ≥ 0, odnosno −∫ₐᵇ f dx za f ≤ 0.",
      ],
      quiz: [
        {
          prompt: "Kolika je površina oblasti između grafika y = x² i y = x na segmentu [0, 1]? Odgovor upiši kao nesvodljiv razlomak.",
          answer: "1/6",
          kind: "fraction",
          explanation: "Na [0, 1] je x ≥ x², pa je P = ∫₀¹ (x − x²) dx = (x²/2 − x³/3)|₀¹ = 1/2 − 1/3 = 1/6.",
          steps: [
            "Gornja funkcija je y = x, donja y = x² na [0, 1].",
            "P = ∫₀¹ (x − x²) dx = [x²/2 − x³/3]₀¹.",
            "P = 1/2 − 1/3 = 1/6.",
          ],
        },
        {
          prompt: "Kolika je zapremina tela koje nastaje rotacijom grafika y = x oko x-ose za x ∈ [0, 3]?",
          answer: "9π",
          options: ["27π", "9π/2", "9π", "3π"],
          explanation: "V = π∫₀³ x² dx = π·[x³/3]₀³ = π·27/3 = 9π.",
          steps: [
            "f(x) = x, pa je f(x)² = x².",
            "V = π∫₀³ x² dx = π·(27/3 − 0) = 9π.",
          ],
        },
        {
          prompt: "Opruga ima konstantu k = 100 N/m. Koliki je rad potreban da se istegne za 0,4 m od prirodne dužine? Upiši broj džula.",
          answer: "8",
          kind: "integer",
          explanation: "W = ∫₀^{0,4} 100x dx = 50x²|₀^{0,4} = 50·0,16 = 8 J. Isti rezultat daje i formula W = k s²/2.",
          steps: [
            "F(x) = 100x, W = ∫₀^{0,4} 100x dx.",
            "W = 50·(0,4)² = 50·0,16 = 8 J.",
          ],
        },
        {
          prompt: "Ako je f(x) ≥ g(x) na segmentu [a, b], koliko je površina između grafika funkcija f i g?",
          answer: "∫ₐᵇ (f(x) − g(x)) dx",
          options: [
            "∫ₐᵇ (g(x) − f(x)) dx",
            "π∫ₐᵇ (f(x) − g(x))² dx",
            "∫ₐᵇ f(x)g(x) dx",
            "∫ₐᵇ (f(x) − g(x)) dx",
          ],
          explanation: "Površina je integral razlike gornje i donje funkcije, dakle f − g, jer je f iznad g na celom segmentu.",
          steps: [
            "Gornja funkcija je f, a donja g.",
            "P = ∫ₐᵇ (f(x) − g(x)) dx.",
          ],
        },
        {
          prompt: "Koliki je broj k u zapremini V = kπ tela koje nastaje rotacijom grafika y = √x oko x-ose za x ∈ [0, 4]?",
          answer: "8",
          kind: "integer",
          explanation: "V = π∫₀⁴ (√x)² dx = π∫₀⁴ x dx = π·[x²/2]₀⁴ = π·8, pa je k = 8.",
          steps: [
            "(√x)² = x, pa je V = π∫₀⁴ x dx.",
            "V = π·[x²/2]₀⁴ = π·(16/2 − 0) = 8π.",
            "Dakle k = 8.",
          ],
        },
      ],
    },
    {
      slug: "osnovni-pojmovi-i-red-jednacine",
      unitId: "s4-diferencijalne-jednacine",
      title: "Osnovni pojmovi i red jednačine",
      summary: "Naučićeš šta je diferencijalna jednačina, kako se određuje njen red, čime se razlikuju opšte i partikularno rešenje i kako se rešenje proverava.",
      plainTalk: "Diferencijalna jednačina je jednačina u kojoj je nepoznata cela funkcija y(x), a ne samo broj: u njoj se pojavljuju y i njeni izvodi y′, y″, i tako dalje. Rešenje je svaka funkcija koja tu jednačinu pretvara u identitet, što znači da je zadovoljava za svako x iz posmatranog intervala. Najviši izvod koji se u jednačini pojavljuje zove se red jednačine, a opšte rešenje sadrži onoliko nezavisnih konstanti koliko red iznosi. Konkretne vrednosti tih konstanti određuju se iz početnih uslova, pa se tako dobija partikularno rešenje.",
      why: "Diferencijalne jednačine opisuju promene u prirodi i tehnici — hlađenje, raspad materije, kretanje i strujna kola — pa je razumevanje reda i rešenja prvi korak ka njihovoj primeni.",
      uses: [
        "Prepoznavanje tipa i reda jednačine na ispitu",
        "Postavljanje matematičkog modela fizičkog procesa",
        "Provera ispravnosti rešenja uvrštavanjem u jednačinu",
      ],
      notes: [
        {
          title: "Pojam diferencijalne jednačine",
          text: "Diferencijalna jednačina je jednačina koja povezuje nepoznatu funkciju y(x) i njene izvode. Rešenje na intervalu I je funkcija y(x) koja zamenom u jednačinu daje identitet za svako x iz I.",
          formula: "F(x, y, y′, y″, …) = 0",
        },
        {
          title: "Red diferencijalne jednačine",
          text: "Red diferencijalne jednačine je red najvišeg izvoda nepoznate funkcije koji se u njoj pojavljuje. Na primer, y′ + xy = 0 je prvog reda, a y″ + y = 0 drugog reda.",
          formula: "red = najveći k za koji se y⁽ᵏ⁾ pojavljuje u jednačini",
        },
        {
          title: "Opšte i partikularno rešenje",
          text: "Opšte rešenje sadrži onoliko nezavisnih proizvoljnih konstanti koliko je red jednačine i opisuje celu familiju rešenja. Partikularno rešenje dobijamo iz opšteg kada konstante odredimo iz zadatih početnih uslova.",
          formula: "red n → opšte rešenje ima n nezavisnih konstanti C₁, …, Cₙ",
        },
        {
          title: "Početni uslovi",
          text: "Početni uslov propisuje vrednost funkcije, a kod jednačina drugog reda i vrednost izvoda u izabranoj tački x₀. Zajedno sa diferencijalnom jednačinom on čini takozvani Košijev problem, koji najčešće ima jedinstveno rešenje.",
          formula: "y(x₀) = y₀; za red 2: y(x₀) = y₀ i y′(x₀) = y₁",
        },
        {
          title: "Provera rešenja",
          text: "Rešenje se uvek može proveriti tako što izračunamo potrebne izvode, zamenimo ih u jednačinu i sredimo obe strane. Ako dobijemo isti izraz sa leve i desne strane za svako x, funkcija je zaista rešenje; ako ne, negde je greška.",
          formula: "y = y(x) → zameni y, y′, y″ u jednačinu i dobij identitet",
        },
      ],
      examples: [
        {
          problem: "Odredi red diferencijalne jednačine x·y′ + y = x² i proveri da li je y = x²/3 njeno rešenje.",
          steps: [
            {
              work: "Najviši izvod koji se pojavljuje je y′, pa je jednačina prvog reda.",
              note: "Red određujemo po najvišem izvodu koji se u jednačini pojavljuje.",
            },
            {
              work: "Za y = [[x²/3]] je y′ = [[2x/3]].",
              note: "Izvod funkcije x²/3 je 2x/3.",
            },
            {
              work: "Zamenimo: x·[[2x/3]] + [[x²/3]] = [[2x²/3]] + [[x²/3]] = x².",
              note: "Dobili smo identitet za svako x.",
            },
            {
              work: "Dakle, y = [[x²/3]] jeste rešenje, a red jednačine je 1.",
              note: "Funkcija zadovoljava jednačinu, pa je zaista njeno rešenje.",
            },
          ],
          answer: "Red je 1; y = x²/3 jeste rešenje.",
        },
        {
          problem: "Nađi opšte rešenje jednačine y′ = 6x i partikularno rešenje za koje važi y(1) = 5.",
          steps: [
            {
              work: "Integralimo y′ = 6x: y = ∫6x dx = 3x² + C.",
              note: "Opšte rešenje ima jednu konstantu jer je red 1.",
            },
            {
              work: "Uvrstimo početni uslov y(1) = 5: 3·1² + C = 5.",
              note: "U opšte rešenje uvrstimo x = 1 i zahtevamo y = 5.",
            },
            {
              work: "3 + C = 5, pa je C = 2.",
              note: "Rešimo linearnu jednačinu po konstanti C.",
            },
            {
              work: "Partikularno rešenje je y = 3x² + 2. Provera: y′ = 6x i y(1) = 5.",
              note: "Dobijena funkcija zadovoljava i jednačinu i početni uslov.",
            },
          ],
          answer: "Opšte: y = 3x² + C; partikularno: y = 3x² + 2.",
        },
        {
          problem: "Pokaži da je svaka funkcija y = C₁ cos x + C₂ sin x rešenje jednačine y″ + y = 0.",
          steps: [
            {
              work: "Prvi izvod: y′ = −C₁ sin x + C₂ cos x.",
              note: "Prvi izvod računamo član po član, koristeći (sin x)′ = cos x i (cos x)′ = −sin x.",
            },
            {
              work: "Drugi izvod: y″ = −C₁ cos x − C₂ sin x.",
              note: "Izvod sin x je cos x, a izvod cos x je −sin x.",
            },
            {
              work: "Saberimo: y″ + y = (−C₁ cos x − C₂ sin x) + (C₁ cos x + C₂ sin x) = 0.",
              note: "Sabirci sa C₁ i C₂ se tačno poništavaju, pa je zbir nula.",
            },
            {
              work: "Dobijen je identitet za svako x, pa je rešenje tačno; opšte rešenje drugog reda ima dve konstante.",
              note: "C₁ i C₂ su nezavisne konstante.",
            },
          ],
          answer: "y″ + y = 0 za svako x, pa je y = C₁ cos x + C₂ sin x opšte rešenje.",
        },
      ],
      watchOut: [
        "Red jednačine nije najveći stepen nepoznate funkcije, već red najvišeg izvoda: y″ + (y′)³ = 0 je drugog reda, iako je izvod u trećem stepenu.",
        "Opšte rešenje jednačine prvog reda sadrži tačno jednu nezavisnu konstantu; ako ih ima više, verovatno je greška u integraciji ili je jednačina višeg reda.",
        "Kod provere rešenja moraš zameniti i y i sve izvode koji se pojavljuju u jednačini, a ne samo funkciju y.",
      ],
      keyPoints: [
        "Diferencijalna jednačina povezuje y(x) i njene izvode; rešenje je funkcija koja je zadovoljava.",
        "Red jednačine je red najvišeg izvoda u njoj.",
        "Opšte rešenje reda n ima n nezavisnih konstanti; partikularno se dobija iz početnih uslova.",
        "Rešenje proveravamo uvrštavanjem funkcije i njenih izvoda u jednačinu.",
      ],
      quiz: [
        {
          prompt: "Koliki je red diferencijalne jednačine y″ − 3y′ + 2y = 0?",
          answer: "2",
          options: ["1", "2", "3", "0"],
          explanation: "Najviši izvod koji se pojavljuje je y″ (drugi izvod), pa je jednačina drugog reda, bez obzira na ostale sabirke.",
          steps: [
            "Pronađi najviši izvod u jednačini: to je y″.",
            "y″ je izvod drugog reda, pa je red jednačine 2.",
          ],
        },
        {
          prompt: "Koliko nezavisnih proizvoljnih konstanti sadrži opšte rešenje diferencijalne jednačine trećeg reda?",
          answer: "3",
          kind: "integer",
          explanation: "Opšte rešenje jednačine reda n sadrži tačno n nezavisnih konstanti, pa za treći red ima 3 konstante.",
          steps: [
            "Red jednačine je 3.",
            "Broj nezavisnih konstanti u opštem rešenju jednak je redu, dakle 3.",
          ],
        },
        {
          prompt: "Koja funkcija je rešenje diferencijalne jednačine y′ = 2x?",
          answer: "y = x² + 3",
          options: ["y = x² + 3", "y = 2", "y = 2x²", "y = x² + x"],
          explanation: "Izvod funkcije x² + 3 je 2x, pa ona zadovoljava jednačinu. Ostale funkcije imaju izvode 0, 4x i 2x + 1.",
          steps: [
            "Diferenciraj ponuđene funkcije: (x² + 3)′ = 2x, (2)′ = 0, (2x²)′ = 4x, (x² + x)′ = 2x + 1.",
            "Samo x² + 3 ima izvod 2x, dakle ono je rešenje.",
          ],
        },
        {
          prompt: "Za jednačinu y′ = 4x opšte rešenje je y = 2x² + C. Ako je y(1) = 7, koliko je C?",
          answer: "5",
          kind: "integer",
          explanation: "Uvrstimo x = 1: y(1) = 2·1² + C = 2 + C = 7, pa je C = 5.",
          steps: [
            "Iz y(1) = 7 sledi 2·1² + C = 7.",
            "2 + C = 7, pa je C = 5.",
          ],
        },
        {
          prompt: "Šta je partikularno rešenje diferencijalne jednačine?",
          answer: "Rešenje dobijeno iz opšteg rešenja uz zadate početne uslove",
          options: [
            "Rešenje koje sadrži sve proizvoljne konstante",
            "Skup svih izvoda nepoznate funkcije",
            "Rešenje dobijeno iz opšteg rešenja uz zadate početne uslove",
            "Funkcija koja nije diferencijabilna",
          ],
          explanation: "Partikularno rešenje je jedna funkcija iz familije opštih rešenja, izabrana tako da zadovolji konkretne početne uslove.",
          steps: [
            "Opšte rešenje sadrži proizvoljne konstante.",
            "Kada konstante odredimo iz početnih uslova, dobijamo partikularno rešenje.",
          ],
        },
      ],
    },
    {
      slug: "jednacine-sa-razdvajanjem-promenljivih",
      unitId: "s4-diferencijalne-jednacine",
      title: "Jednačine sa razdvajanjem promenljivih",
      summary: "Naučićeš da prepoznaš i rešiš diferencijalne jednačine oblika y′ = f(x)·g(y) razdvajanjem promenljivih, uz početni uslov i proveru konstantnih rešenja.",
      plainTalk: "Kod razdvojivih jednačina desna strana se može napisati kao proizvod funkcije samo od x i funkcije samo od y. Tada sve što zavisi od y prebacimo na jednu stranu, a sve što zavisi od x na drugu, i integrišemo obe strane. Dobijeno rešenje je najčešće implicitno, pa ga sredimo i, ako je moguće, izrazimo y eksplicitno. Konstanta se određuje iz početnog uslova, a posebno treba proveriti slučajeve kada je g(y) = 0 jer deljenje tim izrazom tada nije dozvoljeno.",
      why: "Razdvajanje promenljivih rešava najvažnije modele rasta, raspada, hlađenja i kretanja, pa je osnovna tehnika u primenama diferencijalnih jednačina.",
      uses: [
        "Modeliranje eksponencijalnog rasta i radioaktivnog raspada",
        "Računanje koncentracije leka u krvi tokom vremena",
        "Zadaci sa prijemnih ispita sa diferencijalnim jednačinama",
      ],
      notes: [
        {
          title: "Oblik razdvojive jednačine",
          text: "Diferencijalna jednačina prvog reda je razdvojiva ako se može zapisati u obliku y′ = f(x)·g(y), gde je f funkcija samo od x, a g samo od y. Tada se promenljive mogu razdvojiti na dve strane jednakosti.",
          formula: "[[dy/dx]] = f(x)·g(y)",
        },
        {
          title: "Razdvajanje i integracija",
          text: "Podelimo jednačinu sa g(y) i pomnožimo sa dx, pa dobijamo dy/g(y) = f(x) dx. Integracijom obe strane dobijamo opšte rešenje u implicitnom obliku, sa jednom konstantom C.",
          formula: "∫[[dy/g(y)]] = ∫f(x) dx + C",
        },
        {
          title: "Konstantna rešenja",
          text: "Deljenje sa g(y) nije dozvoljeno kada je g(y) = 0. Zato unapred proverimo nule funkcije g: svaka konstantna funkcija y = y₀ za koju je g(y₀) = 0 takođe može biti rešenje i može se izgubiti u opštem rešenju.",
          formula: "g(y₀) = 0 → y = y₀ je konstantno rešenje",
        },
        {
          title: "Konstanta i početni uslov",
          text: "Konstantu integracije pišemo samo na jednoj strani i često je zgodno zapisati je kao ln|C| da bi se posle eksponenciranja dobio prost faktor C. Vrednost konstante određujemo iz početnog uslova y(x₀) = y₀.",
          formula: "ln|y| = F(x) + C → y = C₁·e^{F(x)} (C₁ ≠ 0)",
        },
        {
          title: "Eksplicitni oblik",
          text: "Kada je moguće, rešenje sredimo tako da y bude izražen preko x i da se vidi domen na kome je rešenje definisano. Provera se vrši uvrštavanjem y i y′ u polaznu jednačinu.",
          formula: "y = φ(x) → proveri y′ = f(x)·g(y(x))",
        },
      ],
      examples: [
        {
          problem: "Reši diferencijalnu jednačinu y′ = 2xy uz početni uslov y(0) = 3.",
          steps: [
            {
              work: "Razdvojimo: [[dy/y]] = 2x dx, za y ≠ 0.",
              note: "Konstantno rešenje y = 0 proveravamo posebno.",
            },
            {
              work: "Integralimo: ln|y| = x² + C.",
              note: "Integralimo obe strane: ∫dy/y = ln|y|, a ∫2x dx = x² + C.",
            },
            {
              work: "Eksponencirajmo: |y| = e^{x² + C} = e^C·e^{x²}, pa je y = K·e^{x²}, gde je K konstanta.",
              note: "Apsorbovali smo znak u konstantu K.",
            },
            {
              work: "Iz y(0) = 3 sledi K·e⁰ = 3, pa je K = 3 i y = 3e^{x²}.",
              note: "y = 0 je takođe rešenje (K = 0).",
            },
            {
              work: "Provera: y′ = 3·2x·e^{x²} = 2x·(3e^{x²}) = 2xy.",
              note: "Desna strana je 2x·y, pa se poklapa sa polaznom jednačinom.",
            },
          ],
          answer: "y = 3e^{x²}",
        },
        {
          problem: "Reši y′ = x/y za y > 0 uz uslov y(0) = 2.",
          steps: [
            {
              work: "Množimo sa y: y dy = x dx.",
              note: "Razdvojili smo promenljive.",
            },
            {
              work: "Integralimo: [[y²/2]] = [[x²/2]] + C, pa je y² = x² + C₁ (C₁ = 2C).",
              note: "Integralimo y dy i x dx, pa pomnožimo sa 2.",
            },
            {
              work: "Uvrstimo y(0) = 2: 2² = 0² + C₁ → C₁ = 4.",
              note: "Početni uslov uvrstimo u y² = x² + C₁.",
            },
            {
              work: "y² = x² + 4, pa je zbog y > 0 rešenje y = √(x² + 4).",
              note: "Koren uzimamo sa znakom plus jer je y > 0.",
            },
            {
              work: "Provera: y′ = [[x/√(x² + 4)]] = [[x/y]].",
              note: "Izvod smo dobili po pravilu za složenu funkciju.",
            },
          ],
          answer: "y = √(x² + 4)",
        },
        {
          problem: "Reši y′ = y² uz početni uslov y(0) = 1/2.",
          steps: [
            {
              work: "Za y ≠ 0 razdvojimo: [[dy/y²]] = dx, pa je −[[1/y]] = x + C.",
              note: "Konstantno rešenje y = 0 proveravamo na kraju: ono jeste rešenje.",
            },
            {
              work: "Sredimo: y = −[[1/x + C]].",
              note: "Rešimo jednačinu −1/y = x + C po y.",
            },
            {
              work: "Iz y(0) = 1/2 sledi −[[1/C]] = [[1/2]], pa je C = −2.",
              note: "Uvrstimo x = 0 i y = 1/2 u opšte rešenje.",
            },
            {
              work: "y = −[[1/x − 2]] = [[1/2 − x]], za x < 2. Provera: y′ = [[1/(2 − x)²]] = y².",
              note: "Sredimo razlomak i proverimo izvod rešenja.",
            },
          ],
          answer: "y = [[1/2 − x]] (x < 2), uz konstantno rešenje y = 0",
        },
      ],
      watchOut: [
        "Kada deliš jednačinu sa g(y), proveri da li je g(y) = 0 rešenje: kod y′ = y², y = 0 jeste rešenje, ali se ne dobija iz formule y = −1/(x + C).",
        "Kod razdvajanja dx i dy nisu obični razlomci koje možemo proizvoljno premeštati; ispravno je posmatrati ih kao diferencijale nastale iz dy = y′dx.",
        "Ne zaboravi konstantu integracije i pazi gde je rešenje definisano: kod y′ = y² sa y(0) = 1/2 rešenje y = 1/(2 − x) postoji samo za x < 2.",
      ],
      keyPoints: [
        "Razdvojiva jednačina ima oblik y′ = f(x)·g(y).",
        "Razdvajanje: dy/g(y) = f(x) dx, pa integralimo obe strane.",
        "Proveri konstantna rešenja g(y) = 0 koja se mogu izgubiti deljenjem.",
        "Konstantu određujemo iz početnog uslova y(x₀) = y₀, a rešenje proveravamo uvrštavanjem.",
      ],
      quiz: [
        {
          prompt: "Opšte rešenje jednačine y′ = 2xy je y = C·e^{x²}. Ako je y(0) = 5, koliko je C?",
          answer: "5",
          kind: "integer",
          explanation: "Uvrstimo x = 0: y(0) = C·e⁰ = C·1 = C, pa iz y(0) = 5 sledi C = 5.",
          steps: [
            "e⁰ = 1, pa je y(0) = C.",
            "Iz y(0) = 5 dobijamo C = 5.",
          ],
        },
        {
          prompt: "Koliko je opšte rešenje jednačine y′ = 3x²y?",
          answer: "y = C·e^{x³}",
          options: ["y = C·e^{3x²}", "y = C·e^{x³}", "y = C·e^{x²}", "y = x³ + C"],
          explanation: "Razdvajanjem dobijamo dy/y = 3x² dx, pa je ln|y| = x³ + C i y = C₁·e^{x³}. Zato je tačan oblik y = C·e^{x³}.",
          steps: [
            "dy/y = 3x² dx → ln|y| = x³ + C.",
            "Eksponenciranjem: y = C·e^{x³}.",
          ],
        },
        {
          prompt: "Rešenje jednačine y′ = x/y zadovoljava y(0) = 3 i y > 0. Koliko je y(4)?",
          answer: "5",
          kind: "integer",
          explanation: "Razdvajanjem y dy = x dx dobijamo y² = x² + C₁. Iz y(0) = 3 sledi C₁ = 9, pa je y² = x² + 9. Za x = 4 je y² = 25, a zbog y > 0 je y = 5.",
          steps: [
            "y dy = x dx → y²/2 = x²/2 + C → y² = x² + C₁.",
            "y(0) = 3 → C₁ = 9.",
            "x = 4 → y² = 16 + 9 = 25 → y = 5.",
          ],
        },
        {
          prompt: "Koja od navedenih diferencijalnih jednačina je razdvojiva?",
          answer: "y′ = x·cos y",
          options: ["y′ = x + y", "y′ = x² + y²", "y′ = sin(x + y)", "y′ = x·cos y"],
          explanation: "Razdvojiva jednačina ima oblik y′ = f(x)·g(y). Samo y′ = x·cos y je proizvod funkcije od x i funkcije od y; ostali izrazi mešaju x i y u zbiru.",
          steps: [
            "Traži proizvod f(x)·g(y).",
            "x·cos y je proizvod f(x) = x i g(y) = cos y, pa je jednačina razdvojiva.",
          ],
        },
        {
          prompt: "Reši y′ = y² uz uslov y(0) = 1/2. Koliko je y(1)?",
          answer: "1",
          kind: "integer",
          explanation: "Razdvajanjem dy/y² = dx dobijamo −1/y = x + C, pa je y = −1/(x + C). Iz y(0) = 1/2 sledi C = −2, pa je y = 1/(2 − x) i y(1) = 1/(2 − 1) = 1.",
          steps: [
            "−1/y = x + C → y = −1/(x + C).",
            "y(0) = 1/2 → −1/C = 1/2 → C = −2.",
            "y = 1/(2 − x) → y(1) = 1.",
          ],
        },
      ],
    },
    {
      slug: "linearna-diferencijalna-jednacina-prvog-reda",
      unitId: "s4-diferencijalne-jednacine",
      title: "Linearna diferencijalna jednačina prvog reda",
      summary: "Naučićeš oblik linearne jednačine prvog reda y′ + P(x)y = Q(x), rešenje homogene jednačine i metodu varijacije konstante, odnosno integracioni faktor.",
      plainTalk: "Linearna diferencijalna jednačina prvog reda ima nepoznatu funkciju y i njen izvod y′ samo u prvom stepenu, bez proizvoda y·y′. Ako je desna strana nula, jednačina je homogena i rešava se razdvajanjem promenljivih, a rešenje je uvek oblika konstanta puta eksponencijalna funkcija. Kada desna strana nije nula, koristimo varijaciju konstante: dozvolimo da konstanta postane funkcija C(x), ili ekvivalentno pomnožimo jednačinu integracionim faktorom μ(x), pa leva strana postane izvod proizvoda (μ·y)′. Na kraju iz početnog uslova odredimo vrednost konstante.",
      why: "Linearni modeli prvog reda opisuju strujna kola, hlađenje, mešavine i kretanje sa otporom, a metoda integracionog faktora je standardni alat u inženjerskoj matematici.",
      uses: [
        "Analiza RL i RC električnih kola u elektrotehnici",
        "Modeliranje hlađenja tela i mešanja rastvora",
        "Rešavanje zadataka sa linearnim jednačinama na prijemnom ispitu",
      ],
      notes: [
        {
          title: "Opšti oblik linearne jednačine",
          text: "Linearna diferencijalna jednačina prvog reda je jednačina oblika y′ + P(x)y = Q(x), gde su P i Q neprekidne funkcije na posmatranom intervalu. Nepoznata funkcija y i njen izvod y′ pojavljuju se linearno, bez stepena i proizvoda.",
          formula: "y′ + P(x)y = Q(x)",
        },
        {
          title: "Homogena jednačina",
          text: "Ako je Q(x) = 0, jednačina je homogena i razdvojiva: dy/y = −P(x) dx. Njeno opšte rešenje je proizvod konstante i eksponencijalne funkcije sa integralom koeficijenta P.",
          formula: "y′ + P(x)y = 0 → y = C·e^{−∫P(x)dx}",
        },
        {
          title: "Varijacija konstante",
          text: "Kod nehomogene jednačine tražimo rešenje u obliku y = C(x)·e^{−∫P dx}, gde je C(x) nepoznata funkcija. Uvrštavanjem u jednačinu dobijamo C′(x) = Q(x)e^{∫P dx}, pa je C određeno integralom.",
          formula: "y = e^{−∫P dx}(∫Q(x)e^{∫P dx} dx + C)",
        },
        {
          title: "Integracioni faktor",
          text: "Ako jednačinu pomnožimo funkcijom μ(x) = e^{∫P(x)dx}, leva strana postaje izvod proizvoda μ·y. Tada obe strane integralimo po x i dobijamo rešenje, što je često najbrži put do opšteg rešenja.",
          formula: "μ(x) = e^{∫P(x)dx} · (μ y)′ = μ Q → μ y = ∫μ Q dx + C",
        },
        {
          title: "Početni uslov i provera",
          text: "Opšte rešenje sadrži jednu konstantu C, koju određujemo iz početnog uslova y(x₀) = y₀. Rešenje proveravamo tako što izračunamo y′ i uvrštimo y i y′ u polaznu jednačinu.",
          formula: "y(x₀) = y₀ → C; provera: y′ + P(x)y = Q(x)",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu y′ + y = e^{2x} uz početni uslov y(0) = 1.",
          steps: [
            {
              work: "Integracioni faktor je μ(x) = e^{∫1 dx} = eˣ.",
              note: "P(x) = 1.",
            },
            {
              work: "Pomnožimo jednačinu sa eˣ: eˣy′ + eˣy = e^{3x}, odnosno (eˣy)′ = e^{3x}.",
              note: "Leva strana je izvod proizvoda (eˣy)′, a eˣ·e^{2x} = e^{3x}.",
            },
            {
              work: "Integralimo: eˣy = [[e^{3x}/3]] + C, pa je y = [[e^{2x}/3]] + C e^{−x}.",
              note: "Podelimo sa eˣ da izrazimo y.",
            },
            {
              work: "Iz y(0) = 1 sledi [[1/3]] + C = 1, pa je C = [[2/3]].",
              note: "Uvrstimo x = 0 i y = 1 da odredimo konstantu C.",
            },
            {
              work: "Provera: y′ = [[2e^{2x}/3]] − [[2e^{−x}/3]], a y′ + y = [[2e^{2x}/3]] + [[e^{2x}/3]] = e^{2x}.",
              note: "Izvod i zbir y′ + y daju tačno e^{2x}.",
            },
          ],
          answer: "y = [[e^{2x}/3]] + [[2/3]]e^{−x}",
        },
        {
          problem: "Nađi opšte rešenje jednačine y′ + y = x, a zatim partikularno rešenje za y(0) = 2.",
          steps: [
            {
              work: "Pomnožimo sa μ(x) = eˣ: (eˣy)′ = x eˣ.",
              note: "P(x) = 1, pa je μ = eˣ.",
            },
            {
              work: "Integral ∫x eˣ dx = x eˣ − eˣ + C = eˣ(x − 1) + C (parcijalna integracija).",
              note: "u = x, dv = eˣ dx.",
            },
            {
              work: "Sledi eˣy = eˣ(x − 1) + C, pa je y = x − 1 + C e^{−x}.",
              note: "Podelimo jednačinu sa eˣ; integral x eˣ dx rešili smo parcijalnom integracijom.",
            },
            {
              work: "Iz y(0) = 2 sledi 0 − 1 + C = 2, pa je C = 3.",
              note: "Uvrstimo x = 0 i y = 2 u opšte rešenje.",
            },
            {
              work: "y = x − 1 + 3e^{−x}. Provera: y′ = 1 − 3e^{−x}, y′ + y = x.",
              note: "Provera potvrđuje da je y′ + y = x.",
            },
          ],
          answer: "Opšte: y = x − 1 + C e^{−x}; partikularno: y = x − 1 + 3e^{−x}",
        },
        {
          problem: "Reši diferencijalnu jednačinu y′ − [[2/x]]·y = x za x > 0.",
          steps: [
            {
              work: "Ovo je linearna jednačina sa P(x) = −[[2/x]] i Q(x) = x.",
              note: "Jednačina je već u normalnom obliku y′ + P(x)y = Q(x).",
            },
            {
              work: "Integracioni faktor: μ(x) = e^{∫−2/x dx} = e^{−2 ln x} = x^{−2}.",
              note: "Za x > 0 je e^{−2 ln x} = x^{−2}.",
            },
            {
              work: "Pomnožimo sa x^{−2}: [[y′/x²]] − [[2y/x³]] = [[1/x]], odnosno ([[y/x²]])′ = [[1/x]].",
              note: "Leva strana je izvod od y/x², jer je (x^{−2}y)′ = x^{−2}y′ − 2x^{−3}y.",
            },
            {
              work: "Integralimo: [[y/x²]] = ln x + C, pa je y = x² ln x + C x².",
              note: "Pomnožimo sa x² da izrazimo y; ∫dx/x = ln x za x > 0.",
            },
            {
              work: "Provera: y′ = 2x ln x + x + 2Cx; y′ − [[2y/x]] = 2x ln x + x + 2Cx − 2x ln x − 2Cx = x.",
              note: "Izvod i uvrštavanje u jednačinu daju identitet x = x.",
            },
          ],
          answer: "y = x² ln x + C x² (x > 0)",
        },
      ],
      watchOut: [
        "Pre upotrebe integracionog faktora jednačina mora biti u normalnom obliku y′ + P(x)y = Q(x): koeficijent uz y′ mora biti 1, inače moraš podeliti celu jednačinu.",
        "Kod e^{∫P dx} nije potrebno pisati konstantu u eksponentu; ona samo množi integracioni faktor i ne utiče na rešenje, pa uzimamo najprostiji oblik.",
        "Integral ∫P(x)dx u eksponentu ne sme izgubiti predznak minus: za y′ − (2/x)y = x je P = −2/x, pa je μ = x^{−2}, a ne x².",
      ],
      keyPoints: [
        "Linearna jednačina prvog reda: y′ + P(x)y = Q(x).",
        "Homogena jednačina (Q = 0) ima rešenje y = C·e^{−∫P dx}.",
        "Integracioni faktor μ = e^{∫P dx} pretvara levu stranu u (μy)′.",
        "Opšte rešenje: y = e^{−∫P dx}(∫Q e^{∫P dx} dx + C), a C se određuje iz početnog uslova.",
      ],
      quiz: [
        {
          prompt: "Koji je integracioni faktor za jednačinu y′ + 2y = eˣ?",
          answer: "e^{2x}",
          options: ["eˣ", "e^{−2x}", "e^{2x}", "2x"],
          explanation: "P(x) = 2, pa je μ(x) = e^{∫2 dx} = e^{2x}. Množenjem sa e^{2x} leva strana postaje (e^{2x}y)′.",
          steps: [
            "Pročitaj P(x) = 2 iz oblika y′ + P y = Q.",
            "μ(x) = e^{∫2 dx} = e^{2x}.",
          ],
        },
        {
          prompt: "Za jednačinu y′ + y = x opšte rešenje je y = x − 1 + C·e^{−x}. Ako je y(0) = 4, koliko je C?",
          answer: "5",
          kind: "integer",
          explanation: "Uvrstimo x = 0: y(0) = 0 − 1 + C·e⁰ = −1 + C = 4, pa je C = 5.",
          steps: [
            "y(0) = −1 + C jer je e⁰ = 1.",
            "−1 + C = 4, pa je C = 5.",
          ],
        },
        {
          prompt: "Koliko je opšte rešenje homogene jednačine y′ − y = 0?",
          answer: "y = C·eˣ",
          options: ["y = C·e^{−x}", "y = C·eˣ", "y = C·x", "y = C + x"],
          explanation: "Razdvajanjem dy/y = dx dobijamo ln|y| = x + C, pa je y = C₁·eˣ. Provera: (eˣ)′ = eˣ.",
          steps: [
            "y′ = y → dy/y = dx.",
            "ln|y| = x + C → y = C·eˣ.",
          ],
        },
        {
          prompt: "Kojim oblikom se traži rešenje metodom varijacije konstante za jednačinu y′ + P(x)y = Q(x)?",
          answer: "y = C(x)·e^{−∫P(x)dx}",
          options: [
            "y = C(x)·e^{−∫P(x)dx}",
            "y = C·x·P(x)",
            "y = C(x)·Q(x)",
            "y = C·e^{∫Q(x)dx}",
          ],
          explanation: "Varijacija konstante polazi od rešenja homogene jednačine y = C·e^{−∫P dx} i dozvoljava da konstanta C postane funkcija C(x).",
          steps: [
            "Homogena jednačina ima rešenje y = C·e^{−∫P dx}.",
            "U varijaciji konstante C zamenjujemo funkcijom C(x).",
          ],
        },
        {
          prompt: "Reši jednačinu y′ + y = 2 uz početni uslov y(0) = 0. Koliko je y(ln 2)?",
          answer: "1",
          kind: "integer",
          explanation: "Rešenje je y = 2 + C·e^{−x}; iz y(0) = 0 sledi C = −2, pa je y = 2(1 − e^{−x}). Tada je y(ln 2) = 2(1 − e^{−ln 2}) = 2(1 − 1/2) = 1.",
          steps: [
            "y′ = 2 − y → y = 2 + C·e^{−x}.",
            "y(0) = 0 → 2 + C = 0 → C = −2.",
            "y(ln 2) = 2(1 − e^{−ln 2}) = 2(1 − 1/2) = 1.",
          ],
        },
      ],
    },
    {
      slug: "primene-u-fizici-i-tehnici",
      unitId: "s4-diferencijalne-jednacine",
      title: "Primene u fizici i tehnici",
      summary: "Primenićeš diferencijalne jednačine na eksponencijalni rast i raspad, poluvreme, Njutnov zakon hlađenja, kretanje sa otporom sredine i jednostavna električna kola.",
      plainTalk: "Mnogi fizički zakoni govore kako se veličina menja u kratkom vremenskom intervalu, pa se prirodno zapisuju kao diferencijalne jednačine. Ako je brzina promene srazmerna samoj veličini, dobijamo eksponencijalni rast ili opadanje sa rešenjem y = y₀e^{kt}; tako se ponašaju radioaktivni raspad, broj bakterija i pražnjenje kondenzatora. Kada promenu usporava okolina, kao kod hlađenja ili sile otpora, jednačina ima dodatni član ravnoteže pa rešenje teži graničnoj vrednosti. Zadatak se uvek rešava u tri koraka: postavi model, reši jednačinu i odredi konstantu iz početnog uslova.",
      why: "Ovo je mesto gde diferencijalne jednačine postaju konkretne: njima inženjeri predviđaju hlađenje, dozu terapije, brzinu padobranca i ponašanje strujnih kola.",
      uses: [
        "Računanje poluvremena radioaktivnog izotopa u nuklearnoj fizici",
        "Predviđanje hlađenja tela i zagrevanja prostorije",
        "Modeliranje brzine tela koje pada kroz vazduh sa otporom",
      ],
      notes: [
        {
          title: "Eksponencijalni rast i opadanje",
          text: "Ako je brzina promene veličine y srazmerna trenutnoj vrednosti te veličine, važi y′ = ky. Tada je opšte rešenje y(t) = y₀e^{kt}, gde je y₀ = y(0); za k > 0 veličina raste, a za k < 0 opada.",
          formula: "y′ = ky → y(t) = y(0)·e^{kt}",
        },
        {
          title: "Poluvreme raspada",
          text: "Kod radioaktivnog raspada količina izotopa opada po zakonu N(t) = N₀e^{−λt}, gde je λ konstanta raspada. Poluvreme T₁/₂ je vreme za koje se količina smanji na polovinu, pa iz N(T₁/₂) = N₀/2 sledi λT₁/₂ = ln 2.",
          formula: "T₁/₂ = [[ln 2/λ]] · N(t) = N₀·2^{−t/T₁/₂}",
        },
        {
          title: "Njutnov zakon hlađenja",
          text: "Brzina hlađenja tela srazmerna je razlici njegove temperature T i temperature okoline T₀. Rešenje pokazuje da razlika T − T₀ opada eksponencijalno, pa se telo asimptotski približava temperaturi okoline.",
          formula: "T′ = −k(T − T₀) → T(t) = T₀ + (T(0) − T₀)·e^{−kt}",
        },
        {
          title: "Kretanje sa otporom sredine",
          text: "Za telo mase m koje pada pod silom teže mg, a na koje deluje sila otpora srazmerna brzini −kv, drugi Njutnov zakon daje m·v′ = mg − kv. Rešenje kreće iz mirovanja i asimptotski teži graničnoj brzini mg/k, jer otpor raste sa brzinom.",
          formula: "m·[[dv/dt]] = mg − kv → v(t) = [[mg/k]](1 − e^{−kt/m})",
        },
        {
          title: "Električno kolo RL",
          text: "U kolu sa otpornikom R i kalemom induktivnosti L, pri konstantnom naponu E, jačina struje I zadovoljava linearnu jednačinu prvog reda. Ako je struja na početku nula, ona raste ka stacionarnoj vrednosti E/R, a brzina rasta zavisi od odnosa R/L.",
          formula: "L·[[dI/dt]] + RI = E → I(t) = [[E/R]](1 − e^{−Rt/L})",
        },
      ],
      examples: [
        {
          problem: "Radioaktivni uzorak ima početnu masu 80 g i poluvreme 10 dana. Koliko grama uzorka ostane posle 30 dana?",
          steps: [
            {
              work: "Zakon raspada: N(t) = N₀·2^{−t/T}, gde je N₀ = 80 g i T = 10 dana.",
              note: "Ili N(t) = N₀e^{−λt} sa λ = ln 2/T.",
            },
            {
              work: "Posle 30 dana protekla su 30 : 10 = 3 poluvremena.",
              note: "Broj poluvremena je odnos proteklog vremena i poluvremena.",
            },
            {
              work: "N(30) = 80·2^{−3} = 80·[[1/8]] = 10 g.",
              note: "Posle tri poluvremena ostaje 1/8 početne mase.",
            },
            {
              work: "Provera preko λ: N(30) = 80·e^{−30·ln 2/10} = 80·e^{−3 ln 2} = 80/8 = 10 g.",
              note: "Isti rezultat dobijamo i preko eksponencijalnog zakona sa λ.",
            },
          ],
          answer: "10 g",
        },
        {
          problem: "Telo temperature 90 °C nalazi se u prostoriji temperature 20 °C. Posle 10 minuta temperatura tela je 60 °C. Nađi konstantu hlađenja k i napiši zakon hlađenja T(t).",
          steps: [
            {
              work: "Zakon: T(t) = T₀ + (T(0) − T₀)e^{−kt} = 20 + 70e^{−kt}.",
              note: "Početna razlika temperatura je 90 − 20 = 70 °C.",
            },
            {
              work: "Iz T(10) = 60 sledi 20 + 70e^{−10k} = 60, pa je 70e^{−10k} = 40.",
              note: "Uvrstimo T(10) = 60 °C u zakon hlađenja.",
            },
            {
              work: "e^{−10k} = [[40/70]] = [[4/7]], pa je −10k = ln [[4/7]] = −ln [[7/4]].",
              note: "Podelimo sa 70 i primenimo ln na obe strane.",
            },
            {
              work: "k = [[1/10]] ln [[7/4]] ≈ 0,0560 min^{−1}.",
              note: "ln(7/4) ≈ 0,5596.",
            },
            {
              work: "Zakon hlađenja: T(t) = 20 + 70e^{−0,056t} °C (t u minutima).",
              note: "Zakon hlađenja zapisujemo sa izračunatom konstantom k.",
            },
          ],
          answer: "k = (1/10)ln(7/4) ≈ 0,056 min^{−1}; T(t) = 20 + 70e^{−0,056t} °C",
        },
        {
          problem: "Telo mase 2 kg pada iz mirovanja. Sila otpora vazduha je F = 4v, a ubrzanje slobodnog pada g = 10 m/s². Nađi v(t) i graničnu brzinu.",
          steps: [
            {
              work: "Drugi Njutnov zakon: m·v′ = mg − kv, odnosno 2v′ = 20 − 4v.",
              note: "Sila otpora je kv = 4v, a sila teže mg = 20 N.",
            },
            {
              work: "Podelimo sa 2: v′ = 10 − 2v = −2(v − 5).",
              note: "Ovo je linearna jednačina sa konstantnim koeficijentima.",
            },
            {
              work: "Rešenje: v − 5 = C·e^{−2t}, pa je v(t) = 5 + C·e^{−2t}.",
              note: "Rešavamo linearnu jednačinu v′ = −2(v − 5).",
            },
            {
              work: "Iz v(0) = 0 sledi 5 + C = 0, pa je C = −5 i v(t) = 5(1 − e^{−2t}) m/s.",
              note: "Početni uslov je v(0) = 0 jer telo počinje iz mirovanja.",
            },
            {
              work: "Kada t → ∞, e^{−2t} → 0, pa granična brzina iznosi v_max = 5 m/s = mg/k.",
              note: "Granična brzina je ravnotežna vrednost mg/k = 20/4 = 5 m/s.",
            },
          ],
          answer: "v(t) = 5(1 − e^{−2t}) m/s; granična brzina 5 m/s",
        },
      ],
      watchOut: [
        "Kod poluvremena ne računaj da se masa smanji na nulu: posle svakog poluvremena ostaje polovina prethodne količine, pa posle 30 dana sa poluvremenom 10 dana ostaje 1/8 početne mase, a ne nula.",
        "U zakonu hlađenja temperatura okoline T₀ je ravnotežna vrednost: ako je T(0) = 90 °C i T₀ = 20 °C, početna razlika je 70 °C, pa je T(t) = 20 + 70e^{−kt}, a ne 90e^{−kt}.",
        "Jedinice moraju biti usaglašene: vreme u zakonu raspada mora biti u istim jedinicama kao poluvreme, a kod kretanja masa u kilogramima, sila u njutnima i brzina u metrima po sekundi.",
      ],
      keyPoints: [
        "y′ = ky → y = y₀e^{kt}; za radioaktivni raspad N = N₀e^{−λt} i T₁/₂ = ln 2/λ.",
        "Njutnovo hlađenje: T′ = −k(T − T₀) → T(t) = T₀ + (T(0) − T₀)e^{−kt}.",
        "Kretanje sa otporom: m v′ = mg − kv → v(t) = (mg/k)(1 − e^{−kt/m}), granična brzina mg/k.",
        "U kolu RL: L I′ + RI = E → I(t) = (E/R)(1 − e^{−Rt/L}).",
      ],
      quiz: [
        {
          prompt: "Radioaktivni izotop ima poluvreme 5 godina. Koliko grama ostane od 40 g uzorka posle 15 godina?",
          answer: "5",
          kind: "integer",
          explanation: "Protekla su 15 : 5 = 3 poluvremena, pa ostaje 40·(1/2)³ = 40/8 = 5 g.",
          steps: [
            "Broj poluvremena: 15/5 = 3.",
            "Masa: 40·(1/2)³ = 40/8 = 5 g.",
          ],
        },
        {
          prompt: "Koliko je opšte rešenje jednačine y′ = ky za k > 0?",
          answer: "y = C·e^{kt}",
          options: ["y = C·e^{−kt}", "y = C + kt", "y = C·tᵏ", "y = C·e^{kt}"],
          explanation: "Razdvajanjem dy/y = k dt dobijamo ln|y| = kt + C, pa je y = C₁e^{kt}; za k > 0 funkcija raste.",
          steps: [
            "dy/y = k dt → ln|y| = kt + C.",
            "Eksponenciranjem: y = C·e^{kt}.",
          ],
        },
        {
          prompt: "Radioaktivni uzorak mase 60 g opadne na 15 g za 20 godina. Koliko je poluvreme u godinama?",
          answer: "10",
          kind: "integer",
          explanation: "Iz 60·e^{−20λ} = 15 sledi e^{−20λ} = 1/4, pa je 20λ = ln 4 = 2 ln 2, odnosno λ = (ln 2)/10. Poluvreme je T₁/₂ = ln 2/λ = 10 godina.",
          steps: [
            "60 → 30 → 15 su dva poluvremena.",
            "Dva poluvremena traju 20 godina, pa je poluvreme 10 godina.",
            "Provera: 60·2^{−20/10} = 60·1/4 = 15 g.",
          ],
        },
        {
          prompt: "Telo temperature 100 °C hladi se u prostoriji temperature 25 °C po zakonu T(t) = 25 + 75e^{−kt}. Ako je posle 10 minuta T = 60 °C, koliko je e^{−10k}?",
          answer: "7/15",
          options: ["5/7", "7/15", "7/10", "3/5"],
          explanation: "Iz 60 = 25 + 75e^{−10k} sledi 75e^{−10k} = 35, pa je e^{−10k} = 35/75 = 7/15.",
          steps: [
            "Uvrsti T(10) = 60: 60 = 25 + 75e^{−10k}.",
            "Oduzmi 25: 35 = 75e^{−10k}.",
            "Podeli sa 75: e^{−10k} = 35/75 = 7/15.",
          ],
        },
        {
          prompt: "Brzina tela koje pada sa otporom data je sa v(t) = 5(1 − e^{−2t}) m/s. Koliko je v u m/s u trenutku t = (ln 2)/2 s? Upiši decimalni broj.",
          answer: "2.5",
          kind: "decimal",
          explanation: "e^{−2t} = e^{−2·(ln 2)/2} = e^{−ln 2} = 1/2, pa je v = 5(1 − 1/2) = 5/2 = 2.5 m/s.",
          steps: [
            "Izračunaj eksponent: −2t = −ln 2.",
            "e^{−ln 2} = 1/2.",
            "v = 5(1 − 1/2) = 2.5 m/s.",
          ],
        },
      ],
    },
    {
      slug: "matrice-i-operacije-sa-matricama",
      unitId: "s4-matrice",
      title: "Matrice i operacije sa matricama",
      summary: "Naučićeš šta je matrica i njen tip, kako se sabiraju i množe skalarom, kako se množe dve matrice i transponuju i zašto množenje matrica nije komutativno.",
      plainTalk: "Matrica je pravougaona tabela brojeva raspoređenih u vrste i kolone; tip m×n kaže da ima m vrsta i n kolona, a element aᵢⱼ stoji u i-toj vrsti i j-toj koloni. Sabiranje i množenje skalarom radimo element po element, ali množenje dve matrice je posebna operacija: element cᵢⱼ nastaje kao skalarni proizvod i-te vrste prve matrice i j-te kolone druge. Zato se mogu množiti samo matrice kod kojih se broj kolona prve poklapa sa brojem vrsta druge, a rezultat je tipa m×n. Množenje matrica u opštem slučaju nije komutativno, pa redosled faktora menja rezultat.",
      why: "Matrice su jezik sistema linearnih jednačina, transformacija ravnih i prostornih objekata, računarske grafike i obrade podataka, pa je sigurno baratanje njima neophodno za FTN i PMF.",
      uses: [
        "Rešavanje sistema linearnih jednačina zapisivanjem u matričnom obliku",
        "Transformacije i rotacije slika u računarskoj grafici",
        "Zadaci sa prijemnih ispita sa matricama i operacijama",
      ],
      notes: [
        {
          title: "Pojam i tip matrice",
          text: "Matrica tipa m×n je pravougaona tabela od m vrsta i n kolona čiji su elementi realni brojevi. Element aᵢⱼ nalazi se u i-toj vrsti i j-toj koloni; kvadratna matrica ima m = n, a jedinična matrica I ima jedinice na glavnoj dijagonali i nule van nje.",
          formula: "A = (aᵢⱼ), i = 1, …, m; j = 1, …, n · I = diag(1, 1, …, 1)",
        },
        {
          title: "Sabiranje i množenje skalarom",
          text: "Sabirati možemo samo matrice istog tipa, i to element po element. Množenje skalarom λ svaki element matrice množi tim brojem; ove operacije su komutativne i asocijativne kao kod brojeva.",
          formula: "(A + B)ᵢⱼ = aᵢⱼ + bᵢⱼ · (λA)ᵢⱼ = λ·aᵢⱼ",
        },
        {
          title: "Množenje matrica",
          text: "Proizvod AB definisan je kada je A tipa m×k, a B tipa k×n; tada je AB tipa m×n. Element cᵢⱼ dobijamo tako što pomnožimo i-tu vrstu matrice A sa j-tom kolonom matrice B i saberemo proizvode odgovarajućih elemenata.",
          formula: "cᵢⱼ = aᵢ₁b₁ⱼ + aᵢ₂b₂ⱼ + … + aᵢₖbₖⱼ",
        },
        {
          title: "Transponovanje",
          text: "Transponovana matrica Aᵀ nastaje zamenom vrsta i kolona: element na mestu (i, j) postaje element na mestu (j, i). Transponovanje menja tip matrice, a proizvod se transponuje tako što se promeni redosled faktora.",
          formula: "(Aᵀ)ᵢⱼ = aⱼᵢ · (AB)ᵀ = BᵀAᵀ",
        },
        {
          title: "Osobine množenja",
          text: "Množenje matrica je asocijativno i distributivno u odnosu na sabiranje, ali nije komutativno. Pored toga, iz AB = 0 ne sledi da je A = 0 ili B = 0, pa matrice mogu biti delioci nule.",
          formula: "(AB)C = A(BC) · A(B + C) = AB + AC · AB ≠ BA u opštem slučaju",
        },
      ],
      examples: [
        {
          problem: "Date su matrice A = [2, −1; 3, 0] i B = [1, 4; −2, 5]. Izračunaj A + 2B.",
          steps: [
            {
              work: "Pomnožimo B skalarom 2: 2B = [2, 8; −4, 10].",
              note: "Skalar 2 množi svaki element matrice B.",
            },
            {
              work: "Saberimo element po element: A + 2B = [2 + 2, −1 + 8; 3 + (−4), 0 + 10].",
              note: "Matrice sabiramo element po element.",
            },
            {
              work: "Dobijamo A + 2B = [4, 7; −1, 10].",
              note: "Rezultat je matrica istog tipa 2×2.",
            },
          ],
          answer: "[4, 7; −1, 10]",
        },
        {
          problem: "Za matrice A = [2, −1; 3, 0] i B = [1, 4; −2, 5] izračunaj AB i BA. Da li je množenje komutativno?",
          steps: [
            {
              work: "Element (1, 1) matrice AB: 2·1 + (−1)·(−2) = 2 + 2 = 4.",
              note: "Element (1, 1) je skalarni proizvod prve vrste A i prve kolone B.",
            },
            {
              work: "Element (1, 2): 2·4 + (−1)·5 = 8 − 5 = 3; element (2, 1): 3·1 + 0·(−2) = 3; element (2, 2): 3·4 + 0·5 = 12.",
              note: "Na isti način računamo preostala tri elementa matrice AB.",
            },
            {
              work: "Dakle AB = [4, 3; 3, 12].",
              note: "Prva vrsta A puta prva kolona B daje element (1, 1).",
            },
            {
              work: "Slično, BA = [14, −1; 11, 2]. Pošto je AB ≠ BA, množenje matrica nije komutativno.",
              note: "Proizvodi AB i BA su različiti, pa množenje nije komutativno.",
            },
          ],
          answer: "AB = [4, 3; 3, 12], BA = [14, −1; 11, 2]; AB ≠ BA",
        },
        {
          problem: "Matrica A je tipa 3×2: A = [1, 2; 0, −1; 3, 1]. Nađi Aᵀ i AᵀA.",
          steps: [
            {
              work: "Transponovanjem vrste postaju kolone: Aᵀ = [1, 0, 3; 2, −1, 1], tipa 2×3.",
              note: "Vrste matrice A postaju kolone matrice Aᵀ.",
            },
            {
              work: "AᵀA je tipa 2×2; element (1, 1) je skalarni proizvod prve vrste Aᵀ i prve kolone A: 1·1 + 0·0 + 3·3 = 10.",
              note: "Množimo prvu vrstu Aᵀ sa prvom kolonom A.",
            },
            {
              work: "Element (1, 2): 1·2 + 0·(−1) + 3·1 = 5; element (2, 1) je isti 5; element (2, 2): 2·2 + (−1)² + 1·1 = 6.",
              note: "Preostale elemente dobijamo skalarnim proizvodima odgovarajućih vrsta i kolona.",
            },
            {
              work: "AᵀA = [10, 5; 5, 6].",
              note: "Proizvod AᵀA uvek je kvadratna i simetrična matrica.",
            },
          ],
          answer: "Aᵀ = [1, 0, 3; 2, −1, 1], AᵀA = [10, 5; 5, 6]",
        },
      ],
      watchOut: [
        "Da bi proizvod AB bio definisan, broj kolona matrice A mora biti jednak broju vrsta matrice B; redosled i tip rezultata proveri pre računanja.",
        "Element cᵢⱼ nije proizvod elemenata na istim pozicijama aᵢⱼbᵢⱼ, već skalarni proizvod i-te vrste i j-te kolone — tu se najčešće pravi greška.",
        "Množenje matrica nije komutativno: AB i BA najčešće nisu jednaki, a nekada jedan od ta dva proizvoda nije ni definisan.",
      ],
      keyPoints: [
        "Matrica tipa m×n ima m vrsta i n kolona; element aᵢⱼ stoji u i-toj vrsti i j-toj koloni.",
        "Sabiranje i množenje skalarom rade se element po element, samo za iste tipove.",
        "AB je definisan za A tipa m×k i B tipa k×n, a tada je AB tipa m×n.",
        "Transponovanje: (Aᵀ)ᵢⱼ = aⱼᵢ; u opštem slučaju AB ≠ BA.",
      ],
      quiz: [
        {
          prompt: "Matrice su A = [1, 2; 3, 4] i B = [0, −1; 2, 1]. Koliki je element u drugoj vrsti i prvoj koloni matrice A + 2B?",
          answer: "7",
          kind: "integer",
          explanation: "2B = [0, −2; 4, 2], pa je A + 2B = [1, 0; 7, 6]. Element u drugoj vrsti i prvoj koloni je 3 + 4 = 7.",
          steps: [
            "Pomnoži B sa 2: 2B = [0, −2; 4, 2].",
            "Saberi sa A: element (2, 1) je 3 + 4 = 7.",
          ],
        },
        {
          prompt: "Za matrice A tipa 2×3 i B tipa 3×4, kog je tipa proizvod AB?",
          answer: "2×4",
          options: ["3×3", "2×4", "4×2", "2×3"],
          explanation: "A ima 2 vrste i 3 kolone, B ima 3 vrste i 4 kolone. Unutrašnje dimenzije se poklapaju (3 = 3), a spoljašnje daju tip 2×4.",
          steps: [
            "Unutrašnje dimenzije: 3 i 3 — poklapaju se, pa je proizvod definisan.",
            "Spoljašnje dimenzije: 2 vrste i 4 kolone, pa je AB tipa 2×4.",
          ],
        },
        {
          prompt: "A = [2, 1; −1, 3], B = [1, 0; 2, −1]. Koliki je element u drugoj vrsti i drugoj koloni matrice AB?",
          answer: "-3",
          kind: "integer",
          explanation: "Element (2, 2) je skalarni proizvod druge vrste A (−1, 3) i druge kolone B (0, −1): (−1)·0 + 3·(−1) = −3.",
          steps: [
            "Uzmi drugu vrstu A: (−1, 3).",
            "Uzmi drugu kolonu B: (0, −1).",
            "Skalarni proizvod: (−1)·0 + 3·(−1) = −3.",
          ],
        },
        {
          prompt: "Koliko je Aᵀ za matricu A = [1, −2; 3, 0]?",
          answer: "[1, 3; −2, 0]",
          options: ["[1, −2; 3, 0]", "[3, 0; 1, −2]", "[−1, 2; −3, 0]", "[1, 3; −2, 0]"],
          explanation: "Transponovanjem vrste [1, −2] i [3, 0] postaju kolone, pa je Aᵀ = [1, 3; −2, 0].",
          steps: [
            "Prva vrsta A postaje prva kolona Aᵀ: (1, 3).",
            "Druga vrsta A postaje druga kolona Aᵀ: (−2, 0).",
          ],
        },
        {
          prompt: "Šta važi za množenje matrica u opštem slučaju?",
          answer: "AB ≠ BA, odnosno množenje nije komutativno",
          options: [
            "AB = BA za svake dve matrice istog tipa",
            "Svake dve matrice mogu se pomnožiti",
            "AB ≠ BA, odnosno množenje nije komutativno",
            "AB uvek ima isti tip kao matrica A",
          ],
          explanation: "Množenje matrica nije komutativno: za mnoge matrice je AB ≠ BA, a proizvod je definisan samo kada se poklope unutrašnje dimenzije.",
          steps: [
            "Uzmi A = [1, 2; 3, 4] i B = [0, 1; 1, 0]: AB = [2, 1; 4, 3], a BA = [3, 4; 1, 2].",
            "Pošto je AB ≠ BA, u opštem slučaju množenje matrica nije komutativno.",
          ],
        },
      ],
    },
    {
      slug: "determinante-i-inverzna-matrica",
      unitId: "s4-matrice",
      title: "Determinante i inverzna matrica",
      summary: "Naučićeš kako se računa determinanta 2×2 i 3×3, koje su njene osobine, kada matrica ima inverznu i kako se nalazi inverzna matrica i rešava matrična jednačina.",
      plainTalk: "Determinanta je broj pridružen kvadratnoj matrici koji nam govori da li je matrica invertibilna i kako ona menja površine i zapremine. Za matricu 2×2 determinanta je razlika unakrsnih proizvoda ad − bc, a za 3×3 računamo je Sarusovim pravilom ili razvijanjem po vrsti ili koloni. Ako je determinanta različita od nule, matrica ima inverznu A⁻¹ koja zadovoljava A·A⁻¹ = A⁻¹·A = I; za 2×2 inverznu pišemo odmah po formuli, a kod većih koristimo kofaktore ili Gausov postupak. Ako je determinanta nula, matrica je singularna i inverzna matrica ne postoji, a sistemi koje ona opisuje nemaju jedinstveno rešenje.",
      why: "Determinante i inverzne matrice rešavaju sisteme jednačina, opisuju transformacije prostora i koriste se u statici, elektrotehnici i računarskoj grafici.",
      uses: [
        "Rešavanje matričnih jednačina oblika A·X = B",
        "Ispitivanje kada sistem linearnih jednačina ima jedinstveno rešenje",
        "Računanje površina i zapremina posle linearnih transformacija",
      ],
      notes: [
        {
          title: "Determinanta 2×2",
          text: "Kvadratnoj matrici reda 2 pridružujemo determinantu koja je jednaka razlici proizvoda elemenata na glavnoj i sporednoj dijagonali. Ako je determinanta različita od nule, matrica je nesingularna, a ako je nula, matrica je singularna.",
          formula: "det[a, b; c, d] = ad − bc",
        },
        {
          title: "Determinanta 3×3",
          text: "Determinanta reda 3 računa se Sarusovim pravilom, dodavanjem prve dve kolone, ili razvijanjem po bilo kojoj vrsti ili koloni pomoću kofaktora. Kofaktor Cᵢⱼ jednak je minoru Mᵢⱼ pomnoženom sa (−1)ⁱ⁺ʲ.",
          formula: "det A = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃ · Cᵢⱼ = (−1)ⁱ⁺ʲMᵢⱼ",
        },
        {
          title: "Osobine determinante",
          text: "Determinanta proizvoda matrica jednaka je proizvodu determinanti, a transponovanje ne menja determinantu. Ako matrica ima vrstu ili kolonu nula, ili su dve vrste jednake, njena determinanta je nula.",
          formula: "det(AB) = det A · det B · det Aᵀ = det A · det A⁻¹ = [[1/det A]]",
        },
        {
          title: "Inverzna matrica 2×2",
          text: "Inverzna matrica A⁻¹ postoji ako i samo ako je det A ≠ 0. Za matricu reda 2 dovoljno je zameniti mesta dijagonalnim elementima, promeniti znak van-dijagonalnim i podeliti determinantom.",
          formula: "A = [a, b; c, d] → A⁻¹ = [[1/(ad − bc)]]·[d, −b; −c, a] (ad − bc ≠ 0)",
        },
        {
          title: "Inverzna matrica preko kofaktora",
          text: "Za matricu reda 3, a i za veće redove, inverznu nalazimo kao kofaktorsku matricu transponovanu i podeljenu determinantom. Proizvod A⁻¹A i AA⁻¹ uvek je jedinična matrica, što služi kao provera.",
          formula: "A⁻¹ = [[1/det A]]·adj(A), adj(A) = (Cᵢⱼ)ᵀ",
        },
      ],
      examples: [
        {
          problem: "Izračunaj determinantu matrice A = [2, 1, 0; −1, 3, 1; 0, 2, 4].",
          steps: [
            {
              work: "Razvijmo determinantu po prvoj vrsti: det A = 2·C₁₁ + 1·C₁₂ + 0·C₁₃.",
              note: "Koristimo razvoj po prvoj vrsti sa kofaktorima C₁₁, C₁₂ i C₁₃.",
            },
            {
              work: "C₁₁ = +det[3, 1; 2, 4] = 12 − 2 = 10; C₁₂ = −det[−1, 1; 0, 4] = −(−4 − 0) = 4.",
              note: "Kofaktor nosi znak (−1)ⁱ⁺ʲ.",
            },
            {
              work: "det A = 2·10 + 1·4 + 0 = 24.",
              note: "Saberemo dobijene sabirke i dobijemo vrednost determinante.",
            },
            {
              work: "Provera Sarusovim pravilom: (2·3·4 + 1·1·0 + 0·(−1)·2) − (0·3·0 + 1·(−1)·4 + 2·1·2) = 24 − 0 = 24.",
              note: "Slaže se sa prethodnim rezultatom.",
            },
          ],
          answer: "det A = 24",
        },
        {
          problem: "Nađi inverznu matricu matrice A = [2, 1; 5, 3] i proveri je množenjem.",
          steps: [
            {
              work: "Izračunajmo determinantu: det A = 2·3 − 1·5 = 6 − 5 = 1 ≠ 0, pa inverzna matrica postoji.",
              note: "Kvadratna matrica ima inverznu ako i samo ako joj je determinanta različita od nule.",
            },
            {
              work: "Zamenimo mesta elementima na dijagonali i promenimo znak elementima 1 i 5: A⁻¹ = [[1/1]]·[3, −1; −5, 2] = [3, −1; −5, 2].",
              note: "Kod 2×2 menjamo mesta elementima a i d, a elementima b i c menjamo znak.",
            },
            {
              work: "Provera A·A⁻¹: [2, 1; 5, 3]·[3, −1; −5, 2] = [2·3 + 1·(−5), 2·(−1) + 1·2; 5·3 + 3·(−5), 5·(−1) + 3·2] = [1, 0; 0, 1].",
              note: "Množimo A i A⁻¹ i dobijamo jediničnu matricu.",
            },
            {
              work: "Dobili smo jediničnu matricu, pa je A⁻¹ tačno izračunata.",
              note: "Pošto je A·A⁻¹ = I, izračunata inverzna matrica je ispravna.",
            },
          ],
          answer: "A⁻¹ = [3, −1; −5, 2]",
        },
        {
          problem: "Reši matričnu jednačinu A·X = B, gde je A = [2, 1; 5, 3] i B = [4, 1; 7, 2].",
          steps: [
            {
              work: "Pošto je det A = 1 ≠ 0, pomnožimo jednačinu sa leve strane sa A⁻¹: X = A⁻¹B.",
              note: "Množimo sa A⁻¹ sa leve strane, jer je A·X = B.",
            },
            {
              work: "A⁻¹ = [3, −1; −5, 2] (iz prethodnog primera).",
              note: "Koristimo već izračunatu inverznu matricu iz prethodnog primera.",
            },
            {
              work: "X = [3, −1; −5, 2]·[4, 1; 7, 2] = [3·4 + (−1)·7, 3·1 + (−1)·2; −5·4 + 2·7, −5·1 + 2·2].",
              note: "Množimo matricu A⁻¹ sa matricom B redom vrsta puta kolona.",
            },
            {
              work: "X = [5, 1; −6, −1]. Provera: A·X = [2·5 + 1·(−6), 2·1 + 1·(−1); 5·5 + 3·(−6), 5·1 + 3·(−1)] = [4, 1; 7, 2] = B.",
              note: "Provera A·X = B potvrđuje da je X tačno rešenje.",
            },
          ],
          answer: "X = [5, 1; −6, −1]",
        },
      ],
      watchOut: [
        "Kod matrice 2×2 u inverznoj matrici menjaju se mesta samo dijagonalnim elementima a i d, a elementima b i c menja se znak; nemoj sve elemente samo prekopirati.",
        "Inverzna matrica postoji samo za kvadratne matrice sa det A ≠ 0; za matricu čija je determinanta nula ne postoji A⁻¹ i ne smeš deliti nulom.",
        "Kod matrične jednačine A·X = B množi se sa A⁻¹ sa leve strane (X = A⁻¹B), jer množenje matrica nije komutativno; ako je X·A = B, onda je X = B·A⁻¹.",
      ],
      keyPoints: [
        "det[a, b; c, d] = ad − bc; determinanta 3×3 računa se Sarusom ili razvijanjem po vrsti ili koloni.",
        "Osobine: det(AB) = det A · det B, det Aᵀ = det A, a det A ≠ 0 je uslov invertibilnosti.",
        "Za 2×2: A⁻¹ = (1/det A)·[d, −b; −c, a].",
        "Za 3×3: A⁻¹ = (1/det A)·adj(A), gde je adj(A) transponovana matrica kofaktora; provera A·A⁻¹ = I.",
      ],
      quiz: [
        {
          prompt: "Kolika je determinanta matrice [3, −2; 4, 5]?",
          answer: "23",
          kind: "integer",
          explanation: "det = 3·5 − (−2)·4 = 15 + 8 = 23.",
          steps: [
            "Primeni formulu ad − bc: a = 3, b = −2, c = 4, d = 5.",
            "det = 3·5 − (−2)·4 = 15 + 8 = 23.",
          ],
        },
        {
          prompt: "Matrica A = [2, a; 3, 6] je singularna, to jest det A = 0. Koliko je a?",
          answer: "4",
          kind: "integer",
          explanation: "det A = 2·6 − a·3 = 12 − 3a. Iz 12 − 3a = 0 sledi a = 4.",
          steps: [
            "Izračunaj det A = 2·6 − a·3 = 12 − 3a.",
            "Postavi 12 − 3a = 0 → 3a = 12 → a = 4.",
          ],
        },
        {
          prompt: "Koliko je inverzna matrica matrice [2, 1; 5, 3]?",
          answer: "[3, −1; −5, 2]",
          options: ["[3, −1; −5, 2]", "[3, 1; 5, 2]", "[−3, 1; 5, −2]", "[3, −5; −1, 2]"],
          explanation: "det = 2·3 − 1·5 = 1, pa je A⁻¹ = (1/1)[3, −1; −5, 2] = [3, −1; −5, 2]. Provera pokazuje da je A·A⁻¹ = I.",
          steps: [
            "det A = 6 − 5 = 1.",
            "Zameni mesta elementima a i d, promeni znak b i c: A⁻¹ = [3, −1; −5, 2].",
          ],
        },
        {
          prompt: "Ako je det A = 4, koliko je det A⁻¹?",
          answer: "1/4",
          options: ["4", "−4", "1/4", "16"],
          explanation: "Iz A·A⁻¹ = I sledi det A · det A⁻¹ = det I = 1, pa je det A⁻¹ = 1/det A = 1/4.",
          steps: [
            "det(A·A⁻¹) = det I = 1.",
            "det A · det A⁻¹ = 1 → det A⁻¹ = 1/4.",
          ],
        },
        {
          prompt: "Kolika je determinanta matrice [1, 2, 0; 0, 1, 3; 2, 0, 1]?",
          answer: "13",
          kind: "integer",
          explanation: "Razvijanjem po prvoj vrsti: det = 1·(1·1 − 3·0) − 2·(0·1 − 3·2) + 0 = 1 − 2·(−6) = 13.",
          steps: [
            "C₁₁ = det[1, 3; 0, 1] = 1.",
            "C₁₂ = −det[0, 3; 2, 1] = −(0 − 6) = 6.",
            "det = 1·1 + 2·6 + 0 = 13.",
          ],
        },
      ],
    },
    {
      slug: "sistemi-linearnih-jednacina-gausov-metod",
      unitId: "s4-matrice",
      title: "Sistemi linearnih jednačina (Gausov metod)",
      summary: "Naučićeš da sistem linearnih jednačina zapišeš proširenom matricom, rešiš ga Gausovom eliminacijom i odrediš kada ima jedinstveno rešenje, kada ih ima beskonačno mnogo, a kada nema rešenja.",
      plainTalk: "Sistem linearnih jednačina možemo zapisati kao proširenu matricu u kojoj su u svakoj vrsti koeficijenti jedne jednačine, a iza vertikalne crte slobodni članovi. Gausova eliminacija se sastoji u tome da ekvivalentnim transformacijama vrsta — množenjem vrste brojem, dodavanjem jedne vrste drugoj i zamenom mesta vrstama — svedemo matricu na stepenastu formu odozgo nadole. Odatle odozdo nagore lako čitamo nepoznate: ako svaka kolona ima pivota, rešenje je jedinstveno; ako neka kolona nema pivota, javlja se slobodna promenljiva i rešenja ima beskonačno mnogo; a ako se pojavi vrsta [0, 0 | c] sa c ≠ 0, sistem je nemoguć. Broj rešenja možemo proveriti i preko rangova matrice sistema i proširene matrice.",
      why: "Gausov metod je univerzalan algoritam za rešavanje sistema sa dve, tri ili hiljade nepoznatih, pa ga koriste matematičari, inženjeri, ekonomisti i programeri.",
      uses: [
        "Rešavanje sistema od tri jednačine sa tri nepoznate na ispitu",
        "Analiza strujnih kola i konstrukcija sa više nepoznatih sila",
        "Rešavanje linearnih modela u ekonomiji i statistici",
      ],
      notes: [
        {
          title: "Matrični zapis sistema",
          text: "Sistem od m linearnih jednačina sa n nepoznatih zapisujemo kao A·X = B, gde je A matrica koeficijenata, X kolona nepoznatih, a B kolona slobodnih članova. Za rad sa sistemom zgodnija je proširena matrica [A|B] u kojoj su koeficijenti i slobodni članovi jedna pored druge.",
          formula: "A·X = B · [A|B] = [a₁₁ … a₁ₙ | b₁; … ; aₘ₁ … aₘₙ | bₘ]",
        },
        {
          title: "Gausove transformacije",
          text: "Ekvivalentne transformacije sistema ne menjaju skup rešenja: množenje jednačine brojem različitim od nule, dodavanje umnoška jedne jednačine drugoj i zamena mesta jednačinama. U proširenoj matrici iste operacije izvodimo nad celim vrstama, uključujući i kolonu slobodnih članova.",
          formula: "Rᵢ ← Rᵢ + λRⱼ · Rᵢ ← λRᵢ (λ ≠ 0) · Rᵢ ↔ Rⱼ",
        },
        {
          title: "Stepenasta forma i rešavanje",
          text: "Gausovom eliminacijom svodimo matricu na stepenastu formu: u svakoj vrsti prvi nenulti element je pivot, i on se u narednim vrstama nalazi strogo desno. Zatim od poslednje vrste ka prvoj izražavamo nepoznate zamenjivanjem već poznatih vrednosti unazad.",
          formula: "pivot vrste i je levo od pivota vrste i + 1",
        },
        {
          title: "Nemoguć sistem i beskonačno rešenja",
          text: "Ako u stepenastoj formi dobijemo vrstu oblika [0, 0, …, 0 | c] sa c ≠ 0, ona glasi 0 = c, pa sistem nema rešenja. Ako takve vrste nema, ali neka kolona koeficijenata nema pivot, njena nepoznata je slobodna i rešenja ima beskonačno mnogo.",
          formula: "0 = c (c ≠ 0) → nema rešenja · kolona bez pivota → beskonačno mnogo rešenja",
        },
        {
          title: "Kroneker–Kapelijeva teorema i Kramer",
          text: "Sistem A·X = B je saglasan ako i samo ako je rang matrice A jednak rangu proširene matrice [A|B]. Ako su ti rangovi jednaki broju nepoznatih n, rešenje je jedinstveno; za kvadratni sistem sa D = det A ≠ 0 važi i Kramerovo pravilo xᵢ = Dᵢ/D.",
          formula: "rang A = rang [A|B] = n → jedinstveno rešenje · xᵢ = [[Dᵢ/D]] (D ≠ 0)",
        },
      ],
      examples: [
        {
          problem: "Reši sistem jednačina x + 2y = 5, 3x − y = 1.",
          steps: [
            {
              work: "Zapišimo proširenu matricu: [1, 2 | 5; 3, −1 | 1].",
              note: "Vrste proširene matrice odgovaraju jednačinama sistema.",
            },
            {
              work: "Transformacija R₂ ← R₂ − 3R₁ daje [1, 2 | 5; 0, −7 | −14].",
              note: "Eliminisali smo x iz druge jednačine.",
            },
            {
              work: "Iz druge vrste: −7y = −14, pa je y = 2.",
              note: "Iz druge vrste stepenaste forme čitamo y.",
            },
            {
              work: "Iz prve: x + 2·2 = 5, pa je x = 1. Provera: 3·1 − 2 = 1.",
              note: "Vratimo y u prvu jednačinu i proverimo u polaznom sistemu.",
            },
          ],
          answer: "x = 1, y = 2",
        },
        {
          problem: "Reši sistem x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2.",
          steps: [
            {
              work: "Proširena matrica: [1, 1, 1 | 6; 2, −1, 1 | 3; 1, 2, −1 | 2].",
              note: "Koeficijenti i slobodni članovi prepisani su u proširenu matricu 3×4.",
            },
            {
              work: "R₂ ← R₂ − 2R₁ daje [0, −3, −1 | −9], a R₃ ← R₃ − R₁ daje [0, 1, −2 | −4].",
              note: "Eliminišemo x iz druge i treće jednačine.",
            },
            {
              work: "Iz dve nove jednačine: 3y + z = 9 i y − 2z = −4. Iz druge je y = 2z − 4, pa je 3(2z − 4) + z = 9.",
              note: "Rešavamo sistem od dve jednačine sa y i z.",
            },
            {
              work: "7z − 12 = 9 → 7z = 21 → z = 3, zatim y = 2·3 − 4 = 2.",
              note: "Rešavamo dobijenu jednačinu po z, pa računamo y.",
            },
            {
              work: "Iz prve jednačine: x = 6 − y − z = 6 − 2 − 3 = 1. Provera: 2·1 − 2 + 3 = 3. Rešenje je (x, y, z) = (1, 2, 3).",
              note: "Iz prve jednačine nalazimo x i proveravamo rešenje.",
            },
          ],
          answer: "x = 1, y = 2, z = 3",
        },
        {
          problem: "Reši sistem x + y + z = 3, x − y + z = 1.",
          steps: [
            {
              work: "Proširena matrica je [1, 1, 1 | 3; 1, −1, 1 | 1].",
              note: "Sistem ima dve jednačine sa tri nepoznate.",
            },
            {
              work: "Transformacija R₂ ← R₂ − R₁ daje [1, 1, 1 | 3; 0, −2, 0 | −2], pa je −2y = −2 i y = 1.",
              note: "Eliminacijom dobijamo y = 1, a zatim x + z = 2.",
            },
            {
              work: "Vratimo u prvu jednačinu: x + 1 + z = 3, odnosno x + z = 2.",
              note: "Kolona za z nema pivot, pa je z slobodna promenljiva.",
            },
            {
              work: "Neka je z = t, t ∈ ℝ. Tada je x = 2 − t, pa su rešenja (x, y, z) = (2 − t, 1, t).",
              note: "Rang A = rang [A|B] = 2 < 3, pa rešenja ima beskonačno mnogo.",
            },
          ],
          answer: "(x, y, z) = (2 − t, 1, t), t ∈ ℝ",
        },
      ],
      watchOut: [
        "Kod Gausovog metoda računaj sa celim vrstama, uključujući i kolonu iza vertikalne crte; ako zaboraviš slobodan član, dobićeš pogrešno rešenje.",
        "Kada u stepenastoj formi dobiješ vrstu [0, 0, …, 0 | c] sa c ≠ 0, to znači 0 = c i sistem nema rešenja — ne pokušavaj iz nje da izračunaš nepoznatu.",
        "Ako sistem ima slobodnu promenljivu, ne znači da je z = 0; napiši opšte rešenje sa parametrom t i proveri da li broj jednačina odgovara broju uslova.",
      ],
      keyPoints: [
        "Sistem A·X = B zapisujemo proširenom matricom [A|B].",
        "Gausov metod: ekvivalentnim transformacijama vrsta svodimo matricu na stepenastu formu, pa rešavamo unazad.",
        "Vrsta [0 … 0 | c], c ≠ 0 znači nemoguć sistem; kolona bez pivota znači slobodnu promenljivu i beskonačno mnogo rešenja.",
        "Sistem ima jedinstveno rešenje ako je rang A = rang [A|B] = n; za kvadratni sistem sa D ≠ 0 važi xᵢ = Dᵢ/D.",
      ],
      quiz: [
        {
          prompt: "Reši sistem x + y = 7, 2x − y = 5. Koliko je x?",
          answer: "4",
          kind: "integer",
          explanation: "Sabiranjem jednačina dobijamo 3x = 12, pa je x = 4, a iz prve jednačine y = 3. Provera: 2·4 − 3 = 5.",
          steps: [
            "Saberi jednačine: (x + y) + (2x − y) = 7 + 5 → 3x = 12.",
            "x = 4, y = 7 − 4 = 3; provera u drugoj: 8 − 3 = 5.",
          ],
        },
        {
          prompt: "Koliko rešenja ima sistem x + y = 3, 2x + 2y = 8?",
          answer: "Nijedno",
          options: ["Tačno jedno", "Nijedno", "Beskonačno mnogo", "Dva"],
          explanation: "Druga jednačina deli se sa 2 i glasi x + y = 4, što je u suprotnosti sa x + y = 3. Sistem je nemoguć, pa nema rešenja.",
          steps: [
            "Podeli drugu jednačinu sa 2: x + y = 4.",
            "Uporedi sa prvom: x + y = 3 i x + y = 4 ne mogu važiti zajedno, pa rešenja nema.",
          ],
        },
        {
          prompt: "Sistem x + y + z = 6, 2x − y + z = 6, x + 2y − z = 1 ima jedinstveno rešenje. Koliko je z?",
          answer: "3",
          kind: "integer",
          explanation: "Posle eliminacije dobijamo 3y + z = 6 i y − 2z = −5. Iz druge je y = 2z − 5, pa 3(2z − 5) + z = 6 → 7z = 21 → z = 3, y = 1, x = 2.",
          steps: [
            "R₂ − 2R₁: −3y − z = −6 → 3y + z = 6.",
            "R₃ − R₁: y − 2z = −5 → y = 2z − 5.",
            "3(2z − 5) + z = 6 → 7z = 21 → z = 3; provera: (x, y, z) = (2, 1, 3).",
          ],
        },
        {
          prompt: "Kada sistem od n linearnih jednačina sa n nepoznatih ima jedinstveno rešenje?",
          answer: "Kada je rang A = rang [A|B] = n",
          options: [
            "Kada je rang A < rang [A|B]",
            "Kada je rang A = rang [A|B] < n",
            "Kada je rang A = rang [A|B] = n",
            "Kada je det A = 0",
          ],
          explanation: "Po Kroneker–Kapelijevoj teoremi sistem je saglasan i jedinstven upravo kada su oba ranga jednaka broju nepoznatih n. Ako su rangovi jednaki, ali manji od n, rešenja ima beskonačno mnogo.",
          steps: [
            "Sistem je saglasan ⇔ rang A = rang [A|B].",
            "Ako je taj zajednički rang jednak broju nepoznatih n, svaka nepoznata je određena, pa je rešenje jedinstveno.",
          ],
        },
        {
          prompt: "Za sistem od dve jednačine sa dve nepoznate determinanta sistema je D = 5, a determinanta Dₓ = 15. Koliko je x po Kramerovom pravilu?",
          answer: "3",
          kind: "integer",
          explanation: "Kramerovo pravilo kaže x = Dₓ/D = 15/5 = 3 (uz uslov D ≠ 0).",
          steps: [
            "Proveri uslov: D = 5 ≠ 0, pa je Kramerovo pravilo primenljivo.",
            "x = Dₓ/D = 15/5 = 3.",
          ],
        },
      ],
    },
    {
      slug: "uvod-u-sopstvene-vrednosti-i-vektore",
      unitId: "s4-matrice",
      title: "Uvod u sopstvene vrednosti i vektore",
      summary: "Naučićeš šta su sopstvene vrednosti i sopstveni vektori matrice, kako se nalaze iz karakteristične jednačine i kako se proverava da je Av = λv.",
      plainTalk: "Sopstveni vektor matrice A je vektor različit od nule koji posle množenja matricom ostaje na istoj pravoj koju je zauzimao, samo se eventualno produži ili skrati za broj λ; taj broj zovemo sopstvena vrednost. Da bismo ih našli, rešavamo karakterističnu jednačinu det(A − λI) = 0, koja je za matricu 2×2 obična kvadratna jednačina. Kada dobijene vrednosti λ vratimo u sistem (A − λI)v = 0, dobijamo odgovarajuće sopstvene vektore. Uvek proverimo račun množenjem Av i poređenjem sa λv, a korisna kontrola su i zbir vrednosti jednak tragu matrice i proizvod jednak determinanti.",
      why: "Sopstvene vrednosti otkrivaju osnovne pravce delovanja matrice: koriste se u analizi vibracija, stabilnosti konstrukcija, računarskoj grafici i obradi podataka.",
      uses: [
        "Određivanje glavnih pravaca deformacije i napona u mehanici",
        "Analiza stabilnosti i vibracija u elektrotehnici",
        "Zadaci sa sopstvenim vrednostima na prijemnim ispitima",
      ],
      notes: [
        {
          title: "Definicija sopstvenog vektora",
          text: "Za kvadratnu matricu A kažemo da je v ≠ 0 sopstveni vektor sa sopstvenom vrednošću λ ako važi Av = λv. Drugim rečima, delovanje matrice na vektor v samo ga množi brojem λ, pa se pravac vektora ne menja.",
          formula: "Av = λv, v ≠ 0 (v je kolona)",
        },
        {
          title: "Karakteristična jednačina",
          text: "Sopstvene vrednosti nalazimo iz uslova da matrica A − λI nema inverznu, jer jedino tada jednačina (A − λI)v = 0 ima netrivijalno rešenje. Zato rešavamo karakterističnu jednačinu, koja je za matricu reda 2 kvadratna.",
          formula: "det(A − λI) = 0 · λ² − (tr A)λ + det A = 0 za 2×2",
        },
        {
          title: "Nalaženje sopstvenih vektora",
          text: "Za svaku dobijenu sopstvenu vrednost λ uvrstimo je u sistem (A − λI)v = 0 i rešavamo ga. Pošto je determinanta tog sistema nula, dobijamo beskonačno mnogo rešenja, pa svi nenulti vektori oblika t·v₀ za t ≠ 0 predstavljaju sopstvene vektore za tu vrednost.",
          formula: "(A − λI)v = 0 → v = t·v₀, t ≠ 0",
        },
        {
          title: "Trag i determinanta",
          text: "Zbir sopstvenih vrednosti kvadratne matrice jednak je njenom tragu, odnosno zbiru elemenata na glavnoj dijagonali, a njihov proizvod jednak je determinanti matrice. Ove veze su odlična brza provera tačnosti izračunatih vrednosti.",
          formula: "λ₁ + λ₂ = tr A = a₁₁ + a₂₂ · λ₁·λ₂ = det A",
        },
        {
          title: "Provera i smisao",
          text: "Sopstvenu vrednost i vektor proveravamo direktno: izračunamo Av i proverimo da li je dobijeni vektor jednak λv. Ako za matricu reda 2 dobijemo dve različite sopstvene vrednosti, odgovarajući sopstveni vektori su linearno nezavisni, pa se matrica može dijagonalizovati.",
          formula: "A·v = λ·v → provera; λ₁ ≠ λ₂ → v₁ i v₂ su nezavisni",
        },
      ],
      examples: [
        {
          problem: "Nađi sopstvene vrednosti i sopstvene vektore matrice A = [2, 1; 1, 2].",
          steps: [
            {
              work: "Trag je 2 + 2 = 4, determinanta je 2·2 − 1·1 = 3, pa je karakteristična jednačina λ² − 4λ + 3 = 0.",
              note: "Koristimo formulu λ² − (tr A)λ + det A = 0.",
            },
            {
              work: "Rešenja su λ₁ = 1 i λ₂ = 3.",
              note: "Faktorisanjem λ² − 4λ + 3 = (λ − 1)(λ − 3) dobijamo sopstvene vrednosti.",
            },
            {
              work: "Za λ = 3: (A − 3I)v = [−1, 1; 1, −1]·[v₁; v₂] = 0, pa je −v₁ + v₂ = 0, odnosno v = t(1, 1), t ≠ 0.",
              note: "Uzmimo v = (1, 1).",
            },
            {
              work: "Za λ = 1: (A − I)v = [1, 1; 1, 1]·v = 0, pa je v₁ + v₂ = 0, odnosno v = s(1, −1), s ≠ 0.",
              note: "Za λ = 1 rešavamo (A − I)v = 0 i dobijamo pravac (1, −1).",
            },
            {
              work: "Provera: A(1, 1) = (3, 3) = 3(1, 1), a A(1, −1) = (2 − 1, 1 − 2) = (1, −1) = 1·(1, −1).",
              note: "Provera pokazuje da svaki vektor sa datog pravca zadovoljava Av = λv.",
            },
          ],
          answer: "λ₁ = 3 sa vektorima t(1, 1); λ₂ = 1 sa vektorima s(1, −1), t, s ≠ 0",
        },
        {
          problem: "Matrica A = [5, −6; 2, −2] ima sopstveni vektor v = (2, 1). Nađi njegovu sopstvenu vrednost i drugu sopstvenu vrednost matrice.",
          steps: [
            {
              work: "Izračunajmo Av: A·[2; 1] = [5·2 + (−6)·1; 2·2 + (−2)·1] = [4; 2].",
              note: "Množimo matricu A kolonom v = (2, 1).",
            },
            {
              work: "Pošto je [4; 2] = 2·[2; 1], zaključujemo da je λ₁ = 2.",
              note: "Dobijeni vektor je 2 puta veći od v, pa je sopstvena vrednost 2.",
            },
            {
              work: "Trag matrice je tr A = 5 + (−2) = 3, pa je λ₁ + λ₂ = 3 i λ₂ = 3 − 2 = 1.",
              note: "Zbir sopstvenih vrednosti jednak je tragu matrice.",
            },
            {
              work: "Provera determinantom: det A = 5·(−2) − (−6)·2 = −10 + 12 = 2 = λ₁·λ₂, što se slaže.",
              note: "Proizvod sopstvenih vrednosti treba da bude jednak determinanti.",
            },
          ],
          answer: "λ₁ = 2, druga sopstvena vrednost je λ₂ = 1",
        },
        {
          problem: "Nađi sopstvene vrednosti i sopstvene vektore matrice A = [4, 1; 2, 3].",
          steps: [
            {
              work: "tr A = 4 + 3 = 7, det A = 4·3 − 1·2 = 10, pa je λ² − 7λ + 10 = 0.",
              note: "Karakterističnu jednačinu formiramo pomoću traga i determinante.",
            },
            {
              work: "Rešenja su λ₁ = 2 i λ₂ = 5.",
              note: "Rešavamo kvadratnu jednačinu λ² − 7λ + 10 = 0.",
            },
            {
              work: "Za λ = 5: (A − 5I) = [−1, 1; 2, −2], pa je −v₁ + v₂ = 0 i v = t(1, 1), t ≠ 0.",
              note: "Provera: A(1, 1) = (5, 5) = 5(1, 1).",
            },
            {
              work: "Za λ = 2: (A − 2I) = [2, 1; 2, 1], pa je 2v₁ + v₂ = 0 i v = s(1, −2), s ≠ 0.",
              note: "Provera: A(1, −2) = (4 − 2, 2 − 6) = (2, −4) = 2(1, −2).",
            },
          ],
          answer: "λ₁ = 5 sa vektorima t(1, 1); λ₂ = 2 sa vektorima s(1, −2), t, s ≠ 0",
        },
      ],
      watchOut: [
        "Sopstveni vektor po definiciji ne može biti nulti vektor: v = (0, 0) zadovoljava Av = λv za svako λ, ali nije sopstveni vektor.",
        "Kod matrice 2×2 karakteristična jednačina je λ² − (tr A)λ + det A = 0; čest je znak greške u članu sa tragom, pa proveri da li je λ₁ + λ₂ = tr A.",
        "Za istu sopstvenu vrednost λ postoji beskonačno mnogo sopstvenih vektora (svaki nenulti realni umnožak jednog), pa u odgovoru napiši opšti oblik t·v₀, a ne samo jedan vektor ako se traži skup svih.",
      ],
      keyPoints: [
        "Sopstveni vektor v ≠ 0 i sopstvena vrednost λ zadovoljavaju Av = λv.",
        "Sopstvene vrednosti su rešenja karakteristične jednačine det(A − λI) = 0; za 2×2: λ² − (tr A)λ + det A = 0.",
        "Sopstvene vektore za λ nalazimo rešavanjem (A − λI)v = 0, sa v ≠ 0.",
        "Kontrola: λ₁ + λ₂ = tr A i λ₁λ₂ = det A.",
      ],
      quiz: [
        {
          prompt: "Kolika je veća sopstvena vrednost matrice A = [4, 1; 2, 3]?",
          answer: "5",
          kind: "integer",
          explanation: "tr A = 7, det A = 10, pa je λ² − 7λ + 10 = 0. Rešenja su λ = 2 i λ = 5, a veća je 5.",
          steps: [
            "Karakteristična jednačina: λ² − 7λ + 10 = 0.",
            "λ₁,₂ = (7 ± √(49 − 40))/2 = (7 ± 3)/2 → λ = 2, 5.",
            "Veća sopstvena vrednost je 5.",
          ],
        },
        {
          prompt: "Koja je karakteristična jednačina matrice A = [1, 2; 3, 2]?",
          answer: "λ² − 3λ − 4 = 0",
          options: ["λ² + 3λ − 4 = 0", "λ² − 3λ − 4 = 0", "λ² − 3λ + 4 = 0", "λ² − 4λ − 3 = 0"],
          explanation: "tr A = 1 + 2 = 3, det A = 1·2 − 2·3 = −4, pa je λ² − 3λ − 4 = 0.",
          steps: [
            "Izračunaj tr A = 3 i det A = 2 − 6 = −4.",
            "Uvrsti u λ² − (tr A)λ + det A = 0: λ² − 3λ − 4 = 0.",
          ],
        },
        {
          prompt: "Matrica A = [5, −6; 2, −2] ima sopstvenu vrednost λ₁ = 2. Kolika je druga sopstvena vrednost λ₂?",
          answer: "1",
          kind: "integer",
          explanation: "Trag matrice je tr A = 5 + (−2) = 3, a pošto je λ₁ + λ₂ = tr A, sledi 2 + λ₂ = 3 i λ₂ = 1.",
          steps: [
            "Izračunaj trag: 5 + (−2) = 3.",
            "λ₁ + λ₂ = 3 → 2 + λ₂ = 3 → λ₂ = 1.",
          ],
        },
        {
          prompt: "Šta znači da je broj λ sopstvena vrednost matrice A?",
          answer: "Da postoji vektor v ≠ 0 takav da je Av = λv",
          options: [
            "Da postoji vektor v ≠ 0 takav da je Av = λv",
            "Da je det A = λ",
            "Da postoji vektor v ≠ 0 takav da je Av = 0",
            "Da je A = λI",
          ],
          explanation: "Sopstvena vrednost λ je broj za koji postoji nenulti vektor v takav da ga množenje matricom A samo skalira: Av = λv.",
          steps: [
            "Podseti se definicije: Av = λv.",
            "Ključno je da v ≠ 0, jer nulti vektor zadovoljava jednakost za svako λ.",
          ],
        },
        {
          prompt: "Koji vektor je sopstveni vektor matrice A = [3, 2; 1, 4] koji odgovara sopstvenoj vrednosti 5?",
          answer: "(1, 1)",
          options: ["(−2, 1)", "(1, −2)", "(2, 1)", "(1, 1)"],
          explanation: "Izračunajmo A(1, 1) = (3 + 2, 1 + 4) = (5, 5) = 5(1, 1), pa je (1, 1) sopstveni vektor za λ = 5. Za ostale vektore proizvod nije 5 puta vektor.",
          steps: [
            "Proveri A(1, 1) = (5, 5).",
            "(5, 5) = 5·(1, 1), pa (1, 1) odgovara sopstvenoj vrednosti 5.",
            "Za kontrolu: A(−2, 1) = (−4, 2) = 2(−2, 1), što odgovara λ = 2, a ne 5.",
          ],
        },
      ],
    },
    {
      slug: "sistematizacija-algebra-i-funkcije",
      unitId: "s4-prijemni-intenziv",
      title: "Sistematizacija: algebra i funkcije",
      summary: "Ponovićeš i povežeš ključne stvari iz algebre i funkcija: domen, kompoziciju i inverznu funkciju, eksponencijalne i logaritamske jednačine, kvadratnu jednačinu i nejednačine.",
      plainTalk: "Pred prijemni iz algebre i funkcija najviše se isplati sistematičan pregled: za svaku funkciju prvo odredimo domen, pa nule, znak, monotonost i grafik. Kod jednačina sa logaritmima i korenima obavezno zapišemo uslove definisanosti i na kraju proverimo da li dobijena rešenja pripadaju domenu, jer se tu krije najviše izgubljenih bodova. Kvadratne jednačine rešavamo i preko Vijetovih veza kada ne moramo da tražimo pojedinačna rešenja, a nejednačine najsigurnije rešavamo metodom intervala uz pažljivo praćenje znaka. Na kraju proverimo rešenje uvrštavanjem ili logičkom procenom da li ima smisla.",
      why: "Zadaci iz algebre i funkcija nose veliki deo bodova na prijemnom ispitu za FTN i PMF, a sigurnost u domen, logaritme i nejednačine potrebna je i u kasnijoj analizi.",
      uses: [
        "Brzo rešavanje logaritamskih i eksponencijalnih jednačina na prijemnom ispitu",
        "Određivanje domena složenih funkcija u analizi",
        "Provera rešenja kvadratnih jednačina pomoću Vijetovih formula",
      ],
      notes: [
        {
          title: "Domen funkcije",
          text: "Domen funkcije je skup svih realnih brojeva x za koje izraz ima smisla. Kod imenioca zahtevamo da bude različit od nule, kod parnog korena da je potkoreni izraz nenegativan, a kod logaritma da je argument pozitivan i osnova pozitivna i različita od jedinice.",
          formula: "imenilac ≠ 0 · √A → A ≥ 0 · log_a x → x > 0, a > 0, a ≠ 1",
        },
        {
          title: "Kompozicija i inverzna funkcija",
          text: "Kompozicija (f∘g)(x) = f(g(x)) primenjuje prvo funkciju g, a zatim funkciju f; njen domen čine x iz domena g za koje g(x) pripada domenu f. Inverzna funkcija f⁻¹ postoji za bijekciju i važi f(f⁻¹(x)) = x i f⁻¹(f(x)) = x, a njen grafik je simetričan grafiku funkcije f u odnosu na pravu y = x.",
          formula: "(f∘g)(x) = f(g(x)) · f(f⁻¹(x)) = f⁻¹(f(x)) = x",
        },
        {
          title: "Eksponencijalne i logaritamske jednačine",
          text: "Kod eksponencijalne jednačine sa istom osnovom izjednačavamo izložioce, a kod logaritamske argumente uz uslov da su pozitivni. Za osnovu a > 0, a ≠ 1 važi a^{f(x)} = a^{g(x)} ⇔ f(x) = g(x), a log_a f(x) = log_a g(x) ⇔ f(x) = g(x) > 0.",
          formula: "log_a(xy) = log_a x + log_a y · log_a [[x/y]] = log_a x − log_a y · log_a xᵏ = k log_a x",
        },
        {
          title: "Kvadratna jednačina i Vijetove formule",
          text: "Kvadratna jednačina ax² + bx + c = 0 sa a ≠ 0 ima rešenja x₁,₂ = (−b ± √D)/(2a), gde je diskriminanta D = b² − 4ac. Vijetove formule daju zbir i proizvod rešenja bez njihovog računanja, što je često najbrži put u zadacima sa simetričnim izrazima.",
          formula: "x₁ + x₂ = −[[b/a]], x₁x₂ = [[c/a]] · D = b² − 4ac",
        },
        {
          title: "Metoda intervala",
          text: "Nejednačinu oblika f(x) > 0 rešavamo tako što nađemo sve nule brojioca i imenioca, unesemo ih na brojevnu pravu i odredimo znak izraza u svakom intervalu. Kod logaritamskih i korenskih nejednačina prvo zapišemo domen, a kada je osnova logaritma između 0 i 1, znak nejednakosti se okreće.",
          formula: "f(x) = (x − x₁)(x − x₂)… → znak se menja u nulama neparne višestrukosti",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu log₂(x − 1) + log₂(x − 3) = 3.",
          steps: [
            {
              work: "Uslovi definisanosti: x − 1 > 0 i x − 3 > 0, pa je x > 3.",
              note: "Domen je (3, ∞).",
            },
            {
              work: "Primenimo pravilo za zbir logaritama: log₂((x − 1)(x − 3)) = 3.",
              note: "Zbir logaritama istih osnova je logaritam proizvoda.",
            },
            {
              work: "Tada je (x − 1)(x − 3) = 2³ = 8, odnosno x² − 4x + 3 = 8.",
              note: "Prešli smo sa logaritamske na eksponencijalnu formu.",
            },
            {
              work: "x² − 4x − 5 = 0 → (x − 5)(x + 1) = 0 → x = 5 ili x = −1.",
              note: "Rešimo kvadratnu jednačinu faktorisanjem.",
            },
            {
              work: "Rešenje x = −1 ne pripada domenu x > 3, pa ga odbacujemo. Provera za x = 5: log₂ 4 + log₂ 2 = 2 + 1 = 3.",
              note: "Proveravamo koje rešenje je u domenu i uvrštavamo ga u jednačinu.",
            },
          ],
          answer: "x = 5",
        },
        {
          problem: "Data je funkcija f(x) = [[3x − 1/x + 2]]. Nađi njenu inverznu funkciju f⁻¹.",
          steps: [
            {
              work: "Napišimo y = [[3x − 1/x + 2]] i izrazimo x: y(x + 2) = 3x − 1.",
              note: "U jednačini y = f(x) prvo oslobodimo imenilac.",
            },
            {
              work: "xy + 2y = 3x − 1 → xy − 3x = −1 − 2y → x(y − 3) = −(1 + 2y).",
              note: "Sredimo članove i izvučemo x pred zagradu.",
            },
            {
              work: "x = [[−1 − 2y/y − 3]] = [[2y + 1/3 − y]]. Zamenom imena promenljivih dobijamo f⁻¹(x) = [[2x + 1/3 − x]], x ≠ 3.",
              note: "Izrazimo x preko y, pa zamenimo slova da dobijemo f⁻¹(x).",
            },
            {
              work: "Provera: f(1) = (3 − 1)/(1 + 2) = 2/3, a f⁻¹(2/3) = (4/3 + 1)/(3 − 2/3) = (7/3)/(7/3) = 1.",
              note: "Proveravamo da f(f⁻¹(x)) vraća polaznu vrednost.",
            },
          ],
          answer: "f⁻¹(x) = (2x + 1)/(3 − x), x ≠ 3",
        },
        {
          problem: "Reši nejednačinu log_{1/2}(x − 1) > 1.",
          steps: [
            {
              work: "Domen: argument mora biti pozitivan, pa je x − 1 > 0, odnosno x > 1.",
              note: "Argument logaritma mora biti pozitivan, pa je x > 1.",
            },
            {
              work: "Osnova logaritma je 1/2, dakle između 0 i 1, pa je logaritamska funkcija opadajuća i znak nejednakosti se okreće: x − 1 < (1/2)¹ = 1/2.",
              note: "log_{1/2} t > 1 ⇔ 0 < t < 1/2.",
            },
            {
              work: "Iz x − 1 < 1/2 sledi x < 3/2. Presek sa domenom je 1 < x < 3/2.",
              note: "Iskombinujemo dobijeni uslov sa početnim domenom.",
            },
            {
              work: "Provera za x = 5/4: log_{1/2}(1/4) = 2 > 1, što je tačno.",
              note: "Uvrstimo probnu vrednost iz intervala i proverimo nejednakost.",
            },
          ],
          answer: "x ∈ (1, 3/2)",
        },
      ],
      watchOut: [
        "Kod logaritamskih jednačina uvek prvo zapiši domen, a zatim proveri svako dobijeno rešenje: log₂(x − 1) + log₂(x − 3) = 3 nema rešenje x = −1 iako ga daje kvadratna jednačina.",
        "Kada je osnova logaritma između 0 i 1, funkcija je opadajuća, pa se znak nejednakosti okreće: log_{1/2} t > 1 znači 0 < t < 1/2, a ne t > 1/2.",
        "Kod inverzne funkcije ne zameni samo x i y u izrazu, već prvo izrazi x preko y; i inverzna funkcija ima svoj domen, koji je jednak slici polazne funkcije.",
      ],
      keyPoints: [
        "Domen: imenilac ≠ 0, parni koren ≥ 0, argument logaritma > 0, osnova logaritma > 0 i ≠ 1.",
        "Kompozicija: (f∘g)(x) = f(g(x)); za inverznu važi f(f⁻¹(x)) = x i f⁻¹(f(x)) = x.",
        "a^{f} = a^{g} ⇔ f = g; log_a f = log_a g ⇔ f = g > 0; kod osnove 0 < a < 1 znak se okreće.",
        "Vijet: x₁ + x₂ = −b/a, x₁x₂ = c/a; nejednačine rešavamo metodom intervala uz domen.",
      ],
      quiz: [
        {
          prompt: "Reši jednačinu 2^{x+1} = 16. Koliko je x?",
          answer: "3",
          kind: "integer",
          explanation: "16 = 2⁴, pa iz 2^{x+1} = 2⁴ sledi x + 1 = 4, odnosno x = 3.",
          steps: [
            "Zapiši 16 kao 2⁴.",
            "Izjednači izložioce: x + 1 = 4 → x = 3.",
          ],
        },
        {
          prompt: "Koliki je domen funkcije f(x) = √(2 − x)?",
          answer: "(−∞, 2]",
          options: ["[2, ∞)", "(−∞, 2)", "(−∞, 2]", "[−2, ∞)"],
          explanation: "Izraz pod parnim korenom mora biti nenegativan: 2 − x ≥ 0, pa je x ≤ 2, odnosno domen je (−∞, 2].",
          steps: [
            "Postavi uslov 2 − x ≥ 0.",
            "Reši: x ≤ 2 → domen (−∞, 2].",
          ],
        },
        {
          prompt: "Rešenja kvadratne jednačine x² − 5x + 6 = 0 su x₁ i x₂. Koliko je x₁² + x₂²?",
          answer: "13",
          kind: "integer",
          explanation: "Po Vijetovim formulama x₁ + x₂ = 5 i x₁x₂ = 6. Tada je x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 25 − 12 = 13.",
          steps: [
            "x₁ + x₂ = 5, x₁x₂ = 6.",
            "x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 25 − 12 = 13.",
            "Provera: rešenja su 2 i 3, pa je 4 + 9 = 13.",
          ],
        },
        {
          prompt: "Koliko je f⁻¹(x) za funkciju f(x) = 2x + 3?",
          answer: "(x − 3)/2",
          options: ["(x − 3)/2", "2x − 3", "(x + 3)/2", "1/(2x + 3)"],
          explanation: "Iz y = 2x + 3 sledi 2x = y − 3 i x = (y − 3)/2, pa je f⁻¹(x) = (x − 3)/2. Provera: f((x − 3)/2) = 2·(x − 3)/2 + 3 = x.",
          steps: [
            "y = 2x + 3 → izrazi x: x = (y − 3)/2.",
            "Zameni imena promenljivih: f⁻¹(x) = (x − 3)/2.",
          ],
        },
        {
          prompt: "Reši jednačinu log(x + 3) + log x = 1 (decimalni logaritam). Koliko je x?",
          answer: "2",
          kind: "integer",
          explanation: "Uslov je x > 0. Zbir logaritama je log(x(x + 3)) = 1, pa je x(x + 3) = 10, odnosno x² + 3x − 10 = 0. Rešenja su x = 2 i x = −5; x = −5 se odbacuje zbog domena, pa je x = 2.",
          steps: [
            "x > 0; log(x(x + 3)) = log 10 → x² + 3x = 10.",
            "x² + 3x − 10 = 0 → (x + 5)(x − 2) = 0 → x = 2 ili x = −5.",
            "x = −5 nije u domenu, pa je x = 2. Provera: log 5 + log 2 = log 10 = 1.",
          ],
        },
      ],
    },
    {
      slug: "sistematizacija-geometrija-i-trigonometrija",
      unitId: "s4-prijemni-intenziv",
      title: "Sistematizacija: geometrija i trigonometrija",
      summary: "Ponovićeš sinusnu i kosinusnu teoremu, površinu trougla, trigonometrijske identitete i jednačine, kao i pravu, krug i rastojanje tačke od prave u koordinatnoj ravni.",
      plainTalk: "U geometriji i trigonometriji prijemni zadaci najčešće kombinuju trougao, krug i trigonometrijske funkcije: sinusna teorema povezuje stranice sa uglovima i poluprečnikom opisane kružnice, a kosinusna teorema služi kada znamo dve stranice i ugao između njih. Trigonometrijske jednačine rešavamo tako što ih svedemo na jednu ili dve osnovne funkcije, a zatim na intervalu ispišemo sva rešenja i proverimo ih. U koordinatnoj ravni dobro je znati opštu jednačinu prave, uslov paralelnosti i normalnosti, jednačinu kruga i formulu za rastojanje tačke od prave. Skica i tačan crtež često skrate rešavanje i spreče greške u izboru slučaja.",
      why: "Geometrija i trigonometrija proveravaju prostorno razmišljanje i preciznost računa, a nezaobilazne su na prijemnim ispitima i u tehnici, geodeziji i grafici.",
      uses: [
        "Rešavanje trouglova pomoću sinusne i kosinusne teoreme",
        "Određivanje rastojanja i dodirnih krugova u koordinatnoj ravni",
        "Računanje trigonometrijskih vrednosti i rešavanje trigonometrijskih jednačina",
      ],
      notes: [
        {
          title: "Sinusna i kosinusna teorema",
          text: "U trouglu sa stranicama a, b, c i njima naspramnim uglovima α, β, γ važi sinusna teorema: odnos stranice i sinusa naspramnog ugla stalan je i jednak prečniku opisane kružnice. Kosinusna teorema generalizuje Pitagorinu teoremu i omogućava izračunavanje treće stranice ili ugla.",
          formula: "[[a/sin α]] = [[b/sin β]] = [[c/sin γ]] = 2R · c² = a² + b² − 2ab cos γ",
        },
        {
          title: "Površina trougla",
          text: "Površina trougla može se izračunati iz dve stranice i ugla između njih, ili pomoću svih triju stranica i poluobima Heronovim obrascem. Kod pravouglog trougla površina je polovina proizvoda kateta.",
          formula: "P = [[1/2]]ab sin γ · P = √(s(s − a)(s − b)(s − c)), s = [[a + b + c/2]]",
        },
        {
          title: "Osnovni trigonometrijski identiteti",
          text: "Polazeći od definicije na jediničnom krugu i zbira uglova izvode se osnovni identiteti. Oni služe za pojednostavljivanje izraza i svođenje trigonometrijskih jednačina na jednu funkciju.",
          formula: "sin²x + cos²x = 1 · sin 2x = 2 sin x cos x · cos 2x = cos²x − sin²x · tan x = [[sin x/cos x]]",
        },
        {
          title: "Prava i krug u koordinatnoj ravni",
          text: "Prava u koordinatnoj ravni ima eksplicitni oblik y = kx + n, gde je k koeficijent pravca, ili opšti oblik Ax + By + C = 0. Krug sa centrom S(p, q) i poluprečnikom r ima jednačinu (x − p)² + (y − q)² = r², a rastojanje tačke od prave računamo po formuli pored.",
          formula: "d = [[|Ax₀ + By₀ + C|/√(A² + B²)]] · (x − p)² + (y − q)² = r²",
        },
        {
          title: "Skalarni proizvod vektora",
          text: "Skalarni proizvod vektora a = (x₁, y₁) i b = (x₂, y₂) računa se kao zbir proizvoda odgovarajućih koordinata i jednak je proizvodu dužina puta kosinus ugla između njih. Vektori su normalni kada je skalarni proizvod nula, a paralelni kada su koordinate proporcionalne.",
          formula: "a·b = x₁x₂ + y₁y₂ = |a||b| cos φ · a ⊥ b ⇔ a·b = 0",
        },
      ],
      examples: [
        {
          problem: "U trouglu su stranice a = 7, b = 5 i ugao između njih γ = 60°. Nađi treću stranicu c i površinu trougla.",
          steps: [
            {
              work: "Kosinusna teorema: c² = a² + b² − 2ab cos γ = 7² + 5² − 2·7·5·cos 60°.",
              note: "Uvrštavamo stranice a i b i ugao γ između njih u kosinusnu teoremu.",
            },
            {
              work: "cos 60° = 1/2, pa je c² = 49 + 25 − 35 = 39 i c = √39.",
              note: "Dužina je pozitivna, pa uzimamo pozitivan koren.",
            },
            {
              work: "Površina: P = [[1/2]]ab sin γ = [[1/2]]·7·5·sin 60° = [[35/2]]·[[√3/2]] = [[35√3/4]].",
              note: "Površina se računa kao polovina proizvoda stranica puta sinus ugla između njih.",
            },
            {
              work: "Približno: c ≈ 6,24 i P ≈ 15,16.",
              note: "Provera: √39 ≈ 6,245 i 35√3/4 ≈ 15,155.",
            },
          ],
          answer: "c = √39 ≈ 6,24; P = 35√3/4 ≈ 15,16",
        },
        {
          problem: "Reši jednačinu sin 2x = sin x na intervalu [0, 2π).",
          steps: [
            {
              work: "Prebacimo sve na jednu stranu: sin 2x − sin x = 0, pa primenimo sin 2x = 2 sin x cos x.",
              note: "Koristimo identitet sin 2x = 2 sin x cos x.",
            },
            {
              work: "2 sin x cos x − sin x = 0 → sin x(2 cos x − 1) = 0.",
              note: "Ne delimo jednačinu sa sin x da ne izgubimo rešenje sin x = 0.",
            },
            {
              work: "Prvi slučaj: sin x = 0 → x = 0 ili x = π na [0, 2π).",
              note: "Rešavamo prvi faktorski slučaj sin x = 0 na datom intervalu.",
            },
            {
              work: "Drugi slučaj: cos x = 1/2 → x = π/3 ili x = 5π/3 na [0, 2π).",
              note: "Drugi slučaj daje cos x = 1/2, pa nalazimo uglove u prvom i četvrtom kvadrantu.",
            },
            {
              work: "Rešenja su x ∈ {0, π/3, π, 5π/3}. Provera za x = π/3: sin(2π/3) = √3/2 = sin(π/3).",
              note: "Spisak rešenja proveravamo uvrštavanjem u polaznu jednačinu.",
            },
          ],
          answer: "x ∈ {0, π/3, π, 5π/3}",
        },
        {
          problem: "Nađi jednačinu kruga sa centrom S(2, −1) koji dodiruje pravu 3x − 4y + 5 = 0.",
          steps: [
            {
              work: "Poluprečnik kruga jednak je rastojanju centra S od tangentne prave.",
              note: "Dodirna prava je tangenta, pa je poluprečnik jednak rastojanju centra od prave.",
            },
            {
              work: "d = [[|3·2 − 4·(−1) + 5|/√(3² + (−4)²)]] = [[|6 + 4 + 5/5]] = [[15/5]] = 3.",
              note: "A = 3, B = −4, C = 5, a tačka je (x₀, y₀) = (2, −1).",
            },
            {
              work: "Dakle r = 3, pa je jednačina kruga (x − 2)² + (y + 1)² = 9.",
              note: "Uvrštavamo centar S(2, −1) i r = 3 u jednačinu kruga.",
            },
            {
              work: "Provera: rastojanje centra od prave je 3, jednako poluprečniku, pa prava zaista dodiruje krug.",
              note: "Provera potvrđuje da je prava tangenta kruga.",
            },
          ],
          answer: "(x − 2)² + (y + 1)² = 9",
        },
      ],
      watchOut: [
        "U kosinusnoj teoremi znak minus stoji ispred 2ab cos γ; ako se ugao γ povećava, stranica c se povećava, pa za γ = 90° ostaje Pitagorina teorema c² = a² + b².",
        "Kod trigonometrijskih jednačina ne deli jednačinu faktorom koji može biti nula (na primer sin x), jer tako gubiš čitavu familiju rešenja; radije faktoriši.",
        "Kod rastojanja tačke od prave prava mora biti u opštem obliku Ax + By + C = 0, a u brojiocu je apsolutna vrednost; zameni koordinate tačke, a ne koeficijente prave.",
      ],
      keyPoints: [
        "Sinusna teorema: a/sin α = b/sin β = c/sin γ = 2R; kosinusna: c² = a² + b² − 2ab cos γ.",
        "Površina trougla: P = (1/2)ab sin γ, a za pravougli P = ab/2.",
        "sin²x + cos²x = 1, sin 2x = 2 sin x cos x, cos 2x = cos²x − sin²x.",
        "Krug: (x − p)² + (y − q)² = r²; rastojanje tačke od prave: d = |Ax₀ + By₀ + C|/√(A² + B²).",
      ],
      quiz: [
        {
          prompt: "U trouglu su a = 6, b = 4 i ugao između njih γ = 60°. Koliko je c²?",
          answer: "28",
          kind: "integer",
          explanation: "c² = a² + b² − 2ab cos γ = 36 + 16 − 2·6·4·(1/2) = 52 − 24 = 28.",
          steps: [
            "Uvrsti u kosinusnu teoremu: c² = 36 + 16 − 2·6·4·cos 60°.",
            "cos 60° = 1/2 → c² = 52 − 24 = 28.",
          ],
        },
        {
          prompt: "Ako je sin α = 3/5 i α je oštar ugao, koliko je tan α? Odgovor upiši kao nesvodljiv razlomak.",
          answer: "3/4",
          kind: "fraction",
          explanation: "Iz sin²α + cos²α = 1 sledi cos²α = 1 − 9/25 = 16/25, pa je cos α = 4/5 jer je α oštar. Tada je tan α = sin α/cos α = (3/5)/(4/5) = 3/4.",
          steps: [
            "cos²α = 1 − (3/5)² = 16/25 → cos α = 4/5 (α je oštar).",
            "tan α = (3/5)/(4/5) = 3/4.",
          ],
        },
        {
          prompt: "Koliko rešenja ima jednačina sin x = 1/2 na intervalu [0, 2π)?",
          answer: "2",
          options: ["1", "3", "2", "4"],
          explanation: "Na [0, 2π) sinus je jednak 1/2 u prvom i drugom kvadrantu: x = π/6 i x = 5π/6, dakle ima tačno 2 rešenja.",
          steps: [
            "Osnovno rešenje je π/6.",
            "Sinus je pozitivan i u drugom kvadrantu, pa je drugo rešenje π − π/6 = 5π/6.",
            "Ukupno 2 rešenja na [0, 2π).",
          ],
        },
        {
          prompt: "Koliko je rastojanje tačke A(1, −2) od prave 3x − 4y + 5 = 0? Upiši decimalni broj.",
          answer: "3.2",
          kind: "decimal",
          explanation: "d = |3·1 − 4·(−2) + 5|/√(3² + (−4)²) = |3 + 8 + 5|/5 = 16/5 = 3.2.",
          steps: [
            "Uvrsti tačku u brojilac: |3·1 − 4·(−2) + 5| = |16| = 16.",
            "Imenilac: √(9 + 16) = 5.",
            "d = 16/5 = 3.2.",
          ],
        },
        {
          prompt: "Kako glasi kosinusna teorema za stranicu c i ugao γ naspram nje?",
          answer: "c² = a² + b² − 2ab cos γ",
          options: [
            "c² = a² + b² + 2ab cos γ",
            "c² = a² + b² − 2ab cos γ",
            "c/sin γ = 2R",
            "c² = a² + b² − ab sin γ",
          ],
          explanation: "Kosinusna teorema glasi c² = a² + b² − 2ab cos γ; za γ = 90° daje Pitagorinu teoremu, a za γ = 60° član je ab.",
          steps: [
            "Kosinusna teorema generalizuje Pitagorinu teoremu na proizvoljan trougao.",
            "Za ugao γ između stranica a i b važi c² = a² + b² − 2ab cos γ.",
          ],
        },
      ],
    },
    {
      slug: "sistematizacija-nizovi-analiza-i-verovatnoca",
      unitId: "s4-prijemni-intenziv",
      title: "Sistematizacija: nizovi, analiza i verovatnoća",
      summary: "Ponovićeš aritmetički i geometrijski niz, limese, izvode sa primenama, kao i kombinatoriku i verovatnoću, uz tipične prijemne zadatke iz ovih oblasti.",
      plainTalk: "Nizovi, analiza i verovatnoća na prijemnom ispitu često se ispituju kroz kratke zadatke u kojima je važno odmah prepoznati obrazac. Kod nizova treba sigurno razlikovati aritmetički od geometrijskog, znati opšti član i zbir prvih n članova, a kod beskonačnog geometrijskog niza i uslov konvergencije |q| < 1. U analizi se najviše traže limesi, izvodi sa tangentom i ekstremima, pa dobro dođe poznavanje tablice izvoda i osnovnih limesa, dok verovatnoća koristi klasičnu definiciju i osnove kombinatorike. Pre računanja pročitaj šta se tačno traži i proveri da li je odgovor u traženom obliku.",
      why: "Ove oblasti se najčešće pojavljuju u zadacima sa više delova na prijemnom ispitu, pa njihovo sigurno poznavanje direktno donosi bodove i štedi vreme.",
      uses: [
        "Rešavanje zadataka sa aritmetičkim i geometrijskim nizovima",
        "Računanje limesa, izvoda i ekstrema funkcija",
        "Određivanje verovatnoće događaja pomoću kombinacija i permutacija",
      ],
      notes: [
        {
          title: "Aritmetički i geometrijski niz",
          text: "Aritmetički niz ima stalnu razliku d između susednih članova, a geometrijski stalan količnik q. Za oba niza postoje formule za opšti član i zbir prvih n članova, a beskonačni geometrijski niz konvergira samo kada je |q| < 1.",
          formula: "aₙ = a₁ + (n − 1)d · Sₙ = [[n/2]](2a₁ + (n − 1)d) · bₙ = b₁q^{n−1} · Sₙ = b₁[[qⁿ − 1/q − 1]] (q ≠ 1) · S = [[b₁/1 − q]] (|q| < 1)",
        },
        {
          title: "Limesi i neprekidnost",
          text: "Limes funkcije opisuje ponašanje funkcije kada se argument približava nekoj vrednosti ili beskonačnosti. Kod neodređenih oblika izraze algebraske transformišemo, a dva najvažnija osnovna limesa pomažu kod trigonometrijskih i eksponencijalnih izraza.",
          formula: "lim_{x→0} [[sin x/x]] = 1 · lim_{x→∞} (1 + [[1/x]])ˣ = e · lim_{x→0} [[eˣ − 1/x]] = 1",
        },
        {
          title: "Izvod i njegove primene",
          text: "Izvod funkcije u tački je koeficijent pravca tangente i mera brzine promene funkcije. Primenjujemo pravila za zbir, proizvod, količnik i složenu funkciju, a pomoću znaka izvoda ispitujemo monotonost i lokalne ekstreme.",
          formula: "(xⁿ)′ = nxⁿ⁻¹ · (eˣ)′ = eˣ · (ln x)′ = [[1/x]] · (sin x)′ = cos x · (cos x)′ = −sin x · y − f(a) = f′(a)(x − a)",
        },
        {
          title: "Klasična verovatnoća",
          text: "Verovatnoća događaja A jednaka je odnosu broja povoljnih i broja svih jednako verovatnih ishoda. Za nezavisne događaje verovatnoća preseka je proizvod verovatnoća, a za suprotni događaj važi P(A′) = 1 − P(A).",
          formula: "P(A) = [[m/n]] · P(A∪B) = P(A) + P(B) − P(A∩B) · P(A∩B) = P(A)P(B) (nezavisni) · P(A′) = 1 − P(A)",
        },
        {
          title: "Kombinatorika",
          text: "Permutacije su rasporedi svih n različitih elemenata, kombinacije su izbori k elemenata bez obzira na redosled, a varijacije su izbori kod kojih je redosled važan. Kombinacije se često koriste u klasičnoj verovatnoći za brojanje povoljnih ishoda.",
          formula: "n! = n(n − 1)…2·1 · C(n, k) = [[n!/k!(n − k)!]] · V(n, k) = [[n!/(n − k)!]]",
        },
      ],
      examples: [
        {
          problem: "U aritmetičkom nizu je a₃ = 11 i a₈ = 26. Nađi prvi član a₁, razliku d i zbir prvih 10 članova S₁₀.",
          steps: [
            {
              work: "Koristimo aₙ = a₁ + (n − 1)d: a₃ = a₁ + 2d = 11 i a₈ = a₁ + 7d = 26.",
              note: "Iskoristimo formulu za n-ti član aritmetičkog niza.",
            },
            {
              work: "Oduzmimo jednačine: 5d = 15, pa je d = 3. Zatim a₁ = 11 − 2·3 = 5.",
              note: "Oduzimanjem jednačina eliminišemo a₁ i dobijamo razliku d.",
            },
            {
              work: "S₁₀ = [[10/2]](2a₁ + 9d) = 5·(2·5 + 9·3) = 5·(10 + 27) = 5·37 = 185.",
              note: "Uvrstimo a₁ = 5 i d = 3 u formulu za zbir prvih 10 članova.",
            },
            {
              work: "Provera: a₈ = 5 + 7·3 = 26, što odgovara zadatku.",
              note: "Proverom potvrđujemo da su nađeni a₁ i d tačni.",
            },
          ],
          answer: "a₁ = 5, d = 3, S₁₀ = 185",
        },
        {
          problem: "Data je funkcija f(x) = x³ − 3x. Nađi jednačinu tangente u tački x = 2 i lokalne ekstreme funkcije.",
          steps: [
            {
              work: "f(2) = 8 − 6 = 2; f′(x) = 3x² − 3, pa je f′(2) = 12 − 3 = 9.",
              note: "Koeficijent pravca tangente je f′(2) = 9.",
            },
            {
              work: "Tangenta: y − 2 = 9(x − 2) → y = 9x − 16.",
              note: "Jednačinu tangente dobijamo iz y − f(a) = f′(a)(x − a).",
            },
            {
              work: "Ekstremi: f′(x) = 3(x − 1)(x + 1) = 0 → x = 1 ili x = −1.",
              note: "Nule izvoda su kandidati za lokalne ekstreme.",
            },
            {
              work: "f′ > 0 za x < −1 i x > 1, a f′ < 0 za −1 < x < 1, pa je u x = −1 lokalni maksimum f(−1) = 2, a u x = 1 lokalni minimum f(1) = −2.",
              note: "Znak izvoda pokazuje rast i opadanje funkcije oko ekstrema.",
            },
          ],
          answer: "Tangenta: y = 9x − 16; lokalni maksimum (−1, 2), lokalni minimum (1, −2)",
        },
        {
          problem: "Koliko se petocifrenih brojeva može napraviti od cifara 1, 2, 3, 4, 5 bez ponavljanja? Kolika je verovatnoća da slučajno izabran takav broj bude paran?",
          steps: [
            {
              work: "Svaki raspored 5 različitih cifara je permutacija, pa brojeva ima 5! = 120.",
              note: "5! = 5·4·3·2·1 = 120.",
            },
            {
              work: "Broj je paran ako mu je poslednja cifra 2 ili 4; za poslednju cifru imamo 2 izbora, a preostale 4 cifre raspoređujemo na 4! načina.",
              note: "Paran broj završava parnom cifrom, pa za poslednju cifru biramo 2 ili 4.",
            },
            {
              work: "Povoljnih brojeva je 2·4! = 2·24 = 48.",
              note: "Preostale četiri cifre raspoređujemo na 4! načina za svaki izbor poslednje cifre.",
            },
            {
              work: "Verovatnoća je P = [[48/120]] = [[2/5]] = 0,4.",
              note: "Svi petocifreni brojevi bez ponavljanja su jednako verovatni.",
            },
          ],
          answer: "120 brojeva; P = 2/5 = 0,4",
        },
      ],
      watchOut: [
        "Kod geometrijskog niza pazi na znak i vrednost količnika: zbir beskonačnog niza računa se samo za |q| < 1, a za |q| ≥ 1 niz ne konvergira.",
        "Kod izvoda složene funkcije mora se pomnožiti izvodom unutrašnje funkcije; (sin 2x)′ = 2 cos 2x, a ne cos 2x.",
        "Kod verovatnoće i kombinatorike bitno je da li je redosled važan i da li se elementi ponavljaju: za izbor članova komisije koristimo kombinacije, a za raspored po mestima permutacije.",
      ],
      keyPoints: [
        "Aritmetički niz: aₙ = a₁ + (n − 1)d, Sₙ = (n/2)(2a₁ + (n − 1)d).",
        "Geometrijski niz: bₙ = b₁q^{n−1}, Sₙ = b₁(qⁿ − 1)/(q − 1), S = b₁/(1 − q) za |q| < 1.",
        "Osnovni limesi: lim_{x→0} sin x/x = 1 i lim_{x→0}(1 + x)^{1/x} = e; izvod je koeficijent tangente, a znak izvoda daje monotonost i ekstreme.",
        "Verovatnoća: P(A) = m/n, P(A′) = 1 − P(A), a kombinacije C(n, k) = n!/(k!(n − k)!) broje izbore bez redosleda.",
      ],
      quiz: [
        {
          prompt: "Aritmetički niz ima a₁ = 3 i d = 4. Koliko je a₁₀?",
          answer: "39",
          kind: "integer",
          explanation: "a₁₀ = a₁ + 9d = 3 + 9·4 = 3 + 36 = 39.",
          steps: [
            "Uvrsti n = 10 u formulu aₙ = a₁ + (n − 1)d.",
            "a₁₀ = 3 + 9·4 = 39.",
          ],
        },
        {
          prompt: "Koji uslov je potreban i dovoljan da beskonačni geometrijski niz b₁ + b₁q + b₁q² + … konvergira (za b₁ ≠ 0)?",
          answer: "|q| < 1",
          options: ["|q| < 1", "q > 1", "q = 1", "|q| ≤ 1"],
          explanation: "Zbir beskonačnog geometrijskog niza postoji i konačan je tačno kada je |q| < 1; tada je S = b₁/(1 − q). Za |q| ≥ 1 članovi ne teže nuli.",
          steps: [
            "Seti se formule S = b₁/(1 − q).",
            "Niz konvergira kada qⁿ → 0, a to važi tačno za |q| < 1.",
          ],
        },
        {
          prompt: "Koliko je lim_{x→0} sin(3x)/x?",
          answer: "3",
          kind: "integer",
          explanation: "Pomnožimo i podelimo sa 3: sin(3x)/x = 3·sin(3x)/(3x). Kada x → 0, i 3x → 0, pa je granična vrednost 3·1 = 3.",
          steps: [
            "Preoblikuj: sin(3x)/x = 3·sin(3x)/(3x).",
            "Kada x → 0, sin(3x)/(3x) → 1, pa je limes 3·1 = 3.",
          ],
        },
        {
          prompt: "Koliko je izvod funkcije f(x) = x·eˣ u tački x = 0?",
          answer: "1",
          options: ["0", "e", "1", "2"],
          explanation: "Po pravilu za proizvod f′(x) = 1·eˣ + x·eˣ = eˣ(1 + x). Tada je f′(0) = e⁰(1 + 0) = 1.",
          steps: [
            "f′(x) = (x)′eˣ + x(eˣ)′ = eˣ + x eˣ.",
            "f′(0) = e⁰·(1 + 0) = 1.",
          ],
        },
        {
          prompt: "Kolika je verovatnoća da pri bacanju dve poštene kocke zbir brojeva bude 7? Odgovor upiši kao nesvodljiv razlomak.",
          answer: "1/6",
          kind: "fraction",
          explanation: "Ukupno je 6·6 = 36 jednako verovatnih ishoda. Zbir 7 daju parovi (1,6), (2,5), (3,4), (4,3), (5,2), (6,1), dakle 6 povoljnih ishoda. P = 6/36 = 1/6.",
          steps: [
            "Broj svih ishoda: 36.",
            "Povoljni parovi za zbir 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) — ukupno 6.",
            "P = 6/36 = 1/6.",
          ],
        },
      ],
    },
    {
      slug: "zadaci-sa-prijemnih-rokova-ftn-i-pmf",
      unitId: "s4-prijemni-intenziv",
      title: "Zadaci sa prijemnih rokova FTN i PMF",
      summary: "Uvežbaćeš tipične zadatke sa prijemnih rokova FTN i PMF iz algebre, analize, geometrije i kombinatorike, sa naglaskom na postupak i proveru rešenja.",
      plainTalk: "Zadaci sa prijemnih rokova FTN i PMF retko su vezani za samo jednu lekciju: često spajaju jednačinu ili nejednačinu sa domenom, funkciju sa izvodom, a geometrijsku sliku sa trigonometrijom ili verovatnoćom. Zato je najvažnije da prvo prepoznaš koji tip zadatka imaš, zapišeš šta je dato i šta se traži, i tek onda biraš metodu. Uvek proveri uslove definisanosti, na kraju uvrsti rešenje i vodi računa o formatu odgovora, jer se i tačan rezultat u pogrešnom obliku često ne boduje. Trening na pravim zadacima sa vremenskim ograničenjem najbolje pokazuje gde treba još vežbe.",
      why: "Prijemni ispiti proveravaju brzinu i tačnost u prepoznavanju standardnih tipova zadataka, a upravo ova vrsta treninga najdirektnije podiže broj bodova.",
      uses: [
        "Rešavanje tipičnih zadataka sa prijemnih ispita FTN i PMF",
        "Uvežbavanje kombinovanih zadataka iz algebre i analize",
        "Samopouzdanje i brzina u prepoznavanju postupka na ispitu",
      ],
      notes: [
        {
          title: "Kako čitati prijemni zadatak",
          text: "Pre računanja izdvoji podatke, nepoznatu i uslove definisanosti, pa proceni koji obrazac zadatak podseća na ranije rešene. Ako rešenje traži oblik poput razlomka, intervala ili skupa, zapiši ga tačno u tom obliku.",
          formula: "dato → uslovi → traži se → metoda → provera",
        },
        {
          title: "Parametar i diskusija",
          text: "Zadaci sa parametrom zahtevaju da ispitaš različite slučajeve: kod kvadratne jednačine sa parametrom vodi računa o vodećem koeficijentu, diskriminanti i znaku rešenja. Često je najsigurnije rešavati po nepoznatoj koja se ponaša linearno, pa tek onda diskutovati slučajeve.",
          formula: "ax² + bx + c = 0: a = 0 → linearna; a ≠ 0 → D = b² − 4ac, x₁ + x₂ = −[[b/a]], x₁x₂ = [[c/a]]",
        },
        {
          title: "Optimizacija i nejednakosti",
          text: "Kod zadataka sa najvećom ili najmanjom vrednošću izraz poveži sa funkcijom jednog argumenta i primeni izvod ili nejednakost između aritmetičke i geometrijske sredine. Obavezno proveri da li dobijena vrednost pripada domenu i da li je zaista maksimum ili minimum.",
          formula: "[[a + b/2]] ≥ √(ab) za a, b ≥ 0; jednakost za a = b · P′(x₀) = 0 i promena znaka P′",
        },
        {
          title: "Geometrijski i kombinatorni zadaci",
          text: "U geometriji nacrtaj skicu, obeleži poznate dužine i uglove i razmisli koja teorema ih povezuje: Pitagorina, Talesova, sinusna ili kosinusna. U kombinatorici proveri da li je redosled važan, da li se elementi ponavljaju i može li se lakše brojati suprotni slučaj.",
          formula: "C(n, k) = [[n!/k!(n − k)!]] · P(A) = [[m/n]]",
        },
        {
          title: "Zamke koje koštaju bodova",
          text: "Najčešći gubitak bodova ne dolazi od teških ideja, već od sitnica: zaboravljen domen logaritma ili korena, izgubljeno rešenje pri deljenju jednačine promenljivom, pogrešan znak kod nejednakosti ili neproveren rezultat. Zato je navika da se svaki korak zapiše i proveri ono što na prijemnom pravi razliku.",
          formula: "provera: uvrsti rešenje; domen: imenilac ≠ 0, koren ≥ 0, log argument > 0",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu 2^{2x} − 3·2ˣ + 2 = 0.",
          steps: [
            {
              work: "Uvedimo smenu t = 2ˣ, gde je t > 0; tada je 2^{2x} = t².",
              note: "Zbog t = 2ˣ uvek je t pozitivno.",
            },
            {
              work: "Dobijamo t² − 3t + 2 = 0, pa je (t − 1)(t − 2) = 0 i t = 1 ili t = 2.",
              note: "Kvadratna jednačina po t ima korene t = 1 i t = 2, oba pozitivna.",
            },
            {
              work: "Vratimo smenu: 2ˣ = 1 daje x = 0, a 2ˣ = 2 daje x = 1.",
              note: "Vraćamo smenu t = 2ˣ i rešavamo elementarne eksponencijalne jednačine.",
            },
            {
              work: "Provera: za x = 0 je 1 − 3 + 2 = 0, a za x = 1 je 4 − 6 + 2 = 0. Oba rešenja su ispravna.",
              note: "Proverom u polaznoj jednačini potvrđujemo oba rešenja.",
            },
          ],
          answer: "x = 0 ili x = 1",
        },
        {
          problem: "Pravougaonik ima obim 40 cm. Koje dimenzije mu daju najveću površinu?",
          steps: [
            {
              work: "Neka su stranice a i b. Iz obima 2(a + b) = 40 sledi a + b = 20, pa je b = 20 − a, gde je 0 < a < 20.",
              note: "Iz obima izrazimo jednu stranicu preko druge.",
            },
            {
              work: "Površina je P(a) = a(20 − a) = 20a − a².",
              note: "Površina pravougaonika je proizvod stranica.",
            },
            {
              work: "P′(a) = 20 − 2a = 0 daje a = 10; za a < 10 je P′ > 0, a za a > 10 je P′ < 0, pa je to maksimum.",
              note: "Ili preko AM–GM: a·b ≤ ((a + b)/2)² = 100, sa jednakošću za a = b = 10.",
            },
            {
              work: "Za a = 10 je b = 20 − 10 = 10, pa je najveća površina kvadrat stranice 10 cm, P = 100 cm².",
              note: "Za a = 10 dobijamo kvadrat, što daje maksimalnu površinu.",
            },
          ],
          answer: "Kvadrat stranice 10 cm; najveća površina 100 cm²",
        },
        {
          problem: "Reši nejednačinu (x² − 4)/(x − 1) ≤ 0 na skupu realnih brojeva.",
          steps: [
            {
              work: "Faktorisimo brojilac: (x − 2)(x + 2)/(x − 1) ≤ 0. Kritične tačke su −2, 1 i 2, pri čemu x = 1 nije u domenu.",
              note: "Imenilac ne sme biti nula, pa je x ≠ 1.",
            },
            {
              work: "Odredimo znak na intervalima: za x < −2 izraz je negativan, na (−2, 1) pozitivan, na (1, 2) negativan, a za x > 2 pozitivan.",
              note: "Provera znakova: x = −3 daje (−), x = 0 daje (+), x = 1,5 daje (−), x = 3 daje (+).",
            },
            {
              work: "Nejednakost ≤ 0 važi na (−∞, −2] i (1, 2], pri čemu su nule brojioca −2 i 2 uključene, a x = 1 je isključeno.",
              note: "Na intervalu gde je izraz negativan ili nula nalaze se rešenja nejednačine.",
            },
            {
              work: "Provera: x = −2 daje 0, x = 1,5 daje −3,5 ≤ 0, a x = 3 daje 2,5 > 0, što potvrđuje znak intervala.",
              note: "Provera na probnim tačkama potvrđuje izabrane intervale.",
            },
          ],
          answer: "x ∈ (−∞, −2] ∪ (1, 2]",
        },
      ],
      watchOut: [
        "Kod smene poput t = 2ˣ ili t = sin x uvek zapiši uslov za t (na primer t > 0 ili −1 ≤ t ≤ 1) i odbaci rešenja koja ga krše, inače ćeš dobiti lažna rešenja.",
        "Kod nejednačine sa razlomkom nula imenioca nikada nije u rešenju: (x² − 4)/(x − 1) ≤ 0 svodi se na (x² − 4)(x − 1) ≤ 0 uz obavezan uslov x ≠ 1, pa je x = 1 isključeno.",
        "U zadacima sa parametrom ili optimizacijom proveri granične slučajeve i domen: dobijeni ekstrem mora pripadati dozvoljenom intervalu, a kod kvadratne jednačine sa parametrom ne smeš zaboraviti slučaj kada vodeći koeficijent postane nula.",
      ],
      keyPoints: [
        "Pre rešavanja izdvoji podatke, uslove definisanosti i traženi oblik odgovora.",
        "Kod smena (2ˣ, sin x, √x) zapiši i primeni uslov za novu promenljivu.",
        "Optimizaciju rešavamo izvodom ili AM–GM nejednakošću, uz proveru da je dobijena vrednost zaista ekstrem u domenu.",
        "Nejednačine sa razlomkom rešavamo metodom intervala i isključujemo nule imenioca; na kraju uvek proverimo rešenje.",
      ],
      quiz: [
        {
          prompt: "Reši jednačinu 3^{2x} − 4·3ˣ + 3 = 0. Koliko je x₁ + x₂ (zbir svih rešenja)?",
          answer: "1",
          kind: "integer",
          explanation: "Smena t = 3ˣ, t > 0 daje t² − 4t + 3 = 0, pa je t = 1 ili t = 3. Tada je x = 0 ili x = 1, a zbir je 0 + 1 = 1.",
          steps: [
            "t = 3ˣ > 0: t² − 4t + 3 = 0 → (t − 1)(t − 3) = 0 → t = 1, 3.",
            "3ˣ = 1 → x = 0; 3ˣ = 3 → x = 1.",
            "Zbir rešenja: 0 + 1 = 1.",
          ],
        },
        {
          prompt: "Za koje realne x je izraz log₂(x − 3) + √(5 − x) definisan?",
          answer: "(3, 5]",
          options: ["[3, 5]", "(3, 5]", "(3, 5)", "[3, 5)"],
          explanation: "Za logaritam mora biti x − 3 > 0, dakle x > 3, a za koren 5 − x ≥ 0, dakle x ≤ 5. Presek uslova je (3, 5].",
          steps: [
            "Argument logaritma: x − 3 > 0 → x > 3.",
            "Potkoreni izraz: 5 − x ≥ 0 → x ≤ 5.",
            "Presek: 3 < x ≤ 5, odnosno (3, 5].",
          ],
        },
        {
          prompt: "U jednakokrakom trapezu osnovice su 10 cm i 4 cm, a krak 5 cm. Kolika je površina trapeza u cm²?",
          answer: "28",
          kind: "integer",
          explanation: "Razlika osnovica je 10 − 4 = 6, pa je njena polovina 3. Visina je h = √(5² − 3²) = √16 = 4 cm. Površina je P = (10 + 4)/2·4 = 7·4 = 28 cm².",
          steps: [
            "Polovina razlike osnovica: (10 − 4)/2 = 3.",
            "Pitagorina teorema: h = √(5² − 3²) = √16 = 4 cm.",
            "P = ((10 + 4)/2)·4 = 7·4 = 28 cm².",
          ],
        },
        {
          prompt: "Koliko je lim_{x→∞} (3x² + 2x)/(x² − 1)?",
          answer: "3",
          options: ["0", "∞", "3", "2"],
          explanation: "Podelimo brojilac i imenilac sa x²: (3 + 2/x)/(1 − 1/x²). Kada x → ∞, članovi 2/x i 1/x² teže nuli, pa je limes 3/1 = 3.",
          steps: [
            "Podeli brojilac i imenilac sa x²: (3 + 2/x)/(1 − 1/x²).",
            "Kada x → ∞, 2/x → 0 i 1/x² → 0, pa je limes 3/1 = 3.",
          ],
        },
        {
          prompt: "Koliko se tročlanih komisija može izabrati od 6 muškaraca i 4 žene tako da u komisiji bude tačno jedan muškarac?",
          answer: "36",
          kind: "integer",
          explanation: "Jednog muškarca biramo na C(6, 1) = 6 načina, a dve žene na C(4, 2) = 6 načina. Ukupno je 6·6 = 36 komisija.",
          steps: [
            "Izbor muškarca: C(6, 1) = 6.",
            "Izbor dve žene: C(4, 2) = 4!/(2!·2!) = 6.",
            "Ukupno: 6·6 = 36.",
          ],
        },
      ],
    },
    {
      slug: "simulacije-pod-vremenom-i-analiza-gresaka",
      unitId: "s4-prijemni-intenziv",
      title: "Simulacije pod vremenom i analiza grešaka",
      summary: "Naučićeš kako da organizuješ simulacije prijemnog ispita pod vremenom, kako da analiziraš greške i pretvoriš ih u konkretan plan za popravku pre pravog ispita.",
      plainTalk: "Simulacija pod vremenom je trening koji najvernije oponaša pravi prijemni: sedneš sa satom, rešavaš zadatke bez prekida i kasnije pregledaš sve što nisi stigao. Poenta nije samo u broju bodova, već u tome da otkriješ gde gubiš vreme, koje tipove zadataka ne prepoznaješ dovoljno brzo i u kojim koracima praviš nepažljive greške. Posle svake simulacije napravi kratku analizu: svaku grešku razvrstaj kao grešku u znanju, u računu ili u organizaciji vremena, a zatim za nju zapiši konkretan zadatak koji ćeš ponoviti. Najveći napredak dolazi od ponavljanja istih slabih mesta posle nekoliko dana, a ne od zaredjanja novih zadataka bez osvrtanja.",
      why: "Na prijemnom ispitu odlučuju tačnost, brzina i mirnoća pod pritiskom, a ove veštine se jedino stiču kontrolisanim probama i iskrenom analizom sopstvenih grešaka.",
      uses: [
        "Organizovanje probnog ispita kod kuće sa tajmerom",
        "Vođenje evidencije grešaka po tipu i oblasti",
        "Planiranje ponavljanja slabih zadataka pred prijemni",
      ],
      notes: [
        {
          title: "Kako izvesti simulaciju",
          text: "Izaberi ceo set zadataka ili deo ispita, odredi vreme unapred i reši sve bez gledanja u rešenja i bez pauza. Na kraju upiši tačno vreme završetka i bodove po zadatku, a tek onda pregledaj rešenja.",
          formula: "vreme po zadatku = [[ukupno vreme/broj zadataka]]",
        },
        {
          title: "Prioriteti i raspodela vremena",
          text: "Na ispitu prvo prođi kroz sve zadatke i reši one koje sigurno znaš, pa se vrati težim. Ako se zaglaviš na jednom zadatku, ostavi ga i vrati se kasnije, jer svaki zadatak nosi bodove, a vreme je ograničeno.",
          formula: "minuti po bodu = [[ukupno vreme/ukupno bodova]]",
        },
        {
          title: "Provera rezultata i dimenzije",
          text: "Rešenje uvek proveri uvrštavanjem u polaznu jednačinu ili uslove, a kod tekstualnih zadataka proveri dimenzije i smisao broja. Pogrešan znak, izgubljena konstanta ili zaboravljen domen najlakše se otkriju brzom proverom nego ponovnim računanjem.",
          formula: "uvrsti rešenje u polaznu jednačinu · proveri jedinice i domen · specijalan slučaj x = 0",
        },
        {
          title: "Analiza grešaka",
          text: "Svaku grešku razvrstaj u jednu od tri grupe: nepoznato gradivo, nepažnja u računu ili loše upravljanje vremenom. Za svaku grupu napravi kratak spisak i odredi konkretne zadatke koje ćeš ponoviti kroz dan ili dva, pa posle ponavljanja uradi sličan zadatak bez gledanja u rešenje.",
          formula: "greška → uzrok (znanje / račun / vreme) → zadatak za ponavljanje → provera za 48 h",
        },
        {
          title: "Tipične zamke za proveru",
          text: "Najčešće greške na prijemnom su: kvadriranje jednačine bez provere korena, množenje nejednačine negativnim brojem bez okretanja znaka, deljenje promenljivom koja može biti nula i mešanje stepena sa eksponentom. Pre svakog ispita prođi kroz lični spisak ovih zamki.",
          formula: "√(f(x)) = g(x) → f(x) = g²(x) i g(x) ≥ 0 · a < 0: ax > b → x < [[b/a]]",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu log(x − 1) + log(x + 2) = 1, gde je log decimalni logaritam. Obrati pažnju na domen.",
          steps: [
            {
              work: "Uslovi definisanosti: x − 1 > 0 i x + 2 > 0, pa je x > 1.",
              note: "Argumenti oba logaritma moraju biti pozitivni.",
            },
            {
              work: "Zbir logaritama zapisujemo kao log((x − 1)(x + 2)) = 1, pa je (x − 1)(x + 2) = 10.",
              note: "Osnova decimalnog logaritma je 10, pa je 10¹ = 10.",
            },
            {
              work: "Raširimo: x² + x − 2 = 10 → x² + x − 12 = 0 → (x + 4)(x − 3) = 0, pa je x = 3 ili x = −4.",
              note: "Rešimo kvadratnu jednačinu i dobijamo dva kandidata za rešenje.",
            },
            {
              work: "Rešenje x = −4 ne pripada domenu x > 1, pa ga odbacujemo. Provera za x = 3: log 2 + log 5 = log 10 = 1.",
              note: "Provera odbacuje kandidata van domena i potvrđuje x = 3.",
            },
          ],
          answer: "x = 3",
        },
        {
          problem: "Učenik je rešavao nejednačinu (x − 3)/(x + 1) ≥ 2 tako što je pomnožio sa x + 1 i dobio x − 3 ≥ 2x + 2, odnosno x ≤ −5. Objasni zašto to nije ispravno i reši nejednačinu pravilno.",
          steps: [
            {
              work: "Množenje sa x + 1 nije dozvoljeno bez analize znaka, jer x + 1 može biti i negativno, pa znak nejednakosti nije poznat.",
              note: "Ispravno je sve prebaciti na jednu stranu i dovesti na zajednički imenilac.",
            },
            {
              work: "Oduzmimo 2: (x − 3)/(x + 1) − 2 ≥ 0, odnosno (x − 3 − 2(x + 1))/(x + 1) ≥ 0.",
              note: "Sve prebacimo na jednu stranu i dovedemo na zajednički imenilac.",
            },
            {
              work: "Sredimo brojilac: (x − 3 − 2x − 2)/(x + 1) = (−x − 5)/(x + 1) ≥ 0, što je ekvivalentno sa (x + 5)/(x + 1) ≤ 0.",
              note: "Množenje brojioca i imenioca sa −1 menja znak nejednakosti.",
            },
            {
              work: "Kritične tačke su −5 i −1 (x = −1 nije u domenu). Znak je negativan na (−5, −1), pa je rešenje [−5, −1).",
              note: "Provera: x = −2 daje (−5)/(−1) = 5 ≥ 2, a x = 0 daje −3 ≥ 2, što nije tačno.",
            },
          ],
          answer: "x ∈ [−5, −1); rešenje x ≤ −5 je pogrešno jer izraz x + 1 menja znak",
        },
        {
          problem: "Reši jednačinu √(x + 3) = x − 3.",
          steps: [
            {
              work: "Kvadrirajmo obe strane: x + 3 = (x − 3)² = x² − 6x + 9.",
              note: "Kvadriramo obe strane da se oslobodimo korena.",
            },
            {
              work: "Sredimo: x² − 7x + 6 = 0 → (x − 1)(x − 6) = 0 → x = 1 ili x = 6.",
              note: "Kvadriranje može da uvede lažna rešenja, pa je provera obavezna.",
            },
            {
              work: "Provera za x = 1: levo je √4 = 2, a desno 1 − 3 = −2, pa x = 1 nije rešenje.",
              note: "Provera pokazuje da x = 1 ne zadovoljava polaznu jednačinu.",
            },
            {
              work: "Provera za x = 6: levo je √9 = 3, a desno 6 − 3 = 3, pa je x = 6 rešenje.",
              note: "Uslov x − 3 ≥ 0, dakle x ≥ 3, odmah bi odbacio x = 1.",
            },
          ],
          answer: "x = 6",
        },
      ],
      watchOut: [
        "Kvadriranje jednačine sa korenom nije ekvivalentna transformacija: √(x + 3) = x − 3 posle kvadriranja daje i x = 1, ali je za x = 1 desna strana negativna, pa to rešenje mora da se odbaci.",
        "Kada u nejednačini množiš sa izrazom koji sadrži nepoznatu, ne znaš mu znak, pa se znak nejednakosti može promeniti; zato izraz prebaci na jednu stranu i radi metodom intervala.",
        "Greška u računu koja se ponavlja nije slučajnost: zapiši je u evidenciju grešaka, reši sličan zadatak za dva dana i tek kada ga rešiš bez greške smatraj da si je otklonio.",
      ],
      keyPoints: [
        "Simulacija pod vremenom: isti uslovi kao na ispitu, bez gledanja u rešenja, pa tek onda analiza.",
        "Posle simulacije razvrstaj greške na znanje, račun i vreme i za svaku odredi konkretan zadatak za ponavljanje.",
        "Provera se isplati: uvrsti rešenje, proveri domen, znak i jedinice pre nego što predaš ispit.",
        "Kvadriranje korena i množenje nejednačine promenljivom zahtevaju obaveznu proveru ili analizu znaka.",
      ],
      quiz: [
        {
          prompt: "Na prijemnom ispitu ukupno vreme je 180 minuta, a zadatak nosi 10 od 100 bodova. Ako vreme rasporediš srazmerno bodovima, koliko minuta otpada na taj zadatak?",
          answer: "18",
          kind: "integer",
          explanation: "Na jedan bod otpada 180/100 = 1,8 minuta, pa na zadatak sa 10 bodova otpada 10·1,8 = 18 minuta.",
          steps: [
            "Vreme po bodu: 180/100 = 1,8 minuta.",
            "Za 10 bodova: 10·1,8 = 18 minuta.",
          ],
        },
        {
          prompt: "Šta treba uraditi posle kvadriranja jednačine oblika √(x + 2) = x?",
          answer: "Proveriti dobijena rešenja u polaznoj jednačini jer kvadriranje može da uvede lažna rešenja",
          options: [
            "Proveriti dobijena rešenja u polaznoj jednačini jer kvadriranje može da uvede lažna rešenja",
            "Podeliti jednačinu sa x",
            "Odmah odbaciti rešenje x = 0",
            "Pomnožiti jednačinu sa x − 2",
          ],
          explanation: "Kvadriranje može da doda rešenja koja ne zadovoljavaju polaznu jednačinu, pa svako dobijeno rešenje mora da se proveri uvrštavanjem u polaznu jednačinu.",
          steps: [
            "Kvadriranjem se gubi informacija o znaku leve i desne strane.",
            "Zato se svako rešenje proverava u polaznoj jednačini √(x + 2) = x.",
          ],
        },
        {
          prompt: "Reši nejednačinu (x − 3)/(x + 1) ≤ 0 na skupu realnih brojeva. Koliki je zbir svih celih brojeva koji je zadovoljavaju?",
          answer: "6",
          kind: "integer",
          explanation: "Kritične tačke su −1 (nula imenioca, isključena) i 3. Znak izraza je negativan ili nula na (−1, 3], pa su cela rešenja 0, 1, 2, 3, a njihov zbir je 6.",
          steps: [
            "Odredi znak na intervalima: za x < −1 izraz je pozitivan, na (−1, 3) negativan, za x > 3 pozitivan.",
            "Rešenje je (−1, 3] jer x = −1 nije u domenu.",
            "Celi brojevi u rešenju: 0, 1, 2, 3; zbir 0 + 1 + 2 + 3 = 6.",
          ],
        },
        {
          prompt: "Rešava se jednačina √(2x + 3) = x. Koje rešenje treba odbaciti kao lažno?",
          answer: "x = −1",
          options: ["x = 3", "x = −3", "x = −1", "x = 1"],
          explanation: "Kvadriranjem dobijamo 2x + 3 = x², odnosno x² − 2x − 3 = 0, pa je x = 3 ili x = −1. Za x = 3: √9 = 3 je tačno; za x = −1: √1 = 1 ≠ −1, pa se x = −1 odbacuje.",
          steps: [
            "2x + 3 = x² → x² − 2x − 3 = 0 → (x − 3)(x + 1) = 0.",
            "x = 3: √(6 + 3) = 3, tačno; x = −1: √(2·(−1) + 3) = 1 ≠ −1, pa je x = −1 lažno rešenje.",
          ],
        },
        {
          prompt: "Reši jednačinu √(x + 6) = x. Koliko je jedino ispravno rešenje?",
          answer: "3",
          kind: "integer",
          explanation: "Kvadriramo: x + 6 = x², pa je x² − x − 6 = 0 i (x − 3)(x + 2) = 0, dakle x = 3 ili x = −2. Za x = 3: √9 = 3, tačno; za x = −2: √4 = 2 ≠ −2, pa se x = −2 odbacuje. Rešenje je x = 3.",
          steps: [
            "x + 6 = x² → x² − x − 6 = 0 → (x − 3)(x + 2) = 0.",
            "Provera: x = 3 daje √9 = 3 (tačno), x = −2 daje √4 = 2 ≠ −2 (lažno).",
            "Jedino rešenje je x = 3.",
          ],
        },
      ],
    },
  ],
};
