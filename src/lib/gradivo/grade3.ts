import type { GradivoGrade } from "./types";

export const grade3: GradivoGrade = {
  grade: 3,
  title: "3. razred",
  tagline: "Brojevi do 1000, pismeno računanje, razlomci i geometrija ugla i trougla.",
  intro:
    "U trećem razredu gradivo se širi na brojeve do 1000. Učiš mesnu vrednost, zaokruživanje i rimske brojeve, pismeno sabiranje, oduzimanje, množenje i deljenje, deljenje sa ostatkom, razlomke, uglove, vrste trouglova, krug i kružnicu, kao i pretvaranje mernih jedinica.",
  units: [
    { id: "brojevi-do-1000", title: "Brojevi do 1000" },
    { id: "racunanje-do-1000", title: "Računanje do 1000" },
    { id: "razlomci", title: "Razlomci" },
    { id: "geometrija", title: "Geometrija" },
    { id: "mere", title: "Merenje i mere" },
  ],
  lessons: [
    {
      slug: "brojevi-do-1000",
      unitId: "brojevi-do-1000",
      title: "Brojevi do 1000",
      summary: "Naučićeš stotine, desetice i jedinice, čitanje, pisanje, poređenje i zaokruživanje brojeva do 1000.",
      plainTalk:
        "Kada brojeva postane mnogo, pravimo veće grupe. Deset desetica je jedna stotina. Broj 472 znači 4 stotine, 7 desetica i 2 jedinice. Kada porediš dva broja, prvo gledaš koliko imaju stotina, pa desetica, pa jedinica — kao kada porediš kutije po veličini.",
      why: "Brojevi do 1000 pomažu ti da računaš cene, rastojanja i vreme u minutima i sekundama.",
      uses: [
        "Čitanje cene bicikla ili telefona",
        "Merenje udaljenosti u metrima (npr. 850 m)",
        "Računanje koliko sekundi ima 15 minuta",
      ],
      notes: [
        {
          title: "Mesna vrednost: stotina, desetica, jedinica",
          text: "Brojeve do 1000 pišemo sa tri cifre. Mesna vrednost svake cifre zavisi od mesta: prva cifra su stotine (S), druga desetice (D), treća jedinice (J).",
          formula: "472 = 4 stotine + 7 desetica + 2 jedinice",
        },
        {
          title: "Čitanje i pisanje",
          text: "Broj 472 čitamo „četiristo sedamdeset dva“. Kada nema desetica ili jedinica, na to mesto pišemo 0: 305 = 3 stotine, 0 desetica, 5 jedinica.",
          formula: "305 = 3 S + 0 D + 5 J",
        },
        {
          title: "Poređenje brojeva do 1000",
          text: "Prvo uporedi stotine. Ako su stotine jednake, uporedi desetice. Ako su i one jednake, uporedi jedinice.",
          formula: "472 < 538 · 615 < 641 · 289 < 291",
        },
        {
          title: "Zaokruživanje na desetice",
          text: "Gledaj cifru jedinica: ako je 0–4, ostavi deseticu istu; ako je 5–9, povećaj deseticu za 1, a jedinice zamijeni nulom.",
          formula: "362 ≈ 360 · 368 ≈ 370",
        },
        {
          title: "Zaokruživanje na stotine",
          text: "Gledaj cifru desetica: ako je 0–4, stotina ostaje ista; ako je 5–9, povećaj stotinu za 1.",
          formula: "342 ≈ 300 · 368 ≈ 400",
        },
      ],
      examples: [
        {
          problem: "Koji broj ima 5 stotina, 3 desetice i 8 jedinica?",
          steps: [
            { work: "5 stotina = 500, 3 desetice = 30, 8 jedinica = 8.", note: "Rastavi broj na mesne vrednosti." },
            { work: "500 + 30 + 8 = 538.", note: "Saberi dobijene delove." },
          ],
          answer: "538",
        },
        {
          problem: "Zaokruži broj 368 na najbližu deseticu i na najbližu stotinu.",
          steps: [
            { work: "Za deseticu gledaj jedinice: 8 ≥ 5, pa deseticu 6 povećavamo na 7.", note: "368 ≈ 370." },
            { work: "Za stotinu gledaj desetice: 6 ≥ 5, pa stotinu 3 povećavamo na 4.", note: "368 ≈ 400." },
          ],
          answer: "Na desetice 370, na stotine 400.",
        },
      ],
      watchOut: [
        "Kod 305 ne preskači nulu — ona pokazuje da nema desetica.",
        "Kada zaokružuješ na stotinu, ne gledaj jedinice (kao kod zaokruživanja na deseticu), već desetice.",
      ],
      keyPoints: [
        "Stotine, desetice i jedinice su mesne vrednosti cifara u broju do 1000.",
        "Brojeve poredimo od najveće mesne vrednosti ka najmanjoj.",
        "Kod zaokruživanja: cifre 0–4 zaokružuju nadole, cifre 5–9 nagore.",
      ],
    },
    {
      slug: "rimski-brojevi",
      unitId: "brojevi-do-1000",
      title: "Rimski brojevi",
      summary: "Naučićeš rimski brojeve I, V, X, L, C, D, M i pravila za pisanje brojeva do 1000.",
      plainTalk:
        "Rimljani nisu pisali brojeve ciframa kao mi, već slovima. I je jedan, V je pet, X je deset, a C je sto. Kada manje slovo stoji ispred većeg, oduzima se (IV = 4); kada stoji iza većeg, dodaje se (VI = 6).",
      why: "Rimske brojeve nalaziš na starim satovima, na zgradama, u naslovima knjiga i u imenima vekova.",
      uses: [
        "Brojevi na satu (I–XII)",
        "Godine i vekovi (XXI vek)",
        "Oznake poglavlja u knjigama",
      ],
      notes: [
        {
          title: "Osnovni rimski brojevi",
          text: "Svako slovo ima svoju vrednost.",
          formula: "I = 1 · V = 5 · X = 10 · L = 50 · C = 100 · D = 500 · M = 1000",
        },
        {
          title: "Sabiranje i oduzimanje",
          text: "Kada je manje slovo iza većeg, vrednosti se sabiraju. Kada je manje slovo ispred većeg, manja vrednost se oduzima.",
          formula: "VI = 5 + 1 = 6 · IV = 5 − 1 = 4 · XV = 10 + 5 = 15 · IX = 10 − 1 = 9",
        },
        {
          title: "Pravila pisanja",
          text: "I, X, C i M mogu da se ponove najviše tri puta zaredom. V, L i D se ne ponavljaju. Oduzimaju se samo manje vrednosti od većih, i to samo I od V i X, X od L i C, C od D i M.",
          formula: "III = 3 · XXX = 30 · XL = 40 · XC = 90 · CD = 400",
        },
        {
          title: "Brojevi do 1000",
          text: "Veći brojevi se grade kombinovanjem pravila: 49 = XL (40) + IX (9), 2026 = MM (2000) + XX (20) + VI (6).",
          formula: "XLIX = 49 · MMXXVI = 2026",
        },
      ],
      examples: [
        {
          problem: "Zapiši broj 49 rimskim ciframa.",
          steps: [
            { work: "49 = 40 + 9.", note: "Rastavi na desetice i jedinice." },
            { work: "40 = XL, a 9 = IX.", note: "X pre L daje 40, I pre X daje 9." },
            { work: "Sastavi: XLIX.", note: "Veći deo ide prvi." },
          ],
          answer: "XLIX",
        },
        {
          problem: "Koji broj je zapisan kao CDXIV?",
          steps: [
            { work: "CD = 500 − 100 = 400.", note: "C je ispred D, pa se oduzima." },
            { work: "XIV = 10 + 4 = 14.", note: "X je 10, IV je 4." },
            { work: "400 + 14 = 414.", note: "Saberi delove." },
          ],
          answer: "414",
        },
      ],
      watchOut: [
        "IV je 4, a VI je 6 — sve zavisi od toga koje slovo je prvo.",
        "Isti znak ne pišemo više od tri puta: 4 je IV, a ne IIII; 9 je IX, a ne VIIII.",
      ],
      keyPoints: [
        "I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.",
        "Manje slovo ispred većeg se oduzima, a iza većeg se dodaje.",
        "V, L i D se ne ponavljaju; I, X, C, M najviše tri puta.",
      ],
    },
    {
      slug: "sabiranje-i-oduzimanje-do-1000",
      unitId: "racunanje-do-1000",
      title: "Usmeno i pismeno sabiranje i oduzimanje do 1000",
      summary: "Naučićeš da sabiraš i oduzimaš trocifrene brojeve usmeno i pismeno, sa prelazom i bez prelaza.",
      plainTalk:
        "Pismeno sabiranje je kao slaganje kockica u kolone: jedinice pod jedinice, desetice pod desetice, stotine pod stotine. Kada u koloni dobiješ 10 ili više, upišeš samo zadnju cifru, a „pamtiš“ jednu za sledeću kolonu. Kod oduzimanja, ako ne možeš da oduzmeš, pozajmiš jednu od veće kolone.",
      why: "Pismeno računanje omogućava da tačno izračunaš i velike brojeve, bez kalkulatora.",
      uses: [
        "Sabiranje većih cena u prodavnici",
        "Računanje koliko je novca ostalo posle kupovine",
        "Sabiranje poena na kraju takmičenja",
      ],
      notes: [
        {
          title: "Usmeno sabiranje",
          text: "Brojeve rastavljamo na stotine, desetice i jedinice pa sabiramo delove.",
          formula: "340 + 250 = (300 + 200) + (40 + 50) = 500 + 90 = 590",
        },
        {
          title: "Pismeno sabiranje",
          text: "Pišemo brojeve jedan ispod drugog, poravnate po jedinicama. Sabiramo od jedinica ka stotinama. Ako je zbir u koloni veći od 9, pišemo cifru jedinica, a deseticu prenosimo u sledeću kolonu.",
          formula: "347 + 286 = 633 (7 + 6 = 13 → pišemo 3, pamtimo 1)",
        },
        {
          title: "Usmeno oduzimanje",
          text: "Oduzimamo delove redom: prvo stotine, zatim desetice i jedinice.",
          formula: "780 − 250 = (700 − 200) + (80 − 50) = 530",
        },
        {
          title: "Pismeno oduzimanje",
          text: "Oduzimamo od jedinica ka stotinama. Ako je cifra umanjenika manja, pozajmljujemo 1 deseticu (ili stotinu) iz veće kolone.",
          formula: "523 − 178 = 345 (3 − 8 ne može → pozajmljujemo: 13 − 8 = 5)",
        },
        {
          title: "Provera",
          text: "Sabiranje proveravamo oduzimanjem, a oduzimanje sabiranjem.",
          formula: "347 + 286 = 633 → 633 − 286 = 347",
        },
      ],
      examples: [
        {
          problem: "Izračunaj pismeno 347 + 286.",
          steps: [
            { work: "Jedinice: 7 + 6 = 13 → pišemo 3, pamtimo 1 deseticu.", note: "Prelaz preko desetice." },
            { work: "Desetice: 4 + 8 + 1 = 13 → pišemo 3, pamtimo 1 stotinu.", note: "Ne zaboravi prenesenu deseticu." },
            { work: "Stotine: 3 + 2 + 1 = 6.", note: "Rezultat je 633." },
          ],
          answer: "633",
        },
        {
          problem: "Izračunaj pismeno 523 − 178.",
          steps: [
            { work: "Jedinice: 3 − 8 ne možemo, pa pozajmljujemo deseticu: 13 − 8 = 5.", note: "Od 2 desetice ostaje 1." },
            { work: "Desetice: 1 − 7 ne možemo, pa pozajmljujemo stotinu: 11 − 7 = 4.", note: "Od 5 stotina ostaje 4." },
            { work: "Stotine: 4 − 1 = 3.", note: "Rezultat je 345. Provera: 345 + 178 = 523." },
          ],
          answer: "345",
        },
      ],
      watchOut: [
        "Kod pismenog sabiranja ne zaboravi da dodaš prenesenu deseticu ili stotinu.",
        "Kod oduzimanja uvek prvo proveri da li je gornja cifra veća; ako nije, pozajmi od sledeće kolone.",
      ],
      keyPoints: [
        "Brojeve pišemo poravnate po mesnim vrednostima.",
        "Sabiranje i oduzimanje idu od jedinica ka stotinama.",
        "Kod prelaza pamtimo i prenosimo deseticu u sledeću kolonu.",
        "Rezultat uvek proveri obrnutom operacijom.",
      ],
      practice: [
        { lessonId: "arithmetic/addition-warm-up", label: "Sabiranje većih brojeva" },
        { lessonId: "arithmetic/subtraction-steps", label: "Oduzimanje korak po korak" },
      ],
    },
    {
      slug: "mnozenje-i-deljenje-jednocifrenim",
      unitId: "racunanje-do-1000",
      title: "Množenje i deljenje jednocifrenim brojem",
      summary: "Naučićeš usmeno i pismeno množenje i deljenje trocifrenih brojeva jednocifrenim brojem.",
      plainTalk:
        "Kada množiš 213 sa 3, ne moraš sve da sabiraš tri puta. Pomnoži svaku mesnu vrednost pojedinačno: 3 × 3 = 9, 3 × 1 = 3, 3 × 2 = 6 — pa je rezultat 639. Kod deljenja ideš obrnuto: deliš od najveće mesne vrednosti i kreneš s leve strane.",
      why: "Množenje i deljenje jednocifrenim brojem pomažu ti da brzo izračunaš količine i podeliš ih na jednake delove.",
      uses: [
        "Koliko novca treba za 3 ista sladoleda",
        "Podela 648 čokoladica na 4 kutije",
        "Računanje koliko dana ima 7 nedelja",
      ],
      notes: [
        {
          title: "Usmeno množenje",
          text: "Broj rastavimo na stotine, desetice i jedinice i svaki deo pomnožimo jednocifrenim brojem.",
          formula: "213 × 3 = (200 × 3) + (10 × 3) + (3 × 3) = 600 + 30 + 9 = 639",
        },
        {
          title: "Pismeno množenje",
          text: "Množimo od jedinica ka stotinama. Ako proizvod pređe 9, pišemo cifru jedinica, a desetice prenosimo u sledeću kolonu.",
          formula: "148 × 4 = 592 (8 × 4 = 32 → pišemo 2, pamtimo 3)",
        },
        {
          title: "Usmeno deljenje",
          text: "Delimo delove redom od najveće mesne vrednosti.",
          formula: "840 ÷ 4 = (800 ÷ 4) + (40 ÷ 4) = 200 + 10 = 210",
        },
        {
          title: "Pismeno deljenje",
          text: "Deljenje počinjemo od prve cifre s leve strane (ili prve dve ako prva nije dovoljna). Svaki korak zapisujemo iznad cifre koju delimo.",
          formula: "846 ÷ 3 = 282 (8 ÷ 3 = 2, ostatak 2; 24 ÷ 3 = 8; 6 ÷ 3 = 2)",
        },
        {
          title: "Provera",
          text: "Deljenje proveravamo množenjem količnika i delioca, a množenje deljenjem.",
          formula: "846 ÷ 3 = 282 → 282 × 3 = 846",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 148 × 4.",
          steps: [
            { work: "Jedinice: 8 × 4 = 32 → pišemo 2, pamtimo 3.", note: "Prelaz u desetice." },
            { work: "Desetice: 4 × 4 = 16, plus 3 = 19 → pišemo 9, pamtimo 1.", note: "Ne zaboravi prenetu trojku." },
            { work: "Stotine: 1 × 4 = 4, plus 1 = 5.", note: "Rezultat je 592." },
          ],
          answer: "592",
        },
        {
          problem: "Podeli pismeno 846 sa 3.",
          steps: [
            { work: "8 ÷ 3 = 2, ostatak 2 → iznad 8 pišemo 2.", note: "Ostatak 2 prenosimo na sledeću cifru: 24." },
            { work: "24 ÷ 3 = 8 → iznad 4 pišemo 8.", note: "Bez ostatka." },
            { work: "6 ÷ 3 = 2 → iznad 6 pišemo 2.", note: "Količnik je 282. Provera: 282 × 3 = 846." },
          ],
          answer: "282",
        },
      ],
      watchOut: [
        "Kod 148 × 4 ne zaboravi da dodaš prenetu deseticu iz prethodne kolone.",
        "Deljenje ide od najveće mesne vrednosti (s leva), a množenje od jedinica (s desna).",
      ],
      keyPoints: [
        "Kod množenja jednocifrenim brojem množimo svaku mesnu vrednost i prenosimo desetice.",
        "Kod deljenja počinjemo od prve cifre s leve strane.",
        "Množenje i deljenje proveravamo jedno drugim.",
      ],
    },
    {
      slug: "deljenje-sa-ostatkom",
      unitId: "racunanje-do-1000",
      title: "Deljenje sa ostatkom",
      summary: "Naučićeš da deliš sa ostatkom i da proveriš rezultat pomoću veze deljenik = delilac × količnik + ostatak.",
      plainTalk:
        "Kada nešto ne može da se podeli tačno na jednake delove, nešto nam ostane. Ako 13 kockica deliš na 4 jednake gomile, u svakoj će biti 3 kockice, a 1 će ostati. Taj ostatak je uvek manji od broja gomila.",
      why: "Deljenje sa ostatkom pomaže kada deliš stvari koje ne mogu da se podele na ceo broj — novac, bombone, metre.",
      uses: [
        "Deljenje 17 bombona na 5 drugara",
        "Pakovanje 100 jaja u kutije od 6 mesta",
        "Računanje koliko nedelja ima 30 dana",
      ],
      notes: [
        {
          title: "Deljenje sa ostatkom",
          text: "Deljenik uvek možemo zapisati kao delilac × količnik + ostatak, pri čemu je ostatak manji od delioca.",
          formula: "deljenik = delilac × količnik + ostatak · 0 ≤ ostatak < delilac",
        },
        {
          title: "Kako zapisujemo",
          text: "Ostatak pišemo pored količnika, najčešće posle slova „r“ (ili u zagradi).",
          formula: "47 ÷ 6 = 7 (r 5), jer je 6 × 7 + 5 = 47",
        },
        {
          title: "Pismeno deljenje sa ostatkom",
          text: "Radimo isto kao kod običnog deljenja, a kada dođemo do kraja, poslednji ostatak je ostatak deljenja. Važno je da bude manji od delioca.",
          formula: "125 ÷ 4: 12 ÷ 4 = 3; 5 ÷ 4 = 1, ostatak 1 → 31 (r 1)",
        },
        {
          title: "Provera",
          text: "Rezultat proveravamo tako što pomnožimo delilac i količnik i dodamo ostatak. Moramo dobiti deljenik.",
          formula: "31 × 4 + 1 = 125",
        },
        {
          title: "Nalaženje deljenika",
          text: "Ako znamo delilac, količnik i ostatak, deljenik nalazimo po formuli.",
          formula: "delilac 7, količnik 8, ostatak 3 → 7 × 8 + 3 = 59",
        },
      ],
      examples: [
        {
          problem: "Podeli 47 sa 6 i napiši količnik i ostatak.",
          steps: [
            { work: "6 × 7 = 42, a 6 × 8 = 48.", note: "Najbliži manji proizvod je 42." },
            { work: "47 − 42 = 5.", note: "Ostatak je 5, manji od delioca 6." },
            { work: "Provera: 6 × 7 + 5 = 47.", note: "Zapis: 47 ÷ 6 = 7 (r 5)." },
          ],
          answer: "Količnik 7, ostatak 5.",
        },
        {
          problem: "Koji broj podeljen sa 7 daje količnik 8 i ostatak 3?",
          steps: [
            { work: "deljenik = delilac × količnik + ostatak.", note: "Uvrsti poznate vrednosti." },
            { work: "deljenik = 7 × 8 + 3 = 56 + 3 = 59.", note: "Provera: 59 ÷ 7 = 8 (r 3)." },
          ],
          answer: "59",
        },
      ],
      watchOut: [
        "Ostatak mora biti manji od delioca. Ako dobiješ ostatak 6 pri deljenju sa 6, možeš podeliti još jednu celu šestorku.",
        "Kada deliš pismeno, ne zaboravi da svaki ostatak iz jedne kolone preneseš u sledeću.",
      ],
      keyPoints: [
        "deljenik = delilac × količnik + ostatak.",
        "Ostatak je uvek manji od delioca.",
        "Rezultat proveravamo množenjem i dodavanjem ostatka.",
      ],
    },
    {
      slug: "jednacine-i-nejednacine",
      unitId: "racunanje-do-1000",
      title: "Složenije jednačine i nejednačine",
      summary: "Naučićeš da rešavaš jednačine sa množenjem i deljenjem i nejednačine u skupu prirodnih brojeva.",
      plainTalk:
        "Zamisli jednačinu kao vagu koja mora ostati u ravnoteži. Ako je sa jedne strane x pomnožen sa 4, a sa druge 20, podelićemo obe strane sa 4 i dobiti x = 5. Kada jednačina ima više koraka, prvo sklanjamo sabiranje i oduzimanje, pa onda množimo ili delimo.",
      why: "Jednačine i nejednačine pomažu da nađeš nepoznatu količinu u svakodnevnim problemima.",
      uses: [
        "Koliko svesaka možeš kupiti za 300 dinara",
        "Koliko sati treba da putuješ ako pređeš 240 km",
        "Koliko kesa ti treba za 48 jabuka",
      ],
      notes: [
        {
          title: "Jednačina sa množenjem",
          text: "Ako je nepoznat činilac, proizvod podelimo poznatim činiocem.",
          formula: "4 × x = 20 → x = 20 ÷ 4 = 5",
        },
        {
          title: "Jednačina sa deljenjem",
          text: "Ako je nepoznat deljenik, količnik pomnožimo deliocem. Ako je nepoznat delilac, deljenik podelimo količnikom.",
          formula: "x ÷ 6 = 7 → x = 7 × 6 = 42 · 36 ÷ x = 4 → x = 36 ÷ 4 = 9",
        },
        {
          title: "Jednačina u dva koraka",
          text: "Prvo uklonimo sabiranje ili oduzimanje (suprotnom operacijom na obe strane), pa onda podelimo ili pomnožimo.",
          formula: "5 × x + 7 = 42 → 5 × x = 35 → x = 7",
        },
        {
          title: "Nejednačina",
          text: "Kod nejednačine rešavamo slično, ali pazimo na znak (<, >, ≤, ≥). Rešenje je skup brojeva.",
          formula: "3 × x < 15 → x < 5 → x ∈ {1, 2, 3, 4}",
        },
        {
          title: "Provera rešenja",
          text: "Rešenje jednačine uvek uvrstimo u polaznu jednačinu i proverimo da li je jednakost tačna.",
          formula: "5 × 7 + 7 = 42 ✓",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu 5 × x + 7 = 42.",
          steps: [
            { work: "Prvo ukloni +7: od obe strane oduzmi 7.", note: "5 × x = 42 − 7 = 35." },
            { work: "Sada podeli obe strane sa 5.", note: "x = 35 ÷ 5 = 7." },
            { work: "Provera: 5 × 7 + 7 = 35 + 7 = 42.", note: "Rešenje je tačno." },
          ],
          answer: "x = 7",
        },
        {
          problem: "Koji prirodni brojevi zadovoljavaju nejednačinu 4 × x ≤ 20?",
          steps: [
            { work: "Podeli obe strane sa 4: x ≤ 5.", note: "Znak ≤ ostaje isti jer delimo pozitivnim brojem." },
            { work: "Prirodni brojevi do 5 su 1, 2, 3, 4 i 5.", note: "Svi oni zadovoljavaju nejednačinu." },
          ],
          answer: "x ∈ {1, 2, 3, 4, 5}",
        },
      ],
      watchOut: [
        "Kod 5 × x + 7 = 42 nemoj prvo deliti sa 5 ceo izraz — prvo skloni +7, pa deli.",
        "Kod nejednačine proveri da li rešenje treba da budu svi prirodni brojevi manji od granice (ne uključuje granicu ako je znak <).",
      ],
      keyPoints: [
        "Suprotne operacije poništavaju jedna drugu.",
        "Kod jednačine u dva koraka prvo sklanjamo sabiranje/oduzimanje, pa množimo/delimo.",
        "Rešenje uvek proveri u polaznoj jednačini.",
      ],
    },
    {
      slug: "razlomci",
      unitId: "razlomci",
      title: "Razlomci: brojilac i imenilac",
      summary: "Naučićeš da zapisuješ razlomke, porediš razlomke jednakih imenilaca ili brojilaca i nalaziš deo celine.",
      plainTalk:
        "Razlomak je kao komad torte: imenilac (dole) kaže na koliko smo jednakih delova podelili tortu, a brojilac (gore) kaže koliko smo komada uzeli. Kada dva razlomka imaju iste imenioce, veći je onaj sa većim brojiocem — više komada iste veličine.",
      why: "Razlomci pomažu da podelimo tortu, izmerimo deo sata ili izračunamo deo novca.",
      uses: [
        "Podela pice na 8 delova i uzimanje 3",
        "Računanje koliko je 3/4 sata u minutima",
        "Određivanje dela puta koji je pređen",
      ],
      notes: [
        {
          title: "Zapis razlomka",
          text: "Razlomak pišemo u obliku a/b, gde je a brojilac (gore), a b imenilac (dole). Imenilac nikada nije 0.",
          formula: "[[a/b]] · brojilac a, imenilac b, b ≠ 0",
        },
        {
          title: "Pravi, nepravi i mešoviti",
          text: "Pravi razlomak ima brojilac manji od imenioca (manji je od 1). Nepravi razlomak ima brojilac veći ili jednak imeniocu (veći je ili jednak 1). Mešoviti broj ima ceo deo i razlomak.",
          formula: "3/4 je pravi · 5/4 je nepravi · 2 1/4 = 9/4",
        },
        {
          title: "Poređenje razlomaka jednakih imenilaca",
          text: "Kada su imenioci jednaki, veći je razlomak sa većim brojiocem.",
          formula: "3/7 < 5/7",
        },
        {
          title: "Poređenje razlomaka jednakih brojilaca",
          text: "Kada su brojioci jednaki, veći je razlomak sa manjim imeniocem — jer je celina podeljena na manje delova, pa su delovi veći.",
          formula: "2/3 > 2/5",
        },
        {
          title: "Deo celine",
          text: "Da bismo našli a/b od broja N, prvo podelimo N sa b (vrednost jednog dela), a zatim pomnožimo sa a.",
          formula: "3/4 od 20 = (20 ÷ 4) × 3 = 5 × 3 = 15",
        },
      ],
      examples: [
        {
          problem: "Koji je razlomak veći: 2/3 ili 2/5?",
          steps: [
            { work: "Brojioci su jednaki (2), pa gledamo imenioce.", note: "Kod jednakih brojilaca manji imenilac daje veći razlomak." },
            { work: "3 < 5, pa su delovi u 2/3 veći.", note: "Zato je 2/3 > 2/5." },
          ],
          answer: "2/3",
        },
        {
          problem: "Koliko je 5/6 od 42?",
          steps: [
            { work: "Podeli 42 sa imeniocem 6: 42 ÷ 6 = 7.", note: "Jedna šestina je 7." },
            { work: "Pomnoži sa brojiocem 5: 7 × 5 = 35.", note: "Pet šestina je 35." },
          ],
          answer: "35",
        },
      ],
      watchOut: [
        "Kod poređenja razlomaka sa jednakim brojiocima, manji imenilac daje veći razlomak — obrnuto od onoga što bi očekivao.",
        "Imenilac ne može biti 0: deljenje nulom nije dozvoljeno.",
      ],
      keyPoints: [
        "Brojilac govori koliko delova uzimamo, imenilac na koliko delova delimo celinu.",
        "Jednaki imenioci: veći brojilac → veći razlomak.",
        "Jednaki brojioci: manji imenilac → veći razlomak.",
        "a/b od N = (N ÷ b) × a.",
      ],
      practice: [
        { lessonId: "fractions/comparing-fractions", label: "Poređenje razlomaka" },
        { lessonId: "fractions/fraction-of-a-number", label: "Deo broja" },
      ],
    },
    {
      slug: "ugao-i-prave",
      unitId: "geometrija",
      title: "Ugao i međusobni položaj pravih",
      summary: "Naučićeš šta je ugao, vrste uglova i kada su prave normalne ili paralelne.",
      plainTalk:
        "Ugao nastaje kada se dva zraka sretnu u istoj tački — kao kada otvoriš makaze. Mesto gde se sretnu je teme, a zraci su kraci. Ako su makaze skroz otvorene kao ćoše knjige, ugao je prav (90°). Ako su manje otvorene, ugao je oštar; ako su više otvorene, ugao je tup.",
      why: "Uglovi i položaji pravih pomažu da razumeš oblike zgrada, nameštaja, puteva i crteža.",
      uses: [
        "Provera da li je ćoše stola prav ugao",
        "Razumevanje oznaka na raskrsnici",
        "Crtež trougla i kvadrata",
      ],
      notes: [
        {
          title: "Ugao",
          text: "Ugao čine dve poluprave (kraci) sa zajedničkim početkom (teme). Ugao označavamo znakom ∠ i imenom temena ili tri slova.",
          formula: "∠AOB · teme O, kraci OA i OB",
        },
        {
          title: "Vrste uglova",
          text: "Prav ugao ima 90°. Oštar ugao je manji od 90°. Tup ugao je veći od 90°, a manji od 180°.",
          formula: "oštar < 90° · prav = 90° · tup > 90°",
        },
        {
          title: "Prave koje se seku",
          text: "Dve prave koje imaju zajedničku tačku se seku. Kada se seku pod pravim uglom, zovu se normalne prave.",
          formula: "a ⊥ b (normalne prave)",
        },
        {
          title: "Paralelne prave",
          text: "Paralelne prave leže u istoj ravni, nikada se ne seku i na svakom mestu su jednako udaljene.",
          formula: "a ∥ b (paralelne prave)",
        },
        {
          title: "Prave u svakodnevnom životu",
          text: "Nasuprotne ivice pravougaonika su paralelne, a susedne ivice su normalne. Pruge su paralelne, a stub i horizontalna greda su normalni.",
        },
      ],
      examples: [
        {
          problem: "Ugao iznosi 120°. Koje je vrste?",
          steps: [
            { work: "Uporedi sa 90°: 120° > 90°.", note: "Veći je od pravog ugla." },
            { work: "Manji je od 180°, pa je tup ugao.", note: "Tupi uglovi su između 90° i 180°." },
          ],
          answer: "Tup ugao.",
        },
        {
          problem: "Koliko pravih uglova ima pravougaonik?",
          steps: [
            { work: "Svaki ugao pravougaonika je prav, odnosno 90°.", note: "Susedne stranice su normalne." },
            { work: "Pravougaonik ima 4 ugla, pa ima 4 prava ugla.", note: "Ukupno 4 × 90° = 360°." },
          ],
          answer: "4 prava ugla.",
        },
      ],
      watchOut: [
        "Normalne prave se seku pod pravim uglom, a paralelne se ne seku nikada.",
        "Tup ugao nije veći od 180° — sve preko 180° zovemo drugačije, ali tupi uglovi su između 90° i 180°.",
      ],
      keyPoints: [
        "Ugao čine teme i dva kraka.",
        "Oštar < 90°, prav = 90°, tup > 90° (i < 180°).",
        "Normalne prave se seku pod pravim uglom, a paralelne se ne seku.",
      ],
    },
    {
      slug: "trouglovi",
      unitId: "geometrija",
      title: "Trouglovi i vrste trouglova",
      summary: "Naučićeš da prepoznaš jednakostranični, jednakokraki i raznostrani trougao.",
      plainTalk:
        "Trougao je figura sa tri stranice i tri temena. Zamisli tri štapića koje spajaš u zatvoren trougao. Ako su sva tri štapića jednake dužine, to je jednakostranični trougao. Ako su dva jednaka, to je jednakokraki. Ako su sva tri različita, to je raznostrani.",
      why: "Trouglovi su najizdržljiviji oblik — koriste se u gradnji mostova, krovova i okvira za bicikle.",
      uses: [
        "Saobraćajni znakovi u obliku trougla",
        "Krovovi kuća i mostovi",
        "Trouglasti delovi slagalica i tangrama",
      ],
      notes: [
        {
          title: "Elementi trougla",
          text: "Trougao ima 3 stranice, 3 temena i 3 ugla. Zbir dužina svake dve stranice uvek je veći od treće stranice.",
          formula: "a + b > c · a + c > b · b + c > a",
        },
        {
          title: "Jednakostranični trougao",
          text: "Sve tri stranice su jednake dužine, a i sva tri ugla su jednaka (po 60°).",
          formula: "a = b = c · O = 3 × a",
        },
        {
          title: "Jednakokraki trougao",
          text: "Dve stranice su jednake — zovu se kraci, a treća stranica je osnovica. Uglovi na osnovici su jednaki.",
          formula: "kraci a = b, osnovica c",
        },
        {
          title: "Raznostrani trougao",
          text: "Sve tri stranice imaju različite dužine, pa su i sva tri ugla različita.",
        },
        {
          title: "Obim trougla",
          text: "Obim trougla je zbir dužina svih stranica.",
          formula: "O = a + b + c",
        },
      ],
      examples: [
        {
          problem: "Trougao ima stranice 5 cm, 5 cm i 7 cm. Koje je vrste?",
          steps: [
            { work: "Dve stranice su jednake (5 cm i 5 cm).", note: "To su kraci." },
            { work: "Treća stranica je različita (7 cm), to je osnovica.", note: "Zato je trougao jednakokraki." },
          ],
          answer: "Jednakokraki trougao.",
        },
        {
          problem: "Izračunaj obim jednakostraničnog trougla sa stranicom 6 cm.",
          steps: [
            { work: "Sve tri stranice su 6 cm.", note: "Kod jednakostraničnog trougla a = b = c." },
            { work: "O = 3 × 6 = 18 cm.", note: "Obim je 18 centimetara." },
          ],
          answer: "18 cm",
        },
      ],
      watchOut: [
        "Jednakokraki trougao ima dve jednake stranice, a jednakostranični sve tri — jednakostranični je poseban slučaj jednakokrakog.",
        "Ne možeš napraviti trougao od štapića 2 cm, 3 cm i 10 cm jer je 2 + 3 < 10.",
      ],
      keyPoints: [
        "Trougao ima 3 stranice, 3 temena i 3 ugla.",
        "Jednakostranični — sve tri stranice jednake.",
        "Jednakokraki — dve jednake stranice (kraci) i osnovica.",
        "Raznostrani — sve tri stranice različite.",
      ],
    },
    {
      slug: "krug-i-kruznica",
      unitId: "geometrija",
      title: "Krug i kružnica",
      summary: "Naučićeš razliku između kruga i kružnice i upoznaćeš centar, poluprečnik i prečnik.",
      plainTalk:
        "Zamisli novčić položen na papir. Linija oko njega je kružnica — kao ograda. Sve unutar te linije je krug — kao polje ograđeno tom ogradom. Centar je sredina, poluprečnik ide od centra do ograde, a prečnik ide celom širinom kroz centar.",
      why: "Krug i kružnica su svuda: na točkovima bicikla, tanjirima, satovima i bazenima.",
      uses: [
        "Crtanje kruga šestarom",
        "Merenje točka bicikla",
        "Pica okruglog oblika",
      ],
      notes: [
        {
          title: "Kružnica i krug",
          text: "Kružnica je zatvorena kriva linija — sve tačke koje su jednako udaljene od centra. Krug je deo ravni ograničen kružnicom (kružnica zajedno sa unutrašnjošću).",
          formula: "kružnica = linija · krug = linija + unutrašnjost",
        },
        {
          title: "Centar i poluprečnik",
          text: "Centar (O) je središnja tačka kružnice. Poluprečnik (r) je duž koja spaja centar sa bilo kojom tačkom na kružnici.",
          formula: "r = poluprečnik",
        },
        {
          title: "Prečnik",
          text: "Prečnik (d) je duž koja prolazi kroz centar i spaja dve tačke na kružnici. Prečnik je dva puta duži od poluprečnika.",
          formula: "d = 2 × r · r = d ÷ 2",
        },
        {
          title: "Crtanje šestarom",
          text: "Šestar otvorimo na dužinu poluprečnika, vrh stavimo u centar i nacrtamo kružnicu.",
        },
      ],
      examples: [
        {
          problem: "Poluprečnik kružnice je 4 cm. Koliki je prečnik?",
          steps: [
            { work: "d = 2 × r.", note: "Prečnik je dva poluprečnika." },
            { work: "d = 2 × 4 = 8 cm.", note: "Prečnik je 8 cm." },
          ],
          answer: "8 cm",
        },
        {
          problem: "Prečnik kruga je 10 cm. Koliki je poluprečnik?",
          steps: [
            { work: "r = d ÷ 2.", note: "Poluprečnik je pola prečnika." },
            { work: "r = 10 ÷ 2 = 5 cm.", note: "Poluprečnik je 5 cm." },
          ],
          answer: "5 cm",
        },
      ],
      watchOut: [
        "Kružnica je samo linija, a krug je i unutrašnjost — zato kažemo „unutar kruga“, a ne „unutar kružnice“.",
        "Ne mešaj poluprečnik i prečnik: prečnik ide kroz ceo krug i dva puta je duži.",
      ],
      keyPoints: [
        "Kružnica je linija, a krug je linija sa unutrašnjošću.",
        "Poluprečnik spaja centar i kružnicu.",
        "Prečnik prolazi kroz centar: d = 2 × r.",
      ],
    },
    {
      slug: "pretvaranje-jedinica",
      unitId: "mere",
      title: "Pretvaranje mernih jedinica",
      summary: "Naučićeš da pretvaraš veće jedinice u manje i manje u veće — za dužinu, masu, zapreminu i vreme.",
      plainTalk:
        "Pretvaranje jedinica je kao menjanje novca: jedna novčanica od 100 dinara vredi isto kao deset novčanica od 10 dinara. Tako je 1 metar isto što i 100 centimetara, a 1 kilogram isto što i 1000 grama. Kada prelaziš sa veće jedinice na manju, množiš; kada ideš sa manje na veću, deliš.",
      why: "Pretvaranje jedinica pomaže da uporediš mere i rešiš zadatke kada su jedinice različite.",
      uses: [
        "Računanje koliko je 2,5 km u metrima",
        "Pretvaranje 1 kg brašna u grame za recept",
        "Računanje koliko minuta ima 2 sata",
      ],
      notes: [
        {
          title: "Dužina",
          text: "Svaka veća jedinica za dužinu je 10 puta veća od sledeće manje, osim kilometra koji je 1000 metara.",
          formula: "1 km = 1000 m · 1 m = 10 dm · 1 dm = 10 cm · 1 cm = 10 mm",
        },
        {
          title: "Masa",
          text: "Osnovne jedinice za masu su tona (t), kilogram (kg) i gram (g).",
          formula: "1 t = 1000 kg · 1 kg = 1000 g",
        },
        {
          title: "Zapremina tečnosti",
          text: "Litar je osnovna jedinica za zapreminu tečnosti. Manje jedinice su decilitar (dl), centilitar (cl) i mililitar (ml).",
          formula: "1 l = 10 dl = 100 cl = 1000 ml",
        },
        {
          title: "Vreme",
          text: "Vreme se ne pretvara po pravilu 10 ili 1000 — ovde važe 24, 60 i 60.",
          formula: "1 dan = 24 sata · 1 sat = 60 minuta · 1 minut = 60 sekundi",
        },
        {
          title: "Pravilo pretvaranja",
          text: "Veća jedinica → manja: množi. Manja jedinica → veća: deli.",
          formula: "3 km = 3 × 1000 m = 3000 m · 500 g = 500 ÷ 1000 kg = 0,5 kg",
        },
      ],
      examples: [
        {
          problem: "Pretvori 3 kg i 250 g u grame.",
          steps: [
            { work: "3 kg = 3 × 1000 g = 3000 g.", note: "Kilograme pretvaramo u grame množenjem sa 1000." },
            { work: "3000 g + 250 g = 3250 g.", note: "Dodaj preostale grame." },
          ],
          answer: "3250 g",
        },
        {
          problem: "Koliko sati ima 180 minuta?",
          steps: [
            { work: "1 sat = 60 minuta.", note: "Minute pretvaramo u sate deljenjem sa 60." },
            { work: "180 ÷ 60 = 3 sata.", note: "180 minuta su 3 sata." },
          ],
          answer: "3 sata",
        },
      ],
      watchOut: [
        "Kod pretvaranja iz manje u veću jedinicu deli, a iz veće u manju množi — ne obrnuto.",
        "Vreme nema decimale po pravilu 10: 1,5 sati nije 1 sat i 5 minuta, već 1 sat i 30 minuta.",
      ],
      keyPoints: [
        "Dužina: km → m (×1000), zatim svaki korak ×10.",
        "Masa: 1 t = 1000 kg, 1 kg = 1000 g.",
        "Zapremina: 1 l = 10 dl = 100 cl = 1000 ml.",
        "Vreme: 1 dan = 24 h, 1 h = 60 min, 1 min = 60 s.",
      ],
    },
  ],
};
