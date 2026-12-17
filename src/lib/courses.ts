import type { QuestionFormat } from "@/lib/engine/types";
import type { TemplateId } from "@/lib/engine/templates";

export interface LessonPlanItem {
  template: TemplateId;
  format: QuestionFormat;
  count: number;
}

export interface LessonDef {
  id: string;
  slug: string;
  number: string;
  title: string;
  blurb: string;
  minutes: number;
  plan: LessonPlanItem[];
}

export interface TopicTheme {
  accent: string;
  accentDeep: string;
  soft: string;
  mid: string;
}

export interface TopicDef {
  id: string;
  slug: string;
  order: number;
  number: string;
  title: string;
  kicker: string;
  tagline: string;
  description: string;
  longDescription: string[];
  objectives: string[];
  lessons: LessonDef[];
  sample: {
    prompt: string;
    work: string;
    answer: string;
  };
  faqs: { question: string; answer: string }[];
  theme: TopicTheme;
}

const lesson = (
  topicSlug: string,
  slug: string,
  number: string,
  title: string,
  blurb: string,
  minutes: number,
  plan: LessonPlanItem[],
): LessonDef => ({
  id: `${topicSlug}/${slug}`,
  slug,
  number,
  title,
  blurb,
  minutes,
  plan,
});

function assertTen(plan: LessonPlanItem[]): LessonPlanItem[] {
  const total = plan.reduce((sum, item) => sum + item.count, 0);
  if (total !== 10) {
    throw new Error(`A Suma lesson plan must contain 10 questions, got ${total}`);
  }
  return plan;
}

const arithmeticLessons: LessonDef[] = [
  lesson("arithmetic", "addition-warm-up", "01", "Addition warm-up", "Add 2- and 3-digit numbers in your head by splitting them into friendly pieces.", 5, assertTen([
    { template: "addTwoDigit", format: "choice", count: 1 },
    { template: "addTwoDigit", format: "input", count: 2 },
    { template: "addTens", format: "choice", count: 1 },
    { template: "addTens", format: "input", count: 1 },
    { template: "addThreeDigit", format: "choice", count: 1 },
    { template: "addThreeDigit", format: "input", count: 1 },
    { template: "missingAddend", format: "choice", count: 1 },
    { template: "missingAddend", format: "input", count: 2 },
  ])),
  lesson("arithmetic", "subtraction-steps", "02", "Subtraction steps", "Take away tens and ones one step at a time—and check your work with addition.", 5, assertTen([
    { template: "subTwoDigit", format: "choice", count: 1 },
    { template: "subTwoDigit", format: "input", count: 2 },
    { template: "subThreeDigit", format: "choice", count: 1 },
    { template: "subThreeDigit", format: "input", count: 1 },
    { template: "subFromHundred", format: "choice", count: 1 },
    { template: "subFromHundred", format: "input", count: 1 },
    { template: "missingSubtrahend", format: "choice", count: 1 },
    { template: "missingSubtrahend", format: "input", count: 2 },
  ])),
  lesson("arithmetic", "times-table-toolkit", "03", "Times table toolkit", "Multiply up to 10 × 10 with shortcuts instead of memorising a wall of numbers.", 6, assertTen([
    { template: "timesTable", format: "choice", count: 2 },
    { template: "timesTable", format: "input", count: 2 },
    { template: "missingFactor", format: "choice", count: 1 },
    { template: "missingFactor", format: "input", count: 2 },
    { template: "timesMultipleOfTen", format: "choice", count: 1 },
    { template: "timesMultipleOfTen", format: "input", count: 2 },
  ])),
  lesson("arithmetic", "division-basics", "04", "Division, shared fairly", "Split numbers into equal groups and use multiplication facts to find your way back.", 6, assertTen([
    { template: "divideExact", format: "choice", count: 2 },
    { template: "divideExact", format: "input", count: 1 },
    { template: "divideLarger", format: "choice", count: 1 },
    { template: "divideLarger", format: "input", count: 2 },
    { template: "sharingStory", format: "choice", count: 1 },
    { template: "sharingStory", format: "input", count: 1 },
    { template: "missingDivisor", format: "input", count: 2 },
  ])),
  lesson("arithmetic", "operation-order", "05", "Operation order", "Learn why 2 + 3 × 4 isn't 20, and when brackets get the first turn.", 6, assertTen([
    { template: "addThenMultiply", format: "choice", count: 2 },
    { template: "addThenMultiply", format: "input", count: 1 },
    { template: "parenthesesFirst", format: "choice", count: 1 },
    { template: "parenthesesFirst", format: "input", count: 1 },
    { template: "subtractThenMultiply", format: "choice", count: 1 },
    { template: "subtractThenMultiply", format: "input", count: 1 },
    { template: "addThenDivide", format: "input", count: 1 },
    { template: "timesThenSubtract", format: "input", count: 2 },
  ])),
  lesson("arithmetic", "arithmetic-checkpoint", "06", "Arithmetic checkpoint", "A mixed set of all four operations. Prove that the basics have stuck.", 7, assertTen([
    { template: "addTwoDigit", format: "choice", count: 1 },
    { template: "subTwoDigit", format: "input", count: 1 },
    { template: "timesTable", format: "choice", count: 1 },
    { template: "timesTable", format: "input", count: 1 },
    { template: "missingFactor", format: "input", count: 1 },
    { template: "divideExact", format: "choice", count: 1 },
    { template: "sharingStory", format: "input", count: 1 },
    { template: "addThenMultiply", format: "choice", count: 1 },
    { template: "parenthesesFirst", format: "input", count: 1 },
    { template: "subThreeDigit", format: "choice", count: 1 },
  ])),
];

const fractionLessons: LessonDef[] = [
  lesson("fractions", "what-is-a-fraction", "01", "What is a fraction?", "Meet numerators, denominators, and the equal parts in between.", 5, assertTen([
    { template: "nameNumerator", format: "choice", count: 2 },
    { template: "nameDenominator", format: "choice", count: 2 },
    { template: "fractionFromBar", format: "input", count: 3 },
    { template: "shadedChoice", format: "choice", count: 1 },
    { template: "fractionFromStory", format: "input", count: 2 },
  ])),
  lesson("fractions", "equivalent-fractions", "02", "Equivalent fractions", "Different top and bottom numbers can describe exactly the same amount.", 6, assertTen([
    { template: "missingNumerator", format: "choice", count: 1 },
    { template: "missingNumerator", format: "input", count: 2 },
    { template: "missingDenominator", format: "input", count: 2 },
    { template: "chooseEquivalent", format: "choice", count: 2 },
    { template: "simplifyFraction", format: "input", count: 2 },
    { template: "equivalentOrNot", format: "choice", count: 1 },
  ])),
  lesson("fractions", "comparing-fractions", "03", "Which fraction is bigger?", "Compare fractions with confidence—no calculator required.", 6, assertTen([
    { template: "compareSymbol", format: "choice", count: 4 },
    { template: "chooseLarger", format: "choice", count: 3 },
    { template: "chooseSmallest", format: "choice", count: 2 },
    { template: "benchmarkHalf", format: "choice", count: 1 },
  ])),
  lesson("fractions", "add-subtract-fractions", "04", "Add & subtract fractions", "When denominators match, keep them and work on the numerators.", 6, assertTen([
    { template: "addLike", format: "choice", count: 1 },
    { template: "addLike", format: "input", count: 2 },
    { template: "subtractLike", format: "choice", count: 1 },
    { template: "subtractLike", format: "input", count: 2 },
    { template: "missingNumeratorLike", format: "input", count: 1 },
    { template: "wordProblemAdd", format: "choice", count: 1 },
    { template: "wordProblemSub", format: "choice", count: 1 },
    { template: "wordProblemSub", format: "input", count: 1 },
  ])),
  lesson("fractions", "fraction-of-a-number", "05", "Fraction of a number", "Find a fraction of an amount in two calm moves: divide, then multiply.", 6, assertTen([
    { template: "fractionOfAmount", format: "choice", count: 2 },
    { template: "fractionOfAmount", format: "input", count: 2 },
    { template: "wordProblemFractionOf", format: "choice", count: 1 },
    { template: "wordProblemFractionOf", format: "input", count: 1 },
    { template: "remainingFractionOfAmount", format: "choice", count: 1 },
    { template: "remainingFractionOfAmount", format: "input", count: 1 },
    { template: "fractionOfAmountReverse", format: "choice", count: 1 },
    { template: "fractionOfAmountReverse", format: "input", count: 1 },
  ])),
  lesson("fractions", "fraction-checkpoint", "06", "Fraction checkpoint", "Name, compare, simplify, add, and take a fraction of an amount in one mixed set.", 7, assertTen([
    { template: "fractionFromBar", format: "input", count: 1 },
    { template: "missingNumerator", format: "input", count: 1 },
    { template: "chooseEquivalent", format: "choice", count: 1 },
    { template: "simplifyFraction", format: "input", count: 1 },
    { template: "compareSymbol", format: "choice", count: 1 },
    { template: "chooseLarger", format: "choice", count: 1 },
    { template: "addLike", format: "input", count: 1 },
    { template: "subtractLike", format: "choice", count: 1 },
    { template: "fractionOfAmount", format: "input", count: 1 },
    { template: "wordProblemFractionOf", format: "choice", count: 1 },
  ])),
];

const decimalsLessons: LessonDef[] = [
  lesson("decimals-percents", "decimal-operations", "01", "Decimals, point taken", "Add, subtract, multiply, and compare decimals without losing the decimal point.", 6, assertTen([
    { template: "decimalAdd", format: "choice", count: 1 },
    { template: "decimalAdd", format: "input", count: 2 },
    { template: "decimalSubtract", format: "choice", count: 1 },
    { template: "decimalSubtract", format: "input", count: 2 },
    { template: "decimalMultiply", format: "choice", count: 2 },
    { template: "compareDecimals", format: "choice", count: 2 },
  ])),
  lesson("decimals-percents", "fractions-decimals-percents", "02", "Three faces of a number", "Move smoothly between fractions, decimals, and percentages.", 6, assertTen([
    { template: "fractionToDecimal", format: "choice", count: 1 },
    { template: "fractionToDecimal", format: "input", count: 2 },
    { template: "decimalToPercent", format: "choice", count: 2 },
    { template: "percentToFraction", format: "choice", count: 1 },
    { template: "percentToFraction", format: "input", count: 2 },
    { template: "fractionToPercent", format: "choice", count: 2 },
  ])),
  lesson("decimals-percents", "ratios-and-rates", "03", "Ratios, rates & proportions", "Simplify ratios, find unit rates, and solve proportions with cross-multiplication.", 6, assertTen([
    { template: "simplifyRatio", format: "choice", count: 2 },
    { template: "unitRate", format: "choice", count: 1 },
    { template: "unitRate", format: "input", count: 2 },
    { template: "solveProportion", format: "choice", count: 2 },
    { template: "solveProportion", format: "input", count: 3 },
  ])),
  lesson("decimals-percents", "percents-in-real-life", "04", "Percents in real life", "Find a percent of an amount, take a discount, and measure percent change.", 7, assertTen([
    { template: "percentOfNumber", format: "choice", count: 1 },
    { template: "percentOfNumber", format: "input", count: 3 },
    { template: "percentDiscount", format: "input", count: 3 },
    { template: "percentChange", format: "choice", count: 1 },
    { template: "percentChange", format: "input", count: 2 },
  ])),
];

const preAlgebraLessons: LessonDef[] = [
  lesson("pre-algebra", "integers-and-number-line", "01", "Integers & the number line", "Add, subtract, multiply, and divide signed numbers—and keep absolute value straight.", 6, assertTen([
    { template: "integerAddSubtract", format: "choice", count: 1 },
    { template: "integerAddSubtract", format: "input", count: 2 },
    { template: "integerMultiplyDivide", format: "choice", count: 1 },
    { template: "integerMultiplyDivide", format: "input", count: 2 },
    { template: "absoluteValue", format: "choice", count: 1 },
    { template: "absoluteValue", format: "input", count: 1 },
    { template: "compareIntegers", format: "choice", count: 2 },
  ])),
  lesson("pre-algebra", "exponents-and-roots", "02", "Exponents & roots", "Evaluate powers, flip negative exponents into reciprocals, and pull perfect squares and cubes.", 6, assertTen([
    { template: "evaluatePower", format: "choice", count: 1 },
    { template: "evaluatePower", format: "input", count: 2 },
    { template: "negativeExponent", format: "choice", count: 1 },
    { template: "negativeExponent", format: "input", count: 2 },
    { template: "squareRootEvaluate", format: "choice", count: 1 },
    { template: "squareRootEvaluate", format: "input", count: 1 },
    { template: "cubeRootEvaluate", format: "input", count: 1 },
    { template: "powerProduct", format: "choice", count: 1 },
  ])),
  lesson("pre-algebra", "expressions-and-like-terms", "03", "Expressions, simplified", "Evaluate expressions, combine like terms, and distribute without dropping a sign.", 6, assertTen([
    { template: "evaluateExpression", format: "input", count: 4 },
    { template: "combineLikeTerms", format: "choice", count: 3 },
    { template: "distributeExpression", format: "choice", count: 3 },
  ])),
  lesson("pre-algebra", "linear-equations", "04", "Solving linear equations", "One step, two steps, variables on both sides, and a few word problems.", 7, assertTen([
    { template: "solveOneStepEquation", format: "choice", count: 1 },
    { template: "solveOneStepEquation", format: "input", count: 2 },
    { template: "solveTwoStepEquation", format: "choice", count: 1 },
    { template: "solveTwoStepEquation", format: "input", count: 2 },
    { template: "solveBothSidesEquation", format: "choice", count: 1 },
    { template: "solveBothSidesEquation", format: "input", count: 1 },
    { template: "linearEquationWordProblem", format: "input", count: 2 },
  ])),
  lesson("pre-algebra", "slope-and-lines", "05", "Slope & straight lines", "Read slope and intercepts from points and equations, and use parallel/perpendicular rules.", 7, assertTen([
    { template: "slopeFromPoints", format: "choice", count: 3 },
    { template: "slopeInterceptParts", format: "choice", count: 1 },
    { template: "slopeInterceptParts", format: "input", count: 3 },
    { template: "parallelPerpendicularSlope", format: "choice", count: 3 },
  ])),
];

const algebraLessons: LessonDef[] = [
  lesson("algebra", "polynomials-and-factoring", "01", "Polynomials & first factors", "Multiply binomials, spot special products, and factor your first quadratics.", 7, assertTen([
    { template: "polyMultiply", format: "choice", count: 2 },
    { template: "specialProductDiffSquares", format: "choice", count: 1 },
    { template: "factorGcf", format: "choice", count: 2 },
    { template: "factorMonic", format: "choice", count: 3 },
    { template: "factorDiffSquares", format: "choice", count: 2 },
  ])),
  lesson("algebra", "factoring-harder-quadratics", "02", "Factoring, level two", "Tackle tougher quadratics, differences of squares, and four-term grouping.", 7, assertTen([
    { template: "factorMonic", format: "choice", count: 3 },
    { template: "factorDiffSquares", format: "choice", count: 1 },
    { template: "factorDiffSquares", format: "input", count: 1 },
    { template: "factorNonMonic", format: "choice", count: 3 },
    { template: "factorByGrouping", format: "choice", count: 2 },
  ])),
  lesson("algebra", "rational-expressions-and-radicals", "03", "Rationals & radicals", "Simplify rational expressions, pull squares out of roots, and rationalize denominators.", 7, assertTen([
    { template: "rationalSimplifyDiffSquares", format: "choice", count: 3 },
    { template: "rationalSimplifyGcf", format: "choice", count: 2 },
    { template: "squareRootSimplify", format: "choice", count: 2 },
    { template: "conjugateProduct", format: "input", count: 1 },
    { template: "rationalizeDenominator", format: "choice", count: 2 },
  ])),
  lesson("algebra", "limits-the-payoff", "04", "Limits: the payoff", "Watch factoring and conjugates turn 0/0 into your first calculus limits.", 8, assertTen([
    { template: "limitDirectSubstitution", format: "choice", count: 1 },
    { template: "limitDirectSubstitution", format: "input", count: 1 },
    { template: "limitExpandDifferenceQuotient", format: "input", count: 1 },
    { template: "limitFactorDiffSquares", format: "choice", count: 1 },
    { template: "limitFactorDiffSquares", format: "input", count: 1 },
    { template: "limitFactorTrinomial", format: "choice", count: 1 },
    { template: "limitFactorTrinomial", format: "input", count: 1 },
    { template: "limitByRationalizing", format: "choice", count: 1 },
    { template: "limitByRationalizing", format: "input", count: 2 },
  ])),
];

const quadraticsLessons: LessonDef[] = [
  lesson("quadratics", "solve-by-factoring-and-roots", "01", "Zero product, square roots", "Solve equations that are already factored, handle x² = k, and factor monic quadratics to find both solutions.", 7, assertTen([
    { template: "solveFactoredEquation", format: "choice", count: 2 },
    { template: "solveSquareRootEquation", format: "choice", count: 2 },
    { template: "solveSquareRootEquation", format: "input", count: 1 },
    { template: "solveMonicByFactoring", format: "choice", count: 3 },
    { template: "solveMonicByFactoring", format: "input", count: 2 },
  ])),
  lesson("quadratics", "complete-the-square", "02", "Complete the square", "Turn x² + bx into a perfect square, rewrite perfect-square trinomials, and solve by completing the square.", 7, assertTen([
    { template: "findCompletingConstant", format: "choice", count: 1 },
    { template: "findCompletingConstant", format: "input", count: 3 },
    { template: "rewriteCompletedSquare", format: "choice", count: 3 },
    { template: "solveByCompletingSquare", format: "choice", count: 3 },
  ])),
  lesson("quadratics", "quadratic-formula", "03", "The quadratic formula", "Use the discriminant to count real solutions and the quadratic formula to solve any quadratic.", 7, assertTen([
    { template: "discriminantValue", format: "choice", count: 1 },
    { template: "discriminantValue", format: "input", count: 3 },
    { template: "discriminantNature", format: "choice", count: 3 },
    { template: "solveByQuadraticFormula", format: "choice", count: 3 },
  ])),
];

export const topics: TopicDef[] = [
  {
    id: "arithmetic",
    slug: "arithmetic",
    order: 1,
    number: "01",
    title: "Arithmetic",
    kicker: "Start here",
    tagline: "The four operations, made friendly.",
    description:
      "Learn to add, subtract, multiply, and divide with confidence. Six short lessons, ten questions each, with explanations that actually make sense.",
    longDescription: [
      "Arithmetic is the toolkit everything else in math borrows from. Once you can add, subtract, multiply, and divide without second-guessing yourself, fractions, algebra, and money math all get a lot less intimidating.",
      "Each lesson in this topic introduces one idea, gives you ten freshly generated questions, and explains every answer in a sentence or two. If a question trips you up, it comes back later in the same lesson.",
    ],
    objectives: [
      "Add and subtract 2- and 3-digit numbers by splitting them into tens and ones.",
      "Use times-table shortcuts for the 4s, 5s, 9s, and 10s.",
      "Connect multiplication and division as opposite operations.",
      "Apply the order of operations, including brackets, without guessing.",
    ],
    lessons: arithmeticLessons,
    sample: {
      prompt: "What is 47 + 28?",
      work: "Split 28 into 20 + 8. Then 47 + 20 = 67, and 67 + 8 = 75.",
      answer: "75",
    },
    faqs: [
      {
        question: "Do I need to know my times tables by heart?",
        answer:
          "No. The lessons teach shortcuts—like doubling for the 4s or subtracting one group for the 9s—so you can work answers out quickly even if they don't feel automatic yet.",
      },
      {
        question: "Can I use a calculator?",
        answer:
          "You can, but the goal is to need it less. Every question uses small enough numbers that a mental strategy works, and every explanation shows one.",
      },
      {
        question: "How long does the Arithmetic topic take?",
        answer:
          "About 35 minutes of practice across six lessons. There is no timer and no penalty for stopping halfway and coming back later.",
      },
    ],
    theme: {
      accent: "#2847E0",
      accentDeep: "#1B31A6",
      soft: "#DCE4FF",
      mid: "#9FB3FF",
    },
  },
  {
    id: "fractions",
    slug: "fractions",
    order: 2,
    number: "02",
    title: "Fractions",
    kicker: "Next up",
    tagline: "Parts of a whole, without the panic.",
    description:
      "Understand what fractions mean, compare them, simplify them, and add or subtract them. Built on simple pictures and plain-English explanations.",
    longDescription: [
      "Fractions have a reputation for being confusing. Usually that's because they get taught as rules to memorise instead of amounts you can picture. Here, every rule starts with a simple question: how many equal parts are there, and how many do we have?",
      "This topic builds slowly from naming a fraction to comparing, simplifying, adding, subtracting, and finding a fraction of an amount. It unlocks after Arithmetic so you already have the multiplication and division skills you'll need.",
    ],
    objectives: [
      "Name the numerator and denominator and explain what each one counts.",
      "Recognise equivalent fractions and write any fraction in simplest form.",
      "Compare fractions using common denominators or cross-multiplication.",
      "Add, subtract, and find fractions of amounts in real situations.",
    ],
    lessons: fractionLessons,
    sample: {
      prompt: "What is 1/4 + 2/4?",
      work: "The denominators match, so add the numerators: 1 + 2 = 3. Keep the denominator: 3/4.",
      answer: "3/4",
    },
    faqs: [
      {
        question: "Why are fractions unlocked after Arithmetic?",
        answer:
          "To compare fractions or find 3/4 of 20, you need multiplication and division. Finishing Arithmetic first means Fractions feels like a next step, not a leap.",
      },
      {
        question: "Do I have to simplify every answer?",
        answer:
          "For most questions, a fraction with the same value is accepted either way—2/4 counts for 1/2. Only questions that specifically ask for simplest form require the reduced version.",
      },
      {
        question: "What if I get a question wrong?",
        answer:
          "You'll see the correct answer and a short explanation straight away. That question returns a few turns later so you can lock in the idea before the lesson ends.",
      },
    ],
    theme: {
      accent: "#EE5B38",
      accentDeep: "#B83A1E",
      soft: "#FFE2D8",
      mid: "#FFB59F",
    },
  },
  {
    id: "decimals-percents",
    slug: "decimals-percents",
    order: 3,
    number: "03",
    title: "Decimals & percents",
    kicker: "Then",
    tagline: "Points, parts, and percentages.",
    description:
      "Work confidently with decimals, convert between fractions, decimals, and percents, simplify ratios, find unit rates, and handle discounts and percent change.",
    longDescription: [
      "Decimals, fractions, and percentages are three ways of writing the same amount. Once you can move between them without hesitating, recipes, prices, test scores, and statistics stop looking like three different languages.",
      "This topic starts by lining up decimal points for arithmetic, then connects decimals to fractions and percents. You will finish with ratios, unit rates, proportions, and the percent calculations that show up in everyday life.",
    ],
    objectives: [
      "Add, subtract, multiply, and compare decimals using place value.",
      "Convert fluently between fractions, decimals, and percentages.",
      "Simplify ratios, find unit rates, and solve proportions by cross-multiplying.",
      "Calculate a percent of an amount, a discount, and a percent increase or decrease.",
    ],
    lessons: decimalsLessons,
    sample: {
      prompt: "What is 25% of 80?",
      work: "Write 25% as 0.25, then multiply: 0.25 × 80 = 20.",
      answer: "20",
    },
    faqs: [
      {
        question: "Why do decimals come after fractions?",
        answer:
          "Converting 3/4 to 0.75 or 75% asks you to divide and multiply, and reducing 25/100 to 1/4 uses fraction simplification. Fractions first makes this topic much smoother.",
      },
      {
        question: "How do I remember which way to move the decimal point?",
        answer:
          "Percent means 'per 100'. Decimal to percent multiplies by 100 (the point moves two places right); percent to decimal divides by 100 (the point moves two places left).",
      },
      {
        question: "What if I type 2.5 instead of 2.50 for a money answer?",
        answer:
          "Both are accepted. Decimal answers are checked by value, so trailing zeros and leading zeros do not matter.",
      },
    ],
    theme: {
      accent: "#D98A00",
      accentDeep: "#875400",
      soft: "#FFF0C8",
      mid: "#FFD776",
    },
  },
  {
    id: "pre-algebra",
    slug: "pre-algebra",
    order: 4,
    number: "04",
    title: "Pre-Algebra",
    kicker: "Then",
    tagline: "Integers, powers, equations, and lines.",
    description:
      "Learn signed number arithmetic, exponents and roots, algebraic expressions, one- and two-step linear equations, variables on both sides, and slope.",
    longDescription: [
      "Algebra starts the moment letters stand in for numbers. Before factoring quadratics, though, you need to be fluent with negative numbers, powers and roots, and the basic moves for simplifying and solving equations.",
      "This topic covers those foundations in five focused lessons. You will work with the number line, evaluate and simplify expressions, isolate x on both sides of an equation, and read slope and intercepts from straight lines.",
    ],
    objectives: [
      "Add, subtract, multiply, and divide signed integers, and evaluate absolute values.",
      "Evaluate powers and roots, including negative exponents and the product rule.",
      "Evaluate, combine, and expand algebraic expressions.",
      "Solve one-step, two-step, and variables-on-both-sides linear equations.",
      "Compute slope from two points and read slope and y-intercept from y = mx + b.",
    ],
    lessons: preAlgebraLessons,
    sample: {
      prompt: "Solve for x: 3x − 7 = 14.",
      work: "Add 7 to both sides: 3x = 21. Divide both sides by 3: x = 7.",
      answer: "x = 7",
    },
    faqs: [
      {
        question: "I keep losing minus signs. What helps?",
        answer:
          "Slow down on the sign rule: different signs give a negative product or quotient, the same signs give a positive one. The feedback explanations repeat the rule every time it matters.",
      },
      {
        question: "Do I need to memorise the slope formula?",
        answer:
          "It helps: slope = (y₂ − y₁)/(x₂ − x₁), or rise over run. The lesson asks you to apply it to points, then connects it to y = mx + b.",
      },
      {
        question: "Why are variables on both sides in the same topic?",
        answer:
          "The move is always the same: collect the variable terms on one side and the constants on the other. It is a natural extension of two-step equations, not a separate skill.",
      },
    ],
    theme: {
      accent: "#7A4DE8",
      accentDeep: "#5330B0",
      soft: "#E9E1FF",
      mid: "#C6B4FF",
    },
  },
  {
    id: "algebra",
    slug: "algebra",
    order: 5,
    number: "05",
    title: "Algebra bridge",
    kicker: "Then",
    tagline: "From factoring to your first limit.",
    description:
      "Bridge the gap between arithmetic and calculus. Expand and factor polynomials, simplify rational expressions and radicals, then evaluate your first limits by factoring and using conjugates.",
    longDescription: [
      "Most students meet limits before they are fluent with the algebra inside them. A limit like (x² − 9)/(x − 3) is not hard because of calculus—it is hard because you need to recognise a difference of squares, factor it, and cancel cleanly.",
      "This topic builds that algebra on purpose: multiply and factor polynomials, handle rational expressions and radicals, and then use those moves to evaluate limits. Every lesson tags its questions by skill, so a missed limit can point straight back to the algebra that needs another look.",
    ],
    objectives: [
      "Expand binomials and recognise special products such as a difference of squares.",
      "Factor quadratics, including ones where the leading coefficient is not 1, and factor by grouping.",
      "Simplify rational expressions, simplify square roots, and rationalize denominators.",
      "Evaluate limits by direct substitution, factoring, and multiplying by a conjugate.",
    ],
    lessons: algebraLessons,
    sample: {
      prompt: "What is the limit as x → 3 of (x² − 9)/(x − 3)?",
      work: "Factor x² − 9 as (x − 3)(x + 3). Cancel (x − 3) to get x + 3, then substitute x = 3: 3 + 3 = 6.",
      answer: "6",
    },
    faqs: [
      {
        question: "Do I need to know calculus before starting this topic?",
        answer:
          "No. The final lesson introduces limits from scratch and only uses the factoring and algebra taught earlier in this topic. Think of it as a preview of why the algebra matters.",
      },
      {
        question: "Why is there a whole lesson on factoring?",
        answer:
          "Factoring is the single biggest bottleneck between Algebra 1 and calculus. Limits, rational expressions, and later integration all assume you can spot a common factor quickly.",
      },
      {
        question: "What happens if I miss a limit question?",
        answer:
          "You get the immediate explanation and the question comes back later, just like in every Suma lesson. The check-up can also tell you whether a missed limit traces back to factoring, simplifying, or rationalizing.",
      },
    ],
    theme: {
      accent: "#0E8A6B",
      accentDeep: "#0A6350",
      soft: "#D6F2E5",
      mid: "#8FDCC2",
    },
  },
  {
    id: "quadratics",
    slug: "quadratics",
    order: 6,
    number: "06",
    title: "Quadratics",
    kicker: "Then",
    tagline: "Factor, complete, and solve.",
    description:
      "Solve quadratic equations three ways: by factoring with the zero product property, by taking square roots and completing the square, and with the quadratic formula and discriminant.",
    longDescription: [
      "A quadratic equation has an x² term, which means it can have two solutions. Factoring is the fastest way in when the numbers cooperate; square roots handle x² = k directly; completing the square works every time and reveals where the quadratic formula comes from.",
      "This topic builds on the factoring from Algebra bridge. You will use the zero product property, complete perfect-square trinomials, compute the discriminant to count real solutions, and substitute into the quadratic formula.",
    ],
    objectives: [
      "Use the zero product property to solve equations that are already factored.",
      "Solve x² = k with both the positive and negative square roots.",
      "Complete the square and solve quadratic equations by taking square roots.",
      "Evaluate the discriminant and use the quadratic formula to find both solutions.",
    ],
    lessons: quadraticsLessons,
    sample: {
      prompt: "Solve x² − 5x + 6 = 0.",
      work: "Factor: (x − 2)(x − 3) = 0. By the zero product property, x − 2 = 0 or x − 3 = 0, so x = 2 or x = 3.",
      answer: "x = 2 or x = 3",
    },
    faqs: [
      {
        question: "Why does x² = 49 have two solutions?",
        answer:
          "Both 7 and −7 square to 49. The square root symbol √49 means the positive root, 7, but an equation x² = 49 needs both signs: x = ±7.",
      },
      {
        question: "When should I use the quadratic formula instead of factoring?",
        answer:
          "Factoring is quick when the numbers are nice. The quadratic formula always works, and the discriminant tells you how many real solutions to expect before you compute them.",
      },
      {
        question: "Do I need Algebra bridge before this topic?",
        answer:
          "Yes. Factoring monic and non-monic quadratics, special products, and simplifying square roots are all used here, which is why Algebra bridge comes first.",
      },
    ],
    theme: {
      accent: "#C43D7C",
      accentDeep: "#8C2456",
      soft: "#FCE0EC",
      mid: "#F5A9C8",
    },
  },
];

export interface LessonWithContext {
  topic: TopicDef;
  lesson: LessonDef;
  topicIndex: number;
  lessonIndex: number;
  globalIndex: number;
}

export const ALL_LESSONS: LessonWithContext[] = topics
  .flatMap((topic, topicIndex) =>
    topic.lessons.map((lessonDef, lessonIndex) => ({
      topic,
      lesson: lessonDef,
      topicIndex,
      lessonIndex,
    })),
  )
  .map((entry, globalIndex) => ({ ...entry, globalIndex }));

export const ALL_LESSON_IDS: string[] = ALL_LESSONS.map((entry) => entry.lesson.id);

export function getTopicBySlug(slug: string): TopicDef | undefined {
  return topics.find((topic) => topic.slug === slug);
}

/** The topic that must be completed before `topicSlug` opens. */
export function getPreviousTopic(topicSlug: string): TopicDef | undefined {
  const topic = getTopicBySlug(topicSlug);
  if (!topic || topic.order <= 1) return undefined;
  return topics.find((item) => item.order === topic.order - 1);
}

export function getLesson(
  topicSlug: string,
  lessonSlug: string,
): LessonWithContext | undefined {
  return ALL_LESSONS.find(
    (entry) => entry.topic.slug === topicSlug && entry.lesson.slug === lessonSlug,
  );
}

export function getLessonById(id: string): LessonWithContext | undefined {
  return ALL_LESSONS.find((entry) => entry.lesson.id === id);
}

export function getNextLesson(id: string): LessonWithContext | undefined {
  const index = ALL_LESSONS.findIndex((entry) => entry.lesson.id === id);
  if (index < 0) return undefined;
  return ALL_LESSONS[index + 1];
}

export function getPreviousLesson(id: string): LessonWithContext | undefined {
  const index = ALL_LESSONS.findIndex((entry) => entry.lesson.id === id);
  if (index <= 0) return undefined;
  return ALL_LESSONS[index - 1];
}

export function lessonHref(topicSlug: string, lessonSlug: string): string {
  return `/learn/${topicSlug}/${lessonSlug}`;
}

export function topicHref(topicSlug: string): string {
  return `/topics/${topicSlug}`;
}
