# Suma — sledeća faza (handoff i plan rada)

> Ovaj dokument je napisan tako da možeš da nastaviš rad sa **drugog računara** (novi klon repozitorijuma, nova OpenCode sesija) bez izgubljenog konteksta.
>
> **Poslednje ažuriranje:** 17. 12. 2026.
> **Repo:** https://github.com/Gligorijes/Suma.git · **grana:** `main` · **HEAD:** `H3_COMMIT` (Faza H3 — prijemni modul za FTN i PMF)
> **Stanje:** `npm run check` prolazi (89 testova u 11 fajlova), `npm run build` prolazi (256 statičkih stranica). **Završeni: Faza A (kvizovi za Gradivo 1–8), Faza H1 („Generalno učenje“ hub `/ucenje`), Faza H2 (kompletna srednja škola 1–4: 4 razreda, 19 modula, 89 lekcija, 445 kviz pitanja), Faza H2.5 (vežba od 10 pitanja po lekciji, 140 dijagrama, postupak pre/posle odgovora i pregled postupaka) i Faza H3 (prijemni modul za FTN/PMF: 5 tematskih oblasti / 40 prijemnih zadataka, 3 simulacije pod vremenom / 32 slota, beležnik grešaka, individualni plan ponavljanja i `suma.prijemni.v1`).** Sledeći glavni prioritet: **H4 — dijagnostika predznanja** (pa H5 mastery).

---

## 0. Brzi početak na novom računaru

```bash
git clone https://github.com/Gligorijes/Suma.git
cd Suma
npm install

# Opciono: samo za nalog/sinhronizaciju (bez ovoga aplikacija radi normalno)
cp .env.example .env.local
# u .env.local upiši DATABASE_URL (npr. lokalni Postgres ili Neon/Supabase) i NEXT_PUBLIC_SITE_URL

npm run dev        # http://localhost:3000
npm run check      # lint + typecheck + testovi (mora proći pre svakog commita)
npm run build      # produkcioni build
```

- **Node:** 22.12+ (razvijano na Node 24). **Paket menadžer:** npm.
- **Baza nije obavezna.** Bez `DATABASE_URL` cela aplikacija radi; samo su nalog i sinhronizacija isključeni.
- Ako uključuješ bazu: `npm run db:migrate` (migracije su u `drizzle/`, već primenjene na staroj mašini; na novoj pokreni ponovo).
- **Windows napomena:** git često ispisuje `LF will be replaced by CRLF` — to je normalno i ne utiče na ništa.
- Pre `npm run build` zaustavi `npm run dev` ako je pokrenut (na Windowsu ume da zaključa `.next`).

---

## 1. Gde smo stigli — šta je urađeno

### 1.1 Aplikacija za vežbanje (engleski UI)

- **6 tema / 28 lekcija / 10 pitanja po lekciji:**
  1. Arithmetic (6) — sabiranje, oduzimanje, tablica množenja, deljenje, redosled operacija, checkpoint
  2. Fractions (6) — pojam, ekvivalentni, poređenje, sabiranje/oduzimanje istih imenilaca, deo broja, checkpoint
  3. Decimals & percents (4) — decimale, konverzije razlomak/decimala/procenat, razmere i brzine, procenti u životu
  4. Pre-Algebra (5) — celi brojevi, stepeni i koreni, izrazi, linearne jednačine, nagib prave
  5. Algebra bridge (4) — polinomi i faktoring, teži faktoring, racionalni izrazi i radikali, limesi
  6. Quadratics (3) — nula-proizvod i kvadratni koreni, dopunjavanje do kvadrata, diskriminanta i kvadratna formula
- **102 šablona pitanja** (`src/lib/engine/templates.ts`), svaki tagovan veštinom; od toga **59 šablona** u 4 detaljne teme (Decimals & percents, Pre-Algebra, Algebra bridge, Quadratics) vraća i numerisane korake rešenja (`steps`).
- **53 veštine u 8 grupa** (`src/lib/skills.ts`) sa eksplicitnim preduslovima (DAG); skill mapa na `/skills`.
- **Adaptivni check-up** na `/checkup` (4–8 pitanja): polazi od dva limesa (faktoring i konjugat) i grana se ka faktorisanju / racionalnim izrazima / racionalizaciji / radikalima; vraća samo root gap-ove.
- **Metod pre svake lekcije** (`src/lib/methods.ts`, 28 lekcija): „In plain words“ (kao za dete od 5 godina), „Why you'll use it“ (1 rečenica + 3 realne upotrebe), „The big idea“, numerisani recept, u potpunosti rešen primer, „Watch out“. Može da se preskoči i ponovo otvori ikonicom knjige u zaglavlju; ne utiče na XP.
- **Rešenje korak po korak ispod pitanja** posle svakog odgovora u detaljnim temama (59 šablona); kartica se automatski skroluje iznad feedback trake. Arithmetic/Fractions ostaju bez koraka (kratko objašnjenje).
- **Napredak:** localStorage (`suma.progress.v1`), XP, dnevni streak, comeback queue (pitanje se vraća 3 pitanja kasnije), bez hearts/limita; opcioni nalog (username + password, scrypt, sesije u Postgresu, merge pri sinhronizaciji).
- **Otključavanje:** teme i lekcije idu po redu; tema koja je već započeta ostaje otvorena ako se u novom izdanju umetnu nove teme pre nje.
- **Javne stranice:** `/`, `/learn`, `/learn/[topic]/[lesson]` (noindex), `/topics`, `/topics/[slug]`, `/skills`, `/checkup`, `/account` (noindex), `/privacy`, plus `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/icon.svg`, `/opengraph-image`.
- **API:** `/api/auth/{me,register,login,logout}`, `/api/sync`, `/api/account`.
- **Sigurnosna podešavanja:** security headers u `next.config.ts`, hardening login/sync (commit `42ffd44`).

### 1.2 Gradivo — kompletno gradivo 1–8. razreda (srpski)

- **Nova sekcija `/gradivo`** — 8 razreda, **39 tematskih celina**, **88 detaljnih lekcija** na srpskom (latinica), po zvaničnom programu osnovne škole (sve stavke iz spiska su pokrivene).
  - 1. razred: 10 lekcija · 2. razred: 10 · 3. razred: 11 · 4. razred: 10 · 5. razred: 12 · 6. razred: 11 · 7. razred: 12 · 8. razred: 12.
- **Stranice:** `/gradivo` (pregled razreda), `/gradivo/[grade]` (celine + kartice lekcija), `/gradivo/[grade]/[lesson]` (cela lekcija + bočna navigacija kroz razred na desktopu + prethodna/sledeća lekcija).
- **Struktura svake lekcije (tip `GradivoLesson`):**
  1. `plainTalk` — „Prosto objašnjenje“ (svakodnevna slika, najprostije reči)
  2. `why` + `uses` (3) — „Čemu ovo služi? / Zašto ti ovo treba“
  3. `notes` (3–6) — „Pojmovi i pravila“ + `formula` u tamnom okviru
  4. `examples` (2+) — „Rešeni primeri“ sa numerisanim koracima (`steps: {work, note}`) i odgovorom
  5. `watchOut` (2+) — „Pazi!“
  6. `keyPoints` (3+) — „Zapamti“
  7. `practice` (opciono) — linkovi ka postojećim vežbama u kursu (npr. `/learn/pre-algebra/slope-and-lines`)
- **Podaci:** `src/lib/gradivo/grade1.ts` … `grade8.ts`, tipovi u `types.ts`, pomoćne funkcije u `index.ts` (`GRADES`, `ALL_GRADIVO_LESSONS`, `getGradivoGrade`, `getGradivoEntries`, `getGradivoLessonContext`, `getGradeTheme`, `gradivoGradeHref`, `gradivoLessonHref`, `stripGradivoMarkup`).
- **Markup za razlomke:** `[[brojilac/imenilac]]` (radi i za algebarske, npr. `[[(a + b)/2]]`) → komponenta `GradivoText` (`src/components/gradivo-text.tsx`) crta prave naslagane razlomke; obični numerički razlomci (3/4) se automatski crtaju kroz postojeći `MathText`.
- **Pristup:** link u glavnom meniju i mobilnom meniju („Gradivo“), promo sekcija na naslovnoj strani, linkovi u footeru, upisi u `sitemap.xml`, srpski meta podaci i JSON-LD (`LearningResource` + `BreadcrumbList`).
- **Jezik:** UI i kurs za vežbanje su na engleskom; Gradivo je namerno na srpskom da bi termini odgovarali školi (NZD/NZS, delilac/sadržalac, brojevna poluprava, decimalni zarez…).

### 1.3 Faza A — interaktivne vežbe za Gradivo 1–8 (završeno)

- **Model 1:** svaka od 88 Gradivo lekcija na dnu ima sekciju **„Proveri znanje“** (`#proveri`) sa **5 pitanja** koja se generišu iznova za svaki pokušaj. Postojeći engleski kurs (28 lekcija / 102 šablona / 53 veštine) je netaknut.
- **249 kviz šablona** u `src/lib/gradivo/quiz/templates/grade1.ts` … `grade8.ts` (166 podržava i `input` i `choice`, 83 je choice-only — fact pool-ovi i simbolički odgovori). Svaki šablon vraća `explanation` i numerisane `steps` (≥ 2 koraka). Registar je u `templates/index.ts`, a tipovi/helperi u `types.ts` / `helpers.ts`.
- **Planovi za svih 88 lekcija:** `src/lib/gradivo/quiz/plans.ts` — mapa `"razred/slug" → GradivoQuizPlan` (tačno 5 pitanja po lekciji, mešavina šablona i formata). Generator `generateGradivoQuiz(plan, seed, lessonKey)` meša slotove, ponavlja pitanje ako bi prompt/odgovor/opcije bili duplikat i validira svako pitanje kroz `assertValidQuestion`.
- **UI:** `src/components/gradivo-quiz.tsx` (klijentska komponenta) na dnu lekcije + jump chip „Proveri znanje“ u hero-u. Opcije (tastatura 1–4, Enter), unos (ceo broj, negativan broj, razlomak, decimala), instant feedback „Tačno! / Nije tačno.“ sa tačnim odgovorom, objašnjenjem i numerisanim koracima „Korak po korak“, rezultat `x / 5` sa „Ponovi proveru“ i „Vrati se na pravila“. Fokus se pomera na unos/pitanje i na dugme „Sledeće pitanje“; sekcija se skroluje na vrh pod sticky header.
- **Storage:** `src/lib/gradivo/quiz/storage.ts` — `suma.gradivo.v1` oblika `{ version: 1, read: [], quiz: { "razred/slug": { best, attempts } } }`. `best` je najbolji broj tačnih od 5, `attempts` broj završenih pokušaja; `read` je rezervisan za D1. `parseGradivoStore` bezbedno sanitizuje nevalidan JSON i nevalidne unose. **Ne dira** `suma.progress.v1`, XP, streak, skill graf, otključavanje ni sync.
- **Testovi:** `src/lib/gradivo/quiz/gradivo-quiz.test.ts` (9 novih testova, ukupno 61 u 6 fajlova) + `testing/oracle.ts`, `testing/verify-low.ts`, `testing/verify-middle.ts`, `testing/verify-high.ts`. Nezavisni oracles pokrivaju sve računske šablone kroz 60 seed-ova i sve formate; ručni fact pool-ovi (`FACT_POOLS` u `oracle.ts`) imaju strukturne provere (tačan odgovor u opcijama, jedinstvene opcije, ≥ 2 koraka, objašnjenje). Testovi proveravaju i da svaki registrovani šablon koristi neki plan i da su sva 88 plana tačno 5 pitanja.
- **Input helperi:** `sanitizeTypedAnswer` sada pretvara decimalni zarez u tačku i čuva vodeći minus za decimalne i negativne razlomke; `hasAnswerInput` prihvata negativne razlomke i decimalni zarez; negativni decimalni/unos razlomka koristi `inputMode: "text"` (da telefon ponudi minus).
- **Copy:** `/gradivo` overview pominje kviz (hero lista „06 Proveri znanje (kviz)“, intro i CTA); README i `docs/curriculum.md` ažurirani.
- **Browser QA:** Playwright privremeno (`npm install --no-save --package-lock=false playwright`, uklonjen pre commita) — 1440, 768, 390 i 320 bez horizontalnog prelivanja i bez grešaka u konzoli; ceo tok kviza (5 tačnih → 5/5, najbolji skor, reload, ponavljanje, netačan odgovor sa tačnim odgovorom i koracima), tastatura (1–4, Enter) i unos negativnog razlomka. Provereno da `suma.progress.v1` ostaje nepromenjen.

### 1.4 Faza H1 — „Generalno učenje“ hub `/ucenje` (završeno)

- **Cilj (odluka vlasnika):** Suma treba da bude **generalno učenje** — jedan put od 1. razreda osnovne preko cele srednje škole do prijemnog za **FTN i PMF** (i srodne tehničke i prirodno-matematičke fakultete), sa ekstremnim predznanjem iz matematike.
- **Stranica `/ucenje`** (`src/app/ucenje/page.tsx`, statička, u `sitemap.xml`, meta + OG + JSON-LD `CollectionPage`/`BreadcrumbList`, u glavnoj navigaciji „Učenje“ i mobilnom meniju „Generalno učenje“, footeru i home promo sekciji):
  - Hero sa misijom i 3 faze („Put učenja · 3 faze“).
  - **Faza 1 — Osnovna škola (1–8. razred) — Dostupno:** klijentski dashboard `UcenjeDashboard` (`src/components/ucenje-dashboard.tsx`) čita `suma.gradivo.v1` (async hydrate, bez `set-state-in-effect` greške) i računa: ukupno završene kvizove `/88` (u H2 prošireno na `/177` i 12 nivoa — vidi 1.5), prosečan najbolji skor, broj pokušaja, koliko je još do kraja, karticu „Sledeći korak“ (prva lekcija bez završenog kviza → dugme „Nastavi učenje“), kao i 8 kartica razreda sa progres barom, „Nastavi“ linkom ka sledećoj lekciji i linkom ka razredu. Kad je sve završeno: preporuka najslabije lekcije (`weakestLesson`) ili poruka za savršen 5/5. Ništa se ne šalje na server i `suma.progress.v1` se ne dira.
  - **Faza 2 — Srednja škola (1–4. razred) — tada plan, sada dostupno (H2):** plan od 4 razreda, **19 modula i 89 tematskih lekcija** (1. razred 5 modula / 27 lekcija; 2. razred 5 / 22; 3. razred 5 / 22; 4. razred 4 / 18) po uzoru na gimnazijski program — skupovi i realni brojevi, polinomi, jednačine i nejednačine, funkcije, planimetrija; eksponencijalne i logaritamske funkcije, trigonometrija, analitička geometrija, stereometrija, kombinatorika i verovatnoća; nizovi, granične vrednosti i izvod, kompleksni brojevi, konusni preseci, verovatnoća i statistika; integrali, diferencijalne jednačine, matrice i linearna algebra, prijemni intenziv. Moduli su `<details>` accordion sa spiskom lekcija i opisom. U H2 su svi moduli povezani na žive lekcije i dobili status „Dostupno“.
  - **Faza 3 — Prijemni za FTN i PMF — u H1 plan, u H3 dostupno:** dve kartice smerova (`FTN — Fakultet tehničkih nauka` i `PMF — Prirodno-matematički fakulteti`) sa fokusom prijemnog i ciljevima, zajednička osnova (`CORE_GOALS`) i 5 koraka metoda (`STUDY_METHOD`: dijagnostika → razumevanje → provera znanja → prijemni zadaci → simulacije i greške). U H3 je status promenjen u „Dostupno“, dodat je CTA ka `/ucenje/prijemni` i brojke 40 prijemnih zadataka / 3 simulacije (detalji u 1.7).
- **Podaci i helperi:** `src/lib/ucenje/roadmap.ts` (faze, 4 razreda, moduli, FTN/PMF smerovi, ciljevi, metod; izvoz `HIGH_SCHOOL_MODULE_COUNT = 19`, `HIGH_SCHOOL_LESSON_COUNT = 89`), `progress.ts` (`computeUcenjeStats`, `QUIZ_MAX_SCORE = 5`, `lessonKey`; u H2 prošireno na 12 nivoa i `UcenjeLevelMeta`), `meta.ts` (`buildUcenjeGradeMeta` za 88 lekcija u H1; u H2 preimenovano u `buildUcenjeLevelMeta` za 12 nivoa / 177 lekcija, bez uvlačenja teksta lekcija u klijentski bundle).
- **Header:** dodat desktop link „Učenje“ i mobilni „Generalno učenje“; pošto sada ima 6 linkova, desktop navigacija i account ikonica se prikazuju od `lg` (1024px), a ispod toga je hamburger meni. Provereno na 1440, 1024, 768, 390 i 320 (nav se ne preklapa sa account ikonom).
- **Testovi:** `src/lib/ucenje/ucenje.test.ts` — 5 novih testova (ukupno **66 testova u 7 fajlova**): struktura roadmap-a (3 faze, 4 razreda, 19 jedinstvenih modula, 89 lekcija, FTN/PMF smerovi, metod, bez placeholdera), progress helperi (prazno stanje, parcijalno, ponovljeni pokušaji, najslabija lekcija, savršen 5/5, `attempts: 0` se ne računa), realni `buildUcenjeGradeMeta` (8 razreda / 88 lekcija, svaka ima plan sa 5 pitanja, `nextLesson` napreduje).
- **Browser QA:** Playwright privremeno — `/ucenje`, `/`, `/gradivo`, `/gradivo/1/skupovi` na 1440, 1024, 768, 390 i 320 bez horizontalnog prelivanja i grešaka u konzoli; desktop i mobilni meni; `<details>` accordion (19 modula); dashboard sa praznim i ubacenim `suma.gradivo.v1` (3/88, 80%, 2/10 i 1/12 kvizova, sledeća lekcija „Tačka, linije i figure“, `aria-valuenow=3`), klik na „Nastavi učenje“ vodi u lekciju; home promo i `sitemap.xml` sadrže `/ucenje`. Popravljen overflow dugmadi u zaglavlju sekcije na 320px (`w-full sm:w-auto`).
- **Build:** **152 statičke stranice** (dodata `/ucenje`).

### 1.5 Faza H2 — kompletna srednja škola 1–4 (završeno)

- **Cilj:** kompletno gradivo srednje škole za sve 4 godine po istom Gradivo formatu — lekcije, kvizovi, rute, progres na `/ucenje` i dokumentacija.
- **Sadržaj:** `src/lib/srednja/year1.ts` … `year4.ts` — 4 razreda, 19 modula, 89 lekcija (27 / 22 / 22 / 18) i 89 kvizova sa 445 autorizovanih pitanja. Svaka lekcija ima `plainTalk`, `why`, 3 `uses`, 3+ `notes` (sa najmanje 2 `formula`), 2+ `examples` sa koracima, `watchOut`, `keyPoints` i `quiz` sa tačno 5 pitanja. Pitanja su mešavina choice pitanja (4 jedinstvene opcije) i numeričkog unosa (ceo broj, decimala, skraćen razlomak), svako sa `explanation` i ≥ 2 koraka; po lekciji ≥ 2 unos-pitanja i ≥ 1 choice pitanje. Oblasti: 1. razred — skupovi i realni brojevi, polinomi i racionalni izrazi, jednačine i nejednačine, funkcije i grafovi, planimetrija; 2. razred — eksponencijalne i logaritamske funkcije, trigonometrija, analitička geometrija, stereometrija, kombinatorika i verovatnoća; 3. razred — nizovi, granične vrednosti i izvod, kompleksni brojevi, konusni preseci, verovatnoća i statistika; 4. razred — integrali i primene, diferencijalne jednačine, matrice i linearna algebra, prijemni intenziv (detaljna tabela u `docs/curriculum.md`).
- **Šema i helperi:** `types.ts` (`SrednjaYear`, `SrednjaLesson extends GradivoLesson`, `SrednjaQuizItem`, `SrednjaInputKind`, `SrednjaLessonEntry/Context`), `index.ts` (`SREDNJA_YEARS`, `SREDNJA_THEMES`, `ALL_SREDNJA_LESSONS = 89`, `SREDNJA_MODULE_COUNT = 19`, `SREDNJA_QUIZ_ITEM_COUNT = 445`, `getSrednjaYear/Entries/Context`, `srednjaYearHref`, `srednjaLessonHref`, `srednjaQuizKey = s<year>/<slug>`), `quiz.ts` (`buildSrednjaQuizQuestions` meša redosled pitanja i opcija po seed-u, validira kroz `assertValidQuestion`, ne uvozi tekst lekcija).
- **Rute (statičke, `dynamicParams = false`, sve u `sitemap.xml`):** `/ucenje/srednja-skola` (pregled 4 razreda, 19 modula, 89 lekcija, CTA na 1. razred i prijemni), `/ucenje/srednja-skola/[year]` (1–4; moduli + kartice lekcija + prethodni/sledeći razred), `/ucenje/srednja-skola/[year]/[lesson]` (89 stranica; isti Gradivo format + kviz + prethodna/sledeća + sticky bočna navigacija kroz razred na desktopu). Meta podaci, OG/Twitter i JSON-LD (`CollectionPage`/`LearningResource`/`BreadcrumbList`). Nove rute: 1 pregled + 4 godine + 89 lekcija = 94 nove stranice (152 → **246**).
- **Deljeni kviz UI:** `gradivo-quiz.tsx` je sada tanak wrapper oko `quiz-runner.tsx` (`QuizRunner`) — ista logika za Gradivo i srednju školu (idle/playing/finished, feedback, koraci, lokalni best, async hydrate). `srednja-quiz.tsx` šalje 5 pitanja lekcije; `QuizRunner` meša pitanja/opcije preko `createQuestions(seed)`. Gradivo ponašanje je sačuvano (i dalje generiše nova pitanja iz plana).
- **Storage:** `suma.gradivo.v1` isti ključ; `isValidKey` sada prihvata `s1/slug`–`s4/slug` pored `1/slug`–`8/slug` (stari ključevi i test sanitizacije netaknuti; `s0`/`s5` se odbijaju). `SrednjaQuiz` upisuje `s<year>/<slug>` (`best`/`attempts`) kroz isti `recordGradivoQuizResult`; `suma.progress.v1` se ne dira.
- **Dashboard i `/ucenje`:** `progress.ts` prešao na `UcenjeLevelMeta`/`computeUcenjeStats(levels, store)` za 12 nivoa (osnovna 1–8 + srednja 1–4); `meta.ts` `buildUcenjeLevelMeta()` vraća lagane podatke za 177 lekcija. Dashboard prikazuje ukupno `X / 177`, odvojeno `Osnovna škola` i `Srednja škola` (kvizovi + prosek), 8 kartica osnovne i 4 kartice srednje (progres, „Sledeće“, „Nastavi“), „Sledeći korak“ kroz sve nivoe (kad je osnovna gotova vodi u prvu srednjoškolsku lekciju), najslabiju lekciju i savršen krug sa CTA ka prijemnom. `roadmap.ts`: srednja `available`/„Dostupno“; `/ucenje` hero i sekcije sada nose 89 lekcija srednje, „Dostupno“, `<details>` moduli sa pravim linkovima ka lekcijama, 445 pitanja; footer/home/mobile header copy ažurirani; `sitemap.ts` dodao nove rute.
- **Testovi:** `src/lib/srednja/srednja.test.ts` — 5 novih testova (ukupno **71 test u 8 fajlova**): usklađenost sa roadmap-om (19 modula, 89 lekcija, redosled), kompletna struktura svih lekcija i 445 kviz pitanja (choice 4 opcije / unos kanonski, ≥ 2 input + 1 choice, ≥ 2 koraka, latinica, bez placeholdera, balansirani `[[ ]]`), 25 seed-ova × 89 lekcija × 5 pitanja (11.125 generisanih pitanja; determinizam, jedinstvenost, distraktori, `checkAnswer`, `hasAnswerInput`, `sanitizeTypedAnswer`), helperi/teme/navigacija, storage `s1/…`–`s4/…` + odbijanje `s0`/`s5`. `src/lib/ucenje/ucenje.test.ts` prepravljen na 12 nivoa / 177 lekcija i 5 testova: statusi faza, progres kroz osnovnu i srednju (prelaz 88 → prva srednjoškolska lekcija, ponovni pokušaji, `attempts: 0`, savršen krug, najslabija srednjoškolska lekcija), realni meta (8+4 nivoa, 177 lekcija, jedinstveni ključevi), `s1/…`–`s4/…` upis kroz `recordGradivoQuizResult`.
- **Browser QA:** Playwright privremeno (`npm install --no-save --package-lock=false playwright`, uklonjen `npm prune` pre commita; `package.json`/`package-lock.json` netaknuti) — `/ucenje`, `/ucenje/srednja-skola`, `/ucenje/srednja-skola/1`, prva i poslednja lekcija i `/` na 1440, 1024, 768, 390 i 320 bez horizontalnog prelivanja i bez grešaka u konzoli; header/meni (desktop od 1024, hamburger ispod, Escape); hub (hero 2× Dostupno + prijemni U pripremi, 4 kartice razreda, 19 `<details>` modula sa linkovima ka lekcijama, 445 pitanja); pregled srednje škole (4 razreda, 19 modula, 89 lekcija, 445 pitanja), godina 1 (27 lekcija, modul sekcije, link ka 2. razredu), prva lekcija (sekcije, 27 linkova u sidebaru na desktopu, sakriven na mobilnom, prethodna/sledeća), poslednja lekcija (18/18); dashboard: prazno 0/177 (12 kartica, 0/88 i 0/89), mešovito 93/177 (88 osnovne + 5 srednje, sledeći „Množenje i deljenje polinoma“, godina 1 `5/27`, `aria-valuenow=93`), savršeno 177/177 + CTA ka prijemnom, najslabija lekcija `s3/aritmeticki-niz` (3/5, link); srednjoškolski kviz ceo tok kroz 5 pitanja (feedback, ≥ 2 koraka, rezultat, upis `s1/skupovi-i-operacije-sa-skupovima` u `suma.gradivo.v1`, `suma.progress.v1` nepromenjen, reload prikazuje najbolji skor i pokušaje, dashboard 1/177); Gradivo kviz regresija (`/gradivo/1/skupovi`, tastatura 1 + Enter, upis `1/skupovi`, reload). Snimljeni i vizuelno pregledani desktop i mobilni screenshotovi (hero, dashboard, srednja škola, kviz, lekcija).
- **Build:** **246 statičkih stranica** (94 nove: `/ucenje/srednja-skola`, 4 godine, 89 lekcija).

### 1.6 Faza H2.5 — više vežbanja, dijagrami i postupak (završeno)

- **Zahtev:** posle H2 korisnik je tražio više vežbanja po lekciji, grafički prikaz svega što treba kroz dijagrame i da kviz ima „foru sa postupkom“.
- **Vežba od 10 pitanja po lekciji:** svaka lekcija (Gradivo 1–8 i srednja 1–4) pored sekcije `#proveri` (5 pitanja) sada ima i sekciju `#vezba` (10 pitanja) + hero jump chip „Vežba“.
  - **Gradivo:** `buildGradivoPracticePlan` duplira plan lekcije (5 → 10 slotova), a `generateGradivoPracticeQuiz` generiše 10 jedinstvenih pitanja sa novim brojevima za svaki krug; `GradivoPractice` je wrapper oko `QuizRunner` (mode `practice`). Originalni plan se ne menja, samo se counts dupliraju pri pozivu.
  - **Srednja:** novi `src/lib/srednja/practice/year1.ts` … `year4.ts` (5 novih pitanja po lekciji; 89 × 5 = 445 novih pitanja; 890 autorskih high-school pitanja ukupno sa 445 iz kviza) i `practice/index.ts` (mapa po razredu, `SREDNJA_PRACTICE_ITEM_COUNT = 445`). `SrednjaLessonEntry.practice` se puni u `srednja/index.ts`; `SrednjaPractice` spaja `lesson.quiz + lesson.practice` u 10 pitanja i meša ih (`buildSrednjaPracticeQuestions`).
  - **Storage:** `GradivoStore` ima novo polje `practice: Record<string, GradivoQuizRecord>` (`best` 0–10, `attempts`), `createEmptyGradivoStore` vraća `{ version: 1, read: [], quiz: {}, practice: {} }`, `parseGradivoStore` čita/sanitizuje i `practice` (stari store bez polja dobija `practice: {}`), a `recordGradivoPracticeResult` upisuje u `practice` ne dirajući `quiz`. `/ucenje` dashboard i `computeUcenjeStats` i dalje gledaju samo `quiz`; practice-only aktivnost ne menja napredak (0/177). `suma.progress.v1` ni XP se ne diraju.
  - **UI:** `QuizRunner` ima `mode: "quiz" | "practice"`; u practice modu su drugačiji eyebrow/tekst/dugmad („Počni vežbu“ / „Nova tura vežbe“, rezultat x/10, „Najbolji skor vežbe“), a ID-jevi inputa i help panela su razdvojeni po modu (`gradivo-quiz-answer` vs `practice-quiz-answer`) da dve instance rade na istoj stranici bez duplih DOM ID-jeva.
- **Postupak u kvizu i vežbi („fora sa postupkom“):** pre odgovora su dostupne dve kontrole: „Pomoć: prvi korak“ (otkriva samo prvi korak) i „Prikaži ceo postupak“ (svi numerisani koraci); posle odgovora feedback prikazuje tačan odgovor, objašnjenje i „Korak po korak“; na kraju svake provere/vežbe je novi „Pregled postupaka“ — `<details>` za svako pitanje sa oznakom tačno/netačno/„uz pomoć“, tačnim odgovorom, pogrešnim odgovorom ako postoji, objašnjenjem i svim koracima. Pitanja kod kojih je korišćena pomoć nose oznaku „uz pomoć“ u pregledu; bodovanje ostaje formativno (bez kazne).
- **Dijagrami:** novi `src/lib/diagrams/types.ts` (union `DiagramSpec` sa 26 tipova), `src/lib/diagrams/lesson-map.ts` (mapa `LESSON_DIAGRAMS` za **140 lekcija**: 62 Gradivo + 78 srednja škola; svaki razred 1–8 ≥ 4 lekcije, svaka godina ≥ 12; svi ključevi validirani prema realnim lekcijama), `src/components/lesson-diagram.tsx` (server figura sa inline `<svg role="img">`, `<title>`, `<desc>`, caption i opcionom formulom) i rendereri `src/components/diagrams/{geometry,graphs,solids,shared}.tsx`. Bez klijentskog JS-a i eksternih biblioteka. Tipovi: brojevna prava, Venn, terazije, trake razlomaka, osnovne linije/figure/tela, ravanske figure, uglovi, trouglovi (9 varijanti: opšti, uglovi, sličnost, pravougli, Euklid, trigonometrija, značajne tačke, kosinusna, sinusna), kružnica (4), pravilan mnogougao, 7 tela, mreže, preseci, linearne/kvadratne/funkcijske/transformacijske grafike, jedinična kružnica, vektori, analitički grafovi, konusni preseci (4), kompleksna ravan, izvod/granična vrednost/asimptota/integral, drvo izbora, dijagrami podataka, matrice. Lekcije sa dijagramom imaju sekciju `#dijagram` i jump chip „Dijagram“.
- **Testovi:** `src/lib/diagrams/diagrams.test.ts` — 3 testa (ključevi i pokrivenost mape, 26 tipova, 140 dijagrama; čisti caption/note; render svih 140 preko `renderToStaticMarkup` sa proverom `<svg role="img">`, title/desc, viewBox, caption i stvarnog SVG tela bez NaN/Infinity/undefined). `src/lib/ucenje/practice.test.ts` — 7 testova (445 practice pitanja i njihov schema/kanonski odgovori; 4 seed-a × 89 lekcija × 10 = 3.560 pitanja kroz `buildSrednjaPracticeQuestions`, dedupe, distraktori, determinizam; 88 dupliranih Gradivo planova + 4 seed-a × 88 × 10 = 3.520 pitanja kroz `generateGradivoPracticeQuiz`; storage izolacija, sanitizacija, backward compatibility, dashboard ignorisanje practice-a). Ukupno **81 test u 10 fajlova**. Postojeći teški testovi (`engine.test.ts` 60 seed-ova, `gradivo-quiz.test.ts` 60 seed-ova) dobili su eksplicitan `30_000` timeout jer su na sporijem okruženju prelazili podrazumevanih 5 s (pokrivenost nepromenjena).
- **Browser QA:** Playwright privremeno (`npm install --no-save --package-lock=false playwright`, `npm prune` pre commita) — responsive sweep 1440 / 1024 / 768 / 390 / 320 za `/`, `/ucenje`, `/ucenje/srednja-skola/1`, izabranu srednjoškolsku lekciju sa dijagramom i `/gradivo/8/lopta`, `/gradivo/5/uglovi` bez overflow-a i grešaka u konzoli; srednja vežba ceo tok (10 pitanja, „Pomoć: prvi korak“ → „Prikaži ceo postupak“, feedback koraci, rezultat x/10, „Pregled postupaka“ sa 10 `<details>`, oznaka „uz pomoć“, upis u `practice`, `quiz` netaknut, `suma.progress.v1` nepromenjen, reload prikazuje najbolji skor vežbe, dashboard 0/177); Gradivo kviz sa celim postupkom (5 pitanja, review, upis u `quiz`, `practice` netaknut); Gradivo vežba (10 pitanja, prvi korak, „Nova tura vežbe“ resetuje na 1/10); legacy store bez `practice`; 58 screenshotova dijagrama (svi tipovi) + mobilni dijagram/vežba/postupak. Vizuelnim pregledom uhvaćen i popravljen bug da su se tela (solid/solid-net/solid-section) rutirala u geometry renderer i bila prazna; dodat test da SVG telo mora imati primitive. Popravljena i preklapanja labela (kvadratna funkcija/log grafik/uglovi/trig trougao), centriran „+“ u matrici, formula van kružnice.
- **Build:** **246 statičkih stranica** (bez novih ruta; iste 94 nove iz H2).

### 1.7 Faza H3 — prijemni modul za FTN i PMF (završeno)

- **Zahtev:** „Ajde odradi i taj prijemni modul“ — H3 treba da bude pravi autorski sadržaj (ne placeholderi): prijemni zadaci sa postupcima, simulacije pod vremenom, analiza grešaka, dinamički plan ponavljanja i veza sa `/ucenje` hubom i lekcijama; Stage 3 na `/ucenje` prelazi iz „U pripremi“ u „Dostupno“.
- **Sadržaj:** `src/lib/prijemni/types.ts` (tipovi oblasti/zadataka/simulacija/smera) i `src/lib/prijemni/content.ts` — **5 tematskih oblasti × 8 = 40 prijemnih zadataka** (`alg-1…8`, `geo-1…8`, `ana-1…8`, `ver-1…8`, `kom-1…8`) i **3 simulacije** (`sim-ftn` — FTN profil, 20 min / 10 zadataka; `sim-pmf` — PMF profil, 25 min / 10 zadataka; `sim-final` — FTN + PMF, 30 min / 12 zadataka; ukupno **32 slota**). Oblasti: **Algebra i funkcije**, **Trigonometrija i geometrija**, **Nizovi i analiza**, **Verovatnoća i kombinatorika**, **Kompleksni brojevi, konike i matrice**. Svaki zadatak ima srpski latinici prompt, naslov, težinu, kanonski odgovor (choice tačno 4 jedinstvene opcije sa odgovorom među njima; unos `integer`/`decimal`/`fraction` sa skraćenim razlomkom i imeniocem > 1), objašnjenje i ≥ 2 koraka; svaka oblast ima ≥ 2 unos-zadatka i ≥ 1 choice zadatak; simulacije koriste stvarne, jedinstvene id-jeve zadataka i pokrivaju svih 5 oblasti.
- **Logika i helperi:** `src/lib/prijemni/paths.ts` (`PRIJEMNI_BASE`, `PRIJEMNI_ERRORS_HREF`, `prijemniAreaHref`, `prijemniSimulationHref`), `index.ts` (brojači `PRIJEMNI_AREA_COUNT = 5`, `PRIJEMNI_TASK_COUNT = 40`, `PRIJEMNI_SIMULATION_COUNT = 3`, `PRIJEMNI_SIMULATION_SLOT_COUNT = 32`, lookup helperi i labele), `quiz.ts` (`buildPrijemniQuestions(tasks, seed)` → `Question[]` sa `id` = id zadatka, `templateId: "prijemni"`, deterministički meša opcije i čuva redosled zadataka), `storage.ts` (**`suma.prijemni.v1`** — `{ version: 1, topics, simulations, errors, history }`; `parsePrijemniStore` bezbedno sanitizuje nepouzdan JSON: ASCII id-jevi `/^[a-z0-9][a-z0-9-]*$/`, celobrojne granice, capovi mapa i istorije; `recordPrijemniAttempt` ažurira `best`/`attempts`/`lastScore`/`lastDurationSec`, beleži istoriju (cap 60) i greške — netačni i neodgovoreni zadaci ulaze/ponovo se otvaraju, a tačan odgovor na praćeni zadatak označava grešku kao rešenu; čiste akcije `resolvePrijemniError`, `removePrijemniError`, `clearPrijemniErrors`), `progress.ts` (`computePrijemniStats`, `buildRevisionPlan` — prioriteti: nerešene greške → slabe/srednje/neuradio oblasti → simulacije → maintenance plan kad je sve jako; `formatClock`, `formatDurationLabel`).
- **Rute (statičke, `dynamicParams = false`, meta + OG/Twitter + JSON-LD, sve u `sitemap.xml`):** `/ucenje/prijemni` (hero, živi dashboard, 5 oblasti, 3 simulacije, istorija pokušaja, dinamički plan, FTN/PMF smerovi), `/ucenje/prijemni/oblasti/[area]` (5 stranica), `/ucenje/prijemni/simulacije/[simulation]` (3 stranice), `/ucenje/prijemni/greske` (beležnik grešaka). **10 novih stranica** (246 → **256**).
- **UI komponente:** `src/components/prijemni-player.tsx` — `mode: "topic" | "simulation"`. Tema: bez tajmera, pre odgovora „Pomoć: prvi korak“ → „Prikaži ceo postupak“, posle svakog zadatka tačno/netačno + tačan odgovor + objašnjenje + koraci, na kraju „Pregled postupaka“ sa oznakom „uz pomoć“ za pitanja gde je korišćena pomoć. Simulacija: apsolutni deadline tajmer (mm:ss), nema pomoći/postupka/povratne informacije do kraja, odgovori se potvrđuju jedan po jedan i ne mogu da se menjaju, „Završi ranije“, automatsko predavanje na 0:00, neodgovoreni zadaci se računaju kao netačni; rezultat daje skor/procenat, vreme, najbolji skor, pregled po oblastima i pregled svih postupaka. `src/components/prijemni-overview.tsx` — async hydrate iz `suma.prijemni.v1`, napredak `X / 8` celina, prosek, greške, 5 kartica oblasti, 3 kartice simulacija, plan ponavljanja, istorija i CTA za beležnik; `src/components/prijemni-errors.tsx` — filter „Nerešene/Sve“, resolve/reopen/remove/clear-all, prikaz tačnog odgovora, objašnjenja i koraka.
- **Povezivanje:** `src/lib/ucenje/roadmap.ts` — Stage 3 `available` / „Dostupno“ + novi summary (40 zadataka, 3 simulacije, beležnik, plan); `/ucenje` Stage 3 sekcija sa živim CTA ka `/ucenje/prijemni`, 40 zadataka / 3 simulacije / beležnik / plan i description; `ucenje-dashboard.tsx` savršen krug vodi ka prijemnom; `sitemap.ts` dodaje 10 URL-ova; `site-footer.tsx` dodaje „Prijemni (FTN i PMF)“; srednja škola (overview i 4. razred) vodi direktno na `/ucenje/prijemni`.
- **Testovi:** `src/lib/prijemni/prijemni.test.ts` — 8 novih testova: 5 oblasti / 40 zadataka / 3 simulacije / 32 slota + jedinstveni id-jevi/slugovi, čist latinica sadržaj bez placeholdera i nebalansiranog `[[ ]]`, kanonski odgovori/opcije/koraci i ≥ 2 input + ≥ 1 choice po oblasti + spot-check odgovora; sastavljanje simulacija (realni jedinstveni zadaci, pokrivenost svih oblasti, input + choice); `buildPrijemniQuestions` kroz 10 seed-ova × 40 = 400 pitanja (determinizam, `assertValidQuestion`, `checkAnswer` za tačan i distraktore, `hasAnswerInput`/`sanitizeTypedAnswer`, varijacija redosleda opcija) + redosled simulacije; storage record/best/errors/history cap + auto-resolve + čiste akcije; `parsePrijemniStore` sanitizacija (ASCII id-jevi, granice, nevalidni unosi, cap istorije 100) + round-trip; formatiranje vremena; statistika i dinamički plan (prazno, slaba oblast + greške, jake oblasti → simulacije, sve jako → maintenance, slaba simulacija). `src/lib/ucenje/ucenje.test.ts` ažuriran: sve 3 faze `available`/„Dostupno“ + H3 summary brojke. Ukupno **89 testova u 11 fajlova**.
- **Browser QA:** Playwright privremeno (`npm install --no-save --package-lock=false playwright`, `npm prune --no-audit --no-fund` pre commita; `package.json`/`package-lock.json` netaknuti) — responsive sweep 1440 / 1024 / 768 / 390 / 320 za `/ucenje`, `/ucenje/prijemni`, 2 oblasti, 2 simulacije, `/greske` i srednjoškolsku lekciju sa svim sekcijama (bez overflow-a, bez grešaka u konzoli, bez starog „U pripremi“ teksta); popunjeni store (oblast + simulacija + 2 greške) na 390/320 za overview i beležnik; ceo tok tematske zbirke (8 zadataka: Q1 netačno sa „Pomoć: prvi korak“ → „Prikaži ceo postupak“, Q2 tačno uz pomoć, ostalo tačno → 7/8, 88%, pregled sa 8 `<details>`, „uz pomoć“ oznaka, tačan/pogrešan odgovor i koraci, upis u `suma.prijemni.v1`, sentinel `suma.gradivo.v1`/`suma.progress.v1` netaknuti); beležnik (1 greška → otvori → „Označi kao rešeno“ → „Prikaži sve greške“ → „Vrati u greške“); ponovni krug algebre 8/8 (best 8, greška automatski rešena, `wrongCount` ostaje 1, history 2) → beležnik prikazuje „Rešeno“ → uklonjeno; simulacija `sim-ftn` (tajmer se pomera, nema pomoći, Q1 tačno / Q2 netačno / Q3 tačno, „Završi ranije“ na Q4 → 2/10, 20%, pregled po oblastima, 10 `<details>`, 7 neodgovorenih, 8 grešaka u beležniku, upis `lastDurationSec`, history 3) → „Obriši sve greške“; auto-submit na isteku vremena kroz Playwright clock (20 min + 1,5 s → 1/10, 10%, poruka „Vreme je isteklo — simulacija je automatski predata“, `lastDurationSec = 1200`, 9 neodgovorenih grešaka); interaktivni 390/320 (tema sa otvorenim postupkom, simulacija sa tajmerom); H2.5 regresija (`#dijagram`, `#proveri`, `#vezba`, pokretanje vežbe od 10 pitanja). Svi tokovi prolaze bez grešaka u konzoli.
- **Build:** **256 statičkih stranica** (10 novih: `/ucenje/prijemni`, `/greske`, 5 oblasti, 3 simulacije).

### 1.8 Testovi i kvalitet

- **11 test fajlova / 89 testova** (`npm run check`):
  - `src/lib/engine/engine.test.ts` — 16 testova: šabloni, oracles za svih 102 šablona × 60 seed-ova (1.680 lekcija / 16.800 pitanja), koraci u detaljnim temama, answer checking, sesija.
  - `src/lib/methods.test.ts` — 2 testa: kompletnost svih 28 method brief-ova.
  - `src/lib/progress.test.ts` — 17 testova: streak, otključavanje 6 tema, legacy progres, merge, sanitizacija.
  - `src/lib/checkup.test.ts` — 12 testova: adapter grananje, root gap, zaključane preporuke.
  - `src/lib/gradivo/gradivo.test.ts` — 5 testova: 8 razreda / 88 lekcija, struktura svake lekcije, jedinstveni slugovi, validni practice linkovi, balansirani `[[a/b]]`, pokrivenost ključnih pojmova po razredima (iz programa), prev/next navigacija.
  - `src/lib/gradivo/quiz/gradivo-quiz.test.ts` — 9 testova: 88 planova × 5 pitanja, 249 šablona, 60 seed-ova × 88 lekcija × 5 pitanja (26.400 pitanja) + direktni šablon × format (oracles), dedupe, determinizam, potpisani razlomci/decimale, sanitizacija i najbolji skor u `suma.gradivo.v1`.
  - `src/lib/ucenje/ucenje.test.ts` — 5 testova: roadmap i statusi faza (sve 3 dostupne + H3 summary sa 40 prijemnih zadataka i 3 simulacije; 4 razreda, 19 modula, 89 lekcija, FTN/PMF smerovi, 5 koraka metoda), progress helperi kroz osnovnu i srednju (prazno/parcijalno/ponovljeno/savršeno, prelaz sa 88. osnovne na prvu srednjoškolsku lekciju, `attempts: 0`, najslabija lekcija, savršen krug), realni `buildUcenjeLevelMeta` (12 nivoa / 177 lekcija, 8+4 razreda, jedinstveni ključevi, `nextLesson` napreduje).
  - `src/lib/srednja/srednja.test.ts` — 5 testova: 4 razreda / 19 modula / 89 lekcija usklađenih sa roadmap-om; struktura svake lekcije (plain talk, why + 3 uses, 3+ pravila sa 2+ formulama, 2+ primera sa koracima, 2+ watch-outa, 3+ key points, latinica, bez placeholdera, balansirani `[[ ]]`); 445 kviz pitanja (5 po lekciji, ≥ 2 input + 1 choice, 4 jedinstvene opcije za choice, kanonski odgovori, ≥ 2 koraka); 25 seed-ova × 89 lekcija × 5 pitanja (11.125 pitanja) kroz `buildSrednjaQuizQuestions` (determinizam, mešanje, distraktori, `checkAnswer`, `hasAnswerInput`, `sanitizeTypedAnswer`); helperi/teme/prev-next navigacija i storage `s1/…`–`s4/…` (uz odbijanje `s0`/`s5`).
  - `src/lib/ucenje/practice.test.ts` — 7 testova: 445 dodatnih high-school practice pitanja (5 po lekciji, bez duplikata sa kvizom, ≥ 2 input + 1 choice, kanonski odgovori), 4 seed-a × 89 lekcija × 10 = 3.560 pitanja kroz `buildSrednjaPracticeQuestions`; sva 88 Gradivo plana dupliraju na 10 slotova bez mutacije + 4 seed-a × 88 × 10 = 3.520 pitanja kroz `generateGradivoPracticeQuiz` (determinizam, dedupe, distraktori); `practice` storage izolacija, sanitizacija, backward compatibility (stari store bez `practice`), dashboard ignorisanje practice aktivnosti.
  - `src/lib/diagrams/diagrams.test.ts` — 3 testa: `LESSON_DIAGRAMS` ključevi (140 lekcija: 62 Gradivo + 78 srednja, svi realni, 26 tipova, ≥ 4 po razredu 1–8, ≥ 12 po godini 1–4); čisti caption/note/parametri; render svih 140 dijagrama preko `renderToStaticMarkup` kao pristupačan `<svg role="img">` sa `<title>`, `<desc>`, viewBox, figcaption i stvarnim SVG telom (bez NaN/Infinity/undefined, bez praznih figura).
  - `src/lib/prijemni/prijemni.test.ts` — 8 testova: 5 oblasti / 40 zadataka / 3 simulacije / 32 slota sa jedinstvenim id-jevima i slugovima; čist latinica sadržaj, kanonski odgovori (choice: tačno 4 jedinstvene opcije; unos: ceo broj/decimala/skraćen razlomak), ≥ 2 koraka, ≥ 2 input + ≥ 1 choice po oblasti i spot-check odgovora; simulacije od realnih jedinstvenih zadataka koje pokrivaju svih 5 oblasti; `buildPrijemniQuestions` kroz 10 seed-ova × 40 = 400 pitanja (determinizam, validacija, tačan odgovor i distraktori, input helperi, varijacija redosleda opcija) + redosled simulacije; storage (`suma.prijemni.v1`): best/attempts, istorija cap 60, greške za netačne i neodgovorene, automatsko rešavanje tačnim odgovorom, čiste akcije resolve/remove/clear; sanitizacija nepouzdanog JSON-a (ASCII id-jevi, granice, cap istorije 100) + round-trip; formatiranje sata/trajanja; statistika i dinamički plan ponavljanja (prazno, greške + slaba oblast, jake oblasti → simulacije, sve jako → maintenance, slaba simulacija).
- **Ručno browser testirano** (Playwright se instalira privremeno i uklanja pre commita): desktop 1440, 1024, tablet 768, mobilni 390 i 320 — bez horizontalnog prelivanja i bez grešaka u konzoli, uključujući ceo tok Gradivo kviza, `/ucenje` dashboard (prazno / parcijalno / savršeno / najslabija lekcija), srednjoškolski tok (pregled → godina → lekcija → kviz → reload → dashboard), a u H2.5 i 10-pitanja vežbu, postupak pre/posle odgovora, pregled postupaka, legacy store i 58 screenshotova dijagrama; u H3 i ceo prijemni modul (tematska zbirka, beležnik, ponovni krug, rano završena simulacija i auto-submit kroz clock, izolacija store-a, popunjeni store na 390/320).
- **Build:** sve javne stranice su statički generisane (SSG): 28 lekcija kursa, 6 tema, 8 razreda Gradiva, 88 lekcija Gradiva, `/ucenje`, `/ucenje/srednja-skola` + 4 godine + 89 lekcija, `/ucenje/prijemni` + 5 oblasti + 3 simulacije + beležnik grešaka i ostale stranice (**256 statičkih stranica ukupno**).

### 1.9 Bitniji commitovi

| Commit | Šta je urađeno |
| --- | --- |
| `173764f` | scaffold projekta |
| `143527f` | question engine i progress model |
| `86814a2` | baza, auth i API |
| `2aca10a` | UI, stranice, sinhronizacija |
| `59f4f48` | 404 i SEO |
| `873da85` | v2: skill graf, check-up, Algebra bridge do limesa |
| `cfd0561` | v3: Decimals & percents, Pre-Algebra, Quadratics (6 tema / 28 lekcija / 102 šablona / 53 veštine) |
| `42ffd44`, `139b375` | security hardening + korekcije brojeva i headline-a (došlo sa remote-a) |
| `27674d2` | method briefings + rešenja korak po korak |
| `7bb5d02` | „In plain words“ + „Why you'll use it“ za sve lekcije |
| `b2c6131` | **Gradivo 1–8** (88 lekcija, 39 celina, srpski) |
| `a9c8444` | **Faza A — kviz „Proveri znanje“ za sve Gradivo lekcije:** 249 šablona, 88 planova po 5 pitanja, `GradivoQuiz` UI, `suma.gradivo.v1` storage, 9 novih testova (61 ukupno), docs |
| `ec99ba3` | **Faza H1 — „Generalno učenje“ hub `/ucenje`:** dashboard napretka iz `suma.gradivo.v1`, roadmap 3 faze / 4 razreda srednje škole (19 modula, 89 lekcija u planu), FTN i PMF smerovi, novi nav link „Učenje“ (lg breakpoint), 5 novih testova (66 ukupno), docs |
| `7a9d9ef` | **Faza H2 — kompletna srednja škola 1–4:** 4 razreda / 19 modula / 89 lekcija + 445 kviz pitanja (`src/lib/srednja/`), rute `/ucenje/srednja-skola/[year]/[lesson]`, deljeni `QuizRunner` + `SrednjaQuiz`, `s1/…`–`s4/…` ključevi u `suma.gradivo.v1`, dashboard 12 nivoa / 177 lekcija, `/ucenje` hub sa živim linkovima, sitemap/footer/home, 5 novih testova (71 ukupno), docs |
| `6211e6c` | **Faza H2.5 — vežba, dijagrami i postupak:** 10-pitanja vežba po lekciji (`GradivoPractice` iz dupliranog plana + `SrednjaPractice` iz 5 novih pitanja po lekciji, 445 novih = 890 autorskih HS pitanja), `practice` mapa u `suma.gradivo.v1` (best/attempts odvojeni od kviza i dashboarda), faze pomoći „Pomoć: prvi korak“ → „Prikaži ceo postupak“ i „Pregled postupaka“ u `QuizRunner`, 140 dijagrama kroz 26 tipova (inline SVG, bez klijentskog JS-a) na `#dijagram` sekcijama, 10 novih testova (81 ukupno u 10 fajlova), docs |
| `H3_COMMIT` | **Faza H3 — prijemni modul za FTN i PMF:** 5 tematskih oblasti / 40 prijemnih zadataka sa postupcima, 3 simulacije pod vremenom (32 slota; countdown, bez pomoći, auto-submit, pregled po oblastima), beležnik grešaka (auto-upis, resolve/reopen/remove/clear), dinamički plan ponavljanja, `suma.prijemni.v1` odvojen store, 4 nove rute / 10 statičkih stranica (256 ukupno), Stage 3 „Dostupno“ na `/ucenje`, 8 novih testova (89 ukupno u 11 fajlova), docs |

---

## 2. Mapa koda (gde je šta)

```text
src/
  app/
    page.tsx                       Home (engleski) + Gradivo promo sekcija
    learn/                         Course map + lesson player ruta
    skills/                        Skill mapa
    checkup/                       Adaptivni check-up
    topics/                        Javne topic stranice
    ucenje/
      page.tsx                     Generalno učenje hub: dashboard napretka + živi roadmap (3 faze, srednja škola, FTN/PMF)
      srednja-skola/
        page.tsx                   Srednja škola: pregled 4 razreda (19 modula / 89 lekcija / 89 kvizova)
        [year]/page.tsx            Razred 1–4: moduli + kartice lekcija (27 / 22 / 22 / 18)
        [year]/[lesson]/page.tsx   Lekcija: tekst + dijagram + kviz + vežba (10) + prethodna/sledeća + bočna navigacija
      prijemni/
        page.tsx                   Prijemni hub: live napredak, 5 oblasti, 3 simulacije, plan ponavljanja, istorija
        oblasti/[area]/page.tsx    5 tematskih zbirki (8 prijemnih zadataka + PrijemniPlayer mode topic)
        simulacije/[simulation]/page.tsx 3 simulacije pod vremenom (PrijemniPlayer mode simulation, tajmer)
        greske/page.tsx            Beležnik grešaka (PrijemniErrors)
    gradivo/
      page.tsx                     Gradivo pregled (8 razreda)
      [grade]/page.tsx             Razred: celine + lekcije
      [grade]/[lesson]/page.tsx    Lekcija (najvažnija stranica Gradiva)
    account/, privacy/             Nalog i privatnost
    api/                           auth, sync, account
    sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx, icon.svg
    layout.tsx, globals.css        Metapodaci, fontovi, dizajn sistem
  components/
    lesson-player.tsx              Method briefing, pitanja, StepSolution, completion
    gradivo-text.tsx               [[a/b]] + MathText renderer za Gradivo
    quiz-runner.tsx                Zajednički klijentski kviz/vežba UI (mode quiz|practice): faze pomoći (prvi korak → ceo postupak), feedback, koraci, pregled postupaka, odvojeni best skor, async hydrate
    gradivo-quiz.tsx               Tanak 5-pitanja „Proveri znanje“ wrapper za Gradivo lekcije (generiše pitanja iz plana)
    gradivo-practice.tsx           Gradivo vežba: 10 pitanja iz dupliranog plana (novi brojevi svaki krug, mode practice)
    srednja-quiz.tsx               Tanak 5-pitanja „Proveri znanje“ wrapper za srednju školu (meša autorizovana pitanja i opcije)
    srednja-practice.tsx           Srednja vežba: 10 pitanja (5 kviz + 5 nova practice pitanja, mode practice)
    lesson-diagram.tsx             Server figure za dijagram: inline SVG role=img, title/desc, figcaption + formula note
    diagrams/                      SVG rendereri: geometry.tsx, graphs.tsx, solids.tsx, shared.tsx (bez klijentskog JS-a)
    ucenje-dashboard.tsx           Klijentski dashboard za /ucenje (čita suma.gradivo.v1: 12 nivoa / 177 lekcija, sledeći korak; practice ignoriše)
    prijemni-player.tsx            Prijemni plejer: tema (pomoć/prvi korak → ceo postupak, feedback, pregled) i simulacija (tajmer, bez pomoći, auto-submit)
    prijemni-overview.tsx          Klijentski dashboard za /ucenje/prijemni (čita suma.prijemni.v1, statistika, plan ponavljanja, istorija)
    prijemni-errors.tsx            Beležnik grešaka: filter nerešene/sve, resolve/reopen/remove/clear-all
    course-map.tsx, skill-map.tsx, checkup-player.tsx, topic-*.tsx
    site-header.tsx, site-footer.tsx, app-provider.tsx, account-panel.tsx
    math-text.tsx, fraction-bar.tsx, logo.tsx
  lib/
    courses.ts                     6 tema / 28 lekcija (plan od 10 pitanja po lekciji)
    skills.ts                      53 veštine, 8 grupa, preduslovi, root gaps
    methods.ts                     28 method brief-ova (plainTalk, why, uses, idea, steps, example, watchOut)
    checkup.ts                     Adaptivno stablo check-up-a
    progress.ts                    XP, streak, otključavanje, skill evidence, merge, sanitizacija
    gradivo/                       types.ts, grade1..8.ts, index.ts, gradivo.test.ts
      quiz/
        types.ts, helpers.ts       tipovi plana/šablona, numberQ/choiceQ/fractionQ/poolTemplate, srpski plural, hiljade
        templates/grade1..8.ts     249 šablona po razredima + index.ts registar
        plans.ts                   GRADIVO_QUIZ_PLANS: „razred/slug“ → 5 pitanja (88 lekcija)
        generator.ts               generateGradivoQuiz, buildGradivoPracticePlan (dupliranje 5→10), generateGradivoPracticeQuiz, dedupe, assertValidQuestion
        storage.ts                 suma.gradivo.v1: parse/sanitize + recordGradivoQuizResult + recordGradivoPracticeResult (quiz i practice odvojeno; best, attempts); ključevi "5/slug" i "s1/slug"…"s4/slug"
        gradivo-quiz.test.ts       9 testova: planovi, 60 seed-ova × 88 lekcija, oracles, storage
        testing/                   oracle.ts + verify-low/middle/high.ts (nezavisne provere šablona)
    srednja/                       Kompletna srednja škola 1–4 (srpski, latinica)
      types.ts                     SrednjaYear, SrednjaLesson (GradivoLesson + quiz), SrednjaQuizItem, SrednjaLessonContext
      year1.ts … year4.ts          27 / 22 / 22 / 18 lekcija + po 5 kviz pitanja po lekciji (ukupno 445 pitanja)
      index.ts                     SREDNJA_YEARS, SREDNJA_THEMES, ALL_SREDNJA_LESSONS, getSrednjaEntries/Context, href/quizKey helperi
      quiz.ts                      buildSrednjaQuizQuestions (5) i buildSrednjaPracticeQuestions (10; mešanje pitanja/opcija, canonical Question, bez uvlačenja teksta)
      practice/                    year1..4.ts (5 dodatnih pitanja po lekciji; 445 ukupno) + index.ts (SREDNJA_PRACTICE_BY_YEAR, getSrednjaPractice)
      srednja.test.ts              5 testova: roadmap usklađenost, struktura lekcija/kvizova, 25 seed-ova × 89 lekcija (11.125 pitanja), helperi/navigacija, storage
    diagrams/                      types.ts (26 tipova), lesson-map.ts (140 lekcija: 62 Gradivo + 78 srednja), diagrams.test.ts (3 testa, render svih 140 SVG)
    ucenje/                        roadmap.ts (3 faze, 4 razreda srednje škole, 19 modula / 89 lekcija, FTN/PMF smerovi, 5 koraka metoda)
      progress.ts                  computeUcenjeStats (12 nivoa: osnovna + srednja), QUIZ_MAX_SCORE = 5, lessonKey, UcenjeLevelMeta/Progress
      meta.ts                      buildUcenjeLevelMeta (lagani slug/title/quizKey/href za 8 + 4 nivoa, 177 lekcija; ne uvozi tekst u klijent)
      ucenje.test.ts               5 testova: roadmap, progress helperi kroz osnovnu i srednju (uklj. prelaz 88 → 89), realni meta (12 nivoa / 177 lekcija)
      practice.test.ts             7 testova: 445 HS practice pitanja + 4 seed-a × 89 × 10, Gradivo duplirani planovi + 4 seed-a × 88 × 10, storage izolacija/backward compatibility
    prijemni/                      Prijemni za FTN/PMF: types.ts, content.ts (5 oblasti × 8 = 40 zadataka, 3 simulacije / 32 slota), paths.ts, index.ts, quiz.ts (buildPrijemniQuestions), storage.ts (suma.prijemni.v1), progress.ts (stats + dinamički plan), prijemni.test.ts (8 testova)
    engine/
      types.ts, rng.ts, fractions.ts
      templates.ts                 102 šablona + registry (skillId)
      generator.ts                 planSlots, validacija (uklj. steps), generateLessonQuestions
      check-answer.ts              integer/signed/decimal/fraction/choice + sanitizeTypedAnswer
      session.ts                   queue, comeback (3), XP pravila
    db/, auth/, api-utils.ts, site.ts
docs/curriculum.md                 Mapa gradiva + prijemnog modula + status implementacije
README.md                          Opis projekta, podešavanje, deploy, testovi
sledeca-faza.md                    Ovaj dokument
drizzle/                           SQL migracije
next.config.ts                     Security headers itd.
```

### Dizajn sistem (brzi pregled)

- Boje u `globals.css` (`@theme`): `paper`, `cream`, `ink`, `cobalt`, `coral`, `sun`, `mint`, `lilac`, `rose` + `-soft` varijante.
- Klase: `hard`, `hard-sm`, `hard-lg` (border + offset senka), `eyebrow`, `eyebrow-dot`, `chip`, `btn btn-primary/secondary/sun/coral/sun`, `bg-grid`, `bg-grid-fine`, `bg-grid-light`, `animate-fade-up`, `animate-pop`, `frac`/`frac-num`/`frac-den`.
- Teme razreda Gradiva: `GRADIVO_THEMES` u `src/lib/gradivo/index.ts` (8 paleta). Teme srednje škole: `SREDNJA_THEMES` u `src/lib/srednja/index.ts` (4 palete: kobalt, ljubičasta, roze, tirkizna).
- Dijagrami: `LessonDiagram` (`src/components/lesson-diagram.tsx`) + `DiagramSpec` (`src/lib/diagrams/types.ts`) + mapa lekcija (`src/lib/diagrams/lesson-map.ts`); SVG paleta je u `src/components/diagrams/shared.tsx` (`C`, `TONES`), `viewBox="0 0 600 340"`. Ne dodavati klijentski JS u dijagrame; crtati inline SVG i čuvati `<title>`/`<desc>` + figcaption.
- Ikonice: `lucide-react`. Fontovi: `next/font` (Bricolage Grotesque, DM Sans, JetBrains Mono).

---

## 3. Konvencije i pravila

- **Jezik:** kod, UI kursa i komentari na engleskom; **Gradivo sadržaj na srpskom (latinica)** sa školskim terminima.
- **Matematika u Gradivu:** Unicode minus `−` (ne `-`), `×`, `÷`, `·`, `²`, `³`, `√`, `π`, `°`, `∈`, `∉`, `⊆`, `∪`, `∩`, `∖`, `⊥`, `∥`, `≤`, `≥`, `≠`; decimalni zarez (0,75); razlomci `[[a/b]]` za algebarske, obični `3/4` za numeričke.
- **`summary` u Gradivu** ne sme sadržati `[[` (koristi se u meta opisima; za čišćenje postoji `stripGradivoMarkup`).
- **Metode u kursu:** svaka lekcija u `courses.ts` mora imati unos u `methods.ts` (test to proverava). Svaki šablon u detaljnim temama mora imati `steps` (≥ 2 ne-prazna koraka).
- **Gradivo kviz:** 5 pitanja po lekciji; planovi u `src/lib/gradivo/quiz/plans.ts` (ključ `"razred/slug"`), šabloni u `templates/gradeN.ts`. Svaki šablon vraća `steps` (≥ 2 ne-prazna koraka) i `explanation`; `generateGradivoQuiz` odbija duplikate i validira kroz `assertValidQuestion`. Nov šablon mora biti u najmanje jednom planu (test traži da svaki registrovani šablon bude iskorišćen) i imati oracle: računski u `testing/verify-low.ts` / `verify-middle.ts` / `verify-high.ts`, a ručni fact pool u `FACT_POOLS` u `testing/oracle.ts`.
- **Gradivo i srednja kviz, vežba i progres:** rezultati idu isključivo u `suma.gradivo.v1` (`{ version: 1, read: [], quiz: { "razred/slug": { best, attempts }, "s1/slug": { best, attempts } }, practice: { ... } }`); ne dirati `suma.progress.v1`, XP, skill graf, otključavanje ni sync. `quiz` čuva 5-pitanja provere (`best` 0–5) i jedini ulazi u `/ucenje` dashboard; `practice` čuva 10-pitanja vežbe (`best` 0–10) i potpuno je odvojen. `attempts` je broj završenih pokušaja; `read` je rezervisan za D1. `parseGradivoStore` bezbedno sanitizuje oba mapiranja i stari store bez `practice` dobija `practice: {}`. `isValidKey` u `storage.ts` prihvata `"1/slug"`–`"8/slug"` i `"s1/slug"`–`"s4/slug"` (ne `s0`, `s5`).
- **Unos odgovora u kvizu:** `sanitizeTypedAnswer` pretvara decimalni zarez u tačku i čuva vodeći minus za decimalne i negativne razlomke; `checkAnswer` za choice poredi tačan tekst opcije (zato su opcije jedinstvene, a `answer` je jedna od njih). Negativni decimalni odgovori i negativni razlomci koriste `inputMode: "text"` da telefonska tastatura ponudi minus.
- **Srednja škola (`src/lib/srednja/`):** `year1.ts` … `year4.ts` sadrže `SrednjaYear` (4 razreda, 19 modula, 89 lekcija) — svaka lekcija je `GradivoLesson` + `quiz: SrednjaQuizItem[]` (tačno 5 pitanja). Pitanja su ili choice (tačno 4 jedinstvene opcije, `answer` je jedna od njih, bez `kind`) ili unos (`kind: "integer" | "decimal" | "fraction"`, bez `options`, `answer` kanonski ASCII: `-5`, `0.75`, `-3/4`; razlomak skraćen i imenilac > 1); svako pitanje ima `explanation` i `steps` (≥ 2). Po lekciji mora biti najmanje 2 unos-pitanja i najmanje 1 choice pitanje. `practice/yearN.ts` daje po 5 dodatnih practice pitanja za svaku lekciju (isti schema; promptovi moraju biti jedinstveni u zbiru quiz + practice; po setu ≥ 2 input + ≥ 1 choice); `SrednjaLessonEntry.practice` se puni kroz `getSrednjaPractice`. `index.ts` daje `SREDNJA_YEARS`, `ALL_SREDNJA_LESSONS`, `SREDNJA_PRACTICE_BY_YEAR`, `SREDNJA_PRACTICE_ITEM_COUNT = 445`, `getSrednjaPractice`, `getSrednjaEntries`, `getSrednjaLessonContext`, `getSrednjaTheme`, `srednjaYearHref`, `srednjaLessonHref`, `srednjaQuizKey` (`s<year>/<slug>`). `quiz.ts` (`buildSrednjaQuizQuestions` za 5, `buildSrednjaPracticeQuestions` za 10) meša redosled pitanja i opcija na svaki pokušaj i ne uvozi tekst lekcija u klijentski bundle. Redosled modula i naslovi lekcija moraju ostati usklađeni sa `HIGH_SCHOOL_YEARS` u `roadmap.ts` (test to proverava); nova lekcija = unos u `yearN.ts`, unos u `practice/yearN.ts` (5 pitanja), ažuriranje `roadmap.ts` ako se menja plan, testovi, i automatski rute/sitemap/dashboard.
- **QuizRunner — pomoć, pregled i modovi:** `QuizRunner` je zajednički za `mode="quiz"` (5 pitanja, `store.quiz`) i `mode="practice"` (10 pitanja, `store.practice`). Pre odgovora „Pomoć: prvi korak“ otkriva samo `steps[0]`, a „Prikaži ceo postupak“ sve korake; posle odgovora feedback prikazuje objašnjenje + „Korak po korak“; nakon zadnjeg pitanja „Pregled postupaka“ renderuje `<details>` za svako pitanje (tačno/netačno, „uz pomoć“, tačan odgovor, pogrešan odgovor, objašnjenje, svi koraci). Ne uvoditi kaznu u bodovanju zbog otvorene pomoći — samo oznaka „uz pomoć“. Input/help ID-jevi moraju ostati razdvojeni po modu (`gradivo-quiz-*` u quiz modu, `practice-quiz-*` u practice modu) jer su oba runnera na istoj stranici lekcije.
- **Dijagrami:** nova mapa u `src/lib/diagrams/lesson-map.ts` (`LESSON_DIAGRAMS`, ključevi `g<grade>/<slug>` za Gradivo i `s<year>/<slug>` = quizKey za srednju). `DiagramSpec` (`src/lib/diagrams/types.ts`) je diskriminisana unija 26 tipova; `GEOMETRY_DIAGRAM_KINDS` sadrži samo geometry renderer (tela i mreže idu u `renderSolidDiagram`, grafovi u `renderGraphDiagram` — vidi `src/components/lesson-diagram.tsx`). Ne dodavati spec koji nema renderer; test `diagrams.test.ts` renderuje svih 140 preko `renderToStaticMarkup` i zahteva `<svg role="img">`, `<title>`, `<desc>`, viewBox, caption i stvarno SVG telo bez `NaN`/`Infinity`/`undefined`. Caption/note ne smeju sadržati ćirilicu, placeholdere ni nebalansiran `[[ ]]`; `clipPath` ID-jevi su lokalni po figuri (jedan dijagram po lekciji).
- **Generalno učenje (`/ucenje`):** roadmap je u `src/lib/ucenje/roadmap.ts` (3 faze: sve tri dostupne — osnovna, srednja i prijemni; 4 razreda srednje škole, 19 modula, 89 lekcija; FTN/PMF smerovi; 5 koraka metoda). Progress helperi su u `progress.ts` (`computeUcenjeStats` nad 12 nivoa — 8 razreda osnovne + 4 razreda srednje, `QUIZ_MAX_SCORE = 5`, `lessonKey`, `UcenjeLevelMeta`/`UcenjeLevelProgress`), lagana meta u `meta.ts` (`buildUcenjeLevelMeta` vraća slug/title/quizKey/href za 177 lekcija; ne uvlači tekst lekcija u klijentski bundle). `/ucenje` je statička stranica, a dashboard klijentski čita `suma.gradivo.v1` kroz async hydrate i ne dira `suma.progress.v1`. „Završen kviz“ znači `attempts > 0`; `nextLesson` je prva lekcija u redosledu (osnovna 1–8, pa srednja 1–4) bez završenog kviza; `weakestLesson` je završena lekcija sa najnižim `best < 5`. Kad se menja roadmap: ažurirati `roadmap.ts`, `ucenje.test.ts` i `srednja.test.ts`, brojke u sekciji 6 i dokumentaciju.
- **Prijemni (`src/lib/prijemni/`):** sadržaj u `content.ts` — 5 oblasti × 8 = 40 zadataka i 3 simulacije (32 slota), svaki zadatak sa kanonskim odgovorom (choice: 4 jedinstvene opcije sa odgovorom među njima; unos: `integer`/`decimal`/`fraction`, skraćen razlomak, imenilac > 1), objašnjenjem i ≥ 2 koraka, latinica bez ćirilice/placeholdera/nebalansiranog `[[ ]]`; svaka oblast ≥ 2 input + ≥ 1 choice. `storage.ts` koristi isključivo **`suma.prijemni.v1`** (`{ version: 1, topics, simulations, errors, history }`; istorija cap 60, `parsePrijemniStore` sanitizuje JSON, ASCII id-jevi `/^[a-z0-9][a-z0-9-]*$/`), ne dira `suma.gradivo.v1` ni `suma.progress.v1`. `recordPrijemniAttempt` beleži best/attempts i greške (netačni + neodgovoreni ulaze/otvaraju se, tačan odgovor na praćeni zadatak rešava grešku, ne broji novu grešku). `PrijemniPlayer` ima dva moda: `topic` (bez tajmera, pomoć prvi korak → ceo postupak, feedback + koraci, pregled sa „uz pomoć“) i `simulation` (apsolutni deadline tajmer, bez pomoći/postupka/feedbacka do kraja, odgovori zaključani, „Završi ranije“, auto-submit na 0:00, neodgovoreni = netačni, pregled po oblastima + svi postupci). `buildPrijemniQuestions` čuva redosled zadataka, meša opcije po seed-u, `id` = id zadatka, `templateId: "prijemni"`. Rute `/ucenje/prijemni`, `/oblasti/[area]` (5), `/simulacije/[simulation]` (3), `/greske` su statičke (`dynamicParams = false`, `generateStaticParams`) i u sitemap-u; dodavanje zadatka/simulacije = unos u `content.ts` + testovi (brojači `PRIJEMNI_*` dolaze iz content-a) i sitemap automatski pokriva oblasti/simulacije.
- **Header breakpoint:** desktop navigacija (6 linkova: Course map, Učenje, Gradivo, Skill map, Check-up, Topics) i account ikonica se prikazuju od `lg` (1024px); ispod toga je hamburger meni („Generalno učenje“). Ne vraćati na `md` bez provere da se navigacija ne preklapa sa account ikonom na 768–1023px.
- **Unlock:** teme/lekcije se otključavaju po redu; `progress.ts` čuva `started` mapu da stare započete teme ostanu otvorene.
- **Next.js 16:** pročitati `node_modules/next/dist/docs/` pre većih izmena; `AGENTS.md` blok na vrhu se ne uklanja ručno (regeneriše ga `next dev`).
- **Dinamičke rute:** `export const dynamicParams = false` + `generateStaticParams` za sve postojeće slugove (nepostojeće → pravi 404). Srednja škola ima `generateStaticParams` i u `[year]` (1–4) i u `[year]/[lesson]` (89 lekcija); `notFound()` za nepoznat razred/slug.
- **React Compiler / ESLint:** u `LessonPlayer`-u su namerno obične funkcije + `submitRef` umesto `useCallback` (ručna memoizacija je obarala `react-hooks/preserve-manual-memoization`). Ne vraćati `useCallback` bez provere `npm run check`. Isto važi i za `QuizRunner` (zajednički kviz UI za Gradivo i srednju školu); localStorage se u njemu učitava kroz async `hydrate` posle `await Promise.resolve()` (pravilo `react-hooks/set-state-in-effect`), ne sinhronim `setState` u efektu.
- **Playwright:** nije u `package.json`. Po potrebi `npm install --no-save --package-lock=false playwright` + `node_modules\.bin\playwright.cmd install chromium` (Chromium je keširan), pa **`npm prune --no-audit --no-fund` pre commita** i proveri da `package.json`/`package-lock.json` nisu dirani.
- **Pre commita:** `npm run check` + `npm run build` + kratka browser provera (desktop + 320/390 mobilni).
- **Push:** `git push origin main`. Ako remote ima nove commitove → `git pull --rebase origin main`, reši konflikte, ponovo testiraj, push.

---

## 4. Sledeća faza — šta treba uraditi

> **Faza A, Faza H1, Faza H2, Faza H2.5 i Faza H3 su završene (17. 12. 2026).** Cela osnovna i cela srednja škola su dostupne (177 lekcija, 177 kvizova i 177 vežbi od 10 pitanja, 140 lekcija sa dijagramima, postupak pre/posle odgovora i pregled postupaka), a prijemni modul je kompletan (5 oblasti, 40 zadataka, 3 simulacije pod vremenom, beležnik grešaka, dinamički plan ponavljanja i svoj `suma.prijemni.v1`). Glavni sledeći prioritet je **Faza H4 — dijagnostika predznanja**, pa H5 (mastery kroz sve faze). Uz to su Faza B (lektura, pojmovnik, štampa, OG) i F1 (GitHub Actions CI) i dalje otvorene; faze raditi jednu po jednu i posle svake ažurirati ovaj dokument.

### Faza A — Interaktivne vežbe za Gradivo 1–8 ✅ (završeno 17. 12. 2026)

**Završeno:** svaka od 88 Gradivo lekcija sada ima kviz „Proveri znanje“ sa 5 pitanja na dnu lekcije (Model 1). Ispod je originalni plan sa čekiranim stavkama i kratkim izveštajem (detalji u sekciji 1.3).

**Prvo odlučiti model (A1):**
- [x] **A1. Izabran Model 1 — „Proveri znanje“ kviz unutar Gradivo lekcije.** Na dnu svake lekcije je sekcija `#proveri` sa 5 pitanja (dugme „Počni proveru“ / „Ponovi proveru“), bez uticaja na XP, streak ili skill graf i bez diranja kursa. Rezultat: najbolji skor i broj pokušaja u `localStorage` ključu `suma.gradivo.v1`; „Ponovi proveru“ generiše nova pitanja sa novim brojevima. Postojeći kurs (28 lekcija / 102 šablona / 53 veštine) je netaknut.

**Šabloni pitanja po oblastima (A2):** predlog šta generisati (svaki šablon = builder u `templates.ts` + oracle u testu):

| Oblast (razredi) | Predloženi šabloni |
| --- | --- |
| Skupovi (1, 5) | pripadnost elementa (`∈/∉` iz ponuđenih), podskup (da/ne), unija/presek/razlika za dva data skupa (4 ponuđena), broj elemenata unije (uključivanje–isključivanje) |
| Brojevi i računanje (1–4) | poređenje brojeva (`<, >, =`), redni brojevi, sabiranje/oduzimanje do 20/100/1000 sa prelazom, množenje/deljenje do 100, deljenje sa ostatkom (količnik + ostatak), zaokruživanje na deseticu/stotinu, rimski brojevi (oba smera), pismeno sabiranje/oduzimanje/množenje/deljenje (numerički odgovor) |
| Mere i jedinice (1–4) | pretvaranje dužine (m/dm/cm/mm/km), mase (kg/g), zapremine (l/dl/ml), vremena (h/min/s/dan), novac (din/para), računanje kusura, čitanje sata („3:20 → koliko minuta do 4:00“) |
| Razlomci i decimale (2–6) | polovina/četvrtina/desetina od broja, deo od broja (3/4 od 20), poređenje razlomaka (jednaki imenioci/broioci), proširivanje/skraćivanje, sabiranje/oduzimanje/množenje/deljenje razlomaka (uključujući negativne u 6. razredu), decimalne operacije, pretvaranje razlomak ↔ decimala ↔ procenat, poređenje decimala |
| Deljivost (5) | deljivost po pravilima (2,3,4,5,9,10,25), prost/složen, rastavljanje na proste činioce (proizvod), NZD, NZS, stepeni (aⁿ) |
| Geometrija 1–5 | vrste uglova (oštar/prav/tup), zbir uglova trougla/četvorougla/mnogougla, broj dijagonala, obim trougla/kvadrata/pravougaonika, površina pravougaonika/kvadrata/paralelograma/trougla/trapeza/deltoida, zapremina kocke/kvadra, pretvaranje jedinica za površinu/zapreminu, poluprečnik/prečnik kruga, obim i površina kruga, luk i isečak, uglovi pravilnog mnogougla, Pitagorina teorema (hipotenuza/kateta), rastojanje dve tačke, Euklidovi stavovi |
| Algebra (6–8) | sabiranje/oduzimanje celih brojeva, množenje/deljenje celih brojeva, apsolutna vrednost, poređenje celih brojeva, linearne jednačine (1–2 koraka, sa zagradama, sa razlomcima), nejednačine + interval, |x| = a, linearna funkcija (nula, vrednost, znak, nagib iz dve tačke), sistemi jednačina (zamena / suprotni koeficijenti), polinomi (sabiranje, množenje, (a ± b)², a² − b²), faktorisanje (GCF, monic, razlika kvadrata, grupisanje) |
| Sličnost i stereometrija (8) | koeficijent sličnosti (stranica/obim/površina), Talesova proporcija, površina i zapremina prizme/piramide/valjka/kupe/lopte, izvodnica kupe, apotema piramide, osni presek |
| Funkcije i podaci (7–8) | direktna proporcionalnost (y = kx), obrnuta (y = k/x), procenti (p% od x, popust, kamata), aritmetička sredina, medijana, mod, verovatnoća (kockica/kuglice) |

- [x] **A2.1** Definisani tipovi i pomoćne funkcije u `src/lib/gradivo/quiz/`: `types.ts` (`GradivoQuizPlan`, `GradivoQuizTemplate`, `GradivoPoolItem`), `helpers.ts` (`numberQ`, `choiceQ`, `fixedChoiceQ`, `fractionQ`, `poolTemplate`, `quizTemplate`, srpski plural, hiljade, decimalni zapis), `generator.ts`, `storage.ts`. Za pitanja se reuse-uje isti `Question` tip, `checkAnswer`, `hasAnswerInput`, `sanitizeTypedAnswer` i `assertValidQuestion`.
- [x] **A2.2** Šabloni po razredima: **249 šablona** u `src/lib/gradivo/quiz/templates/grade1.ts` … `grade8.ts` (166 podržava i `input` i `choice`, 83 choice-only — fact pool-ovi i simbolički odgovori). Svih 88 lekcija pokriveno planovima; nezavisni oracles su u `testing/oracle.ts` + `verify-low.ts` / `verify-middle.ts` / `verify-high.ts` (računski šabloni kroz 60 seed-ova i sve formate), a ručni fact pool-ovi (`FACT_POOLS`) imaju strukturne provere.
- [x] **A2.3** Svi šabloni vraćaju `steps` (≥ 2 ne-prazna koraka) i kratko `explanation` — isti princip kao detaljne teme u kursu. Generator odbija šablon bez ≥ 2 koraka, a test to proverava za svaki šablon i format.

**Ostalo u Fazi A:**
- [x] **A3. Povezivanje sa Gradivo lekcijama:** mapa `GRADIVO_QUIZ_PLANS` u `src/lib/gradivo/quiz/plans.ts` (`"razred/slug"` → plan, tačno 5 pitanja po lekciji, 88 unosa) umesto polja u `GradivoLesson`; generator `generateGradivoQuiz(plan, seed, lessonKey)` (bez ponavljanja pitanja); komponenta `GradivoQuiz` na dnu lekcije u sekciji `#proveri`, plus jump chip „Proveri znanje“ u hero-u i broj pitanja u naslovu sekcije.
- [x] **A4. UI/UX kviza:** sekcija „Proveri znanje“ na kraju lekcije (`#proveri` + jump chip); pitanja kao u kursu — opcije (tastatura 1–4, Enter) ili unos (ceo broj, negativan broj, razlomak, decimala); feedback „Tačno! / Nije tačno.“ sa tačnim odgovorom, objašnjenjem i numerisanim koracima „Korak po korak“; rezultat `x / 5` sa „Ponovi proveru“ i „Vrati se na pravila“; najbolji skor i broj pokušaja u `localStorage` (`suma.gradivo.v1`), bez uticaja na XP. Browser QA prošao na 1440, 768, 390 i 320 (uključujući ceo tok kviza, reload i ponavljanje).
- [ ] **A5. Skill graf (nije rađeno — Model 1):** kviz za sada ne hrani skill graf niti mastery; `/skills` i dalje ima 53 veštine kursa. Ako kasnije treba mastery iz Gradiva, dodati veštine za geometriju, skupove, deljivost, stereometriju itd. i povezati rezultate kviza sa `SKILLS`, testovima i `/skills`.
- [x] **A6. Testovi:** `src/lib/gradivo/quiz/gradivo-quiz.test.ts` — 9 novih testova (ukupno 61 u 6 fajlova): svih 88 planova (zbir = 5, svi šabloni postoje i podržavaju format, svaki registrovani šablon je iskorišćen), svi šabloni × formati × 60 seed-ova + 88 lekcija × 60 seed-ova × 5 pitanja (26.400 pitanja) kroz nezavisne oracles (računski) i strukturne provere (fact pool-ovi), dedupe, determinizam, potpisani razlomci/decimale, sanitizacija i upis najboljeg skora.
- [x] **A7. Ažurirani brojevi i copy:** `README.md`, `docs/curriculum.md`, ovaj dokument i copy na `/gradivo` (hero lista „06 Proveri znanje (kviz)“, intro i CTA). Brojevi kursa (6 tema / 28 lekcija / 102 šablona / 53 veštine) se nisu menjali; novi brojevi kviza: 249 šablona, 88 planova, 5 pitanja po lekciji, 61 test / 6 fajlova.

### Faza B — Gradivo: sadržaj, vizuali i prevod

- [ ] **B1. Stručna lektura svih 88 lekcija:** proveriti tačnost formula i brojeva (naročito 5–8. razred: NZD/NZS, uglovi, površine, Pitagora, polinomi, kupa/valjak/lopta), pravopis i doslednost terminologije. Uvesti test da nema ćiriličnih slova u latinici (jedan slučaj „Sabiramo“ je već bio ispravljen).
- [x] **B2. SVG dijagrami za geometriju — urađeno kroz H2.5:** `LessonDiagram` + 26 tipova dijagrama u `src/lib/diagrams/` i `src/components/diagrams/`; 62 Gradivo lekcija ima dijagram (linije, uglovi, trouglovi svih varijanti, krug, pravilni mnogougao, četvorouglovi, sličnost/Euklid, kocka/kvadar/prizma/piramida/valjak/kupa/lopta, mreže i preseci), plus brojevne prave, Venn, terazije, trake razlomaka, grafike, statistika i matrice. Preostaje eventualno dodavanje novih varijanti (npr. mreže kocke/piramide na više Gradivo lekcija) po istom obrascu.
- [ ] **B3. „Proveri se“ mini-pitanja** (ako se ne radi puna Faza A): 1–3 brza pitanja po lekciji sa odgovorom na klik (bez bodovanja).
- [ ] **B4. Pojmovnik / indeks pojmova** (`/gradivo/pojmovnik`) — abecedni spisak termina sa kratkim definicijama i linkovima na lekcije.
- [ ] **B5. Prevod na engleski / i18n:** struktura podataka je spremna za drugi jezik (jedan fajl po razredu); ako treba, dodati `gradivo/en/` ili `lang` polje i prekidač jezika.
- [ ] **B6. Štampa / PDF izgled** za lekciju (CSS `@media print`), korisno za roditelje i nastavnike.
- [ ] **B7. Srpski OG image za `/gradivo`** (trenutni `/opengraph-image` je na engleskom i deli se za sve stranice; može zaseban `opengraph-image.tsx` u `/gradivo`).

### Faza C — Check-up i skill mapa

- [ ] **C1.** Proširiti `/checkup` granama za Pre-Algebra i Quadratics: npr. „reši kvadratnu jednačinu“ → ako padne, proveri faktorisanje / dopunjavanje do kvadrata / diskriminantu; „reši linearnu jednačinu“ → proveri izraze i operacije sa celim brojevima; „saberi razlomke različitih imenilaca“ → proveri NZS i ekvivalentne razlomke.
- [ ] **C2.** Ažurirati `checkup.ts`, `checkup.test.ts` (novi putevi, root gaps, limit 4–12 pitanja) i tekst na `/checkup` i u `methods.ts`/README.
- [ ] **C3.** Omogućiti da check-up preporuke vode u Gradivo lekciju (pored vežbe u kursu) kada je korisnik na srpskom / kada lekcija postoji u Gradivu.

### Faza D — Napredak čitanja Gradiva i pretraga

- [ ] **D1. Beleženje pročitanih lekcija** u zasebnom localStorage ključu (npr. `suma.gradivo.v1`: `{ read: string[], quiz: Record<string, { best: number, attempts: number }> }`), bez diranja postojećeg `suma.progress.v1` (ili sa pažljivim proširenjem + sanitizacijom i sync-om ako treba).
- [ ] **D2. Na `/gradivo` i `/gradivo/[grade]`** prikazati „pročitano“ / „vežbano“ i napredak po razredu.
- [ ] **D3. Pretraga gradiva** (klijentska, po naslovu i ključnim pojmovima; npr. command palette ili obično polje na `/gradivo`). Može biti statički indeks napravljen pri buildu.
- [ ] **D4.** „Nastavi gde si stao“ kartica na `/gradivo` (poslednja otvorena lekcija).

### Faza E — Deploy i produkcija

- [ ] **E1. Vercel + Neon/Supabase:** import repoa, env promenljive (`DATABASE_URL`, `NEXT_PUBLIC_SITE_URL`), `npm run db:migrate` nad produkcionom bazom, deploy.
- [ ] **E2. Provera na produkciji:** registracija, login, sync iz dva browsera, brisanje naloga, rate limit, security headers (postoje u `next.config.ts`).
- [ ] **E3. Domena** (opciono) i `NEXT_PUBLIC_SITE_URL`; proveriti canonical, OG slike, sitemap i robots na produkcionoj domeni.
- [ ] **E4. Analitika / praćenje grešaka** (opciono, uz privatnost: npr. Vercel Analytics ili ništa; trenutno nema analitike).
- [ ] **E5. Backup baze** (Neon/Supabase rade automatski; proveriti).

### Faza F — Kvalitet, CI i automatizacija

- [ ] **F1. GitHub Actions CI:** `.github/workflows/ci.yml` — `npm ci`, `npm run check`, `npm run build` na Node 22/24 za svaki push/PR. (Baza nije potrebna za build.)
- [ ] **F2. Playwright E2E (opciono ali korisno):** dodati kao devDependency i par scenarija (home → lekcija → tačan odgovor → completion; Gradivo pregled → razred → lekcija; check-up tok; 320px overflow). Ako se ne želi stalna zavisnost, držati skripte u `e2e/` i dokumentovati.
- [ ] **F3. Provera sadržaja:** skript koji validira sve Gradivo lekcije (već postoji u testovima) + eventualno proverava da nema ćiriličnih slova u latinici i da nema `[[` u `summary`.
- [ ] **F4. Accessibility audit:** kontrast, fokus, aria oznake na novim stranicama (Gradivo, kviz), keyboard navigacija.
- [ ] **F5. Performanse:** veličina bundle-a za Gradivo stranice (trenutno je sve statički HTML, dobro je); proveriti da liste lekcija ne uvoze nepotrebne klijentske komponente.

### Faza G — Kasnije ideje (van trenutnog obima)

- [ ] Lokalizacija celog UI-a na srpski (trenutno engleski UI + srpsko Gradivo).
- [ ] Srednja škola / trigonometrija / izvodi / kompleksni brojevi — **prebačeno u Fazu H (H2)**.
- [ ] Gradivo za druge predmete? (nije u planu).
- [ ] PWA / offline režim (service worker).
- [ ] Roditeljski/nastavnički prikaz napretka, izvoz podataka.
- [ ] Različiti profili na istom uređaju.

### Faza H — Generalno učenje: srednja škola i prijemni (glavni prioritet)

> Cilj vlasnika: posle Sume lako upisati bilo koji faks — prirodno-matematički (PMF) ili FTN — tj. ekstremno predznanje iz matematike. **H1, H2, H2.5 i H3 su urađeni:** osnovna škola (88 lekcija) i cela srednja škola (89 lekcija, 4 razreda, 19 modula) su dostupne, sa kvizovima, vežbama od 10 pitanja, dijagramima (140 lekcija) i progresom, a prijemni modul (5 oblasti / 40 zadataka, 3 simulacije, beležnik grešaka, plan ponavljanja) je dostupan na `/ucenje/prijemni`. Sledeći je **H4 (dijagnostika predznanja)**, pa H5 (mastery).

- [x] **H1. Hub „Generalno učenje“ (`/ucenje`) i dashboard napretka** — urađeno (detalji u 1.4): 3 faze, 8 razreda osnovne sa progresom iz `suma.gradivo.v1` i sledećim korakom, FTN/PMF smerovi, 5 koraka metoda, navigacija „Učenje“ + `lg` breakpoint.
- [x] **H2. Srednja škola 1–4 — sadržaj, kvizovi i progres** — urađeno (detalji u 1.5): kompletne 4 godine u `src/lib/srednja/year1.ts` … `year4.ts` (27 + 22 + 22 + 18 = 89 lekcija, 19 modula) po istom Gradivo formatu, svaka sa 5 autorizovanih kviz pitanja (445 pitanja: choice + numerički unos, objašnjenja i ≥ 2 koraka), rute `/ucenje/srednja-skola`, `/ucenje/srednja-skola/[year]`, `/ucenje/srednja-skola/[year]/[lesson]`, deljeni `QuizRunner` + `SrednjaQuiz`, storage ključevi `s1/…`–`s4/…` u `suma.gradivo.v1`, dashboard `/ucenje` proširen na 12 nivoa / 177 lekcija (prelaz osnovna → srednja, najslabija lekcija, savršen krug), `/ucenje` hub i sitemap/footer/home copy ažurirani. Testovi: 5 novih u `src/lib/srednja/srednja.test.ts` + prepravljen `ucenje.test.ts` (ukupno 71 test u 8 fajlova).
- [x] **H2.5. Više vežbanja (10 pitanja po lekciji), dijagrami i postupak** — urađeno (detalji u 1.6): Gradivo vežba iz dupliranog plana (novi brojevi svaki krug), srednja vežba od 5 novih pitanja po lekciji (445 novih = 890 autorskih HS pitanja ukupno sa kvizovima), `practice` mapa u `suma.gradivo.v1` odvojena od kviza i dashboarda, `QuizRunner` faze pomoći (prvi korak → ceo postupak) + „Pregled postupaka“ na kraju, 140 dijagrama kroz 26 tipova (inline SVG bez klijentskog JS-a) na `#dijagram` sekcijama; 10 novih testova (81 ukupno u 10 fajlova).
- [x] **H3. Prijemni modul za FTN i PMF** — urađeno (detalji u 1.7): 5 tematskih oblasti × 8 = 40 prijemnih zadataka sa kanonskim odgovorima, objašnjenjima i postupcima; 3 simulacije pod vremenom (FTN 20 min / 10 zadataka, PMF 25 min / 10 zadataka, završna 30 min / 12 zadataka; 32 slota) sa countdown tajmerom, bez pomoći do kraja, auto-submitom i pregledom po oblastima; `suma.prijemni.v1` store (best/attempts, istorija, greške), beležnik grešaka sa resolve/reopen/remove/clear i automatskim rešavanjem tačnim odgovorom; dinamički plan ponavljanja; rute `/ucenje/prijemni`, `/ucenje/prijemni/oblasti/[area]`, `/ucenje/prijemni/simulacije/[simulation]`, `/ucenje/prijemni/greske`; Stage 3 „Dostupno“ na `/ucenje`; 8 novih testova (89 ukupno u 11 fajlova).
- [ ] **H4. Dijagnostika predznanja (sledeći glavni prioritet).** Kratak adaptivni ulazni test (po uzoru na `/checkup`) koji odredi odakle da se krene na `/ucenje` — za osnovnu i za srednju školu — i preporuči prve lekcije/kvizove; čuvati lokalno bez diranja `suma.progress.v1`, povezati sa dashboardom i pokriti testovima.
- [ ] **H5. Mastery i progres kroz sve faze.** Proširiti lokalni store i dashboard (završene lekcije, kvizovi, simulacije, tačnost po oblastima, vreme), eventualno sync sa nalogom uz očuvanje privatnosti.
- Napomena: H3 prijemni modul je završen i pokriven testovima (vidi 1.7); sadržaj se i dalje može širiti novim zadacima/oblastima u `src/lib/prijemni/content.ts` (testovi automatski proveravaju kanonske odgovore i ≥ 2 koraka). Srednja škola, dijagrami i prijemni su završeni; ostaju H4/H5, eventualna stručna lektura (B1) i dodatne varijante dijagrama.

---

## 5. Poznati problemi i zamke

1. **Brojke su hardkodovane na više mesta.** Promena broja tema/lekcija/šablona/veština/Gradivo lekcija zahteva izmene na svim mestima iz sekcije 6.
2. **`next dev` menja `AGENTS.md`** (dodaje nextjs-agent blok). Ne uklanjati ga ručno; commitovati sa izmenama.
3. **`LessonPlayer` i React Compiler:** korišćenje `useCallback` je izazivalo ESLint grešku `preserve-manual-memoization`; trenutno su `handleContinue`, `submit`, `handleSubmit` obične funkcije, a `submitRef` nosi najnoviji `submit` za keyboard handler. Ako menjaš ovaj deo, proveri lint.
4. **Automatsko skrolovanje do koraka:** `StepSolution` se skroluje iznad feedback trake; `main` ima `pb-[21rem] sm:pb-72` kada je feedback prikazan (traka je ~298px na mobilnom / ~236px na desktopu). Ako smanjiš padding, kartica koraka može ostati sakrivena ispod trake.
5. **Dužina naslova u Gradivo navigaciji:** grid sa prethodnom/sledećom lekcijom mora imati `grid-cols-1` i `min-w-0 flex-1` na tekstu, inače dug naslovi („...direktna proporcionalnost“) prave horizontalni overflow na 320px.
6. **`GradivoText` markup:** `[[a/b]]` ne sme sadržati `/` u brojiocu (regex je `[^\]/]+`); za složene izraze napiši ih kao obične numeričke razlomke (MathText će ih naslagati) ili pojednostavi. Test proverava balansiranost `[[` i `]]`.
7. **`MathText` globalno naslaže numeričke razlomke** (`3/4` → naslagano) u svim tekstovima gde se koristi, ali ne i u meta opisima — tamo koristi `stripGradivoMarkup` ili čist tekst.
8. **Dinamičke rute:** ako dodaš novu rutu sa parametrima, seti se `generateStaticParams` i `dynamicParams = false` (nepostojeći slugovi moraju dati pravi 404), kao i dodavanja u `sitemap.ts`.
9. **Playwright nije u zavisnostima.** Instaliraj privremeno i ukloni pre commita; nemoj slučajno commitovati `package.json`/`package-lock.json` sa Playwright-om.
10. **Remote može imati nove commitove** (jednom su stigli `42ffd44` i `139b375` dok smo radili). Ako `git push` bude odbijen: `git pull --rebase origin main`, reši konflikte (naročito `site.ts`, `page.tsx`), `npm run check`, `npm run build`, pa push.
11. **Lokalna baza sa stare mašine** (`.env.local` na portu 5433) **nije prenosiva** — na novom računaru ili podesi svoju bazu ili ostavi `DATABASE_URL` prazan.
12. **PowerShell konzola** ume da prikaže ne-ASCII znakove kao `?`/`�` u izlazu komandi; sami fajlovi su UTF-8. Za proveru koristi `read`/`node` sa UTF-8, ne vizuelni izlaz konzole.
13. **Veliki fajlovi sadržaja:** `grade5.ts`, `grade7.ts`, `grade8.ts`, `templates.ts` su veliki; izmene radi ciljano (`edit`) i posle svake veće izmene pokreni `npm run check`.
14. **Gradivo kviz — oracle pokrivenost:** svaki novi šablon mora biti u planu (test traži da svi registrovani šabloni budu iskorišćeni) i mora imati proveru: računski šabloni idu u `testing/verify-low.ts` / `verify-middle.ts` / `verify-high.ts` (po `templateId`), a ručni fact pool-ovi u `FACT_POOLS` u `testing/oracle.ts`. Ako šablon nije ni u jednom, test pada sa „No oracle verification logic for this template“.
15. **Gradivo kviz — unos odgovora:** `sanitizeTypedAnswer` pretvara `,` u `.` za decimale i čuva vodeći minus za decimalne i negativne razlomke; `checkAnswer` za choice poredi tačan tekst opcije, pa opcije moraju biti jedinstvene i `answer` mora biti jedna od njih. Negativni decimalni odgovori i negativni razlomci koriste `inputMode: "text"` da telefonska tastatura ponudi minus. `checkAnswer` decimalni zarez prihvata samo ako je već normalizovan u tačku (kroz `sanitizeTypedAnswer`).
16. **Kviz je klijentski:** `GradivoQuiz` uvozi registar od 249 šablona (kao što `LessonPlayer` uvozi 102 šablona kursa); stranice lekcija ostaju SSG (256 statičkih stranica ukupno). `SrednjaQuiz` ne uvozi tekstove lekcija — server mu šalje samo 5 pitanja te lekcije, a `quiz.ts` i `types.ts` su lagani. Rezultati se čuvaju samo lokalno (`suma.gradivo.v1`) i ne sinhronizuju se sa nalogom.
17. **`/ucenje` dashboard i `suma.gradivo.v1`:** klijentski dashboard (`ucenje-dashboard.tsx`) čita samo lokalni store kroz async hydrate (kao `QuizRunner`) i računa progres preko čistih helpera u `src/lib/ucenje/progress.ts` (`computeUcenjeStats`, `QUIZ_MAX_SCORE = 5`, `lessonKey`). Ne importovati generator/templates/Gradivo tekst u dashboard — server šalje lagani `levelMeta` iz `buildUcenjeLevelMeta()` (12 nivoa, 177 lekcija, svaka sa `quizKey`). „Završen kviz“ znači `attempts > 0`; `nextLesson` je prva lekcija u redosledu (osnovna 1–8, pa srednja 1–4) bez završenog kviza; `weakestLesson` je završena lekcija sa najnižim `best < 5`. `QUIZ_MAX_SCORE` mora ostati 5 (test proverava svih 88 Gradivo planova i svih 89 srednjoškolskih kvizova).
18. **Header breakpoint:** zbog 6 desktop linkova navigacija i account ikonica su od `lg` (1024px), a ispod je hamburger meni; svaka izmena headera mora da prođe browser proveru na 1440, 1024, 768, 390 i 320 (da se navigacija ne preklopi sa account ikonom i da meni radi). Na 320px dugmad u zaglavlju sekcija sa `flex-wrap` moraju imati `w-full sm:w-auto` (bez `shrink-0`), inače prave horizontalni overflow.
19. **Srednja škola — sadržaj i testovi:** `year1.ts` … `year4.ts` su veliki fajlovi; izmene radi ciljano (`edit`) i posle svake veće izmene pokreni `npm run check`. Redosled modula i naslovi lekcija u `yearN.ts` moraju tačno odgovarati `HIGH_SCHOOL_YEARS` u `roadmap.ts` (test poredi `units` id/title i listu naslova). Svaka lekcija mora imati tačno 5 kviz pitanja, najmanje 2 unos-pitanja i 1 choice pitanje, 4 jedinstvene opcije za choice, kanonske ASCII odgovore za unos (`-5`, `0.75`, `-3/4`, razlomak skraćen, imenilac > 1) i `steps` ≥ 2; `srednja.test.ts` validira sve lekcije i generiše kvizove kroz 25 seed-ova. Ne koristiti ćirilicu u sadržaju; `summary` bez `[[`.
20. **Sync i progres:** `suma.gradivo.v1` (Gradivo + srednja škola) i `suma.prijemni.v1` (prijemni modul) nisu povezani sa nalogom niti sa `suma.progress.v1`; ako se u H5 bude dodavao sync, napraviti novu verziju/ključ i merge pravila bez diranja postojećeg kurs progressa.
21. **Practice vs quiz store:** `GradivoStore.practice` je obavezan u tipu (prazan `{}` u `createEmptyGradivoStore`), a `parseGradivoStore` stari store bez `practice` konvertuje u `{ practice: {} }`. Rezultat vežbe od 10 pitanja ide isključivo kroz `recordGradivoPracticeResult` u `practice`; slučajan poziv `recordGradivoQuizResult(..., 8, 10)` bi upisao `best: 8` u 5-pitanja kviz i pokvario dashboard. Dashboard (`computeUcenjeStats`) čita samo `store.quiz`, pa practice-only aktivnost ostaje 0/177. `QUIZ_MAX_SCORE` ostaje 5.
22. **Dva `QuizRunner`-a na istoj stranici:** svaka lekcija ima i `#proveri` (quiz) i `#vezba` (practice); input/help ID-jevi zavise od moda (`gradivo-quiz-answer`/`practice-quiz-answer`, `gradivo-quiz-help`/`practice-quiz-help`). Ne hardkodovati iste ID-jeve u oba. Faza pomoći (`0 | 1 | 2`) se resetuje na novi krug i posle prelaska na sledeće pitanje; `Prikaži ceo postupak` otvara sve korake, a „Pomoć: prvi korak“ samo `steps[0]`; na kraju pregled ima tačno `total` `<details>` elemenata i oznaku „uz pomoć“ za pitanja gde je pomoć korišćena. Ne uvoditi kaznu u skoru zbog pomoći — samo oznaka u pregledu.
23. **Dijagrami — rutiranje i prazan SVG:** `GEOMETRY_DIAGRAM_KINDS` u `src/lib/diagrams/types.ts` sadrži samo geometry renderer; tela (`solid`, `solid-net`, `solid-section`) idu u `renderSolidDiagram`, grafovi u `renderGraphDiagram` (dispatcher u `src/components/lesson-diagram.tsx`). Greška „sve je u geometry“ je već jednom napravljena i dala prazne figure za tela — test sada zahteva da `<svg>` telo ima > 500 znakova i bar jednu primitive/text. Ne dodavati spec bez renderera. `clipPath` ID-jevi su lokalni po figuri (jedan dijagram po lekciji); ako se ikada stavi više dijagrama na istu stranicu, obavezno ubaciti `uid` u ID-jeve. Mapa pokriva svih 26 tipova, ali neke varijante (npr. `function-graph` sin/cos/tan/abs, `solid-net` cube/pyramid/cone/prism) nisu mapirane nijednoj lekciji — ako se dodaju, test će ih renderovati tek kroz novu mapu, pa vizuelno proveriti.
24. **Testovi i timeout:** ukupan `vitest run` traje ~21 s; postojeći teški testovi (`engine.test.ts` 60 seed-ova i `gradivo-quiz.test.ts` 60 seed-ova) imaju eksplicitni `30_000` timeout, a novi practice testovi su svesno smanjeni na 4 seed-a radi brzine. Ako se dodaje još generisanih testova, ne dizati seed-e bez potrebe ili dodati timeout; `npm run check` mora ostati zelen.
25. **Dijagrami i pristupačnost:** `LessonDiagram` već izlaže `<title>`, `<desc>`, `role="img"`, `aria-labelledby`/`aria-describedby` i vidljivi `<figcaption>`; ne renderovati SVG kroz `dangerouslySetInnerHTML` i ne uklanjati `figcaption`. Boje su iz palete u `src/components/diagrams/shared.tsx` (`C`, `TONES`), fontovi preko CSS varijabli; SVG je server-side i ne sme uvesti klijentski JS.
26. **Prijemni — store, tajmer i beležnik:** `suma.prijemni.v1` je strogo odvojen od `suma.gradivo.v1`/`suma.progress.v1` (sentinel provera u QA). `parsePrijemniStore` odbija ne-ASCII id-jeve, negativne/nepravilne brojeve i nekonzistentne unose, a istoriju capuje na 100 pri parse-u (record cap 60). Simulacija koristi apsolutni deadline (`deadlineRef`) i auto-submit kada `remainingSec` padne na 0; odgovori se potvrđuju jednom, neodgovoreni se popunjavaju kao `{ answered: false, correct: false }` i ulaze u beležnik. U simulaciji ne sme biti pomoći/postupka/feedbacka pre kraja. U temi je pomoć dozvoljena, ali se pitanje označava „uz pomoć“ u pregledu; ne uvoditi kaznu u skoru. `buildRevisionPlan` prioritizuje greške (rank 0), slabe oblasti (<60%), srednje (<85%), neuradjene oblasti, pa simulacije (rank 4) i na kraju maintenance; prikazuje se do 6 stavki. `PrijemniPlayer` i `QuizRunner` su odvojene komponente — ne mesati njihove storage ključeve ni ID-jeve.

---

## 6. Šta treba ažurirati kada se menjaju brojevi

Trenutne vrednosti (posle Faze A, H1, H2, H2.5 i H3): **6 tema · 28 lekcija · 102 šablona kursa · 53 veštine · 8 skill grupa · 28 method brief-ova · 88 Gradivo lekcija · 39 celina · 8 razreda · 249 Gradivo kviz šablona (166 input+choice, 83 choice-only) · 88 Gradivo kviz planova × 5 pitanja + 88 Gradivo vežbi × 10 generisanih pitanja · Srednja škola: 4 razreda (27 / 22 / 22 / 18), 19 modula, 89 lekcija, 89 kvizova × 5 autorizovanih pitanja (445) + 89 practice bankova × 5 novih pitanja (445; 10-pitanja vežbe = 890 autorskih pitanja ukupno) · Dijagrami: 26 tipova, 140 lekcija (62 Gradivo + 78 srednja) · Prijemni: 5 tematskih oblasti, 40 prijemnih zadataka, 3 simulacije (20 / 25 / 30 min; 10 / 10 / 12 zadataka = 32 slota), beležnik grešaka, dinamički plan ponavljanja · Generalno učenje: 3 faze (sve 3 dostupne), 12 nivoa, 177 lekcija, 177 kvizova, 177 vežbi, 2 smera (FTN, PMF) · 89 testova u 11 fajlova · 256 statičkih stranica.**

Pretraga: `rg "28 lessons|53 skills|102|88|six topics|Six topics|Twenty-eight"` ili ručno:

| Mesto | Šta sadrži |
| --- | --- |
| `src/lib/engine/engine.test.ts` | 28 lekcija, 6 tema, 102 šablona, 53 veština, broj detaljnih lekcija (16) |
| `src/lib/methods.test.ts` | broj metoda (posredno kroz `ALL_LESSONS`) |
| `src/lib/progress.test.ts` | `totalCount` 28, indeksi kroz `firstLessonOfTopic` (dinamički) |
| `src/lib/gradivo/gradivo.test.ts` | `EXPECTED_LESSONS_PER_GRADE`, `88`, `GRADIVO_UNIT_COUNT ≥ 35`, keywords |
| `src/lib/gradivo/quiz/gradivo-quiz.test.ts` | 88 planova i 5 pitanja po planu, 88×60×5 = 26.400 pitanja, svi registrovani šabloni iskorišćeni; broj šablona (249) se računa kroz registry |
| `src/lib/gradivo/quiz/testing/oracle.ts` | `FACT_POOLS`: svaki fact-pool `templateId` mora biti registrovan; `verify-low/middle/high` moraju pokriti sve ostale šablone |
| `src/components/site-header.tsx` | mobilni subtitles: „28 lessons…“, „53 skills…“, „Six topics…“ |
| `src/components/site-footer.tsx` | chip „28 lessons“ |
| `src/app/page.tsx` | `stats` (28 / 53), copy „Six focused topics, 28 lessons total“, Gradivo tekst koristi `GRADIVO_LESSON_COUNT` |
| `src/app/learn/page.tsx` | metadata, „Six topics. / Twenty-eight small wins.“ |
| `src/app/topics/page.tsx` | metadata, „Six topics“, „28 lessons“ |
| `src/app/skills/page.tsx` | „53 skills“ (meta + tekst) |
| `src/app/account/page.tsx`, `src/components/account-panel.tsx` | „28 lessons across six topics“ |
| `src/lib/site.ts` | `SITE_DESCRIPTION` (pominje Gradivo/oblasti) |
| `src/app/opengraph-image.tsx` | tekst na OG slici |
| `src/lib/ucenje/ucenje.test.ts` | 3 faze i statusi (sve 3 dostupne; H3 summary 40 zadataka + 3 simulacije), 4 razreda (1–4), 19 modula, 89 lekcija, FTN/PMF smerovi, 5 koraka metoda; realni meta 12 nivoa / 177 lekcija (88 + 89) i prelaz nextLesson sa 88. na prvu srednjoškolsku lekciju |
| `src/lib/prijemni/prijemni.test.ts` | 5 oblasti / 40 zadataka / 3 simulacije / 32 slota, jedinstveni id-jevi/slugovi, čist latinica sadržaj, kanonski odgovori i opcije, ≥ 2 koraka, ≥ 2 input + ≥ 1 choice po oblasti, realni zadaci u simulacijama kroz svih 5 oblasti; 10 seed-ova × 40 = 400 pitanja kroz `buildPrijemniQuestions` (determinizam, distraktori, opcije, input helperi) + redosled simulacije; storage `suma.prijemni.v1` (best/attempts, istorija cap 60, greške za netačne i neodgovorene, auto-resolve, resolve/reopen/remove/clear), sanitizacija i cap istorije 100; formatiranje sata/trajanja; statistika i dinamički plan ponavljanja kroz prazno/slabo/jako/maintenance/slaba simulacija |
| `src/lib/srednja/srednja.test.ts` | 4 razreda (5/5/5/4 modula, 27/22/22/18 lekcija), usklađenost sa roadmap-om, struktura svih lekcija i 89×5 kviz pitanja, 25 seed-ova × 89 lekcija × 5 pitanja (11.125 pitanja), kanonski odgovori, opcije/distraktori, koraci, latinica, helperi/navigacija, `s1/…`–`s4/…` storage |
| `src/lib/ucenje/practice.test.ts` | 445 HS practice pitanja (5 po lekciji, bez duplikata sa kvizom, ≥ 2 input + 1 choice) + 4 seed-a × 89 × 10 = 3.560 pitanja; 88 Gradivo dupliranih planova (5→10) + 4 seed-a × 88 × 10 = 3.520 pitanja; determinizam, distraktori, `practice` storage izolacija/sanitizacija/backward compatibility, dashboard ignoriše practice |
| `src/lib/diagrams/diagrams.test.ts` | 140 mapiranih lekcija (62 Gradivo + 78 srednja; svi razredi 1–8 ≥ 4, svaka godina ≥ 12), 26 tipova, čisti caption/note/parametri; render svih 140 preko `renderToStaticMarkup` sa `<svg role="img">`, `<title>`, `<desc>`, viewBox, figcaption i stvarnim SVG telom bez NaN/Infinity/undefined |
| `src/lib/diagrams/lesson-map.ts` | `DIAGRAM_COUNT = 140`, 26 tipova; ključevi `g<grade>/<slug>` i `s<year>/<slug>`; svaki razred 1–8 ≥ 4 i svaka godina 1–4 ≥ 12 lekcija sa dijagramom |
| `src/lib/srednja/practice/year1..4.ts` | 27 / 22 / 22 / 18 lekcija × 5 practice pitanja = 445; sva pitanja jedinstvena u odnosu na kviz i validirana kroz `practice.test.ts` |
| `src/app/ucenje/page.tsx` | copy o Generalnom učenju: 88 + 89 = 177 lekcija i kvizova, „vežba: 10 pitanja po lekciji“, „dijagrami + postupci“, „Dostupno · 89 lekcija“ za srednju, prijemni Stage 3 „Dostupno“ sa 40 zadataka / 3 simulacije / beležnik / plan i CTA ka `/ucenje/prijemni`; brojevi dolaze iz `roadmap.ts`, `src/lib/srednja` i `src/lib/prijemni` |
| `src/app/ucenje/srednja-skola/page.tsx`, `[year]/page.tsx`, `[year]/[lesson]/page.tsx` | copy i meta podaci za srednju školu (4 razreda, 19 modula, 89 lekcija, 445 pitanja, 27/22/22/18 lekcija po razredu) + `#dijagram`, `#proveri`, `#vezba` sekcije i jump chipovi; CTA ka `/ucenje/prijemni` |
| `src/app/ucenje/prijemni/**`, `src/components/prijemni-*.tsx` | rute hub/oblasti/simulacije/greške (`dynamicParams = false`), 5 oblasti, 3 simulacije, `PrijemniPlayer` (tema + simulacija), `PrijemniOverview`, `PrijemniErrors`; sitemap 10 URL-ova; footer link „Prijemni (FTN i PMF)“ |
| `src/app/gradivo/[grade]/[lesson]/page.tsx` | `#dijagram`, `#proveri`, `#vezba` sekcije + jump chipovi; `GradivoPractice` za 10-pitanja vežbu |
| `README.md`, `docs/curriculum.md`, `sledeca-faza.md` | opisi, brojevi (uklj. 249 Gradivo šablona, 88 planova, 5 pitanja, 19 modula / 89 lekcija / 445 + 445 pitanja, 140 dijagrama / 26 tipova, prijemni 5 oblasti / 40 zadataka / 3 simulacije / 32 slota, 89 testova u 11 fajlova, 256 stranica), test sekcija |
| `src/app/gradivo/page.tsx` | copy o kvizu (hero lista „06 Proveri znanje (kviz)“, intro i CTA) — brojevi šablona nisu hardkodovani |

---

## 7. Definition of Done za svaku izmenu

- [ ] `npm run check` prolazi bez grešaka i upozorenja.
- [ ] `npm run build` prolazi (i broj statičkih stranica je očekivan).
- [ ] Ručna provera u browseru: desktop (1440), tablet (768), mobilni (390 i 320) — bez horizontalnog prelivanja i bez grešaka u konzoli.
- [ ] Novi tekstovi na srpskom su u latinici, sa školskim terminima i ispravnim matematičkim simbolima; `summary` bez `[[`.
- [ ] Ako je nov Gradivo kviz šablon: u planu je (svaki registrovani šablon mora biti iskorišćen), vraća `steps` (≥ 2) i `explanation`, ima oracle u `testing/` ili je u `FACT_POOLS`; `npm run check` prolazi.
- [ ] Ako se menja srednja škola: `yearN.ts` + `practice/yearN.ts` (5 novih pitanja po lekciji) + `roadmap.ts` (ako se menja plan) + `srednja.test.ts` + `practice.test.ts` + `ucenje.test.ts` (brojevi i meta) + rute/sitemap automatski; brojke u sekciji 6, README i docs; `npm run check`, `npm run build` (trenutno 256 stranica) i browser QA.
- [ ] Ako se menja prijemni modul: zadaci/simulacije u `src/lib/prijemni/content.ts` (kanonski odgovori, 4 jedinstvene opcije za choice, ≥ 2 koraka, ≥ 2 input + ≥ 1 choice po oblasti, realni id-jevi u simulacijama) + `prijemni.test.ts` + `ucenje.test.ts` ako se menja summary + sitemap/rute automatski; browser QA toka teme, simulacije (tajmer, bez pomoći, auto-submit), beležnika i izolacije `suma.prijemni.v1`; brojke u sekciji 6, README i docs.
- [ ] Ako se dodaje/menja dijagram: `DiagramSpec` u `src/lib/diagrams/types.ts` (ako je nov tip — renderer + `GEOMETRY_DIAGRAM_KINDS` ako je geometry), unos u `lesson-map.ts`, `diagrams.test.ts` mora proći (uključujući render bez NaN/undefined i stvarno SVG telo), vizuelna provera screenshotom na 1440 i 390 (bar jedan primer za nov tip/varijantu); ne dirati `LessonDiagram` strukturu `<title>`/`<desc>`/figcaption.
- [ ] Ako se menja kviz/vežba ili `QuizRunner`: proveri da `#proveri` (5) i `#vezba` (10) imaju razdvojene storage mape (`quiz` vs `practice`), da input/help ID-jevi ostaju razdvojeni po modu, da faze pomoći i „Pregled postupaka“ rade u oba moda, i da practice ne utiče na dashboard; `practice.test.ts`, `gradivo-quiz.test.ts`, `srednja.test.ts` i browser QA.
- [ ] Ako se menja `/ucenje` roadmap ili header: ažurirani `roadmap.ts` + `ucenje.test.ts`, brojke u sekciji 6 i README/docs; browser QA na 1440 / 1024 / 768 / 390 / 320.
- [ ] Ako su se promenili brojevi — ažurirane sve stavke iz sekcije 6.
- [ ] Ako je nova ruta — dodata u `sitemap.ts`, `generateStaticParams`, `dynamicParams = false`, meta podaci.
- [ ] Ažurirani `README.md`, `docs/curriculum.md` i po potrebi ovaj dokument (`sledeca-faza.md`).
- [ ] `git add` + jasan commit + `git push origin main` (bez Playwright-a i `.env.local` u commitu).

---

## 8. Predlog prvih koraka za sledeću sesiju

1. `git clone` (ili `git pull`) i `npm install`, pa `npm run check` i `npm run build` — potvrdi da je sve zeleno (89 testova / 11 fajlova, 256 statičkih stranica).
2. Otvori `/ucenje` u browseru: prođi kroz dashboard (prazno stanje 0/177 → posle kvizova iz osnovne i srednje vidiš progres po nivoima, najbolji skor i „Sledeći korak“), otvori `/ucenje/srednja-skola`, godinu i lekciju (npr. `/ucenje/srednja-skola/1/kvadratne-jednacine-i-vietove-formule`), pogledaj `#dijagram`, prođi `#proveri` (5) i `#vezba` (10, sa „Pomoć: prvi korak“ → „Prikaži ceo postupak“ i „Pregled postupaka“) i proveri da `suma.gradivo.v1` u DevTools → Application → Local Storage čuva `quiz` i `practice` odvojeno (a `suma.progress.v1` ostaje netaknut). Zatim otvori `/ucenje/prijemni`, prođi jednu tematsku zbirku (pomoć → ceo postupak → feedback → pregled), proveri beležnik grešaka i probaj simulaciju `sim-ftn` (tajmer, bez pomoći, rani završetak ili auto-submit) — u localStorage se pojavljuje samo `suma.prijemni.v1`, a `suma.gradivo.v1` i `suma.progress.v1` ostaju netaknuti.
3. **Glavni sledeći korak — Faza H4 (dijagnostika predznanja):** napraviti kratak adaptivni ulazni test (po uzoru na `/checkup`) koji odredi odakle da se krene na `/ucenje` — za osnovnu i za srednju školu — i preporuči prve lekcije/kvizove; čuvati lokalno bez diranja `suma.progress.v1`, povezati sa `/ucenje` dashboardom i pokriti testovima.
4. Posle H4: **H5 (mastery kroz sve faze)** i **F1 (GitHub Actions CI)**, pa preostali deo **Faze B** (B1 lektura uključujući srednju školu + test za ćirilična slova, B4 pojmovnik, B6 štampa, B7 OG image za `/gradivo`; B2 dijagrami su urađeni kroz H2.5, a H3 prijemni modul je završen). Posle svake celine: `npm run check`, `npm run build`, browser QA (1440 / 1024 / 768 / 390 / 320), commit + push, ažuriraj ovaj dokument.

Srećno! 📚
