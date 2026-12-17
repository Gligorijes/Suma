/**
 * Suma's knowledge graph.
 *
 * Lessons are the surface learners see; skills are the atoms we actually track
 * and diagnose. Every lesson template points at exactly one skill below, and
 * every skill lists the direct prerequisites that must be solid before it.
 * The graph is intentionally small and focused on the path from arithmetic to
 * the first calculus limits, rather than pretending to cover all of mathematics.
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
    id: "algebra-polynomials",
    order: 3,
    topicSlug: "algebra",
    title: "Polynomials & factoring",
    subtitle: "Expand binomials, spot special patterns, and factor quadratics.",
    mapRef: "Modules 8–9",
  },
  {
    id: "algebra-rationals-limits",
    order: 4,
    topicSlug: "algebra",
    title: "Rationals, radicals & limits",
    subtitle: "Simplify rational expressions, rationalize denominators, and take your first limits.",
    mapRef: "Modules 11 & 23.1",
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

  // ----------------------------------------------------- Algebra: polynomials
  {
    id: "alg.polynomial.multiply",
    order: 16,
    groupId: "algebra-polynomials",
    title: "Multiply binomials",
    summary: "Expand (x + a)(x + b) by distributing every term.",
    lessonId: "algebra/polynomials-and-factoring",
    prerequisiteIds: ["arith.mul.facts", "arith.add.two-digit"],
  },
  {
    id: "alg.special-products",
    order: 17,
    groupId: "algebra-polynomials",
    title: "Spot special products & conjugates",
    summary: "Recognise (x + a)(x − a) = x² − a² and radical conjugates.",
    lessonId: "algebra/polynomials-and-factoring",
    prerequisiteIds: ["alg.polynomial.multiply"],
  },
  {
    id: "alg.factor.gcf",
    order: 18,
    groupId: "algebra-polynomials",
    title: "Factor out the GCF",
    summary: "Pull the greatest common number and variable out of every term.",
    lessonId: "algebra/polynomials-and-factoring",
    prerequisiteIds: ["arith.mul.facts", "arith.divide.facts"],
  },
  {
    id: "alg.factor.monic",
    order: 19,
    groupId: "algebra-polynomials",
    title: "Factor x² + bx + c",
    summary: "Find two numbers that multiply to c and add to b.",
    lessonId: "algebra/polynomials-and-factoring",
    prerequisiteIds: ["alg.factor.gcf", "alg.polynomial.multiply"],
  },
  {
    id: "alg.factor.diff-squares",
    order: 20,
    groupId: "algebra-polynomials",
    title: "Factor a difference of squares",
    summary: "Write x² − a² as (x − a)(x + a).",
    lessonId: "algebra/polynomials-and-factoring",
    prerequisiteIds: ["alg.special-products", "alg.factor.gcf"],
  },
  {
    id: "alg.factor.nonmonic",
    order: 21,
    groupId: "algebra-polynomials",
    title: "Factor ax² + bx + c",
    summary: "Use the AC method: split the middle term, then group.",
    lessonId: "algebra/factoring-harder-quadratics",
    prerequisiteIds: ["alg.factor.monic", "alg.factor.gcf"],
  },
  {
    id: "alg.factor.grouping",
    order: 22,
    groupId: "algebra-polynomials",
    title: "Factor four terms by grouping",
    summary: "Group terms in pairs, pull out the common factor, and spot the shared binomial.",
    lessonId: "algebra/factoring-harder-quadratics",
    prerequisiteIds: ["alg.factor.gcf"],
  },

  // ------------------------------------------- Algebra: rationals, radicals, limits
  {
    id: "alg.rational.simplify",
    order: 23,
    groupId: "algebra-rationals-limits",
    title: "Simplify rational expressions",
    summary: "Factor top and bottom, then cancel the common factor (and note excluded values).",
    lessonId: "algebra/rational-expressions-and-radicals",
    prerequisiteIds: ["alg.factor.diff-squares", "alg.factor.gcf"],
  },
  {
    id: "alg.radical.simplify",
    order: 24,
    groupId: "algebra-rationals-limits",
    title: "Simplify square roots",
    summary: "Pull the largest perfect-square factor out of the radicand.",
    lessonId: "algebra/rational-expressions-and-radicals",
    prerequisiteIds: ["arith.mul.facts"],
  },
  {
    id: "alg.radical.rationalize",
    order: 25,
    groupId: "algebra-rationals-limits",
    title: "Rationalize a denominator",
    summary: "Multiply top and bottom by the radical (or conjugate) to clear a root from the bottom.",
    lessonId: "algebra/rational-expressions-and-radicals",
    prerequisiteIds: ["alg.radical.simplify", "frac.equivalent", "alg.special-products"],
  },
  {
    id: "calc.limit.direct",
    order: 26,
    groupId: "algebra-rationals-limits",
    title: "Evaluate limits by substitution",
    summary: "Plug in the x-value when the expression is defined there; expand first when needed.",
    lessonId: "algebra/limits-the-payoff",
    prerequisiteIds: ["arith.order-of-operations", "alg.polynomial.multiply"],
  },
  {
    id: "calc.limit.factor",
    order: 27,
    groupId: "algebra-rationals-limits",
    title: "Evaluate limits by factoring",
    summary: "Factor an indeterminate rational expression, cancel the common factor, then substitute.",
    lessonId: "algebra/limits-the-payoff",
    prerequisiteIds: ["alg.factor.diff-squares", "alg.factor.monic", "alg.rational.simplify"],
  },
  {
    id: "calc.limit.rationalize",
    order: 28,
    groupId: "algebra-rationals-limits",
    title: "Evaluate limits with conjugates",
    summary: "Multiply by the conjugate to cancel the radical that causes 0/0.",
    lessonId: "algebra/limits-the-payoff",
    prerequisiteIds: ["alg.radical.rationalize", "alg.special-products"],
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
