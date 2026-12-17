import type { GradivoGrade } from "./types";

export const grade5: GradivoGrade = {
  grade: 5,
  title: "5. razred",
  tagline: "Skupovi, deljivost, uglovi, razlomci i decimalni brojevi.",
  intro:
    "Peti razred je početak predmetne nastave. Učiš skupove i njihove operacije, stepene i deljivost, proste brojeve, NZD i NZS, osnovne geometrijske pojmove i uglove, a zatim temeljno razlomke i decimalne brojeve sa svim računskim operacijama i jednačinama.",
  units: [
    { id: "skupovi", title: "Skupovi" },
    { id: "deljivost", title: "Prirodni brojevi i deljivost" },
    { id: "geometrija", title: "Geometrija — osnovni pojmovi" },
    { id: "uglovi", title: "Uglovi" },
    { id: "razlomci-i-decimale", title: "Razlomci i decimalni brojevi" },
  ],
  lessons: [
    {
      slug: "skupovi-operacije",
      unitId: "skupovi",
      title: "Skupovi: unija, presek i razlika",
      summary: "Naučićeš načine zadavanja skupova, podskup, uniju, presek, razliku i Venove dijagrame.",
      plainTalk:
        "Skup je kao grupa prijatelja na rođendanu. Neki prijatelji su došli iz tvog odeljenja, neki iz fudbalskog tima, a neki iz oba. Presek su oni koji su u oba društva, unija su svi koji su došli, a razlika su oni koji su samo u jednom društvu.",
      why: "Skupovne operacije pomažu da brzo središ grupe podataka i vidiš šta im je zajedničko, a šta različito.",
      uses: [
        "Zajednički prijatelji dve grupe",
        "Učenici koji su na ekskurziji i u sekciji",
        "Vrste voća koje treba kupiti za voćnu salatu",
      ],
      notes: [
        {
          title: "Načini zadavanja skupa",
          text: "Skup možemo zadati nabrajanjem elemenata, opisom zajedničkog svojstva ili Venovim dijagramom.",
          formula: "A = {2, 4, 6, 8} · B = {x ∈ N | x je parno i x < 10}",
        },
        {
          title: "Podskup",
          text: "Skup B je podskup skupa A ako je svaki element skupa B ujedno i element skupa A. Pišemo B ⊆ A. Ako je B podskup A i nije mu jednak, kažemo da je pravi podskup (B ⊂ A).",
          formula: "A = {1, 2, 3, 4}, B = {2, 4} → B ⊆ A",
        },
        {
          title: "Unija (∪)",
          text: "Unija skupova A i B sadrži sve elemente koji se nalaze u bar jednom od ta dva skupa. Zajedničke elemente pišemo samo jednom.",
          formula: "A ∪ B = {x | x ∈ A ili x ∈ B}",
        },
        {
          title: "Presek (∩)",
          text: "Presek skupova A i B sadrži samo elemente koji se nalaze i u A i u B.",
          formula: "A ∩ B = {x | x ∈ A i x ∈ B}",
        },
        {
          title: "Razlika (∖)",
          text: "Razlika A ∖ B sadrži elemente koji su u skupu A, ali nisu u skupu B.",
          formula: "A ∖ B = {x | x ∈ A i x ∉ B}",
        },
        {
          title: "Venov dijagram",
          text: "Skupove crtamo kao krugove unutar pravougaonika (univerzalnog skupa). Presek je deo gde se krugovi preklapaju, unija je sve obojeno, a razlika je deo jednog kruga koji nije u drugom.",
        },
      ],
      examples: [
        {
          problem: "A = {1, 2, 3, 4}, B = {3, 4, 5, 6}. Nađi A ∪ B, A ∩ B i A ∖ B.",
          steps: [
            { work: "A ∪ B: svi elementi iz oba skupa: {1, 2, 3, 4, 5, 6}.", note: "Zajedničke 3 i 4 pišemo samo jednom." },
            { work: "A ∩ B: samo zajednički elementi: {3, 4}.", note: "Nalaze se i u A i u B." },
            { work: "A ∖ B: elementi iz A kojih nema u B: {1, 2}.", note: "3 i 4 izbacujemo jer su u B." },
          ],
          answer: "A ∪ B = {1, 2, 3, 4, 5, 6}, A ∩ B = {3, 4}, A ∖ B = {1, 2}",
        },
        {
          problem: "U odeljenju 25 učenika, 15 voli fudbal, 12 košarku, a 6 voli oba sporta. Koliko učenika voli bar jedan sport?",
          steps: [
            { work: "To je unija dva skupa: |F ∪ K| = |F| + |K| − |F ∩ K|.", note: "Zajedničke učenike smo prebrojali dva puta." },
            { work: "15 + 12 − 6 = 21.", note: "Bar jedan sport voli 21 učenik." },
          ],
          answer: "21 učenik",
        },
      ],
      watchOut: [
        "U preseku A ∩ B su samo zajednički elementi, a u uniji A ∪ B svi elementi iz oba skupa.",
        "Razlika A ∖ B nije isto što i B ∖ A — redosled je važan.",
      ],
      keyPoints: [
        "Skup se zadaje nabrajanjem, opisom ili Venovim dijagramom.",
        "A ∪ B = svi elementi iz A ili B; A ∩ B = samo zajednički.",
        "A ∖ B = elementi iz A koji nisu u B.",
        "B ⊆ A znači da je svaki element skupa B u skupu A.",
      ],
    },
    {
      slug: "stepeni",
      unitId: "deljivost",
      title: "Stepeni brojeva",
      summary: "Naučićeš šta su osnova i izložilac i kako se računaju stepeni.",
      plainTalk:
        "Stepen je skraćeni zapis za ponovljeno množenje istog broja. 2⁵ znači da pet puta pomnožiš dvojku samu sobom: 2 × 2 × 2 × 2 × 2. Broj dole (osnova) je onaj koji se množi, a mali broj gore (izložilac) kaže koliko puta.",
      why: "Stepeni pomažu da zapišeš velike brojeve i ponovljeno množenje kratko — u računarstvu, nauci i geometriji.",
      uses: [
        "Površina kvadrata (a²) i zapremina kocke (a³)",
        "Veličina memorije u računaru (2¹⁰)",
        "Naučni zapis velikih brojeva",
      ],
      notes: [
        {
          title: "Osnova i izložilac",
          text: "U zapisu aⁿ, a je osnova (broj koji se množi), a n je izložilac (broj činilaca).",
          formula: "aⁿ = a × a × … × a (n puta)",
        },
        {
          title: "Čitanje stepena",
          text: "a² čitamo „a na kvadrat“, a³ „a na kub“, a aⁿ „a na n-ti stepen“.",
          formula: "5² = 5 × 5 = 25 · 3³ = 3 × 3 × 3 = 27",
        },
        {
          title: "Prvi i nulti stepen",
          text: "Svaki broj na prvi stepen je sam taj broj. Svaki broj različit od nule na nulti stepen je 1.",
          formula: "a¹ = a · a⁰ = 1 (a ≠ 0)",
        },
        {
          title: "Množenje stepena iste osnove",
          text: "Kada se množe stepeni iste osnove, osnova ostaje ista, a izložioci se sabiraju.",
          formula: "aᵐ × aⁿ = aᵐ⁺ⁿ · 2³ × 2⁴ = 2⁷ = 128",
        },
        {
          title: "Stepen nije množenje",
          text: "5² nije 5 × 2, već 5 × 5. Izložilac govori koliko puta se osnova ponavlja kao činilac.",
          formula: "5² = 25, a 5 × 2 = 10",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 3⁴.",
          steps: [
            { work: "3⁴ = 3 × 3 × 3 × 3.", note: "Osnova 3, izložilac 4." },
            { work: "3 × 3 = 9, 9 × 3 = 27, 27 × 3 = 81.", note: "Množi redom." },
          ],
          answer: "81",
        },
        {
          problem: "Izračunaj 2³ × 2².",
          steps: [
            { work: "Osnove su iste (2), pa saberi izložioce: 3 + 2 = 5.", note: "Pravilo za množenje stepena iste osnove." },
            { work: "2⁵ = 32.", note: "Provera: 8 × 4 = 32." },
          ],
          answer: "32",
        },
      ],
      watchOut: [
        "5² = 25, a ne 10. Izložilac nije činilac, već broj ponavljanja.",
        "a⁰ = 1 za svako a ≠ 0 — nula na nulti stepen nije definisana.",
      ],
      keyPoints: [
        "aⁿ = a × a × … × a (n puta).",
        "a¹ = a, a⁰ = 1 (a ≠ 0).",
        "aᵐ × aⁿ = aᵐ⁺ⁿ.",
      ],
      practice: [{ lessonId: "pre-algebra/exponents-and-roots", label: "Stepeni i koreni" }],
    },
    {
      slug: "deljivost",
      unitId: "deljivost",
      title: "Deljivost i pravila deljivosti",
      summary: "Naučićeš pojmove delilac i sadržalac i pravila deljivosti sa 2, 3, 4, 5, 9, 10 i 25.",
      plainTalk:
        "Kada kažemo da je broj deljiv sa 3, to znači da se 3 sadrži ceo broj puta u njemu — bez ostatka. Umesto da uvek deliš, možeš da pogledaš cifre broja i po posebnim pravilima odmah znaš da li je deljiv. Na primer, broj je deljiv sa 10 ako se završava nulom.",
      why: "Pravila deljivosti pomažu da brzo prepoznaš delioce, skratiš razlomke i rešiš zadatke bez dugog deljenja.",
      uses: [
        "Brzo skraćivanje razlomaka",
        "Provera da li se nešto može podeliti na jednake grupe",
        "Priprema za NZD i NZS",
      ],
      notes: [
        {
          title: "Delilac i sadržalac",
          text: "Ako je a = b × c, onda je b delilac broja a i a je sadržalac (višekratnik) broja b. Kažemo i da je a deljiv sa b.",
          formula: "24 = 3 × 8 → 3 je delilac broja 24, a 24 je sadržalac broja 3",
        },
        {
          title: "Deljivost sa 2, 5 i 10",
          text: "Broj je deljiv sa 2 ako mu je poslednja cifra 0, 2, 4, 6 ili 8. Sa 5 ako se završava sa 0 ili 5. Sa 10 ako se završava nulom.",
          formula: "2 | a ⇔ poslednja cifra je parna · 5 | a ⇔ poslednja cifra je 0 ili 5 · 10 | a ⇔ poslednja cifra je 0",
        },
        {
          title: "Deljivost sa 4 i 25",
          text: "Broj je deljiv sa 4 ako je dvocifreni broj od poslednje dve cifre deljiv sa 4. Slično, deljiv je sa 25 ako su poslednje dve cifre 00, 25, 50 ili 75.",
          formula: "7.316 je deljiv sa 4 jer je 16 deljivo sa 4",
        },
        {
          title: "Deljivost sa 3 i 9",
          text: "Broj je deljiv sa 3 ako mu je zbir cifara deljiv sa 3. Deljiv je sa 9 ako mu je zbir cifara deljiv sa 9.",
          formula: "4.356: 4 + 3 + 5 + 6 = 18 → deljiv je i sa 3 i sa 9",
        },
      ],
      examples: [
        {
          problem: "Da li je broj 4.356 deljiv sa 3, 4 i 9?",
          steps: [
            { work: "Zbir cifara: 4 + 3 + 5 + 6 = 18.", note: "18 je deljivo sa 3 i sa 9." },
            { work: "Poslednje dve cifre su 56; 56 ÷ 4 = 14.", note: "Pa je broj deljiv i sa 4." },
            { work: "Zaključak: deljiv je sa 3, 4 i 9.", note: "Sva tri pravila su zadovoljena." },
          ],
          answer: "Da, deljiv je sa 3, 4 i 9.",
        },
        {
          problem: "Koja cifra treba da stoji umesto zvezdice da bi broj 52* bio deljiv sa 9?",
          steps: [
            { work: "Zbir poznatih cifara: 5 + 2 = 7.", note: "Dodajemo cifru *." },
            { work: "Najbliži višekratnik broja 9 veći od 7 je 9.", note: "Zato 7 + * = 9." },
            { work: "* = 2, pa je broj 522.", note: "Provera: 5 + 2 + 2 = 9." },
          ],
          answer: "2 (broj 522)",
        },
      ],
      watchOut: [
        "Deljivost sa 3 ne zavisi od poslednje cifre, već od zbira svih cifara.",
        "Broj 0 je deljiv svakim brojem (osim nulom), ali 0 nije delilac.",
      ],
      keyPoints: [
        "a = b × c → b je delilac, a je sadržalac broja b.",
        "2: parna poslednja cifra; 5: 0 ili 5; 10: 0.",
        "4: poslednje dve cifre; 25: 00, 25, 50, 75.",
        "3 i 9: zbir cifara deljiv sa 3, odnosno 9.",
      ],
    },
    {
      slug: "prosti-i-slozeni",
      unitId: "deljivost",
      title: "Prosti i složeni brojevi",
      summary: "Naučićeš šta su prosti i složeni brojevi i kako se broj rastavlja na proste činioce.",
      plainTalk:
        "Neki brojevi se ne mogu podeliti ničim osim sa 1 i samim sobom — to su prosti brojevi, kao cigle od kojih su svi ostali brojevi sazidani. Složeni brojevi mogu da se razlože na više činilaca. Rastavljanje na proste činioce je kao rastavljanje broja na njegove cigle.",
      why: "Rastavljanje na proste činioce pomaže da nađeš NZD i NZS, skratiš razlomke i razumeš deljivost.",
      uses: [
        "Skraćivanje razlomaka do najprostijeg oblika",
        "Računanje NZD i NZS bez velikih brojeva",
        "Bezbedno čuvanje podataka (prosti brojevi u šiframa)",
      ],
      notes: [
        {
          title: "Prost broj",
          text: "Prost broj ima tačno dva delioca: 1 i samog sebe. To su 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31…",
          formula: "2, 3, 5, 7, 11, 13, 17, 19, …",
        },
        {
          title: "Složen broj",
          text: "Složen broj ima više od dva delioca. Broj 1 nije ni prost ni složen.",
          formula: "12 = 3 × 4 (ima delioce 1, 2, 3, 4, 6, 12)",
        },
        {
          title: "Rastavljanje na proste činioce",
          text: "Broj delimo redom prostim brojevima (2, 3, 5, 7…) dok ne dođemo do 1. Zapisujemo ga kao proizvod prostih činilaca, koristeći stepene za ponovljene činioce.",
          formula: "60 = 2 × 2 × 3 × 5 = 2² × 3 × 5",
        },
        {
          title: "Eratostenovo sito",
          text: "Proste brojeve do 100 možemo naći tako što precrtavamo sve višekratnike broja 2, zatim 3, 5, 7… Ono što ostane su prosti brojevi.",
        },
      ],
      examples: [
        {
          problem: "Rastavi broj 360 na proste činioce.",
          steps: [
            { work: "360 ÷ 2 = 180, 180 ÷ 2 = 90, 90 ÷ 2 = 45.", note: "Delimo dokle god je deljiv sa 2." },
            { work: "45 ÷ 3 = 15, 15 ÷ 3 = 5.", note: "Sada delimo sa 3." },
            { work: "5 ÷ 5 = 1.", note: "Kraj. Činioci su 2, 2, 2, 3, 3, 5." },
            { work: "360 = 2³ × 3² × 5.", note: "Zapis stepenima." },
          ],
          answer: "360 = 2³ × 3² × 5",
        },
        {
          problem: "Da li je 91 prost broj?",
          steps: [
            { work: "Proveri proste brojeve do √91 ≈ 9,5: 2, 3, 5, 7.", note: "Ako nijedan ne deli 91, broj je prost." },
            { work: "91 ÷ 7 = 13.", note: "91 je deljiv sa 7, pa je složen." },
          ],
          answer: "Nije, 91 = 7 × 13.",
        },
      ],
      watchOut: [
        "Broj 1 nije prost broj, jer ima samo jedan delilac (samog sebe).",
        "Broj 2 je jedini prost broj koji je paran.",
      ],
      keyPoints: [
        "Prost broj ima tačno dva delioca: 1 i sebe.",
        "Složen broj ima više od dva delioca.",
        "1 nije ni prost ni složen; 2 je jedini paran prost broj.",
        "Svaki složen broj može se rastaviti na proste činioce.",
      ],
    },
    {
      slug: "nzd-i-nzs",
      unitId: "deljivost",
      title: "NZD i NZS",
      summary: "Naučićeš kako se nalaze najveći zajednički delilac i najmanji zajednički sadržalac.",
      plainTalk:
        "Zamisli dve trake: jedna je dugačka 48 cm, a druga 180 cm. NZD je najveći broj kojim možeš da podeliš obe trake na jednake delove bez ostatka. NZS je najmanji broj koji je istovremeno sadržalac i jednog i drugog broja — kao najmanja dužina koja može da se podeli na obe vrste delova.",
      why: "NZD ti pomaže da skratiš razlomke, a NZS da nađeš zajednički imenilac i uskladiš ritam ili raspored.",
      uses: [
        "Skraćivanje razlomaka (NZD)",
        "Zajednički imenilac za sabiranje razlomaka (NZS)",
        "Kada će se ponovo sresti dva autobusa na stanici",
      ],
      notes: [
        {
          title: "Najveći zajednički delilac (NZD)",
          text: "NZD dva broja je najveći broj kojim su oba broja deljiva. Nalazimo ga iz rastavljanja na proste činioce: uzmemo zajedničke proste činioce sa najmanjim izložiocima.",
          formula: "NZD(48, 180) = 12",
        },
        {
          title: "Najmanji zajednički sadržalac (NZS)",
          text: "NZS dva broja je najmanji broj koji je deljiv sa oba broja. Iz rastavljanja uzmemo sve proste činioce sa najvećim izložiocima.",
          formula: "NZS(48, 180) = 720",
        },
        {
          title: "Veza NZD i NZS",
          text: "Za dva prirodna broja a i b važi: NZD(a, b) × NZS(a, b) = a × b.",
          formula: "NZD × NZS = a × b",
        },
        {
          title: "Euklidov algoritam",
          text: "NZD možemo naći i ponovljenim deljenjem: veći broj podelimo manjim, pa manji ostatkom, sve dok ostatak ne bude 0. Poslednji delilac je NZD.",
          formula: "NZD(84, 36): 84 = 2 × 36 + 12; 36 = 3 × 12 + 0 → NZD = 12",
        },
        {
          title: "Uzajamno prosti brojevi",
          text: "Ako je NZD dva broja 1, kažemo da su ti brojevi uzajamno prosti. Tada im je NZS jednak proizvodu.",
          formula: "NZD(8, 9) = 1 → NZS(8, 9) = 72",
        },
      ],
      examples: [
        {
          problem: "Nađi NZD i NZS brojeva 48 i 180.",
          steps: [
            { work: "48 = 2⁴ × 3, 180 = 2² × 3² × 5.", note: "Rastavi oba broja na proste činioce." },
            { work: "NZD: zajednički činioci sa najmanjim izložiocima: 2² × 3 = 12.", note: "Zajednički su 2 i 3." },
            { work: "NZS: svi činioci sa najvećim izložiocima: 2⁴ × 3² × 5 = 720.", note: "Provera: NZD × NZS = 12 × 720 = 8.640 = 48 × 180." },
          ],
          answer: "NZD = 12, NZS = 720",
        },
        {
          problem: "Jedan autobus polazi sa stanice svakih 12 minuta, a drugi svakih 18 minuta. Ako su krenuli zajedno u 8:00, kada će sledeći put krenuti zajedno?",
          steps: [
            { work: "Tražimo NZS(12, 18).", note: "12 = 2² × 3, 18 = 2 × 3²." },
            { work: "NZS = 2² × 3² = 36 minuta.", note: "Uzmimo najveće izložioce." },
            { work: "8:00 + 36 minuta = 8:36.", note: "Tada ponovo kreću zajedno." },
          ],
          answer: "U 8:36.",
        },
      ],
      watchOut: [
        "NZD nikada nije veći od manjeg broja, a NZS nikada nije manji od većeg broja.",
        "Kod NZD-a uzimamo zajedničke činioce sa najmanjim izložiocima, a kod NZS-a sve činioce sa najvećim.",
      ],
      keyPoints: [
        "NZD = najveći broj kojim su deljiva oba broja.",
        "NZS = najmanji broj koji je deljiv sa oba broja.",
        "NZD × NZS = a × b za dva broja.",
        "Uzajamno prosti brojevi imaju NZD = 1.",
      ],
    },
    {
      slug: "geometrija-osnovni-pojmovi",
      unitId: "geometrija",
      title: "Ravan, prava, duž, mnogougao, kružnica i krug",
      summary: "Upoznaćeš osnovne geometrijske pojmove, elemente kružnice i kruga i osnu simetriju.",
      plainTalk:
        "Zamisli da je ravan beskrajan list papira. Na njemu je tačka kao mesto gde olovka dodirne papir, prava je beskonačna linija, a duž je njen deo između dve tačke. Kada spojiš više duži u zatvorenu liniju, dobiješ mnogougao. Kružnica je savršeno okrugla linija, a krug je sve unutar nje.",
      why: "Ovi pojmovi su abeceda geometrije — bez njih ne možeš da crtaš, meriš ni razumeš oblike.",
      uses: [
        "Čitanje geometrijskih crteža i karata",
        "Crtež kružnice šestarom",
        "Prepoznavanje simetrije u slovima i znacima",
      ],
      notes: [
        {
          title: "Ravan, tačka, prava, poluprava, duž",
          text: "Ravan je beskonačna ravna površ. Tačka je osnovni element (oznaka velikim slovom). Prava je beskonačna linija, poluprava ima početak i jedan smer, a duž je deo prave između dve tačke.",
          formula: "prava p · poluprava AB · duž CD",
        },
        {
          title: "Izlomljena linija i mnogougao",
          text: "Mnogougao je zatvorena izlomljena linija. Njegovi delovi su stranice, krajnje tačke su temena, a uglovi unutar figure su unutrašnji uglovi. Obim mnogougla je zbir dužina svih stranica.",
          formula: "O = a + b + c + …",
        },
        {
          title: "Kružnica i krug",
          text: "Kružnica je skup svih tačaka koje su jednako udaljene od centra O. Krug je deo ravni ograničen kružnicom.",
          formula: "centar O · poluprečnik r · prečnik d = 2r",
        },
        {
          title: "Tetiva, luk, isečak i centralni ugao",
          text: "Tetiva je duž koja spaja dve tačke na kružnici. Luk je deo kružnice između tih tačaka. Kružni isečak je deo kruga između dva poluprečnika. Centralni ugao je ugao sa temenom u centru kružnice.",
          formula: "tetiva AB · luk AB · isečak AOB · centralni ugao ∠AOB",
        },
        {
          title: "Osna simetrija",
          text: "Osna simetrija je preslikavanje u odnosu na pravu (osu simetrije). Svaka tačka A preslikava se u tačku A′ tako da je osa normalna na duž AA′ i prolazi kroz njenu sredinu. Figura je osnosimetrična ako se poklapa sa svojom slikom.",
          formula: "osa simetrije je simetrala duži AA′",
        },
      ],
      examples: [
        {
          problem: "Izračunaj obim trougla sa stranicama 6 cm, 8 cm i 10 cm.",
          steps: [
            { work: "Obim je zbir svih stranica: O = 6 + 8 + 10.", note: "Saberi dužine." },
            { work: "6 + 8 = 14, 14 + 10 = 24 cm.", note: "Obim je 24 cm." },
          ],
          answer: "24 cm",
        },
        {
          problem: "Kružnica ima poluprečnik 5 cm. Koliki je prečnik, a kolika je dužina najveće tetive?",
          steps: [
            { work: "d = 2 × r = 2 × 5 = 10 cm.", note: "Prečnik je dva poluprečnika." },
            { work: "Najveća tetiva prolazi kroz centar, pa je i ona prečnik.", note: "Dužina najveće tetive je 10 cm." },
          ],
          answer: "Prečnik i najveća tetiva su 10 cm.",
        },
      ],
      watchOut: [
        "Kružnica je linija, a krug je linija sa unutrašnjošću.",
        "Prečnik je najveća tetiva i prolazi kroz centar — svaka tetiva nije prečnik.",
      ],
      keyPoints: [
        "Mnogougao je zatvorena izlomljena linija; obim je zbir njegovih stranica.",
        "Kružnica je linija, krug je deo ravni ograničen kružnicom.",
        "Tetiva spaja dve tačke kružnice; najveća tetiva je prečnik.",
        "Osnom simetrijom se tačke preslikavaju preko ose koja je normalna na duž AA′ i polovi je.",
      ],
    },
    {
      slug: "uglovi",
      unitId: "uglovi",
      title: "Uglovi i njihovo merenje",
      summary: "Naučićeš da meriš i sabiraš uglove, vrste uglova i odnose između uglova, simetrale duži i ugla.",
      plainTalk:
        "Ugao merimo kao što merimo vreme: stepen je kao sat, a minuti i sekunde su manji delovi. Pun krug ima 360°, pravi ugao 90°. Kada dva ugla „dele“ krak i nalaze se jedan do drugog, oni su susedni. Kada se dve prave preseku, uglovi koji su jedan nasuprot drugog su jednaki.",
      why: "Uglovi pomažu da opišeš nagib krova, otvorenost vrata, pravac kretanja i tačno crtaš figure.",
      uses: [
        "Merenje ugla kod krova ili stepenika",
        "Podešavanje ugla ekrana ili stolice",
        "Crtež pomoću lenjira i trougla",
      ],
      notes: [
        {
          title: "Merenje uglova",
          text: "Osnovna jedinica za ugao je stepen (°). Manje jedinice su ugaoni minut (′) i ugaona sekunda (″).",
          formula: "1° = 60′ · 1′ = 60″ · pun krug = 360° · pravi ugao = 90°",
        },
        {
          title: "Vrste uglova",
          text: "Oštar ugao je manji od 90°, prav je jednak 90°, tup je između 90° i 180°, a opruženi (ispruženi) je 180°. Ugao veći od 180° je izbočen (refleksni).",
          formula: "oštar < 90° · prav = 90° · tup ∈ (90°, 180°) · opruženi = 180°",
        },
        {
          title: "Sabiranje i oduzimanje uglova",
          text: "Uglove sabiramo i oduzimamo u stepenima, minutima i sekundama. Kada minuti ili sekunde pređu 60, prenosimo 1 stepen (ili minut).",
          formula: "35° 40′ + 25° 35′ = 60° 75′ = 61° 15′",
        },
        {
          title: "Susedni, unakrsni i uporedni uglovi",
          text: "Susedni uglovi imaju zajedničko teme i jedan krak, a unutrašnjosti im se ne preklapaju. Unakrsni (vertikalni) uglovi nastaju presekom dve prave i jednaki su. Uporedni (odgovarajući) uglovi su jednaki i javljaju se kada dve paralelne prave preseče treća prava.",
          formula: "unakrsni uglovi su jednaki · zbir susednih uglova na pravoj je 180°",
        },
        {
          title: "Uglovi sa paralelnim i normalnim kracima",
          text: "Ako imaju paralelne krace, uglovi su jednaki ili suplementni (zbir 180°). Isto važi i za uglove sa normalnim kracima.",
          formula: "α + β = 180° (suplementni)",
        },
        {
          title: "Simetrala duži i simetrala ugla",
          text: "Simetrala duži je prava koja prolazi kroz sredinu duži i normalna je na nju. Svaka tačka simetrale je jednako udaljena od krajeva duži. Simetrala ugla je poluprava koja deli ugao na dva jednaka dela.",
          formula: "simetrala ugla deli ugao na α/2 i α/2",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 35° 40′ + 25° 35′.",
          steps: [
            { work: "Saberi stepene: 35° + 25° = 60°.", note: "Prvo stepeni." },
            { work: "Saberi minute: 40′ + 35′ = 75′.", note: "75′ je više od 60′." },
            { work: "75′ = 1° 15′ → 60° + 1° 15′ = 61° 15′.", note: "Prenesi 1 stepen." },
          ],
          answer: "61° 15′",
        },
        {
          problem: "Ugao α iznosi 124°. Koliko iznosi njegov suplementarni ugao β?",
          steps: [
            { work: "Suplementni uglovi sabiraju 180°.", note: "α + β = 180°." },
            { work: "β = 180° − 124° = 56°.", note: "Oštar ugao." },
          ],
          answer: "56°",
        },
      ],
      watchOut: [
        "Kada sabereš minute i dobiješ 60 ili više, moraš ih pretvoriti u stepen: 60′ = 1°.",
        "Komplementni uglovi sabiraju 90°, a suplementni 180° — ne pomešaj ih.",
      ],
      keyPoints: [
        "1° = 60′, 1′ = 60″; pravi ugao = 90°, opruženi = 180°.",
        "Susedni uglovi na pravoj sabiraju 180°; unakrsni su jednaki.",
        "Simetrala duži je normalna na duž i polovi je; simetrala ugla ga deli na dva jednaka dela.",
      ],
    },
    {
      slug: "razlomci-i-decimale",
      unitId: "razlomci-i-decimale",
      title: "Razlomci i decimalni brojevi",
      summary: "Naučićeš proširivanje i skraćivanje razlomaka, decimalni zapis i poređenje razlomaka i decimala.",
      plainTalk:
        "Razlomak možemo da proširimo (pomnožimo i gore i dole istim brojem) ili da skratimo (podelimo i gore i dole istim brojem) — vrednost ostaje ista, samo se menja izgled. Decimalni zapis je samo drugi način da zapišemo deo celine: 1/2 = 0,5, a 3/4 = 0,75.",
      why: "Proširivanje i skraćivanje olakšavaju računanje sa razlomcima, a decimalni zapis koristimo za novac i mere.",
      uses: [
        "Skraćivanje razlomaka u receptima",
        "Preračunavanje 3/4 sata u 0,75 sata",
        "Poređenje cena i popusta zapisanih na različite načine",
      ],
      notes: [
        {
          title: "Proširivanje razlomka",
          text: "Razlomak proširujemo kada brojilac i imenilac pomnožimo istim prirodnim brojem različitim od nule. Vrednost razlomka se ne menja.",
          formula: "[[a/b]] = [[a × k / b × k]] (k ≠ 0) · 2/3 = 8/12 (k = 4)",
        },
        {
          title: "Skraćivanje razlomka",
          text: "Razlomak skraćujemo kada brojilac i imenilac podelimo njihovim zajedničkim deliocem (najbolje NZD-om). Skraćen razlomak je najprostiji kada je NZD brojioca i imenioca 1.",
          formula: "18/24 = 3/4 (podeli sa 6)",
        },
        {
          title: "Decimalni zapis razlomka",
          text: "Razlomak prelazimo u decimalni zapis deljenjem brojioca imeniocem ili proširivanjem imenioca na 10, 100 ili 1000.",
          formula: "3/4 = 75/100 = 0,75 · 2/5 = 4/10 = 0,4 · 1/8 = 0,125",
        },
        {
          title: "Poređenje razlomaka i decimala",
          text: "Da bismo uporedili, svedemo ih na isti oblik: ili oba u decimalni zapis, ili oba na zajednički imenilac. U Srbiji se u decimalnom zapisu koristi decimalni zarez.",
          formula: "3/5 = 0,6 · 3/7 = 27/63, 4/9 = 28/63 → 4/9 > 3/7",
        },
        {
          title: "Decimalni brojevi i mesta",
          text: "Cifre iza decimalnog zareza su desetinke, stotinke, hiljadinke… Dodavanje nule na kraj decimalnog broja ne menja vrednost.",
          formula: "0,5 = 0,50 = 0,500",
        },
      ],
      examples: [
        {
          problem: "Skrati razlomak 24/36.",
          steps: [
            { work: "NZD(24, 36) = 12.", note: "Najveći zajednički delilac." },
            { work: "24 ÷ 12 = 2, 36 ÷ 12 = 3.", note: "Podeli i brojilac i imenilac." },
            { work: "24/36 = 2/3.", note: "Skraćeni razlomak." },
          ],
          answer: "2/3",
        },
        {
          problem: "Koji je broj veći: 3/5 ili 0,58?",
          steps: [
            { work: "3/5 = 0,6.", note: "Podeli 3 sa 5 ili proširi na 6/10." },
            { work: "0,6 > 0,58.", note: "0,60 je veće od 0,58." },
          ],
          answer: "3/5 je veće.",
        },
        {
          problem: "Zapiši 7/8 kao decimalni broj.",
          steps: [
            { work: "Proširi imenilac na 1000: 7/8 = 875/1000.", note: "8 × 125 = 1000, pa i 7 × 125 = 875." },
            { work: "875/1000 = 0,875.", note: "Tri decimalna mesta." },
          ],
          answer: "0,875",
        },
      ],
      watchOut: [
        "Proširivanje i skraćivanje znače množenje, odnosno deljenje — nikada sabiranje ili oduzimanje istog broja.",
        "0,5 je jednako 0,50, ali 0,5 nije jednako 0,05.",
      ],
      keyPoints: [
        "Proširivanje: × isti broj; skraćivanje: ÷ isti broj (NZD).",
        "Razlomak u decimalu: podeli brojilac imeniocem.",
        "Decimalni broj u razlomak: zapiši kao razlomak sa imeniocem 10, 100 ili 1000, pa skrati.",
        "Poređenje: svedi oba broja na isti oblik.",
      ],
      practice: [
        { lessonId: "fractions/equivalent-fractions", label: "Proširivanje i skraćivanje" },
        { lessonId: "decimals-percents/decimal-operations", label: "Decimalni brojevi" },
      ],
    },
    {
      slug: "sabiranje-i-oduzimanje-razlomaka",
      unitId: "razlomci-i-decimale",
      title: "Sabiranje i oduzimanje razlomaka",
      summary: "Naučićeš da sabiraš i oduzimaš razlomke sa istim i različitim imeniocima i mešovite brojeve.",
      plainTalk:
        "Kod sabiranja razlomaka važi jednostavno pravilo: delovi moraju biti iste veličine. Ako su imenioci isti, samo sabereš brojioce. Ako nisu, proširiš ih tako da dobiju zajednički imenilac — najlakše preko NZS-a — pa onda sabereš.",
      why: "Sabiranje i oduzimanje razlomaka koristiš kada spajaš delove celine — delove recepta, vremena ili udaljenosti.",
      uses: [
        "Sabiranje 1/2 šolje brašna i 3/4 šolje mleka",
        "Računanje koliko je ostalo od 3/4 sata ako je prošlo 1/3 sata",
        "Kombinovanje delova posla ili puta",
      ],
      notes: [
        {
          title: "Isti imenioci",
          text: "Kada su imenioci isti, sabiramo ili oduzimamo samo brojioce, a imenilac prepišemo.",
          formula: "3/8 + 2/8 = 5/8 · 7/9 − 4/9 = 3/9 = 1/3",
        },
        {
          title: "Različiti imenioci",
          text: "Prvo nađemo zajednički imenilac (najbolje NZS), proširimo razlomke, zatim saberemo ili oduzmemo brojioce.",
          formula: "2/3 + 1/4 = 8/12 + 3/12 = 11/12",
        },
        {
          title: "Mešoviti brojevi",
          text: "Mešoviti broj ima ceo deo i razlomak. Kod sabiranja možemo odvojeno sabrati cele delove i razlomke, a ako zbir razlomaka pređe 1, pretvorimo ga u ceo broj.",
          formula: "2 1/2 + 1 3/4 = 3 5/4 = 4 1/4",
        },
        {
          title: "Oduzimanje sa pozajmljivanjem",
          text: "Kada je razlomački deo umanjenika manji, pozajmimo 1 iz celog dela i pretvorimo ga u razlomak sa istim imeniocem.",
          formula: "3 1/4 − 1 2/3 = 3 3/12 − 1 8/12 = 2 15/12 − 1 8/12 = 1 7/12",
        },
        {
          title: "Rezultat uvek skrati",
          text: "Nakon sabiranja ili oduzimanja proveri može li se rezultat skratiti i izdvoji ceo deo iz nepravog razlomka.",
          formula: "5/6 + 1/6 = 6/6 = 1",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 2/3 + 1/4.",
          steps: [
            { work: "NZS(3, 4) = 12.", note: "Zajednički imenilac." },
            { work: "2/3 = 8/12, 1/4 = 3/12.", note: "Proširi oba razlomka." },
            { work: "8/12 + 3/12 = 11/12.", note: "11 i 12 su uzajamno prosti, pa se ne skraćuje." },
          ],
          answer: "11/12",
        },
        {
          problem: "Izračunaj 5/6 − 3/8.",
          steps: [
            { work: "NZS(6, 8) = 24.", note: "6 = 2 × 3, 8 = 2³, pa je NZS 2³ × 3 = 24." },
            { work: "5/6 = 20/24, 3/8 = 9/24.", note: "Proširi na 24." },
            { work: "20/24 − 9/24 = 11/24.", note: "Rezultat je 11/24." },
          ],
          answer: "11/24",
        },
      ],
      watchOut: [
        "Kod sabiranja razlomaka ne sabiraj imenioce: 1/2 + 1/4 nije 2/6, već 3/4.",
        "Pre sabiranja različitih imenilaca obavezno ih svedi na zajednički imenilac.",
      ],
      keyPoints: [
        "Isti imenioci: saberi/oduzmi brojioce, imenilac prepiši.",
        "Različiti imenioci: svedi na NZS, pa računaj.",
        "Mešovite brojeve pretvori u neprave ili računaj odvojeno.",
        "Rezultat uvek skrati i izdvoji ceo deo.",
      ],
      practice: [{ lessonId: "fractions/add-subtract-fractions", label: "Sabiranje i oduzimanje razlomaka" }],
    },
    {
      slug: "mnozenje-i-deljenje-razlomaka",
      unitId: "razlomci-i-decimale",
      title: "Množenje i deljenje razlomaka",
      summary: "Naučićeš da množiš razlomke, da deliš pomoću recipročne vrednosti i da rešavaš zadatke sa razlomcima.",
      plainTalk:
        "Množenje razlomaka je najlakše od svih operacija: pomnožiš brojilac sa brojiocem i imenilac sa imeniocem. Deljenje razlomkom je kao da umesto deljenja množiš okrenutim razlomkom — recipročnom vrednošću. 2/3 podeljeno sa 4/5 isto je kao 2/3 pomnoženo sa 5/4.",
      why: "Množenje i deljenje razlomaka koristiš kada računaš deo dela, skaliraš recept ili deliš količine.",
      uses: [
        "Računanje 2/3 od 3/4 čokolade",
        "Polovina od 3/4 čaše mleka",
        "Deljenje 3/4 litre soka na čaše od 1/8 litre",
      ],
      notes: [
        {
          title: "Množenje razlomaka",
          text: "Razlomke množimo tako što pomnožimo brojioce i pomnožimo imenioce. Pre množenja možemo skratiti brojioce i imenioce međusobno.",
          formula: "a/b × c/d = (a × c)/(b × d) · 3/4 × 8/9 = 2/3",
        },
        {
          title: "Množenje razlomka prirodnim brojem",
          text: "Prirodan broj množi samo brojilac.",
          formula: "5 × 2/3 = 10/3 = 3 1/3",
        },
        {
          title: "Recipročna vrednost",
          text: "Recipročna vrednost razlomka a/b je b/a. Proizvod razlomka i njegove recipročne vrednosti je 1.",
          formula: "3/5 × 5/3 = 1",
        },
        {
          title: "Deljenje razlomaka",
          text: "Deljenje razlomka razlomkom je množenje recipročnom vrednošću delioca.",
          formula: "a/b ÷ c/d = a/b × d/c · 5/6 ÷ 10/3 = 5/6 × 3/10 = 1/4",
        },
        {
          title: "Deo od dela",
          text: "Reč „od“ u zadatku najčešće znači množenje.",
          formula: "2/3 od 3/4 = 2/3 × 3/4 = 1/2",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 3/4 × 8/9.",
          steps: [
            { work: "Skrati pre množenja: 8 ÷ 4 = 2 i 3 ÷ 9 = 1/3.", note: "3 i 9 delimo sa 3, 8 i 4 delimo sa 4." },
            { work: "Dobijamo 1/1 × 2/3 = 2/3.", note: "Pomnoži brojioce i imenioce." },
          ],
          answer: "2/3",
        },
        {
          problem: "Izračunaj 5/6 ÷ 10/3.",
          steps: [
            { work: "Podeli recipročnom vrednošću delioca: 5/6 × 3/10.", note: "10/3 se okreće u 3/10." },
            { work: "Skrati: 5 i 10 daju 1 i 2; 3 i 6 daju 1 i 2.", note: "Dobijamo 1/2 × 1/2." },
            { work: "Rezultat: 1/4.", note: "Provera: 1/4 × 10/3 = 10/12 = 5/6." },
          ],
          answer: "1/4",
        },
      ],
      watchOut: [
        "Kod deljenja razlomaka ne okreći prvi razlomak — okreće se samo delilac (drugi razlomak) i deljenje prelazi u množenje.",
        "Kod množenja razlomka s razlomkom rezultat može biti manji od oba činioca — to je normalno.",
      ],
      keyPoints: [
        "a/b × c/d = (a × c)/(b × d).",
        "Recipročna vrednost od a/b je b/a i njihov proizvod je 1.",
        "a/b ÷ c/d = a/b × d/c.",
        "Reč „od“ znači množenje.",
      ],
    },
    {
      slug: "operacije-sa-decimalnim-brojevima",
      unitId: "razlomci-i-decimale",
      title: "Računanje sa decimalnim brojevima",
      summary: "Naučićeš da sabiraš, oduzimaš, množiš i deliš decimalne brojeve i da ih množiš i deliš sa 10, 100 i 1000.",
      plainTalk:
        "Decimalni brojevi se računaju skoro kao celi brojevi, samo što moraš da paziš gde je zarez. Kod sabiranja i oduzimanja poravnaš zareze jedan pod drugi. Kod množenja prvo pomnožiš kao da zareza nema, a onda prebrojiš koliko je ukupno decimalnih mesta. Kod deljenja decimalnim brojem pomeriš zarez udesno u oba broja.",
      why: "Računanje sa decimalnim brojevima koristiš za novac, mere i procente — gotovo svaki dan.",
      uses: [
        "Sabiranje cena sa parama (npr. 125,50 + 89,75 dinara)",
        "Računanje težine namirnica",
        "Deljenje računa među prijateljima",
      ],
      notes: [
        {
          title: "Sabiranje i oduzimanje",
          text: "Decimalne brojeve pišemo jedan ispod drugog tako da decimalni zarezi budu poravnati, a onda sabiramo ili oduzimamo kao cele brojeve.",
          formula: "12,4 + 8,75 = 12,40 + 8,75 = 21,15",
        },
        {
          title: "Množenje decimalnih brojeva",
          text: "Pomnožimo brojeve kao da zareza nema, a zatim u rezultatu odvojimo onoliko decimalnih mesta koliko ih imaju oba činioca zajedno.",
          formula: "3,6 × 0,4 → 36 × 4 = 144 → 1,44 (dva decimalna mesta)",
        },
        {
          title: "Deljenje decimalnog broja prirodnim",
          text: "Delimo kao cele brojeve; kada naiđemo na decimalni zarez, upišemo ga i u količniku.",
          formula: "18,6 ÷ 3 = 6,2",
        },
        {
          title: "Deljenje decimalnim brojem",
          text: "Da bismo podelili decimalnim brojem, pomerimo decimalni zarez udesno u deliocu i deljeniku za onoliko mesta koliko ima decimalnih mesta u deliocu, a zatim delimo prirodnim brojem.",
          formula: "0,84 ÷ 0,2 = 8,4 ÷ 2 = 4,2",
        },
        {
          title: "Množenje i deljenje sa 10, 100, 1000",
          text: "Kod množenja pomeramo zarez udesno za onoliko mesta koliko ima nula; kod deljenja ga pomeramo ulevo.",
          formula: "2,35 × 100 = 235 · 4,8 ÷ 10 = 0,48",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 3,6 × 0,4.",
          steps: [
            { work: "Pomnoži kao cele brojeve: 36 × 4 = 144.", note: "Zanemari zareze na trenutak." },
            { work: "3,6 ima 1 decimalno mesto, 0,4 ima 1 — ukupno 2.", note: "Zato rezultat ima 2 decimalna mesta." },
            { work: "Odvojimo dva mesta: 1,44.", note: "Rezultat je 1,44." },
          ],
          answer: "1,44",
        },
        {
          problem: "Izračunaj 0,84 ÷ 0,2.",
          steps: [
            { work: "Pomeri zarez udesno za 1 mesto u oba broja: 8,4 ÷ 2.", note: "Delilac 0,2 ima 1 decimalno mesto." },
            { work: "8,4 ÷ 2 = 4,2.", note: "Provera: 4,2 × 0,2 = 0,84." },
          ],
          answer: "4,2",
        },
      ],
      watchOut: [
        "Kod sabiranja 12,4 + 8,75 moraš pisati 12,40 + 8,75 — zarezi moraju biti poravnati.",
        "Kod množenja rezultat ima zbir decimalnih mesta oba činioca, a ne onoliko koliko ih ima veći činilac.",
      ],
      keyPoints: [
        "Sabiranje/oduzimanje: poravnaj decimalne zareze.",
        "Množenje: pomnoži bez zareza, pa odbroji ukupna decimalna mesta.",
        "Deljenje decimalnim brojem: pomeri zarez udesno u oba broja, pa deli.",
        "× 10, 100, 1000 pomera zarez udesno; ÷ pomera ga ulevo.",
      ],
      practice: [{ lessonId: "decimals-percents/decimal-operations", label: "Računanje sa decimalama" }],
    },
    {
      slug: "jednacine-i-nejednacine",
      unitId: "razlomci-i-decimale",
      title: "Jednačine i nejednačine u skupu Q+",
      summary: "Naučićeš da rešavaš jednačine i nejednačine sa razlomcima i decimalnim brojevima.",
      plainTalk:
        "Jednačine sa razlomcima i decimalama rešavamo isto kao i jednačine sa celim brojevima: kao vagu koju stalno držimo u ravnoteži. Ako je x podeljen sa 0,4, pomnožićemo obe strane sa 0,4; ako je x pomnožen sa 1/3, podelićemo obe strane sa 1/3 — što je isto kao množenje sa 3.",
      why: "Ovakve jednačine pomažu da rešiš zadatke sa cenama, merama i delovima — gde se skoro uvek pojavljuju decimalni brojevi i razlomci.",
      uses: [
        "Koliko je komada nečega kupljeno ako je cena decimalni broj",
        "Nalaženje nepoznate dužine u geometriji",
        "Računanje dela koji nedostaje do celine",
      ],
      notes: [
        {
          title: "Jednačine sa sabiranjem i oduzimanjem",
          text: "Suprotnom operacijom oslobađamo x.",
          formula: "x + 1/2 = 3/4 → x = 3/4 − 1/2 = 1/4",
        },
        {
          title: "Jednačine sa množenjem i deljenjem",
          text: "Ako je x pomnožen razlomkom, podelimo obe strane tim razlomkom (množimo recipročnom vrednošću).",
          formula: "2/3 × x = 4/5 → x = 4/5 ÷ 2/3 = 4/5 × 3/2 = 6/5 = 1 1/5",
        },
        {
          title: "Decimalni brojevi u jednačinama",
          text: "Sa decimalnim brojevima postupamo isto kao sa razlomcima.",
          formula: "3 × x − 0,5 = 1,6 → 3 × x = 2,1 → x = 0,7",
        },
        {
          title: "Nejednačine u Q+",
          text: "Rešenje nejednačine je skup pozitivnih racionalnih brojeva. Zapisujemo ga rečima ili intervalom.",
          formula: "2 × x < 5 → x < 2,5 → x ∈ (0; 2,5)",
        },
        {
          title: "Provera",
          text: "Rešenje uvek uvrstimo u polaznu jednačinu.",
          formula: "x + 1/2 = 1/4 + 1/2 = 3/4 ✓",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu x + 1/2 = 3/4.",
          steps: [
            { work: "Oduzmi 1/2 od obe strane: x = 3/4 − 1/2.", note: "Suprotna operacija sabiranju." },
            { work: "3/4 − 2/4 = 1/4.", note: "Svedi na zajednički imenilac 4." },
            { work: "Provera: 1/4 + 1/2 = 1/4 + 2/4 = 3/4.", note: "Rešenje je tačno." },
          ],
          answer: "x = 1/4",
        },
        {
          problem: "Reši jednačinu 3 × x − 0,5 = 1,6.",
          steps: [
            { work: "Dodaj 0,5 na obe strane: 3 × x = 2,1.", note: "Suprotna operacija oduzimanju." },
            { work: "Podeli sa 3: x = 2,1 ÷ 3 = 0,7.", note: "Provera: 3 × 0,7 − 0,5 = 2,1 − 0,5 = 1,6." },
          ],
          answer: "x = 0,7",
        },
      ],
      watchOut: [
        "Kada deliš razlomkom, to je isto kao množenje njegovom recipročnom vrednošću — nemoj samo prepisati razlomak.",
        "U nejednačini u Q+ svi brojevi su pozitivni, pa se znak ne okreće, ali pazi da rešenje bude u skupu Q+.",
      ],
      keyPoints: [
        "Jednačine sa razlomcima rešavamo istim suprotnim operacijama kao sa celim brojevima.",
        "Deljenje razlomkom = množenje recipročnom vrednošću.",
        "Rešenje nejednačine je skup brojeva (interval).",
        "Rešenje uvek proveri uvrštavanjem.",
      ],
    },
  ],
};
