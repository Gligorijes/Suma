/**
 * „Generalno učenje“ — the long-term learning path from grade 1 to faculty
 * entrance exams (FTN, PMF and related technical / natural-science schools).
 *
 * Stage 1 (grades 1–8) is fully implemented as Gradivo lessons with quizzes
 * (88 lessons). Stage 2 (high-school years 1–4) is fully implemented as the
 * `src/lib/srednja` dataset with lessons and 5-question quizzes (89 lessons,
 * 19 modules); the module/lesson lists below are the roadmap those live
 * lessons are validated against. Stage 3 (FTN/PMF entrance prep) is
 * implemented in `src/lib/prijemni` with thematic problem sets, timed
 * simulations and an error notebook.
 */

export interface UcenjeModule {
  id: string;
  title: string;
  /** One sentence describing what the module covers and why it matters. */
  summary: string;
  /** Lesson topics planned inside the module. */
  lessons: string[];
}

export interface UcenjeYear {
  year: 1 | 2 | 3 | 4;
  title: string;
  tagline: string;
  modules: UcenjeModule[];
}

export interface UcenjeTrack {
  id: "ftn" | "pmf";
  name: string;
  subtitle: string;
  description: string;
  examFocus: string[];
  goals: string[];
}

export interface UcenjeStage {
  id: "osnovna" | "srednja" | "prijemni";
  number: string;
  title: string;
  range: string;
  status: "available" | "planned";
  statusLabel: string;
  summary: string;
}

export interface StudyMethodStep {
  number: string;
  title: string;
  text: string;
}

export const UCENJE_STAGES: UcenjeStage[] = [
  {
    id: "osnovna",
    number: "01",
    title: "Osnovna škola",
    range: "1–8. razred",
    status: "available",
    statusLabel: "Dostupno",
    summary:
      "88 detaljnih lekcija i 88 kvizova „Proveri znanje“ — kompletno gradivo osnovne škole sa objašnjenjima, rešenim primerima i koracima.",
  },
  {
    id: "srednja",
    number: "02",
    title: "Srednja škola",
    range: "1–4. razred",
    status: "available",
    statusLabel: "Dostupno",
    summary:
      "Kompletna gimnazijska matematika kroz 4 razreda, 19 modula i 89 lekcija sa kvizovima: realni brojevi, polinomi, funkcije, trigonometrija, analitička geometrija, stereometrija, nizovi, izvodi, integrali, kompleksni brojevi, matrice i verovatnoća.",
  },
  {
    id: "prijemni",
    number: "03",
    title: "Prijemni za FTN i PMF",
    range: "Završna priprema",
    status: "available",
    statusLabel: "Dostupno",
    summary:
      "Prijemni modul: 5 tematskih oblasti sa 40 prijemnih zadataka i postupcima, 3 simulacije pod vremenom, beležnik grešaka i individualni plan ponavljanja — sve lokalno u pregledaču.",
  },
];

export const HIGH_SCHOOL_YEARS: UcenjeYear[] = [
  {
    year: 1,
    title: "1. razred srednje škole",
    tagline: "Temelji srednjoškolske algebre i geometrije: od realnih brojeva do kvadrata i kruga.",
    modules: [
      {
        id: "s1-realni-brojevi",
        title: "Skupovi i realni brojevi",
        summary: "Intervali, apsolutna vrednost, stepeni i koreni — jezik na kom je napisana cela srednja škola.",
        lessons: [
          "Skupovi i operacije sa skupovima",
          "Intervali i apsolutna vrednost",
          "Stepeni sa racionalnim izložiocem",
          "Koreni i racionalisanje imenioca",
          "Proporcije i procentni račun",
        ],
      },
      {
        id: "s1-polonomi",
        title: "Polinomi i racionalni izrazi",
        summary: "Operacije sa polinomima, deljenje, Bezuova teorema i Hornerova šema, sređivanje racionalnih izraza.",
        lessons: [
          "Množenje i deljenje polinoma",
          "Bezuova teorema i Hornerova šema",
          "Rastavljanje polinoma na činioce",
          "Racionalni izrazi i njihov domen",
          "Složeni racionalni izrazi",
        ],
      },
      {
        id: "s1-jednacine",
        title: "Jednačine i nejednačine",
        summary: "Linearne, kvadratne, iracionalne i jednačine sa apsolutnom vrednošću, kao i sistemi jednačina.",
        lessons: [
          "Linearne jednačine i nejednačine",
          "Kvadratne jednačine i Vietove formule",
          "Kvadratne nejednačine i znak kvadratne funkcije",
          "Sistemi linearnih i kvadratnih jednačina",
          "Jednačine sa apsolutnom vrednošću",
          "Iracionalne jednačine",
        ],
      },
      {
        id: "s1-funkcije",
        title: "Funkcije i grafovi",
        summary: "Pojam funkcije, linearna i kvadratna funkcija, transformacije grafika i inverzna funkcija.",
        lessons: [
          "Pojam funkcije, domen i kodomen",
          "Linearna funkcija i nagib prave",
          "Kvadratna funkcija i teme parabole",
          "Transformacije grafika",
          "Kompozicija i inverzna funkcija",
        ],
      },
      {
        id: "s1-planimetrija",
        title: "Planimetrija",
        summary: "Trouglovi, četvorouglovi, krug, sličnost i trigonometrija pravouglog trougla.",
        lessons: [
          "Trougao: uglovi i značajne tačke",
          "Sličnost i Talesova teorema",
          "Pitagorina teorema i primene",
          "Četvorouglovi i površine",
          "Krug: uglovi, tetive i tangente",
          "Trigonometrija pravouglog trougla",
        ],
      },
    ],
  },
  {
    year: 2,
    title: "2. razred srednje škole",
    tagline: "Funkcije, trigonometrija, analitička geometrija, stereometrija i kombinatorika.",
    modules: [
      {
        id: "s2-eksponencijalne-logaritamske",
        title: "Eksponencijalne i logaritamske funkcije",
        summary: "Stepeni sa realnim izložiocem, eksponencijalne i logaritamske jednačine i nejednačine.",
        lessons: [
          "Stepeni sa realnim izložiocem",
          "Eksponencijalna funkcija i jednačine",
          "Logaritmi i logaritamske funkcije",
          "Logaritamske jednačine i nejednačine",
        ],
      },
      {
        id: "s2-trigonometrija",
        title: "Trigonometrija",
        summary: "Trigonometrijske funkcije, adicione formule, trigonometrijske jednačine i rešavanje trougla.",
        lessons: [
          "Trigonometrijska kružnica i funkcije",
          "Adicione formule",
          "Trigonometrijske jednačine",
          "Sinusna i kosinusna teorema",
          "Primene trigonometrije u geometriji",
        ],
      },
      {
        id: "s2-analiticka-geometrija",
        title: "Analitička geometrija u ravni",
        summary: "Koordinate, prava, kružnica i vektori — geometrija prevedena u algebru.",
        lessons: [
          "Rastojanje, sredina duži i vektori",
          "Jednačina prave i međusobni položaj pravih",
          "Kružnica i njeni oblici",
          "Međusobni položaj prave i kružnice",
          "Vektori i skalarni proizvod",
        ],
      },
      {
        id: "s2-stereometrija",
        title: "Stereometrija",
        summary: "Poliedri i obrtna tela: elementi, mreže, preseci, površine i zapremine.",
        lessons: [
          "Poliedri: prizma i piramida",
          "Obrtna tela: valjak, kupa i lopta",
          "Površine i zapremine složenih tela",
          "Preseci i mreže tela",
        ],
      },
      {
        id: "s2-kombinatorika",
        title: "Kombinatorika i verovatnoća",
        summary: "Brojanje bez pogađanja: permutacije, kombinacije, binomna teorema i verovatnoća događaja.",
        lessons: [
          "Permutacije, varijacije i kombinacije",
          "Binomna teorema",
          "Klasična verovatnoća",
          "Uslovna verovatnoća i nezavisnost",
        ],
      },
    ],
  },
  {
    year: 3,
    title: "3. razred srednje škole",
    tagline: "Nizovi, granične vrednosti, izvodi, kompleksni brojevi i konusni preseci.",
    modules: [
      {
        id: "s3-nizovi",
        title: "Nizovi",
        summary: "Aritmetički i geometrijski niz, matematička indukcija i granična vrednost niza.",
        lessons: [
          "Aritmetički niz",
          "Geometrijski niz",
          "Matematička indukcija",
          "Rekurentni nizovi i granična vrednost niza",
        ],
      },
      {
        id: "s3-izvod",
        title: "Granične vrednosti i izvod",
        summary: "Od granične vrednosti funkcije do izvoda, monotonije, ekstrema i optimizacije.",
        lessons: [
          "Granična vrednost funkcije",
          "Neprekidnost i asimptote",
          "Definicija izvoda i tangenta",
          "Pravila diferenciranja i složena funkcija",
          "Monotonija, ekstremi i optimizacija",
          "Lopitalovo pravilo",
        ],
      },
      {
        id: "s3-kompleksni",
        title: "Kompleksni brojevi",
        summary: "Algebarski i trigonometrijski oblik, Moavrova formula i korenovanje kompleksnih brojeva.",
        lessons: [
          "Algebarski oblik i operacije",
          "Konjugovano kompleksni brojevi i moduo",
          "Trigonometrijski oblik i Moavrova formula",
          "Korenovanje kompleksnih brojeva",
        ],
      },
      {
        id: "s3-konusni-preseci",
        title: "Konusni preseci",
        summary: "Kružnica, elipsa, hiperbola i parabola kroz jednačine, osobine i grafike.",
        lessons: [
          "Kružnica i elipsa",
          "Hiperbola",
          "Parabola",
          "Jednačine i osobine konusnih preseka",
        ],
      },
      {
        id: "s3-verovatnoca-statistika",
        title: "Verovatnoća i statistika",
        summary: "Slučajne promenljive, raspodele i statistička analiza podataka.",
        lessons: [
          "Slučajna promenljiva i raspodele",
          "Binomna raspodela",
          "Mere centralne tendencije i rasipanja",
          "Osnove statistike i interpretacija podataka",
        ],
      },
    ],
  },
  {
    year: 4,
    title: "4. razred srednje škole",
    tagline: "Integrali, diferencijalne jednačine, matrice i završni intenziv za prijemni.",
    modules: [
      {
        id: "s4-integrali",
        title: "Integrali i primene",
        summary: "Neodređeni i određeni integral, smena, parcijalna integracija i primene u geometriji i fizici.",
        lessons: [
          "Neodređeni integral i tablica",
          "Metoda smene",
          "Parcijalna integracija",
          "Određeni integral i Njutn–Lajbnicova formula",
          "Primene: površine, zapremine i rad",
        ],
      },
      {
        id: "s4-diferencijalne-jednacine",
        title: "Diferencijalne jednačine",
        summary: "Osnovni pojmovi, razdvajanje promenljivih i linearna jednačina prvog reda.",
        lessons: [
          "Osnovni pojmovi i red jednačine",
          "Jednačine sa razdvajanjem promenljivih",
          "Linearna diferencijalna jednačina prvog reda",
          "Primene u fizici i tehnici",
        ],
      },
      {
        id: "s4-matrice",
        title: "Matrice i linearna algebra",
        summary: "Matrice, determinante, sistemi jednačina i uvod u sopstvene vrednosti — most ka fakultetu.",
        lessons: [
          "Matrice i operacije sa matricama",
          "Determinante i inverzna matrica",
          "Sistemi linearnih jednačina (Gausov metod)",
          "Uvod u sopstvene vrednosti i vektore",
        ],
      },
      {
        id: "s4-prijemni-intenziv",
        title: "Prijemni intenziv",
        summary: "Sistematizacija svega naučenog, zadaci sa prijemnih rokova, simulacije i analiza grešaka.",
        lessons: [
          "Sistematizacija: algebra i funkcije",
          "Sistematizacija: geometrija i trigonometrija",
          "Sistematizacija: nizovi, analiza i verovatnoća",
          "Zadaci sa prijemnih rokova FTN i PMF",
          "Simulacije pod vremenom i analiza grešaka",
        ],
      },
    ],
  },
];

export const FACULTY_TRACKS: UcenjeTrack[] = [
  {
    id: "ftn",
    name: "FTN — Fakultet tehničkih nauka",
    subtitle: "I srodni tehnički fakulteti: ETF, Mašinski, Građevinski, Saobraćajni, tehnološki…",
    description:
      "Cilj je da prijemni iz matematike bude rutina: sigurne transformacije, prepoznavanje tipova zadataka i mirna glava pod vremenom.",
    examFocus: [
      "Algebra i funkcije — najveći deo prijemnog",
      "Trigonometrija i analitička geometrija",
      "Planimetrija i stereometrija",
      "Nizovi, kombinatorika i verovatnoća",
      "Izvodi i integrali na nivou potrebnom za tehničke studije",
    ],
    goals: [
      "Bez izgubljenih bodova na osnovnim transformacijama",
      "Prepoznavanje tipa zadatka u prvih dvadesetak sekundi",
      "Rešavanje celog prijemnog u zadatom vremenu",
      "Lični beležnik grešaka i njihovo sistematsko uklanjanje",
    ],
  },
  {
    id: "pmf",
    name: "PMF — Prirodno-matematički fakulteti",
    subtitle: "Matematika, informatika, fizika, hemija, biologija i srodni smerovi",
    description:
      "Ovde predznanje mora da bude dublje od formule: traži se razumevanje zašto nešto važi, umeće dokazivanja i rešavanje problemskih zadataka.",
    examFocus: [
      "Dublja algebra: polinomi, nejednačine, kompleksni brojevi",
      "Funkcije, nizovi i granične vrednosti",
      "Trigonometrija i geometrija sa dokazima",
      "Izvodi i integrali",
      "Verovatnoća, kombinatorika i statistika",
    ],
    goals: [
      "Razumevanje definicija i teoreme, ne samo recepata",
      "Samostalno dokazivanje ključnih tvrdnji",
      "Rešavanje težih, višekoračnih problemskih zadataka",
      "Čvrsta osnova za fiziku i programske predmete na fakultetu",
    ],
  },
];

export const CORE_GOALS: string[] = [
  "Realni brojevi i sigurne algebarske transformacije",
  "Funkcije, jednačine i nejednačine bez praznina",
  "Trigonometrija i geometrija sa dokazima",
  "Nizovi, granične vrednosti, izvodi i integrali",
  "Kombinatorika, verovatnoća i statistika",
  "Strategija rešavanja prijemnog: tempo, redosled i analiza grešaka",
];

export const STUDY_METHOD: StudyMethodStep[] = [
  {
    number: "01",
    title: "Dijagnostika",
    text: "Kratka provera na početku pokaže koje oblasti već stoje, a koje treba prvo ojačati — bez pogađanja odakle da se krene.",
  },
  {
    number: "02",
    title: "Razumevanje",
    text: "Lekcija ide od prostog objašnjenja preko pravila i formula do rešenih primera korak po korak.",
  },
  {
    number: "03",
    title: "Provera znanja",
    text: "Kviz od 5 pitanja posle svake lekcije: odmah vidiš tačan odgovor, objašnjenje i ceo postupak.",
  },
  {
    number: "04",
    title: "Prijemni zadaci",
    text: "Iste ideje u obliku zadataka sa prijemnih rokova, od lakših ka težim, sa naglaskom na tipove koji se ponavljaju.",
  },
  {
    number: "05",
    title: "Simulacije i greške",
    text: "Prijemni pod vremenom, analiza grešaka i ponavljanje dok svaki tip zadatka ne postane rutina.",
  },
];

export const HIGH_SCHOOL_MODULE_COUNT = HIGH_SCHOOL_YEARS.reduce(
  (sum, year) => sum + year.modules.length,
  0,
);

export const HIGH_SCHOOL_LESSON_COUNT = HIGH_SCHOOL_YEARS.reduce(
  (sum, year) => sum + year.modules.reduce((moduleSum, module) => moduleSum + module.lessons.length, 0),
  0,
);
