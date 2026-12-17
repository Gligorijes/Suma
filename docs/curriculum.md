# Suma curriculum map & roadmap

This document captures the long-range curriculum proposal for Suma and shows what is actually implemented today. The guiding rule: **the full map is a scope map, not a single linear course.** The app has complementary layers: **Gradivo**, a complete written textbook for the Serbian elementary-school programme (grades 1–8); **Generalno učenje**, the Serbian path that includes the complete four-year high-school mathematics curriculum (`/ucenje/srednja-skola`, 89 lessons) and the implemented FTN/PMF entrance preparation (`/ucenje/prijemni`, 5 thematic areas, 40 tasks, 3 timed simulations, error notebook); and the English game-like practice course, which models learning as a graph of 53 skills with explicit prerequisites and adds practice along one vertical slice at a time.

## Gradivo: full grades 1–8 curriculum (Serbian)

`/gradivo` implements the entire Serbian elementary-school math programme as detailed written lessons in Serbian, organised by grade (1–8. razred), thematic unit and lesson. Source files live in [`src/lib/gradivo/`](../src/lib/gradivo/): `grade1.ts` … `grade8.ts`, shared types and helpers in `index.ts`, and structural/curriculum tests in `gradivo.test.ts`. The quiz engine for the lessons lives in [`src/lib/gradivo/quiz/`](../src/lib/gradivo/quiz/): `templates/grade1.ts` … `grade8.ts`, `plans.ts`, `generator.ts`, `storage.ts`, and `gradivo-quiz.test.ts` with independent oracles under `testing/`.

**Scale:** 8 grades · 39 units · 88 lessons · 88 lesson quizzes (5 questions each) · 249 quiz templates.

| Grade | Units | Lessons | Coverage highlights |
| --- | --- | --- | --- |
| 1. razred | 4 | 10 | Position and relations, sets and ∈/∉/⊆, points/lines/shapes/solids, numbers to 10, 20 and 100, addition and subtraction, length, money, time. |
| 2. razred | 4 | 10 | ± to 100 with regrouping, expressions, equations and inequalities, multiplication and division (tables, properties, ×/÷ by 0 and 1), order of operations, halves/quarters/tenths, line/ray/segment, perimeter, symmetry, mm/km, clock, kg/g, litre. |
| 3. razred | 5 | 11 | Place value and rounding to 1000, Roman numerals, written ± and ×/÷ by one digit, division with remainder, harder equations/inequalities, fractions (numerator/denominator, comparison, part of a whole), angles, types of lines, triangles, circle and circumference, unit conversion. |
| 4. razred | 5 | 10 | Multi-digit numbers, sets N and N₀, decimal number system, written operations with multi-digit numbers, properties/expressions/equations/inequalities, rectangle and square construction and perimeter, area and its units (m², ar, hectare, km²), cube and cuboid surface area, volume (m³, cm³, dm³), tables and bar charts. |
| 5. razred | 5 | 12 | Sets (∪, ∩, ∖, Venn diagrams), powers, divisibility rules (2, 3, 4, 5, 9, 10, 25), primes and prime factorisation, GCD (NZD) and LCM (NZS), basic geometry and circle terms, angles (degrees/minutes/seconds, adjacent/vertical/corresponding, bisectors), expanding/simplifying/comparing fractions and decimals, all four operations with fractions and decimals, equations and inequalities in Q+. |
| 6. razred | 5 | 11 | Integers Z (opposites, absolute value, comparison, all operations, equations/inequalities), triangle angle sums and side–angle relations, congruence (SUS, USU, SSS, SSU) and constructions, significant points (circumcenter, incenter, centroid, orthocenter), rational numbers Q, operations in Q, complex fractions and equations/inequalities, parallelograms/rectangle/rhombus/square, trapezoid and deltoid, area formulas for quadrilaterals and triangles. |
| 7. razred | 6 | 12 | Square roots and real numbers R (irrationals, approximation), operations with roots (partial extraction, rationalising), Pythagoras and applications, distance between points, monomials and polynomials, special product formulas and factorisation (GCF, formulas, grouping), polygons (angle sums, diagonals, regular polygons), circle (circumference, arc, sector, annulus), coordinate system and direct proportionality, inverse proportionality, percentages and simple interest, mean/median/mode and probability. |
| 8. razred | 5 | 12 | Similarity and Thales' theorem, right-triangle similarity and Euclid's theorems, linear equations (parameters, absolute values, word problems), linear inequalities and intervals, linear function (domain, graph, zero, sign, monotonicity), systems of linear equations (graphical, substitution, elimination, discussion, word problems), prism, pyramid, cylinder, cone and sphere (elements, nets/sections, surface area and volume). |

Every lesson uses the same structure, rendered by `/gradivo/[grade]/[lesson]`:

1. **Prosto objašnjenje** — kid-simple explanation with an everyday picture.
2. **Čemu ovo služi?** — one-sentence purpose plus three concrete real-life uses.
3. **Pojmovi i pravila** — 3–6 rule/definition cards with highlighted formula boxes.
4. **Rešeni primeri** — at least two worked examples with numbered steps, a note per line, and the final answer.
5. **Pazi!** — common mistakes.
6. **Zapamti** — short recap.
7. **Dijagram** (62 visually rich lessons) — an inline SVG figure with accessible `<title>`/`<desc>`, caption and optional formula note: number lines, Venn diagrams, shapes, angles, triangles, circles, solids/nets/sections, fraction bars, balance scales, graphs, charts and matrices.
8. **Vežba u kursu** — links to matching English practice lessons where one exists.
9. **Proveri znanje** — a 5-question quiz generated fresh from 249 quiz templates (166 support typed answers and choices, 83 are choice-only), with a staged help panel before answering (first step → full worked procedure), instant feedback, an explanation, a numbered step-by-step solution, an end-of-quiz „Pregled postupaka“ review, replay with new numbers, and a best score saved locally (`suma.gradivo.v1`). It is formative and has no effect on XP, skills, unlocking, or the course progress key (`suma.progress.v1`).
10. **Vežba** — a 10-question practice round generated fresh from the doubled lesson plan (10 slots, new numbers every round), with the same help/procedure/review UI and a separate local best score under `store.practice` in `suma.gradivo.v1`; practice never changes quiz records, dashboard progress or XP.

The data is validated by tests: required keywords for every grade (matching the official programme list), minimum structure per lesson, balanced `[[a/b]]` stacked-fraction markup, valid practice links, and grade-scoped previous/next navigation. The quiz suite covers all 88 lesson plans and 249 templates across 60 seeds (26,400 generated lesson questions plus direct template × format runs), using independent oracles for the computational templates. Practice tests cover all 88 doubled plans and 4-seed generation of 3,520 ten-question practice questions, plus storage isolation (`practice` vs `quiz`).

## Generalno učenje — put od 1. razreda do fakulteta

`/ucenje` is the „Generalno učenje“ hub that turns Suma into a long-term path toward technical and natural-science faculties (FTN, PMF and related schools): elementary school (grades 1–8), high school (years 1–4) and the FTN/PMF entrance preparation. Sources: high-school lessons, quizzes, types and tests in [`src/lib/srednja/`](../src/lib/srednja/); entrance-prep content, question builder, store, plan and tests in [`src/lib/prijemni/`](../src/lib/prijemni/); hub/roadmap helpers in [`src/lib/ucenje/`](../src/lib/ucenje/); pages under [`src/app/ucenje/`](../src/app/ucenje/); shared quiz UI in [`src/components/quiz-runner.tsx`](../src/components/quiz-runner.tsx), [`gradivo-quiz.tsx`](../src/components/gradivo-quiz.tsx) and [`srednja-quiz.tsx`](../src/components/srednja-quiz.tsx); the Prijemni UI in [`src/components/prijemni-player.tsx`](../src/components/prijemni-player.tsx), [`prijemni-overview.tsx`](../src/components/prijemni-overview.tsx) and [`prijemni-errors.tsx`](../src/components/prijemni-errors.tsx); the dashboard in [`src/components/ucenje-dashboard.tsx`](../src/components/ucenje-dashboard.tsx).

**Scale:** 3 stages · 12 levels (8 elementary grades + 4 high-school years) · 177 lessons · 177 five-question quizzes + 177 ten-question practice rounds (88 elementary + 89 high school; 445 authored high-school quiz questions + 445 extra high-school practice questions = **890 authored high-school items**) · 140 lessons with diagrams across 26 SVG diagram kinds · 19 high-school modules · **Prijemni: 5 thematic areas · 40 authored entrance-style tasks · 3 timed simulations (32 slots) · error notebook · dynamic revision plan** · 2 entrance tracks (FTN, PMF).

| Stage | Status | What it contains |
| --- | --- | --- |
| 1. Osnovna škola (1–8. razred) | **Available** | All 88 Gradivo lessons, their 5-question „Proveri znanje“ quizzes and 10-question practice rounds (fresh numbers). The client dashboard reads `suma.gradivo.v1` locally: completed quizzes per grade, average best score, attempts, next unfinished lesson, weakest-lesson review. 62 lessons carry diagrams. |
| 2. Srednja škola (1–4. razred) | **Available** | Four complete years at `/ucenje/srednja-skola` — **19 modules, 89 lessons, 89 quizzes (445 authored questions), 89 practice banks (5 extra questions each; combined 10-question practice rounds with 890 distinct authored items in total) and 78 lessons with diagrams**. Every lesson follows the same format as Gradivo (plain talk, why + 3 uses, rules/formulas, 2+ worked examples with steps, watch-outs, key points, diagram where a visual helps, 5-question quiz + 10-question practice, staged help, worked steps and full procedure review). Lessons live in `src/lib/srednja/year1.ts` … `year4.ts` and `src/lib/srednja/practice/`; quiz records are stored under `s<year>/<slug>` in `suma.gradivo.v1` and practice records separately under `practice`; the dashboard shows all 12 levels and points to the next unfinished lesson across elementary and high school. See the table below. |
| 3. Prijemni za FTN i PMF | **Available** | `/ucenje/prijemni` — **5 thematic areas (Algebra i funkcije; Trigonometrija i geometrija; Nizovi i analiza; Verovatnoća i kombinatorika; Kompleksni brojevi, konike i matrice) × 8 authored tasks = 40 entrance-style tasks** with canonical answers, explanations, ≥ 2 worked steps and staged help in untimed topic sets; **3 timed simulations (32 slots)** — FTN (20 min, 10 tasks), PMF (25 min, 10 tasks) and final mock (30 min, 12 tasks) with countdown, no help/feedback until submission, auto-submit at 0:00, per-area breakdown and full procedure review; **error notebook** (wrong/unanswered tasks added automatically, later correct answers resolve them, resolve/reopen/remove/clear actions); **dynamic revision plan** prioritising pending errors, weak/unattempted areas and simulations. All progress lives locally in `suma.prijemni.v1` and is isolated from `suma.gradivo.v1`/`suma.progress.v1`. Routes: hub, 5 area pages, 3 simulation pages and the notebook; all static, indexed and in `sitemap.xml`. |

### Srednja škola — complete high-school curriculum (Serbian)

| Year | Modules | Lessons | Modules and coverage |
| --- | --- | --- | --- |
| 1. razred | 5 | 27 | Skupovi i realni brojevi (sets, intervals, absolute value, rational exponents, roots/rationalising, proportions/percents); Polinomi i racionalni izrazi (operations, Bézout/Horner, factoring, rational expressions and domains, complex rational expressions); Jednačine i nejednačine (linear, quadratic/Vieta, quadratic inequalities, linear + quadratic systems, absolute value, irrational equations); Funkcije i grafovi (function/domain/codomain, linear function/slope, quadratic function/vertex, graph transformations, composition/inverse); Planimetrija (triangle angles and centres, similarity/Thales, Pythagoras, quadrilaterals/areas, circle angles/chords/tangents, right-triangle trigonometry). |
| 2. razred | 5 | 22 | Eksponencijalne i logaritamske funkcije (real exponents, exponential equations, logarithms, logarithmic equations/inequalities); Trigonometrija (unit circle/functions, addition formulas, trigonometric equations, sine/cosine rules, geometry applications); Analitička geometrija u ravni (distance/midpoint/vectors, line equation and relative positions, circle forms, line–circle position, dot product); Stereometrija (prisms/pyramids, cylinder/cone/sphere, surfaces and volumes of composite solids, sections/nets); Kombinatorika i verovatnoća (permutations/variations/combinations, binomial theorem, classical probability, conditional probability/independence). |
| 3. razred | 5 | 22 | Nizovi (arithmetic, geometric, mathematical induction, recurrence and limits of sequences); Granične vrednosti i izvod (limits of functions, continuity/asymptotes, derivative and tangent, differentiation rules/chain rule, monotonicity/extrema/optimisation, L'Hôpital's rule); Kompleksni brojevi (algebraic form/operations, conjugate/modulus, trigonometric form/De Moivre, roots); Konusni preseci (circle/ellipse, hyperbola, parabola, equations and properties); Verovatnoća i statistika (random variables/distributions, binomial distribution, central tendency/dispersion, statistics and data interpretation). |
| 4. razred | 4 | 18 | Integrali i primene (indefinite integrals/table, substitution, integration by parts, definite integral/Newton–Leibniz, areas/volumes/work); Diferencijalne jednačine (basic concepts/order, separation of variables, first-order linear equations, physics/engineering applications); Matrice i linearna algebra (matrix operations, determinants/inverse, Gaussian elimination, introduction to eigenvalues/eigenvectors); Prijemni intenziv (algebra/functions synthesis, geometry/trigonometry synthesis, sequences/analysis/probability synthesis, FTN & PMF entrance-style problems, timed simulations and error analysis). |

The high-school route tree is `/ucenje/srednja-skola` (all four years), `/ucenje/srednja-skola/[year]` (modules and lesson cards, years 1–4) and `/ucenje/srednja-skola/[year]/[lesson]` (full lesson + diagram + quiz + 10-question practice + previous/next + sticky in-year navigator). Every page is static, indexed, carries Serbian metadata and JSON-LD, and is listed in `sitemap.xml`. Quizzes and practice shuffle question order and choice options on every attempt; questions mix 4-option choices with typed integer, decimal and reduced-fraction answers. `Srednja` tests validate the roadmap alignment, lesson structure and Latin-script text, canonical answers, unique options, 25-seed quiz generation (11,125 questions), navigation and `s1/…`–`s4/…` storage keys; the practice tests validate all 445 extra items and 4-seed generation of all 89 ten-question practice rounds (3,560 questions).

### Prijemni — FTN/PMF entrance preparation (Serbian)

The entrance-prep module is a complete stage between high school and the entrance exam, authored in [`src/lib/prijemni/content.ts`](../src/lib/prijemni/content.ts) and rendered under `/ucenje/prijemni`:

- **Thematic problem sets (5 areas × 8 = 40 tasks):** Algebra i funkcije, Trigonometrija i geometrija, Nizovi i analiza, Verovatnoća i kombinatorika, Kompleksni brojevi, konike i matrice. Tasks mix 4-option choices with typed integer, decimal and reduced-fraction answers; every task has an explanation and at least two worked steps. Topic mode is untimed, with staged help („Pomoć: prvi korak“ → „Prikaži ceo postupak“), immediate feedback and an end-of-round procedure review (assisted answers tagged „uz pomoć“).
- **Timed simulations:** `sim-ftn` (20 min, 10 tasks), `sim-pmf` (25 min, 10 tasks), `sim-final` (30 min, 12 tasks) — 32 slots assembled from real tasks across all areas. Each simulation has an absolute-deadline countdown, no help/procedure/feedback until the end, one-shot confirmed answers, early finish and automatic submission at 0:00; unanswered tasks count as wrong. Results include score/percentage, used time, best score, a per-area breakdown and the full procedure review.
- **Error notebook and revision plan:** every wrong or unanswered task is recorded in the notebook (with correct answer, explanation and steps); a later correct answer marks a tracked error as resolved. The notebook supports pending/all filters plus resolve, reopen, remove and clear-all. `/ucenje/prijemni` shows live progress, 5 area cards, 3 simulation cards, attempt history and a dynamic revision plan that changes after every attempt (pending errors → weakest/unattempted areas → simulations → maintenance).
- **Routes and storage:** `/ucenje/prijemni`, `/ucenje/prijemni/oblasti/[area]` (5), `/ucenje/prijemni/simulacije/[simulation]` (3), `/ucenje/prijemni/greske` — all static with `dynamicParams = false`, Serbian metadata/OG/JSON-LD and sitemap entries. Progress is stored locally in `suma.prijemni.v1` (`{ version, topics, simulations, errors, history }`, history capped at 60) and never touches `suma.gradivo.v1` or `suma.progress.v1`. Tests cover content schema/cleanliness, canonical answers and options, simulation references, question generation across seeds, storage sanitization and semantics, stats, plan scenarios and time formatting.

### Dijagrami i postupci (kroz celu aplikaciju)

- **Dijagrami:** the typed `DiagramSpec` union in [`src/lib/diagrams/types.ts`](../src/lib/diagrams/types.ts) covers 26 diagram kinds; [`lesson-map.ts`](../src/lib/diagrams/lesson-map.ts) maps **140 lessons** (62 Gradivo across every grade 1–8, and 78 high-school lessons across every year 1–4) to a caption + optional formula note. [`LessonDiagram`](../src/components/lesson-diagram.tsx) renders inline SVG server-side (geometry/solids/graphs renderers under [`src/components/diagrams/`](../src/components/diagrams/)), with `<title>`/`<desc>`, `role="img"`, figure caption and optional formula note; no client JS or chart library is added. Lesson pages show a `#dijagram` section and a „Dijagram“ jump chip when a diagram exists. The tests render all 140 mapped diagrams and check every SVG has finite values, real drawing primitives/text and non-trivial content.
- **Postupak u kvizu i vežbi:** `QuizRunner` offers a help panel before answering — „Pomoć: prvi korak“ reveals only the first step; „Prikaži ceo postupak“ reveals all numbered steps. After answering, the feedback repeats the correct answer, explanation and „Korak po korak“ steps; at the end, „Pregled postupaka“ lists every question with its correct answer, the student's wrong answer (if any), explanation and full worked procedure. Questions answered with help are tagged „uz pomoć“ in the review. This applies to both the 5-question quizzes and the 10-question practice rounds.

The five-step study loop on the hub is: diagnostics → understanding (lesson) → quiz → entrance-style tasks → timed simulations and error analysis.

## Practice course: what is implemented now (v3)

**Six topics · 28 lessons · 280 question slots per full run · 53 skills · 102 templates**

| Tier | Module | Implemented in Suma | Notes |
| --- | --- | --- | --- |
| 1 | 1. Whole numbers & operations | Arithmetic topic, lessons 1–6 | Mental strategies for +, −, ×, ÷; order of operations. Place value is exercised implicitly through splitting by tens and hundreds. |
| 1 | 2. Fractions | Fractions topic, lessons 1–6 | Identify, equivalent, simplify, compare, add/subtract like denominators, fraction of an amount. Mixed numbers, complex fractions, and unlike denominators are not yet covered. |
| 1 | 3. Decimals, percents & ratios | **Core implemented** — Decimals & percents topic, lessons 1–4 | Add/subtract/multiply and compare decimals, convert between fractions/decimals/percents, simplify ratios, unit rates, proportions, percent of an amount, discounts, and percent change. |
| 2 | 4. Signed numbers & basic exponents | **Core implemented** — Pre-Algebra lessons 1–2 | Integer arithmetic, absolute value and ordering, powers, product rule, negative exponents, perfect squares and cubes. Scientific notation is not yet covered. |
| 2 | 5. Algebraic expressions & linear basics | **Core implemented** — Pre-Algebra lessons 3–4 | Evaluate expressions, combine like terms, distribute, solve one-step, two-step, and both-sides equations, and linear equation word problems. Inequalities and literal equations are not yet covered. |
| 3 | 6. Linear equations & graphing | **Partial** — Pre-Algebra lesson 5 | Slope from two points, slope and y-intercept from y = mx + b, parallel and perpendicular slopes. Graphing, point-slope form, and writing equations from two points are next. |
| 3 | 7. Systems of linear equations | Not yet | |
| 3 | 8. Exponent rules & polynomials | Partial | Multiplying binomials, special products (difference of squares, radical conjugates), plus the zero exponent and product rule for powers. General polynomial arithmetic and the quotient/power-of-a-power rules are next. |
| 3 | 9. Factoring | **Core implemented** — Algebra bridge lessons 1–2 | GCF, monic quadratics with all sign patterns, difference of squares, non-monic quadratics (`ax² + bx + c` via AC/grouping), and four-term grouping. |
| 3 | 10. Quadratic equations & functions | **Core implemented (equations)** — Quadratics topic, lessons 1–3 | Zero product property, solving x² = k, solving by factoring, completing the square, discriminant, and the quadratic formula. Graphing parabolas and modeling with quadratics are next. |
| 3 | 11. Intro to radicals & rationals | **Core implemented** — Algebra bridge lesson 3 | Simplify square roots, simplify rational expressions (difference of squares and GCF), rationalize single-term denominators, multiply radical conjugates. |
| 4 | 12. Foundations & deductive logic | Not yet | Optional branch after Algebra 1. |
| 4 | 13. Triangles & polygons | Not yet | |
| 4 | 14. Circles & 3D measurement | Not yet | |
| 5 | 15. Function theory & transformations | Not yet | |
| 5 | 16. Complex numbers & advanced polynomials | Not yet | |
| 5 | 17. Rational & radical functions | Partial | Simplifying rational expressions and rationalizing feed this module; equations, asymptotes, and rational exponents are not yet covered. |
| 5 | 18. Exponentials & logarithms | Not yet | |
| 5 | 19. Conic sections, sequences & series | Not yet | |
| 6 | 20. Right triangle & unit circle trig | Not yet | |
| 6 | 21. Trig graphs, identities & equations | Not yet | |
| 6 | 22. Pre-calculus bridge topics | Not yet | |
| 7 | 23. Calculus 1 | **Preview: 23.1 limits** | Lesson 4 of Algebra bridge evaluates limits by direct substitution, factoring, and conjugates—and is used by the adaptive check-up to diagnose upstream gaps. Derivatives and the rest of Calculus 1 are not yet covered. |
| 7 | 24. Calculus 2 | Not yet | |
| 7 | 25. Calculus 3 | Not yet | |
| 7 | 26. Linear algebra, ODEs & discrete math | Not yet | Should eventually be split into three separate tracks. |
| 8 | 27. Transition to proofs | Not yet | Optional proof track. |
| 8 | 28. Real analysis | Not yet | Optional proof track. |
| 8 | 29. Abstract algebra | Not yet | Optional proof track. |
| 8 | 30. Complex analysis & topology | Not yet | Optional proof track. |

## The 53 skills in the current graph

The graph lives in [`src/lib/skills.ts`](../src/lib/skills.ts). Each lesson template points to exactly one skill, and every skill lists direct prerequisites. Numbers in parentheses are the skill's `order` in the graph.

### Whole numbers & operations — Module 1 (9 skills)
1. `arith.add.two-digit` (1) — Add 2-digit numbers mentally
2. `arith.add.three-digit` (2) → needs 1
3. `arith.sub.two-digit` (3) → needs 1
4. `arith.sub.three-digit` (4) → needs 3
5. `arith.mul.facts` (5) → needs 1
6. `arith.mul.tens` (6) → needs 5
7. `arith.divide.facts` (7) → needs 5
8. `arith.divide.multi-digit` (8) → needs 7, 3
9. `arith.order-of-operations` (9) → needs 1, 3, 5

### Fractions — Module 2 (6 skills)
10. `frac.identify` (10)
11. `frac.equivalent` (11) → needs 10, 5
12. `frac.simplify` (12) → needs 11, 7
13. `frac.compare` (13) → needs 11
14. `frac.add-subtract` (14) → needs 11, 1
15. `frac.of-amount` (15) → needs 10, 5, 7

### Decimals, ratios & percents — Module 3 (9 skills)
16. `dec.operations.add-sub` (16) → needs 1, 3
17. `dec.operations.multiply` (17) → needs 5, 1
18. `dec.compare` (18) → needs 16
19. `pre.convert.forms` (19) → needs 12, 11, 16
20. `pre.ratios.simplify` (20) → needs 7, 5
21. `pre.ratios.unit-rate` (21) → needs 20, 7
22. `pre.proportions.solve` (22) → needs 21, 5
23. `pre.percents.of-amount` (23) → needs 19, 5
24. `pre.percents.change` (24) → needs 23, 3

### Integers & exponents — Module 4 (4 skills)
25. `pre.integers.operations` (25) → needs 1, 3
26. `pre.integers.absolute-value` (26) → needs 25
27. `pre.exponents.evaluate` (27) → needs 5
28. `pre.exponents.negative` (28) → needs 27, 10

### Expressions, equations & lines — Modules 5–6 (6 skills)
29. `pre.expressions.evaluate` (29) → needs 25, 9
30. `pre.expressions.simplify` (30) → needs 5, 1
31. `pre.equations.one-two-step` (31) → needs 25, 30
32. `pre.equations.both-sides` (32) → needs 31
33. `pre.lines.slope` (33) → needs 25, 31
34. `pre.lines.slope-intercept` (34) → needs 33, 12

### Polynomials & factoring — Modules 8–9 (7 skills)
35. `alg.polynomial.multiply` (35) → needs 5, 1
36. `alg.special-products` (36) → needs 35
37. `alg.factor.gcf` (37) → needs 5, 7
38. `alg.factor.monic` (38) → needs 37, 35
39. `alg.factor.diff-squares` (39) → needs 36, 37
40. `alg.factor.nonmonic` (40) → needs 38, 37
41. `alg.factor.grouping` (41) → needs 37

### Rationals, radicals & limits — Modules 11 & 23.1 (6 skills)
42. `alg.rational.simplify` (42) → needs 39, 37
43. `alg.radical.simplify` (43) → needs 5
44. `alg.radical.rationalize` (44) → needs 43, 11, 36
45. `calc.limit.direct` (45) → needs 9, 35
46. `calc.limit.factor` (46) → needs 39, 38, 42
47. `calc.limit.rationalize` (47) → needs 44, 36

### Quadratic equations — Module 10 (6 skills)
48. `quad.zero-product` (48) → needs 38
49. `quad.square-roots` (49) → needs 27, 26
50. `quad.solve-factoring` (50) → needs 38, 40, 48
51. `quad.complete-square` (51) → needs 36, 38, 49
52. `quad.discriminant` (52) → needs 25, 27
53. `quad.formula` (53) → needs 52, 51, 43

## How the adaptive check-up uses the graph

`/checkup` starts at the two limit gateways:

```text
limit-factor (calc.limit.factor)
├─ correct → next gateway
└─ miss → probe-diff-squares (alg.factor.diff-squares)
          ├─ miss → next gateway
          └─ correct → probe-rational-simplify (alg.rational.simplify) → next gateway

limit-rationalize (calc.limit.rationalize)
├─ correct → foundation probes
└─ miss → probe-rationalize (alg.radical.rationalize)
          ├─ miss → probe-radical-simplify (alg.radical.simplify) → foundation probes
          └─ correct → probe-conjugate (alg.special-products) → foundation probes

foundation probes (always): frac.add-subtract → arith.order-of-operations → results
```

Every run asks 4–8 questions. Results keep only **root gaps**: if both `calc.limit.factor` and `alg.factor.diff-squares` are gaps, only the upstream `alg.factor.diff-squares` is recommended. Each root gap maps to a primary lesson that already exists in Suma.

This is a deterministic diagnostic decision tree over a small graph, not a statistical model. That is deliberate: every branch is testable, every explanation is authored, and it runs for free on any host. The check-up still focuses on the limits gateway; now that Pre-Algebra and Quadratics exist, the next step is adding equation-solving and factoring branches to it.

## Course unlocking

New learners move through the six topics in order:

```text
Arithmetic (6) → Fractions (6) → Decimals & percents (4) → Pre-Algebra (5) → Algebra bridge (4) → Quadratics (3)
```

Inside a topic, each lesson unlocks when the previous lesson is complete. A topic unlocks when the previous topic is complete. Since v3, a topic a learner has already started stays unlocked even if a later release inserts new topics before it, so existing progress is never re-locked.

## Procedures first: method briefings and step-by-step solutions

As the curriculum moves from number fluency into procedures—linear equations, factoring, rationalizing, completing the square, the quadratic formula—the app shows the full procedure instead of only a one-line correction.

- **Method briefing before practice.** Every one of the 28 lessons opens with a worked method from [`src/lib/methods.ts`](../src/lib/methods.ts): first an **In plain words** explanation written as simply as possible for a young child (with an everyday picture such as a chocolate bar, a balance scale, or a steep hill), then **Why you'll use it** — one plain sentence plus three concrete real-life uses — and then the big idea, a numbered recipe, a fully worked example with a note on each line, a final answer, and a "watch out" for the most common slip. It is shown before question 1, can be skipped, and can be reopened at any time during practice from the book icon in the lesson bar. Reading it does not affect XP or progress.
- **Step-by-step solutions after every answer.** All 59 question templates in the four detailed topics (Decimals & percents 14, Pre-Algebra 19, Algebra bridge 17, Quadratics 9) return a numbered `steps` array computed from the same generated numbers as the question. After a learner answers, the full solution appears under the question (the player scrolls it into view above the feedback bar), while the bar keeps the short takeaway and correct answer. Arithmetic and Fractions templates (43) keep the quick one-line feedback so those drills stay fast.
- **Tests keep both honest.** `methods.test.ts` verifies every lesson has a complete method — including non-empty plain-words, why, and three distinct real-life uses — and that Algebra bridge and Quadratics carry 4+ steps and 4+ worked lines; the engine test verifies every question generated from the detailed topics across seeds has at least two non-empty steps.
- **When a new topic or lesson is added**, it should follow the same pattern: a method briefing in `methods.ts` that includes plain words and a "why you'll use it" answer, `steps` on each new template, and a test oracle on both.

## Rules for expanding the graph

1. **One skill = one 5–10 minute mastery unit.** A clear "I can…" statement, 3–6 question families, and repeated evidence across sessions. Split anything that needs more than 15 minutes or three distinct procedures; merge skills that always unlock and practise together.
2. **Edges are direct and typed.** Use `requires` for true prerequisites; avoid edges to every transitive ancestor. Compute closure in code when diagnosing.
3. **Every template tags one skill.** Wrong-answer distractors should eventually carry misconception tags too (e.g., "factored the number but not the variable", "flipped the sign"). The templates already encode these patterns in distractor sets and explanations; structured misconception IDs are the next step.
4. **Mastery is separate from completion.** A lesson can be completed while a skill is still developing. Current mastery score: +25 first-try correct, +12 for fixing a comeback, −20 for a miss; 75+ = Strong. Check-up answers add the same evidence and stamp a `strong`/`gap` verdict.
5. **Dependencies guide remediation, not a 300-lock prison.** Suma still unlocks topics/lessons in a clear order for new learners, while the check-up, skill map, and recommendations send learners straight to the gap that matters.

## Recommended next vertical slices

1. **Finish fractions (Tier 1):** unlike denominators, mixed numbers, and complex fractions.
2. **Finish Pre-Algebra & graphing:** inequalities, literal equations, graphing lines, writing equations from points, and systems of linear equations.
3. **Finish quadratics:** graphing parabolas, vertex form, and quadratic applications; then expand the adaptive check-up with equation-solving and factoring branches.
4. **Function literacy:** notation, domain/range, transformations, composition, inverses. Bridge to pre-calculus.
5. **Trigonometry & more Calculus 1:** right-triangle trig, unit circle, identities, then derivatives and applications.
6. **Optional branches:** Geometry after Algebra 1; Statistics & Probability after Algebra 2; proof-based courses (27–30) only when there is an audience and a richer answer engine.

### Content-engine gaps to solve before later tiers

- **Algebraic input equivalence:** evaluating typed expressions like `(x+3)(x+4)` or `x²+7x+12` needs a symbolic equivalence checker, not string matching. Expressions, roots sets, and slopes are still multiple choice; numeric, fraction, decimal, and signed-integer inputs cover the rest.
- **Graphs and geometry diagrams:** interactive coordinate input, shaded regions, and diagram-based questions need new renderers and answer types.
- **Proof and multi-step work:** modules 12.4 and 27–30 need step ordering, rubric review, or human/AI feedback; 10-question auto-graded drills are not enough on their own.
- **Partial credit and longer sessions:** calculus and proof skills benefit from multi-part problems rather than rapid-fire single answers.
