import type { GradivoGrade } from "./types";

export const grade7: GradivoGrade = {
  grade: 7,
  title: "7. razred",
  tagline: "Realni brojevi, Pitagorina teorema, polinomi, krug i proporcionalnost.",
  intro:
    "Sedmi razred uvodi realne brojeve i korene, Pitagorinu teoremu, rad sa monomima i polinomima, mnogouglove i krug, direktnu i obrnutu proporcionalnost, procentni i kamatni račun, kao i osnove statistike i verovatnoće.",
  units: [
    { id: "realni-brojevi", title: "Realni brojevi" },
    { id: "pitagorina-teorema", title: "Pitagorina teorema" },
    { id: "polinomi", title: "Polinomi" },
    { id: "mnogougao-i-krug", title: "Mnogougao i krug" },
    { id: "proporcionalnost", title: "Zavisne veličine i proporcionalnost" },
    { id: "statistika", title: "Statistika i verovatnoća" },
  ],
  lessons: [
    {
      slug: "kvadratni-koren-i-realni-brojevi",
      unitId: "realni-brojevi",
      title: "Kvadratni koren i realni brojevi",
      summary: "Naučićeš šta je kvadratni koren, šta su iracionalni brojevi i kako izgleda skup realnih brojeva R.",
      plainTalk:
        "Kvadratni koren broja je pitanje: koji broj, pomnožen sam sobom, daje taj broj? Kada pitanje nema tačan odgovor u razlomcima — kao kod √2 — dobijamo iracionalan broj. Svi racionalni i iracionalni brojevi zajedno čine realne brojeve, kojima možemo da popunimo svaku tačku brojevne prave.",
      why: "Koreni i realni brojevi pomažu da izračunaš dijagonale, rastojanja, dužine u geometriji i vrednosti u fizici.",
      uses: [
        "Dijagonala kvadrata stranice 1 je √2",
        "Površina kruga i obim koriste π",
        "Izračunavanje rastojanja i brzina",
      ],
      notes: [
        {
          title: "Kvadrat racionalnog broja",
          text: "Kvadrat broja a je a² = a × a. Kvadrat negativnog broja je pozitivan, jer se minusi množe.",
          formula: "(−3)² = 9 · (2/3)² = 4/9",
        },
        {
          title: "Kvadratni koren",
          text: "Kvadratni koren nenegativnog broja a je nenegativan broj x za koji važi x² = a. Pišemo √a = x. Koren negativnog broja nije realan broj.",
          formula: "√9 = 3 jer je 3² = 9 · √0 = 0",
        },
        {
          title: "Iracionalni brojevi",
          text: "Brojevi koji se ne mogu zapisati kao razlomak a/b su iracionalni. Njihov decimalni zapis je beskonačan i neperiodičan.",
          formula: "√2 ≈ 1,41421356… · π ≈ 3,14159265…",
        },
        {
          title: "Skup realnih brojeva R",
          text: "Realni brojevi su svi racionalni i iracionalni brojevi zajedno. Svakoj tački brojevne prave odgovara tačno jedan realan broj i obrnuto. Važi N ⊂ Z ⊂ Q ⊂ R.",
          formula: "R = Q ∪ I (I = skup iracionalnih brojeva)",
        },
        {
          title: "Aproksimacija",
          text: "Iracionalne brojeve i korene koji nisu celi često zaokružujemo na određeni broj decimala.",
          formula: "√2 ≈ 1,41 · π ≈ 3,14",
        },
      ],
      examples: [
        {
          problem: "Izračunaj √144 i √(0,25).",
          steps: [
            { work: "Tražimo broj čiji je kvadrat 144: 12² = 144, pa je √144 = 12.", note: "Koren nije negativan." },
            { work: "0,25 = 1/4, pa je √0,25 = 1/2 = 0,5.", note: "Provera: 0,5² = 0,25." },
          ],
          answer: "12 i 0,5",
        },
        {
          problem: "Između kojih celih brojeva se nalazi √20?",
          steps: [
            { work: "Potraži kvadrate oko 20: 4² = 16, 5² = 25.", note: "16 < 20 < 25." },
            { work: "Zato je 4 < √20 < 5.", note: "√20 ≈ 4,47." },
          ],
          answer: "Između 4 i 5.",
        },
      ],
      watchOut: [
        "√a je uvek nenegativan: √9 = 3, a ne ±3. (Rešenja jednačine x² = 9 jesu ±3.)",
        "Koren negativnog broja nije realan broj — √(−4) nije definisan u skupu R.",
      ],
      keyPoints: [
        "√a = x znači x² = a i x ≥ 0.",
        "Iracionalni brojevi se ne mogu zapisati kao razlomak (√2, π).",
        "R = Q ∪ I; važi N ⊂ Z ⊂ Q ⊂ R.",
        "√a se nalazi između korena susednih kvadrata.",
      ],
      practice: [{ lessonId: "pre-algebra/exponents-and-roots", label: "Koreni i stepeni" }],
    },
    {
      slug: "racunanje-sa-korenima",
      unitId: "realni-brojevi",
      title: "Računanje sa korenima",
      summary: "Naučićeš delimično korenovanje, racionalisanje imenioca i osnovne operacije sa korenima.",
      plainTalk:
        "Korene možemo da pojednostavimo kao razlomke: ako unutar korena ima savršen kvadrat, izvučemo ga napolje. √50 = √(25 × 2) = 5√2. Kada je koren u imeniocu razlomka, množimo gore i dole tim istim korenom kako bismo ga uklonili — to zovemo racionalisanje imenioca.",
      why: "Uprošćeni koreni olakšavaju računanje u geometriji, fizici i zadacima sa dijagonalama i rastojanjima.",
      uses: [
        "Izračunavanje dijagonale kvadrata i kvadra",
        "Uprošćavanje izraza sa korenima u zadacima",
        "Tačniji rezultati bez zaokruživanja",
      ],
      notes: [
        {
          title: "Množenje i deljenje korena",
          text: "Koren proizvoda je proizvod korena, a koren količnika je količnik korena (za nenegativne brojeve).",
          formula: "√a × √b = √(a × b) · √a / √b = √(a / b)",
        },
        {
          title: "Delimično korenovanje",
          text: "Iz korena izvučemo najveći savršeni kvadrat koji deli broj pod korenom.",
          formula: "√72 = √(36 × 2) = 6√2 · √50 = 5√2",
        },
        {
          title: "Sabiranje i oduzimanje korena",
          text: "Sabiramo samo korene sa istim brojem pod korenom — kao slične članove.",
          formula: "3√2 + 5√2 = 8√2 · 2√3 + √12 = 2√3 + 2√3 = 4√3",
        },
        {
          title: "Racionalisanje imenioca",
          text: "Kada je u imeniocu koren, proširimo razlomak tim korenom da imenilac postane ceo broj.",
          formula: "1/√2 = √2/2 · 3/√5 = 3√5/5",
        },
        {
          title: "Vađenje ispred zagrade",
          text: "Zajednički koren možemo izvući ispred zagrade.",
          formula: "√8 + √18 = 2√2 + 3√2 = 5√2",
        },
      ],
      examples: [
        {
          problem: "Uprosti √72 + √18.",
          steps: [
            { work: "√72 = √(36 × 2) = 6√2.", note: "36 je najveći savršen kvadrat u 72." },
            { work: "√18 = √(9 × 2) = 3√2.", note: "9 je savršen kvadrat u 18." },
            { work: "6√2 + 3√2 = 9√2.", note: "Sabiramo koeficijente ispred istog korena." },
          ],
          answer: "9√2",
        },
        {
          problem: "Racionališi imenilac razlomka 6/√3.",
          steps: [
            { work: "Proširi razlomak sa √3: (6 × √3)/(√3 × √3).", note: "Imenilac postaje √9 = 3." },
            { work: "= 6√3 / 3 = 2√3.", note: "Podeli 6 sa 3." },
          ],
          answer: "2√3",
        },
      ],
      watchOut: [
        "√a + √b nije jednako √(a + b): √9 + √16 = 7, a √25 = 5.",
        "Kod √(a × b) koren važi za ceo proizvod — ne možeš izvući koren samo iz jednog činioca ako drugi nije savršen kvadrat.",
      ],
      keyPoints: [
        "√a × √b = √(ab); √a / √b = √(a/b).",
        "Delimično korenovanje: izvuci najveći savršen kvadrat.",
        "Sabiramo samo korene sa istim radikandom.",
        "Racionalisanje: pomnoži brojilac i imenilac korenom iz imenioca.",
      ],
    },
    {
      slug: "pitagorina-teorema",
      unitId: "pitagorina-teorema",
      title: "Pitagorina teorema",
      summary: "Naučićeš iskaz i primenu Pitagorine teoreme na trouglove, kvadrat, pravougaonik, romb i trapez.",
      plainTalk:
        "Zamisli pravougli trougao i kvadrate napravljene nad svakom njegovom stranicom. Pitagora je otkrio da je površina najvećeg kvadrata (nad hipotenuzom) jednaka zbiru površina druga dva kvadrata. Zato važi: hipotenuza na kvadrat jednaka je zbiru kateta na kvadrat.",
      why: "Pitagorina teorema pomaže da izračunaš dijagonale, visine, rastojanja i dužine koje ne možeš direktno da izmeriš.",
      uses: [
        "Izračunavanje dijagonale TV ekrana",
        "Dužina stepenica ili rampe",
        "Rastojanje između dve tačke na karti",
      ],
      notes: [
        {
          title: "Iskaz Pitagorine teoreme",
          text: "U pravouglom trouglu kvadrat hipotenuze jednak je zbiru kvadrata kateta. Hipotenuza je najduža stranica, naspram pravog ugla.",
          formula: "c² = a² + b² · c = √(a² + b²)",
        },
        {
          title: "Računanje katete",
          text: "Ako tražimo katetu, oduzmemo kvadrat druge katete od kvadrata hipotenuze.",
          formula: "a² = c² − b² · a = √(c² − b²)",
        },
        {
          title: "Pitagorine trojke",
          text: "Neki celi brojevi zadovoljavaju Pitagorinu teoremu — to su Pitagorine trojke.",
          formula: "3, 4, 5 · 5, 12, 13 · 8, 15, 17 · 7, 24, 25",
        },
        {
          title: "Dijagonala kvadrata i kvadra",
          text: "Dijagonala kvadrata stranice a je a√2. Prostorna dijagonala kvadra sa ivicama a, b, c je √(a² + b² + c²).",
          formula: "d = a√2 · D = √(a² + b² + c²)",
        },
        {
          title: "Primena na druge figure",
          text: "U jednakokrakom trouglu visina deli osnovicu na dva jednaka dela. U rombu dijagonale se seku pod pravim uglom i polove se. U jednakokrakom trapezu visina formira pravougli trougao sa krakom.",
          formula: "jednakokraki trougao: h² + (a/2)² = b²",
        },
      ],
      examples: [
        {
          problem: "U pravouglom trouglu katete su 6 cm i 8 cm. Kolika je hipotenuza?",
          steps: [
            { work: "c² = a² + b² = 6² + 8².", note: "Uvrsti katete." },
            { work: "c² = 36 + 64 = 100.", note: "Saberi kvadrate." },
            { work: "c = √100 = 10 cm.", note: "Hipotenuza je 10 cm." },
          ],
          answer: "10 cm",
        },
        {
          problem: "Hipotenuza je 13 cm, a jedna kateta 5 cm. Kolika je druga kateta?",
          steps: [
            { work: "a² = c² − b² = 13² − 5².", note: "Tražimo katetu." },
            { work: "a² = 169 − 25 = 144.", note: "Oduzmi kvadrate." },
            { work: "a = √144 = 12 cm.", note: "Druga kateta je 12 cm." },
          ],
          answer: "12 cm",
        },
      ],
      watchOut: [
        "Pitagorina teorema važi samo za pravougli trougao — hipotenuza je uvek naspram pravog ugla.",
        "Ne sabiraj hipotenuzu sa katetom: c² = a² + b², a ne c = a + b.",
      ],
      keyPoints: [
        "c² = a² + b² (c je hipotenuza).",
        "Kateta: a = √(c² − b²).",
        "Dijagonala kvadrata: d = a√2.",
        "Trojke 3-4-5, 5-12-13, 8-15-17 olakšavaju računanje.",
      ],
      practice: [{ lessonId: "algebra/rational-expressions-and-radicals", label: "Koreni i radikali" }],
    },
    {
      slug: "rastojanje-dve-tacke",
      unitId: "pitagorina-teorema",
      title: "Rastojanje dve tačke u koordinatnom sistemu",
      summary: "Naučićeš da izračunaš rastojanje između dve tačke pomoću Pitagorine teoreme.",
      plainTalk:
        "Zamisli da su dve tačke na karti. Rastojanje između njih je kao dijagonala pravougaonika čije su stranice razlike njihovih x i y koordinata. Zato rastojanje računamo pomoću Pitagorine teoreme.",
      why: "Ova formula pomaže da izračunaš udaljenost između mesta na karti, tačaka na ekranu ili pozicija u igri.",
      uses: [
        "Udaljenost između dve tačke na karti",
        "Dizajn i crtanje u koordinatnom sistemu",
        "Kretanje likova u računarskim igrama",
      ],
      notes: [
        {
          title: "Koordinatni sistem",
          text: "Ravan je podeljena na koordinatni sistem sa x-osom (horizontalna) i y-osom (vertikalna), koje se seku u koordinatnom početku O(0, 0). Svaka tačka ima uređen par koordinata (x, y).",
          formula: "A(x₁, y₁) · B(x₂, y₂)",
        },
        {
          title: "Rastojanje između dve tačke",
          text: "Rastojanje dve tačke A(x₁, y₁) i B(x₂, y₂) izračunavamo kao hipotenuzu pravouglog trougla sa katetama |x₂ − x₁| i |y₂ − y₁|.",
          formula: "d(A, B) = √((x₂ − x₁)² + (y₂ − y₁)²)",
        },
        {
          title: "Rastojanje tačke od koordinatnog početka",
          text: "Za tačku A(x, y), rastojanje od O(0, 0) je jednostavno √(x² + y²).",
          formula: "d(O, A) = √(x² + y²)",
        },
        {
          title: "Rastojanje na x-osi ili y-osi",
          text: "Ako tačke imaju istu y-koordinatu, rastojanje je razlika x-koordinata; ako imaju istu x-koordinatu, razlika y-koordinata.",
          formula: "A(1, 3), B(5, 3) → d = |5 − 1| = 4",
        },
      ],
      examples: [
        {
          problem: "Izračunaj rastojanje između tačaka A(1, 2) i B(4, 6).",
          steps: [
            { work: "x₂ − x₁ = 4 − 1 = 3; y₂ − y₁ = 6 − 2 = 4.", note: "Razlike koordinata su katete." },
            { work: "d² = 3² + 4² = 9 + 16 = 25.", note: "Pitagorina teorema." },
            { work: "d = √25 = 5.", note: "Rastojanje je 5 jedinica." },
          ],
          answer: "5",
        },
        {
          problem: "Koliko je tačka A(3, 4) udaljena od koordinatnog početka?",
          steps: [
            { work: "d(O, A) = √(x² + y²) = √(3² + 4²).", note: "x = 3, y = 4." },
            { work: "d = √(9 + 16) = √25 = 5.", note: "Rastojanje je 5." },
          ],
          answer: "5",
        },
      ],
      watchOut: [
        "Kvadriraj celu razliku: (x₂ − x₁)², a ne x₂² − x₁².",
        "Rastojanje je uvek pozitivno — kvadratni koren uzimamo nenegativan.",
      ],
      keyPoints: [
        "d(A, B) = √((x₂ − x₁)² + (y₂ − y₁)²).",
        "d(O, A) = √(x² + y²).",
        "Formula je direktna primena Pitagorine teoreme.",
      ],
    },
    {
      slug: "monomi-i-polinomi",
      unitId: "polinomi",
      title: "Monomi i polinomi",
      summary: "Naučićeš šta su monomi i polinomi, stepen polinoma i sabiranje, oduzimanje i množenje polinoma.",
      plainTalk:
        "Monom je jedan član kao 3x² — broj puta slovo na stepen. Polinom je zbir više monoma, na primer 2x² − 5x + 3. Polinome sabiraš tako što sabereš slične članove (one sa istim slovom i stepenom), a množiš tako što svaki član prvog polinoma pomnožiš svakim članom drugog.",
      why: "Polinomi su jezik algebre — pomoću njih zapisujemo formule, površine, cene i odnose između veličina.",
      uses: [
        "Formule za površinu i zapreminu",
        "Računanje troškova i prihoda",
        "Programiranje i matematički modeli",
      ],
      notes: [
        {
          title: "Monom",
          text: "Monom je proizvod broja (koeficijenta) i stepena promenljivih. Stepen monoma je zbir izložilaca promenljivih.",
          formula: "−5x³y² → koeficijent −5, stepen 3 + 2 = 5",
        },
        {
          title: "Polinom i stepen polinoma",
          text: "Polinom je zbir monoma. Stepen polinoma je najveći stepen njegovih članova. Polinom je sređen kada su članovi poređani po opadajućim stepenima.",
          formula: "P(x) = 2x³ − 5x² + x − 4 → stepen 3",
        },
        {
          title: "Sabiranje i oduzimanje polinoma",
          text: "Sabiramo i oduzimamo slične članove — one sa istim promenljivima i istim stepenima. Kod oduzimanja znak minus važi za svaki član u zagradi.",
          formula: "(3x² + 2x − 5) + (x² − 4x + 1) = 4x² − 2x − 4 · (3x² + 2x) − (x² − 5x) = 2x² + 7x",
        },
        {
          title: "Množenje monoma i polinoma",
          text: "Monom puta monom: pomnožimo koeficijente i saberemo izložioce istih promenljivih. Monom puta polinom: monom pomnožimo svakim članom polinoma.",
          formula: "2a² × 3a³ = 6a⁵ · 3x(2x − 5) = 6x² − 15x",
        },
        {
          title: "Množenje dva polinoma",
          text: "Svaki član prvog polinoma pomnožimo svakim članom drugog polinoma, pa saberemo slične članove.",
          formula: "(x + 2)(x − 3) = x² − 3x + 2x − 6 = x² − x − 6",
        },
      ],
      examples: [
        {
          problem: "Saberi polinome (3x² + 2x − 5) i (x² − 4x + 1).",
          steps: [
            { work: "Grupisi slične članove: (3x² + x²) + (2x − 4x) + (−5 + 1).", note: "Isti stepeni idu zajedno." },
            { work: "4x² − 2x − 4.", note: "Rezultat je sređen polinom." },
          ],
          answer: "4x² − 2x − 4",
        },
        {
          problem: "Pomnoži (x + 2)(x − 3).",
          steps: [
            { work: "x × x = x², x × (−3) = −3x.", note: "Prvi član puta oba." },
            { work: "2 × x = 2x, 2 × (−3) = −6.", note: "Drugi član puta oba." },
            { work: "x² − 3x + 2x − 6 = x² − x − 6.", note: "Saberi slične članove." },
          ],
          answer: "x² − x − 6",
        },
      ],
      watchOut: [
        "Kod oduzimanja polinoma znak minus primeni na svaki član: (3x² + 2x) − (x² − 5x) = 3x² + 2x − x² + 5x.",
        "x² + x nije 2x² — sabiraju se samo članovi sa istim stepenom.",
      ],
      keyPoints: [
        "Monom = koeficijent × stepen promenljivih; polinom = zbir monoma.",
        "Stepen polinoma je najveći stepen člana.",
        "Slični članovi imaju iste promenljive i iste stepene.",
        "Polinomi se množe distributivno: svaki sa svakim.",
      ],
      practice: [{ lessonId: "algebra/polynomials-and-factoring", label: "Polinomi i faktoring" }],
    },
    {
      slug: "formule-i-faktorisanje",
      unitId: "polinomi",
      title: "Formule i rastavljanje na činioce",
      summary: "Naučićeš formule za kvadrat binoma i razliku kvadrata i kako se polinomi rastavljaju na činioce.",
      plainTalk:
        "Neke polinome ne moraš množiti član po član — postoje gotove formule koje ti skraćuju posao. Kvadrat zbira (a + b)² uvek je a² + 2ab + b². A razlika kvadrata a² − b² uvek se rastavlja kao (a − b)(a + b). Rastavljanje na činioce je obrnuti postupak od množenja.",
      why: "Formule i rastavljanje na činioce olakšavaju računanje, skraćivanje razlomaka i rešavanje jednačina.",
      uses: [
        "Brže računanje kvadrata brojeva (npr. 101²)",
        "Skraćivanje algebarskih razlomaka",
        "Rešavanje jednačina i zadataka sa površinama",
      ],
      notes: [
        {
          title: "Kvadrat zbira",
          text: "Kvadrat zbira dva broja jednak je zbiru kvadrata i dvostrukog proizvoda.",
          formula: "(a + b)² = a² + 2ab + b²",
        },
        {
          title: "Kvadrat razlike",
          text: "Kvadrat razlike dva broja jednak je zbiru kvadrata umanjenom za dvostruki proizvod.",
          formula: "(a − b)² = a² − 2ab + b²",
        },
        {
          title: "Razlika kvadrata",
          text: "Razlika kvadrata dva broja jednaka je proizvodu njihovog zbira i razlike.",
          formula: "(a + b)(a − b) = a² − b²",
        },
        {
          title: "Izvlačenje zajedničkog činioca",
          text: "Ako svi članovi polinoma imaju zajednički činilac, izvučemo ga ispred zagrade.",
          formula: "6x² − 9x = 3x(2x − 3) · 4a²b + 8ab² = 4ab(a + 2b)",
        },
        {
          title: "Grupisanje",
          text: "Kod polinoma sa četiri člana često pomaže grupisanje po dva i izvlačenje zajedničkog činioca iz svake grupe.",
          formula: "x³ + x² + 3x + 3 = x²(x + 1) + 3(x + 1) = (x + 1)(x² + 3)",
        },
      ],
      examples: [
        {
          problem: "Rastavi na činioce x² − 16.",
          steps: [
            { work: "Prepoznaj razliku kvadrata: x² − 4².", note: "a = x, b = 4." },
            { work: "(x − 4)(x + 4).", note: "Formula a² − b² = (a − b)(a + b)." },
          ],
          answer: "(x − 4)(x + 4)",
        },
        {
          problem: "Rastavi na činioce 6x² − 9x.",
          steps: [
            { work: "Zajednički činilac oba člana je 3x.", note: "3 deli i 6 i 9, a x je u oba člana." },
            { work: "6x² − 9x = 3x(2x − 3).", note: "Provera množenjem: 3x × 2x − 3x × 3 = 6x² − 9x." },
          ],
          answer: "3x(2x − 3)",
        },
        {
          problem: "Izračunaj (2x + 3)².",
          steps: [
            { work: "Primeni formulu (a + b)² = a² + 2ab + b².", note: "a = 2x, b = 3." },
            { work: "a² = 4x², 2ab = 2 × 2x × 3 = 12x, b² = 9.", note: "Izračunaj svaki član." },
            { work: "4x² + 12x + 9.", note: "Rezultat." },
          ],
          answer: "4x² + 12x + 9",
        },
      ],
      watchOut: [
        "(a + b)² nije a² + b² — nedostaje član 2ab!",
        "Kod razlike kvadrata ne zaboravi da je to proizvod zbira i razlike: x² − 9 = (x − 3)(x + 3).",
      ],
      keyPoints: [
        "(a ± b)² = a² ± 2ab + b².",
        "a² − b² = (a − b)(a + b).",
        "Prvo uvek proveri postoji li zajednički činilac.",
        "Grupisanje: izvuci zajednički činilac iz svake grupe.",
      ],
      practice: [
        { lessonId: "algebra/polynomials-and-factoring", label: "Rastavljanje na činioce" },
        { lessonId: "algebra/factoring-harder-quadratics", label: "Teži faktoring" },
      ],
    },
    {
      slug: "mnogougao",
      unitId: "mnogougao-i-krug",
      title: "Mnogougao i pravilan mnogougao",
      summary: "Naučićeš zbir uglova mnogougla, broj dijagonala i svojstva pravilnog mnogougla.",
      plainTalk:
        "Mnogougao sa n stranica možeš da podeliš na trouglove povlačenjem dijagonala iz jednog temena — uvek dobiješ n − 2 trougla. Zato je zbir uglova (n − 2) × 180°. Pravilan mnogougao ima sve stranice i sve uglove jednake, kao pravilni šestougao u saću pčela.",
      why: "Osobine mnogouglova koriste se u dizajnu, arhitekturi, izradi pločica i konstrukcijama.",
      uses: [
        "Saće pčela (pravilni šestougao)",
        "Saobraćajni znakovi i pločice",
        "Parket i mozaici",
      ],
      notes: [
        {
          title: "Zbir unutrašnjih i spoljašnjih uglova",
          text: "Zbir unutrašnjih uglova mnogougla sa n stranica je (n − 2) × 180°. Zbir spoljašnjih uglova svakog mnogougla je 360°.",
          formula: "S_u = (n − 2) × 180° · S_s = 360°",
        },
        {
          title: "Broj dijagonala",
          text: "Dijagonala spaja dva nesusedna temena. Iz svakog temena može se povući n − 3 dijagonala, a ukupan broj dijagonala je n(n − 3)/2.",
          formula: "D = n(n − 3) / 2",
        },
        {
          title: "Pravilan mnogougao",
          text: "Pravilan mnogougao ima sve stranice jednake i sve unutrašnje uglove jednake. Ima i upisanu i opisanu kružnicu sa istim centrom.",
          formula: "sve stranice a, svi unutrašnji uglovi jednaki",
        },
        {
          title: "Uglovi pravilnog mnogougla",
          text: "Centralni ugao je 360°/n, unutrašnji ugao je 180° − 360°/n, a spoljašnji ugao je 360°/n.",
          formula: "α_c = 360°/n · α_u = (n − 2) × 180°/n · α_s = 360°/n",
        },
        {
          title: "Obim i površina pravilnog mnogougla",
          text: "Obim je n × a. Površina se računa preko karakterističnog trougla (stranica a, apotema r, poluprečnik opisane kružnice R): P = (n × a × r)/2 = (O × r)/2.",
          formula: "O = n × a · P = (O × r) / 2",
        },
        {
          title: "Posebni slučajevi",
          text: "Pravilan trougao (jednakostranični): P = a²√3/4. Kvadrat: P = a². Pravilan šestougao: P = (3a²√3)/2.",
          formula: "trougao: P = a²√3/4 · šestougao: P = 3a²√3/2",
        },
      ],
      examples: [
        {
          problem: "Koliki je zbir unutrašnjih uglova i broj dijagonala osmougla?",
          steps: [
            { work: "n = 8: S_u = (8 − 2) × 180° = 6 × 180° = 1080°.", note: "Zbir unutrašnjih uglova." },
            { work: "D = 8 × (8 − 3) / 2 = 8 × 5 / 2 = 20.", note: "Broj dijagonala je 20." },
          ],
          answer: "1080° i 20 dijagonala.",
        },
        {
          problem: "Koliki su centralni, unutrašnji i spoljašnji ugao pravilnog šestougla?",
          steps: [
            { work: "α_c = 360° / 6 = 60°.", note: "Centralni ugao." },
            { work: "α_s = 360° / 6 = 60°.", note: "Spoljašnji ugao." },
            { work: "α_u = 180° − 60° = 120°.", note: "Unutrašnji ugao." },
          ],
          answer: "Centralni 60°, unutrašnji 120°, spoljašnji 60°.",
        },
      ],
      watchOut: [
        "Formula za zbir uglova je (n − 2) × 180°, a ne n × 180°.",
        "Broj dijagonala iz jednog temena je n − 3, a ukupan broj dijagonala je n(n − 3)/2 (deli se sa 2 jer se svaka dijagonala broji dva puta).",
      ],
      keyPoints: [
        "Zbir unutrašnjih uglova: (n − 2) × 180°; spoljašnjih: 360°.",
        "Broj dijagonala: D = n(n − 3)/2.",
        "Centralni ugao = 360°/n; unutrašnji = 180° − 360°/n.",
        "Površina pravilnog mnogougla: P = (O × r)/2.",
      ],
    },
    {
      slug: "krug",
      unitId: "mnogougao-i-krug",
      title: "Krug: obim, površina, luk i isečak",
      summary: "Naučićeš formule za obim i površinu kruga, dužinu kružnog luka, površinu isečka i kružnog prstena.",
      plainTalk:
        "Krug ima svoje posebno pravilo: obim je uvek oko 3,14 puta veći od prečnika. Taj broj zovemo π. Zato je obim O = 2rπ, a površina P = r²π. Ako uzmeš samo deo kruga — kao krišku pice — to je kružni isečak, a njegova površina je odgovarajući deo pune površine kruga.",
      why: "Formule za krug koriste se za točkove, cevi, tanjire, bazene, saksije i sve okrugle predmete.",
      uses: [
        "Dužina oboda točka bicikla",
        "Površina okruglog stola ili tepiha",
        "Količina materijala za okrugli deo mašine",
      ],
      notes: [
        {
          title: "Obim kruga",
          text: "Obim kruga je proizvod prečnika i broja π, odnosno dva puta poluprečnika i π.",
          formula: "O = 2 × r × π = d × π · π ≈ 3,14",
        },
        {
          title: "Površina kruga",
          text: "Površina kruga je poluprečnik na kvadrat pomnožen brojem π.",
          formula: "P = r² × π",
        },
        {
          title: "Dužina kružnog luka",
          text: "Luk je deo kružnice. Dužina luka nekog centralnog ugla α deo je celog obima.",
          formula: "l = (α / 360°) × 2rπ = (r × π × α) / 180°",
        },
        {
          title: "Kružni isečak",
          text: "Isečak je deo kruga između dva poluprečnika. Njegova površina je isti deo pune površine kruga.",
          formula: "P_i = (α / 360°) × r²π",
        },
        {
          title: "Kružni prsten",
          text: "Prsten je deo između dve koncentrične kružnice (poluprečnika R i r, R > r).",
          formula: "P_prstena = π × (R² − r²)",
        },
      ],
      examples: [
        {
          problem: "Izračunaj obim i površinu kruga sa poluprečnikom 5 cm.",
          steps: [
            { work: "O = 2 × r × π = 2 × 5 × π = 10π cm.", note: "Približno 31,4 cm." },
            { work: "P = r² × π = 25π cm².", note: "Približno 78,5 cm²." },
          ],
          answer: "O = 10π cm, P = 25π cm²",
        },
        {
          problem: "Kolika je površina kružnog isečka sa poluprečnikom 6 cm i centralnim uglom 60°?",
          steps: [
            { work: "P_i = (60° / 360°) × r²π.", note: "Isečak je 1/6 kruga." },
            { work: "P_i = (1/6) × 36π = 6π cm².", note: "Približno 18,84 cm²." },
          ],
          answer: "6π cm²",
        },
      ],
      watchOut: [
        "U formuli za površinu koristi se poluprečnik na kvadrat, a ne prečnik: P = r²π, a ne d²π.",
        "α u formuli za isečak mora biti centralni ugao u stepenima, a ne dužina luka.",
      ],
      keyPoints: [
        "O = 2rπ; P = r²π.",
        "Luk: l = (α/360°) × 2rπ.",
        "Isečak: P_i = (α/360°) × r²π.",
        "Prsten: P = π(R² − r²).",
      ],
    },
    {
      slug: "direktna-proporcionalnost",
      unitId: "proporcionalnost",
      title: "Koordinatni sistem i direktna proporcionalnost",
      summary: "Naučićeš koordinatni sistem, pojam direktne proporcionalnosti y = kx i kako izgleda njen grafik.",
      plainTalk:
        "Direktna proporcionalnost znači da kada se jedna veličina poveća dva puta, i druga se poveća dva puta. Ako 1 kg jabuka košta 60 dinara, 2 kg koštaju 120, a 3 kg 180. Njihov odnos je uvek isti: y/x = 60. Zato je to prava linija koja prolazi kroz koordinatni početak.",
      why: "Direktna proporcionalnost pomaže da izračunaš cenu po kilogramu, pređeni put, potrošnju i slične zavisnosti.",
      uses: [
        "Cena voća po kilogramu",
        "Rastojanje = brzina × vreme (pri stalnoj brzini)",
        "Količina materijala za više komada",
      ],
      notes: [
        {
          title: "Koordinatni sistem",
          text: "Ravan je podeljena na koordinatni sistem sa x-osom i y-osom koje se seku u tački O(0, 0). Svaka tačka ima koordinate (x, y). Ravan je podeljena na četiri kvadranta.",
          formula: "O(0, 0) · A(x, y)",
        },
        {
          title: "Direktna proporcionalnost",
          text: "Za dve veličine x i y kažemo da su direktno proporcionalne ako je njihov količnik stalan: y/x = k, odnosno y = k × x. Broj k je koeficijent direktne proporcionalnosti.",
          formula: "y = k × x · k = y / x (k ≠ 0)",
        },
        {
          title: "Grafik direktne proporcionalnosti",
          text: "Grafik funkcije y = kx je prava linija koja prolazi kroz koordinatni početak O(0, 0). Ako je k > 0, prava raste; ako je k < 0, prava opada.",
          formula: "y = kx → prava kroz (0, 0) i (1, k)",
        },
        {
          title: "Računanje nepoznate vrednosti",
          text: "Ako znamo k, lako računamo y za dato x ili x za dato y.",
          formula: "y = 60x: x = 4 → y = 240 · y = 180 → x = 3",
        },
      ],
      examples: [
        {
          problem: "Ako 3 kg jabuka koštaju 180 dinara, napiši formulu direktne proporcionalnosti i izračunaj cenu 5 kg.",
          steps: [
            { work: "k = cena / masa = 180 / 3 = 60 dinara po kilogramu.", note: "Koeficijent proporcionalnosti." },
            { work: "Formula: y = 60 × x.", note: "y je cena, x je masa u kg." },
            { work: "Za x = 5: y = 60 × 5 = 300 dinara.", note: "5 kg košta 300 dinara." },
          ],
          answer: "y = 60x; 5 kg košta 300 dinara.",
        },
        {
          problem: "Data je direktna proporcionalnost y = 4x. Popuni tabelu za x = 0, 1, 2 i 3 i opiši grafik.",
          steps: [
            { work: "y = 4 × 0 = 0, y = 4, y = 8, y = 12.", note: "Uvrsti svako x." },
            { work: "Tačke: (0, 0), (1, 4), (2, 8), (3, 12).", note: "Sve leže na pravoj kroz koordinatni početak." },
            { work: "Grafik je prava koja raste jer je k = 4 > 0.", note: "Prolazi kroz O(0, 0)." },
          ],
          answer: "Tačke (0, 0), (1, 4), (2, 8), (3, 12); grafik je rastuća prava kroz početak.",
        },
      ],
      watchOut: [
        "Grafik direktne proporcionalnosti uvek prolazi kroz koordinatni početak (0, 0).",
        "Direktna proporcionalnost ne znači da su x i y jednaki — znači da im je količnik stalan.",
      ],
      keyPoints: [
        "Direktna proporcionalnost: y = kx, odnosno y/x = k.",
        "Grafik je prava kroz koordinatni početak.",
        "k > 0 → raste; k < 0 → opada.",
        "k je jedinična vrednost (cena za 1, put za 1 sat…).",
      ],
      practice: [{ lessonId: "pre-algebra/slope-and-lines", label: "Nagib i prave" }],
    },
    {
      slug: "obrnuta-proporcionalnost",
      unitId: "proporcionalnost",
      title: "Obrnuta proporcionalnost",
      summary: "Naučićeš pojam obrnute proporcionalnosti y = k/x i kako izgleda njen grafik.",
      plainTalk:
        "Obrnuta proporcionalnost je kada jedna veličina raste, a druga se smanjuje tako da im je proizvod uvek isti. Ako 6 radnika posao završi za 10 dana, proizvod je 60. Za 12 radnika trebaće 5 dana — duplo više radnika, duplo manje dana. Grafik je kriva linija koja se zove hiperbola.",
      why: "Obrnuta proporcionalnost pomaže da izračunaš koliko radnika, vremena ili brzine treba kada se jedna veličina menja.",
      uses: [
        "Broj radnika i vreme potrebno za posao",
        "Brzina i vreme putovanja na istom rastojanju",
        "Broj česmi i vreme punjenja bazena",
      ],
      notes: [
        {
          title: "Obrnuta proporcionalnost",
          text: "Dve veličine x i y su obrnuto proporcionalne ako im je proizvod stalan: x × y = k, odnosno y = k / x (k ≠ 0, x ≠ 0).",
          formula: "y = k / x · x × y = k",
        },
        {
          title: "Grafik obrnute proporcionalnosti",
          text: "Grafik funkcije y = k/x je hiperbola sa dve grane. Za k > 0 grane su u prvom i trećem kvadrantu, a za k < 0 u drugom i četvrtom. Grafik nikada ne seče koordinatne ose.",
          formula: "y = k/x → hiperbola (dve grane)",
        },
        {
          title: "Računanje nepoznate vrednosti",
          text: "Ako znamo k, računamo y za dato x ili x za dato y. Kada se x poveća n puta, y se smanji n puta.",
          formula: "y = 60/x: x = 12 → y = 5 · y = 3 → x = 20",
        },
        {
          title: "Razlika od direktne proporcionalnosti",
          text: "Direktna: količnik je stalan (y/x = k). Obrnuta: proizvod je stalan (x × y = k).",
          formula: "direktna: y/x = k · obrnuta: x × y = k",
        },
      ],
      examples: [
        {
          problem: "6 radnika završi posao za 10 dana. Koliko dana treba 12 radnika?",
          steps: [
            { work: "x × y = k → 6 × 10 = 60.", note: "Koeficijent obrnute proporcionalnosti." },
            { work: "y = 60 / x. Za x = 12: y = 60 / 12 = 5.", note: "Duplo više radnika — duplo manje dana." },
          ],
          answer: "5 dana",
        },
        {
          problem: "Automobil brzinom 60 km/h pređe put za 2 sata. Koliko mu treba brzinom 80 km/h?",
          steps: [
            { work: "k = 60 × 2 = 120 (pređeni put u km).", note: "Brzina × vreme = pređeni put." },
            { work: "t = 120 / 80 = 1,5 sati.", note: "Sat i po, odnosno 1 sat i 30 minuta." },
          ],
          answer: "1,5 sati (1 sat i 30 minuta)",
        },
      ],
      watchOut: [
        "Kod obrnute proporcionalnosti proizvod je stalan, a ne količnik: 6 × 10 = 60, a ne 60/10.",
        "Grafik obrnute proporcionalnosti nije prava linija, već hiperbola i ne prolazi kroz koordinatni početak.",
      ],
      keyPoints: [
        "Obrnuta proporcionalnost: x × y = k, odnosno y = k/x.",
        "Grafik je hiperbola sa dve grane.",
        "Kada x raste, y se smanjuje tako da proizvod ostaje isti.",
        "Direktna: y/x = k; obrnuta: x × y = k.",
      ],
    },
    {
      slug: "procenti-i-kamate",
      unitId: "proporcionalnost",
      title: "Procentni i kamatni račun",
      summary: "Naučićeš procentni račun i osnovnu formulu za kamatni račun.",
      plainTalk:
        "Procenat je stoti deo nečega: 5% znači 5 od svakih 100. Kada ti banka daje kamatu, to je procenat od novca koji si uložio. Ako uložiš 10.000 dinara uz 5% godišnje, za godinu dana dobićeš 500 dinara kamate — kao da ti je neko platio 5 dinara na svakih 100 uloženih.",
      why: "Procenti i kamate su svuda: popusti, porezi, kamate u banci, krediti i štednja.",
      uses: [
        "Računanje popusta u prodavnici",
        "Kamate na štednju u banci",
        "Porez i procenti u računima",
      ],
      notes: [
        {
          title: "Pojam procenta",
          text: "Procenat (oznaka %) je stoti deo broja. p% nekog broja x je (p/100) × x.",
          formula: "p% od x = (p × x) / 100",
        },
        {
          title: "Osnovni elementi procentnog računa",
          text: "U procentnom računu imamo osnovu (ceo iznos), procenat i procentni iznos (deo).",
          formula: "P = (p × G) / 100, gde je G osnova, p procenat, P deo",
        },
        {
          title: "Nalaženje procenta",
          text: "Ako znamo deo i osnovu, procenat računamo kao (deo/osa) × 100.",
          formula: "p = (P / G) × 100",
        },
        {
          title: "Kamata",
          text: "Kamatni račun je primena procentnog: glavnica K, kamatna stopa p (godišnji procenat) i vreme t u godinama daju kamatu I.",
          formula: "I = (K × p × t) / 100 · ukupna suma = K + I",
        },
        {
          title: "Računanje kamate za mesece",
          text: "Ako je vreme dato u mesecima, koristi se formula sa 12 meseci (godišnja stopa podeljena na 12).",
          formula: "I = (K × p × m) / (100 × 12)",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 15% od 2.400 dinara.",
          steps: [
            { work: "p% od x = (p × x) / 100 = (15 × 2.400) / 100.", note: "Uvrsti p = 15, x = 2.400." },
            { work: "15 × 2.400 = 36.000, 36.000 / 100 = 360.", note: "15% od 2.400 je 360 dinara." },
          ],
          answer: "360 dinara",
        },
        {
          problem: "Majica košta 2.000 dinara. Kolika je cena posle popusta od 20%?",
          steps: [
            { work: "Popust = 20% od 2.000 = (20 × 2.000)/100 = 400 dinara.", note: "Najpre izračunaj popust." },
            { work: "Nova cena = 2.000 − 400 = 1.600 dinara.", note: "Ili: 80% × 2.000 = 1.600." },
          ],
          answer: "1.600 dinara",
        },
        {
          problem: "Uloženo je 10.000 dinara uz godišnju kamatu 5%. Kolika je kamata za 2 godine?",
          steps: [
            { work: "I = (K × p × t) / 100.", note: "K = 10.000, p = 5, t = 2." },
            { work: "I = (10.000 × 5 × 2) / 100 = 100.000 / 100 = 1.000.", note: "Kamata je 1.000 dinara." },
          ],
          answer: "1.000 dinara",
        },
      ],
      watchOut: [
        "Procenat se uvek računa od osnove — kod popusta je osnova originalna cena, a ne nova cena.",
        "Kod kamate pazi na jedinice vremena: ako je stopa godišnja, a vreme u mesecima, koristi formulu sa 12 meseci.",
      ],
      keyPoints: [
        "p% od x = (p × x) / 100.",
        "Procenat = (deo / osnova) × 100.",
        "Kamata: I = (K × p × t) / 100 (t u godinama).",
        "Posle popusta od p% cena je (100 − p)% od originalne.",
      ],
      practice: [{ lessonId: "decimals-percents/percents-in-real-life", label: "Procenti u svakodnevnom životu" }],
    },
    {
      slug: "statistika-i-verovatnoca",
      unitId: "statistika",
      title: "Statistika i verovatnoća",
      summary: "Naučićeš aritmetičku sredinu, medijanu, mod i osnovni pojam verovatnoće događaja.",
      plainTalk:
        "Aritmetička sredina je kao kada podeliš ukupno vreme svih trkača brojem trkača — dobiješ prosek. Medijana je broj u sredini kada sve podatke poređaš od najmanjeg do najvećeg. Mod je broj koji se najčešće ponavlja. Verovatnoća govori koliko su šanse da se nešto desi — od 0 (nemoguće) do 1 (sigurno).",
      why: "Statistika pomaže da razumeš podatke u vestima, sportu i ocenama, a verovatnoća da proceniš šanse u igrama i životu.",
      uses: [
        "Prosečna ocena na kraju godine",
        "Prognoza vremena i sportske statistike",
        "Šansa da dobiješ određeni broj na kockici",
      ],
      notes: [
        {
          title: "Aritmetička sredina",
          text: "Aritmetička sredina je količnik zbira svih podataka i njihovog broja.",
          formula: "x̄ = (x₁ + x₂ + … + xₙ) / n",
        },
        {
          title: "Medijana",
          text: "Medijana je vrednost koja se nalazi u sredini uređenog niza od najmanjeg do najvećeg. Ako je broj podataka paran, medijana je prosečna vrednost dva srednja broja.",
          formula: "uređen niz: 3, 5, 7, 9, 11 → medijana 7",
        },
        {
          title: "Mod",
          text: "Mod je vrednost koja se u nizu pojavljuje najčešće. Niz može imati jedan, više ili nijedan mod.",
          formula: "2, 4, 4, 6, 7 → mod 4",
        },
        {
          title: "Verovatnoća događaja",
          text: "Verovatnoća događaja A je količnik broja povoljnih ishoda i broja svih mogućih ishoda. Uvek je između 0 i 1.",
          formula: "P(A) = broj povoljnih ishoda / broj svih mogućih ishoda · 0 ≤ P(A) ≤ 1",
        },
        {
          title: "Nemoguć i siguran događaj",
          text: "Nemoguć događaj ima verovatnoću 0, a siguran događaj verovatnoću 1. Zbir verovatnoća suprotnih događaja je 1.",
          formula: "P(nemoguće) = 0 · P(sigurno) = 1 · P(A) + P(A′) = 1",
        },
      ],
      examples: [
        {
          problem: "Za niz podataka 4, 7, 7, 9, 13 nađi aritmetičku sredinu, medijanu i mod.",
          steps: [
            { work: "Zbir = 4 + 7 + 7 + 9 + 13 = 40; sredina = 40 / 5 = 8.", note: "Pet podataka." },
            { work: "Niz je već uređen; srednji (treći) broj je 7 → medijana 7.", note: "Dva podatka su manja, dva veća." },
            { work: "Broj 7 se pojavljuje dva puta → mod 7.", note: "Najčešća vrednost." },
          ],
          answer: "Sredina 8, medijana 7, mod 7.",
        },
        {
          problem: "U kutiji su 3 crvene i 2 plave kuglice. Kolika je verovatnoća da nasumično izvučeš crvenu kuglicu?",
          steps: [
            { work: "Ukupno kuglica: 3 + 2 = 5.", note: "Broj svih mogućih ishoda." },
            { work: "Povoljni ishodi: 3 crvene.", note: "Broj povoljnih ishoda." },
            { work: "P = 3 / 5 = 0,6 = 60%.", note: "Verovatnoća je 3/5." },
          ],
          answer: "3/5 (60%)",
        },
      ],
      watchOut: [
        "Medijana se traži samo u uređenom nizu — prvo poređaj podatke od najmanjeg do najvećeg.",
        "Verovatnoća ne može biti veća od 1 ni manja od 0; 3/5 je 0,6, a ne 5/3.",
      ],
      keyPoints: [
        "Aritmetička sredina = zbir / broj podataka.",
        "Medijana = srednji član uređenog niza.",
        "Mod = najčešća vrednost.",
        "P(A) = povoljni ishodi / svi mogući ishodi; 0 ≤ P(A) ≤ 1.",
      ],
    },
  ],
};
