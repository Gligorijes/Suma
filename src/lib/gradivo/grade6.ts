import type { GradivoGrade } from "./types";

export const grade6: GradivoGrade = {
  grade: 6,
  title: "6. razred",
  tagline: "Celi i racionalni brojevi, trougao, četvorougao i površine.",
  intro:
    "U šestom razredu upoznaješ negativne brojeve i skupove Z i Q, detaljno proučavaš trougao (uglovi, podudarnost, značajne tačke) i četvorouglove (paralelogram, trapez, deltoid), a zatim učiš formule za površinu trougla i četvorouglova.",
  units: [
    { id: "celi-brojevi", title: "Celi brojevi" },
    { id: "trougao", title: "Trougao" },
    { id: "racionalni-brojevi", title: "Racionalni brojevi" },
    { id: "cetvorougao", title: "Četvorougao" },
    { id: "povrsine", title: "Površina četvorougla i trougla" },
  ],
  lessons: [
    {
      slug: "celi-brojevi",
      unitId: "celi-brojevi",
      title: "Celi brojevi i brojevna prava",
      summary: "Upoznaćeš skup Z, suprotne brojeve, apsolutnu vrednost i poređenje celih brojeva.",
      plainTalk:
        "Zamisli brojevnu pravu kao stepenište koje ide i ispod nule. Brojevi iznad nule su pozitivni, brojevi ispod nule su negativni, a nula je na sredini. Negativni broj je kao dug ili hladnoća ispod nule: −5 je manje od −2 jer je dublje ispod nule.",
      why: "Celi brojevi opisuju temperature ispod nule, dugove, dubine mora, liftove ispod prizemlja i promene na bolje ili gore.",
      uses: [
        "Temperatura −7 °C zimi",
        "Dubina mora −20 m",
        "Stanje na računu kada si u minusu",
      ],
      notes: [
        {
          title: "Skup celih brojeva Z",
          text: "Celi brojevi su svi prirodni brojevi, njihovi suprotni (negativni) brojevi i nula.",
          formula: "Z = {…, −3, −2, −1, 0, 1, 2, 3, …}",
        },
        {
          title: "Pozitivni, negativni i nula",
          text: "Brojevi veći od nule su pozitivni, manji od nule su negativni. Nula nije ni pozitivna ni negativna.",
          formula: "−5 < 0 < 5",
        },
        {
          title: "Suprotni brojevi",
          text: "Dva broja su suprotna ako su jednako udaljena od nule na suprotnim stranama. Njihov zbir je 0. Suprotan broj broja a je −a.",
          formula: "3 i −3 su suprotni · (−3) + 3 = 0",
        },
        {
          title: "Apsolutna vrednost",
          text: "Apsolutna vrednost |a| je rastojanje broja a od nule na brojevnoj pravoj. Uvek je nenegativna.",
          formula: "|5| = 5 · |−5| = 5 · |0| = 0",
        },
        {
          title: "Poređenje celih brojeva",
          text: "Na brojevnoj pravoj veći broj je desno. Zato je svaki pozitivan broj veći od svakog negativnog, a od dva negativna broja veći je onaj čija je apsolutna vrednost manja.",
          formula: "−7 < −3 < 0 < 4 · jer je |−7| = 7 > |−3| = 3",
        },
      ],
      examples: [
        {
          problem: "Koji je broj veći: −7 ili −3?",
          steps: [
            { work: "Oba su negativna. Uporedi apsolutne vrednosti: |−7| = 7, |−3| = 3.", note: "Veća apsolutna vrednost znači dublje ispod nule." },
            { work: "3 < 7, pa je −3 bliže nuli i veće je.", note: "Zato je −7 < −3." },
          ],
          answer: "−3 je veće.",
        },
        {
          problem: "Izračunaj |−8| + |3|.",
          steps: [
            { work: "|−8| = 8, |3| = 3.", note: "Apsolutna vrednost uklanja znak minus." },
            { work: "8 + 3 = 11.", note: "Rezultat je 11." },
          ],
          answer: "11",
        },
      ],
      watchOut: [
        "−10 je manje od −2, iako je 10 veće od 2. Kod negativnih brojeva je obrnuto.",
        "Apsolutna vrednost nikada nije negativna: |−7| = 7.",
      ],
      keyPoints: [
        "Z = {…, −2, −1, 0, 1, 2, …}.",
        "Suprotni brojevi imaju zbir 0: a + (−a) = 0.",
        "|a| je rastojanje od nule i uvek je ≥ 0.",
        "Na brojevnoj pravoj veći broj je desno.",
      ],
      practice: [{ lessonId: "pre-algebra/integers-and-number-line", label: "Celi brojevi i brojevna prava" }],
    },
    {
      slug: "operacije-sa-celim-brojevima",
      unitId: "celi-brojevi",
      title: "Operacije sa celim brojevima",
      summary: "Naučićeš sabiranje, oduzimanje, množenje i deljenje celih brojeva i rešavanje jednačina i nejednačina.",
      plainTalk:
        "Kod sabiranja razmišljaj o novcu: ako imaš dug 7 dinara i zaradiš 4, dug je sada 3 dinara (−7 + 4 = −3). Kod oduzimanja negativnog broja, dug nestaje: −5 − (−2) je kao da ti je neko oprostio 2 dinara duha, pa je −3. Kod množenja i deljenja važi jednostavno pravilo: isti znak daje plus, različit daje minus.",
      why: "Računanje sa celim brojevima koristiš za temperature, promene novca, kretanje gore-dole i skor u igrama.",
      uses: [
        "Promena temperature sa −5 °C na +3 °C",
        "Računanje duga i uplate",
        "Promena nivoa vode u bazenu",
      ],
      notes: [
        {
          title: "Sabiranje celih brojeva",
          text: "Ako su znakovi isti, saberemo apsolutne vrednosti i zadržimo taj znak. Ako su znakovi različiti, oduzmemo manju apsolutnu vrednost od veće i zadržimo znak broja sa većom apsolutnom vrednošću.",
          formula: "−6 + (−4) = −10 · −7 + 4 = −3 · −2 + 9 = 7",
        },
        {
          title: "Oduzimanje celih brojeva",
          text: "Oduzimanje broja b je isto kao sabiranje suprotnog broja −b.",
          formula: "a − b = a + (−b) · 5 − 8 = 5 + (−8) = −3 · −4 − (−6) = −4 + 6 = 2",
        },
        {
          title: "Množenje i deljenje celih brojeva",
          text: "Ako su znakovi isti, rezultat je pozitivan; ako su različiti, rezultat je negativan. Zatim podelimo ili pomnožimo apsolutne vrednosti.",
          formula: "(−6) × (−4) = 24 · (−6) × 4 = −24 · −36 ÷ 6 = −6 · −36 ÷ (−6) = 6",
        },
        {
          title: "Jednačine sa celim brojevima",
          text: "Rešavamo istim suprotnim operacijama. Rešenje proverimo uvrštavanjem.",
          formula: "x + 5 = −2 → x = −7 · −3 × x = 12 → x = −4",
        },
        {
          title: "Nejednačine sa celim brojevima",
          text: "Kada množimo ili delimo nejednačinu negativnim brojem, znak nejednakosti se okreće.",
          formula: "−2 × x > 6 → x < −3",
        },
      ],
      examples: [
        {
          problem: "Izračunaj −12 − (−5).",
          steps: [
            { work: "Oduzimanje negativnog je sabiranje suprotnog: −12 + 5.", note: "−(−5) = +5." },
            { work: "Znakovi su različiti: 12 − 5 = 7, a veća apsolutna vrednost je negativna.", note: "Rezultat je −7." },
          ],
          answer: "−7",
        },
        {
          problem: "Reši nejednačinu −2 × x > 6.",
          steps: [
            { work: "Podeli obe strane sa −2.", note: "Delimo negativnim brojem, pa znak okrećemo." },
            { work: "x < 6 ÷ (−2) → x < −3.", note: "Rešenje su svi celi brojevi manji od −3: −4, −5, −6, …" },
          ],
          answer: "x < −3",
        },
      ],
      watchOut: [
        "Kada deliš ili množiš nejednačinu negativnim brojem, obavezno okreni znak (>, <, ≥, ≤).",
        "−(−5) = +5, a −5 − 5 = −10. Ne pomešaj oduzimanje negativnog sa oduzimanjem pozitivnog.",
      ],
      keyPoints: [
        "Isti znakovi → saberi apsolutne vrednosti; različiti → oduzmi manju od veće.",
        "a − b = a + (−b).",
        "Isti znak → +, različit znak → − kod množenja i deljenja.",
        "Kod nejednačine se znak okreće pri množenju/deljenju negativnim brojem.",
      ],
      practice: [{ lessonId: "pre-algebra/integers-and-number-line", label: "Operacije sa celim brojevima" }],
    },
    {
      slug: "trougao-uglovi-i-stranice",
      unitId: "trougao",
      title: "Trougao: uglovi i stranice",
      summary: "Naučićeš zbir uglova trougla, spoljašnje uglove i odnos između stranica i uglova.",
      plainTalk:
        "Zamisli da obiđeš trougao prstom oko njegovih uglova. Kada se vratiš na početak, prst se okrenuo za pola kruga — 180°. Zato zbir sva tri unutrašnja ugla trougla uvek iznosi 180°, bez obzira na to kako trougao izgleda. A naspram najvećeg ugla uvek stoji najduža stranica.",
      why: "Odnosi uglova i stranica pomažu da izračunaš nepoznate uglove i da proveriš da li trougao može da postoji.",
      uses: [
        "Računanje uglova krova ili krovne konstrukcije",
        "Provera crteža i zadataka iz geometrije",
        "Razumevanje mostova i trouglastih okvira",
      ],
      notes: [
        {
          title: "Zbir unutrašnjih uglova",
          text: "Zbir sva tri unutrašnja ugla trougla je 180°.",
          formula: "α + β + γ = 180°",
        },
        {
          title: "Spoljašnji ugao trougla",
          text: "Spoljašnji ugao je ugao koji sa unutrašnjim uglom ima zajednički krak i suplementan je mu. Zbir spoljašnjih uglova trougla je 360°. Spoljašnji ugao jednak je zbiru dva nesusedna unutrašnja ugla.",
          formula: "α′ = β + γ · α + α′ = 180° · zbir spoljašnjih = 360°",
        },
        {
          title: "Odnos stranica i uglova",
          text: "U trouglu je veća stranica naspram većeg ugla, a manja stranica naspram manjeg ugla. Nasuprot jednakih uglova su jednake stranice.",
          formula: "a > b ⇔ α > β",
        },
        {
          title: "Nejednakost trougla",
          text: "Zbir dužina bilo koje dve stranice trougla veći je od dužine treće stranice. Razlika dve stranice manja je od treće.",
          formula: "a + b > c · |a − b| < c",
        },
        {
          title: "Vrste trouglova prema uglovima",
          text: "Oštrougli trougao ima sva tri ugla oštra, pravougli ima jedan prav ugao, a tupougli ima jedan tup ugao. U pravouglom trouglu najduža stranica je hipotenuza (naspram pravog ugla).",
          formula: "oštrougli: svi < 90° · pravougli: jedan = 90° · tupougli: jedan > 90°",
        },
      ],
      examples: [
        {
          problem: "Dva ugla trougla iznose 50° i 60°. Koliki je treći ugao?",
          steps: [
            { work: "Zbir unutrašnjih uglova je 180°.", note: "α + β + γ = 180°." },
            { work: "50° + 60° = 110°.", note: "Zbir poznatih uglova." },
            { work: "180° − 110° = 70°.", note: "Treći ugao je 70°." },
          ],
          answer: "70°",
        },
        {
          problem: "Spoljašnji ugao trougla iznosi 120°. Jedan nesusedni unutrašnji ugao je 50°. Koliki je drugi nesusedni ugao?",
          steps: [
            { work: "Spoljašnji ugao = zbir dva nesusedna unutrašnja ugla.", note: "α′ = β + γ." },
            { work: "120° = 50° + γ → γ = 70°.", note: "Drugi nesusedni ugao je 70°." },
          ],
          answer: "70°",
        },
      ],
      watchOut: [
        "Zbir uglova trougla je uvek 180°, a ne 360° — 360° je zbir uglova četvorougla.",
        "Spoljašnji ugao nije jednak susednom unutrašnjem, već zbiru dva nesusedna.",
      ],
      keyPoints: [
        "α + β + γ = 180°.",
        "Spoljašnji ugao = zbir dva nesusedna unutrašnja ugla; zbir spoljašnjih je 360°.",
        "Veća stranica je naspram većeg ugla.",
        "a + b > c za svake tri stranice trougla.",
      ],
    },
    {
      slug: "podudarnost-trouglova",
      unitId: "trougao",
      title: "Podudarnost trouglova",
      summary: "Naučićeš četiri stava podudarnosti (SUS, USU, SSS, SSU) i konstrukcije trouglova.",
      plainTalk:
        "Dva trougla su podudarna ako su potpuno ista — iste stranice i isti uglovi — samo možda okrenuta ili pomerena. Da bismo znali da su podudarna, ne moramo da izmerimo baš sve. Dovoljna su tri podatka po određenim pravilima: na primer, dve stranice i ugao između njih.",
      why: "Podudarnost pomaže da dokažeš jednakost duži i uglova bez merenja i da pravilno konstruišeš trouglove.",
      uses: [
        "Dokazivanje da su dva dela konstrukcije jednaka",
        "Izrada identičnih trouglastih delova",
        "Provera tačnosti crteža",
      ],
      notes: [
        {
          title: "Šta znači podudarnost",
          text: "Dva trougla su podudarna ako ih možemo preslikati jedan na drugi izometrijom (translacijom, rotacijom ili osnom simetrijom). Tada su im sve odgovarajuće stranice i uglovi jednaki.",
          formula: "△ABC ≅ △A₁B₁C₁",
        },
        {
          title: "Stav SUS (stranica–ugao–stranica)",
          text: "Ako su dve stranice i ugao između njih jednog trougla jednaki odgovarajućim stranicama i uglu drugog, trouglovi su podudarni.",
          formula: "a = a₁, b = b₁, γ = γ₁ → △ ≅ △",
        },
        {
          title: "Stav USU (ugao–stranica–ugao)",
          text: "Ako su dva ugla i stranica između njih jednog trougla jednaki odgovarajućim elementima drugog, trouglovi su podudarni.",
          formula: "α = α₁, β = β₁, c = c₁ → △ ≅ △",
        },
        {
          title: "Stav SSS (stranica–stranica–stranica)",
          text: "Ako su sve tri stranice jednog trougla jednake odgovarajućim stranicama drugog, trouglovi su podudarni.",
          formula: "a = a₁, b = b₁, c = c₁ → △ ≅ △",
        },
        {
          title: "Stav SSU (stranica–stranica–ugao)",
          text: "Ako su dve stranice i ugao naspram duže od tih stranica jednaki odgovarajućim elementima drugog trougla, trouglovi su podudarni. (Ako ugao nije naspram duže stranice, stav ne mora da važi.)",
          formula: "a = a₁, b = b₁, α = α₁ (α naspram duže stranice) → △ ≅ △",
        },
        {
          title: "Konstrukcija trougla",
          text: "Trougao konstruišemo lenjirom i šestarom. Za SSS: nacrtamo stranicu a, pa iz njenih krajeva nacrtamo lukove poluprečnika b i c. Za SUS: nacrtamo stranice a i b pod uglom γ. Za USU: nacrtamo stranicu c i uglove α i β na njenim krajevima.",
        },
      ],
      examples: [
        {
          problem: "Dva trougla imaju stranice 5 cm i 7 cm i ugao između njih 60°. Da li su podudarni?",
          steps: [
            { work: "Date su dve stranice i ugao između njih.", note: "To odgovara stavu SUS." },
            { work: "Po stavu SUS, trouglovi su podudarni.", note: "Ako su elementi jednaki." },
          ],
          answer: "Da, po stavu SUS.",
        },
        {
          problem: "Konstruiši trougao sa stranicama 4 cm, 5 cm i 6 cm.",
          steps: [
            { work: "Nacrtaj duž AB = 6 cm.", note: "Najduža stranica kao osnova." },
            { work: "Iz A nacrtaj luk poluprečnika 4 cm, a iz B luk poluprečnika 5 cm.", note: "Šestarom." },
            { work: "Presek lukova je tačka C. Spoji AC i BC.", note: "Dobio si traženi trougao (SSS)." },
          ],
          answer: "Trougao stranica 4 cm, 5 cm i 6 cm je konstruisan.",
        },
      ],
      watchOut: [
        "Ugao u stavu SUS mora biti između datih stranica, a u stavu USU stranica između datih uglova.",
        "Stav SSU važi samo kada je ugao naspram duže od dve date stranice — inače može biti dva različita trougla.",
      ],
      keyPoints: [
        "Podudarni trouglovi imaju jednake sve odgovarajuće stranice i uglove.",
        "Četiri stava: SUS, USU, SSS, SSU.",
        "Konstrukcije trougla izvode se lenjirom i šestarom.",
      ],
    },
    {
      slug: "znacajne-tacke-trougla",
      unitId: "trougao",
      title: "Značajne tačke trougla",
      summary: "Upoznaćeš centar opisanog i upisanog kruga, težište i ortocentar trougla.",
      plainTalk:
        "U svakom trouglu postoje četiri posebne tačke koje se dobijaju presekom posebnih linija. Centar opisanog kruga je mesto gde se seku simetrale stranica — kružnica kroz sva tri temena ima centar tu. Centar upisanog kruga je presek simetrala uglova. Težište je presek težišnica, a ortocentar presek visina.",
      why: "Značajne tačke pomažu u konstrukcijama, računanju rastojanja i razumevanju ravnoteže i stabilnosti trouglastih oblika.",
      uses: [
        "Nalaženje centra kruga koji prolazi kroz tri tačke",
        "Ravnoteža trouglaste ploče (težište)",
        "Konstrukcije u arhitekturi i tehničkom crtanju",
      ],
      notes: [
        {
          title: "Centar opisanog kruga",
          text: "Presek simetrala stranica trougla je centar kružnice koja prolazi kroz sva tri temena (opisani krug). Kod pravouglog trougla taj centar je sredina hipotenuze.",
          formula: "O = simetrale stranica · OA = OB = OC = R",
        },
        {
          title: "Centar upisanog kruga",
          text: "Presek simetrala unutrašnjih uglova trougla je centar kružnice koja dodiruje sve tri stranice (upisani krug).",
          formula: "I = simetrale uglova · rastojanje do svake stranice je r",
        },
        {
          title: "Težište",
          text: "Težišnica je duž koja spaja teme sa središtem naspramne stranice. Sve tri težišnice se seku u težištu T, koje težišnicu deli u odnosu 2 : 1 od temena ka sredini stranice.",
          formula: "AT : TM = 2 : 1",
        },
        {
          title: "Ortocentar",
          text: "Visina je normalna duž od temena do prave koja sadrži naspramnu stranicu. Sve tri visine se seku u ortocentru H. Kod pravouglog trougla ortocentar je teme pravog ugla.",
          formula: "H = presek visina",
        },
        {
          title: "Kod jednakostraničnog trougla",
          text: "Kod jednakostraničnog trougla sve četiri značajne tačke se poklapaju.",
          formula: "O = I = T = H",
        },
      ],
      examples: [
        {
          problem: "Težišnica trougla dugačka je 12 cm. Na koliko delova je podeljena težištem i koliko je duži deo?",
          steps: [
            { work: "Težište deli težišnicu u odnosu 2 : 1 od temena.", note: "Duži deo je 2 dela, kraći 1 deo." },
            { work: "Ukupno 3 dela: 12 ÷ 3 = 4 cm.", note: "Jedan deo je 4 cm." },
            { work: "Duži deo: 2 × 4 = 8 cm.", note: "Kraći deo: 4 cm." },
          ],
          answer: "Duži deo 8 cm, kraći 4 cm.",
        },
        {
          problem: "U pravouglom trouglu, gde se nalazi centar opisanog kruga?",
          steps: [
            { work: "Opisani krug prolazi kroz sva tri temena.", note: "Hipotenuza je najduža stranica." },
            { work: "Kod pravouglog trougla centar je u sredini hipotenuze.", note: "Hipotenuza je prečnik opisanog kruga." },
          ],
          answer: "U sredini hipotenuze.",
        },
      ],
      watchOut: [
        "Ne mešaj simetralu stranice (daje centar opisanog kruga) sa simetralom ugla (daje centar upisanog kruga).",
        "Težište deli težišnicu u odnosu 2 : 1 od temena, a ne od sredine stranice.",
      ],
      keyPoints: [
        "Centar opisanog kruga: presek simetrala stranica.",
        "Centar upisanog kruga: presek simetrala uglova.",
        "Težište: presek težišnica; deli ih u odnosu 2 : 1 od temena.",
        "Ortocentar: presek visina.",
      ],
    },
    {
      slug: "racionalni-brojevi",
      unitId: "racionalni-brojevi",
      title: "Skup racionalnih brojeva Q",
      summary: "Naučićeš šta su racionalni brojevi, kako se prikazuju na brojevnoj pravoj, porede i zapisuju u raznim oblicima.",
      plainTalk:
        "Racionalni brojevi su svi brojevi koje možeš napisati kao razlomak — ceo broj kroz ceo broj, s tim da imenilac nije nula. Tu spadaju celi brojevi (3 = 3/1), konačne decimale (0,5 = 1/2) i razlomci. Na brojevnoj pravoj svaki racionalni broj ima svoje mesto.",
      why: "Skup Q objedinjuje sve brojeve koje koristiš u svakodnevnom životu — novac, mere, temperature i delove celine.",
      uses: [
        "Merenja poput −2,5 °C",
        "Cene i popusti (0,75 cene)",
        "Recepti i podele na jednake delove",
      ],
      notes: [
        {
          title: "Definicija skupa Q",
          text: "Racionalni broj je svaki broj koji se može zapisati u obliku a/b, gde je a ceo broj, a b prirodan broj (b ≠ 0).",
          formula: "Q = {a/b | a ∈ Z, b ∈ N}",
        },
        {
          title: "Celi brojevi su racionalni",
          text: "Svaki ceo broj se može zapisati kao razlomak sa imeniocem 1, pa važi Z ⊂ Q.",
          formula: "5 = 5/1 · −3 = −3/1 · 0 = 0/1",
        },
        {
          title: "Različiti zapisi istog broja",
          text: "Isti racionalni broj može imati više zapisa: proširivanjem, skraćivanjem ili prelaskom u decimalni zapis.",
          formula: "1/2 = 2/4 = 0,5 = 50%",
        },
        {
          title: "Brojevna prava i poređenje",
          text: "Racionalni brojevi se porede tako što ih svedemo na zajednički imenilac ili prevedemo u decimalni zapis. Veći broj je desno na brojevnoj pravoj.",
          formula: "−2/3 = −8/12, −3/4 = −9/12 → −8/12 > −9/12, pa je −2/3 > −3/4",
        },
        {
          title: "Apsolutna vrednost",
          text: "Apsolutna vrednost racionalnog broja je njegovo rastojanje od nule i uvek je nenegativna.",
          formula: "|−3/4| = 3/4 · |2,5| = 2,5",
        },
      ],
      examples: [
        {
          problem: "Koji je broj veći: −2/3 ili −3/4?",
          steps: [
            { work: "Svedi na zajednički imenilac 12: −2/3 = −8/12, −3/4 = −9/12.", note: "NZS(3, 4) = 12." },
            { work: "−8 > −9, pa je −8/12 veće.", note: "Zato je −2/3 > −3/4." },
          ],
          answer: "−2/3",
        },
        {
          problem: "Zapiši −0,6 kao razlomak u najprostijem obliku.",
          steps: [
            { work: "−0,6 = −6/10.", note: "Jedno decimalno mesto → imenilac 10." },
            { work: "Podeli brojilac i imenilac sa 2: −3/5.", note: "Skraćeni oblik." },
          ],
          answer: "−3/5",
        },
      ],
      watchOut: [
        "Imenilac razlomka nikada nije 0.",
        "Kod poređenja negativnih razlomaka veći je onaj koji je bliži nuli (manja apsolutna vrednost).",
      ],
      keyPoints: [
        "Q = {a/b | a ∈ Z, b ∈ N}.",
        "Svaki ceo broj je racionalan: a = a/1.",
        "Razlomke poredimo preko zajedničkog imenioca ili decimalnog zapisa.",
        "|a| je rastojanje od nule i nije negativno.",
      ],
      practice: [{ lessonId: "fractions/comparing-fractions", label: "Poređenje razlomaka" }],
    },
    {
      slug: "operacije-u-q",
      unitId: "racionalni-brojevi",
      title: "Operacije u skupu Q",
      summary: "Naučićeš sabiranje, oduzimanje, množenje i deljenje pozitivnih i negativnih razlomaka i decimalnih brojeva.",
      plainTalk:
        "Računanje u skupu Q je isto kao računanje sa razlomcima i decimalama, samo što sada vodimo računa i o znaku. Prvo odrediš znak rezultata po pravilu (isti znak → plus, različit → minus), a onda računaš sa apsolutnim vrednostima. Kod sabiranja razlomaka sa različitim imeniocima prvo nađeš zajednički imenilac.",
      why: "Ovakvo računanje koristiš u zadacima sa temperaturom, novcem, merenjima i promenama vrednosti.",
      uses: [
        "Promena temperature sa −2,5 °C na +4,5 °C",
        "Računanje popusta i dugova",
        "Deljenje negativnih i pozitivnih količina",
      ],
      notes: [
        {
          title: "Sabiranje i oduzimanje razlomaka",
          text: "Svedemo na zajednički imenilac, pa saberemo ili oduzmemo brojioce i primenimo pravila znakova.",
          formula: "−2/3 + 1/4 = −8/12 + 3/12 = −5/12",
        },
        {
          title: "Sabiranje i oduzimanje decimala",
          text: "Poravnamo decimalne zareze i primenimo pravila znakova za cele brojeve.",
          formula: "−2,5 + 4,1 = 1,6 · 3,2 − 5,7 = −2,5",
        },
        {
          title: "Množenje razlomaka i decimala",
          text: "Odredimo znak rezultata, pa pomnožimo apsolutne vrednosti. Kao i ranije, možemo skratiti pre množenja.",
          formula: "−3/4 × 8/9 = −2/3 · (−1,2) × (−0,5) = 0,6",
        },
        {
          title: "Deljenje razlomaka i decimala",
          text: "Znak odredimo po pravilu, a deljenje razlomkom radimo množenjem recipročnom vrednošću.",
          formula: "−2/5 ÷ 4/15 = −2/5 × 15/4 = −3/2 = −1 1/2 · −1,2 ÷ 0,4 = −3",
        },
        {
          title: "Redosled operacija",
          text: "Važi isti redosled: zagrade, stepeni, množenje i deljenje, sabiranje i oduzimanje.",
          formula: "−2 + 3 × (−4) = −2 − 12 = −14",
        },
      ],
      examples: [
        {
          problem: "Izračunaj −2/3 + 1/4.",
          steps: [
            { work: "NZS(3, 4) = 12: −2/3 = −8/12, 1/4 = 3/12.", note: "Proširi na 12." },
            { work: "−8/12 + 3/12 = (−8 + 3)/12 = −5/12.", note: "Znakovi su različiti: 8 − 3 = 5, znak minus." },
          ],
          answer: "−5/12",
        },
        {
          problem: "Izračunaj −3/4 × 8/9.",
          steps: [
            { work: "Znak je minus jer su znakovi različiti.", note: "Jedan negativan, jedan pozitivan." },
            { work: "3/4 × 8/9 = 2/3 (skrati 3 i 9, 4 i 8).", note: "Pomnoži apsolutne vrednosti." },
            { work: "Rezultat je −2/3.", note: "Dodaj znak." },
          ],
          answer: "−2/3",
        },
        {
          problem: "Izračunaj −1,2 ÷ 0,4.",
          steps: [
            { work: "Znak je minus.", note: "Različiti znakovi." },
            { work: "1,2 ÷ 0,4 = 12 ÷ 4 = 3.", note: "Pomeri zarez za jedno mesto udesno." },
          ],
          answer: "−3",
        },
      ],
      watchOut: [
        "Kod sabiranja −3/5 + 2/5 rezultat je −1/5, a ne −5/5: sabiraš brojioce, a imenilac prepisuješ.",
        "Kod množenja dva negativna broja rezultat je pozitivan: (−2/3) × (−3/4) = 1/2.",
      ],
      keyPoints: [
        "Pre računanja odredi znak rezultata.",
        "Razlomke svodi na zajednički imenilac pre sabiranja/oduzimanja.",
        "Deljenje razlomkom = množenje recipročnom vrednošću.",
        "Redosled operacija ostaje isti.",
      ],
      practice: [{ lessonId: "fractions/add-subtract-fractions", label: "Sabiranje i oduzimanje razlomaka" }],
    },
    {
      slug: "dvojni-razlomci-i-jednacine",
      unitId: "racionalni-brojevi",
      title: "Dvojni razlomci, jednačine i nejednačine u Q",
      summary: "Naučićeš da središ dvojne razlomke i da rešavaš jednačine i nejednačine sa racionalnim brojevima.",
      plainTalk:
        "Dvojni razlomak je razlomak u kome su i gore i dole razlomci — kao razlomak unutar razlomka. Najvažnije je da znaš koja je glavna crta: prvo središ gornji deo, zatim donji, pa podeliš gornji razlomak donjim. Jednačine sa razlomcima rešavaš kao i svaku drugu jednačinu: oslobodiš x korak po korak.",
      why: "Dvojni razlomci se pojavljuju u složenijim računima, a jednačine u Q u zadacima sa nepoznatim delovima i merama.",
      uses: [
        "Složeniji računi sa receptima i merama",
        "Računanje brzine i drugih odnosa",
        "Zadaci sa nepoznatom cenom ili količinom",
      ],
      notes: [
        {
          title: "Dvojni razlomak",
          text: "Dvojni (složeni) razlomak ima razlomak u brojiocu, imenilocu ili oba. Glavna crta razdvaja brojilac od imenioca. Prvo izračunamo vrednost brojioca i imenioca, pa podelimo.",
          formula: "(1/2 + 1/3) / (1/2 − 1/4) = (5/6) / (1/4) = 5/6 × 4 = 10/3",
        },
        {
          title: "Jednačine sa sabiranjem i oduzimanjem u Q",
          text: "Koristimo suprotne operacije na obe strane jednačine.",
          formula: "x + 1/2 = −3/4 → x = −3/4 − 1/2 = −5/4",
        },
        {
          title: "Jednačine sa množenjem i deljenjem u Q",
          text: "Ako je x pomnožen razlomkom, podelimo obe strane tim razlomkom (množimo recipročnom vrednošću).",
          formula: "−2/3 × x = 4/5 → x = 4/5 ÷ (−2/3) = 4/5 × (−3/2) = −6/5",
        },
        {
          title: "Decimalni brojevi u jednačinama",
          text: "Postupak je isti kao sa razlomcima.",
          formula: "0,4 × x − 1,2 = 2 → 0,4 × x = 3,2 → x = 8",
        },
        {
          title: "Nejednačine u Q",
          text: "Kada množimo ili delimo negativnim brojem, znak nejednakosti se okreće. Rešenje zapisujemo kao interval.",
          formula: "−2 × x + 1 > 5 → −2 × x > 4 → x < −2 → x ∈ (−∞, −2)",
        },
      ],
      examples: [
        {
          problem: "Izračunaj dvojni razlomak (1/2 + 1/3) / (1/2 − 1/4).",
          steps: [
            { work: "Brojilac: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.", note: "Zajednički imenilac 6." },
            { work: "Imenilac: 1/2 − 1/4 = 2/4 − 1/4 = 1/4.", note: "Zajednički imenilac 4." },
            { work: "Podeli: 5/6 ÷ 1/4 = 5/6 × 4 = 20/6 = 10/3.", note: "Rezultat je 10/3 ili 3 1/3." },
          ],
          answer: "10/3",
        },
        {
          problem: "Reši jednačinu −2/3 × x = 4/5.",
          steps: [
            { work: "Podeli obe strane sa −2/3, odnosno pomnoži recipročnom vrednošću −3/2.", note: "x = 4/5 × (−3/2)." },
            { work: "x = −12/10 = −6/5.", note: "Skrati i zadrži znak minus." },
            { work: "Provera: (−2/3) × (−6/5) = 12/15 = 4/5.", note: "Rešenje je tačno." },
          ],
          answer: "x = −6/5",
        },
      ],
      watchOut: [
        "Kod dvojnog razlomka prvo sredi brojilac i imenilac odvojeno, pa tek onda deli. Ne deli delove pre sabiranja.",
        "Kod nejednačine −2x > 4 podeli sa −2 i okreni znak: x < −2.",
      ],
      keyPoints: [
        "Dvojni razlomak: sredi brojilac i imenilac, pa podeli.",
        "Jednačine u Q rešavamo suprotnim operacijama.",
        "Kod nejednačina znak se okreće pri deljenju/množenju negativnim brojem.",
        "Rešenje proveri uvrštavanjem.",
      ],
    },
    {
      slug: "paralelogrami",
      unitId: "cetvorougao",
      title: "Četvorougao i paralelogrami",
      summary: "Naučićeš zbir uglova četvorougla, svojstva paralelograma, pravougaonika, romba i kvadrata i njihove konstrukcije.",
      plainTalk:
        "Četvorougao je figura sa četiri stranice. Ako su mu nasuprotne stranice paralelne, to je paralelogram — kao kada nagneš pravougaonik. Pravougaonik je paralelogram sa svim pravim uglovima, romb je paralelogram sa svim jednakim stranicama, a kvadrat je i jedno i drugo.",
      why: "Svojstva paralelograma koriste se u gradnji, dizajnu, pločicama i svuda gde su potrebne paralelne i jednake stranice.",
      uses: [
        "Pločice i parket u obliku paralelograma",
        "Okviri prozora i vrata (pravougaonici)",
        "Dijamantski uzorci (rombovi)",
      ],
      notes: [
        {
          title: "Zbir uglova četvorougla",
          text: "Zbir unutrašnjih uglova svakog četvorougla je 360°, a zbir spoljašnjih uglova je takođe 360°.",
          formula: "α + β + γ + δ = 360°",
        },
        {
          title: "Paralelogram",
          text: "Paralelogram je četvorougao kod kog su nasuprotne stranice paralelne i jednake. Nasuprotni uglovi su jednaki, a susedni uglovi su suplementni (zbir 180°). Dijagonale se polove.",
          formula: "a = c, b = d · α = γ, β = δ · α + β = 180°",
        },
        {
          title: "Pravougaonik",
          text: "Pravougaonik je paralelogram sa svim pravim uglovima. Dijagonale su mu jednake i polove se.",
          formula: "α = β = γ = δ = 90° · d₁ = d₂",
        },
        {
          title: "Romb",
          text: "Romb je paralelogram sa svim jednakim stranicama. Dijagonale su mu normalne, polove se i polove uglove romba.",
          formula: "a = b = c = d · d₁ ⊥ d₂",
        },
        {
          title: "Kvadrat",
          text: "Kvadrat je istovremeno pravougaonik i romb: svi uglovi su pravi, sve stranice jednake, dijagonale jednake, normalne i polove uglove.",
          formula: "a = b = c = d, α = β = γ = δ = 90°",
        },
        {
          title: "Konstrukcija paralelograma",
          text: "Paralelogram zadat stranicama a i b i uglom α konstruišemo tako što nacrtamo stranicu a = AB, u temenu A nanesemo ugao α i duž b = AD, zatim iz B i D povučemo paralelne duži sa AD i AB.",
        },
      ],
      examples: [
        {
          problem: "U paralelogramu je ugao α = 65°. Koliki su ostali uglovi?",
          steps: [
            { work: "Nasuprotni ugao je jednak: γ = α = 65°.", note: "Nasuprotni uglovi paralelograma su jednaki." },
            { work: "Susedni ugao je suplementan: β = 180° − 65° = 115°.", note: "α + β = 180°." },
            { work: "δ = β = 115°.", note: "Zbir: 65 + 115 + 65 + 115 = 360°." },
          ],
          answer: "β = δ = 115°, γ = 65°.",
        },
        {
          problem: "Koja figura je paralelogram sa svim jednakim stranicama i pravim uglovima?",
          steps: [
            { work: "Jednake stranice → romb.", note: "Svi pravi uglovi → pravougaonik." },
            { work: "Oba svojstva zajedno → kvadrat.", note: "Kvadrat je i romb i pravougaonik." },
          ],
          answer: "Kvadrat.",
        },
      ],
      watchOut: [
        "Dijagonale pravougaonika su jednake, ali nisu normalne (osim kod kvadrata).",
        "Dijagonale romba su normalne, ali nisu jednake (osim kod kvadrata).",
      ],
      keyPoints: [
        "Zbir uglova četvorougla je 360°.",
        "Paralelogram: nasuprotne stranice paralelne i jednake, nasuprotni uglovi jednaki, dijagonale se polove.",
        "Pravougaonik: svi uglovi pravi, dijagonale jednake.",
        "Romb: sve stranice jednake, dijagonale normalne.",
        "Kvadrat: i pravougaonik i romb.",
      ],
    },
    {
      slug: "trapez-i-deltoid",
      unitId: "cetvorougao",
      title: "Trapez i deltoid",
      summary: "Naučićeš vrste trapeza, srednju liniju trapeza i svojstva deltoida i njihove konstrukcije.",
      plainTalk:
        "Trapez je četvorougao koji ima samo jedan par paralelnih stranica — kao most ili krovna konstrukcija. Te paralelne stranice zovu se osnovice. Deltoid je kao zmaj na nebu: ima dva para jednakih susednih stranica i dijagonale koje se seku pod pravim uglom.",
      why: "Trapezi i deltoidi se sreću u arhitekturi, dizajnu i zadacima sa površinama zemljišta i ukrasa.",
      uses: [
        "Parcela u obliku trapeza",
        "Zmaj od papira (deltoid)",
        "Krovne i mostovne konstrukcije",
      ],
      notes: [
        {
          title: "Trapez",
          text: "Trapez je četvorougao sa tačno jednim parom paralelnih stranica. Paralelne stranice su osnovice (a i b), a ostale dve su kraci (c i d). Rastojanje između osnovica je visina h.",
          formula: "a ∥ b · osnovice a, b · kraci c, d · visina h",
        },
        {
          title: "Jednakokraki i pravougli trapez",
          text: "Jednakokraki trapez ima jednake krace i jednake uglove na osnovicama, a dijagonale su mu jednake. Pravougli trapez ima jedan krak normalan na osnovice.",
          formula: "jednakokraki: c = d, α = β, γ = δ",
        },
        {
          title: "Srednja linija trapeza",
          text: "Srednja linija spaja sredine krakova, paralelna je osnovicama i jednaka njihovoj polovini zbira.",
          formula: "m = (a + b) / 2",
        },
        {
          title: "Deltoid",
          text: "Deltoid (zmaj) ima dva para jednakih susednih stranica. Dijagonale su mu normalne; jedna dijagonala polovi drugu. Uglovi između jednakih stranica su jednaki.",
          formula: "a = b, c = d · d₁ ⊥ d₂ · glavna dijagonala polovi drugu",
        },
        {
          title: "Konstrukcije",
          text: "Trapez se konstruiše iz osnovica, kraka i visine ili uglova: nacrtamo osnovicu a, nanesemo uglove i visinu, pa povučemo paralelu kroz vrh. Deltoid se konstruiše iz dijagonala: nacrtamo jednu dijagonalu, njenu simetralu i nanesemo polovinu druge dijagonale na obe strane.",
        },
      ],
      examples: [
        {
          problem: "Osnovice trapeza su 10 cm i 6 cm. Kolika je srednja linija?",
          steps: [
            { work: "m = (a + b) / 2.", note: "a = 10 cm, b = 6 cm." },
            { work: "m = (10 + 6) / 2 = 16 / 2 = 8 cm.", note: "Srednja linija je 8 cm." },
          ],
          answer: "8 cm",
        },
        {
          problem: "Koliki je zbir uglova jednakokrakog trapeza ako je ugao na osnovici 70°?",
          steps: [
            { work: "Uglovi na istoj osnovici su jednaki: α = β = 70°.", note: "Osobina jednakokrakog trapeza." },
            { work: "Uglovi na drugoj osnovici su suplementni: γ = δ = 180° − 70° = 110°.", note: "Zbir na kraku je 180°." },
          ],
          answer: "α = β = 70°, γ = δ = 110°.",
        },
      ],
      watchOut: [
        "Trapez ima samo jedan par paralelnih stranica — paralelogram ima dva para.",
        "Srednja linija trapeza je polovina zbira osnovica, a ne polovina zbira krakova.",
      ],
      keyPoints: [
        "Trapez: osnovice a ∥ b, kraci c i d, visina h.",
        "Jednakokraki trapez: kraci jednaki, uglovi na osnovicama jednaki.",
        "Srednja linija: m = (a + b) / 2.",
        "Deltoid: dva para jednakih susednih stranica, normalne dijagonale.",
      ],
    },
    {
      slug: "povrsina-cetvorougla-i-trougla",
      unitId: "povrsine",
      title: "Površina četvorougla i trougla",
      summary: "Naučićeš formule za površinu paralelograma, trougla, trapeza, deltoida i proizvoljnog mnogougla.",
      plainTalk:
        "Površinu trougla možeš da zamisliš kao polovinu pravougaonika iste osnovice i visine — zato je formula a × h podeljeno sa 2. Površina trapeza je kao prosečna osnovica (a + b)/2 pomnožena visinom. A svaki proizvoljni mnogougao možeš da isečeš na trouglove i sabereš njihove površine.",
      why: "Formule za površinu pomažu da izračunaš koliko zemljišta, materijala ili boje ti treba za neku figuru.",
      uses: [
        "Površina zemljišta u obliku trapeza",
        "Površina trouglaste zastave ili krova",
        "Izračunavanje materijala za mozaik u obliku deltoida",
      ],
      notes: [
        {
          title: "Površina paralelograma",
          text: "Površina paralelograma je proizvod stranice i visine koja odgovara toj stranici.",
          formula: "P = a × hₐ = b × h_b",
        },
        {
          title: "Površina trougla",
          text: "Površina trougla je polovina proizvoda stranice i visine koja odgovara toj stranici.",
          formula: "P = (a × hₐ) / 2",
        },
        {
          title: "Površina trapeza",
          text: "Površina trapeza je proizvod srednje linije i visine, odnosno polovine zbira osnovica pomnožene visinom.",
          formula: "P = ((a + b) / 2) × h = m × h",
        },
        {
          title: "Površina deltoida",
          text: "Površina deltoida je polovina proizvoda njegovih dijagonala.",
          formula: "P = (d₁ × d₂) / 2",
        },
        {
          title: "Površina proizvoljnog mnogougla",
          text: "Proizvoljan mnogougao podelimo na trouglove dijagonalama iz jednog temena i saberemo površine tih trouglova.",
          formula: "P = P₁ + P₂ + … + Pₙ",
        },
      ],
      examples: [
        {
          problem: "Izračunaj površinu trougla sa osnovicom 8 cm i visinom 5 cm.",
          steps: [
            { work: "P = (a × h) / 2.", note: "a = 8 cm, h = 5 cm." },
            { work: "P = (8 × 5) / 2 = 40 / 2 = 20 cm².", note: "Površina je 20 cm²." },
          ],
          answer: "20 cm²",
        },
        {
          problem: "Izračunaj površinu trapeza sa osnovicama 12 cm i 8 cm i visinom 5 cm.",
          steps: [
            { work: "P = ((a + b) / 2) × h.", note: "a = 12, b = 8, h = 5." },
            { work: "a + b = 20, 20 / 2 = 10.", note: "Srednja linija je 10 cm." },
            { work: "P = 10 × 5 = 50 cm².", note: "Površina je 50 cm²." },
          ],
          answer: "50 cm²",
        },
        {
          problem: "Izračunaj površinu deltoida sa dijagonalama 10 cm i 6 cm.",
          steps: [
            { work: "P = (d₁ × d₂) / 2.", note: "d₁ = 10 cm, d₂ = 6 cm." },
            { work: "P = (10 × 6) / 2 = 60 / 2 = 30 cm².", note: "Površina je 30 cm²." },
          ],
          answer: "30 cm²",
        },
      ],
      watchOut: [
        "Visina trougla je normalno rastojanje od stranice do naspramnog temena — ne mora biti jedna od stranica (osim kod pravouglog trougla).",
        "Kod deltoida se množe dijagonale, a ne stranice, i proizvod se deli sa 2.",
      ],
      keyPoints: [
        "Paralelogram: P = a × hₐ.",
        "Trougao: P = (a × hₐ) / 2.",
        "Trapez: P = ((a + b) / 2) × h.",
        "Deltoid: P = (d₁ × d₂) / 2.",
        "Proizvoljan mnogougao: podeli na trouglove i saberi površine.",
      ],
    },
  ],
};
