import type { GradivoGrade } from "./types";

export const grade4: GradivoGrade = {
  grade: 4,
  title: "4. razred",
  tagline: "Višecifreni brojevi, površina, kocka i kvadar i prvi dijagrami.",
  intro:
    "Četvrti razred završava razrednu nastavu. Učiš višecifrene brojeve i skupove N i N₀, pismeno računanje sa velikim brojevima, pojam površine i zapremine, kocku i kvadar, kao i čitanje i crtanje tabela i stubičastih dijagrama.",
  units: [
    { id: "brojevi", title: "Višecifreni brojevi" },
    { id: "racunanje", title: "Računanje u skupu N₀" },
    { id: "povrsina", title: "Površina" },
    { id: "tela", title: "Geometrijska tela i zapremina" },
    { id: "podaci", title: "Rad sa podacima" },
  ],
  lessons: [
    {
      slug: "visecifreni-brojevi",
      unitId: "brojevi",
      title: "Višecifreni brojevi i skupovi N i N₀",
      summary: "Naučićeš mesne vrednosti do milijardi, dekadni brojevni sistem, poređenje i zaokruživanje velikih brojeva.",
      plainTalk:
        "Velike brojeve čitamo u grupama od po tri cifre — kao timove. Broj 4.507.206 ima četiri miliona, petsto sedam hiljada i dvesta šest. Svaka grupa ima svoje ime: hiljade, milioni, milijarde. Cifre se samo sele u sledeću grupu kada prođu desetka.",
      why: "Višecifreni brojevi opisuju broj stanovnika, rastojanja u svemiru, količine novca i podatke u nauci.",
      uses: [
        "Broj stanovnika jednog grada ili države",
        "Cene kuća i automobila",
        "Rastojanja između gradova i planeta",
      ],
      notes: [
        {
          title: "Skupovi N i N₀",
          text: "Prirodni brojevi N su brojevi kojima brojimo: 1, 2, 3, 4… Skup N₀ sadrži sve prirodne brojeve i nulu.",
          formula: "N = {1, 2, 3, 4, …} · N₀ = {0, 1, 2, 3, 4, …}",
        },
        {
          title: "Dekadni brojevni sistem",
          text: "Svakih 10 jedinica jedne mesne vrednosti daje 1 jedinicu sledeće veće mesne vrednosti. Cifre grupišemo po tri: hiljade, milioni, milijarde.",
          formula: "10 jedinica = 1 desetica · 10 desetica = 1 stotina · 10 stotina = 1 hiljada",
        },
        {
          title: "Čitanje i pisanje",
          text: "Broj 4.507.206 čitamo: četiri miliona petsto sedam hiljada dvesta šest. Cifre grupišemo po tri, počevši s desne strane.",
          formula: "4.507.206 = 4 miliona + 507 hiljada + 206",
        },
        {
          title: "Poređenje",
          text: "Prvo uporedi broj cifara: broj sa više cifara je veći. Ako imaju isti broj cifara, uporedi ih od prve cifre s leve strane.",
          formula: "1.250.000 > 998.999 · 45.728 < 45.782",
        },
        {
          title: "Zaokruživanje",
          text: "Gledaj prvu cifru desno od mesta na koje zaokružuješ. Ako je 0–4, cifra ostaje ista; ako je 5–9, cifra se povećava za 1, a ostale se zamenjuju nulama.",
          formula: "3.462 ≈ 3.500 (na stotine) · 3.462 ≈ 3.000 (na hiljade)",
        },
      ],
      examples: [
        {
          problem: "Zapiši broj ciframa: tri miliona dvadeset hiljada pet.",
          steps: [
            { work: "Milioni: 3 → 3.000.000.", note: "Prva grupa s leve strane." },
            { work: "Hiljade: 20 → 020.000.", note: "Grupa mora imati tri cifre, pa pišemo 020." },
            { work: "Jedinice: 5 → 005.", note: "Sastavi: 3.020.005." },
          ],
          answer: "3.020.005",
        },
        {
          problem: "Zaokruži 3.462 na najbližu stotinu.",
          steps: [
            { work: "Tražimo stotine: cifra stotina je 4.", note: "Broj je 3.462." },
            { work: "Gledamo desetice: cifra desetica je 6.", note: "6 ≥ 5, pa stotinu povećavamo za 1." },
            { work: "3.462 ≈ 3.500.", note: "Ostale cifre su nule." },
          ],
          answer: "3.500",
        },
      ],
      watchOut: [
        "Grupa hiljada uvek ima tri cifre: 3 miliona i 5 hiljada piše se 3.005.000, a ne 3.5000.",
        "Pri zaokruživanju na stotine ne gledaj jedinice (kao kod zaokruživanja na desetice), već desetice.",
      ],
      keyPoints: [
        "N = {1, 2, 3, …}, N₀ = {0, 1, 2, 3, …}.",
        "Mesne vrednosti se grupišu po tri: hiljade, milioni, milijarde.",
        "Brojeve poredimo prvo po broju cifara, zatim cifru po cifru s leva.",
        "Kod zaokruživanja cifra 5–9 zaokružuje nagore.",
      ],
    },
    {
      slug: "pismeno-sabiranje-i-oduzimanje",
      unitId: "racunanje",
      title: "Pismeno sabiranje i oduzimanje višecifrenih brojeva",
      summary: "Naučićeš da pismeno sabiraš i oduzimaš brojeve sa više cifara, sa prelazom i pozajmljivanjem.",
      plainTalk:
        "Kod velikih brojeva kolone su ti najbolji prijatelj. Napišeš brojeve jedan ispod drugog tako da jedinice budu pod jedinicama, pa sabiraš kolonu po kolonu s desna na levo. Ako u koloni dobiješ više od 9, preneseš deseticu u sledeću kolonu. Kod oduzimanja, ako gornja cifra nije dovoljno velika, pozajmiš od susedne kolone.",
      why: "Pismeno računanje ti omogućava da tačno sabereš i oduzmeš velike novčane iznose ili rastojanja.",
      uses: [
        "Sabiranje velikih cena i troškova",
        "Računanje razlike između dve velike količine",
        "Vođenje budžeta za izlet",
      ],
      notes: [
        {
          title: "Pravilno poravnanje",
          text: "Brojeve pišemo jedan ispod drugog tako da cifre istih mesnih vrednosti budu poravnate. Grupe po tri cifre mogu se odvojiti razmakom ili tačkom.",
        },
        {
          title: "Pismeno sabiranje",
          text: "Sabiramo od jedinica ka većim mesnim vrednostima. Ako je zbir u koloni veći od 9, pišemo cifru jedinica, a deseticu prenosimo u sledeću kolonu.",
          formula: "45.728 + 27.396 = 73.124",
        },
        {
          title: "Pismeno oduzimanje",
          text: "Oduzimamo od jedinica ka većim mesnim vrednostima. Ako je gornja cifra manja, pozajmljujemo 1 deseticu (10 jedinica) iz prve veće kolone koja nije nula.",
          formula: "80.000 − 23.457 = 56.543",
        },
        {
          title: "Višestruko pozajmljivanje",
          text: "Kada pozajmljujemo preko nula, niz nula se pretvara u devetke. Na primer, kod 80.000 − 23.457 prvo pozajmimo od 8 hiljada.",
          formula: "80.000 − 23.457: 80 hiljada = 79 hiljada + 9 stotina + 9 desetica + 10 jedinica",
        },
        {
          title: "Provera",
          text: "Sabiranje proveravamo oduzimanjem zbira i jednog sabirka, a oduzimanje sabiranjem razlike i umanjioca.",
          formula: "45.728 + 27.396 = 73.124 → 73.124 − 27.396 = 45.728",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 45.728 + 27.396.",
          steps: [
            { work: "Poravnaj i saberi jedinice: 8 + 6 = 14 → pišemo 4, pamtimo 1.", note: "Prelaz." },
            { work: "Desetice: 2 + 9 + 1 = 12 → pišemo 2, pamtimo 1.", note: "Prenesena desetica se dodaje." },
            { work: "Stotine: 7 + 3 + 1 = 11 → pišemo 1, pamtimo 1.", note: "Dalje ide prenos u hiljade." },
            { work: "Hiljade: 5 + 7 + 1 = 13 → pišemo 3, pamtimo 1; desetice hiljada: 4 + 2 + 1 = 7.", note: "Rezultat je 73.124." },
          ],
          answer: "73.124",
        },
        {
          problem: "Izračunaj 80.000 − 23.457.",
          steps: [
            { work: "80.000 = 79.000 + 990 + 10 (pozajmljivanje kroz nule).", note: "Nule se pretvaraju u 9, a prva cifra se smanjuje za 1." },
            { work: "Jedinice: 10 − 7 = 3; desetice: 9 − 5 = 4; stotine: 9 − 4 = 5.", note: "Prve tri cifre su 543." },
            { work: "Hiljade: 79 − 23 = 56.", note: "Rezultat je 56.543. Provera: 56.543 + 23.457 = 80.000." },
          ],
          answer: "56.543",
        },
      ],
      watchOut: [
        "Kada pozajmljuješ preko nula, nule postaju devetke, a cifra od koje pozajmljuješ se smanjuje za 1.",
        "Ne zaboravi da dodate prenesenu deseticu u sledeću kolonu kod sabiranja.",
      ],
      keyPoints: [
        "Cifre istih mesnih vrednosti moraju biti poravnate.",
        "Sabiranje i oduzimanje idu od jedinica ka većim mesnim vrednostima.",
        "Kod prelaza pamtimo i prenosimo deseticu; kod oduzimanja pozajmljujemo.",
        "Rezultat proveri obrnutom operacijom.",
      ],
    },
    {
      slug: "pismeno-mnozenje",
      unitId: "racunanje",
      title: "Pismeno množenje višecifrenim brojem",
      summary: "Naučićeš da pismeno množiš broj dvocifrenim i višecifrenim brojem.",
      plainTalk:
        "Kada množiš 324 sa 27, kao da množiš 324 sa 7 i sa 20 pa sabereš. Zato drugi red počinje jednu cifru levo (ili nulu na kraju), jer množimo deseticama. Svaki red je posebno množenje, a na kraju ih sabereš.",
      why: "Pismeno množenje pomaže da brzo izračunaš cenu više stvari, površine i količine bez kalkulatora.",
      uses: [
        "Cena 24 karte po 350 dinara",
        "Koliko sedišta ima 36 redova po 12 mesta",
        "Ukupan broj sati u 52 nedelje",
      ],
      notes: [
        {
          title: "Množenje dvocifrenim brojem",
          text: "Prvo pomnožimo gornji broj jedinicama donjeg broja, zatim deseticama. Drugi red pišemo pomereno za jedno mesto ulevo (ili sa nulom na kraju).",
          formula: "324 × 27 = 324 × 7 + 324 × 20 = 2.268 + 6.480 = 8.748",
        },
        {
          title: "Množenje višecifrenim brojem",
          text: "Za svaku cifru donjeg broja pravimo poseban red, pomeren za onoliko mesta koliko cifra ima nula iza sebe. Na kraju sabiramo redove.",
          formula: "215 × 134 = 215 × 4 + 215 × 30 + 215 × 100",
        },
        {
          title: "Prenošenje desetica",
          text: "Kada proizvod cifara pređe 9, pišemo cifru jedinica, a desetice pamtimo i dodajemo sledećem proizvodu.",
          formula: "324 × 7: 4 × 7 = 28 → pišemo 8, pamtimo 2; 2 × 7 = 14 + 2 = 16 → pišemo 6, pamtimo 1; 3 × 7 = 21 + 1 = 22",
        },
        {
          title: "Provera",
          text: "Rezultat proveravamo deljenjem ili zamenom mesta činilaca.",
          formula: "8.748 ÷ 27 = 324",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 324 × 27.",
          steps: [
            { work: "Pomnoži 324 sa 7: 2.268.", note: "Prvi red." },
            { work: "Pomnoži 324 sa 20 (to je 324 × 2 i dodaj nulu): 6.480.", note: "Drugi red je pomeren za jedno mesto." },
            { work: "Saberi redove: 2.268 + 6.480 = 8.748.", note: "Provera: 8.748 ÷ 27 = 324." },
          ],
          answer: "8.748",
        },
        {
          problem: "Izračunaj 215 × 134.",
          steps: [
            { work: "215 × 4 = 860.", note: "Red jedinica." },
            { work: "215 × 30 = 6.450.", note: "Red desetica (pomereno za jedno mesto)." },
            { work: "215 × 100 = 21.500.", note: "Red stotina (pomereno za dva mesta)." },
            { work: "Saberi: 860 + 6.450 + 21.500 = 28.810.", note: "Ukupan proizvod." },
          ],
          answer: "28.810",
        },
      ],
      watchOut: [
        "Red za desetice mora biti pomeren za jedno mesto ulevo. Ako zaboraviš pomeranje, dobićeš pogrešan zbir.",
        "Kada prenosiš desetice, dodaj ih proizvodu sledećih cifara, a ne samo upiši pored.",
      ],
      keyPoints: [
        "Množenje višecifrenim brojem svodi se na više množenja jednocifrenim brojem.",
        "Svaki sledeći red je pomeren za jedno mesto ulevo.",
        "Redove na kraju sabereš.",
        "Rezultat proveri deljenjem.",
      ],
      practice: [{ lessonId: "arithmetic/times-table-toolkit", label: "Tablica množenja" }],
    },
    {
      slug: "pismeno-deljenje",
      unitId: "racunanje",
      title: "Pismeno deljenje dvocifrenim brojem",
      summary: "Naučićeš da pismeno deliš višecifreni broj dvocifrenim deliocem, sa ostatkom i bez ostatka.",
      plainTalk:
        "Deljenje dvocifrenim brojem izgleda teže, ali pravilo je isto kao i ranije: gledaš prvi deo deljenika s leve strane i pitaš se koliko puta delilac stane u njega. Kada ga nađeš, upišeš cifru u količnik, pomnožiš, oduzmeš i spustiš sledeću cifru.",
      why: "Deljenje dvocifrenim brojem pomaže da podeliš veće količine na jednake grupe — novac, pakete, redove.",
      uses: [
        "Podela 4.836 dinara na 12 jednakih delova",
        "Pakovanje 950 bombona u kutije po 26",
        "Računanje koliko autobusa treba za 360 učenika ako svaki prima 48",
      ],
      notes: [
        {
          title: "Postupak pismenog deljenja",
          text: "1) Gledaj prve cifre deljenika s leve strane dok ne dobiješ broj veći ili jednak deliocu. 2) Nađi najveći broj puta koliko delilac staje u taj deo i upiši cifru u količnik. 3) Pomnoži i oduzmi. 4) Spusti sledeću cifru i ponovi.",
        },
        {
          title: "Kada prva cifra nije dovoljna",
          text: "Ako prva cifra deljenika nije dovoljna, uzmemo prve dve cifre. Kada spustimo cifru koja je manja od delioca, u količniku pišemo 0.",
          formula: "4.836 ÷ 12 = 403 (48 ÷ 12 = 4; spustimo 3 → 3 < 12 → pišemo 0; spustimo 6 → 36 ÷ 12 = 3)",
        },
        {
          title: "Deljenje sa ostatkom",
          text: "Ako na kraju ostane broj manji od delioca, to je ostatak. Rezultat proveravamo formulom deljenik = delilac × količnik + ostatak.",
          formula: "950 ÷ 26 = 36 (r 14), jer je 26 × 36 + 14 = 936 + 14 = 950",
        },
        {
          title: "Provera",
          text: "Količnik pomnožimo deliocem i dodamo ostatak. Mora dobiti deljenik.",
          formula: "delilac × količnik + ostatak = deljenik",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 4.836 ÷ 12.",
          steps: [
            { work: "48 ÷ 12 = 4 → upisujemo 4 u količnik.", note: "Prve dve cifre deljenika." },
            { work: "Spustimo 3: 3 < 12, pa u količnik upisujemo 0.", note: "Zato je nula u količniku obavezna." },
            { work: "Spustimo 6: 36 ÷ 12 = 3 → upisujemo 3.", note: "Količnik je 403. Provera: 403 × 12 = 4.836." },
          ],
          answer: "403",
        },
        {
          problem: "Podeli 950 sa 26 i odredi ostatak.",
          steps: [
            { work: "95 ÷ 26 = 3 (26 × 3 = 78), ostatak 17.", note: "Spuštamo 0 → 170." },
            { work: "170 ÷ 26 = 6 (26 × 6 = 156), ostatak 14.", note: "14 < 26, pa je to konačan ostatak." },
            { work: "Provera: 26 × 36 + 14 = 936 + 14 = 950.", note: "Zapis: 950 ÷ 26 = 36 (r 14)." },
          ],
          answer: "Količnik 36, ostatak 14.",
        },
      ],
      watchOut: [
        "Kada spustiš cifru koja je manja od delioca, ne preskači nulu u količniku — ona mora biti tamo.",
        "Ostatak na kraju uvek mora biti manji od delioca.",
      ],
      keyPoints: [
        "Deljenje dvocifrenim brojem radi se cifru po cifru s leve strane.",
        "Ako je deo manji od delioca, u količniku pišemo 0.",
        "Provera: delilac × količnik + ostatak = deljenik.",
      ],
      practice: [{ lessonId: "arithmetic/division-basics", label: "Deljenje" }],
    },
    {
      slug: "svojstva-izrazi-jednacine",
      unitId: "racunanje",
      title: "Svojstva operacija, izrazi, jednačine i nejednačine",
      summary: "Utvrdićeš svojstva sabiranja i množenja i rešavati složenije izraze, jednačine i nejednačine.",
      plainTalk:
        "Brojevi se ponašaju po pravilima koja ti olakšavaju račun. Možeš da zameniš mesta sabircima ili činiocima, da grupišeš brojeve kako ti je lakše i da broj ispred zagrade podeliš svakom broju u zagradi. Jednačine rešavamo tako što „skidamo“ korake jedan po jedan, kao kad otpakujemo poklon.",
      why: "Svojstva i jednačine pomažu da brže računaš i da rešiš zadatke u kojima nešto nije poznato.",
      uses: [
        "Brže sabiranje u prodavnici (npr. 25 + 47 + 75)",
        "Nalaženje nepoznate cene ili količine",
        "Rešavanje zadataka sa novcem i merama",
      ],
      notes: [
        {
          title: "Svojstva sabiranja i množenja",
          text: "Zamena mesta (komutativnost), združivanje (asocijativnost) i raspodela (distributivnost) važe za sve brojeve.",
          formula: "a + b = b + a · a × b = b × a · a × (b + c) = a × b + a × c",
        },
        {
          title: "Posebni brojevi 0 i 1",
          text: "Dodavanje nule ne menja broj, množenje nulom daje nulu, a množenje jedinicom ne menja broj.",
          formula: "a + 0 = a · a × 0 = 0 · a × 1 = a",
        },
        {
          title: "Brojevni izrazi sa zagradama",
          text: "Prvo računamo zagrade, zatim množenje i deljenje, pa sabiranje i oduzimanje. Iste operacije idu s leva na desno.",
          formula: "(120 − 4 × 15) ÷ 3 = (120 − 60) ÷ 3 = 60 ÷ 3 = 20",
        },
        {
          title: "Jednačine",
          text: "Jednačinu rešavamo primenjujući suprotne operacije na obe strane. Rešenje uvek proverimo uvrštavanjem.",
          formula: "4 × x + 25 = 93 → 4 × x = 68 → x = 17",
        },
        {
          title: "Nejednačine",
          text: "Nejednačinu rešavamo na isti način, a rešenje je skup brojeva. Kada množimo ili delimo negativnim brojem, znak se okreće — ali u N₀ radimo samo sa pozitivnim brojevima, pa se znak ne menja.",
          formula: "5 × x − 7 > 18 → 5 × x > 25 → x > 5 → x ∈ {6, 7, 8, …}",
        },
      ],
      examples: [
        {
          problem: "Izračunaj (120 − 4 × 15) ÷ 3.",
          steps: [
            { work: "U zagradi prvo množenje: 4 × 15 = 60.", note: "Množenje ima prednost." },
            { work: "Zagrada: 120 − 60 = 60.", note: "Sada je izraz 60 ÷ 3." },
            { work: "60 ÷ 3 = 20.", note: "Rezultat je 20." },
          ],
          answer: "20",
        },
        {
          problem: "Reši jednačinu 4 × x + 25 = 93.",
          steps: [
            { work: "Od obe strane oduzmi 25: 4 × x = 68.", note: "Suprotna operacija sabiranju." },
            { work: "Podeli obe strane sa 4: x = 17.", note: "Suprotna operacija množenju." },
            { work: "Provera: 4 × 17 + 25 = 68 + 25 = 93.", note: "Rešenje je tačno." },
          ],
          answer: "x = 17",
        },
        {
          problem: "Reši nejednačinu 5 × x − 7 > 18 u skupu N₀.",
          steps: [
            { work: "Dodaj 7 na obe strane: 5 × x > 25.", note: "Suprotna operacija oduzimanju." },
            { work: "Podeli sa 5: x > 5.", note: "Znak ostaje > jer delimo pozitivnim brojem." },
            { work: "Brojevi u N₀ veći od 5 su 6, 7, 8, …", note: "Rešenje je skup {6, 7, 8, …}." },
          ],
          answer: "x ∈ {6, 7, 8, …}",
        },
      ],
      watchOut: [
        "U izrazu 100 − (25 + 15) zagrada je obavezna: bez nje bi redosled bio drugačiji.",
        "Kod jednačine u dva koraka prvo ukloni sabiranje/oduzimanje, pa tek onda množenje/deljenje.",
      ],
      keyPoints: [
        "a + b = b + a, a × b = b × a, a × (b + c) = a × b + a × c.",
        "a + 0 = a, a × 0 = 0, a × 1 = a.",
        "Redosled: zagrade → × i ÷ → + i −.",
        "Rešenje jednačine proveri uvrštavanjem.",
      ],
    },
    {
      slug: "pravougaonik-i-kvadrat",
      unitId: "povrsina",
      title: "Pravougaonik i kvadrat: obim i konstrukcija",
      summary: "Naučićeš elemente pravougaonika i kvadrata, formule za obim i kako ih konstruišeš lenjirom i trouglom.",
      plainTalk:
        "Pravougaonik je kao vrata: dve nasuprotne stranice su iste i duže, a druge dve su iste i kraće, i svi uglovi su pravi. Kvadrat je kao prozor sa jednakim stranicama — sve četiri stranice su iste. Obim je dužina rama oko tih vrata ili prozora.",
      why: "Obim pravougaonika i kvadrata koristiš kada praviš okvir, ogradu, lajsne ili kupuješ materijal za ivice.",
      uses: [
        "Koliko lajsni treba za sobu",
        "Koliko ograde za pravougaonu baštu",
        "Izrada okvira za sliku",
      ],
      notes: [
        {
          title: "Elementi pravougaonika i kvadrata",
          text: "Pravougaonik i kvadrat imaju 4 stranice, 4 temena i 4 prava ugla. Nasuprotne stranice su paralelne i jednake.",
          formula: "pravougaonik: stranice a i b · kvadrat: stranica a",
        },
        {
          title: "Obim pravougaonika",
          text: "Obim je zbir dužina svih stranica. Pošto su nasuprotne stranice jednake, dovoljno je sabrati dužinu i širinu i pomnožiti sa 2.",
          formula: "O = 2 × (a + b)",
        },
        {
          title: "Obim kvadrata",
          text: "Sve četiri stranice su jednake, pa je obim četiri puta dužina stranice.",
          formula: "O = 4 × a",
        },
        {
          title: "Konstrukcija pravougaonika",
          text: "Nacrtamo duž AB = a. U tačkama A i B podignemo normale (pomoću trougla ili šestara) i na njih nanesemo dužinu b. Spojimo dobijene tačke.",
        },
        {
          title: "Konstrukcija kvadrata",
          text: "Nacrtamo duž AB = a. U tačkama A i B podignemo normale dužine a i spojimo krajnje tačke. Dobijeni lik ima sve četiri stranice jednake i sve uglove prave.",
        },
      ],
      examples: [
        {
          problem: "Izračunaj obim pravougaonika sa stranicama 8 cm i 5 cm.",
          steps: [
            { work: "O = 2 × (a + b).", note: "a = 8 cm, b = 5 cm." },
            { work: "O = 2 × (8 + 5) = 2 × 13.", note: "Prvo zagrada." },
            { work: "O = 26 cm.", note: "Obim je 26 centimetara." },
          ],
          answer: "26 cm",
        },
        {
          problem: "Konstruiši kvadrat sa stranicom 4 cm i izračunaj njegov obim.",
          steps: [
            { work: "Nacrtaj duž AB = 4 cm.", note: "Lenjirom." },
            { work: "U tačkama A i B podigni normale dužine 4 cm i spoji krajeve.", note: "Dobio si kvadrat." },
            { work: "O = 4 × 4 = 16 cm.", note: "Obim kvadrata." },
          ],
          answer: "16 cm",
        },
      ],
      watchOut: [
        "Kod pravougaonika obim nije a + b, već 2 × (a + b) — svaka stranica se pojavljuje dva puta.",
        "Kvadrat je poseban pravougaonik: i on ima sve uglove prave, ali su mu i sve stranice jednake.",
      ],
      keyPoints: [
        "Pravougaonik ima 4 stranice, 4 temena i 4 prava ugla.",
        "O pravougaonika = 2 × (a + b); O kvadrata = 4 × a.",
        "Konstrukcija koristi lenjir i trougao (ili šestar) za prave uglove.",
      ],
    },
    {
      slug: "povrsina",
      unitId: "povrsina",
      title: "Površina pravougaonika i kvadrata",
      summary: "Naučićeš šta je površina, jedinice za površinu i kako se izračunava površina pravougaonika i kvadrata.",
      plainTalk:
        "Površina govori koliko mesta neka figura zauzima — kao kada prekrivaš pod tepihom ili zid pločicama. Zamisli da pravougaonik 4 cm × 3 cm popločaš kvadratićima 1 cm × 1 cm: treba ti 4 reda po 3 kvadratića, ukupno 12 kvadratića. Zato je površina 12 cm².",
      why: "Površina ti pomaže da izračunaš koliko farbe, tepiha, pločica ili semena ti treba za neku površinu.",
      uses: [
        "Koliko pločica treba za kupatilo",
        "Koliko farbe za zid sobe",
        "Koliko tepiha za pod",
      ],
      notes: [
        {
          title: "Pojam površine",
          text: "Površina je mera dela ravni koji figura zauzima. Merimo je u kvadratnim jedinicama: kvadratni milimetar (mm²), kvadratni centimetar (cm²), kvadratni decimetar (dm²), kvadratni metar (m²).",
          formula: "P = površina · jedinice: mm², cm², dm², m²",
        },
        {
          title: "Vrste jedinica za površinu",
          text: "Svaka veća jedinica za površinu je 100 puta veća od sledeće manje. Za veće površine koristimo ar, hektar i kvadratni kilometar.",
          formula: "1 cm² = 100 mm² · 1 dm² = 100 cm² · 1 m² = 100 dm² · 1 ar = 100 m² · 1 ha = 100 ari = 10.000 m² · 1 km² = 100 ha = 1.000.000 m²",
        },
        {
          title: "Površina pravougaonika",
          text: "Površina pravougaonika je proizvod dužine i širine.",
          formula: "P = a × b",
        },
        {
          title: "Površina kvadrata",
          text: "Kod kvadrata su dužina i širina jednake, pa je površina stranica na kvadrat.",
          formula: "P = a × a = a²",
        },
        {
          title: "Ista jedinica za sve mere",
          text: "Pre računanja proveri da su dužina i širina u istim jedinicama. Ako su u različitim, pretvori ih pre množenja.",
          formula: "2 m × 50 cm = 200 cm × 50 cm = 10.000 cm² = 1 m²",
        },
      ],
      examples: [
        {
          problem: "Izračunaj površinu pravougaonika sa stranicama 7 cm i 4 cm.",
          steps: [
            { work: "P = a × b.", note: "a = 7 cm, b = 4 cm." },
            { work: "P = 7 × 4 = 28 cm².", note: "Površina je 28 kvadratnih centimetara." },
          ],
          answer: "28 cm²",
        },
        {
          problem: "Bašta je pravougaonik 12 m × 8 m. Kolika je njena površina u arima?",
          steps: [
            { work: "P = 12 × 8 = 96 m².", note: "Prvo izračunaj površinu u kvadratnim metrima." },
            { work: "1 ar = 100 m², pa 96 m² = 96 ÷ 100 ari = 0,96 ari.", note: "Manje od jednog ara." },
          ],
          answer: "96 m², odnosno 0,96 ari.",
        },
      ],
      watchOut: [
        "Površina se piše u kvadratnim jedinicama (cm², m²), a ne običnim (cm, m).",
        "Jedinice za površinu prelaze po 100, a ne po 10: 1 m² = 10.000 cm².",
      ],
      keyPoints: [
        "Površina je mera dela ravni koji figura zauzima.",
        "Jedinice: mm², cm², dm², m², ar, hektar, km².",
        "P pravougaonika = a × b; P kvadrata = a².",
        "1 m² = 100 dm² = 10.000 cm²; 1 ha = 10.000 m².",
      ],
    },
    {
      slug: "kocka-i-kvadar",
      unitId: "tela",
      title: "Kocka i kvadar",
      summary: "Naučićeš elemente kocke i kvadra i kako se izračunava njihova površina.",
      plainTalk:
        "Kocka je kao kockica za slaganje: 6 strana, sve jednake, 12 ivica i 8 temena. Kvadar je kao kutija za cipele: takođe ima 6 strana, 12 ivica i 8 temena, ali su strane pravougaonici i nasuprotne strane su jednake. Površina tela je zbir površina svih njegovih strana — kao da raširiš kutiju u ravnu mrežu i izračunaš koliko papira treba da je oblepiš.",
      why: "Površina kocke i kvadra pomaže da izračunaš koliko kartona ili papira treba za kutiju ili poklon.",
      uses: [
        "Koliko papira treba za umotavanje poklona",
        "Koliko kartona za kutiju",
        "Koliko boje za obojenje kockice",
      ],
      notes: [
        {
          title: "Elementi kocke i kvadra",
          text: "Kocka i kvadar imaju 6 strana (faces), 12 ivica i 8 temena. Kod kocke su sve strane kvadrati i sve ivice jednake. Kod kvadra su strane pravougaonici, a nasuprotne strane su jednake.",
          formula: "6 strana · 12 ivica · 8 temena",
        },
        {
          title: "Mreža tela",
          text: "Kada se telo rasklopi, dobije se mreža — sastavljene figure od 6 pravougaonika (ili kvadrata). Površina tela jednaka je površini njegove mreže.",
        },
        {
          title: "Površina kocke",
          text: "Kocka ima 6 jednakih kvadratnih strana, pa je njena površina 6 puta stranica na kvadrat.",
          formula: "P = 6 × a²",
        },
        {
          title: "Površina kvadra",
          text: "Kvadar ima tri para jednakih strana: dve a×b, dve a×c i dve b×c.",
          formula: "P = 2 × (a×b + a×c + b×c)",
        },
      ],
      examples: [
        {
          problem: "Izračunaj površinu kocke sa ivicom 3 cm.",
          steps: [
            { work: "P = 6 × a².", note: "Kocka ima 6 jednakih kvadrata." },
            { work: "a² = 3 × 3 = 9 cm².", note: "Površina jedne strane." },
            { work: "P = 6 × 9 = 54 cm².", note: "Ukupna površina kocke." },
          ],
          answer: "54 cm²",
        },
        {
          problem: "Izračunaj površinu kvadra sa ivicama 5 cm, 4 cm i 2 cm.",
          steps: [
            { work: "a×b = 5 × 4 = 20, a×c = 5 × 2 = 10, b×c = 4 × 2 = 8.", note: "Površine tri različite strane." },
            { work: "Zbir: 20 + 10 + 8 = 38.", note: "Svaka strana postoji dva puta." },
            { work: "P = 2 × 38 = 76 cm².", note: "Ukupna površina kvadra je 76 cm²." },
          ],
          answer: "76 cm²",
        },
      ],
      watchOut: [
        "Kod kvadra ne zaboravi da svaku vrstu strane množiš sa 2 — svaka strana ima svoju nasuprot nju.",
        "Površina je u kvadratnim jedinicama (cm²), a ne u običnim centimetrima.",
      ],
      keyPoints: [
        "Kocka i kvadar imaju 6 strana, 12 ivica i 8 temena.",
        "Kocka: svih 6 strana su jednaki kvadrati, P = 6 × a².",
        "Kvadar: nasuprotne strane su jednake, P = 2 × (ab + ac + bc).",
      ],
    },
    {
      slug: "zapremina",
      unitId: "tela",
      title: "Zapremina kocke i kvadra",
      summary: "Naučićeš šta je zapremina, jedinice za zapreminu i kako se izračunava zapremina kocke i kvadra.",
      plainTalk:
        "Zapremina govori koliko prostora neko telo zauzima — koliko vode stane u akvarijum ili koliko kockica stane u kutiju. Zamisli kocku 1 cm × 1 cm × 1 cm — to je jedan kubni centimetar. Ako u kutiju 4 × 3 × 2 cm stane 24 takve kockice, zapremina je 24 cm³.",
      why: "Zapremina ti pomaže da izračunaš koliko tečnosti stane u posudu ili koliko materijala treba za punu kutiju.",
      uses: [
        "Koliko vode stane u bazen ili akvarijum",
        "Koliko kutija stane u kamion",
        "Koliko soka stane u čašu",
      ],
      notes: [
        {
          title: "Pojam zapremine",
          text: "Zapremina je mera prostora koji telo zauzima. Merimo je u kubnim jedinicama: kubni milimetar (mm³), kubni centimetar (cm³), kubni decimetar (dm³), kubni metar (m³).",
          formula: "V = zapremina · jedinice: mm³, cm³, dm³, m³",
        },
        {
          title: "Jedinice za zapreminu",
          text: "Svaka veća jedinica za zapreminu je 1000 puta veća od sledeće manje. Jedan kubni decimetar jednak je jednom litru.",
          formula: "1 cm³ = 1000 mm³ · 1 dm³ = 1000 cm³ · 1 m³ = 1000 dm³ · 1 dm³ = 1 l",
        },
        {
          title: "Zapremina kocke",
          text: "Zapremina kocke je stranica na treći stepen.",
          formula: "V = a × a × a = a³",
        },
        {
          title: "Zapremina kvadra",
          text: "Zapremina kvadra je proizvod dužine, širine i visine.",
          formula: "V = a × b × c",
        },
        {
          title: "Odnos zapremine i litara",
          text: "Kada posudu merimo u decimetrima, zapremina u kubnim decimetrima brojčano je jednaka zapremini u litrima. Sud 1 dm × 1 dm × 1 dm ima zapreminu 1 dm³ = 1 l.",
          formula: "1 dm³ = 1 l · 1 m³ = 1000 l",
        },
      ],
      examples: [
        {
          problem: "Izračunaj zapreminu kocke sa ivicom 4 cm.",
          steps: [
            { work: "V = a³ = a × a × a.", note: "a = 4 cm." },
            { work: "V = 4 × 4 × 4 = 64 cm³.", note: "Zapremina je 64 kubna centimetra." },
          ],
          answer: "64 cm³",
        },
        {
          problem: "Kutija je dugačka 5 dm, široka 3 dm i visoka 2 dm. Koliko litara stane u nju?",
          steps: [
            { work: "V = a × b × c = 5 × 3 × 2 = 30 dm³.", note: "Prvo zapremina u kubnim decimetrima." },
            { work: "1 dm³ = 1 l, pa je 30 dm³ = 30 l.", note: "U kutiju stane 30 litara." },
          ],
          answer: "30 litara",
        },
      ],
      watchOut: [
        "Zapremina je u kubnim jedinicama (cm³, m³), a površina u kvadratnim (cm², m²).",
        "Kod pretvaranja kubnih jedinica množi se sa 1000, a ne sa 100.",
      ],
      keyPoints: [
        "Zapremina je mera prostora koji telo zauzima.",
        "V kocke = a³; V kvadra = a × b × c.",
        "1 dm³ = 1000 cm³ = 1 litar; 1 m³ = 1000 dm³.",
      ],
    },
    {
      slug: "tabele-i-dijagrami",
      unitId: "podaci",
      title: "Tabele i stubičasti dijagrami",
      summary: "Naučićeš da čitaš i prikazuješ podatke pomoću tabela i stubičastih dijagrama.",
      plainTalk:
        "Kada skupiš mnogo podataka — na primer, koje voće deca najviše vole — lakše ih je razumeti ako ih složiš u tabelu ili nacrtaš stubiće. Tabela je kao spisak u redovima i kolonama, a stubičasti dijagram je slika te tabele: veći broj znači viši stubić.",
      why: "Tabele i dijagrami pomažu da brzo vidiš šta je najveće, najmanje ili koliko je ukupno — u školi, sportu i vestima.",
      uses: [
        "Rezultati glasanja u odeljenju",
        "Koliko kišnih dana je bilo u mesecu",
        "Pregled prodaje u prodavnici",
      ],
      notes: [
        {
          title: "Tabela",
          text: "Tabela se sastoji od redova i kolona. Na vrhu kolona pišemo nazive (npr. voće, broj učenika), a u redovima su podaci. Iz tabele čitamo pojedinačne vrednosti, zbir i razliku.",
        },
        {
          title: "Stubičasti dijagram",
          text: "Stubičasti dijagram ima naslov, horizontalnu osu (gde pišemo kategorije) i vertikalnu osu (gde pišemo brojeve). Iznad svake kategorije crtamo stubić čija visina odgovara broju.",
        },
        {
          title: "Razmera (skala)",
          text: "Kada su brojevi veliki, koristimo razmeru: jedan kvadratić predstavlja više jedinica. Npr. ako 1 kvadratić = 2 učenika, stubić od 4 kvadratića znači 8 učenika.",
          formula: "1 kvadratić = 2 → 4 kvadratića = 4 × 2 = 8",
        },
        {
          title: "Čitanje dijagrama",
          text: "Iz dijagrama možemo da pročitamo pojedinačne vrednosti, pronađemo najveću i najmanju, izračunamo zbir, razliku i prosek.",
          formula: "najveća vrednost − najmanja vrednost = raspon",
        },
      ],
      examples: [
        {
          problem: "U tabeli je prikazano omiljeno voće učenika: jabuka 8, banana 6, kruška 4, pomorandža 10. Koliko je ukupno učenika i koje voće je najpopularnije?",
          steps: [
            { work: "Saberi sve vrednosti: 8 + 6 + 4 + 10.", note: "Ukupan broj." },
            { work: "8 + 6 = 14, 14 + 4 = 18, 18 + 10 = 28.", note: "Ukupno 28 učenika." },
            { work: "Najveći broj je 10, a to je pomorandža.", note: "Pomorandža je najpopularnija." },
          ],
          answer: "Ukupno 28 učenika; najpopularnija je pomorandža.",
        },
        {
          problem: "U stubičastom dijagramu 1 kvadratić predstavlja 5 knjiga. Stubić za ponedeljak ima 3 kvadratića, a za utorak 4. Koliko je knjiga pročitano u ponedeljak i utorak zajedno?",
          steps: [
            { work: "Ponedeljak: 3 × 5 = 15 knjiga.", note: "3 kvadratića." },
            { work: "Utorak: 4 × 5 = 20 knjiga.", note: "4 kvadratića." },
            { work: "Ukupno: 15 + 20 = 35 knjiga.", note: "Zajedno 35 knjiga." },
          ],
          answer: "35 knjiga",
        },
      ],
      watchOut: [
        "Uvek proveri razmeru: jedan kvadratić ne mora značiti jednu jedinicu — može značiti 2, 5 ili 10.",
        "Kada računaš razliku između dve kategorije, oduzmi manju vrednost od veće.",
      ],
      keyPoints: [
        "Tabela ima redove i kolone sa nazivima i podacima.",
        "Stubičasti dijagram prikazuje podatke visinom stubića.",
        "Razmera kaže koliko jedinica predstavlja jedan kvadratić.",
        "Iz dijagrama čitamo pojedinačne vrednosti, zbir, razliku i najveću/najmanju.",
      ],
    },
  ],
};
