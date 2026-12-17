# Suma

**Short, game-like math lessons that are free forever.** No ads, no paywall, no hearts or energy limits, and no account required.

Suma is a full-stack Next.js app for learning math through 10-question lessons. Questions are generated from templates with random numbers, answers are calculated by code, and wrong answers come back later in the same lesson. Version 1 ships with two courses: **Arithmetic** and **Fractions**.

- **Live repo:** [github.com/Gligorijes/Suma](https://github.com/Gligorijes/Suma)
- **Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, PostgreSQL, Drizzle ORM
- **Hosting target:** Vercel Hobby (or any Next.js host) + a free PostgreSQL database such as Neon or Supabase

---

## What's included

### Learning experience
- **Course map** with 2 topics and 12 lessons. Topics and lessons unlock strictly in order: Arithmetic first, then Fractions; each completed lesson opens the next.
- **10 questions per lesson**, mixing multiple choice and typed answers. Replaying a lesson generates new numbers.
- **Question engine** in [`src/lib/engine`](src/lib/engine): 43 question templates cover addition, subtraction, multiplication, division, order of operations, fraction basics, equivalent fractions, comparing fractions, like-denominator addition/subtraction, and fractions of amounts.
- **Instant feedback** after every answer, with a short explanation and the correct answer when you miss one.
- **Comeback queue**: a missed question reappears three questions later. Keep missing it and it keeps coming back, so every question is eventually answered correctly before the lesson ends.
- **XP and daily streak**, with no limits that block learning:
  - +10 XP for a first-try correct answer, +4 XP for fixing a comeback, 0 for a miss.
  - Any answered question counts as daily practice. Streaks follow the learner's local calendar day and reset after a missed day.
  - Replays always earn XP again. There are no hearts, timers, energy meters, or daily caps.
- **Fractions rendered properly** with stacked fractions and a shaded fraction-bar visual.
- **Lesson player** with segmented progress, keyboard shortcuts (1–4 to pick an option, Enter to check/continue), accessible feedback, and a distraction-free layout.
- **Completion summary** with XP earned, first-try accuracy, comebacks fixed, and a shortcut to the next lesson.

### Progress and optional sync
- **No login needed.** XP, streak, completed lessons, and best scores are saved in `localStorage` under `suma.progress.v1`.
- **Optional account** with just a **username and password**:
  - No email, real name, phone number, birth date, or third-party auth.
  - Passwords hashed with salted scrypt; never stored or logged in plain text.
  - Random 256-bit session tokens; only their SHA-256 hash is stored in PostgreSQL.
  - HTTP-only, SameSite=Lax cookie (`suma_session`), 30-day expiry, Secure in production.
  - Signing up carries local progress into the account. Signing in merges local progress with the server copy.
  - Sync merges snapshots: higher XP, best accuracy per lesson, union of completed lessons, and the most recent streak. A stale tab cannot erase progress made elsewhere.
  - Delete account from the account page (password-confirmed) removes the user, sessions, and synced progress; local browser progress remains.
- **Graceful without a database.** If `DATABASE_URL` is not configured, the entire learning experience still works; the account page explains that sync is not switched on.

### Public pages and discoverability
- Server-rendered public pages: `/topics`, `/topics/arithmetic`, `/topics/fractions`, plus home and `/learn`.
- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter metadata, and a generated 1200×630 OG image.
- Topic pages include structured data (`Course`, `BreadcrumbList`, `FAQPage`), objectives, lesson plan, a worked sample question, FAQs, and internal links.
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, and an SVG favicon.
- Lesson and account pages are marked `noindex`; lesson URLs are intentionally excluded from the sitemap.
- Public topic pages are prerendered, so crawlers receive complete HTML—objectives, lesson plan, sample question, and FAQs—without running JavaScript.

### Design
- Original visual language: warm graph-paper backgrounds, cobalt/coral/sun palette, chunky display type (Bricolage Grotesque), DM Sans body text, JetBrains Mono labels, offset hard shadows, tape and ticket details.
- No Duolingo assets, mascots, layouts, or colors were copied.
- Mobile-first: single-column lesson options on small phones, thumb-friendly bottom action bar, collapsible mobile menu, safe-area padding, reduced-motion support.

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
| `npm run dev` | Start the local dev server (Turbopack). |
| `npm run build` | Production build. |
| `npm run start` | Serve the production build. |
| `npm run lint` | ESLint (including React hooks rules). |
| `npm run typecheck` | `tsc --noEmit`. |
| `npm run test` | Vitest unit tests for the question engine and progress model. |
| `npm run check` | Lint + typecheck + tests. |
| `npm run db:generate` | Generate a new SQL migration from the Drizzle schema. |
| `npm run db:migrate` | Apply migrations in `drizzle/` to `DATABASE_URL`. |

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

This creates the `users` and `sessions` tables. Re-run it after pulling future schema changes. If you prefer, add `npm run db:migrate` as a manual deploy step in CI; Vercel's build command only runs `next build`.

### 3. Import the repository into Vercel

1. Push this repo to GitHub (already at `Gligorijes/Suma`).
2. In Vercel, **Add New → Project → Import** the repo. Next.js is detected automatically.
3. Add environment variables:
   - `DATABASE_URL` = your pooled Postgres URL
   - `NEXT_PUBLIC_SITE_URL` = `https://<your-domain>` (or the `*.vercel.app` URL)
4. Deploy.

No build-time database access is needed. Without `DATABASE_URL`, the deploy still succeeds and all lessons work; only optional sync is disabled.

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
    topics/                      Public topics index + prerendered topic pages
    account/                     Optional sync UI
    privacy/                     Plain-English privacy note
    api/
      auth/{me,register,login,logout}/route.ts
      sync/route.ts              Merged progress sync
      account/route.ts           Account deletion
    sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx, icon.svg
    layout.tsx, globals.css      Fonts, metadata, global design system
  components/
    app-provider.tsx             Local progress + account/sync client state
    site-header.tsx, site-footer.tsx, site-chrome.tsx
    home/hero-demo.tsx           Live generated demo question
    course-map.tsx               Trail-style map, locks, XP/streak overview
    lesson-player.tsx            Question flow, feedback, completion
    topic-card.tsx, topic-poster.tsx, topic-action.tsx
    account-panel.tsx            Sign up / sign in / delete UI
    math-text.tsx, fraction-bar.tsx, logo.tsx
  lib/
    courses.ts                   Topic & lesson definitions (single source of truth)
    progress.ts                  Progress types, streak logic, unlock rules, merge, sanitize
    engine/
      types.ts, rng.ts           Question types + seedable PRNG
      fractions.ts               Rational arithmetic, parsing, comparison
      templates.ts               43 question templates; computes every answer
      generator.ts               Blueprint expansion, de-duplication, validation
      check-answer.ts            Integer/fraction/choice answer checking
      session.ts                 Lesson queue, comeback scheduling, XP rules
    db/{schema.ts,index.ts,migrate.ts}
    auth/{password.ts,session.ts,rate-limit.ts}
    api-utils.ts                 Zod schemas, JSON helpers, origin guard
    site.ts                      Site URL + shared SEO constants
drizzle/                         SQL migrations (checked in)
```

---

## How the question engine works

1. Each lesson in [`src/lib/courses.ts`](src/lib/courses.ts) declares a blueprint of 10 slots (template + format + count).
2. On lesson start, [`generateLessonQuestions`](src/lib/engine/generator.ts) expands and shuffles those slots and seeds a `Rng` (mulberry32) from `crypto.getRandomValues`.
3. Each template in [`src/lib/engine/templates.ts`](src/lib/engine/templates.ts) generates random numbers, computes the correct answer in code, builds plausible distractors, and writes a short explanation.
4. A validator checks every question (options are unique and contain the answer, input formats are valid). Duplicate prompts are re-rolled.
5. [`checkAnswer`](src/lib/engine/check-answer.ts) accepts equivalent fractions except on questions that explicitly ask for simplest form.
6. [`session.ts`](src/lib/engine/session.ts) is a pure state machine:
   - First-try correct: +10 XP.
   - Miss: 0 XP, the question is re-queued three questions later, and the lesson cannot finish until it is answered correctly.
   - Comeback correct: +4 XP.
   - Choices update immediately after **Check answer**; typed answers also submit with Enter.
7. Unit tests in [`src/lib/engine/engine.test.ts`](src/lib/engine/engine.test.ts) generate every lesson across 60 seeds (720 lessons / 7,200 questions) and verify answers against independent oracles for each template, plus session and comeback behavior.

### Lesson rules at a glance

| Rule | Value |
| --- | --- |
| Questions per lesson | 10 |
| First-try correct | +10 XP |
| Correct after a miss | +4 XP |
| Comeback delay | 3 other questions later |
| Options per multiple-choice question | 4 (or 2 for "which is larger"/"yes or no", 3 for `< > =`) |
| Unlock rule | Previous lesson complete; Fractions requires all six Arithmetic lessons |
| Daily streak | Any answered question counts; local calendar day; resets after a missed day |

---

## Data and privacy summary

- **Without an account:** one `localStorage` key (`suma.progress.v1`) holds `{ version, xp, streak, lessons, updatedAt }`. No cookies, no analytics, no ad scripts.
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

The unit suite covers:
- Fraction arithmetic, parsing, and reduction.
- Every lesson blueprint and every template against independent answer oracles across 60 seeds, including distractor validity and duplicate checks.
- Answer checking (equivalent fractions, simplest-form strictness, integers, choices).
- Lesson session flow: XP, comeback insertion delay, repeated misses on the same question, missed final question, ignored duplicate submissions.
- Local-day date math across month/year/leap-year boundaries.
- Streak creation, continuation, same-day idempotence, and reset after a gap.
- Completion records, best accuracy, replay counts.
- Sequential unlocking of lessons and topics, topic CTA state, fully complete course state.
- Sanitizing malformed/oversized progress and dropping unknown lesson IDs.
- Merging local and server snapshots without double-counting XP.

---

## Design decisions and honest trade-offs

- **Strict linear unlocking** is implemented as requested, including Fractions after Arithmetic. It makes the learning path coherent, but it also means someone who only wants fractions practice must finish six arithmetic lessons first (about 35 minutes). If retention data shows that's too strict, a small diagnostic "place-out" or letting fractions unlock after 4 of 6 arithmetic lessons would be the first thing to test.
- **No email is a feature and a limitation.** It keeps data minimal, but removes password recovery and email verification. Username + password + optional password manager is the right trade-off for v1; don't add email unless you truly need recovery.
- **Merge semantics.** Sync is snapshot-based, not an event log. Merging uses max XP (so syncing twice never double-counts), best accuracy per lesson, union of completed lessons, and the most recent streak. If two offline devices earn different XP before syncing, the account keeps the higher total rather than the sum. That is predictable and safe for v1; an event-sourced log would be the upgrade path for exact multi-device accounting.
- **No DB means no accounts.** Public pages, lessons, local progress, XP, and streaks all remain fully functional, which keeps local development and static previews easy.
- **Rate limiting is best-effort in memory.** Suitable for a free v1; put auth routes behind a platform firewall/WAF or add a shared store (e.g. Redis) if traffic grows.
- **Question generation happens in the browser.** That makes practice instant and avoids sending answers to the server, at the cost of the correct answer being technically inspectable in client code. That's acceptable for a free learning tool.

---

## License / attribution

Built as an original project for Suma. Fonts are served through `next/font` from Google Fonts (Bricolage Grotesque, DM Sans, JetBrains Mono); icons are from Lucide. No Duolingo assets or branding are used.
