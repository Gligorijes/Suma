# Suma — sledeća faza (handoff i plan rada)

> Ovaj dokument je napisan tako da možeš da nastaviš rad sa **drugog računara** (novi klon repozitorijuma, nova OpenCode sesija) bez izgubljenog konteksta.
>
> **Poslednje ažuriranje:** 17. 12. 2026.
> **Repo:** https://github.com/Gligorijes/Suma.git · **grana:** `main` · **HEAD:** `b2c6131`
> **Stanje:** `npm run check` prolazi (52 testa u 5 fajlova), `npm run build` prolazi.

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

### 1.3 Testovi i kvalitet

- **5 test fajlova / 52 testa** (`npm run check`):
  - `src/lib/engine/engine.test.ts` — 16 testova: šabloni, oracles za svih 102 šablona × 60 seed-ova (1.680 lekcija / 16.800 pitanja), koraci u detaljnim temama, answer checking, sesija.
  - `src/lib/methods.test.ts` — 2 testa: kompletnost svih 28 method brief-ova.
  - `src/lib/progress.test.ts` — 17 testova: streak, otključavanje 6 tema, legacy progres, merge, sanitizacija.
  - `src/lib/checkup.test.ts` — 12 testova: adapter grananje, root gap, zaključane preporuke.
  - `src/lib/gradivo/gradivo.test.ts` — 5 testova: 8 razreda / 88 lekcija, struktura svake lekcije, jedinstveni slugovi, validni practice linkovi, balansirani `[[a/b]]`, pokrivenost ključnih pojmova po razredima (iz programa), prev/next navigacija.
- **Ručno browser testirano** (Playwright se instalira privremeno i uklanja pre commita): desktop 1440, tablet 768, mobilni 390 i 320 — bez horizontalnog prelivanja i bez grešaka u konzoli.
- **Build:** sve javne stranice su statički generisane (SSG): 28 lekcija kursa, 6 tema, 8 razreda Gradiva, 88 lekcija Gradiva + ostale stranice.

### 1.4 Bitniji commitovi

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
    engine/
      types.ts, rng.ts, fractions.ts
      templates.ts                 102 šablona + registry (skillId)
      generator.ts                 planSlots, validacija (uklj. steps), generateLessonQuestions
      check-answer.ts              integer/signed/decimal/fraction/choice + sanitizeTypedAnswer
      session.ts                   queue, comeback (3), XP pravila
    db/, auth/, api-utils.ts, site.ts
docs/curriculum.md                 Mapa gradiva + status implementacije
README.md                          Opis projekta, podešavanje, deploy, testovi
sledeca-faza.md                    Ovaj dokument
drizzle/                           SQL migracije
next.config.ts                     Security headers itd.
```

### Dizajn sistem (brzi pregled)

- Boje u `globals.css` (`@theme`): `paper`, `cream`, `ink`, `cobalt`, `coral`, `sun`, `mint`, `lilac`, `rose` + `-soft` varijante.
- Klase: `hard`, `hard-sm`, `hard-lg` (border + offset senka), `eyebrow`, `eyebrow-dot`, `chip`, `btn btn-primary/secondary/sun/coral/sun`, `bg-grid`, `bg-grid-fine`, `bg-grid-light`, `animate-fade-up`, `animate-pop`, `frac`/`frac-num`/`frac-den`.
- Teme razreda Gradiva: `GRADIVO_THEMES` u `src/lib/gradivo/index.ts` (8 paleta).
- Ikonice: `lucide-react`. Fontovi: `next/font` (Bricolage Grotesque, DM Sans, JetBrains Mono).

---

## 3. Konvencije i pravila

- **Jezik:** kod, UI kursa i komentari na engleskom; **Gradivo sadržaj na srpskom (latinica)** sa školskim terminima.
- **Matematika u Gradivu:** Unicode minus `−` (ne `-`), `×`, `÷`, `·`, `²`, `³`, `√`, `π`, `°`, `∈`, `∉`, `⊆`, `∪`, `∩`, `∖`, `⊥`, `∥`, `≤`, `≥`, `≠`; decimalni zarez (0,75); razlomci `[[a/b]]` za algebarske, obični `3/4` za numeričke.
- **`summary` u Gradivu** ne sme sadržati `[[` (koristi se u meta opisima; za čišćenje postoji `stripGradivoMarkup`).
- **Metode u kursu:** svaka lekcija u `courses.ts` mora imati unos u `methods.ts` (test to proverava). Svaki šablon u detaljnim temama mora imati `steps` (≥ 2 ne-prazna koraka).
- **Unlock:** teme/lekcije se otključavaju po redu; `progress.ts` čuva `started` mapu da stare započete teme ostanu otvorene.
- **Next.js 16:** pročitati `node_modules/next/dist/docs/` pre većih izmena; `AGENTS.md` blok na vrhu se ne uklanja ručno (regeneriše ga `next dev`).
- **Dinamičke rute:** `export const dynamicParams = false` + `generateStaticParams` za sve postojeće slugove (nepostojeće → pravi 404).
- **React Compiler / ESLint:** u `LessonPlayer`-u su namerno obične funkcije + `submitRef` umesto `useCallback` (ručna memoizacija je obarala `react-hooks/preserve-manual-memoization`). Ne vraćati `useCallback` bez provere `npm run check`.
- **Playwright:** nije u `package.json`. Po potrebi `npm install -D playwright`, koristi instaliran Chromium, pa **`npm uninstall playwright` pre commita** da `package.json`/`package-lock.json` ostanu čisti.
- **Pre commita:** `npm run check` + `npm run build` + kratka browser provera (desktop + 320/390 mobilni).
- **Push:** `git push origin main`. Ako remote ima nove commitove → `git pull --rebase origin main`, reši konflikte, ponovo testiraj, push.

---

## 4. Sledeća faza — šta treba uraditi

> Prioritet: **Faza A** je glavni sledeći korak (interaktivne vežbe za Gradivo). Faze B–G su dalji plan; raditi jednu po jednu i posle svake ažurirati ovaj dokument.

### Faza A — Interaktivne vežbe za Gradivo 1–8 (najvažnije)

Trenutno Gradivo ima **detaljno napisane lekcije**, a vežbe sa 10 pitanja postoje samo za postojećih 28 lekcija engleskog kursa (i linkovane su iz lekcija gde se poklapaju). Cilj: svaka (ili većina) Gradivo lekcija dobije interaktivnu proveru znanja.

**Prvo odlučiti model (A1):**
- [ ] **A1. Izabrati jedan od dva modela i zapisati odluku ovde:**
  - **Model 1 (preporuka): „Proveri znanje“ kviz unutar Gradivo lekcije.** Na dnu svake lekcije (ili u zasebnom tabu) 5–10 pitanja generisanih iz šablona, sa instant feedback-om i koracima; XP/streak opciono (može da se beleži u postojeći `progress` kao „gradivo“ aktivnost ili da ostane bez XP-a). Ne dira postojeći kurs i njegovo otključavanje; lakše je dodavati po razredima.
  - **Model 2: proširiti glavni kurs na 8 razreda.** Više tema (npr. „Grade 5“ … „Grade 8“) sa istim mehanizmom (10 pitanja, unlock, skill graf). Vizuelno i konceptualno veći posao i menja ranjivi deo sa otključavanjem; raditi tek ako baš hoćeš sve u jednom toku.
  - Bez obzira na model, šabloni, oracles i testovi mogu biti isti.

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

- [ ] **A2.1** Definisanje tipa pitanja i pomoćnih funkcija za „choice“ i „input“ (postojeći engine već podržava sve formate; za Gradivo pitanja može da se koristi isti `Question` tip i `checkAnswer` / `session`).
- [ ] **A2.2** Šabloni po razredima (predlog reda rada: 1–2. razred → 3–4 → 5 → 6 → 7 → 8). Za svaki šablon napisati i **oracle** u testu (kao u `engine.test.ts`).
- [ ] **A2.3** Svaki šablon treba da vrati `steps` (koraci rešenja) i kratko `explanation` — isti princip kao detaljne teme u kursu.

**Ostalo u Fazi A:**
- [ ] **A3. Povezivanje sa Gradivo lekcijama:** dodati polje npr. `quiz?: { templates: { template, format, count }[] }` u `GradivoLesson` (ili mapu `gradivoId → plan` u zasebnom fajlu da se ne duplira), generator koji pravi 5–10 pitanja iz šablona (bez ponavljanja), komponenta `GradivoQuiz` (client) na dnu lekcije ili na `/gradivo/[grade]/[lesson]/proveri`.
- [ ] **A4. UI/UX kviza:** dugme „Proveri znanje“ na kraju lekcije; prikaz pitanja kao u kursu (opcije / unos), feedback sa tačnim odgovorom, objašnjenjem i koracima; rezultat (npr. 8/10) i dugme „Ponovi“; mobilni 320/390; opciono upis u `localStorage` (npr. `suma.gradivo.v1` — najbolji skor po lekciji, bez uticaja na XP ako se tako odluči).
- [ ] **A5. Skill graf (ako se ide na Model 2 ili ako kviz treba da hrani mastery):** dodati veštine za geometriju, skupove, deljivost, stereometriju itd.; ažurirati `SKILLS`, testove i `/skills`.
- [ ] **A6. Testovi:** oracles za sve nove šablone (60 seed-ova), test da svaka lekcija sa `quiz` poljem ima validan plan (zbir pitanja, svi šabloni postoje), test da nema duplikata pitanja u jednoj generisanoj proveri.
- [ ] **A7. Ažurirati brojeve i copy:** ako se poveća broj šablona/lekcija — vidi sekciju 6 ovog dokumenta.

### Faza B — Gradivo: sadržaj, vizuali i prevod

- [ ] **B1. Stručna lektura svih 88 lekcija:** proveriti tačnost formula i brojeva (naročito 5–8. razred: NZD/NZS, uglovi, površine, Pitagora, polinomi, kupa/valjak/lopta), pravopis i doslednost terminologije. Uvesti test da nema ćiriličnih slova u latinici (jedan slučaj „Sabiramo“ je već bio ispravljen).
- [ ] **B2. SVG dijagrami za geometriju** (trenutno su lekcije bez slika):
  - 1–3. razred: linije, ugao, vrste trouglova, krug/kružnica (centar, poluprečnik, prečnik, tetiva, luk).
  - 4. razred: pravougaonik/kvadrat, kocka/kvadar (mreža), zapremina.
  - 5–6. razred: uglovi (susedni, unakrsni, uporedni), trougao (težišnica, visina, značajne tačke), paralelogram/trapez/deltoid, površine.
  - 7–8. razred: pravilan mnogougao (karakteristični trougao), krug i isečak, sličnost, Euklidovi stavovi, prizma/piramida/valjak/kupa/lopta (mreže i presece).
  - Predlog: opciono polje `diagram?: string` (ključ) + komponenta `GradivoDiagram` sa ručno crtanim SVG-ovima, ili `figure?: ReactNode` u posebnom fajlu `gradivo-figures.tsx`.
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
- [ ] Srednja škola / trigonometrija / izvodi / kompleksni brojevi (Gradivo i kurs).
- [ ] Gradivo za druge predmete? (nije u planu).
- [ ] PWA / offline režim (service worker).
- [ ] Roditeljski/nastavnički prikaz napretka, izvoz podataka.
- [ ] Različiti profili na istom uređaju.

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

---

## 6. Šta treba ažurirati kada se menjaju brojevi

Trenutne vrednosti (od `b2c6131`): **6 tema · 28 lekcija · 102 šablona · 53 veštine · 8 skill grupa · 28 method brief-ova · 88 Gradivo lekcija · 39 celina · 8 razreda · 52 testa.**

Pretraga: `rg "28 lessons|53 skills|102|88|six topics|Six topics|Twenty-eight"` ili ručno:

| Mesto | Šta sadrži |
| --- | --- |
| `src/lib/engine/engine.test.ts` | 28 lekcija, 6 tema, 102 šablona, 53 veština, broj detaljnih lekcija (16) |
| `src/lib/methods.test.ts` | broj metoda (posredno kroz `ALL_LESSONS`) |
| `src/lib/progress.test.ts` | `totalCount` 28, indeksi kroz `firstLessonOfTopic` (dinamički) |
| `src/lib/gradivo/gradivo.test.ts` | `EXPECTED_LESSONS_PER_GRADE`, `88`, `GRADIVO_UNIT_COUNT ≥ 35`, keywords |
| `src/components/site-header.tsx` | mobilni subtitles: „28 lessons…“, „53 skills…“, „Six topics…“ |
| `src/components/site-footer.tsx` | chip „28 lessons“ |
| `src/app/page.tsx` | `stats` (28 / 53), copy „Six focused topics, 28 lessons total“, Gradivo tekst koristi `GRADIVO_LESSON_COUNT` |
| `src/app/learn/page.tsx` | metadata, „Six topics. / Twenty-eight small wins.“ |
| `src/app/topics/page.tsx` | metadata, „Six topics“, „28 lessons“ |
| `src/app/skills/page.tsx` | „53 skills“ (meta + tekst) |
| `src/app/account/page.tsx`, `src/components/account-panel.tsx` | „28 lessons across six topics“ |
| `src/lib/site.ts` | `SITE_DESCRIPTION` (pominje Gradivo/oblasti) |
| `src/app/opengraph-image.tsx` | tekst na OG slici |
| `README.md`, `docs/curriculum.md`, `sledeca-faza.md` | opisi, brojevi, testovi |

---

## 7. Definition of Done za svaku izmenu

- [ ] `npm run check` prolazi bez grešaka i upozorenja.
- [ ] `npm run build` prolazi (i broj statičkih stranica je očekivan).
- [ ] Ručna provera u browseru: desktop (1440), tablet (768), mobilni (390 i 320) — bez horizontalnog prelivanja i bez grešaka u konzoli.
- [ ] Novi tekstovi na srpskom su u latinici, sa školskim terminima i ispravnim matematičkim simbolima; `summary` bez `[[`.
- [ ] Ako su se promenili brojevi — ažurirane sve stavke iz sekcije 6.
- [ ] Ako je nova ruta — dodata u `sitemap.ts`, `generateStaticParams`, `dynamicParams = false`, meta podaci.
- [ ] Ažurirani `README.md`, `docs/curriculum.md` i po potrebi ovaj dokument (`sledeca-faza.md`).
- [ ] `git add` + jasan commit + `git push origin main` (bez Playwright-a i `.env.local` u commitu).

---

## 8. Predlog prvih koraka za sledeću sesiju

1. `git clone` (ili `git pull`) i `npm install`, pa `npm run check` i `npm run build` — potvrdi da je sve zeleno na novoj mašini.
2. Pročitaj ovaj dokument i `README.md` (sekcija „Gradivo“) i otvori `/gradivo/5/razlomci-i-decimale` i `/gradivo/8/prizma` u browseru da vidiš kako Gradivo izgleda.
3. Odluči **A1** (kviz unutar Gradivo lekcije vs. proširenje kursa) i upiši odluku u sekciju 4.
4. Kreni na **A2** po razredima: prvo 1–2. razred (jednostavni šabloni: poređenje brojeva, sabiranje/oduzimanje sa prelazom, jedinice, polovina/četvrtina) → oracles → poveži sa lekcijama kroz `GradivoQuiz`.
5. Posle prve grupe šablona: `npm run check`, build, browser QA na mobilnom, commit + push, ažuriraj ovaj dokument (čekiraj urađeno i upiši nove brojke).

Srećno! 📚
