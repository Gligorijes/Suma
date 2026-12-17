# Suma curriculum map & roadmap

This document captures the long-range curriculum proposal for Suma and shows what is actually implemented today. The guiding rule: **the full map is a scope map, not a single linear course.** The app models learning as a graph of 28 skills with explicit prerequisites, and adds content along one vertical slice at a time.

## What is implemented now (v2)

**Three topics · 16 lessons · 160 question slots per full run · 28 skills · 60 templates**

| Tier | Module | Implemented in Suma | Notes |
| --- | --- | --- | --- |
| 1 | 1. Whole numbers & operations | Arithmetic topic, lessons 1–6 | Mental strategies for +, −, ×, ÷; order of operations. Place value is exercised implicitly through splitting by tens and hundreds. |
| 1 | 2. Fractions | Fractions topic, lessons 1–6 | Identify, equivalent, simplify, compare, add/subtract like denominators, fraction of an amount. Mixed numbers, complex fractions, and unlike denominators are not yet covered. |
| 1 | 3. Decimals, percents & ratios | Not yet | Recommended next Tier 1 module. |
| 2 | 4. Signed numbers & basic exponents | Not yet as its own module | Signed numbers appear inside factoring choices and integer rules; formal integer arithmetic, exponents, roots, and scientific notation are next. |
| 2 | 5. Algebraic expressions & linear basics | Partial | Multiplying binomials, GCF, and factoring build directly on expression language; solving linear equations and inequalities are not yet covered. |
| 3 | 6. Linear equations & graphing | Not yet | |
| 3 | 7. Systems of linear equations | Not yet | |
| 3 | 8. Exponent rules & polynomials | Partial | Multiplying binomials and special products (difference of squares, radical conjugates). Exponent rules and general polynomial arithmetic are next. |
| 3 | 9. Factoring | **Core implemented** | GCF, monic quadratics with all sign patterns, difference of squares, non-monic quadratics (`ax² + bx + c` via AC/grouping), and four-term grouping. |
| 3 | 10. Quadratic equations & functions | Not yet | Factoring is ready to feed solving by factoring and the Zero Product Property. |
| 3 | 11. Intro to radicals & rationals | **Core implemented** | Simplify square roots, simplify rational expressions (difference of squares and GCF), rationalize single-term denominators, multiply radical conjugates. |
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

## The 28 skills in the current graph

The graph lives in [`src/lib/skills.ts`](../src/lib/skills.ts). Each lesson template points to exactly one skill, and every skill lists direct prerequisites.

### Arithmetic (9 skills)
1. `arith.add.two-digit` — Add 2-digit numbers mentally
2. `arith.add.three-digit` → needs 1
3. `arith.sub.two-digit` → needs 1
4. `arith.sub.three-digit` → needs 3
5. `arith.mul.facts` → needs 1
6. `arith.mul.tens` → needs 5
7. `arith.divide.facts` → needs 5
8. `arith.divide.multi-digit` → needs 7, 3
9. `arith.order-of-operations` → needs 1, 3, 5

### Fractions (6 skills)
10. `frac.identify`
11. `frac.equivalent` → needs 10, 5
12. `frac.simplify` → needs 11, 7
13. `frac.compare` → needs 11
14. `frac.add-subtract` → needs 11, 1
15. `frac.of-amount` → needs 10, 5, 7

### Algebra bridge: polynomials & factoring (7 skills)
16. `alg.polynomial.multiply` → needs 5, 1
17. `alg.special-products` → needs 16
18. `alg.factor.gcf` → needs 5, 7
19. `alg.factor.monic` → needs 18, 16
20. `alg.factor.diff-squares` → needs 17, 18
21. `alg.factor.nonmonic` → needs 19, 18
22. `alg.factor.grouping` → needs 18

### Algebra bridge: rationals, radicals & limits (6 skills)
23. `alg.rational.simplify` → needs 20, 18
24. `alg.radical.simplify` → needs 5
25. `alg.radical.rationalize` → needs 24, 11, 17
26. `calc.limit.direct` → needs 9, 16
27. `calc.limit.factor` → needs 20, 19, 23
28. `calc.limit.rationalize` → needs 25, 17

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

This is a deterministic diagnostic decision tree over a small graph, not a statistical model. That is deliberate for v2: every branch is testable, every explanation is authored, and it runs for free on any host.

## Rules for expanding the graph

1. **One skill = one 5–10 minute mastery unit.** A clear "I can…" statement, 3–6 question families, and repeated evidence across sessions. Split anything that needs more than 15 minutes or three distinct procedures; merge skills that always unlock and practise together.
2. **Edges are direct and typed.** Use `requires` for true prerequisites; avoid edges to every transitive ancestor. Compute closure in code when diagnosing.
3. **Every template tags one skill.** Wrong-answer distractors should eventually carry misconception tags too (e.g., "factored the number but not the variable", "flipped the sign"). v2 already encodes these patterns in distractor sets and explanations; structured misconception IDs are the next step.
4. **Mastery is separate from completion.** A lesson can be completed while a skill is still developing. Current mastery score: +25 first-try correct, +12 for fixing a comeback, −20 for a miss; 75+ = Strong. Check-up answers add the same evidence and stamp a `strong`/`gap` verdict.
5. **Dependencies guide remediation, not a 300-lock prison.** Suma still unlocks topics/lessons in a clear order for new learners, while the check-up, skill map, and recommendations send learners straight to the gap that matters.

## Recommended next vertical slices

1. **Finish Tier 1:** decimals, percents, ratios, unit rates; unlike denominators and mixed numbers.
2. **Signed numbers & exponent rules:** integer arithmetic, exponent laws, perfect squares/roots. Needed by nearly every later module.
3. **Linear equations & graphing:** solve multi-step equations, slope, forms of a line, systems. Needed by functions, calculus, and matrices.
4. **Complete quadratics:** solving by factoring, square roots, completing the square, quadratic formula. This unlocks a much richer Calculus-ready check-up.
5. **Function literacy:** notation, domain/range, transformations, composition, inverses. Bridge to pre-calculus.
6. **Trigonometry & more Calculus 1:** right-triangle trig, unit circle, identities, then derivatives and applications.
7. **Optional branches:** Geometry after Algebra 1; Statistics & Probability after Algebra 2; proof-based courses (27–30) only when there is an audience and a richer answer engine.

### Content-engine gaps to solve before later tiers

- **Algebraic input equivalence:** evaluating typed expressions like `(x+3)(x+4)` or `x²+7x+12` needs a symbolic equivalence checker, not string matching. v2 uses multiple choice for expression answers; numeric/fraction inputs cover limits and foundations.
- **Graphs and geometry diagrams:** interactive coordinate input, shaded regions, and diagram-based questions need new renderers and answer types.
- **Proof and multi-step work:** modules 12.4 and 27–30 need step ordering, rubric review, or human/AI feedback; 10-question auto-graded drills are not enough on their own.
- **Partial credit and longer sessions:** calculus and proof skills benefit from multi-part problems rather than rapid-fire single answers.
