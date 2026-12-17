# Suma

**Short, game-like math lessons that are free forever.** No ads, no paywall, no hearts or energy limits, and no account required.

Suma is a full-stack Next.js app for learning math through 10-question lessons. Questions are generated from templates with random numbers, answers are calculated by code, and wrong answers come back later in the same lesson. Version 3 covers a full path from arithmetic to quadratic equations — six topics, 28 lessons, **102 question templates**, and a **53-skill knowledge graph** — plus **kid-simple “in plain words” explanations with real-life uses, method briefings, and step-by-step worked solutions**, a **skill map**, and an **adaptive check-up** that traces a missed limit back to the algebra underneath it. It also includes **Gradivo** — the complete Serbian elementary-school math curriculum for grades 1–8 as 88 detailed written lessons in Serbian, organised by grade and unit. Every Gradivo lesson ends with a **5-question “Proveri znanje” quiz** — **249 quiz templates** with instant feedback, numbered steps, replay, and a local best score. Every lesson also has a **10-question practice round** (fresh numbers, first-step hint, full worked procedure before or after answering, and a review of all procedures at the end) and a **diagram** wherever a visual helps. The **Generalno učenje** hub (`/ucenje`) ties everything into one path from grade 1 to FTN/PMF entrance prep: quiz-based progress across elementary school, the **complete four-year high-school math curriculum** (`/ucenje/srednja-skola` — **89 lessons, 19 modules, 445 quiz questions plus 445 additional practice questions**), and a full **Prijemni module** (`/ucenje/prijemni`) with **5 thematic areas and 40 entrance-style tasks**, **3 timed simulations** (FTN, PMF and a final mock exam), an automatic **error notebook** with worked procedures, and a **dynamic revision plan** stored locally under `suma.prijemni.v1`.

- **Live repo:** [github.com/Gligorijes/Suma](https://github.com/Gligorijes/Suma)
- **Next phase & handoff plan:** [`sledeca-faza.md`](sledeca-faza.md) (what is done, what comes next, how to continue from another computer)
- **Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, PostgreSQL, Drizzle ORM
- **Hosting target:** Vercel Hobby (or any Next.js host) + a free PostgreSQL database such as Neon or Supabase

---

## What's included

### Learning experience
- **Six topics, 28 lessons, unlocked in order:**
  1. **Arithmetic** (6 lessons) — addition, subtraction, multiplication, division, order of operations, checkpoint.
  2. **Fractions** (6 lessons) — fraction basics, equivalent fractions, comparing, adding/subtracting like denominators, fraction of an amount, checkpoint.
  3. **Decimals & percents** (4 lessons) — decimal operations & comparing, converting between fractions/decimals/percents, ratios/rates/proportions, and percents in real life (percent of an amount, discounts, percent change).
  4. **Pre-Algebra** (5 lessons) — integers & the number line, exponents & roots, expressions & like terms, solving linear equations, slope & straight lines.
  5. **Algebra bridge** (4 lessons) — polynomials & first factors, harder factoring, rational expressions & radicals, and **Limits: the payoff**.
  6. **Quadratics** (3 lessons) — zero product property & square roots, completing the square, and the discriminant & quadratic formula.
- **10 questions per lesson**, mixing multiple choice and typed answers (integers, signed integers, fractions, and decimals). Replaying a lesson generates new numbers.
- **Question engine** in [`src/lib/engine`](src/lib/engine): **102 question templates** generate fresh numbers, compute the answer in code, build plausible distractors, and write a short explanation. Every template is tagged with the skill it assesses.
- **Plain words and purpose first.** Every lesson opens with a method briefing ([`src/lib/methods.ts`](src/lib/methods.ts)) that starts at the very beginning:
  - **In plain words** — a kid-simple explanation using an everyday picture (a chocolate bar for fractions, a balance scale for equations, a steep hill for slope, a square rug for completing the square).
  - **Why you'll use it** — one plain sentence answering "what is this for?" plus three concrete real-life examples (splitting a bill, a phone battery at 37%, a wheelchair ramp, a thrown ball, a speedometer…). No lesson is left without an answer to "why do I need this?".
  - **The recipe** — the big idea in precise wording, then a numbered procedure for the actual method.
  - **Worked example and watch out** — a fully worked example with a note on every line, the final answer, and the most common mistake to avoid.

  The four detailed topics get full multi-step procedures (for example, completing the square in five moves, the AC method, or the quadratic formula with discriminant sign checks). The briefing doesn't affect XP; learners can reopen it any time during practice with the book icon in the lesson bar.
- **Step-by-step worked solutions.** After answering a question in Decimals & percents, Pre-Algebra, Algebra bridge, or Quadratics—the 59 procedure templates—the full numbered solution appears under the question, generated from the same random numbers as the question. The feedback bar still gives the short takeaway and the correct answer. Arithmetic and Fractions drills stay quick with the one-line explanation only.
- **Instant feedback** after every answer, with a short explanation and the correct answer when you miss one.
- **Comeback queue**: a missed question reappears three questions later. Keep missing it and it keeps coming back, so every question is eventually answered correctly before the lesson ends.
- **XP and daily streak**, with no limits that block learning:
  - +10 XP for a first-try correct answer, +4 XP for fixing a comeback, 0 for a miss.
  - Any lesson answer counts as daily practice. Streaks follow the learner's local calendar day and reset after a missed day.
  - Replays always earn XP again. There are no hearts, timers, energy meters, or daily caps.
- **Fractions rendered properly** with stacked fractions and a shaded fraction-bar visual; algebra and limit prompts use clean superscipts and radical notation.
- **Lesson player** with segmented progress, keyboard shortcuts (1–4 to pick an option, Enter to check/continue), accessible feedback, and a distraction-free layout.
- **Completion summary** with XP earned, first-try accuracy, comebacks fixed, a shortcut to the next lesson, and a link to your skill map.

### Gradivo: complete grades 1–8 curriculum (Serbian)

`/gradivo` is a complete, textbook-style knowledge base for the Serbian elementary-school math programme (1–8. razred), written in Serbian (Latin script) with the terminology used in school: skupovi, razlomci, NZD i NZS, stepen, trougao, poligon, funkcija, stereometrija, and so on.

- **Coverage:** 8 grades, 39 thematic units, **88 detailed lessons** — from position in space, sets, lines and numbers to 100 in grade 1, through fractions, decimals, divisibility, angles, integers, rational numbers, Pythagoras, polynomials, proportionality, similarity, linear functions, systems and solid geometry (prism, pyramid, cylinder, cone, sphere) in grade 8. Each grade follows the official programme list: every bullet from the curriculum has its own lesson(s).
- **Every lesson has the same complete structure:**
  - **Prosto objašnjenje** — the idea explained as simply as possible, with an everyday picture.
  - **Čemu ovo služi?** — one plain sentence plus three concrete real-life uses.
  - **Pojmovi i pravila** — all definitions, rules and formulas, with key formulas highlighted in dark “chalkboard” boxes.
  - **Rešeni primeri** — worked examples with step-by-step solutions, a note on each line, and a final answer.
  - **Pazi!** — the most common mistakes.
  - **Zapamti** — a short recap of the must-know facts.
  - **Dijagram** (on 62 visually rich lessons) — an inline SVG figure with accessible title/description and caption: number lines, Venn diagrams, shapes, angles, triangles, circles, solids and nets, fraction bars, balance scales, graphs, charts and matrices.
  - **Vežba u kursu** (where available) — a direct link to the matching English game-like practice lesson.
  - **Proveri znanje** — a 5-question quiz at the end of every lesson, generated fresh from **249 quiz templates** (166 support typed answers and choices; 83 are choice-only), with instant feedback, a short explanation, a numbered step-by-step solution, replay with new numbers, and a local best score.
  - **Vežba** — a 10-question practice round generated fresh from the doubled lesson plan (new numbers every round), with a staged help panel (first step → full procedure), the same worked feedback, its own local best score, and a full review of all 10 questions/procedures at the end.
- **Pages are public and prerendered:** `/ucenje` (Generalno učenje hub: progress dashboard, live high-school roadmap and FTN/PMF preparation), `/ucenje/srednja-skola` (high-school overview), `/ucenje/srednja-skola/[year]` (years 1–4 modules and lesson cards), `/ucenje/srednja-skola/[year]/[lesson]` (full high-school lesson with quiz, sticky in-year navigator on desktop and previous/next links), `/ucenje/prijemni` (Prijemni hub: live progress, revision plan, 5 areas, 3 simulations and history), `/ucenje/prijemni/oblasti/[area]` (5 thematic problem sets), `/ucenje/prijemni/simulacije/[simulation]` (3 timed simulations), `/ucenje/prijemni/greske` (error notebook), `/gradivo` (grade overview), `/gradivo/[grade]` (units and lesson cards), `/gradivo/[grade]/[lesson]` (full lesson with a sticky in-grade lesson navigator on desktop and previous/next links). They are indexed, carry Serbian metadata, Open Graph tags, `LearningResource` + `BreadcrumbList` structured data, and are included in `sitemap.xml`.
- **Discoverability:** “Gradivo” is in the main navigation and mobile menu, linked from the home page promo section and the footer.
- **Content source:** `src/lib/gradivo/grade1.ts` … `grade8.ts` with shared types and helpers in `src/lib/gradivo/index.ts`. Text supports `[[a/b]]` markup for stacked algebraic fractions, rendered by `GradivoText`.
- **Gradivo quiz engine:** lives separately in [`src/lib/gradivo/quiz/`](src/lib/gradivo/quiz) so the English course blueprint stays untouched: `templates/grade1.ts` … `grade8.ts` (249 templates), `plans.ts` (one 5-question plan for each of the 88 lessons, keyed `"grade/slug"`), `generator.ts`, `storage.ts`, and tests/oracles. Best scores and attempts are stored under `suma.gradivo.v1`; the quiz never changes XP, skills, unlocks, or `suma.progress.v1`.
- **Language note:** the game-like course and UI stay in English; Gradivo is intentionally in Serbian so that terms match the school programme (e.g. NZD/NZS, delilac/sadržalac, brojevna poluprava).

### Generalno učenje: one path to FTN and PMF

`/ucenje` is the Serbian “Generalno učenje” hub that turns Suma into a long-term learning path toward technical and natural-science faculties (FTN, PMF and related schools).

- **Stage 1 — osnovna škola (available):** all 88 Gradivo lessons and their 5-question quizzes. The dashboard reads `suma.gradivo.v1` locally and shows completed quizzes per grade, average best score, attempts, the next unfinished lesson, and a one-click “Nastavi učenje” step (plus a weakest-lesson review when everything is done).
- **Stage 2 — srednja škola (available):** the complete four-year gymnasium math curriculum — **4 years, 19 modules, 89 lessons and 89 five-question quizzes (445 authored questions with explanations and worked steps)**, plus **89 practice banks with 5 extra questions each (445 more)**, so every high-school lesson has a **10-question practice round** (quiz items + new practice items shuffled together). Every lesson has the same complete format as Gradivo: plain talk, why it matters with three uses, rules and formulas, worked examples with steps, watch-outs, key points, a diagram where a visual helps (78 high-school lessons), the “Proveri znanje” quiz and the 10-question practice round with staged procedure help and a full procedure review. The years cover: **1st** — sets and real numbers, polynomials and rational expressions, equations and inequalities, functions and graphs, planimetry (27); **2nd** — exponentials and logarithms, trigonometry, analytic geometry, stereometry, combinatorics and probability (22); **3rd** — sequences, limits and derivatives, complex numbers, conics, probability and statistics (22); **4th** — integrals and applications, differential equations, matrices and linear algebra, entrance-exam intensive (18). Every module is expandable on `/ucenje` to its actual lesson links.
- **Stage 3 — prijemni za FTN i PMF (available):** the full entrance-prep module in [`src/lib/prijemni/`](src/lib/prijemni) and under `/ucenje/prijemni`:
  - **5 thematic areas × 8 = 40 authored entrance-style tasks** with Serbian prompts, canonical answers, immediate feedback, explanations and at least two worked steps: **Algebra i funkcije**, **Trigonometrija i geometrija**, **Nizovi i analiza**, **Verovatnoća i kombinatorika**, and **Kompleksni brojevi, konike i matrice**. Every area mixes typed answers (integer, decimal, reduced fraction) and 4-option choices; topic mode has **no timer**, staged help („Pomoć: prvi korak“ → „Prikaži ceo postupak“), per-question feedback and a full procedure review with assisted-question tags.
  - **3 timed simulations (32 task slots):** `sim-ftn` (FTN profile, 20 minutes, 10 tasks), `sim-pmf` (PMF profile, 25 minutes, 10 tasks) and `sim-final` (FTN + PMF, 30 minutes, 12 tasks). Simulations have a countdown based on an absolute deadline, **no help or feedback until the end**, answers confirmed one by one, early finish, automatic submission at 0:00, unanswered questions counted as wrong, a per-area score breakdown and a full review of every procedure.
  - **Error notebook:** every wrong or unanswered task automatically enters the notebook with the correct answer, explanation and worked steps; a later correct answer marks that error as resolved. The notebook supports filtering pending/all errors plus resolve, reopen, remove and clear-all actions.
  - **Dynamic revision plan + dashboard:** `/ucenje/prijemni` reads local progress after hydration, shows completed units, average best score, pending errors, 5 area cards, 3 simulation cards, recent attempts and a revision plan that prioritises pending errors, weak/unattempted areas and simulations. Progress is stored separately in `suma.prijemni.v1`; `suma.gradivo.v1`, `suma.progress.v1`, XP and the high-school dashboard are never touched.
  - **Tracks, hub and links:** FTN (technical) and PMF (natural-mathematical) exam focus and goals stay on the hub, Stage 3 is now marked „Dostupno“ with a direct CTA, high-school overview/year 4 links point straight to `/ucenje/prijemni`, the footer links „Prijemni (FTN i PMF)“, and all 10 new routes are static, indexed and in `sitemap.xml`.
- **Navigation:** “Učenje” is in the desktop navigation (which now switches to the hamburger menu below 1024 px with six links), in the mobile menu (“Generalno učenje”), in the footer (“Srednja škola (1–4. razred)” and “Prijemni (FTN i PMF)”), in the home Gradivo promo, and all new pages are in `sitemap.xml`.
- **Source:** high-school content in [`src/lib/srednja/`](src/lib/srednja) (`year1.ts` … `year4.ts`, `index.ts`, `quiz.ts`, `types.ts`, tests), with extra practice banks in [`src/lib/srednja/practice/`](src/lib/srednja/practice); diagrams in [`src/lib/diagrams/`](src/lib/diagrams) (`types.ts`, `lesson-map.ts`, tests) rendered by [`src/components/lesson-diagram.tsx`](src/components/lesson-diagram.tsx) and [`src/components/diagrams/`](src/components/diagrams); the entrance-prep data and logic in [`src/lib/prijemni/`](src/lib/prijemni) (`content.ts`, `types.ts`, `paths.ts`, `quiz.ts`, `storage.ts`, `progress.ts`, `index.ts`, tests) with client UI in [`prijemni-player.tsx`](src/components/prijemni-player.tsx), [`prijemni-overview.tsx`](src/components/prijemni-overview.tsx) and [`prijemni-errors.tsx`](src/components/prijemni-errors.tsx); the hub in [`src/app/ucenje/page.tsx`](src/app/ucenje/page.tsx), high-school routes under [`src/app/ucenje/srednja-skola/`](src/app/ucenje/srednja-skola) and entrance-prep routes under [`src/app/ucenje/prijemni/`](src/app/ucenje/prijemni); [`src/lib/ucenje/roadmap.ts`](src/lib/ucenje/roadmap.ts) (stages, high-school years, tracks, study loop), [`progress.ts`](src/lib/ucenje/progress.ts) (pure level/progress helpers), [`meta.ts`](src/lib/ucenje/meta.ts) (lightweight metadata for 12 levels / 177 lessons), [`src/components/ucenje-dashboard.tsx`](src/components/ucenje-dashboard.tsx), [`quiz-runner.tsx`](src/components/quiz-runner.tsx) (shared quiz + practice UI), [`gradivo-quiz.tsx`](src/components/gradivo-quiz.tsx), [`gradivo-practice.tsx`](src/components/gradivo-practice.tsx), [`srednja-quiz.tsx`](src/components/srednja-quiz.tsx) and [`srednja-practice.tsx`](src/components/srednja-practice.tsx).

### Knowledge graph, skill map, and adaptive check-up

This is the core addition in v2, expanded in v3. Instead of tracking only broad course names, Suma tracks **53 granular skills** and the prerequisites between them ([`src/lib/skills.ts`](src/lib/skills.ts), [`docs/curriculum.md`](docs/curriculum.md)).

- **Skill map** at `/skills`: every skill shows its mastery level (Strong / Developing / Needs work / Not checked), direct prerequisite chips that link to the prerequisite card, a mastery bar, primary lesson link, and latest check-up verdict. Skills are grouped into eight curriculum groups, from whole numbers to quadratic equations.
- **Mastery evidence** comes from real answers. Each lesson answer adds +25 for a first-try success, +12 for fixing a comeback, or −20 for a miss (floor 0, ceiling 100). Three first-try successes take a skill to Strong (75+). Check-up probes use the same scale and also record a `strong` / `gap` verdict per skill.
- **Course map integration**: each lesson card shows the skill dots it practises, the strong-skill count, and a check-up callout.
- **Adaptive limits check-up** at `/checkup`:
  - Starts with two gateway limits: one that needs factoring, one that needs a conjugate.
  - If a limit is missed, it branches to the algebra the limit actually depends on:
    - **Limit by factoring missed** → probe *factor a difference of squares*; if that's solid, probe *simplify a rational expression*.
    - **Conjugate limit missed** → probe *rationalize a denominator*; if that's solid, probe *multiply radical conjugates*; otherwise probe *simplify a square root*.
  - Every run ends with two foundation probes (add like fractions, order of operations). Total length is **4–8 questions**; guessing is allowed and an **I don't know yet** skip gives the worked explanation without costing XP.
  - Results keep only **root gaps**: if a missed limit is downstream of another gap, only the deepest cause is recommended. Each root gap links to an existing lesson. If a recommended lesson is still locked, the results explain which topic unlocks it and send you to your next unlocked step.
  - Check-up answers update the skill map and count toward the daily streak, but never change XP.
- **Worked example of the diagnosis**: fail both limits, fail difference of squares and square-root simplification, pass fractions and order of operations → root gaps are *Factor a difference of squares* and *Simplify square roots*; recommendations are *Polynomials & first factors* and *Rationals & radicals* (not "go back to Module 1").

### Progress and optional sync
- **No login needed.** XP, streak, completed lessons, best scores, and skill evidence are saved in `localStorage` under `suma.progress.v1`.
- **Backward compatible:** progress saved by v1 (without `skills`) is sanitized on load and gains an empty skills map automatically. Topics a learner has already started stay unlocked when a new release inserts topics earlier in the course, so legacy progress is never re-locked.
- **Optional account** with just a **username and password**:
  - No email, real name, phone number, birth date, or third-party auth.
  - Passwords hashed with salted scrypt; never stored or logged in plain text.
  - Random 256-bit session tokens; only their SHA-256 hash is stored in PostgreSQL.
  - HTTP-only, SameSite=Lax cookie (`suma_session`), 30-day expiry, Secure in production.
  - Signing up carries local progress into the account. Signing in merges local progress with the server copy.
  - Sync merges snapshots: higher XP, best accuracy per lesson, union of completed lessons, most recent streak, and for each skill the higher mastery/attempt counts with the latest check-up verdict. A stale tab cannot erase progress made elsewhere.
  - Delete account from the account page (password-confirmed) removes the user, sessions, and synced progress; local browser progress remains.
- **Graceful without a database.** If `DATABASE_URL` is not configured, the entire learning experience still works; the account page explains that sync is not switched on.

### Public pages and discoverability
- Server-rendered/prerendered public pages: `/topics`, `/topics/arithmetic`, `/topics/fractions`, `/topics/decimals-percents`, `/topics/pre-algebra`, `/topics/algebra`, `/topics/quadratics`, `/ucenje`, `/ucenje/srednja-skola`, its 4 year pages, all 89 high-school lesson pages, `/ucenje/prijemni`, its 5 area pages and 3 simulation pages, `/ucenje/prijemni/greske`, `/gradivo`, `/gradivo/1`–`/gradivo/8`, all 88 `/gradivo/[grade]/[lesson]` pages, `/skills`, `/checkup`, plus home and `/learn`.
- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter metadata, and a generated 1200×630 OG image.
- Topic pages include structured data (`Course`, `BreadcrumbList`, `FAQPage`), objectives, lesson plan, a worked sample question, FAQs, and internal links.
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, and an SVG favicon.
- Lesson and account pages are marked `noindex`; lesson URLs are intentionally excluded from the sitemap. Unknown topic/lesson URLs return a real 404 status.
- Public content is prerendered so crawlers receive complete HTML without running JavaScript.

### Design
- Original visual language: warm graph-paper backgrounds, cobalt/coral/sun palette with mint, lilac, and pink accents for the later topics, chunky display type (Bricolage Grotesque), DM Sans body text, JetBrains Mono labels, offset hard shadows, tape and ticket details.
- No Duolingo assets, mascots, layouts, or colors were copied.
- Mobile-first: single-column options on phones, thumb-friendly controls, collapsible mobile menu, safe-area padding, reduced-motion support, and no horizontal overflow down to 320px.

---

## Quick start

Requirements: **Node.js 22.12+** (developed on Node 24) and **PostgreSQL 14+** for optional account sync.

```bash
npm install
cp .env.example .env.local
# edit .env.local:
#   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/suma
#   NEXT_PUBLIC_SITE_URL=http://localhost:3000

npm run db:migrate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Access from a phone or another device on the same network

Both `npm run dev` and `npm run start` listen on `0.0.0.0:3000`, so the site is reachable from other devices on the same Wi-Fi/LAN. Find this computer's local IPv4 address (for example `ipconfig` on Windows or `ipconfig getifaddr en0` on macOS) and open `http://<LAN-IP>:3000` on the other device (e.g. `http://192.168.0.22:3000`). `next.config.ts` automatically adds the machine's local IPv4 addresses and hostnames to `allowedDevOrigins`, so dev assets and HMR work through the LAN address too.

If another device cannot connect, allow Node.js / TCP port `3000` through the system firewall for the local network only (on Windows: Windows Defender Firewall → Allow an app, or an inbound rule for TCP 3000 restricted to `LocalSubnet`; on macOS/Linux allow port 3000 in the firewall).

### Local PostgreSQL without installing Postgres

If Docker is available:

```bash
docker run --name suma-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=suma \
  -p 5432:5432 \
  -d postgres:18
```

Then use the `DATABASE_URL` from `.env.example` and run `npm run db:migrate`.

You can also skip the database entirely: leave `DATABASE_URL` empty and Suma runs with browser-only progress. Account sync will show as unavailable.

### Environment variables

| Variable | Required? | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Optional | PostgreSQL connection string for accounts and sync. Without it, the core app works; account routes return "unavailable". |
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Public origin used for canonical links, Open Graph URLs, `sitemap.xml`, and `robots.txt` (e.g. `https://suma.example.com`). Falls back to Vercel's production URL env var, then `http://localhost:3000`. |

---

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) on `0.0.0.0:3000` (localhost + local network). |
| `npm run build` | Production build. |
| `npm run start` | Serve the production build on `0.0.0.0:3000` (localhost + local network). |
| `npm run lint` | ESLint (including React hooks rules). |
| `npm run typecheck` | `tsc --noEmit`. |
| `npm run test` | Vitest unit tests for the question engine, progress model, check-up logic, Gradivo quizzes, high-school curriculum and Generalno učenje progress. |
| `npm run check` | Lint + typecheck + tests. |
| `npm run db:generate` | Generate a new SQL migration from the Drizzle schema. |
| `npm run db:migrate` | Apply migrations in `drizzle/` to `DATABASE_URL`. |

No schema migration was needed for v2 or v3: skill evidence lives inside the existing `users.progress` JSONB document and is validated strictly by the API.

---

## Deploy free (Vercel + Neon or Supabase)

Suma is built so the public site is static/prerendered and only the optional account APIs need a database. That keeps it comfortably inside free hosting tiers.

### 1. Create a free PostgreSQL database

Pick one:
- **Neon** — free tier, serverless Postgres. Copy the pooled connection string (it usually includes `?sslmode=require`).
- **Supabase** — free project; use the connection pooler string (port `6543`).
- **Vercel Postgres / Marketplace** — a Neon-backed database provisioned from the Vercel dashboard.

The `postgres` driver is configured with `prepare: false` and `max: 1` so it works with transaction-mode poolers and serverless functions. The connection is only opened inside API routes when needed.

> Free-tier limits change over time. Check your provider's current limits on bandwidth, storage, and database sleeping before launch. Suma stores only tiny JSON progress documents, so usage should be very small.

### 2. Run the migration against the hosted database

From your machine, with the production `DATABASE_URL` available:

```bash
DATABASE_URL="postgresql://..." npm run db:migrate
```

This creates the `users` and `sessions` tables. Re-run it after pulling future schema changes.

### 3. Import the repository into Vercel

1. Push this repo to GitHub (already at `Gligorijes/Suma`).
2. In Vercel, **Add New → Project → Import** the repo. Next.js is detected automatically.
3. Add environment variables:
   - `DATABASE_URL` = your pooled Postgres URL
   - `NEXT_PUBLIC_SITE_URL` = `https://<your-domain>` (or the `*.vercel.app` URL)
4. Deploy.

No build-time database access is needed. Without `DATABASE_URL`, the deploy still succeeds and all lessons, skill maps, and check-ups work; only optional sync is disabled.

### Other hosts

Any host that runs Next.js 16 with Node 22+ works (for example Netlify, Railway, Fly.io, Render, or a VPS). Requirements:
- Run `npm run build` and `npm start`.
- Provide a PostgreSQL database reachable from the server and run `npm run db:migrate`.
- Set `NEXT_PUBLIC_SITE_URL` to the public origin.

---

## Project structure

```text
src/
  app/
    page.tsx                     Home page with interactive demo
    learn/                       Course map and lesson player routes
    skills/                      Knowledge map page
    checkup/                     Adaptive limits check-up page
    topics/                      Public topics index + prerendered topic pages
    gradivo/                     Serbian grades 1–8: overview, grade pages, lesson pages
    ucenje/                      Generalno učenje hub, srednja-skola/[year]/[lesson] (4 years, 89 lessons), prijemni/{oblasti,simulacije,greske}
    account/                     Optional sync UI
    privacy/                     Plain-English privacy note
    api/
      auth/{me,register,login,logout}/route.ts
      sync/route.ts              Merged progress sync (lessons + skills)
      account/route.ts           Account deletion
    sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx, icon.svg
    layout.tsx, globals.css      Fonts, metadata, global design system
  components/
    app-provider.tsx             Local progress + account/sync client state
    site-header.tsx, site-footer.tsx, site-chrome.tsx
    home/hero-demo.tsx           Live generated demo question
    course-map.tsx               Trail-style map, locks, XP/streak, skill dots
    lesson-player.tsx            Method briefing, question flow, step-by-step feedback, completion
    quiz-runner.tsx              Shared client quiz/practice UI: staged help (first step → full procedure), worked feedback, end review, local best scores
    gradivo-quiz.tsx             "Proveri znanje" 5-question wrapper for Gradivo lessons
    gradivo-practice.tsx         Gradivo 10-question practice wrapper (doubled plan, fresh numbers)
    srednja-quiz.tsx             "Proveri znanje" quiz wrapper for high-school lessons (shuffles authored items)
    srednja-practice.tsx         High-school 10-question practice wrapper (quiz + 5 extra practice items)
    lesson-diagram.tsx           Server-rendered diagram figure (inline SVG, title/desc, caption, optional formula note)
    diagrams/                    SVG renderers: geometry.tsx, graphs.tsx, solids.tsx, shared.tsx
    ucenje-dashboard.tsx         Client progress dashboard for /ucenje (12 levels, 177 lessons, reads suma.gradivo.v1)
    prijemni-player.tsx          Topic-set and timed-simulation player (staged help, timer, auto-submit, review, local best)
    prijemni-overview.tsx        Client dashboard for /ucenje/prijemni (progress, revision plan, areas, simulations, history)
    prijemni-errors.tsx          Error notebook UI (filter, resolve/reopen, remove, clear all)
    skill-map.tsx                Skill cards, prerequisites, mastery overview
    checkup-player.tsx           Adaptive check-up flow + root-gap results
    topic-card.tsx, topic-poster.tsx, topic-action.tsx
    gradivo-text.tsx             Renders Serbian lesson text + stacked fractions
    account-panel.tsx            Sign up / sign in / delete UI
    math-text.tsx, fraction-bar.tsx, logo.tsx
  lib/
    courses.ts                   Topics & lessons (single source of truth)
    gradivo/                     Grades 1–8 lessons (grade1.ts … grade8.ts, index.ts, test)
      quiz/                      249 quiz templates (grade1..8), plans (88 lessons), generator, storage, tests + oracles
    srednja/                     High-school years 1–4 (year1.ts … year4.ts: 19 modules / 89 lessons, each with 5 quiz items), index.ts, quiz.ts, types.ts, tests
      practice/                  5 extra practice items per high-school lesson (year1..4.ts, 445 items; combined into 10-question practice rounds)
    diagrams/                    DiagramSpec union (26 kinds), lesson → diagram map (140 lessons: 62 Gradivo + 78 high-school), tests
    ucenje/                      Roadmap (3 stages, 4 years, 19 modules / 89 topics, FTN & PMF tracks), level progress helpers, metadata, practice tests
    prijemni/                    FTN/PMF entrance prep: 5 areas / 40 authored tasks / 3 simulations (content.ts), question builder, suma.prijemni.v1 storage, stats + dynamic revision plan, errors/actions, tests
    skills.ts                    53-skill graph + prerequisite helpers
    methods.ts                   Worked method briefing for every lesson
    checkup.ts                   Adaptive decision tree + root-gap summary
    progress.ts                  Progress, streak, skill evidence, merge, sanitize
    engine/
      types.ts, rng.ts           Question types + seedable PRNG
      fractions.ts               Rational arithmetic, parsing, comparison
      templates.ts               102 question templates tagged with skills
      generator.ts               Blueprint expansion, de-duplication, validation
      check-answer.ts            Integer/signed/decimal/fraction/choice checking
      session.ts                 Lesson queue, comeback scheduling, XP rules
    db/{schema.ts,index.ts,migrate.ts}
    auth/{password.ts,session.ts,rate-limit.ts}
    api-utils.ts                 Zod schemas, JSON helpers, origin guard
    site.ts                      Site URL + shared SEO constants
docs/
  curriculum.md                  Full 30-module roadmap + implemented status
sledeca-faza.md                  Handoff + plan for the next phase (Serbian)
drizzle/                         SQL migrations (checked in)
```

---

## How the question engine works

1. Each lesson in [`src/lib/courses.ts`](src/lib/courses.ts) declares a blueprint of 10 slots (template + format + count).
2. On lesson start, [`generateLessonQuestions`](src/lib/engine/generator.ts) expands and shuffles those slots and seeds an `Rng` (mulberry32) from `crypto.getRandomValues`.
3. Each template in [`src/lib/engine/templates.ts`](src/lib/engine/templates.ts) generates random numbers (or polynomial coefficients), computes the correct answer in code, builds plausible distractors, and writes a short explanation. The 59 templates in the four detailed topics also return a numbered `steps` array worked out from the same numbers, so the step-by-step solution always matches the question. Every template is registered with the skill it assesses; the generator copies that `skillId` onto every question it produces.
4. A validator checks every question (options are unique and contain the answer, input formats are valid, `steps` has at least two non-empty entries when present). Duplicate prompts are re-rolled.
5. [`checkAnswer`](src/lib/engine/check-answer.ts) accepts equivalent fractions except on questions that explicitly ask for simplest form, checks decimals by numeric value (`9.1` = `9.10`), and accepts negative typed integers on templates that allow them.
6. [`session.ts`](src/lib/engine/session.ts) is a pure state machine:
   - First-try correct: +10 XP and +25 skill mastery.
   - Miss: 0 XP, −20 skill mastery, the question is re-queued three questions later, and the lesson cannot finish until it is answered correctly.
   - Comeback correct: +4 XP and +12 skill mastery.
7. Unit tests in [`src/lib/engine/engine.test.ts`](src/lib/engine/engine.test.ts) generate every lesson across 60 seeds (1,680 lessons / 16,800 questions) and verify answers and distractors against independent parsers/evaluators for every template (including decimal arithmetic, equation solving, polynomial expansion, roots, radical values, and limit evaluation). They also verify that every question in the four detailed topics carries a valid multi-step solution.

### Lesson rules at a glance

| Rule | Value |
| --- | --- |
| Questions per lesson | 10 |
| Method briefing | Opens before question 1; reopen any time from the top bar; no XP effect |
| Step-by-step solutions | Numbered steps after every answer in Decimals & percents, Pre-Algebra, Algebra bridge, and Quadratics (59 templates) |
| First-try correct | +10 XP, +25 skill mastery |
| Correct after a miss | +4 XP, +12 skill mastery |
| Miss | 0 XP, −20 skill mastery |
| Comeback delay | 3 other questions later |
| Multiple-choice options | 4 (2 for larger/smaller or yes/no, 3 for `< > =`) |
| Unlock rule | Previous lesson complete; Arithmetic → Fractions → Decimals & percents → Pre-Algebra → Algebra bridge → Quadratics |
| Daily streak | Any lesson or check-up answer counts; local calendar day; resets after a missed day |
| Skill becomes Strong | Mastery ≥ 75 (e.g. three first-try correct answers from zero) |

### Gradivo quiz engine

- Every lesson in `/gradivo/[grade]/[lesson]` ends with a „Proveri znanje“ card rendered by [`GradivoQuiz`](src/components/gradivo-quiz.tsx) and a matching jump chip in the hero.
- Plans in [`plans.ts`](src/lib/gradivo/quiz/plans.ts) map each of the 88 lessons (`"grade/slug"`) to 5 slots; the generator shuffles slots, re-rolls duplicate prompts, and validates each question with the same `assertValidQuestion` used by the course.
- 249 templates across eight grade files build fresh numbers and Serbian prompts. Computational templates and the hand-written fact pools all return `steps` (≥ 2) and an `explanation`; choice options are shuffled and de-duplicated.
- Every computational template is checked across 60 seeds by independent oracles in [`src/lib/gradivo/quiz/testing/`](src/lib/gradivo/quiz/testing); the fact pools have structural checks (answer present, distractors distinct, non-empty explanations and ≥ 2 steps).
- **High-school lessons** each carry **5 authored quiz items** (89 × 5 = **445 questions**) in `lesson.quiz` and render the same UI through [`SrednjaQuiz`](src/components/srednja-quiz.tsx) / [`QuizRunner`](src/components/quiz-runner.tsx). Every attempt shuffles the question order and choice options deterministically from a fresh seed; questions are a mix of 4-option choices and typed numeric answers (integers, decimals, reduced fractions). The tests verify every quiz across 25 seeds, canonical typed answers, unique options, distractors and steps.
- **Practice rounds (10 questions per lesson):**
  - *Gradivo:* [`GradivoPractice`](src/components/gradivo-practice.tsx) doubles the lesson's quiz blueprint (`buildGradivoPracticePlan`, 10 slots) and calls `generateGradivoPracticeQuiz`; every round gets fresh numbers and 10 duplicate-free questions. Tests verify all 88 doubled plans and generate all 88 lessons across 4 seeds (3,520 practice questions, plus determinism/order variations), checking unique signatures, valid steps, canonical answers and wrong distractors.
  - *High school:* `src/lib/srednja/practice/year1.ts` … `year4.ts` add **5 new practice items per lesson** (89 × 5 = **445 practice items**, all validated for schema, canonical answers, unique options and non-overlapping prompts with the quiz items; at least 2 typed inputs and 1 choice per set). [`SrednjaPractice`](src/components/srednja-practice.tsx) combines `lesson.quiz` + `lesson.practice` into a shuffled 10-question round (`buildSrednjaPracticeQuestions`); tests generate all 89 lessons across 4 seeds (3,560 questions) and verify canonical answers/distractors.
  - *Isolation:* practice best scores go to `store.practice[lessonKey]` in `suma.gradivo.v1` (`recordGradivoPracticeResult`); quiz records in `store.quiz` and the `/ucenje` progress dashboard are untouched by practice, and `suma.progress.v1` / XP are never touched.
- **Procedure-first quiz UI (`QuizRunner`):** before answering a question, students can open **„Pomoć: prvi korak“** (reveals only the first worked step) or **„Prikaži ceo postupak“** (all steps). After any answer, the feedback shows the correct answer, explanation and numbered „Korak po korak“ steps. At the end, **„Pregled postupaka“** lists every question and its full worked procedure; questions answered with help are tagged „uz pomoć“.
- Quizzes and practice deliberately do not touch XP, streaks, skills, unlocks, or `suma.progress.v1`; best score (correct answers out of 5 for quizzes / 10 for practice) and attempts are stored under `suma.gradivo.v1` — Gradivo keys look like `"5/stepeni"`, high-school keys like `"s1/skupovi-i-operacije-sa-skupovima"`.
- **Diagrams:** 26 inline-SVG diagram kinds (number line, Venn, balance, fraction bars, basic lines/shapes/solids, plane shapes, angles, triangles with centres/similarity/Euclid/trig/sine–cosine variants, circle, regular polygon, solids, nets, sections, linear/quadratic/function/transform graphs, unit circle, vectors, analytic circle/line, conics, complex plane, derivative/limit/asymptote/integral graphs, trees, data charts, matrices) are mapped to **140 lessons** (62 Gradivo + 78 high school: every grade 1–8 has at least 4, every high-school year at least 12). They are server-rendered with accessible `<title>`/`<desc>` and captions/formula notes; no client JavaScript or external chart library is added.

### Prijemni module (FTN & PMF entrance prep)

- **Authored content** in [`src/lib/prijemni/content.ts`](src/lib/prijemni/content.ts): **5 areas × 8 = 40 tasks** (`alg-1…8`, `geo-1…8`, `ana-1…8`, `ver-1…8`, `kom-1…8`) and **3 simulations** (`sim-ftn` 20 min / 10 tasks, `sim-pmf` 25 min / 10 tasks, `sim-final` 30 min / 12 tasks = **32 slots**). Every task has a Serbian Latin prompt, a title, difficulty, canonical answer (choice options are unique and exactly 4; typed answers are integer, decimal or reduced fraction), an explanation and ≥ 2 worked steps. Every area mixes typed and choice questions. Simulations reference real task ids and cover all five areas.
- **Question builder** in [`src/lib/prijemni/quiz.ts`](src/lib/prijemni/quiz.ts): `buildPrijemniQuestions(tasks, seed)` maps each authored task to the shared engine `Question` shape (`id` = task id, `templateId: "prijemni"`), shuffles choice options deterministically per seed, and validates/creates canonical typed-input metadata. Tests generate all 40 tasks across 10 seeds (400 questions) plus simulation papers and verify determinism, distractors, canonical answers and option-order variation.
- **Topic mode vs simulation mode** ([`src/components/prijemni-player.tsx`](src/components/prijemni-player.tsx)):
  - *Topic sets* are untimed: staged help before answering („Pomoć: prvi korak“ → „Prikaži ceo postupak“), immediate correct/incorrect feedback with the correct answer and full worked steps, then an end-of-round review with an „uz pomoć“ tag for assisted questions. Wrong answers enter the error notebook.
  - *Simulations* start a countdown from an absolute deadline: no help, procedure or feedback until submission, answers are confirmed once and cannot be changed, the student can finish early, and the attempt auto-submits at 0:00. Unanswered tasks count as wrong and enter the error notebook; the result shows score/percentage, time used, best score, a per-area breakdown and a full procedure review.
- **Local store** in [`src/lib/prijemni/storage.ts`](src/lib/prijemni/storage.ts): key **`suma.prijemni.v1`**, shape `{ version: 1, topics, simulations, errors, history }`, with robust `parsePrijemniStore` sanitization (ASCII ids, integer bounds, capped maps/history), `recordPrijemniAttempt` (best score, attempts, answer history cap 60, error add/update), and pure notebook actions (`resolvePrijemniError`, `removePrijemniError`, `clearPrijemniErrors`). Wrong or unanswered tasks are added/reopened; a correct answer to a tracked task marks that error resolved without counting as a new mistake. It is completely separate from `suma.gradivo.v1` and `suma.progress.v1`.
- **Stats and dynamic revision plan** in [`src/lib/prijemni/progress.ts`](src/lib/prijemni/progress.ts): `computePrijemniStats` summarises completed areas/simulations, attempts, average best score and unresolved errors; `buildRevisionPlan` prioritises pending errors, weak/medium/unattempted areas and simulations, and produces a maintenance plan when everything is strong. `formatClock` / `formatDurationLabel` drive timers and time labels.
- **Routes and UI:** `/ucenje/prijemni` (hero, live overview, 5 areas, 3 simulations, history, revision plan, FTN/PMF tracks), `/ucenje/prijemni/oblasti/[area]` (5 static pages), `/ucenje/prijemni/simulacije/[simulation]` (3 static pages) and `/ucenje/prijemni/greske` (error notebook with pending/all filters, resolve/reopen, remove and clear-all). All use `dynamicParams = false`, Serbian metadata/OG/JSON-LD, are in the footer/sitemap, and Stage 3 on `/ucenje` is marked „Dostupno“ with a direct CTA.

---

## Data and privacy summary

- **Without an account:** course progress lives in one `localStorage` key (`suma.progress.v1`) holding `{ version, xp, streak, lessons, skills, updatedAt }`. Gradivo and high-school quiz and practice results use a separate local key (`suma.gradivo.v1`: `{ version: 1, read: [], quiz: { "5/stepeni": { best, attempts }, "s1/slug": { best, attempts } }, practice: { "5/stepeni": { best, attempts }, "s1/slug": { best, attempts } } }`), are not synced, and are read locally by the `/ucenje` dashboard to compute quiz progress (practice records are deliberately ignored by the dashboard). Old stores without `practice` load with an empty map. The entrance-prep module has its own local key (`suma.prijemni.v1`: `{ version: 1, topics, simulations, errors, history }` with topic/simulation best scores + attempts, tracked errors with `wrongCount`/`resolved`, and the last 60 attempts); it is never synced and never alters the other keys. No cookies, no analytics, no ad scripts.
- **With an account:** PostgreSQL stores `users(username, password_hash, progress jsonb, created_at, updated_at)` and `sessions(token_hash, user_id, expires_at, created_at)`. A browser holds one HTTP-only session cookie.
- **Deletion:** the account page's Delete account flow verifies the password and deletes the `users` row; foreign-key cascade removes sessions.
- **Rate limiting:** login, registration, and account deletion use a small in-memory fixed-window limiter keyed by IP/username. On serverless hosts each instance has its own memory, so add a platform WAF/firewall rule if you need stronger brute-force protection.
- **No password recovery:** because Suma deliberately collects no email, there is no "forgot password" flow. The signup form tells learners this and recommends a password manager.

---

## Testing

```bash
npm run check
npm run build
```

The suite has **11 test files / 89 tests**:
- **Engine (16 tests):** fraction utilities; template/skill registration; graph validity (53 skills, no cycles, every prerequisite exists, every skill is practised in its primary lesson); 60-seed generation of all 28 lessons with independent answer oracles for all 102 templates including decimal arithmetic, integer operations, linear equations, slopes, factoring, quadratics, rational/radical expressions, and limits; step-by-step solution coverage for every question in the four detailed topics and validation of malformed steps; answer checking (including decimal and signed-integer input); input sanitizing; lesson session flow (XP, comeback delay, repeated misses, missed final question, ignored duplicate submissions).
- **Methods (2 tests):** every lesson has a complete method briefing (kid-simple "in plain words" explanation, "why you'll use it" sentence with three real-life uses, precise idea, steps, worked example with notes, answer, and watch-out); methods match real lessons and Algebra bridge/Quadratics lessons carry full multi-step procedures.
- **Progress (17 tests):** local-day date math across month/year/leap-year boundaries; streak creation, continuation, idempotence, and reset; completion records; sequential unlocking across all six topics; keeping legacy started topics unlocked after new topics are inserted; sanitizing malformed progress and skill evidence; merging lessons and skills without double-counting; mastery scoring and check-up evidence.
- **Check-up (12 tests):** step/template/skill alignment; all adaptive paths across seeds; factoring vs rational-expression vs conjugate vs radical gap attribution; root-gap pruning; locked recommendation metadata; question limits (4–8); ignored invalid transitions.
- **Gradivo (5 tests):** 8 grades with exact lesson counts (88 lessons, 39 units); every lesson has plain talk, why + 3 uses, at least 3 rules, 2 worked examples with steps, 2+ watch-outs and 3+ key points; unique slugs/hrefs, valid practice links, balanced `[[a/b]]` fraction markup with no placeholders; required curriculum keywords covered in every grade (sets, fractions, divisibility, angles, integers, Pythagoras, polynomials, similarity, solid geometry, etc.); previous/next lesson navigation and grade-scoped lookups.
- **Gradivo quiz (9 tests):** every one of the 88 lessons has a 5-question plan and every registered template is used; unique grade-prefixed templates; 60-seed generation of all 88 lesson quizzes (26,400 questions) plus direct template × format runs, verified with independent oracles for every computational template (and structural checks for the fact pools) — answers, distractors, steps, canonical `checkAnswer`, duplicate-free; seed determinism; signed fraction/decimal input helpers; `localStorage` sanitizing and best-score recording.
- **Generalno učenje (5 tests):** three stages (all three available — elementary, high school and entrance prep with 40 tasks + 3 simulations), four high-school years (19 unique modules, 89 lesson topics), FTN/PMF tracks, core goals and five-step study loop validated with no placeholders; progress helpers across elementary and high-school levels for completed quizzes, attempts, best-score average, next unfinished lesson (including the move from the last elementary lesson to the first high-school lesson), weakest-lesson suggestion, zero-attempt records, replays and perfect runs; real metadata covers 12 levels / 177 lessons (88 elementary + 89 high school) with unique quiz keys.
- **Srednja škola (5 tests):** 4 years, 19 modules and 89 lessons match the roadmap titles/order; every lesson has plain talk, why + 3 uses, at least 3 rules with 2+ formulas, 2 worked examples with steps, 2+ watch-outs and 3+ key points; unique slugs/hrefs/quiz keys, balanced `[[a/b]]` markup, Latin-script content with no placeholders; every lesson has exactly 5 quiz items (4-option choices or typed integers/decimals/reduced fractions, at least 2 input + 1 choice), canonical answers, valid distractors and ≥ 2 steps; 25-seed generation of all 89 lesson quizzes (11,125 questions) is deterministic, shuffled, duplicate-free and passes canonical answer checks; helpers, themes, prev/next navigation and `s1/…`–`s4/…` storage keys work (malformed `s0`/`s5` keys are rejected, and parsed stores include `practice: {}`).
- **Practice rounds (7 tests):** every one of the 89 high-school lessons has 5 extra practice items (445 total) with unique prompts against its quiz items, ≥ 2 typed inputs + 1 choice, canonical answers, valid distractors and ≥ 2 steps; 4-seed generation of all 89 combined 10-question practice rounds (3,560 questions) is shuffled, deterministic, duplicate-free and passes canonical answer checks, and a short practice pool is rejected; every one of the 88 Gradivo quiz plans doubles to 10 slots without mutating the original, 4-seed generation of all 88 Gradivo practice rounds (3,520 questions) is valid with fresh numbers, deterministic and varied; practice records live under `store.practice`, keep max best/attempts, sanitize untrusted data, remain backward compatible with old stores without `practice`, and never change quiz records, dashboard progress or `suma.progress.v1`.
- **Lesson diagrams (3 tests):** every diagram-map key refers to a real Gradivo or high-school lesson (140 diagrams: 62 Gradivo + 78 high-school; ≥ 4 per elementary grade and ≥ 12 per high-school year); all 26 diagram kinds are used; captions/notes/parameters are clean (no placeholders, Cyrillic or malformed `[[ ]]`); every mapped diagram renders server-side via `LessonDiagram` as an accessible `<svg role="img">` with `<title>`, `<desc>`, viewBox, figure caption, drawing primitives/text and no `NaN`/`Infinity`/`undefined` values (and a non-trivial SVG body, so blank renders are caught).
- **Prijemni (8 tests):** 5 areas / 40 tasks / 3 simulations / 32 simulation slots with unique ids and slugs; every task has clean Serbian Latin prompt/title/explanation and ≥ 2 steps, Latin-script content with no placeholders or malformed `[[ ]]`, canonical integer/decimal/reduced-fraction answers or exactly 4 unique options containing the answer, and each area mixes ≥ 2 typed inputs and ≥ 1 choice; simulations reference real unique tasks and cover all five areas; `buildPrijemniQuestions` generates deterministic, valid `Question` objects for all 40 tasks across 10 seeds (400 questions; canonical answers, distractors, shuffled options, option-order variation) and simulations preserve paper order; `recordPrijemniAttempt` keeps best scores/attempts, records history (capped at 60), adds/reopens wrong and unanswered tasks and auto-resolves tracked errors on a correct answer; untrusted `suma.prijemni.v1` JSON is sanitized (ASCII ids, bounds, bad records, map/history caps) and round-trips; notebook actions resolve/reopen/remove/clear are pure; stats, an empty/weak/strong/maintenance dynamic revision plan and clock/duration formatting work across scenarios.

---

## Design decisions and honest trade-offs

- **A vertical slice, not 30 half-built courses.** The full curriculum proposal covers 30 modules. Building that breadth thinly would be worse than building one trustworthy path from arithmetic through quadratics and the first limits. v3 implements 53 skills across Arithmetic, Fractions, Decimals & percents (Module 3), Pre-Algebra (Modules 4–6), Algebra bridge (Modules 8–9, 11, and a Calculus 1 limits preview), and Quadratics (Module 10). [`docs/curriculum.md`](docs/curriculum.md) keeps the complete 30-module map with status labels and recommended next slices.
- **Two languages, on purpose.** The interface and the game-like practice course are in English; Gradivo is written in Serbian because it mirrors the national curriculum and the exact terms children meet in school. Keeping Gradivo content data-driven (one file per grade) makes it easy to add an English translation later without touching the UI.
- **Gradivo quizzes are formative, not the course.** The 5-question quiz at the end of each Serbian lesson gives instant feedback, worked steps, and a best score, but it never touches XP, skill mastery, unlocking, or account sync. It lives in its own template registry and plan map so the English course blueprint (102 templates, 53-skill graph) stays intact.
- **One hub, honest statuses.** `/ucenje` shows the complete path to FTN/PMF: stage 1 (grades 1–8, 88 lessons), stage 2 (high-school years 1–4, 89 lessons, 19 modules) and stage 3 (the Prijemni module: 5 areas, 40 authored tasks, 3 timed simulations, error notebook and revision plan) are all fully available — no dead links and no fake progress. Stage 1–2 progress comes from local quiz records (`suma.gradivo.v1`) and Stage 3 progress from its own `suma.prijemni.v1`. The high-school lessons and entrance tasks are real authored content, not placeholders; the roadmap plan in `roadmap.ts` is kept and tested as the source of truth for module/lesson titles and order.
- **Entrance prep is practice under exam conditions.** Topic sets are deliberately untimed and allow staged help + full procedures, mirroring the formative quiz/practice philosophy; timed simulations remove help and feedback until submission, lock confirmed answers, auto-submit at 0:00, count unanswered questions as wrong and show a per-area breakdown so students rehearse tempo and exam decisions, not just content. Every mistake goes to the error notebook with the worked procedure, and a later correct answer to the same task auto-resolves it. The trade-off is a curated bank (40 tasks, 3 simulations, 32 slots) rather than hundreds of generated items — every task is authored with canonical answers and steps, and the data lives in `src/lib/prijemni/content.ts` so new areas/tasks/simulations can be added and are validated by the test suite.
- **Practice is extra, not a second scoreboard.** Each lesson keeps the 5-question „Proveri znanje“ quiz as the formative check that feeds the `/ucenje` dashboard. The 10-question practice round lives beside it, stores its own best score under `practice` (never touching `quiz`, dashboard stats or XP) and gives students more repetitions without inflating completion. Gradivo practice is generated fresh from the doubled plan; high-school practice combines the quiz items with 5 newly authored items per lesson (445 extra questions).
- **Procedure before answers.** The quiz/practice runner makes the worked procedure visible before answering in stages (first step, then all steps), shows the full explanation + numbered steps after every answer, and ends with a review of all questions and procedures. The trade-off is that opening the full procedure reveals the solution; that is intentional in a formative, no-stakes quiz, so the runner tags assisted questions in the review instead of pretending the answer was unaided.
- **Diagrams are inline SVG, not an external chart library.** A typed `DiagramSpec` union and server-rendered React SVG components keep all 140 diagrams static, accessible (`<title>`/`<desc>`, visible caption, optional formula note), responsive inside the existing figure card, and testable in Node via `renderToStaticMarkup`; no client JavaScript or third-party chart bundle is shipped.
- **Plain words, purpose, then procedure.** Learners of any age disengage when a rule feels arbitrary. Every lesson therefore starts with a kid-simple explanation in everyday words and an honest answer to "what is this for?", and only then the worked method; every question in the four detailed topics expands into numbered steps from the same numbers. The trade-off is a little more reading before the first question; the method screen is one click to skip and one tap (the book icon) to reopen, and it never costs XP or blocks progress.
- **Strict topic unlocking** runs through all six topics: Arithmetic → Fractions → Decimals & percents → Pre-Algebra → Algebra bridge → Quadratics. The check-up can find an Algebra-bridge gap in a brand-new learner; in that case it shows the root gap, explains which topic unlocks the lesson, and sends the learner to their next unlocked step. A topic that is already started stays open when new topics are inserted before it in a later release. This is honest, though a future "place-out challenge" could let returning learners unlock a topic early.
- **The check-up is a deterministic decision tree, not a psychometric model.** It is transparent, testable, and free to run. A Bayesian knowledge-tracing model over the same evidence is the natural upgrade later.
- **Mastery scores are a simple heuristic** (+25 / +12 / −20), not a formal measurement model. They are deliberately stored per skill so a more sophisticated model can replace the formula without changing the data shape.
- **Expression and root-set answers are multiple choice for now.** The current engine accepts integers, signed integers, fractions, decimals, and choices. Typed polynomial equivalence (e.g., accepting both `(x+3)(x+4)` and `x²+7x+12`) and flexible root-set entry need a symbolic checker; numeric inputs already cover limits, equations with one numeric answer, and foundation skills. This is the next engine investment before expanding into graphing, systems, and trig.
- **No email is a feature and a limitation.** Minimal data is preserved, at the cost of password recovery. Don't add email unless recovery becomes essential.
- **Merge semantics.** Sync is snapshot-based. XP and skill mastery take the maximum, completions are unioned, and check-up verdicts come from the latest check-up. Two offline devices earning different XP keep the higher total rather than the sum; an event log would be the upgrade for exact multi-device accounting.
- **Rate limiting is best-effort in memory.** Add a platform WAF or shared store if auth traffic grows.
- **Question generation happens in the browser.** Practice is instant and answers are not sent to the server, though a determined learner could inspect client code. Acceptable for a free learning tool.

---

## License / attribution

Built as an original project for Suma. Fonts are served through `next/font` from Google Fonts (Bricolage Grotesque, DM Sans, JetBrains Mono); icons are from Lucide. No Duolingo assets or branding are used.
