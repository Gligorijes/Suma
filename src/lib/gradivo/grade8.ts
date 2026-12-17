import type { GradivoGrade } from "./types";

export const grade8: GradivoGrade = {
  grade: 8,
  title: "8. razred",
  tagline: "Sličnost, linearne jednačine i funkcije, sistemi i stereometrija.",
  intro:
    "Osmi razred zaokružuje osnovnu školu: učiš sličnost figura i Talesovu teoremu, linearne jednačine i nejednačine, linearnu funkciju, sisteme linearnih jednačina i geometrijska tela — prizmu, piramidu, valjak, kupu i loptu.",
  units: [
    { id: "slicnost", title: "Sličnost" },
    { id: "linearne-jednacine-i-nejednacine", title: "Linearne jednačine i nejednačine" },
    { id: "linearna-funkcija", title: "Linearna funkcija" },
    { id: "sistemi", title: "Sistemi linearnih jednačina" },
    { id: "stereometrija", title: "Geometrijska tela" },
  ],
  lessons: [
    {
      slug: "slicnost",
      unitId: "slicnost",
      title: "Sličnost figura i Talesova teorema",
      summary: "Naučićeš proporcionalnost duži, Talesovu teoremu i stavove sličnosti trouglova (UU, SUS, SSS).",
      plainTalk:
        "Slične figure imaju isti oblik, ali mogu biti različite veličine — kao fotografija i njeno uvećanje. Svi uglovi su im jednaki, a odgovarajuće stranice su u istoj razmeri. Talesova teorema kaže da paralelne prave seku proporcionalne odsečke na svim pravama koje ih seku.",
      why: "Sličnost pomaže da izračunaš visinu drveta, zgrade ili planine pomoću senke, i da napraviš uvećane ili umanjene modele.",
      uses: [
        "Merenje visine drveta pomoću senke",
        "Izrada makete u razmeri",
        "Računanje nepoznatih stranica trougla",
      ],
      notes: [
        {
          title: "Proporcionalnost duži",
          text: "Za duži a, b, c, d kažemo da su proporcionalne ako je a/b = c/d. Svako Taleovo pravilo se zasniva na ovoj jednakosti.",
          formula: "a : b = c : d ⇔ a × d = b × c",
        },
        {
          title: "Talesova teorema",
          text: "Ako paralelne prave preseku dve prave, tada su odsečci na tim pravama proporcionalni. Ako su prave a i b paralelne, važi OA/AB = OC/CD.",
          formula: "a ∥ b → OA/AB = OC/CD",
        },
        {
          title: "Sličnost figura",
          text: "Dve figure su slične ako imaju iste uglove i ako su im odgovarajuće stranice proporcionalne. Koeficijent sličnosti k je odnos odgovarajućih stranica. Za slične figure važi da su im obimi u razmeri k, a površine u razmeri k².",
          formula: "a₁/a = b₁/b = c₁/c = k · O₁/O = k · P₁/P = k²",
        },
        {
          title: "Stav UU (ugao–ugao)",
          text: "Ako dva trougla imaju dva jednaka ugla, oni su slični.",
          formula: "α = α₁, β = β₁ → △ABC ~ △A₁B₁C₁",
        },
        {
          title: "Stav SUS (stranica–ugao–stranica)",
          text: "Ako dva trougla imaju jedan jednak ugao i stranice koje ga obrazuju proporcionalne, trouglovi su slični.",
          formula: "a/a₁ = b/b₁, γ = γ₁ → slični",
        },
        {
          title: "Stav SSS (stranica–stranica–stranica)",
          text: "Ako su sve tri odgovarajuće stranice dva trougla proporcionalne, trouglovi su slični.",
          formula: "a/a₁ = b/b₁ = c/c₁ → slični",
        },
      ],
      examples: [
        {
          problem: "Paralelne prave seku dve prave tako da je OA = 3 cm, AB = 4 cm i OC = 6 cm. Koliko je CD?",
          steps: [
            { work: "Po Talesovoj teoremi: OA/AB = OC/CD.", note: "Odsečci su proporcionalni." },
            { work: "3/4 = 6/CD → 3 × CD = 4 × 6 = 24.", note: "Unakrsno množenje." },
            { work: "CD = 24/3 = 8 cm.", note: "Traženi odsečak je 8 cm." },
          ],
          answer: "8 cm",
        },
        {
          problem: "Trouglovi su slični sa koeficijentom k = 3. Ako je stranica manjeg trougla 4 cm, a njegova površina 6 cm², kolike su odgovarajuća stranica i površina većeg trougla?",
          steps: [
            { work: "Stranica: a₁ = k × a = 3 × 4 = 12 cm.", note: "Dužine se uvećavaju za faktor k." },
            { work: "Površina: P₁ = k² × P = 9 × 6 = 54 cm².", note: "Površine se uvećavaju za faktor k²." },
          ],
          answer: "Stranica 12 cm, površina 54 cm².",
        },
      ],
      watchOut: [
        "Kod sličnosti se površine uvećavaju za k², a ne za k: ako je k = 3, površina je 9 puta veća.",
        "Kod Talesove teoreme odsečci se uzimaju na istoj pravi i uparuju pravilno: OA prema AB, a ne OA prema CD.",
      ],
      keyPoints: [
        "Tales: paralelne prave seku proporcionalne odsečke.",
        "Slični trouglovi imaju jednake uglove i proporcionalne stranice.",
        "Stavovi: UU, SUS, SSS.",
        "Obimi su u razmeri k, površine u razmeri k².",
      ],
    },
    {
      slug: "slicnost-pravouglog-trougla",
      unitId: "slicnost",
      title: "Sličnost pravouglog trougla i Euklidovi stavovi",
      summary: "Naučićeš kako visina na hipotenuzu deli pravougli trougao na slične trouglove i primenićeš Euklidove stavove.",
      plainTalk:
        "U pravouglom trouglu, kada povučeš visinu iz pravog ugla na hipotenuzu, dobiješ dva manja trougla koji su slični i originalnom trouglu i jedan drugom. Zbog te sličnosti važe Euklidovi stavovi: kateta na kvadrat je hipotenuza puta njena projekcija, a visina na kvadrat je proizvod dve projekcije na hipotenuzi.",
      why: "Euklidovi stavovi pomažu da izračunaš visinu, katete i projekcije u pravouglom trouglu bez složenih konstrukcija.",
      uses: [
        "Računanje visine u trouglastim konstrukcijama",
        "Geometrijski zadaci sa pravouglim trouglom",
        "Izračunavanje dužina u arhitekturi i tehničkom crtanju",
      ],
      notes: [
        {
          title: "Pravougli trougao i projekcije",
          text: "Neka su a i b katete, c hipotenuza, h visina na hipotenuzu, a p i q projekcije kateta a i b na hipotenuzu. Važi p + q = c.",
          formula: "c = p + q · h je visina iz pravog ugla",
        },
        {
          title: "Euklidov stav o kateti",
          text: "Kvadrat katete jednak je proizvodu hipotenuze i projekcije te katete na hipotenuzu.",
          formula: "a² = c × p · b² = c × q",
        },
        {
          title: "Euklidov stav o visini",
          text: "Kvadrat visine na hipotenuzu jednak je proizvodu odsečaka (projekcija) na hipotenuzi.",
          formula: "h² = p × q",
        },
        {
          title: "Površina i visina",
          text: "Površina pravouglog trougla računa se i kao polovina proizvoda kateta i kao polovina proizvoda hipotenuze i visine.",
          formula: "P = (a × b) / 2 = (c × h) / 2 → h = (a × b) / c",
        },
        {
          title: "Pitagorina veza",
          text: "Sabiranjem Euklidovih stavova o katetama dobijamo Pitagorinu teoremu.",
          formula: "a² + b² = c × p + c × q = c × (p + q) = c²",
        },
      ],
      examples: [
        {
          problem: "U pravouglom trouglu projekcije na hipotenuzu su p = 4 cm i q = 9 cm. Kolika je visina h i hipotenuza c?",
          steps: [
            { work: "c = p + q = 4 + 9 = 13 cm.", note: "Hipotenuza je zbir projekcija." },
            { work: "h² = p × q = 4 × 9 = 36.", note: "Euklidov stav o visini." },
            { work: "h = √36 = 6 cm.", note: "Visina je 6 cm." },
          ],
          answer: "h = 6 cm, c = 13 cm",
        },
        {
          problem: "Katete pravouglog trougla su 6 cm i 8 cm. Nađi hipotenuzu, visinu na hipotenuzu i projekcije kateta.",
          steps: [
            { work: "c² = 6² + 8² = 36 + 64 = 100 → c = 10 cm.", note: "Pitagorina teorema." },
            { work: "h = (a × b) / c = (6 × 8) / 10 = 4,8 cm.", note: "Iz površine trougla." },
            { work: "p = a² / c = 36 / 10 = 3,6 cm; q = b² / c = 64 / 10 = 6,4 cm.", note: "Provera: p + q = 10." },
          ],
          answer: "c = 10 cm, h = 4,8 cm, p = 3,6 cm, q = 6,4 cm",
        },
      ],
      watchOut: [
        "Projekcija katete a obeležava se p i računa iz a² = c × p, pa je p = a²/c — ne pomešaj projekcije kateta.",
        "Visina h se ne dobija sabiranjem projekcija, već h² = p × q (geometrijska sredina).",
      ],
      keyPoints: [
        "c = p + q.",
        "a² = c × p, b² = c × q.",
        "h² = p × q.",
        "h = (a × b) / c i P = (a × b)/2 = (c × h)/2.",
      ],
      practice: [{ lessonId: "algebra/rational-expressions-and-radicals", label: "Koreni i radikali" }],
    },
    {
      slug: "linearne-jednacine",
      unitId: "linearne-jednacine-i-nejednacine",
      title: "Linearne jednačine sa jednom nepoznatom",
      summary: "Naučićeš ekvivalentne jednačine, jednačine sa zagradama i razlomcima, parametrima, apsolutnim vrednostima i tekstualne zadatke.",
      plainTalk:
        "Linearna jednačina je kao ravnoteža na terazijama: sve što uradiš jednoj strani, moraš i drugoj. Cilj je da x ostane sam. Ako u jednačini ima zagrada, prvo ih raširiš; ako ima razlomaka, pomnožiš celu jednačinu zajedničkim imeniocem da ih se rešiš. Kada je nepoznata unutar apsolutne vrednosti, dobijaš dva slučaja — plus i minus.",
      why: "Linearne jednačine rešavaju bezbroj praktičnih problema: cene, dužine, vreme, smese i nepoznate količine.",
      uses: [
        "Izračunavanje nepoznate cene ili količine",
        "Rešavanje tekstualnih zadataka o brzini i vremenu",
        "Određivanje dimenzija figure iz obima",
      ],
      notes: [
        {
          title: "Ekvivalentne jednačine",
          text: "Dve jednačine su ekvivalentne ako imaju isto rešenje. Dobijamo ih dodavanjem, oduzimanjem, množenjem ili deljenjem obe strane istim brojem (pri deljenju/množenju brojem različitim od nule).",
          formula: "ako je a = b, onda je a + c = b + c i a × c = b × c (c ≠ 0)",
        },
        {
          title: "Rešavanje sa zagradama",
          text: "Prvo raširimo zagrade, zatim saberemo slične članove, pa prebacimo nepoznate na jednu, a poznate na drugu stranu.",
          formula: "3(x − 2) + 5 = 2x + 7 → 3x − 1 = 2x + 7 → x = 8",
        },
        {
          title: "Jednačine sa razlomcima",
          text: "Pomnožimo celu jednačinu zajedničkim imeniocem svih razlomaka.",
          formula: "x/2 + x/3 = 5 → ×6: 3x + 2x = 30 → 5x = 30 → x = 6",
        },
        {
          title: "Jednačine sa parametrom",
          text: "Jednačina ax + b = 0: ako je a ≠ 0, rešenje je x = −b/a. Ako je a = 0, a b = 0, svaki broj je rešenje; ako je a = 0, a b ≠ 0, nema rešenja.",
          formula: "ax = −b · a ≠ 0 → x = −b/a",
        },
        {
          title: "Jednačine sa apsolutnom vrednošću",
          text: "Jednačina |x| = a (a > 0) ima dva rešenja: x = a ili x = −a. Ako je a < 0, nema rešenja; ako je a = 0, x = 0.",
          formula: "|2x − 1| = 7 → 2x − 1 = 7 ili 2x − 1 = −7 → x = 4 ili x = −3",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu 3(x − 2) + 5 = 2x + 7.",
          steps: [
            { work: "Raširi zagradu: 3x − 6 + 5 = 2x + 7.", note: "Distributivnost." },
            { work: "Sredi: 3x − 1 = 2x + 7.", note: "Slični članovi." },
            { work: "Prebaci 2x levo i −1 desno: 3x − 2x = 7 + 1.", note: "Suprotne operacije." },
            { work: "x = 8.", note: "Provera: 3(6) + 5 = 23 i 2×8 + 7 = 23." },
          ],
          answer: "x = 8",
        },
        {
          problem: "Reši jednačinu |2x − 1| = 7.",
          steps: [
            { work: "Dva slučaja: 2x − 1 = 7 ili 2x − 1 = −7.", note: "Apsolutna vrednost može biti 7 ili −7." },
            { work: "2x − 1 = 7 → 2x = 8 → x = 4.", note: "Prvo rešenje." },
            { work: "2x − 1 = −7 → 2x = −6 → x = −3.", note: "Drugo rešenje." },
          ],
          answer: "x = 4 ili x = −3",
        },
        {
          problem: "Obim pravougaonika je 26 cm, a dužina je 3 cm veća od širine. Kolike su stranice?",
          steps: [
            { work: "Neka je širina x, tada je dužina x + 3.", note: "Uvedi nepoznatu." },
            { work: "Obim: 2 × (x + x + 3) = 26.", note: "Formule za obim." },
            { work: "4x + 6 = 26 → 4x = 20 → x = 5.", note: "Širina je 5 cm." },
            { work: "Dužina: x + 3 = 8 cm.", note: "Provera: O = 2 × (5 + 8) = 26 cm." },
          ],
          answer: "Širina 5 cm, dužina 8 cm.",
        },
      ],
      watchOut: [
        "Kada prebacuješ član na drugu stranu, menja mu se znak: +3 postaje −3, a −3 postaje +3.",
        "Kod jednačine sa apsolutnom vrednošću ne smeš da izgubiš drugo rešenje: |x| = 5 daje x = 5 ili x = −5.",
      ],
      keyPoints: [
        "Ekvivalentne jednačine dobijamo istim operacijama na obe strane.",
        "Redosled: zagrade → slični članovi → nepoznate levo, poznate desno → podeli koeficijentom.",
        "Kod parametra a ≠ 0 rešenje je −b/a; slučaj a = 0 razmatramo posebno.",
        "|x| = a (a > 0) daje dva rešenja: x = a i x = −a.",
      ],
      practice: [{ lessonId: "pre-algebra/linear-equations", label: "Linearne jednačine" }],
    },
    {
      slug: "linearne-nejednacine",
      unitId: "linearne-jednacine-i-nejednacine",
      title: "Linearne nejednačine i intervali",
      summary: "Naučićeš da rešavaš linearne nejednačine, da okrećeš znak kod negativnog broja i da zapisuješ rešenje u obliku intervala.",
      plainTalk:
        "Nejednačina je kao jednačina, samo što umesto znaka „jednako“ ima znak „manje“, „veće“ ili „manje/jednako“. Rešenje nije jedan broj, već čitav niz brojeva — interval na brojevnoj pravi. Najvažnije pravilo: ako podeliš ili pomnožiš nejednačinu negativnim brojem, znak se okreće.",
      why: "Linearne nejednačine pomažu da odrediš opseg dozvoljenih vrednosti — koliko najviše možeš potrošiti, koji broj bodova ti treba i slično.",
      uses: [
        "Koliko najviše možeš platiti a da ti ostane novac",
        "Opseg temperatura ili brzina",
        "Uslovi za polaganje testa (npr. najmanje 50 poena)",
      ],
      notes: [
        {
          title: "Linearne nejednačine",
          text: "Nejednačina oblika ax + b < 0 (ili >, ≤, ≥) rešava se slično kao jednačina: prebacimo poznate na jednu stranu, a nepoznate na drugu.",
          formula: "3x − 5 < 7 → 3x < 12 → x < 4",
        },
        {
          title: "Pravilo o negativnom broju",
          text: "Kada obe strane nejednačine pomnožimo ili podelimo negativnim brojem, znak nejednakosti se okreće.",
          formula: "−2x > 6 → x < −3 · −2x + 3 ≥ 9 → −2x ≥ 6 → x ≤ −3",
        },
        {
          title: "Zapis rešenja intervalom",
          text: "Otvorena zagrada ( ) znači da granica nije uključena, a zatvorena [ ] znači da jeste. Beskonačno se uvek piše sa otvorenom zagradom.",
          formula: "x < 4 → (−∞, 4) · x ≥ −2 → [−2, ∞) · −1 < x ≤ 3 → (−1, 3]",
        },
        {
          title: "Dvostruka nejednačina",
          text: "Kod dvostruke nejednačine radimo istu operaciju na sva tri dela.",
          formula: "−1 < 2x + 3 ≤ 7 → −4 < 2x ≤ 4 → −2 < x ≤ 2 → (−2, 2]",
        },
        {
          title: "Grafički prikaz",
          text: "Rešenje prikazujemo na brojevnoj pravi: prazan kružić za < i >, pun kružić za ≤ i ≥, a zadebljana poluprava pokazuje smer rešenja.",
        },
      ],
      examples: [
        {
          problem: "Reši nejednačinu 3x − 5 < 7 i zapiši rešenje intervalom.",
          steps: [
            { work: "Dodaj 5 na obe strane: 3x < 12.", note: "Suprotna operacija oduzimanju." },
            { work: "Podeli sa 3: x < 4.", note: "Delimo pozitivnim brojem, znak ostaje <." },
            { work: "Interval: (−∞, 4).", note: "Granica 4 nije uključena, pa je zagrada otvorena." },
          ],
          answer: "x < 4, odnosno (−∞, 4)",
        },
        {
          problem: "Reši nejednačinu −2x + 3 ≥ 9.",
          steps: [
            { work: "Oduzmi 3 od obe strane: −2x ≥ 6.", note: "Oduzimanje istog broja ne menja znak." },
            { work: "Podeli sa −2 i okreni znak: x ≤ −3.", note: "Deljenje negativnim brojem menja smer nejednakosti." },
            { work: "Interval: (−∞, −3].", note: "Granica −3 je uključena." },
          ],
          answer: "x ≤ −3, odnosno (−∞, −3]",
        },
      ],
      watchOut: [
        "Kada deliš ili množiš nejednačinu negativnim brojem, znak se obavezno okreće: −2x ≥ 6 → x ≤ −3.",
        "Kod intervala sa beskonačnošću uvek ide otvorena zagrada: (−∞, 4), a ne [−∞, 4).",
      ],
      keyPoints: [
        "Nejednačine rešavamo slično jednačinama.",
        "Deljenje/množenje negativnim brojem okreće znak.",
        "Interval: ( ) ne uključuje granicu, [ ] uključuje; ∞ uvek sa ( ).",
        "Kod dvostruke nejednačine radimo na sva tri dela.",
      ],
    },
    {
      slug: "linearna-funkcija",
      unitId: "linearna-funkcija",
      title: "Linearna funkcija y = kx + n",
      summary: "Naučićeš pojam funkcije, linearnu funkciju y = kx + n, njen grafik, nulu, znak i tok.",
      plainTalk:
        "Funkcija je mašina koja svakom broju x daje tačno jedan broj y. Linearna funkcija y = kx + n je posebna mašina: njen grafik je prava linija. Broj k govori koliko je prava strma (i da li raste ili opada), a broj n gde prava seče y-osu. Ako je n = 0, prava prolazi kroz koordinatni početak.",
      why: "Linearne funkcije opisuju cenu, brzinu, temperaturu i mnoge svakodnevne zavisnosti. Grafik ti odmah pokazuje kako se odnos menja.",
      uses: [
        "Cena vožnje taksijem (start + cena po kilometru)",
        "Račun za telefon (fiksni deo + potrošnja)",
        "Čitanje grafika u vestima i nauci",
      ],
      notes: [
        {
          title: "Pojam funkcije",
          text: "Funkcija je pravilo koje svakom elementu skupa (domena) pridružuje tačno jedan element drugog skupa (kodomena). Zapisujemo y = f(x).",
          formula: "f: x ↦ y · f(x) = kx + n",
        },
        {
          title: "Linearna funkcija",
          text: "Linearna funkcija je oblika y = kx + n (k, n ∈ R). Grafik je prava linija. Ako je k ≠ 0, prava nije paralelna ni sa jednom osom.",
          formula: "y = kx + n",
        },
        {
          title: "Uloga koeficijenata k i n",
          text: "k je koeficijent nagiba: k > 0 → prava raste; k < 0 → prava opada; k = 0 → konstanta. n je odsečak na y-osi: tačka (0, n) je presek grafika sa y-osom. Prave sa istim k su paralelne.",
          formula: "y = 2x − 4 → n = −4, presek sa y-osom (0, −4)",
        },
        {
          title: "Nula funkcije",
          text: "Nula funkcije je vrednost x za koju je y = 0 — presek grafika sa x-osom. Računamo je iz kx + n = 0.",
          formula: "x = −n / k (k ≠ 0) · y = 2x − 4 → nula je x = 2",
        },
        {
          title: "Znak i tok funkcije",
          text: "Funkcija je rastuća ako je k > 0 (što veće x, to veće y), a opadajuća ako je k < 0. Znak: za x veće od nule, y > 0 ako je k > 0, odnosno y < 0 ako je k < 0.",
          formula: "y = 2x − 4: za x > 2 je y > 0; za x < 2 je y < 0",
        },
      ],
      examples: [
        {
          problem: "Data je funkcija y = 2x − 4. Nađi njenu nulu, presek sa y-osom i ispitaj tok.",
          steps: [
            { work: "Nula: 2x − 4 = 0 → 2x = 4 → x = 2.", note: "Presek sa x-osom je (2, 0)." },
            { work: "Presek sa y-osom: x = 0 → y = −4, tačka (0, −4).", note: "n = −4." },
            { work: "k = 2 > 0, pa funkcija raste.", note: "Za x > 2 vrednosti su pozitivne." },
          ],
          answer: "Nula x = 2, presek sa y-osom (0, −4), funkcija raste.",
        },
        {
          problem: "Prava je zadata sa y = −3x + 6. Za koje x je y > 0?",
          steps: [
            { work: "Postavi nejednačinu: −3x + 6 > 0.", note: "Tražimo gde je grafik iznad x-ose." },
            { work: "−3x > −6 → x < 2.", note: "Deljenje negativnim brojem okreće znak." },
            { work: "Odgovor: za x < 2.", note: "Funkcija opada jer je k = −3." },
          ],
          answer: "Za x < 2.",
        },
      ],
      watchOut: [
        "Kod y = −3x + 6 funkcija opada jer je k negativan. Nemoj gledati n.",
        "Nula funkcije je presek sa x-osom (y = 0), a ne presek sa y-osom (x = 0).",
      ],
      keyPoints: [
        "y = kx + n je prava; k je nagib, n je presek sa y-osom.",
        "k > 0 → raste; k < 0 → opada; k = 0 → konstantna.",
        "Nula funkcije: x = −n/k.",
        "Paralelne prave imaju jednak k.",
      ],
      practice: [{ lessonId: "pre-algebra/slope-and-lines", label: "Nagib i prave" }],
    },
    {
      slug: "sistemi-jednacina",
      unitId: "sistemi",
      title: "Sistemi linearnih jednačina",
      summary: "Naučićeš da rešavaš sisteme dve linearne jednačine sa dve nepoznate: grafički, metodom zamene i metodom suprotnih koeficijenata.",
      plainTalk:
        "Sistem jednačina znači da dve priče moraju da budu tačne u isto vreme. Grafički, to je mesto gde se dve prave seku. Metodom zamene jednu nepoznatu izrazimo iz jedne jednačine i ubacimo u drugu. Metodom suprotnih koeficijenata saberemo ili oduzmemo jednačine tako da se jedna nepoznata skrati.",
      why: "Sistemi pomažu da rešiš zadatke sa dve nepoznate — cene dve vrste karata, dva broja, smese i kretanja.",
      uses: [
        "Cena dve vrste karata kada znaš ukupan broj i ukupan prihod",
        "Dva broja čiji su zbir i razlika poznati",
        "Mešanje dve vrste soka različitih cena",
      ],
      notes: [
        {
          title: "Sistem linearnih jednačina",
          text: "Sistem dve linearne jednačine sa dve nepoznate (x, y) je par jednačina koje rešavamo zajedno. Rešenje je uređen par (x, y) koji zadovoljava obe jednačine.",
          formula: "a₁x + b₁y = c₁ · a₂x + b₂y = c₂",
        },
        {
          title: "Grafička metoda",
          text: "Nacrtamo grafik svake jednačine. Rešenje je presek dve prave. Ako se prave ne seku (paralelne), sistema nema rešenja; ako se poklapaju, rešenja ima beskonačno mnogo.",
        },
        {
          title: "Metoda zamene",
          text: "Iz jedne jednačine izrazimo jednu nepoznatu, pa je zamenimo u drugu jednačinu. Dobijamo jednačinu sa jednom nepoznatom.",
          formula: "y = 2x − 1; 3x + y = 9 → 3x + 2x − 1 = 9 → x = 2, y = 3",
        },
        {
          title: "Metoda suprotnih koeficijenata",
          text: "Pomnožimo jednačine tako da koeficijenti jedne nepoznate budu suprotni, zatim saberemo jednačine i nepoznata se skrati.",
          formula: "x + y = 7; 2x − y = 2 → saberi: 3x = 9 → x = 3, y = 4",
        },
        {
          title: "Provera",
          text: "Rešenje (x, y) uvek zamenimo u obe polazne jednačine.",
          formula: "(3, 4): 3 + 4 = 7 ✓ i 2×3 − 4 = 2 ✓",
        },
      ],
      examples: [
        {
          problem: "Reši sistem x + y = 7 i 2x − y = 2 metodom suprotnih koeficijenata.",
          steps: [
            { work: "Koeficijenti za y su +1 i −1 — saberemo jednačine.", note: "y se skraćuje." },
            { work: "(x + y) + (2x − y) = 7 + 2 → 3x = 9.", note: "Jedna nepoznata." },
            { work: "x = 3. Iz x + y = 7 sledi y = 4.", note: "Uvrsti x u prvu jednačinu." },
            { work: "Provera: 3 + 4 = 7 i 2×3 − 4 = 2.", note: "Rešenje je (3, 4)." },
          ],
          answer: "x = 3, y = 4",
        },
        {
          problem: "Reši sistem y = 2x − 1 i 3x + y = 9 metodom zamene.",
          steps: [
            { work: "Zameni y u drugoj jednačini sa 2x − 1.", note: "3x + (2x − 1) = 9." },
            { work: "5x − 1 = 9 → 5x = 10 → x = 2.", note: "Reši po x." },
            { work: "y = 2×2 − 1 = 3.", note: "Vrati se u izraz za y." },
          ],
          answer: "x = 2, y = 3",
        },
      ],
      watchOut: [
        "Kada zamenjuješ izraz u drugu jednačinu, stavi ga u zagradu: 3x + (2x − 1), a ne 3x + 2x − 1 bez zagrade.",
        "Rešenje sistema mora da zadovolji obe jednačine — proveri u obe.",
      ],
      keyPoints: [
        "Sistem dve linearne jednačine sa dve nepoznate ima rešenje (x, y) koje zadovoljava obe.",
        "Metode: grafička, zamena, suprotni koeficijenti.",
        "Metoda suprotnih koeficijenata: napravi suprotne koeficijente pa saberi.",
        "Provera u obe jednačine je obavezna.",
      ],
      practice: [{ lessonId: "pre-algebra/linear-equations", label: "Linearne jednačine" }],
    },
    {
      slug: "sistemi-zadaci",
      unitId: "sistemi",
      title: "Diskusija i tekstualni zadaci sa sistemima",
      summary: "Naučićeš da prepoznaš kada sistem ima jedno, nijedno ili beskonačno mnogo rešenja i da rešavaš tekstualne zadatke.",
      plainTalk:
        "Kada rešavaš sistem, možeš da dobiješ tri ishoda: jedna tačka preseka (jedno rešenje), dve paralelne prave (nema rešenja) ili iste prave (beskonačno mnogo rešenja). U tekstualnom zadatku prvo odabereš šta su x i y, napišeš dve jednačine iz dve rečenice, pa rešiš sistem.",
      why: "Diskusija pomaže da razumeš šta rešenje sistema uopšte znači, a tekstualni zadaci da primeniš sisteme na stvarne situacije.",
      uses: [
        "Ulaznice za odrasle i decu",
        "Dva broja sa poznatim zbirom i razlikom",
        "Mešavina dve vrste proizvoda",
      ],
      notes: [
        {
          title: "Jedno rešenje",
          text: "Sistem ima jedinstveno rešenje kada se prave seku u jednoj tački — koeficijenti nisu proporcionalni.",
          formula: "a₁/a₂ ≠ b₁/b₂ → jedno rešenje",
        },
        {
          title: "Nema rešenja",
          text: "Sistem nema rešenja kada su prave paralelne i različite — koeficijenti uz x i y su proporcionalni, a slobodni članovi nisu.",
          formula: "a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → nema rešenja",
        },
        {
          title: "Beskonačno mnogo rešenja",
          text: "Sistem ima beskonačno mnogo rešenja kada se jednačine odnose na istu pravu — svi koeficijenti su proporcionalni.",
          formula: "a₁/a₂ = b₁/b₂ = c₁/c₂ → beskonačno mnogo rešenja",
        },
        {
          title: "Tekstualni zadatak — koraci",
          text: "1) Označi nepoznate (x, y). 2) Napiši dve jednačine iz uslova zadatka. 3) Reši sistem. 4) Proveri i odgovori u kontekstu zadatka.",
        },
      ],
      examples: [
        {
          problem: "Prodato je 150 ulaznica: za odrasle 300 dinara i za decu 150 dinara. Ukupno je uzeto 30.000 dinara. Koliko je prodato ulaznica za odrasle, a koliko za decu?",
          steps: [
            { work: "Neka su a — ulaznice za odrasle, d — za decu.", note: "Uvedi nepoznate." },
            { work: "a + d = 150 i 300a + 150d = 30.000.", note: "Dve jednačine iz dve informacije." },
            { work: "Iz prve: d = 150 − a. Uvrsti u drugu: 300a + 150(150 − a) = 30.000.", note: "Metoda zamene." },
            { work: "300a + 22.500 − 150a = 30.000 → 150a = 7.500 → a = 50.", note: "Broj ulaznica za odrasle." },
            { work: "d = 150 − 50 = 100.", note: "Provera: 300×50 + 150×100 = 30.000." },
          ],
          answer: "50 ulaznica za odrasle i 100 za decu.",
        },
        {
          problem: "Zbir dva broja je 24, a njihova razlika je 6. Koji su to brojevi?",
          steps: [
            { work: "x + y = 24; x − y = 6.", note: "Sistem jednačina." },
            { work: "Saberi jednačine: 2x = 30 → x = 15.", note: "y se skraćuje." },
            { work: "y = 24 − 15 = 9.", note: "Provera: 15 + 9 = 24 i 15 − 9 = 6." },
          ],
          answer: "15 i 9",
        },
        {
          problem: "Koliko rešenja ima sistem 2x + y = 4 i 2x + y = 6?",
          steps: [
            { work: "Koeficijenti uz x i y su isti, a slobodni članovi različiti.", note: "4 ≠ 6." },
            { work: "Ako od druge oduzmemo prvu: 0 = 2, što nije tačno.", note: "Kontradikcija." },
            { work: "Prave su paralelne i različite — nema preseka.", note: "Zato nema rešenja." },
          ],
          answer: "Sistem nema rešenja.",
        },
      ],
      watchOut: [
        "Kada dobiješ 0 = 2, to nije greška u računu — to znači da sistem nema rešenja.",
        "Kada dobiješ 0 = 0, sistem ima beskonačno mnogo rešenja (jednačine su zavisne).",
      ],
      keyPoints: [
        "Jedno rešenje → prave se seku; nema rešenja → paralelne; beskonačno → poklapaju se.",
        "Kod tekstualnog zadatka prvo označi nepoznate i napiši dve jednačine.",
        "Reši sistem jednom od metoda i proveri u obe jednačine.",
        "Odgovor napiši rečima, u jedinicama zadatka.",
      ],
    },
    {
      slug: "prizma",
      unitId: "stereometrija",
      title: "Prizma",
      summary: "Naučićeš elemente prizme, pravu i pravilnu prizmu, dijagonalni presek, površinu i zapreminu.",
      plainTalk:
        "Prizma je telo sa dve jednake paralelne osnove i bočnim stranama koje su pravougaonici — kao kutija ili tobleron kutija. Prava prizma stoji uspravno, a pravilna prizma ima pravilni mnogougao u osnovi. Površina je zbir površina osnova i omotača, a zapremina je površina osnove puta visina.",
      why: "Prizme su svuda: kutije, zgrade, akvarijumi i pakovanja. Formule pomažu da izračunaš koliko materijala treba ili koliko stane u prizmu.",
      uses: [
        "Kutija za poklon (kvadar)",
        "Akvarijum (kvadar)",
        "Stubovi i zgrade u obliku prizme",
      ],
      notes: [
        {
          title: "Elementi prizme",
          text: "Prizma ima dve osnove (baze) koje su podudarni mnogouglovi i bočne strane koje su pravougaonici (kod prave prizme). Visina H je rastojanje između osnova. Pravilna prizma ima pravilni mnogougao u osnovi.",
          formula: "osnove B · omotač M · visina H · ivice · temena",
        },
        {
          title: "Vrste prizmi",
          text: "Prema obliku osnove razlikujemo trostranu, četvorostranu, šestostranu prizmu. Kvadar je četvorostrana prizma sa pravougaonom osnovom, a kocka je pravilna četvorostrana prizma.",
          formula: "trostrana · četvorostrana · šestostrana",
        },
        {
          title: "Dijagonalni presek",
          text: "Dijagonalni presek prizme je presek ravni koja prolazi kroz dijagonalu osnove i odgovarajuću ivicu gornje osnove. Kod prave prizme to je pravougaonik.",
        },
        {
          title: "Površina prizme",
          text: "Površina prizme je zbir površina dve osnove i omotača. Kod prave prizme omotač je pravougaonik čije su stranice obim osnove i visina.",
          formula: "P = 2B + M · M = O_osnove × H",
        },
        {
          title: "Zapremina prizme",
          text: "Zapremina prizme je proizvod površine osnove i visine.",
          formula: "V = B × H",
        },
      ],
      examples: [
        {
          problem: "Pravilna trostrana prizma ima osnovu u obliku pravouglog trougla sa katetama 3 cm i 4 cm i hipotenuzom 5 cm. Visina prizme je 10 cm. Izračunaj površinu i zapreminu.",
          steps: [
            { work: "Osnova: B = (3 × 4)/2 = 6 cm²; obim O = 3 + 4 + 5 = 12 cm.", note: "Površina i obim osnove." },
            { work: "Omotač: M = O × H = 12 × 10 = 120 cm².", note: "Pravougaonik 12 × 10." },
            { work: "P = 2B + M = 12 + 120 = 132 cm².", note: "Ukupna površina." },
            { work: "V = B × H = 6 × 10 = 60 cm³.", note: "Zapremina." },
          ],
          answer: "P = 132 cm², V = 60 cm³",
        },
        {
          problem: "Izračunaj površinu i zapreminu kocke sa ivicom 3 cm.",
          steps: [
            { work: "Kocka je prizma sa B = a² = 9 cm² i H = a = 3 cm.", note: "Osnova je kvadrat." },
            { work: "P = 6 × a² = 6 × 9 = 54 cm².", note: "Šest jednakih strana." },
            { work: "V = a³ = 3 × 3 × 3 = 27 cm³.", note: "B × H = 9 × 3." },
          ],
          answer: "P = 54 cm², V = 27 cm³",
        },
      ],
      watchOut: [
        "Površina prizme uključuje dve osnove: P = 2B + M, a ne B + M.",
        "Visina prizme mora biti normalna na osnovu — kod prave prizme to je bočna ivica.",
      ],
      keyPoints: [
        "Prizma: dve podudarne osnove i bočne strane pravougaonici.",
        "P = 2B + M, gde je M = O_osnove × H za pravu prizmu.",
        "V = B × H.",
        "Kvadar i kocka su posebne prizme.",
      ],
    },
    {
      slug: "piramida",
      unitId: "stereometrija",
      title: "Piramida",
      summary: "Naučićeš elemente piramide, pravu i pravilnu piramidu, apotemu, dijagonalni presek, površinu i zapreminu.",
      plainTalk:
        "Piramida je kao šator ili egipatske piramide: ima jednu osnovu i vrh u koji se slivaju sve bočne strane. Kod pravilne piramide osnova je pravilan mnogougao, a vrh je tačno iznad centra osnove. Apotema je visina jedne bočne strane — pomaže da izračunaš omotač.",
      why: "Piramide se koriste u arhitekturi, dizajnu i matematičkim zadacima sa zapreminom i površinom.",
      uses: [
        "Krovni oblici i šatori",
        "Egipatske piramide",
        "Ambalaža i ukrasni predmeti",
      ],
      notes: [
        {
          title: "Elementi piramide",
          text: "Piramida ima osnovu (bazu), vrh i bočne strane koje su trouglovi. Visina H je rastojanje od vrha do ravni osnove. Bočne ivice spajaju vrh sa temenima osnove.",
          formula: "osnova B · vrh · bočne strane (trouglovi) · visina H",
        },
        {
          title: "Prava i pravilna piramida",
          text: "Prava piramida ima visinu koja pada u centar osnove. Pravilna piramida ima pravilni mnogougao u osnovi i vrh iznad centra. Apotema s je visina bočne strane (od vrha do sredine stranice osnove).",
          formula: "s² = H² + r² (r je apotema osnove)",
        },
        {
          title: "Dijagonalni presek",
          text: "Dijagonalni presek piramide je presek ravni koja prolazi kroz vrh i dijagonalu osnove. Kod pravilne četvorostrane piramide to je jednakokraki trougao.",
        },
        {
          title: "Površina piramide",
          text: "Površina je zbir površine osnove i omotača. Kod pravilne piramide omotač je zbir jednakih trouglova: M = (O_osnove × s)/2.",
          formula: "P = B + M · M = (O_osnove × s) / 2",
        },
        {
          title: "Zapremina piramide",
          text: "Zapremina piramide je trećina proizvoda površine osnove i visine.",
          formula: "V = (B × H) / 3",
        },
      ],
      examples: [
        {
          problem: "Pravilna četvorostrana piramida ima osnovicu 6 cm i visinu 4 cm. Izračunaj apotemu, površinu i zapreminu.",
          steps: [
            { work: "Osnova je kvadrat: B = 6² = 36 cm², O = 4 × 6 = 24 cm.", note: "Površina i obim osnove." },
            { work: "Apotema: s² = H² + (a/2)² = 16 + 9 = 25 → s = 5 cm.", note: "Pravougli trougao sa visinom, apotemom i polovinom stranice." },
            { work: "Omotač: M = (O × s)/2 = (24 × 5)/2 = 60 cm².", note: "Četiri jednaka trougla." },
            { work: "P = B + M = 36 + 60 = 96 cm²; V = (36 × 4)/3 = 48 cm³.", note: "Ukupna površina i zapremina." },
          ],
          answer: "s = 5 cm, P = 96 cm², V = 48 cm³",
        },
        {
          problem: "Kolika je zapremina piramide sa osnovom površine 20 cm² i visinom 9 cm?",
          steps: [
            { work: "V = (B × H)/3.", note: "B = 20 cm², H = 9 cm." },
            { work: "V = (20 × 9)/3 = 180/3 = 60 cm³.", note: "Zapremina je 60 cm³." },
          ],
          answer: "60 cm³",
        },
      ],
      watchOut: [
        "Zapremina piramide ima faktor 1/3: V = B × H / 3, a ne B × H.",
        "Ne mešaj visinu piramide H sa apotemom s — apotema je visina bočne strane i duža je od H.",
      ],
      keyPoints: [
        "Piramida: osnova, vrh, bočne strane (trouglovi), visina H.",
        "Pravilna piramida: M = (O_osnove × s)/2.",
        "P = B + M.",
        "V = (B × H)/3.",
      ],
    },
    {
      slug: "valjak",
      unitId: "stereometrija",
      title: "Valjak",
      summary: "Naučićeš kako nastaje valjak, elemente valjka, omotač, osni presek, površinu i zapreminu.",
      plainTalk:
        "Valjak nastaje kada pravougaonik okreneš oko jedne svoje stranice — kao kada vrtiš knjigu oko ivice. Ima dve jednake kružne osnove i zaobljen omotač. Kada omotač razviješ, dobiješ pravougaonik čija je dužina jednaka obimu kruga, a širina visini valjka.",
      why: "Valjci su svuda: limenke, cevi, bačve, točkovi i baterije. Formule pomažu da izračunaš koliko materijala treba ili koliko tečnosti stane.",
      uses: [
        "Limenka soka (zapremina i omotač)",
        "Cevi i odvodne cevi",
        "Bačva za vodu",
      ],
      notes: [
        {
          title: "Nastanak i elementi valjka",
          text: "Valjak nastaje rotacijom pravougaonika oko jedne stranice. Ima dve kružne osnove poluprečnika r i visinu H (rastojanje između osnova). Osni presek je pravougaonik stranica 2r i H.",
          formula: "osnove: dva kruga poluprečnika r · visina H · osni presek 2r × H",
        },
        {
          title: "Omotač valjka",
          text: "Kada se omotač razvije, dobije se pravougaonik dimenzija 2rπ (obim osnove) i H.",
          formula: "M = 2rπ × H",
        },
        {
          title: "Površina valjka",
          text: "Površina valjka je zbir površina dve kružne osnove i omotača.",
          formula: "P = 2r²π + 2rπH = 2rπ(r + H)",
        },
        {
          title: "Zapremina valjka",
          text: "Zapremina valjka je proizvod površine osnove (r²π) i visine.",
          formula: "V = r²π × H",
        },
      ],
      examples: [
        {
          problem: "Valjak ima poluprečnik 3 cm i visinu 5 cm. Izračunaj površinu i zapreminu.",
          steps: [
            { work: "P = 2rπ(r + H) = 2 × 3 × π × (3 + 5).", note: "r = 3, H = 5." },
            { work: "P = 6π × 8 = 48π cm².", note: "Površina je 48π cm² (≈ 150,8 cm²)." },
            { work: "V = r²πH = 9π × 5 = 45π cm³.", note: "Zapremina je 45π cm³ (≈ 141,4 cm³)." },
          ],
          answer: "P = 48π cm², V = 45π cm³",
        },
        {
          problem: "Omotač valjka je razvijen u pravougaonik stranica 12π cm i 7 cm. Koliki je poluprečnik osnove?",
          steps: [
            { work: "Dužina omotača je obim osnove: 2rπ = 12π.", note: "Obim kruga." },
            { work: "Podeli sa 2π: r = 6 cm.", note: "Poluprečnik je 6 cm." },
          ],
          answer: "6 cm",
        },
      ],
      watchOut: [
        "Kod površine valjka postoje dve osnove: 2r²π, ne samo r²π.",
        "Visina H i poluprečnik r moraju biti u istim jedinicama pre računanja.",
      ],
      keyPoints: [
        "Valjak: dve kružne osnove (r) i visina H.",
        "Omotač: M = 2rπH.",
        "P = 2rπ(r + H); V = r²πH.",
        "Osni presek je pravougaonik 2r × H.",
      ],
    },
    {
      slug: "kupa",
      unitId: "stereometrija",
      title: "Kupa",
      summary: "Naučićeš kako nastaje kupa, elemente kupe, izvodnicu, osni presek, površinu i zapreminu.",
      plainTalk:
        "Kupa nastaje kada pravougli trougao okreneš oko jedne katete — kao kada vrtiš trouglasto parce papira. Ima kružnu osnovu i vrh. Izvodnica je duž od vrha do tačke na krugu osnove. Za razliku od valjka, zapremina kupe je tri puta manja od valjka istih dimenzija.",
      why: "Kupa opisuje kornete, krovove kula, sijalice i levke. Formule pomažu da izračunaš zapreminu i materijal za omotač.",
      uses: [
        "Kornet za sladoled",
        "Krov kule ili šator",
        "Levak i čunjevi",
      ],
      notes: [
        {
          title: "Nastanak i elementi kupe",
          text: "Kupa nastaje rotacijom pravouglog trougla oko jedne katete. Ima kružnu osnovu poluprečnika r, vrh i izvodnicu s (duž od vrha do tačke na kružnici osnove). Visina H je rastojanje od vrha do osnove.",
          formula: "s² = r² + H²",
        },
        {
          title: "Osni presek kupe",
          text: "Presek ravni koja prolazi kroz vrh i centar osnove je jednakokraki trougao sa osnovicom 2r i kracima s.",
          formula: "osni presek: osnovica 2r, kraci s, visina H",
        },
        {
          title: "Omotač kupe",
          text: "Kada se omotač razvije, dobije se kružni isečak poluprečnika s. Površina omotača je rπs.",
          formula: "M = rπs",
        },
        {
          title: "Površina kupe",
          text: "Površina kupe je zbir površine osnove i omotača.",
          formula: "P = r²π + rπs = rπ(r + s)",
        },
        {
          title: "Zapremina kupe",
          text: "Zapremina kupe je trećina zapremine valjka iste osnove i visine.",
          formula: "V = (r²π × H) / 3",
        },
      ],
      examples: [
        {
          problem: "Kupa ima poluprečnik osnove 3 cm i visinu 4 cm. Izračunaj izvodnicu, površinu i zapreminu.",
          steps: [
            { work: "Izvodnica: s = √(r² + H²) = √(9 + 16) = √25 = 5 cm.", note: "Pitagorina teorema u osnom preseku." },
            { work: "P = rπ(r + s) = 3π × (3 + 5) = 24π cm².", note: "Površina je 24π cm² (≈ 75,4 cm²)." },
            { work: "V = (r²πH)/3 = (9π × 4)/3 = 12π cm³.", note: "Zapremina je 12π cm³ (≈ 37,7 cm³)." },
          ],
          answer: "s = 5 cm, P = 24π cm², V = 12π cm³",
        },
        {
          problem: "Kolika je zapremina kupe sa poluprečnikom 6 cm i visinom 10 cm?",
          steps: [
            { work: "V = (r²πH)/3.", note: "r = 6, H = 10." },
            { work: "V = (36π × 10)/3 = 360π/3 = 120π cm³.", note: "Zapremina je 120π cm³ (≈ 377 cm³)." },
          ],
          answer: "120π cm³",
        },
      ],
      watchOut: [
        "U formuli za površinu koristi se izvodnica s, a ne visina H: P = rπ(r + s).",
        "Izvodnica je duža od visine (s > H) jer je hipotenuza pravouglog trougla.",
      ],
      keyPoints: [
        "Kupa: osnova krug (r), vrh, izvodnica s, visina H.",
        "s² = r² + H².",
        "P = rπ(r + s); M = rπs.",
        "V = (r²πH)/3.",
      ],
    },
    {
      slug: "lopta",
      unitId: "stereometrija",
      title: "Lopta",
      summary: "Naučićeš elemente lopte, veliki krug, površinu i zapreminu lopte.",
      plainTalk:
        "Lopta je savršeno okrugla sa svih strana — kao fudbalska lopta ili planeta. Svaka ravan koja presece loptu kroz centar daje najveći mogući krug, koji zovemo veliki krug. Površina lopte je četiri puta veća od površine njenog velikog kruga (4r²π), a njena zapremina je (4/3)r³π.",
      why: "Lopta opisuje planete, balone, kugle i kapi. Formule pomažu da izračunaš površinu i zapreminu okruglih tela.",
      uses: [
        "Zapremina vazduha u balonu",
        "Površina globusa ili lopte",
        "Zapremina kugle za kuglanje",
      ],
      notes: [
        {
          title: "Lopta i elementi",
          text: "Lopta je skup svih tačaka u prostoru koje su jednako udaljene (ili bliže) od centra O. Rastojanje od centra do lopte je poluprečnik r. Lopta nastaje rotacijom kruga oko njegovog prečnika.",
          formula: "centar O · poluprečnik r",
        },
        {
          title: "Veliki krug",
          text: "Presek lopte ravni koja prolazi kroz centar je veliki krug poluprečnika r. Svaki drugi presek je manji krug.",
          formula: "veliki krug: poluprečnik r · površina r²π",
        },
        {
          title: "Površina lopte",
          text: "Površina lopte je četiri puta veća od površine velikog kruga.",
          formula: "P = 4 × r² × π",
        },
        {
          title: "Zapremina lopte",
          text: "Zapremina lopte je četiri trećine poluprečnika na kub puta π.",
          formula: "V = (4/3) × r³ × π",
        },
        {
          title: "Polulopta",
          text: "Polulopta (hemisfera) nastaje presekom lopte ravni kroz centar. Njena površina je 2r²π (zakrivljeni deo) + r²π (ravni krug) = 3r²π, a zapremina je polovina zapremine lopte.",
          formula: "P_polulopte = 3r²π · V_polulopte = (2/3)r³π",
        },
      ],
      examples: [
        {
          problem: "Izračunaj površinu i zapreminu lopte sa poluprečnikom 5 cm.",
          steps: [
            { work: "P = 4r²π = 4 × 25 × π = 100π cm².", note: "Površina je 100π cm² (≈ 314 cm²)." },
            { work: "V = (4/3)r³π = (4/3) × 125 × π = (500/3)π cm³.", note: "Zapremina je (500/3)π cm³ (≈ 523,6 cm³)." },
          ],
          answer: "P = 100π cm², V = (500/3)π cm³",
        },
        {
          problem: "Prečnik lopte je 6 cm. Kolika je njena površina?",
          steps: [
            { work: "Poluprečnik je pola prečnika: r = 6 ÷ 2 = 3 cm.", note: "d = 2r." },
            { work: "P = 4r²π = 4 × 9 × π = 36π cm².", note: "Površina je 36π cm² (≈ 113 cm²)." },
          ],
          answer: "36π cm²",
        },
      ],
      watchOut: [
        "U formulu za loptu uvek uvrsti poluprečnik r, a ne prečnik d: prvo podeli prečnik sa 2.",
        "Površina lopte je 4r²π (kvadrat), a zapremina (4/3)r³π (kub) — ne pomešaj ih.",
      ],
      keyPoints: [
        "Lopta: sve tačke na rastojanju r od centra.",
        "Veliki krug: presek kroz centar, poluprečnik r.",
        "P = 4r²π.",
        "V = (4/3)r³π.",
      ],
    },
  ],
};
