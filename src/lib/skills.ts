/**
 * Suma's knowledge graph.
 *
 * Lessons are the surface learners see; skills are the atoms we actually track
 * and diagnose. Every lesson template points at exactly one skill below, and
 * every skill lists the direct prerequisites that must be solid before it.
 * The graph covers the path from arithmetic to quadratic equations and a first
 * look at calculus limits—a focused vertical slice of the full curriculum map
 * in docs/curriculum.md.
 */

export type SkillLevel = "untested" | "needs-work" | "developing" | "strong";
export type CheckupResult = "strong" | "gap";

export interface SkillGroupDef {
  id: string;
  order: number;
  topicSlug: string;
  title: string;
  subtitle: string;
  /** Where this group sits in the broader curriculum map. */
  mapRef: string;
}

export interface SkillDef {
  id: string;
  order: number;
  groupId: string;
  title: string;
  summary: string;
  /** The lesson that primarily teaches this skill (first place to send a learner). */
  lessonId: string;
  /** Direct prerequisites that must be solid first. Keep edges direct; compute closure when needed. */
  prerequisiteIds: string[];
}

export const SKILL_GROUPS: SkillGroupDef[] = [
  {
    id: "number-sense",
    order: 1,
    topicSlug: "arithmetic",
    title: "Whole numbers & operations",
    subtitle: "Mental fluency with adding, subtracting, multiplying, and dividing.",
    mapRef: "Module 1",
  },
  {
    id: "fractions",
    order: 2,
    topicSlug: "fractions",
    title: "Fractions",
    subtitle: "Parts of a whole: identify, compare, simplify, and combine them.",
    mapRef: "Module 2",
  },
  {
    id: "decimals-percents",
    order: 3,
    topicSlug: "decimals-percents",
    title: "Decimals, ratios & percents",
    subtitle: "Place value with decimals, conversions, unit rates, and percent change.",
    mapRef: "Module 3",
  },
  {
    id: "pre-algebra-number",
    order: 4,
    topicSlug: "pre-algebra",
    title: "Integers & exponents",
    subtitle: "Signed number arithmetic, absolute value, powers, and roots.",
    mapRef: "Module 4",
  },
  {
    id: "pre-algebra-algebra",
    order: 5,
    topicSlug: "pre-algebra",
    title: "Expressions, equations & lines",
    subtitle: "Evaluate and simplify expressions, solve linear equations, and read slope.",
    mapRef: "Modules 5–6",
  },
  {
    id: "algebra-polynomials",
    order: 6,
    topicSlug: "algebra",
    title: "Polynomials & factoring",
    subtitle: "Expand binomials, spot special patterns, and factor quadratics.",
    mapRef: "Modules 8–9",
  },
  {
    id: "algebra-rationals-limits",
    order: 7,
    topicSlug: "algebra",
    title: "Rationals, radicals & limits",
    subtitle: "Simplify rational expressions, rationalize denominators, and take your first limits.",
    mapRef: "Modules 11 & 23.1",
  },
  {
    id: "quadratics",
    order: 8,
    topicSlug: "quadratics",
    title: "Quadratic equations",
    subtitle: "Zero product property, square roots, completing the square, and the quadratic formula.",
    mapRef: "Module 10",
  },
];

export const SKILLS: SkillDef[] = [
  // ---------------------------------------------------------------- Arithmetic
  {
    id: "arith.add.two-digit",
    order: 1,
    groupId: "number-sense",
    title: "Add 2-digit numbers mentally",
    summary: "Break numbers into tens and ones to add without losing your place.",
    lessonId: "arithmetic/addition-warm-up",
    prerequisiteIds: [],
  },
  {
    id: "arith.add.three-digit",
    order: 2,
    groupId: "number-sense",
    title: "Add 3-digit numbers",
    summary: "Add hundreds first, then combine the rest.",
    lessonId: "arithmetic/addition-warm-up",
    prerequisiteIds: ["arith.add.two-digit"],
  },
  {
    id: "arith.sub.two-digit",
    order: 3,
    groupId: "number-sense",
    title: "Subtract 2-digit numbers",
    summary: "Take away tens, then ones, and check with addition.",
    lessonId: "arithmetic/subtraction-steps",
    prerequisiteIds: ["arith.add.two-digit"],
  },
  {
    id: "arith.sub.three-digit",
    order: 4,
    groupId: "number-sense",
    title: "Subtract 3-digit numbers",
    summary: "Subtract hundreds first, then the remaining tens and ones.",
    lessonId: "arithmetic/subtraction-steps",
    prerequisiteIds: ["arith.sub.two-digit"],
  },
  {
    id: "arith.mul.facts",
    order: 5,
    groupId: "number-sense",
    title: "Multiply facts to 10 × 10",
    summary: "Use splitting, doubling, and tens shortcuts instead of memorising a wall of facts.",
    lessonId: "arithmetic/times-table-toolkit",
    prerequisiteIds: ["arith.add.two-digit"],
  },
  {
    id: "arith.mul.tens",
    order: 6,
    groupId: "number-sense",
    title: "Multiply by multiples of ten",
    summary: "Multiply the basic fact, then put the zero back.",
    lessonId: "arithmetic/times-table-toolkit",
    prerequisiteIds: ["arith.mul.facts"],
  },
  {
    id: "arith.divide.facts",
    order: 7,
    groupId: "number-sense",
    title: "Divide using multiplication facts",
    summary: "Turn division into a missing-factor question.",
    lessonId: "arithmetic/division-basics",
    prerequisiteIds: ["arith.mul.facts"],
  },
  {
    id: "arith.divide.multi-digit",
    order: 8,
    groupId: "number-sense",
    title: "Divide larger numbers",
    summary: "Split the dividend into friendly multiples of the divisor.",
    lessonId: "arithmetic/division-basics",
    prerequisiteIds: ["arith.divide.facts", "arith.sub.two-digit"],
  },
  {
    id: "arith.order-of-operations",
    order: 9,
    groupId: "number-sense",
    title: "Apply the order of operations",
    summary: "Multiply and divide first; brackets get the first turn.",
    lessonId: "arithmetic/operation-order",
    prerequisiteIds: ["arith.add.two-digit", "arith.sub.two-digit", "arith.mul.facts"],
  },

  // ----------------------------------------------------------------- Fractions
  {
    id: "frac.identify",
    order: 10,
    groupId: "fractions",
    title: "Name and picture fractions",
    summary: "Read the numerator and denominator, and connect them to shaded parts of a whole.",
    lessonId: "fractions/what-is-a-fraction",
    prerequisiteIds: [],
  },
  {
    id: "frac.equivalent",
    order: 11,
    groupId: "fractions",
    title: "Recognise equivalent fractions",
    summary: "Multiply or divide top and bottom by the same number to keep the value.",
    lessonId: "fractions/equivalent-fractions",
    prerequisiteIds: ["frac.identify", "arith.mul.facts"],
  },
  {
    id: "frac.simplify",
    order: 12,
    groupId: "fractions",
    title: "Write fractions in simplest form",
    summary: "Divide top and bottom by their greatest common factor.",
    lessonId: "fractions/equivalent-fractions",
    prerequisiteIds: ["frac.equivalent", "arith.divide.facts"],
  },
  {
    id: "frac.compare",
    order: 13,
    groupId: "fractions",
    title: "Compare fractions",
    summary: "Use common denominators, cross-multiplication, or the 1/2 benchmark.",
    lessonId: "fractions/comparing-fractions",
    prerequisiteIds: ["frac.equivalent"],
  },
  {
    id: "frac.add-subtract",
    order: 14,
    groupId: "fractions",
    title: "Add and subtract like fractions",
    summary: "Keep the denominator, combine the numerators, and simplify.",
    lessonId: "fractions/add-subtract-fractions",
    prerequisiteIds: ["frac.equivalent", "arith.add.two-digit"],
  },
  {
    id: "frac.of-amount",
    order: 15,
    groupId: "fractions",
    title: "Find a fraction of an amount",
    summary: "Divide by the denominator, then multiply by the numerator.",
    lessonId: "fractions/fraction-of-a-number",
    prerequisiteIds: ["frac.identify", "arith.mul.facts", "arith.divide.facts"],
  },

  // -------------------------------------------------------- Decimals & percents
  {
    id: "dec.operations.add-sub",
    order: 16,
    groupId: "decimals-percents",
    title: "Add and subtract decimals",
    summary: "Line up the decimal points and work place by place.",
    lessonId: "decimals-percents/decimal-operations",
    prerequisiteIds: ["arith.add.two-digit", "arith.sub.two-digit"],
  },
  {
    id: "dec.operations.multiply",
    order: 17,
    groupId: "decimals-percents",
    title: "Multiply decimals",
    summary: "Multiply the digits, then count the decimal places.",
    lessonId: "decimals-percents/decimal-operations",
    prerequisiteIds: ["arith.mul.facts", "arith.add.two-digit"],
  },
  {
    id: "dec.compare",
    order: 18,
    groupId: "decimals-percents",
    title: "Compare decimals",
    summary: "Compare place by place, remembering that trailing zeros do not change the value.",
    lessonId: "decimals-percents/decimal-operations",
    prerequisiteIds: ["dec.operations.add-sub"],
  },
  {
    id: "pre.convert.forms",
    order: 19,
    groupId: "decimals-percents",
    title: "Convert fractions, decimals & percents",
    summary: "Move between the three faces of the same number.",
    lessonId: "decimals-percents/fractions-decimals-percents",
    prerequisiteIds: ["frac.simplify", "frac.equivalent", "dec.operations.add-sub"],
  },
  {
    id: "pre.ratios.simplify",
    order: 20,
    groupId: "decimals-percents",
    title: "Simplify ratios",
    summary: "Divide both parts of a ratio by their greatest common factor.",
    lessonId: "decimals-percents/ratios-and-rates",
    prerequisiteIds: ["arith.divide.facts", "arith.mul.facts"],
  },
  {
    id: "pre.ratios.unit-rate",
    order: 21,
    groupId: "decimals-percents",
    title: "Find unit rates",
    summary: "Divide the total amount by the time or quantity to get the rate for one unit.",
    lessonId: "decimals-percents/ratios-and-rates",
    prerequisiteIds: ["pre.ratios.simplify", "arith.divide.facts"],
  },
  {
    id: "pre.proportions.solve",
    order: 22,
    groupId: "decimals-percents",
    title: "Solve proportions",
    summary: "Cross-multiply to find a missing value in two equal ratios.",
    lessonId: "decimals-percents/ratios-and-rates",
    prerequisiteIds: ["pre.ratios.unit-rate", "arith.mul.facts"],
  },
  {
    id: "pre.percents.of-amount",
    order: 23,
    groupId: "decimals-percents",
    title: "Find a percent of an amount",
    summary: "Turn the percent into a fraction or decimal, then multiply.",
    lessonId: "decimals-percents/percents-in-real-life",
    prerequisiteIds: ["pre.convert.forms", "arith.mul.facts"],
  },
  {
    id: "pre.percents.change",
    order: 24,
    groupId: "decimals-percents",
    title: "Discounts, markups & percent change",
    summary: "Compare the change to the original amount to find a percent increase or decrease.",
    lessonId: "decimals-percents/percents-in-real-life",
    prerequisiteIds: ["pre.percents.of-amount", "arith.sub.two-digit"],
  },

  // ------------------------------------------------ Pre-Algebra: integers & exponents
  {
    id: "pre.integers.operations",
    order: 25,
    groupId: "pre-algebra-number",
    title: "Signed number arithmetic",
    summary: "Add, subtract, multiply, and divide positive and negative integers.",
    lessonId: "pre-algebra/integers-and-number-line",
    prerequisiteIds: ["arith.add.two-digit", "arith.sub.two-digit"],
  },
  {
    id: "pre.integers.absolute-value",
    order: 26,
    groupId: "pre-algebra-number",
    title: "Absolute value & ordering integers",
    summary: "Read distance from zero and place negative numbers correctly on the number line.",
    lessonId: "pre-algebra/integers-and-number-line",
    prerequisiteIds: ["pre.integers.operations"],
  },
  {
    id: "pre.exponents.evaluate",
    order: 27,
    groupId: "pre-algebra-number",
    title: "Evaluate powers & roots",
    summary: "Expand powers, apply the zero and product rules, and evaluate perfect squares and cubes.",
    lessonId: "pre-algebra/exponents-and-roots",
    prerequisiteIds: ["arith.mul.facts"],
  },
  {
    id: "pre.exponents.negative",
    order: 28,
    groupId: "pre-algebra-number",
    title: "Negative exponents",
    summary: "Rewrite a negative exponent as the reciprocal of a positive power.",
    lessonId: "pre-algebra/exponents-and-roots",
    prerequisiteIds: ["pre.exponents.evaluate", "frac.identify"],
  },

  // ------------------------------------------- Pre-Algebra: expressions & equations
  {
    id: "pre.expressions.evaluate",
    order: 29,
    groupId: "pre-algebra-algebra",
    title: "Evaluate algebraic expressions",
    summary: "Substitute a value for the variable and compute carefully with signs.",
    lessonId: "pre-algebra/expressions-and-like-terms",
    prerequisiteIds: ["pre.integers.operations", "arith.order-of-operations"],
  },
  {
    id: "pre.expressions.simplify",
    order: 30,
    groupId: "pre-algebra-algebra",
    title: "Combine like terms & distribute",
    summary: "Add matching variable terms and multiply a factor across brackets.",
    lessonId: "pre-algebra/expressions-and-like-terms",
    prerequisiteIds: ["arith.mul.facts", "arith.add.two-digit"],
  },
  {
    id: "pre.equations.one-two-step",
    order: 31,
    groupId: "pre-algebra-algebra",
    title: "Solve one- and two-step equations",
    summary: "Undo addition, subtraction, multiplication, and division to isolate x.",
    lessonId: "pre-algebra/linear-equations",
    prerequisiteIds: ["pre.integers.operations", "pre.expressions.simplify"],
  },
  {
    id: "pre.equations.both-sides",
    order: 32,
    groupId: "pre-algebra-algebra",
    title: "Solve equations with variables on both sides",
    summary: "Collect x-terms on one side and constants on the other.",
    lessonId: "pre-algebra/linear-equations",
    prerequisiteIds: ["pre.equations.one-two-step"],
  },
  {
    id: "pre.lines.slope",
    order: 33,
    groupId: "pre-algebra-algebra",
    title: "Find slope from two points",
    summary: "Use rise over run and simplify the resulting ratio.",
    lessonId: "pre-algebra/slope-and-lines",
    prerequisiteIds: ["pre.integers.operations", "pre.equations.one-two-step"],
  },
  {
    id: "pre.lines.slope-intercept",
    order: 34,
    groupId: "pre-algebra-algebra",
    title: "Read slope & y-intercept",
    summary: "Pull m and b out of y = mx + b and use parallel/perpendicular slope relationships.",
    lessonId: "pre-algebra/slope-and-lines",
    prerequisiteIds: ["pre.lines.slope", "frac.simplify"],
  },

  // ----------------------------------------------------- Algebra: polynomials
  {
    id: "alg.polynomial.multiply",
    order: 35,
    groupId: "algebra-polynomials",
    title: "Multiply binomials",
    summary: "Expand (x + a)(x + b) by distributing every term.",
    lessonId: "algebra/polynomials-and-factoring",
    prerequisiteIds: ["arith.mul.facts", "arith.add.two-digit"],
  },
  {
    id: "alg.special-products",
    order: 36,
    groupId: "algebra-polynomials",
    title: "Spot special products & conjugates",
    summary: "Recognise (x + a)(x − a) = x² − a² and radical conjugates.",
    lessonId: "algebra/polynomials-and-factoring",
    prerequisiteIds: ["alg.polynomial.multiply"],
  },
  {
    id: "alg.factor.gcf",
    order: 37,
    groupId: "algebra-polynomials",
    title: "Factor out the GCF",
    summary: "Pull the greatest common number and variable out of every term.",
    lessonId: "algebra/polynomials-and-factoring",
    prerequisiteIds: ["arith.mul.facts", "arith.divide.facts"],
  },
  {
    id: "alg.factor.monic",
    order: 38,
    groupId: "algebra-polynomials",
    title: "Factor x² + bx + c",
    summary: "Find two numbers that multiply to c and add to b.",
    lessonId: "algebra/polynomials-and-factoring",
    prerequisiteIds: ["alg.factor.gcf", "alg.polynomial.multiply"],
  },
  {
    id: "alg.factor.diff-squares",
    order: 39,
    groupId: "algebra-polynomials",
    title: "Factor a difference of squares",
    summary: "Write x² − a² as (x − a)(x + a).",
    lessonId: "algebra/polynomials-and-factoring",
    prerequisiteIds: ["alg.special-products", "alg.factor.gcf"],
  },
  {
    id: "alg.factor.nonmonic",
    order: 40,
    groupId: "algebra-polynomials",
    title: "Factor ax² + bx + c",
    summary: "Use the AC method: split the middle term, then group.",
    lessonId: "algebra/factoring-harder-quadratics",
    prerequisiteIds: ["alg.factor.monic", "alg.factor.gcf"],
  },
  {
    id: "alg.factor.grouping",
    order: 41,
    groupId: "algebra-polynomials",
    title: "Factor four terms by grouping",
    summary: "Group terms in pairs, pull out the common factor, and spot the shared binomial.",
    lessonId: "algebra/factoring-harder-quadratics",
    prerequisiteIds: ["alg.factor.gcf"],
  },

  // ------------------------------------------- Algebra: rationals, radicals, limits
  {
    id: "alg.rational.simplify",
    order: 42,
    groupId: "algebra-rationals-limits",
    title: "Simplify rational expressions",
    summary: "Factor top and bottom, then cancel the common factor (and note excluded values).",
    lessonId: "algebra/rational-expressions-and-radicals",
    prerequisiteIds: ["alg.factor.diff-squares", "alg.factor.gcf"],
  },
  {
    id: "alg.radical.simplify",
    order: 43,
    groupId: "algebra-rationals-limits",
    title: "Simplify square roots",
    summary: "Pull the largest perfect-square factor out of the radicand.",
    lessonId: "algebra/rational-expressions-and-radicals",
    prerequisiteIds: ["arith.mul.facts"],
  },
  {
    id: "alg.radical.rationalize",
    order: 44,
    groupId: "algebra-rationals-limits",
    title: "Rationalize a denominator",
    summary: "Multiply top and bottom by the radical (or conjugate) to clear a root from the bottom.",
    lessonId: "algebra/rational-expressions-and-radicals",
    prerequisiteIds: ["alg.radical.simplify", "frac.equivalent", "alg.special-products"],
  },
  {
    id: "calc.limit.direct",
    order: 45,
    groupId: "algebra-rationals-limits",
    title: "Evaluate limits by substitution",
    summary: "Plug in the x-value when the expression is defined there; expand first when needed.",
    lessonId: "algebra/limits-the-payoff",
    prerequisiteIds: ["arith.order-of-operations", "alg.polynomial.multiply"],
  },
  {
    id: "calc.limit.factor",
    order: 46,
    groupId: "algebra-rationals-limits",
    title: "Evaluate limits by factoring",
    summary: "Factor an indeterminate rational expression, cancel the common factor, then substitute.",
    lessonId: "algebra/limits-the-payoff",
    prerequisiteIds: ["alg.factor.diff-squares", "alg.factor.monic", "alg.rational.simplify"],
  },
  {
    id: "calc.limit.rationalize",
    order: 47,
    groupId: "algebra-rationals-limits",
    title: "Evaluate limits with conjugates",
    summary: "Multiply by the conjugate to cancel the radical that causes 0/0.",
    lessonId: "algebra/limits-the-payoff",
    prerequisiteIds: ["alg.radical.rationalize", "alg.special-products"],
  },

  // ---------------------------------------------------------------- Quadratics
  {
    id: "quad.zero-product",
    order: 48,
    groupId: "quadratics",
    title: "Use the zero product property",
    summary: "If a product equals zero, at least one factor must equal zero.",
    lessonId: "quadratics/solve-by-factoring-and-roots",
    prerequisiteIds: ["alg.factor.monic"],
  },
  {
    id: "quad.square-roots",
    order: 49,
    groupId: "quadratics",
    title: "Solve x² = k with square roots",
    summary: "Remember both the positive and negative square roots when solving x² = k.",
    lessonId: "quadratics/solve-by-factoring-and-roots",
    prerequisiteIds: ["pre.exponents.evaluate", "pre.integers.absolute-value"],
  },
  {
    id: "quad.solve-factoring",
    order: 50,
    groupId: "quadratics",
    title: "Solve quadratic equations by factoring",
    summary: "Write the quadratic in factored form, apply the zero product property, and check.",
    lessonId: "quadratics/solve-by-factoring-and-roots",
    prerequisiteIds: ["alg.factor.monic", "alg.factor.nonmonic", "quad.zero-product"],
  },
  {
    id: "quad.complete-square",
    order: 51,
    groupId: "quadratics",
    title: "Complete the square",
    summary: "Find the constant that makes a perfect-square trinomial and solve by taking roots.",
    lessonId: "quadratics/complete-the-square",
    prerequisiteIds: ["alg.special-products", "alg.factor.monic", "quad.square-roots"],
  },
  {
    id: "quad.discriminant",
    order: 52,
    groupId: "quadratics",
    title: "Evaluate & interpret the discriminant",
    summary: "Compute b² − 4ac and use its sign to count real solutions.",
    lessonId: "quadratics/quadratic-formula",
    prerequisiteIds: ["pre.integers.operations", "pre.exponents.evaluate"],
  },
  {
    id: "quad.formula",
    order: 53,
    groupId: "quadratics",
    title: "Solve with the quadratic formula",
    summary: "Substitute a, b, and c into x = (−b ± √(b² − 4ac))/(2a) and simplify.",
    lessonId: "quadratics/quadratic-formula",
    prerequisiteIds: ["quad.discriminant", "quad.complete-square", "alg.radical.simplify"],
  },
];

export const SKILL_MAP: Readonly<Record<string, SkillDef>> = Object.fromEntries(
  SKILLS.map((skill) => [skill.id, skill]),
);

export const SKILL_IDS: ReadonlySet<string> = new Set(SKILLS.map((skill) => skill.id));

export const SKILL_GROUP_MAP: Readonly<Record<string, SkillGroupDef>> = Object.fromEntries(
  SKILL_GROUPS.map((group) => [group.id, group]),
);

export function getSkill(skillId: string): SkillDef | undefined {
  return SKILL_MAP[skillId];
}

export function getSkillGroup(groupId: string): SkillGroupDef | undefined {
  return SKILL_GROUP_MAP[groupId];
}

export function getGroupSkills(groupId: string): SkillDef[] {
  return SKILLS.filter((skill) => skill.groupId === groupId).sort((a, b) => a.order - b.order);
}

/** All direct and indirect prerequisites of a skill, excluding the skill itself. */
export function getPrerequisiteClosure(skillId: string): string[] {
  const seen = new Set<string>();
  const queue = [...(SKILL_MAP[skillId]?.prerequisiteIds ?? [])];
  while (queue.length > 0) {
    const current = queue.shift() as string;
    if (seen.has(current)) continue;
    seen.add(current);
    const skill = SKILL_MAP[current];
    if (skill) queue.push(...skill.prerequisiteIds);
  }
  return [...seen];
}

/** True when `candidateId` is a (direct or indirect) prerequisite of `skillId`. */
export function isPrerequisiteOf(candidateId: string, skillId: string): boolean {
  if (candidateId === skillId) return false;
  return getPrerequisiteClosure(skillId).includes(candidateId);
}

/**
 * Given a set of skills that came back as gaps, keep only the deepest causes:
 * any gap that is merely downstream of another gap is dropped.
 */
export function getRootGaps(gapSkillIds: readonly string[]): string[] {
  const gaps = new Set(gapSkillIds.filter((id) => SKILL_IDS.has(id)));
  return SKILLS.filter((skill) => {
    if (!gaps.has(skill.id)) return false;
    for (const other of gaps) {
      if (other !== skill.id && isPrerequisiteOf(other, skill.id)) return false;
    }
    return true;
  }).map((skill) => skill.id);
}

/** Turn stored evidence into a human-friendly level. */
export function masteryLevel(
  skillProgress: { attempts: number; mastery: number } | null | undefined,
): SkillLevel {
  if (!skillProgress || skillProgress.attempts <= 0) return "untested";
  if (skillProgress.mastery >= 75) return "strong";
  if (skillProgress.mastery >= 45) return "developing";
  return "needs-work";
}

export const SKILL_LEVEL_LABEL: Record<SkillLevel, string> = {
  untested: "Not checked",
  "needs-work": "Needs work",
  developing: "Developing",
  strong: "Strong",
};

/** Anchor id used on the skill map page. */
export function skillAnchor(skillId: string): string {
  return `skill-${skillId.replace(/[^a-zA-Z0-9]+/g, "-")}`;
}
