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
    id: "algebra",
    slug: "algebra",
    order: 3,
    number: "03",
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
