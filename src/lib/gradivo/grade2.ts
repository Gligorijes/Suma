import type { GradivoGrade } from "./types";

export const grade2: GradivoGrade = {
  grade: 2,
  title: "2. razred",
  tagline: "Sve četiri operacije do 100, prvi razlomci i geometrija duži.",
  intro:
    "U drugom razredu savladaćeš sabiranje i oduzimanje do 100, upoznati množenje i deljenje, redosled operacija i prve razlomke — polovinu, četvrtinu i desetinu. Naučićeš i da crtaš duži, računaš obim figura i prepoznaš osnu simetriju, kao i osnovne jedinice za dužinu, masu, zapreminu i vreme.",
  units: [
    { id: "racunanje-do-100", title: "Računanje do 100" },
    { id: "razlomci", title: "Razlomci — uvod" },
    { id: "geometrija", title: "Geometrija" },
    { id: "mere", title: "Merenje i mere" },
  ],
  lessons: [
    {
      slug: "sabiranje-i-oduzimanje-do-100",
      unitId: "racunanje-do-100",
      title: "Sabiranje i oduzimanje do 100",
      summary: "Naučićeš da sabiraš i oduzimaš dvocifrene brojeve sa prelazom i bez prelaza preko desetice.",
      plainTalk:
        "Kada sabiraš dvocifrene brojeve, pomaže da ih rastaviš na desetice i jedinice. 36 + 28: 30 + 20 = 50, 6 + 8 = 14, pa 50 + 14 = 64. Kada zbir jedinica pređe 10, to je prelaz preko desetice — samo se ta desetica pridoda deseticama.",
      why: "Ovo je račun koji koristiš svaki dan — za novac, poene i merenja.",
      uses: [
        "Računanje ukupne cene u prodavnici",
        "Sabiranje poena u igri",
        "Računanje koliko ti novca ostaje",
      ],
      notes: [
        {
          title: "Sabiranje bez prelaza",
          text: "Ako je zbir jedinica do 9, saberi jedinice i desetice odvojeno.",
          formula: "42 + 35 = (40 + 30) + (2 + 5) = 70 + 7 = 77",
        },
        {
          title: "Sabiranje sa prelazom preko desetice",
          text: "Ako zbir jedinica pređe 10, jednu deseticu prebaci deseticama. Jedinice zbira upiši, a deseticu zapamti.",
          formula: "36 + 28 = 50 + 14 = 64",
        },
        {
          title: "Oduzimanje bez prelaza",
          text: "Ako su jedinice umanjenika veće ili jednake jedinicama umanjioca, oduzmi jedinice i desetice odvojeno.",
          formula: "78 − 45 = (70 − 40) + (8 − 5) = 30 + 3 = 33",
        },
        {
          title: "Oduzimanje sa prelazom preko desetice",
          text: "Ako ne možemo oduzeti jedinice, pozajmimo jednu deseticu od desetica umanjenika. Od 52 i 27: 12 − 7 = 5, a desetica je ostala 4, pa 4 − 2 = 2.",
          formula: "52 − 27 = 25",
        },
        {
          title: "Provera",
          text: "Sabiranje proveravamo oduzimanjem, a oduzimanje sabiranjem.",
          formula: "36 + 28 = 64 → provera: 64 − 28 = 36",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 47 + 36.",
          steps: [
            { work: "Rastavi: 47 = 40 + 7, 36 = 30 + 6.", note: "Desetice i jedinice odvojeno." },
            { work: "40 + 30 = 70, a 7 + 6 = 13.", note: "Zbir jedinica je veći od 10 — prelaz." },
            { work: "70 + 13 = 83.", note: "Desetica iz 13 dodata je deseticama." },
          ],
          answer: "83",
        },
        {
          problem: "Izračunaj 63 − 28.",
          steps: [
            { work: "3 − 8 ne možemo, pa pozajmljujemo deseticu: 13 − 8 = 5.", note: "Od 63 uzimamo 1 deseticu." },
            { work: "Od 6 desetica ostalo je 5: 5 − 2 = 3.", note: "Sada oduzimamo desetice." },
            { work: "Rezultat: 3 desetice i 5 jedinica = 35.", note: "Provera: 35 + 28 = 63." },
          ],
          answer: "35",
        },
      ],
      watchOut: [
        "Kod 52 − 27 ne oduzimaj manje od većeg (7 − 2) — moraš pozajmiti deseticu.",
        "Prelaz preko desetice nemoj zaboraviti: 6 + 8 = 14, pišeš 4, a 1 desetica ide dalje.",
      ],
      keyPoints: [
        "Dvocifrene brojeve rastavi na desetice i jedinice.",
        "Kada jedinice pređu 10, prebaci deseticu.",
        "Rezultat proveri obrnutom operacijom.",
      ],
      practice: [{ lessonId: "arithmetic/subtraction-steps", label: "Oduzimanje korak po korak" }],
    },
    {
      slug: "izrazi-jednacine-nejednacine",
      unitId: "racunanje-do-100",
      title: "Izrazi, jednačine i nejednačine",
      summary: "Naučićeš da računaš izraze sa zagradama i rešavaš jednačine i nejednačine sa sabiranjem i oduzimanjem.",
      plainTalk:
        "Izraz je račun sa brojevima i znakovima, na primer 20 + (7 − 3). Zagrada kaže: ovo prvo izračunaj. Jednačina je kao pitanje sa skrivenim brojem: □ + 5 = 12 — koji broj ide u kutiju? Nejednačina pita za koje brojeve nešto važi: □ + 5 > 12.",
      why: "Jednačine i nejednačine pomažu da nađeš nepoznat broj kada znaš rezultat.",
      uses: [
        "Koliko novca ti fali do željene igračke",
        "Koji broj treba dodati da dobiješ 100 poena",
        "Koliko još dana treba da prođe do praznika",
      ],
      notes: [
        {
          title: "Izrazi sa zagradama",
          text: "Ako izraz ima zagrade, prvo računamo ono što je u zagradi, pa onda ostalo.",
          formula: "20 + (9 − 4) = 20 + 5 = 25",
        },
        {
          title: "Jednačina",
          text: "Jednačina je jednakost u kojoj je jedan broj nepoznat (označavamo ga kvadratićem □ ili slovom x). Rešenje je broj koji, kada ga upišeš, čini jednakost tačnom.",
          formula: "□ + 5 = 12 → □ = 7",
        },
        {
          title: "Nepoznat sabirak",
          text: "Ako je nepoznat sabirak, od zbira oduzmemo poznati sabirak.",
          formula: "x + 6 = 15 → x = 15 − 6 = 9",
        },
        {
          title: "Nepoznat umanjenik ili umanjilac",
          text: "Ako je nepoznat umanjenik, saberemo razliku i umanjilac. Ako je nepoznat umanjilac, od umanjenika oduzmemo razliku.",
          formula: "x − 4 = 9 → x = 9 + 4 = 13 · 12 − x = 5 → x = 12 − 5 = 7",
        },
        {
          title: "Nejednačina",
          text: "Nejednačina koristi znake <, >, ≤, ≥. Rešenje je broj (ili više brojeva) za koji nejednačina važi.",
          formula: "x + 3 > 10 → x > 7",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 15 + (8 − 3).",
          steps: [
            { work: "Prvo zagrada: 8 − 3 = 5.", note: "Zagrada uvek ide prva." },
            { work: "Zatim sabiranje: 15 + 5 = 20.", note: "Prepiši izraz bez zagrade." },
          ],
          answer: "20",
        },
        {
          problem: "Reši jednačinu x − 7 = 12.",
          steps: [
            { work: "x je umanjenik. Da ga nađeš, saberi razliku i umanjilac.", note: "x = 12 + 7." },
            { work: "x = 19.", note: "Provera: 19 − 7 = 12." },
          ],
          answer: "x = 19",
        },
        {
          problem: "Koji prirodni brojevi zadovoljavaju nejednačinu □ + 4 < 10?",
          steps: [
            { work: "Od 10 oduzmi 4: □ < 6.", note: "Slično kao kod jednačine, ali znak ostaje <." },
            { work: "Brojevi manji od 6 su 0, 1, 2, 3, 4 i 5.", note: "Svi oni zadovoljavaju nejednačinu." },
          ],
          answer: "0, 1, 2, 3, 4, 5",
        },
      ],
      watchOut: [
        "U izrazu 20 − (5 + 3) zagrada je obavezna: bez nje bi bilo 20 − 5 + 3 = 18, a sa zagradom 20 − 8 = 12.",
        "Kod x − 4 = 9 ne oduzimaj 4 od 9 — dodaj 4: x = 13.",
      ],
      keyPoints: [
        "Zagrada se računa prva.",
        "Rešenje jednačine je broj koji je čini tačnom.",
        "Nejednačina može imati više rešenja.",
      ],
    },
    {
      slug: "mnozenje",
      unitId: "racunanje-do-100",
      title: "Množenje do 100",
      summary: "Naučićeš šta je množenje, tablicu množenja i svojstva množenja.",
      plainTalk:
        "Množenje je skraćeno sabiranje jednakih brojeva. Umesto 4 + 4 + 4 pišemo 3 × 4 — tri puta po četiri. Tablica množenja ti pomaže da odgovoriš brzo, a ako zaboraviš neki red, možeš ga izvesti iz lakšeg: 6 × 7 = 5 × 7 + 7.",
      why: "Množenje ti pomaže da brzo izračunaš koliko je nečega kada ima više jednakih grupa.",
      uses: [
        "Koliko čokoladica ima u 6 pakovanja",
        "Koliko nogu ima 5 pasa",
        "Koliko polja ima tabla 8 × 8",
      ],
      notes: [
        {
          title: "Pojam množenja",
          text: "Množenje je sabiranje jednakih sabiraka. 3 × 4 znači 4 + 4 + 4, a čitamo „tri puta četiri“.",
          formula: "3 × 4 = 4 + 4 + 4 = 12",
        },
        {
          title: "Tablica množenja",
          text: "Tablicu do 10 × 10 učimo postepeno. Najlakše je krenuti od 1, 2, 5 i 10, pa od njih izvesti ostale redove.",
          formula: "5 × 6 = 30 · 10 × 6 = 60 · 6 × 6 = 5 × 6 + 6 = 36",
        },
        {
          title: "Zamena mesta činilaca",
          text: "Činioci mogu da zamene mesta, a proizvod ostaje isti.",
          formula: "4 × 7 = 7 × 4 = 28",
        },
        {
          title: "Združivanje činilaca",
          text: "Kada množiš tri broja, prvo možeš da pomnožiš bilo koja dva.",
          formula: "(2 × 3) × 5 = 2 × (3 × 5) = 30",
        },
        {
          title: "Množenje zbira i razlike brojem",
          text: "Broj ispred zagrade množi svaki broj u zagradi.",
          formula: "4 × (5 + 3) = 4 × 5 + 4 × 3 = 32 · 4 × (5 − 3) = 20 − 12 = 8",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 6 × 7.",
          steps: [
            { work: "6 × 7 = 5 × 7 + 1 × 7.", note: "Rastavi 6 na 5 + 1." },
            { work: "5 × 7 = 35, pa je 35 + 7 = 42.", note: "Lakše je od brojanja šest puta po sedam." },
          ],
          answer: "42",
        },
        {
          problem: "Izračunaj 4 × (10 + 3).",
          steps: [
            { work: "Pomnoži 4 sa oba broja u zagradi: 4 × 10 = 40.", note: "Prvi deo." },
            { work: "4 × 3 = 12.", note: "Drugi deo." },
            { work: "Saberi: 40 + 12 = 52.", note: "Provera: 4 × 13 = 52." },
          ],
          answer: "52",
        },
      ],
      watchOut: [
        "0 × bilo koji broj = 0, a 1 × broj = taj isti broj. Ne mešaj ova dva pravila.",
        "Kod 4 × (5 + 3) ne sabiraj samo 4 × 5 pa dodaj 3 — moraš pomnožiti oba dela: 20 + 12 = 32.",
      ],
      keyPoints: [
        "Množenje je sabiranje jednakih sabiraka.",
        "Činioci mogu da zamene mesta: a × b = b × a.",
        "Broj ispred zagrade množi svaki član u zagradi.",
      ],
      practice: [{ lessonId: "arithmetic/times-table-toolkit", label: "Tablica množenja" }],
    },
    {
      slug: "deljenje",
      unitId: "racunanje-do-100",
      title: "Deljenje do 100",
      summary: "Naučićeš šta je deljenje, tablicu deljenja, vezu sa množenjem i pravila za nulu i jedinicu.",
      plainTalk:
        "Deljenje je deljenje na jednake delove. Ako 12 bombona podeliš na 3 jednake gomile, u svakoj će biti 4. Deljenje je obrnuto od množenja: 3 × 4 = 12, pa je 12 ÷ 3 = 4. Zapamti: deljenje nulom nije dozvoljeno, a deljenje jedinicom ne menja broj.",
      why: "Deljenje koristiš kada nešto deliš na jednake delove ili raspoređuješ u grupe.",
      uses: [
        "Podela kolača na jednake delove",
        "Raspoređivanje učenika u jednake grupe",
        "Računanje koliko svako dobija novca",
      ],
      notes: [
        {
          title: "Pojam deljenja",
          text: "Deljenje je razdvajanje na jednake delove. Deljenik podelimo deliocem i dobijemo količnik.",
          formula: "12 ÷ 3 = 4 → deljenik : delilac = količnik",
        },
        {
          title: "Tablica deljenja",
          text: "Tablicu deljenja učimo iz tablice množenja: ako je 7 × 8 = 56, onda je 56 ÷ 7 = 8 i 56 ÷ 8 = 7.",
          formula: "7 × 8 = 56 ⇄ 56 ÷ 7 = 8 i 56 ÷ 8 = 7",
        },
        {
          title: "Veza množenja i deljenja",
          text: "Množenje i deljenje su suprotne operacije i proveravaju jedno drugo.",
          formula: "6 × 4 = 24 → 24 ÷ 4 = 6 i 24 ÷ 6 = 4",
        },
        {
          title: "Deljenje nulom i jedinicom",
          text: "Bilo koji broj podeljen sa 1 ostaje isti. Nula podeljena bilo kojim brojem (osim nule) je 0. Deljenje nulom nije dozvoljeno.",
          formula: "a ÷ 1 = a · 0 ÷ a = 0 (a ≠ 0) · a ÷ 0 nije dozvoljeno",
        },
        {
          title: "Deljenje sa ostatkom",
          text: "Ako se broj ne može podeliti bez ostatka, ostaje ostatak manji od delioca.",
          formula: "13 ÷ 4 = 3 (ostatak 1), jer je 3 × 4 + 1 = 13",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 45 ÷ 5.",
          steps: [
            { work: "Pitamo se: 5 × ? = 45.", note: "Deljenje pretvaramo u množenje." },
            { work: "5 × 9 = 45, pa je 45 ÷ 5 = 9.", note: "Provera množenjem." },
          ],
          answer: "9",
        },
        {
          problem: "Podeli 17 bombona na 4 jednake gomile. Koliko je u svakoj gomili i koliko ostaje?",
          steps: [
            { work: "4 × 4 = 16, a 4 × 5 = 20.", note: "Najbliži manji proizvod je 16." },
            { work: "17 − 16 = 1.", note: "Ostatak je 1, manji od delioca 4." },
          ],
          answer: "U svakoj gomili su 4 bombone, a ostaje 1.",
        },
      ],
      watchOut: [
        "Deljenje nulom nije dozvoljeno — ne postoji broj koji puta 0 daje 5.",
        "0 ÷ 7 = 0, ali 7 ÷ 0 nema rešenje.",
        "Kod 12 ÷ 3 = 4, broj 4 je količnik, a ne delilac.",
      ],
      keyPoints: [
        "Deljenje je obrnuto množenju.",
        "a ÷ 1 = a, 0 ÷ a = 0, a a ÷ 0 nije dozvoljeno.",
        "Ostatak je uvek manji od delioca.",
      ],
      practice: [{ lessonId: "arithmetic/division-basics", label: "Deljenje" }],
    },
    {
      slug: "redosled-operacija",
      unitId: "racunanje-do-100",
      title: "Redosled računskih operacija",
      summary: "Naučićeš kojim redom se računaju operacije u izrazu: zagrade, pa množenje i deljenje, pa sabiranje i oduzimanje.",
      plainTalk:
        "Kada u istom zadatku ima više operacija, ne računamo redom kako stignemo. Prvo idu zagrade, pa množenje i deljenje, pa tek onda sabiranje i oduzimanje. Ako su iste operacije, idemo s leva na desno.",
      why: "Redosled operacija obezbeđuje da svi dobiju isti tačan rezultat zadatka.",
      uses: [
        "Računanje cene više istih proizvoda sa popustom",
        "Provera poena u igri gde se sabiraju i množe bodovi",
        "Rešavanje školskih zadataka bez greške",
      ],
      notes: [
        {
          title: "Pravilo redosleda",
          text: "1) Zagrade; 2) množenje i deljenje (s leva na desno); 3) sabiranje i oduzimanje (s leva na desno).",
          formula: "zagrade → × i ÷ → + i −",
        },
        {
          title: "Bez zagrada",
          text: "U izrazu 5 + 3 × 4 prvo množimo, pa sabiramo.",
          formula: "5 + 3 × 4 = 5 + 12 = 17",
        },
        {
          title: "Sa zagradama",
          text: "Zagrada menja redosled — sve u zagradi računamo prvo.",
          formula: "(5 + 3) × 4 = 8 × 4 = 32",
        },
        {
          title: "S leva na desno",
          text: "Kada su operacije istog prioriteta, računamo redom s leva na desno.",
          formula: "20 − 6 + 4 = 14 + 4 = 18 · 24 ÷ 4 × 2 = 6 × 2 = 12",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 3 + 4 × 5.",
          steps: [
            { work: "Prvo množenje: 4 × 5 = 20.", note: "Množenje ima prednost nad sabiranjem." },
            { work: "Zatim sabiranje: 3 + 20 = 23.", note: "Prepiši izraz sa izračunatim delom." },
          ],
          answer: "23",
        },
        {
          problem: "Izračunaj (20 − 8) ÷ 4.",
          steps: [
            { work: "Prvo zagrada: 20 − 8 = 12.", note: "Zagrada je uvek prva." },
            { work: "Zatim deljenje: 12 ÷ 4 = 3.", note: "Količnik je 3." },
          ],
          answer: "3",
        },
      ],
      watchOut: [
        "3 + 4 × 5 nije 35! Prvo 4 × 5 = 20, pa 3 + 20 = 23.",
        "Kod 20 − 6 + 4 ne računaj prvo 6 + 4 — idi s leva na desno: 20 − 6 = 14, pa 14 + 4 = 18.",
      ],
      keyPoints: [
        "Zagrade → množenje i deljenje → sabiranje i oduzimanje.",
        "Iste operacije: s leva na desno.",
        "Množenje ima prednost nad sabiranjem.",
      ],
      practice: [{ lessonId: "arithmetic/operation-order", label: "Redosled operacija" }],
    },
    {
      slug: "razlomci-uvod",
      unitId: "razlomci",
      title: "Polovina, četvrtina i desetina",
      summary: "Upoznaćeš prve razlomke: polovinu, četvrtinu i desetinu celine.",
      plainTalk:
        "Zamisli čokoladu koju deliš: na dva jednaka dela — svaki deo je polovina (1/2). Na četiri jednaka dela — svaki je četvrtina (1/4). Na deset jednakih delova — svaki je desetina (1/10). Više delova znači manje komade.",
      why: "Razlomci pomažu da podelimo nešto na jednake delove — tortu, picu ili čokoladu.",
      uses: [
        "Podela čokolade na pola sa drugom",
        "Kolač isečen na četvrtine",
        "Desetina novca ili desetina sata",
      ],
      notes: [
        {
          title: "Polovina (1/2)",
          text: "Celu stvar podelimo na 2 jednaka dela i uzmemo 1 deo. Polovina je jedan od dva jednaka dela.",
          formula: "1/2 · 1/2 od 10 = 5",
        },
        {
          title: "Četvrtina (1/4)",
          text: "Celu stvar podelimo na 4 jednaka dela i uzmemo 1 deo. Četiri četvrtine su jedna celina.",
          formula: "1/4 od 8 = 2 · 4 × 1/4 = 1",
        },
        {
          title: "Desetina (1/10)",
          text: "Celu stvar podelimo na 10 jednakih delova i uzmemo 1 deo. Deset desetina je jedna celina.",
          formula: "1/10 od 50 = 5",
        },
        {
          title: "Brojilac i imenilac",
          text: "Broj iznad crte je brojilac i govori koliko delova uzimamo. Broj ispod crte je imenilac i govori na koliko je jednakih delova podeljena celina.",
          formula: "brojilac / imenilac",
        },
        {
          title: "Više delova — manji komadi",
          text: "Ako istu stvar delimo na više delova, svaki deo je manji. Zato je 1/4 manje od 1/2, a 1/10 manje od 1/4.",
          formula: "1/2 > 1/4 > 1/10",
        },
      ],
      examples: [
        {
          problem: "Koliko je 1/2 od 12?",
          steps: [
            { work: "Podeli 12 na 2 jednaka dela: 12 ÷ 2 = 6.", note: "Imenilac 2 kaže na koliko delova delimo." },
            { work: "Uzmi 1 deo: 6.", note: "Brojilac 1 kaže koliko delova uzimamo." },
          ],
          answer: "6",
        },
        {
          problem: "Koliko je 1/4 od 20?",
          steps: [
            { work: "Podeli 20 na 4 jednaka dela: 20 ÷ 4 = 5.", note: "Svaka četvrtina je 5." },
            { work: "Uzmi 1 deo: 5.", note: "1/4 od 20 = 5." },
          ],
          answer: "5",
        },
      ],
      watchOut: [
        "1/4 nije veće od 1/2 samo zato što je 4 veće od 2 — više delova znači manji deo.",
        "Kod 1/4 od 8 ne množimo 4 × 8, već delimo 8 sa 4.",
      ],
      keyPoints: [
        "1/2 je jedan od dva jednaka dela — polovina.",
        "1/4 je jedan od četiri jednaka dela — četvrtina.",
        "1/10 je jedan od deset jednakih delova — desetina.",
        "Imenilac kaže na koliko delova delimo, brojilac koliko uzimamo.",
      ],
      practice: [{ lessonId: "fractions/what-is-a-fraction", label: "Šta je razlomak" }],
    },
    {
      slug: "prava-poluprava-duz",
      unitId: "geometrija",
      title: "Prava, poluprava i duž",
      summary: "Naučićeš razliku između prave, poluprave i duži i kako se crta i upoređuje duž.",
      plainTalk:
        "Zamisli da je papir beskrajna ravna poljana. Tačka je mesto na njoj. Prava linija ide pravo u nedogled na obe strane. Poluprava počinje u jednoj tački i ide u nedogled samo u jednom smeru — kao zrak svetlosti iz baterije. Duž je komad između dve tačke — ima početak i kraj.",
      why: "Prava, poluprava i duž su osnovni delovi geometrije i pomažu da crtaš i meriš tačno.",
      uses: [
        "Crtanje duži lenjirom",
        "Putanja svetlosti iz lampe (poluprava)",
        "Pruga i beskrajni put (prava)",
      ],
      notes: [
        {
          title: "Prava",
          text: "Prava je ravna linija bez početka i bez kraja. Označavamo je malim slovima ili sa dve tačke kroz koje prolazi.",
          formula: "prava p",
        },
        {
          title: "Poluprava",
          text: "Poluprava ima početak (početnu tačku) i širi se u nedogled u jednom smeru. Pišemo je sa početnom tačkom i još jednom tačkom na njoj.",
          formula: "poluprava AB (počinje u A, prolazi kroz B)",
        },
        {
          title: "Duž",
          text: "Duž je deo prave ograničen dvema tačkama. Tačke A i B su krajevi duži AB.",
          formula: "duž AB · dužina AB = |AB|",
        },
        {
          title: "Crtanje duži zadate dužine",
          text: "Postavi lenjir tako da 0 bude u tački A, a zatim povuci liniju do željenog broja centimetara i označi tačku B.",
        },
        {
          title: "Upoređivanje duži",
          text: "Duži upoređujemo po dužini. Kraća je manja, duža je veća, a jednake duži imaju istu dužinu.",
          formula: "AB = CD (jednake dužine)",
        },
      ],
      examples: [
        {
          problem: "Nacrtaj duž AB dugu 5 cm.",
          steps: [
            { work: "Označi tačku A i stavi 0 lenjira na nju.", note: "Lenjir mora biti uspravan." },
            { work: "Povuci liniju do broja 5 na lenjiru i označi tačku B.", note: "Dobio si duž AB = 5 cm." },
          ],
          answer: "Duž AB je duga 5 cm.",
        },
        {
          problem: "Kolika je razlika između prave i duži?",
          steps: [
            { work: "Prava se nastavlja u nedogled na obe strane.", note: "Nema početak ni kraj." },
            { work: "Duž ima dva kraja i može da se izmeri.", note: "Zato je duž ograničen deo prave." },
          ],
          answer: "Prava je beskonačna, a duž ima dva kraja.",
        },
      ],
      watchOut: [
        "Prava nema početak ni kraj, a duž ima dva kraja.",
        "Duž AB je ista duž kao i BA — redosled slova ne menja dužinu.",
      ],
      keyPoints: [
        "Prava je beskonačna u oba smera.",
        "Poluprava ima početak, a u jednom smeru je beskonačna.",
        "Duž ima dva kraja i može da se izmeri.",
      ],
    },
    {
      slug: "obim-i-simetrija",
      unitId: "geometrija",
      title: "Obim figura i osna simetrija",
      summary: "Naučićeš da računaš obim trougla, kvadrata i pravougaonika i da prepoznaš osnosimetrične figure.",
      plainTalk:
        "Obim je dužina puta oko figure — kao kada ogradiš baštu ili obiđeš igralište. Za trougao saberemo sve tri stranice, za kvadrat sve četiri jednake stranice, a za pravougaonik dva puta dužinu plus dva puta širinu. Osna simetrija znači da možeš da presaviješ figuru na pola tako da se dva dela poklope.",
      why: "Obim ti pomaže da izračunaš koliko ti materijala treba za ogradu ili okvir, a simetrija da prepoznaš pravilne oblike.",
      uses: [
        "Koliko ograde treba za baštu",
        "Koliko trake za ukrašavanje čestitke",
        "Prepoznavanje simetričnih slova i leptira",
      ],
      notes: [
        {
          title: "Izlomljena linija i obim",
          text: "Izlomljena linija se sastoji od duži koje se spajaju. Obim figure je ukupna dužina svih njenih stranica.",
          formula: "obim = zbir dužina svih stranica",
        },
        {
          title: "Obim trougla",
          text: "Saberemo sve tri stranice.",
          formula: "O = a + b + c",
        },
        {
          title: "Obim kvadrata",
          text: "Sve četiri stranice su jednake.",
          formula: "O = 4 × a",
        },
        {
          title: "Obim pravougaonika",
          text: "Nasuprotne stranice su jednake.",
          formula: "O = 2 × (a + b)",
        },
        {
          title: "Osna simetrija",
          text: "Figura je osnosimetrična ako postoji prava (osa simetrije) koja je deli na dva dela koja se preslikavanjem poklapaju. Kada presaviješ papir po osi, delovi se poklope.",
          formula: "osa simetrije deli figuru na dva podudarna dela",
        },
      ],
      examples: [
        {
          problem: "Izračunaj obim pravougaonika čije su stranice 7 cm i 4 cm.",
          steps: [
            { work: "O = 2 × (a + b).", note: "a = 7 cm, b = 4 cm." },
            { work: "O = 2 × (7 + 4) = 2 × 11.", note: "Prvo zagrada: 7 + 4 = 11." },
            { work: "O = 22 cm.", note: "Obim je 22 centimetra." },
          ],
          answer: "22 cm",
        },
        {
          problem: "Koliko osa simetrije ima kvadrat?",
          steps: [
            { work: "Kvadrat se poklapa preko dve dijagonale i preko dve linije koje spajaju sredine nasuprotnih stranica.", note: "To su 4 prave." },
            { work: "Zato kvadrat ima 4 ose simetrije.", note: "Pravougaonik koji nije kvadrat ima 2." },
          ],
          answer: "4 ose simetrije.",
        },
      ],
      watchOut: [
        "Obim nije površina — obim je dužina oko figure, a površina je koliko figura zauzima (uči se u 4. razredu).",
        "Kod pravougaonika ne sabiraj samo a + b — moraš dva puta: O = 2 × (a + b).",
      ],
      keyPoints: [
        "Obim = zbir dužina svih stranica.",
        "O trougla = a + b + c, O kvadrata = 4 × a, O pravougaonika = 2 × (a + b).",
        "Osnosimetrična figura se preslikavanjem poklapa preko ose simetrije.",
      ],
    },
    {
      slug: "duzina-masa-zapremina",
      unitId: "mere",
      title: "Dužina, masa i zapremina",
      summary: "Naučićeš jedinice za dužinu (mm, km), masu (kg, g) i zapreminu tečnosti (litar).",
      plainTalk:
        "Za male dužine koristimo milimetre, a za velike kilometre — kao kada merimo debljinu olovke ili udaljenost od kuće do škole. Masu merimo kilogramima i gramima: 1 kilogram je 1000 grama. Zapreminu tečnosti merimo litrima — kao sok u flaši.",
      why: "Ove jedinice koristiš kada meriš, kupuješ na pijaci ili sipaš sok.",
      uses: [
        "Merenje udaljenosti do škole u kilometrima",
        "Merenje brašna za kolač u gramima",
        "Kupovina soka od 2 litra",
      ],
      notes: [
        {
          title: "Milimetar i kilometar",
          text: "Milimetar (mm) je veoma mala jedinica za dužinu, a kilometar (km) velika.",
          formula: "1 cm = 10 mm · 1 m = 100 cm · 1 km = 1000 m",
        },
        {
          title: "Kilogram i gram",
          text: "Masa govori koliko je nešto teško. Osnovna jedinica je kilogram (kg), a manja je gram (g).",
          formula: "1 kg = 1000 g",
        },
        {
          title: "Litar",
          text: "Zapremina tečnosti meri se litrima (l). Manja jedinica je mililitar (ml).",
          formula: "1 l = 1000 ml",
        },
        {
          title: "Kada koristimo koju jedinicu",
          text: "Dužinu olovke merimo centimetrima, udaljenost gradova kilometrima, masu jabuke gramima, masu čoveka kilogramima, a sok u flaši litrima.",
        },
      ],
      examples: [
        {
          problem: "Koliko je grama 3 kilograma?",
          steps: [
            { work: "1 kg = 1000 g.", note: "Zapamti vezu kilograma i grama." },
            { work: "3 kg = 3 × 1000 g = 3000 g.", note: "Tri hiljade grama." },
          ],
          answer: "3000 g",
        },
        {
          problem: "Koliko je mililitara 2 litra?",
          steps: [
            { work: "1 l = 1000 ml.", note: "Litar je hiljadu mililitara." },
            { work: "2 l = 2 × 1000 ml = 2000 ml.", note: "Dve hiljade mililitara." },
          ],
          answer: "2000 ml",
        },
      ],
      watchOut: [
        "1 kg nije 100 g — 1 kg = 1000 g.",
        "Kilometar je veći od metra: 1 km = 1000 m, a ne 100 m.",
      ],
      keyPoints: [
        "1 cm = 10 mm, 1 m = 100 cm, 1 km = 1000 m.",
        "1 kg = 1000 g.",
        "1 l = 1000 ml.",
      ],
    },
    {
      slug: "vreme",
      unitId: "mere",
      title: "Vreme: minut, sekunda i čitanje sata",
      summary: "Naučićeš da čitaš sat i da računaš sa minutima, sekundama i satima.",
      plainTalk:
        "Sat ima kazaljke kao pokazivače. Kratka kazaljka pokazuje sat, duga pokazuje minute, a tanka kazaljka na satu sa sekundarom pokazuje sekunde. Minuta ima 60 sekundi, a sat 60 minuta. Kada duga kazaljka pokazuje na 3, prošlo je 15 minuta — četvrt sata.",
      why: "Čitanje sata pomaže ti da znaš kada počinje čas, kada je ručak i koliko traje tvoja igra.",
      uses: [
        "Čitanje sata u školi i kod kuće",
        "Merenje koliko traje trka (u sekundama)",
        "Računanje vremena polaska autobusa",
      ],
      notes: [
        {
          title: "Sekunda, minut, sat",
          text: "Sekunda je najmanja jedinica za vreme koju ovde koristimo. 60 sekundi je 1 minut, a 60 minuta je 1 sat.",
          formula: "1 minut = 60 sekundi · 1 sat = 60 minuta · 1 sat = 3600 sekundi",
        },
        {
          title: "Čitanje punog sata",
          text: "Kada duga kazaljka pokazuje na 12, prošlo je tačno onoliko sati koliko pokazuje kratka kazaljka: „tačno 3 sata“.",
        },
        {
          title: "Čitanje minuta",
          text: "Svaki broj na satu znači po 5 minuta: 1 → 5, 2 → 10, 3 → 15, …, 12 → 60 minuta (pun sat).",
          formula: "3 → 15 min · 6 → 30 min (pola sata) · 9 → 45 min",
        },
        {
          title: "Pre podne i posle podne",
          text: "Vreme posle podne računamo kao 12 + broj sati posle podne.",
          formula: "3 sata posle podne = 15 časova · 8 uveče = 20 časova",
        },
        {
          title: "Trajanje",
          text: "Koliko je prošlo od 8:00 do 8:30? 30 minuta — pola sata. Od 8:00 do 8:15 je četvrt sata.",
        },
      ],
      examples: [
        {
          problem: "Koliko minuta ima 2 sata i 15 minuta?",
          steps: [
            { work: "2 sata = 2 × 60 = 120 minuta.", note: "Pretvori sate u minute." },
            { work: "120 + 15 = 135 minuta.", note: "Dodaj i preostalih 15 minuta." },
          ],
          answer: "135 minuta",
        },
        {
          problem: "Sat pokazuje 3 sata i 20 minuta. Koliko minuta je do 4 sata?",
          steps: [
            { work: "Do 3:30 fali 10 minuta.", note: "20 + 10 = 30 — pola sata." },
            { work: "Od 3:30 do 4:00 ima još 30 minuta.", note: "10 + 30 = 40." },
          ],
          answer: "40 minuta",
        },
      ],
      watchOut: [
        "Sat ne pokazuje minute brojevima 1–60 redom: broj 3 na satu znači 15 minuta, a ne 3 minuta.",
        "Posle podne sati se sabiraju sa 12: 3 sata posle podne su 15 časova.",
      ],
      keyPoints: [
        "1 minut = 60 sekundi, a 1 sat = 60 minuta.",
        "Duga kazaljka: svaki broj znači 5 minuta.",
        "Pola sata = 30 minuta, četvrt sata = 15 minuta.",
      ],
    },
  ],
};
