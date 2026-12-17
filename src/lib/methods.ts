/**
 * Worked "method" briefings shown before a learner starts a lesson.
 *
 * Harder topics are not just harder questions — they are procedures. Each
 * lesson therefore opens with a short method: the big idea, an ordered
 * recipe, a fully worked example, and the mistake to watch out for. The
 * briefing can be reopened at any point during practice.
 */

export interface MethodStep {
  title: string;
  detail: string;
}

export interface MethodWorkedLine {
  work: string;
  note: string;
}

export interface LessonMethod {
  /** Method name shown as the heading of the briefing. */
  title: string;
  /** Kid-simple explanation of the idea, built on an everyday picture. */
  plainTalk: string;
  /** One plain sentence answering "what is this for?". */
  why: string;
  /** Concrete, everyday places this idea shows up (at least three). */
  uses: string[];
  /** The big idea in one or two more precise sentences. */
  idea: string;
  steps: MethodStep[];
  example: {
    problem: string;
    lines: MethodWorkedLine[];
    answer: string;
  };
  /** The most common slip to avoid. */
  watchOut: string;
}

export const LESSON_METHODS: Readonly<Record<string, LessonMethod>> = {
  /* ----------------------------- Arithmetic ----------------------------- */
  "arithmetic/addition-warm-up": {
    title: "Add in friendly pieces",
    plainTalk:
      "Putting numbers together is just joining piles. If you have 38 stickers and get 47 more, you can count the tens piles first, then the single stickers. Big numbers get easy when you break them into small, friendly pieces.",
    why: "Adding tells you how many or how much you have when things are put together.",
    uses: [
      "Counting how many snacks you have in total",
      "Adding up prices in a shop",
      "Keeping score in a game",
    ],
    idea: "Instead of adding in one jump, split each number into tens and ones. Add the friendly parts, then put them back together.",
    steps: [
      { title: "Break both numbers into tens and ones", detail: "For 38 + 47, think 30 + 40 and 8 + 7." },
      { title: "Add the tens first", detail: "30 + 40 = 70 — a round number that is easy to hold in your head." },
      { title: "Add the ones", detail: "8 + 7 = 15. If the ones make ten or more, carry it straight into the tens." },
      { title: "Put the pieces back together", detail: "70 + 15 = 85. Check by adding the other way round: 47 + 38 should give the same total." },
    ],
    example: {
      problem: "38 + 47",
      lines: [
        { work: "38 = 30 + 8,  47 = 40 + 7", note: "Split both numbers into tens and ones." },
        { work: "30 + 40 = 70", note: "Add the tens." },
        { work: "8 + 7 = 15", note: "Add the ones." },
        { work: "70 + 15 = 85", note: "Recombine the two parts." },
      ],
      answer: "85",
    },
    watchOut: "Don't forget to add the carried ten from the ones column. 70 + 15 is 85, not 70 + 5.",
  },

  "arithmetic/subtraction-steps": {
    title: "Subtract in two calm steps",
    plainTalk:
      "Subtracting is taking something away. Imagine 74 grapes and you eat 28 — you can first take away 20, then 8. Counting back up proves you didn't lose or add a grape by mistake.",
    why: "Subtracting tells you how much is left after you spend, eat, give away, or use something.",
    uses: [
      "Working out your change at a shop",
      "Counting the days left until your birthday",
      "Seeing how much pocket money is left after buying a toy",
    ],
    idea: "Take away the tens first, then the ones. If the ones are too big, break one ten into ten ones — and check by counting up.",
    steps: [
      { title: "Split the number you are subtracting", detail: "For 74 − 28, the 28 is 20 + 8." },
      { title: "Subtract the tens", detail: "74 − 20 = 54." },
      { title: "Subtract the ones", detail: "54 − 8 = 46. If there aren't enough ones, break a ten into ten ones first." },
      { title: "Check by counting up", detail: "Add the difference back to the smaller number: 46 + 28 = 74. If you get the starting number, you're right." },
    ],
    example: {
      problem: "74 − 28",
      lines: [
        { work: "28 = 20 + 8", note: "Split 28 into tens and ones." },
        { work: "74 − 20 = 54", note: "Take away the tens." },
        { work: "54 − 8 = 46", note: "Take away the ones." },
        { work: "46 + 28 = 74", note: "Check by adding back." },
      ],
      answer: "46",
    },
    watchOut: "When subtracting the ones would go below zero, borrow a ten first: 54 − 8 becomes 40 + 14 − 8.",
  },

  "arithmetic/times-table-toolkit": {
    title: "Turn hard facts into easy ones",
    plainTalk:
      "Multiplying is just adding the same number over and over in a clever way. 7 × 8 means 7 groups of 8. If you forget a fact, break it into smaller facts you know, or use 10 and take a little away.",
    why: "Multiplying helps you count equal groups fast without adding one by one.",
    uses: [
      "Counting the wheels on several cars",
      "Working out how many sweets are in 6 packs",
      "Figuring out how many days are in 4 weeks",
    ],
    idea: "You only need a few anchor facts. Split, double, or use 10 as a bridge, and every fact up to 10 × 10 becomes a short detour.",
    steps: [
      { title: "Look for an easy anchor nearby", detail: "10, 5, 2, and 9 are the friendliest multipliers because they are easy to double, halve, or subtract from 10." },
      { title: "Split the awkward factor", detail: "6 × 7 is 5 × 7 + 1 × 7. 8 × 7 is 4 × 7 doubled." },
      { title: "Use tens and adjust", detail: "9 × 7 is one 7 less than 10 × 7 = 70, so it is 63." },
      { title: "Put the pieces back together", detail: "Add the partial products to get the final answer, then check with a second shortcut." },
    ],
    example: {
      problem: "7 × 8",
      lines: [
        { work: "8 = 4 + 4", note: "Double a fact you already know." },
        { work: "7 × 4 = 28", note: "Half of the work." },
        { work: "28 + 28 = 56", note: "Double it." },
        { work: "7 × 8 = 56", note: "The product." },
      ],
      answer: "56",
    },
    watchOut: "Don't mix up the two factors when splitting. Multiply each piece by the other factor, not by itself.",
  },

  "arithmetic/division-basics": {
    title: "Turn division into a missing factor",
    plainTalk:
      "Dividing is sharing fairly. If 12 cookies go to 4 friends, you ask: how many does each friend get so everyone gets the same? It is the opposite of multiplying: 4 × 3 = 12, so 12 ÷ 4 = 3.",
    why: "Dividing helps you share things equally and split an amount into groups or portions.",
    uses: [
      "Sharing pizza slices equally among friends",
      "Splitting a bill at a restaurant",
      "Making equal teams for a game",
    ],
    idea: "Division asks a multiplication question: what number times the divisor gives the dividend? Use facts you know, then split larger dividends into friendly chunks.",
    steps: [
      { title: "Rewrite the question as a missing factor", detail: "For 56 ÷ 8, ask: 8 × ? = 56." },
      { title: "Use a nearby multiplication fact", detail: "8 × 7 = 56, so 56 ÷ 8 = 7." },
      { title: "For bigger numbers, split the dividend", detail: "For 84 ÷ 4, split 84 into 80 + 4: 80 ÷ 4 = 20 and 4 ÷ 4 = 1, so the answer is 21." },
      { title: "Check by multiplying back", detail: "Quotient × divisor should give the dividend: 21 × 4 = 84." },
    ],
    example: {
      problem: "84 ÷ 4",
      lines: [
        { work: "84 = 80 + 4", note: "Split into multiples of 4." },
        { work: "80 ÷ 4 = 20", note: "Divide the big friendly piece." },
        { work: "4 ÷ 4 = 1", note: "Divide the small piece." },
        { work: "20 + 1 = 21;  21 × 4 = 84", note: "Add the quotients and check." },
      ],
      answer: "21",
    },
    watchOut: "If a piece doesn't divide evenly, split it differently. Choose chunks that are easy multiples of the divisor.",
  },

  "arithmetic/operation-order": {
    title: "Follow the order of operations",
    plainTalk:
      "Math has traffic rules, just like the road. Multiplication and division go first, then adding and subtracting. Brackets are like a VIP pass: whatever is inside them goes before everything else.",
    why: "When a sum has several steps, the rules make sure everyone gets the same answer instead of guessing.",
    uses: [
      "Working out a total price with several items at once",
      "Following a recipe that doubles and then adds ingredients",
      "Checking a score in a board game that has bonuses",
    ],
    idea: "When an expression mixes operations, order matters. Multiply and divide first, then add and subtract — unless brackets tell you otherwise.",
    steps: [
      { title: "Scan for brackets first", detail: "Anything inside brackets is done before anything outside, as if it had a spotlight on it." },
      { title: "Do multiplication and division next", detail: "In 2 + 3 × 4, multiply 3 × 4 = 12 before touching the 2. Work left to right when × and ÷ appear together." },
      { title: "Finish with addition and subtraction", detail: "Now 2 + 12 = 14. Work left to right when + and − appear together." },
      { title: "Rewrite the line after each step", detail: "Rewriting the expression one operation at a time means you never lose a piece." },
    ],
    example: {
      problem: "2 + 3 × 8 − 4",
      lines: [
        { work: "3 × 8 = 24", note: "Multiply before adding or subtracting." },
        { work: "2 + 24 − 4", note: "Rewrite what is left." },
        { work: "26 − 4 = 22", note: "Add and subtract left to right." },
      ],
      answer: "22",
    },
    watchOut: "Addition and subtraction do not come before multiplication. 2 + 3 × 4 is 14, not 20.",
  },

  "arithmetic/arithmetic-checkpoint": {
    title: "A mixed-problem checklist",
    plainTalk:
      "This lesson mixes adding, subtracting, multiplying, and dividing. It is like a little obstacle course for your brain. The secret is to stop for one second and ask: what is this question asking me to do?",
    why: "Real life never tells you which operation to use — it just gives you a problem. This lesson trains you to pick the right tool.",
    uses: [
      "Splitting a bill with a tip",
      "Planning how much money to save each week",
      "Working out how many tables you need for a party",
    ],
    idea: "Checkpoint questions mix all four operations. The trick is not speed — it is choosing the right tool and checking your work every time.",
    steps: [
      { title: "Name the operation", detail: "Is the question asking you to join, take away, find a missing factor, share equally, or follow an order? Label it before you calculate." },
      { title: "Pick a strategy that fits", detail: "Split tens and ones for + and −, use anchors for ×, and split into chunks for ÷." },
      { title: "Follow the order of operations when operations are mixed", detail: "Brackets, then × and ÷, then + and −." },
      { title: "Check with the inverse operation", detail: "Subtraction checks addition, division checks multiplication. One extra second catches most slips." },
    ],
    example: {
      problem: "6 + 4 × (9 − 2)",
      lines: [
        { work: "9 − 2 = 7", note: "Brackets first." },
        { work: "4 × 7 = 28", note: "Multiply before adding." },
        { work: "6 + 28 = 34", note: "Add to finish." },
        { work: "34 − 28 = 6", note: "Check by subtracting back." },
      ],
      answer: "34",
    },
    watchOut: "Don't let a rushed guess skip the order of operations. Write the intermediate line every time.",
  },

  /* ----------------------------- Fractions ----------------------------- */
  "fractions/what-is-a-fraction": {
    title: "Read a fraction like a recipe",
    plainTalk:
      "Imagine a chocolate bar. If you snap it into 4 equal pieces, each piece is a quarter, written 1/4. A fraction just tells you how many equal pieces of a whole you have.",
    why: "Fractions describe parts of things — especially when one whole isn't enough to count.",
    uses: [
      "Splitting a pizza or chocolate bar fairly",
      "Reading a recipe that needs half a cup of milk",
      "Saying how much of a bottle or an hour is left",
    ],
    idea: "The denominator tells you how many equal parts make one whole; the numerator tells you how many of those parts you have.",
    steps: [
      { title: "Check what the whole is divided into", detail: "The denominator is the bottom number: in 3/4, the whole is cut into 4 equal parts." },
      { title: "Count the parts you have", detail: "The numerator is the top number: 3 of those parts." },
      { title: "Read the fraction", detail: "3/4 means three out of four equal parts of one whole." },
      { title: "Sanity-check against the picture", detail: "If 3 of 4 equal parts are shaded, the fraction is 3/4." },
    ],
    example: {
      problem: "A bar is cut into 5 equal parts and 2 are shaded.",
      lines: [
        { work: "5 equal parts in the whole", note: "Denominator = 5." },
        { work: "2 parts shaded", note: "Numerator = 2." },
        { work: "2/5", note: "Two out of five equal parts." },
      ],
      answer: "2/5",
    },
    watchOut: "The parts must be equal. A bar cut into 5 unequal pieces does not show fifths.",
  },

  "fractions/equivalent-fractions": {
    title: "Change the outfit, keep the value",
    plainTalk:
      "Two fractions can wear different costumes and still be the same amount. Half a pizza is the same as two quarters. If you cut every piece in half, you get twice as many pieces — the amount doesn't change.",
    why: "Equivalent fractions let you rewrite a fraction in a form that is easier to compare, add, or simplify.",
    uses: [
      "Seeing that 2/4 of a cake is the same as half",
      "Changing a recipe from quarters to eighths",
      "Checking whether two coupons give the same deal",
    ],
    idea: "Multiplying or dividing the numerator and denominator by the same number changes how a fraction looks, not what it is worth.",
    steps: [
      { title: "Decide what the fraction should look like", detail: "To change the denominator, ask what the old bottom was multiplied by." },
      { title: "Do the same thing to the top", detail: "Whatever you multiply or divide the bottom by, do exactly the same to the top." },
      { title: "To simplify, divide by the GCF", detail: "Find the greatest common factor of top and bottom, then divide both by it." },
      { title: "Check that the value is unchanged", detail: "Cross-multiply: the two cross-products should match." },
    ],
    example: {
      problem: "Simplify 18/24",
      lines: [
        { work: "Factors of 18: 1, 2, 3, 6, 9, 18", note: "List candidates for the common factor." },
        { work: "Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24", note: "The greatest match is 6." },
        { work: "18 ÷ 6 = 3,  24 ÷ 6 = 4", note: "Divide top and bottom by 6." },
        { work: "18/24 = 3/4", note: "Check: 18 × 4 = 72 and 24 × 3 = 72." },
      ],
      answer: "3/4",
    },
    watchOut: "You can multiply or divide top and bottom by the same number, never add or subtract the same number. 2/3 is not 3/4.",
  },

  "fractions/comparing-fractions": {
    title: "Compare without a calculator",
    plainTalk:
      "Which is bigger: 2/3 of a cake or 3/4? Picture the same size cake cut into thirds and into quarters. You don't need to be a math wizard — give both fractions the same size pieces and compare how many you have.",
    why: "Comparing fractions helps you tell which amount or share is bigger.",
    uses: [
      "Seeing who got the bigger slice of cake",
      "Choosing the better discount between two sales",
      "Comparing how much of a game or book you have finished",
    ],
    idea: "To compare fractions, give them a common denominator, cross-multiply, or compare each one to a simple benchmark like 1/2.",
    steps: [
      { title: "Look for an obvious benchmark", detail: "Compare each fraction to 1/2: a fraction with the numerator at least half the denominator is 1/2 or more." },
      { title: "Or make the denominators match", detail: "Rewrite both fractions with the least common multiple of their denominators." },
      { title: "Compare the numerators", detail: "Once the bottoms match, the bigger numerator is the bigger fraction." },
      { title: "Or cross-multiply", detail: "For a/b and c/d, compare a × d with b × c. The fraction on the side with the larger product is larger." },
    ],
    example: {
      problem: "Which is larger: 3/5 or 5/8?",
      lines: [
        { work: "LCM of 5 and 8 is 40", note: "Find a common denominator." },
        { work: "3/5 = 24/40,  5/8 = 25/40", note: "Rewrite both fractions." },
        { work: "25 > 24, so 5/8 > 3/5", note: "Compare the numerators." },
        { work: "Cross-check: 3 × 8 = 24 and 5 × 5 = 25", note: "Same result by cross-multiplying." },
      ],
      answer: "5/8",
    },
    watchOut: "A larger denominator does not automatically mean a larger fraction. 5/8 is bigger than 3/5 even though 8 > 5.",
  },

  "fractions/add-subtract-fractions": {
    title: "Same denominator? Combine the tops",
    plainTalk:
      "When two fractions have the same bottom number, the pieces are the same size. So you just add or subtract the top numbers. Three eighths plus one eighth is four eighths — and four eighths is really a half!",
    why: "Adding and subtracting fractions helps you combine or take away parts of the same whole.",
    uses: [
      "Adding up the pieces of homework you have finished",
      "Tracking how much juice is left after pouring some out",
      "Sharing and combining portions of food",
    ],
    idea: "When fractions share a denominator, the parts are the same size, so you only add or subtract how many parts you have.",
    steps: [
      { title: "Check the denominators match", detail: "If they are the same, the parts are the same size and you can combine directly." },
      { title: "Combine the numerators only", detail: "Add or subtract the top numbers; keep the denominator unchanged." },
      { title: "Simplify the result", detail: "If top and bottom share a factor, divide both by their GCF." },
      { title: "Check with a rough estimate", detail: "Adding two positive fractions should make the total bigger; subtracting should make it smaller." },
    ],
    example: {
      problem: "3/8 + 1/8",
      lines: [
        { work: "3/8 + 1/8 = (3 + 1)/8", note: "Denominators match, so keep 8." },
        { work: "= 4/8", note: "Add the numerators." },
        { work: "4 ÷ 4 = 1,  8 ÷ 4 = 2", note: "Simplify by the GCF, 4." },
        { work: "= 1/2", note: "Estimate check: 3/8 is a bit under 1/2, and 4/8 is exactly 1/2." },
      ],
      answer: "1/2",
    },
    watchOut: "Never add the denominators. 3/8 + 1/8 is 4/8, not 4/16.",
  },

  "fractions/fraction-of-a-number": {
    title: "Divide by the bottom, multiply by the top",
    plainTalk:
      "To find 3/4 of 20, first share 20 into 4 equal piles (that's 5 in each pile). Then take 3 of those piles: 5 + 5 + 5 = 15. The bottom number says how many piles; the top number says how many you take.",
    why: "This is how you find a part of an amount — like a discount, a tip, or part of your pocket money.",
    uses: [
      "Finding 1/4 off a toy's price",
      "Working out 3/4 of your savings",
      "Splitting a prize or a bag of sweets",
    ],
    idea: "A fraction of an amount tells you to split the amount into equal parts, then count how many parts you need.",
    steps: [
      { title: "Divide by the denominator", detail: "This finds the value of one equal part: 1/d of the amount." },
      { title: "Multiply by the numerator", detail: "This counts how many of those parts you want." },
      { title: "If you know a fraction and want the whole, reverse the steps", detail: "Divide by the numerator to find one part, then multiply by the denominator." },
      { title: "Check that the answer makes sense", detail: "A fraction less than 1 of a positive amount must be smaller than the amount." },
    ],
    example: {
      problem: "Find 3/4 of 20",
      lines: [
        { work: "20 ÷ 4 = 5", note: "One quarter is 5." },
        { work: "5 × 3 = 15", note: "Take three of those quarters." },
        { work: "3/4 of 20 = 15", note: "15 is less than 20, as expected." },
      ],
      answer: "15",
    },
    watchOut: "Divide by the denominator and multiply by the numerator — not the other way round. 3/4 of 20 is 15, not 20 ÷ 3 × 4.",
  },

  "fractions/fraction-checkpoint": {
    title: "A fraction checklist",
    plainTalk:
      "This lesson mixes everything about fractions: naming them, comparing them, simplifying them, and finding a part of a number. Think of it as a check-up to see which fraction tricks feel easy and which need a little practice.",
    why: "Fractions show up in cooking, shopping, time, and measuring — this lesson makes sure all the fraction tools work together.",
    uses: [
      "Halving or doubling a recipe",
      "Using a measuring cup or a ruler",
      "Working out how much of an hour has passed",
    ],
    idea: "Checkpoint questions mix naming, comparing, simplifying, combining, and finding fractions of amounts. Slow down just enough to identify which tool the question needs.",
    steps: [
      { title: "Name what the question asks", detail: "Is it naming a fraction, matching equivalents, comparing, combining, or finding a fraction of an amount?" },
      { title: "Choose the matching rule", detail: "Simplify by dividing; combine like denominators; compare by common denominators; find an amount by dividing then multiplying." },
      { title: "Watch the wording", detail: "“Of” means multiply; “remaining” means subtract what was used from the whole first; “simplest form” means divide by the GCF." },
      { title: "Check the size of the answer", detail: "Adding makes bigger, subtracting makes smaller, and a fraction of an amount is smaller than the amount." },
    ],
    example: {
      problem: "Find 2/3 of 18",
      lines: [
        { work: "18 ÷ 3 = 6", note: "One third is 6." },
        { work: "6 × 2 = 12", note: "Two thirds." },
        { work: "2/3 of 18 = 12", note: "Estimate check: 12 is less than 18." },
        { work: "12/18 simplifies to 2/3", note: "Confirms the fraction." },
      ],
      answer: "12",
    },
    watchOut: "If a question says “1/4 is used, what fraction is left?”, subtract from 1 first: 1 − 1/4 = 3/4.",
  },

  /* ------------------------- Decimals & percents ------------------------- */
  "decimals-percents/decimal-operations": {
    title: "Line up the points, then work",
    plainTalk:
      "A decimal is a number with a little dot that shows parts of a whole. 0.5 is half, and 0.25 is a quarter. When adding or subtracting, line up the dots; when multiplying, first multiply as if the dot wasn't there, then count how many digits were after the dots.",
    why: "Decimals are how we write money, measurements, and parts of things that aren't whole.",
    uses: [
      "Adding prices like $3.50 + $2.25",
      "Reading a scale or a thermometer",
      "Measuring 1.5 metres of ribbon",
    ],
    idea: "Decimals are place-value numbers. When adding or subtracting, line up the decimal points; when multiplying, multiply the digits and then count decimal places.",
    steps: [
      { title: "For + and −, line up the decimal points", detail: "Write each number with the same number of decimal places so tenths sit under tenths and hundredths under hundredths." },
      { title: "Add or subtract place by place", detail: "Bring the decimal point straight down into the answer." },
      { title: "For ×, ignore the decimal points first", detail: "Multiply the digits as whole numbers." },
      { title: "Count the decimal places", detail: "The factors have a total of 1, 2, or more decimal places; give the product that many decimal places." },
      { title: "To compare, match place values", detail: "Add trailing zeros so both numbers have the same number of decimal places, then compare digits from left to right." },
    ],
    example: {
      problem: "3.6 × 0.4",
      lines: [
        { work: "36 × 4 = 144", note: "Ignore the decimal points and multiply." },
        { work: "3.6 has 1 decimal place, 0.4 has 1", note: "2 decimal places in total." },
        { work: "144 with 2 decimal places = 1.44", note: "Place the decimal point." },
        { work: "Estimate: 3.6 × 0.4 is about 3 × 0.4 = 1.2", note: "1.44 fits." },
      ],
      answer: "1.44",
    },
    watchOut: "When adding, 3.4 + 2 should be 5.4, not 3.42. The decimal points must line up, so write 2 as 2.0.",
  },

  "decimals-percents/fractions-decimals-percents": {
    title: "Three names for the same number",
    plainTalk:
      "Fractions, decimals, and percents are three names for the same amount. Half a pizza is 1/2, or 0.5, or 50%. You just change the clothes — the pizza stays the same.",
    why: "Shops talk in percents, scales use decimals, and recipes use fractions. This lesson lets you switch between them.",
    uses: [
      "Turning 50% off into half price",
      "Changing 0.75 into 75% on a test score",
      "Converting a fraction in a recipe into a decimal on a scale",
    ],
    idea: "Fractions, decimals, and percents are three ways to write the same amount. A fraction bar is division, a decimal is a value out of 1, and a percent is a value out of 100.",
    steps: [
      { title: "Fraction → decimal: divide", detail: "Divide the numerator by the denominator: 3/4 means 3 ÷ 4 = 0.75." },
      { title: "Decimal → percent: multiply by 100", detail: "Move the decimal point two places right and add the % sign: 0.75 → 75%." },
      { title: "Percent → fraction: put it over 100", detail: "Write 75% as 75/100, then simplify by dividing top and bottom by their GCF." },
      { title: "Fraction → percent: go through 100", detail: "Find how many times the denominator fits into 100, then multiply by the numerator: 100 ÷ 4 = 25, and 3 × 25 = 75, so 3/4 = 75%." },
      { title: "Use benchmarks to check", detail: "1/2 = 0.5 = 50%, 1/4 = 0.25 = 25%, and 3/4 = 0.75 = 75%." },
    ],
    example: {
      problem: "Write 5/8 as a percent.",
      lines: [
        { work: "100 ÷ 8 = 12.5", note: "How many times does 8 fit into 100?" },
        { work: "5 × 12.5 = 62.5", note: "Multiply by the numerator." },
        { work: "5/8 = 0.625 = 62.5%", note: "Same value, three outfits." },
        { work: "Check: 0.625 × 100 = 62.5", note: "Decimal → percent by multiplying by 100." },
      ],
      answer: "62.5%",
    },
    watchOut: "Don't mix up the direction. To turn a decimal into a percent multiply by 100; to turn a percent into a decimal divide by 100.",
  },

  "decimals-percents/ratios-and-rates": {
    title: "Scale ratios and rates with proportions",
    plainTalk:
      "A ratio compares two things, like “for every 2 cups of flour, 1 cup of sugar”. A rate compares things with different units, like “60 miles in 1 hour”. If one side gets bigger, the other side grows in the same way.",
    why: "Ratios and rates help you scale recipes, understand speed, and compare prices fairly.",
    uses: [
      "Scaling a recipe up or down",
      "Working out how far you can go on a bike ride",
      "Finding which shop has the cheapest price per item",
    ],
    idea: "A ratio compares two amounts; a rate compares amounts with different units; a unit rate is the amount per 1. Once two ratios are equal, cross-multiplication solves for the missing piece.",
    steps: [
      { title: "Simplify a ratio by dividing", detail: "Divide both parts by their greatest common factor. 12:8 becomes 3:2." },
      { title: "Find a unit rate by dividing", detail: "Divide the total amount by the quantity to get the amount for 1 unit: 180 miles in 3 hours is 180 ÷ 3 = 60 miles per hour." },
      { title: "Set up a proportion for the missing value", detail: "Write two equal ratios with the same units in matching positions, like a/b = x/d." },
      { title: "Cross-multiply and divide", detail: "The cross-products are equal: b × x = a × d. Divide by the coefficient of x." },
    ],
    example: {
      problem: "Solve for x: 3/4 = x/20",
      lines: [
        { work: "Cross-multiply: 4 × x = 3 × 20", note: "The two cross-products are equal." },
        { work: "4x = 60", note: "Simplify the right side." },
        { work: "x = 60 ÷ 4 = 15", note: "Divide both sides by 4." },
        { work: "Check: 3/4 = 0.75 and 15/20 = 0.75", note: "Both ratios are equal." },
      ],
      answer: "x = 15",
    },
    watchOut: "Keep the units in the same positions in both ratios. If miles is on top in one ratio, miles must be on top in the other.",
  },

  "decimals-percents/percents-in-real-life": {
    title: "Percents: of, off, and change",
    plainTalk:
      "Percent means “out of 100”. 25% off a $60 jacket is like taking away 25 cents from every dollar — $15 off. And when something goes from $60 to $90, it grew by $30, which is half of what it started as: a 50% rise.",
    why: "Percents are everywhere: sale signs, phone batteries, test scores, interest, and tips.",
    uses: [
      "Working out a sale price while shopping",
      "Seeing how full your phone battery is",
      "Understanding how much a price went up or down",
    ],
    idea: "Percent means “out of 100.” Use it to find a part of an amount, to take a discount, and to measure how much something increased or decreased compared with where it started.",
    steps: [
      { title: "Percent of an amount: multiply by percent/100", detail: "25% of 80 = (25/100) × 80 = 20." },
      { title: "Discount: find the part, then subtract", detail: "Discount = percent of the original price; sale price = original − discount." },
      { title: "Percent change: compare the change to the ORIGINAL amount", detail: "Change = new − old (or old − new for a decrease). Percent change = change ÷ original × 100." },
      { title: "Check the direction and size", detail: "A 10% discount leaves 90% of the price; a price rise always gives a positive percent change." },
    ],
    example: {
      problem: "A $60 jacket is 25% off. What is the sale price?",
      lines: [
        { work: "25% of 60 = 0.25 × 60 = 15", note: "The discount is $15." },
        { work: "60 − 15 = 45", note: "Subtract the discount." },
        { work: "Sale price = $45", note: "Check: 75% of 60 = 45." },
        { work: "Shortcut: 75% × 60 = 45", note: "Paying 75% of the price is the same thing." },
      ],
      answer: "$45",
    },
    watchOut: "Percent change always divides by the original value, not the new one. A rise from $50 to $60 is 10 ÷ 50 = 20%, not 10 ÷ 60.",
  },

  /* ----------------------------- Pre-Algebra ----------------------------- */
  "pre-algebra/integers-and-number-line": {
    title: "Signs, number line, and distance",
    plainTalk:
      "Numbers can go below zero, like the temperature on a freezing day or floors in a building below the ground. Negative numbers live to the left of zero on the number line. Adding a negative is like stepping left; subtracting a negative is like stepping right again.",
    why: "Integers help you describe cold temperatures, debts, depths below sea level, and movements in games.",
    uses: [
      "Reading temperatures below zero",
      "Keeping score with points gained and lost",
      "Understanding an elevator going to floors below the ground",
    ],
    idea: "Negative numbers live to the left of zero. Add and subtract by moving along the number line; multiply and divide by applying the sign rules; absolute value measures distance from zero.",
    steps: [
      { title: "Adding a negative? Move left", detail: "a + (−b) = a − b. Subtracting a negative? Move left in reverse: a − (−b) = a + b." },
      { title: "Same signs: add and keep the sign", detail: "(−4) + (−8): add 4 + 8 = 12 and keep the negative: −12." },
      { title: "Different signs: subtract and keep the larger's sign", detail: "(−9) + 4: 9 − 4 = 5, and 9 is larger, so the answer is −5." },
      { title: "Multiply and divide: count the negatives", detail: "One negative gives a negative result; two negatives give a positive result." },
      { title: "Absolute value is distance", detail: "|−7| = 7, because −7 is 7 units from zero. On the number line, the number further right is greater." },
    ],
    example: {
      problem: "Evaluate −6 + (−5) and −3 × 4",
      lines: [
        { work: "−6 + (−5): 6 + 5 = 11", note: "Same sign: add the absolute values." },
        { work: "= −11", note: "Keep the negative sign." },
        { work: "−3 × 4: 3 × 4 = 12", note: "Multiply the absolute values." },
        { work: "= −12", note: "One negative factor gives a negative product." },
      ],
      answer: "−11 and −12",
    },
    watchOut: "Subtracting a negative flips to addition: 4 − (−3) = 4 + 3 = 7, not 1.",
  },

  "pre-algebra/exponents-and-roots": {
    title: "Powers, reciprocals, and roots",
    plainTalk:
      "An exponent is a shortcut for multiplying a number by itself. 2³ means 2 × 2 × 2 = 8. A negative exponent flips the number upside down into a fraction, and a root asks the opposite question: “what number times itself makes this?”",
    why: "Powers and roots help you work with areas, volumes, and very big or very small numbers.",
    uses: [
      "Finding the area of a square room (side × side)",
      "Working out a cube's volume",
      "Understanding computer memory sizes like 2¹⁰",
    ],
    idea: "An exponent counts repeated multiplication; a negative exponent flips the base into a reciprocal; a root undoes a power.",
    steps: [
      { title: "Read the exponent as a count", detail: "5³ means 5 × 5 × 5 = 125. Anything nonzero to the power 0 is 1." },
      { title: "Same base multiplied? Add the exponents", detail: "2⁴ × 2³ = 2⁴⁺³ = 2⁷ = 128." },
      { title: "Negative exponent? Take the reciprocal", detail: "2⁻³ = 1/2³ = 1/8. The sign of the exponent flips the position, not the sign of the answer." },
      { title: "Roots undo powers", detail: "√49 asks which positive number squared gives 49: 7. ∛27 asks which number cubed gives 27: 3." },
    ],
    example: {
      problem: "Evaluate 2⁻³ and 2² × 2⁴",
      lines: [
        { work: "2⁻³ = 1/2³", note: "Negative exponent → reciprocal." },
        { work: "2³ = 8, so 2⁻³ = 1/8", note: "Compute the positive power." },
        { work: "2² × 2⁴ = 2²⁺⁴ = 2⁶", note: "Same base: add the exponents." },
        { work: "2⁶ = 64", note: "Multiply it out." },
      ],
      answer: "1/8 and 64",
    },
    watchOut: "A negative exponent does not make the answer negative. 2⁻³ is 1/8, not −8.",
  },

  "pre-algebra/expressions-and-like-terms": {
    title: "Substitute, combine, distribute",
    plainTalk:
      "A letter in math is just a box that holds a number we don't know yet. If you have 3 apples and 2 more apples, you can say “5 apples” no matter what kind they are. That is combining like terms. And 3(x + 2) means 3 groups of (x + 2).",
    why: "Expressions let you write a rule once and use it for any number — like a recipe for any amount of cookies.",
    uses: [
      "Writing a rule for how much money you save each week",
      "Working out a phone bill with a fixed fee plus a per-minute cost",
      "Scaling a recipe for any number of people",
    ],
    idea: "An expression is a recipe with a placeholder. To evaluate it, swap the variable for its value and follow the order of operations; to simplify it, combine matching terms and distribute factors.",
    steps: [
      { title: "To evaluate, substitute in brackets", detail: "Replace x with its value, keeping the sign in front of the constant: 3x − 5 at x = −2 becomes 3(−2) − 5." },
      { title: "Multiply before adding or subtracting", detail: "3(−2) = −6, then −6 − 5 = −11." },
      { title: "To simplify, group like terms", detail: "Terms with the same variable can be combined by adding their coefficients; plain numbers stay separate: 4x + 7 + 2x = 6x + 7." },
      { title: "Distribute to remove brackets", detail: "Multiply the outside factor by every term inside: 3(x + 4) = 3x + 12." },
    ],
    example: {
      problem: "Evaluate 4x − 7 when x = −3",
      lines: [
        { work: "4(−3) − 7", note: "Substitute x = −3 in brackets." },
        { work: "−12 − 7", note: "Multiply first." },
        { work: "= −19", note: "Subtract." },
        { work: "Simplify 5x + 2 + 3x = 8x + 2", note: "Combine like terms by adding coefficients." },
      ],
      answer: "−19",
    },
    watchOut: "3(x + 4) is 3x + 12, not 3x + 4. The factor outside multiplies every term inside.",
  },

  "pre-algebra/linear-equations": {
    title: "Isolate x, one inverse step at a time",
    plainTalk:
      "An equation is like a balance scale. Both sides weigh the same. To find the mystery number x, do the opposite of whatever is happening to it — and always do the same thing to both sides so the scale stays balanced.",
    why: "Equations help you find a missing number when you already know the result — like how many weeks to save for a bike.",
    uses: [
      "Working out how many weeks to save for something you want",
      "Finding how many miles a taxi ride was",
      "Checking how many tickets you can buy with your money",
    ],
    idea: "An equation is a balance. Whatever you do to one side, do to the other, and undo operations in reverse order until x stands alone.",
    steps: [
      { title: "Simplify both sides first", detail: "Combine like terms and distribute so each side is as tidy as possible." },
      { title: "Collect x-terms on one side", detail: "Subtract or add the smaller x-term on both sides: 5x − 2 = 2x + 10 becomes 3x − 2 = 10." },
      { title: "Move constants to the other side", detail: "Undo addition or subtraction: add 2 to both sides, giving 3x = 12." },
      { title: "Undo multiplication or division", detail: "Divide both sides by the coefficient of x: x = 4." },
      { title: "Check by substituting back", detail: "Left side 5(4) − 2 = 18; right side 2(4) + 10 = 18. They match." },
    ],
    example: {
      problem: "Solve 5x − 2 = 2x + 10",
      lines: [
        { work: "5x − 2 = 2x + 10", note: "Original equation." },
        { work: "3x − 2 = 10", note: "Subtract 2x from both sides." },
        { work: "3x = 12", note: "Add 2 to both sides." },
        { work: "x = 4", note: "Divide both sides by 3." },
        { work: "Check: 5(4) − 2 = 18 and 2(4) + 10 = 18", note: "Both sides agree." },
      ],
      answer: "x = 4",
    },
    watchOut: "Move the smaller x-term so the coefficient stays positive, and watch the signs when subtracting: 10 − (−3) = 13.",
  },

  "pre-algebra/slope-and-lines": {
    title: "Slope is rise over run",
    plainTalk:
      "Slope is how steep a hill is. “Rise over run” means: how much do you go up for every step you go across? A steep ramp has a big slope; a flat path has zero slope. In y = mx + b, m is the steepness and b is where the line starts on the up-down axis.",
    why: "Slope helps describe ramps, roofs, hills, speed, and how one thing changes with another.",
    uses: [
      "Checking if a wheelchair ramp is too steep",
      "Reading a graph of distance over time",
      "Understanding how a phone plan's cost grows with data used",
    ],
    idea: "Slope measures how steep a line is: the change in y divided by the change in x. From y = mx + b, read the slope and y-intercept straight off the equation; parallel lines share a slope, and perpendicular lines use negative reciprocals.",
    steps: [
      { title: "From two points, label (x₁, y₁) and (x₂, y₂)", detail: "Pick either point as the first; the result is the same as long as you stay consistent." },
      { title: "Compute rise and run separately", detail: "Rise = y₂ − y₁, run = x₂ − x₁. Subtract the y-values in the same order as the x-values." },
      { title: "Divide and simplify", detail: "Slope = rise ÷ run. Simplify the fraction; a horizontal line has slope 0." },
      { title: "Read y = mx + b", detail: "m is the number in front of x (the slope) and b is the constant (the y-intercept), including its sign." },
      { title: "Use the parallel/perpendicular rules", detail: "Parallel lines have the same slope; perpendicular slopes are negative reciprocals (flip and change sign)." },
    ],
    example: {
      problem: "Find the slope through (1, 2) and (4, 8).",
      lines: [
        { work: "Rise = 8 − 2 = 6", note: "Change in y." },
        { work: "Run = 4 − 1 = 3", note: "Change in x." },
        { work: "Slope = 6 ÷ 3 = 2", note: "Rise over run." },
        { work: "y = 3x − 5 has slope 3 and y-intercept −5", note: "Read m and b from y = mx + b." },
        { work: "Perpendicular to slope 3: −1/3", note: "Negative reciprocal." },
      ],
      answer: "Slope = 2",
    },
    watchOut: "Keep the subtraction in the same order top and bottom. Mixing y₂ − y₁ with x₁ − x₂ flips the sign of the slope.",
  },

  /* ---------------------------- Algebra bridge ---------------------------- */
  "algebra/polynomials-and-factoring": {
    title: "Multiply, then reverse the steps to factor",
    plainTalk:
      "Multiplying brackets is like opening a present: every piece inside the first bracket meets every piece inside the second. Factoring is doing it backwards — finding which two brackets were multiplied to make the expression. To undo x² + bx + c, look for two numbers that multiply to c and add to b.",
    why: "Factoring makes complicated expressions simpler so you can solve equations and spot patterns.",
    uses: [
      "Finding the side lengths of a rectangle when you know its area",
      "Solving puzzles where a number is squared",
      "Simplifying formulas in spreadsheets and computer code",
    ],
    idea: "Expanding and factoring are opposite moves. To factor x² + bx + c, ask which two numbers multiply to c and add to b — and always check for a common factor first.",
    steps: [
      { title: "Check for a GCF before anything else", detail: "Pull out the greatest common number and variable shared by every term: 6x² + 9x = 3x(2x + 3)." },
      { title: "To expand, distribute every term", detail: "(x + a)(x + b) = x² + (a + b)x + ab. FOIL keeps you from missing the middle terms." },
      { title: "For x² + bx + c, find two numbers", detail: "Look for a pair that multiplies to c and adds to b. Sign clue: if c is positive, both numbers share the sign of b; if c is negative, the numbers have opposite signs." },
      { title: "Spot special patterns", detail: "x² − a² is a difference of squares: (x − a)(x + a). Square the first and last terms and use the sign from the middle term." },
      { title: "Expand to check", detail: "Multiply your factors back out. If you recover the original polynomial, the factoring is right." },
    ],
    example: {
      problem: "Factor x² + 2x − 15",
      lines: [
        { work: "c = −15 is negative → opposite signs", note: "Sign clue for the pair." },
        { work: "Pairs multiplying to 15: (1, 15), (3, 5)", note: "Look for a difference of 2." },
        { work: "5 and −3: 5 × (−3) = −15, 5 + (−3) = 2", note: "Both conditions hold." },
        { work: "x² + 2x − 15 = (x + 5)(x − 3)", note: "Check: expand to get x² + 2x − 15." },
      ],
      answer: "(x + 5)(x − 3)",
    },
    watchOut: "Always check for a GCF first. 2x² + 8x + 6 is 2(x² + 4x + 3) = 2(x + 1)(x + 3), not just (2x + 2)(x + 3).",
  },

  "algebra/factoring-harder-quadratics": {
    title: "AC method and grouping",
    plainTalk:
      "When the x² has a number in front of it, guessing is harder. The AC method is a recipe: multiply the first and last numbers, find two numbers that multiply to that and add to the middle, then split the middle and group the pieces. It turns a messy puzzle into two tidy brackets.",
    why: "This is the reliable way to factor any quadratic, which is needed to solve equations that show up in physics and design.",
    uses: [
      "Solving real-world problems about the paths of thrown objects",
      "Factoring area formulas in building and design",
      "Getting quadratic equations ready to solve quickly",
    ],
    idea: "When the number in front of x² is not 1, use the AC method: multiply a · c, split the middle term into two pieces, then factor by grouping.",
    steps: [
      { title: "Identify a, b, and c", detail: "Write the quadratic in the form ax² + bx + c." },
      { title: "Multiply a · c and look for the magic pair", detail: "Find two numbers that multiply to a · c and add to b." },
      { title: "Split the middle term", detail: "Rewrite bx as the sum of those two numbers times x: 6x² + 11x + 3 becomes 6x² + 9x + 2x + 3." },
      { title: "Group in pairs and factor each pair", detail: "Pull the GCF out of the first two terms and the last two: 3x(2x + 3) + 1(2x + 3)." },
      { title: "Factor out the shared bracket", detail: "(3x + 1)(2x + 3). Multiply back to check." },
    ],
    example: {
      problem: "Factor 6x² + 11x + 3",
      lines: [
        { work: "a · c = 6 × 3 = 18", note: "Need two numbers multiplying to 18, adding to 11." },
        { work: "9 and 2: 9 × 2 = 18, 9 + 2 = 11", note: "The pair is found." },
        { work: "6x² + 9x + 2x + 3", note: "Split the middle term." },
        { work: "3x(2x + 3) + 1(2x + 3)", note: "Factor each pair." },
        { work: "(3x + 1)(2x + 3)", note: "Factor out the common bracket." },
      ],
      answer: "(3x + 1)(2x + 3)",
    },
    watchOut: "The two split numbers must multiply to a · c and add to b — not multiply to c. Write the product down before searching.",
  },

  "algebra/rational-expressions-and-radicals": {
    title: "Factor, cancel, rationalize",
    plainTalk:
      "A rational expression is a fraction with letters in it. Like with numbers, you can only cancel matching pieces — after turning the top and bottom into multiplication. A square root asks “what number times itself?”. Pulling out perfect squares makes it simpler, and multiplying by a clever form of 1 clears a root from the bottom.",
    why: "Simplifying rational and radical expressions helps you work with rates, geometry, and more advanced formulas.",
    uses: [
      "Simplifying formulas for speed and density",
      "Finding the diagonal of a rectangle with Pythagoras",
      "Understanding how far a satellite or a ball travels",
    ],
    idea: "To simplify a rational expression, factor top and bottom first, then cancel identical factors. To simplify or rationalize radicals, pull out perfect squares — and multiply by the conjugate when the radical is in a sum or difference.",
    steps: [
      { title: "Factor everything before cancelling", detail: "A sum cannot be cancelled, only factors. x² − 9 becomes (x − 3)(x + 3)." },
      { title: "Cancel matching factors and note restrictions", detail: "(x² − 9)/(x − 3) = x + 3 for x ≠ 3. The cancelled factor must not be zero." },
      { title: "Simplify a square root with a perfect-square factor", detail: "√72 = √(36 × 2) = 6√2. Look for the largest perfect square that divides the radicand." },
      { title: "Rationalize a single-term denominator", detail: "Multiply top and bottom by that radical: 1/√5 = √5/5." },
      { title: "Multiply by the conjugate when the denominator is a sum or difference", detail: "(√a − b)(√a + b) = a − b², which removes the radical." },
    ],
    example: {
      problem: "Simplify (x² − 25)/(x − 5) and √50",
      lines: [
        { work: "x² − 25 = (x − 5)(x + 5)", note: "Factor the difference of squares." },
        { work: "(x² − 25)/(x − 5) = x + 5,  x ≠ 5", note: "Cancel the common factor." },
        { work: "√50 = √(25 × 2)", note: "Largest perfect-square factor." },
        { work: "√50 = 5√2", note: "Take the square root of 25." },
      ],
      answer: "x + 5 (x ≠ 5) and 5√2",
    },
    watchOut: "You can only cancel factors, not terms. (x + 3)/x is not 4 — nothing cancels there.",
  },

  "algebra/limits-the-payoff": {
    title: "Substitute, factor, rationalize",
    plainTalk:
      "A limit asks: what number is this expression heading towards, even if it never quite gets there? Start by plugging in the number. If you get 0/0, that's a clue: do some algebra — factor or multiply by the conjugate — to cancel the trouble, then plug in again.",
    why: "Limits are the tool that lets us deal with things changing smoothly — speed at an exact moment, or curves getting closer and closer to a line.",
    uses: [
      "Calculating exact speed on a speedometer",
      "Understanding how curves like ramps and arches behave",
      "The math behind animations, physics, and self-driving cars",
    ],
    idea: "A limit asks what an expression approaches as x gets close to a value. Try direct substitution first; if you get 0/0, the expression needs algebra to remove the trouble before you substitute.",
    steps: [
      { title: "Try direct substitution", detail: "Plug in the x-value. If the result is a normal number, that is the limit: a polynomial has no trouble at all." },
      { title: "If you get 0/0, factor and cancel", detail: "0/0 is a signal to transform the expression. Factor the numerator and denominator, cancel the common factor, then substitute." },
      { title: "If there are square roots, multiply by the conjugate", detail: "Multiply top and bottom by √(x + c²) + c so the numerator becomes a difference of squares and the x cancels." },
      { title: "Substitute into the simplified expression", detail: "The simplified expression agrees with the original everywhere except at the limit point — which is exactly where a limit doesn't care." },
      { title: "Sanity-check numerically", detail: "Plug in a number very close to the target (like 2.001 instead of 2) and see whether the expression is close to your answer." },
    ],
    example: {
      problem: "Find the limit as x → 3 of (x² − 9)/(x − 3)",
      lines: [
        { work: "At x = 3: (9 − 9)/(3 − 3) = 0/0", note: "Indeterminate — do more algebra." },
        { work: "(x² − 9)/(x − 3) = (x − 3)(x + 3)/(x − 3)", note: "Factor the difference of squares." },
        { work: "= x + 3  for x ≠ 3", note: "Cancel the common factor." },
        { work: "As x → 3: 3 + 3 = 6", note: "Substitute into the simplified form." },
      ],
      answer: "6",
    },
    watchOut: "0/0 is not the answer and it is not “undefined” for a limit — it is a stop sign telling you to factor or rationalize first.",
  },

  /* ------------------------------ Quadratics ------------------------------ */
  "quadratics/solve-by-factoring-and-roots": {
    title: "Zero product and square roots",
    plainTalk:
      "If two things multiplied together make zero, at least one of them must be zero. That's the magic of the “zero product” rule. So if we write (x − 2)(x − 3) = 0, the answer is x = 2 or x = 3. And if we see x² = 16, we can take the square root — but remember both +4 and −4.",
    why: "Quadratic equations appear whenever something is squared — like area, the path of a thrown ball, or the shape of a bridge.",
    uses: [
      "Finding when a thrown ball hits the ground",
      "Working out the side length of a square from its area",
      "Designing a rectangular garden with a set amount of fence",
    ],
    idea: "A quadratic equation can often be solved by factoring or by taking a square root. Both methods rely on the zero product property: if a product equals 0, at least one factor must equal 0.",
    steps: [
      { title: "Put the equation in standard form", detail: "Move every term to one side so the other side is 0: ax² + bx + c = 0. The zero on the right is what makes factoring useful." },
      { title: "Already factored? Set each factor to 0", detail: "(x − 3)(x + 5) = 0 means x − 3 = 0 or x + 5 = 0, giving x = 3 or x = −5." },
      { title: "x² = k? Take both square roots", detail: "x = ±√k. Every positive k gives two roots, one positive and one negative." },
      { title: "Not factored yet? Factor x² + bx + c", detail: "Find two numbers that multiply to c and add to b, write (x + p)(x + q) = 0, then set each factor to 0." },
      { title: "Check both answers", detail: "Substitute each root back into the original equation. A true result means the root is valid." },
    ],
    example: {
      problem: "Solve x² − 5x + 6 = 0",
      lines: [
        { work: "x² − 5x + 6 = 0", note: "Standard form, right side is 0." },
        { work: "Multiply to 6, add to −5: −2 and −3", note: "Find the number pair." },
        { work: "(x − 2)(x − 3) = 0", note: "Factored form." },
        { work: "x − 2 = 0 or x − 3 = 0", note: "Zero product property." },
        { work: "x = 2 or x = 3", note: "Check: 4 − 10 + 6 = 0 and 9 − 15 + 6 = 0." },
      ],
      answer: "x = 2 or x = 3",
    },
    watchOut: "The factors have the opposite sign from the roots: (x − 2) gives x = +2. Don't answer −2.",
  },

  "quadratics/complete-the-square": {
    title: "Complete the square, step by step",
    plainTalk:
      "Imagine a square rug whose side is x + 3 — its area is (x + 3)² = x² + 6x + 9. Completing the square goes backwards: it takes x² + 6x and figures out what number to add to make a perfect square. Add half of 6 (that's 3), square it (9), and you have got (x + 3)².",
    why: "Completing the square can solve any quadratic — even ones that don't factor nicely — and it explains where the quadratic formula comes from.",
    uses: [
      "Finding the highest point of a thrown ball or a fountain",
      "Solving geometry problems with squares and rectangles",
      "Understanding formulas used in economics and physics",
    ],
    idea: "Completing the square rewrites x² + bx + c as a perfect square plus a leftover number. It always works, even when factoring does not.",
    steps: [
      { title: "Move the constant to the right", detail: "Write x² + bx = −c. Keep the x² coefficient 1." },
      { title: "Take half the x-coefficient and square it", detail: "h = b/2, then h². Add h² to BOTH sides so the balance stays true: x² + bx + h² = −c + h²." },
      { title: "Write the left side as a perfect square", detail: "x² + bx + h² = (x + h)². The right side simplifies to a number." },
      { title: "Take the square root of both sides", detail: "x + h = ±√(right side). Keep both the positive and negative roots." },
      { title: "Solve for x", detail: "x = −h ± √(right side), giving two solutions (or one if the right side is 0)." },
    ],
    example: {
      problem: "Solve x² − 6x + 5 = 0",
      lines: [
        { work: "x² − 6x = −5", note: "Move the constant to the right." },
        { work: "Half of −6 is −3, and (−3)² = 9. Add 9: x² − 6x + 9 = 4", note: "Add 9 to both sides." },
        { work: "(x − 3)² = 4", note: "Write the left as a perfect square." },
        { work: "x − 3 = ±2", note: "Take both square roots." },
        { work: "x = 3 ± 2 → x = 1 or x = 5", note: "Check: 1 − 6 + 5 = 0 and 25 − 30 + 5 = 0." },
      ],
      answer: "x = 1 or x = 5",
    },
    watchOut: "Add h² to both sides, not just the left. Forgetting the right side breaks the equation.",
  },

  "quadratics/quadratic-formula": {
    title: "The quadratic formula, step by step",
    plainTalk:
      "The quadratic formula is a magic machine that solves every quadratic equation in one go. First find the “discriminant” (b² − 4ac) — it tells you how many answers to expect. Then plug a, b, and c into x = (−b ± √(b² − 4ac)) / 2a and do the steps carefully.",
    why: "It solves any quadratic equation — even messy ones with decimals — with one reliable recipe.",
    uses: [
      "Finding when a rocket or ball reaches a certain height",
      "Calculating areas and dimensions in building",
      "Solving problems in physics, money, and video-game physics",
    ],
    idea: "When factoring is awkward or impossible, the quadratic formula solves any ax² + bx + c = 0. The discriminant b² − 4ac, which sits under the root, tells you how many real solutions to expect.",
    steps: [
      { title: "Write the equation in standard form and read a, b, c", detail: "Everything on one side, 0 on the other. Watch the signs of b and c, including any implied 1 in front of x², x, or a minus sign." },
      { title: "Compute the discriminant: D = b² − 4ac", detail: "Square b, then subtract 4 times a times c. Parentheses protect negative values." },
      { title: "Read the discriminant", detail: "D > 0: two real solutions. D = 0: one real solution. D < 0: no real solutions." },
      { title: "Substitute into x = (−b ± √D)/(2a)", detail: "Write the whole numerator before simplifying. The denominator is 2a — all of it, not just a." },
      { title: "Simplify both cases", detail: "The ± gives two answers: (−b + √D)/(2a) and (−b − √D)/(2a). Simplify each fraction and check in the original equation." },
    ],
    example: {
      problem: "Solve 2x² − 5x + 2 = 0",
      lines: [
        { work: "a = 2, b = −5, c = 2", note: "Read the coefficients, keeping signs." },
        { work: "D = (−5)² − 4(2)(2) = 25 − 16 = 9", note: "The discriminant is positive → two real roots." },
        { work: "x = (5 ± √9)/(2 × 2) = (5 ± 3)/4", note: "Substitute into the formula." },
        { work: "x = (5 + 3)/4 = 2 and x = (5 − 3)/4 = 1/2", note: "Split the ± into two cases." },
        { work: "Check x = 2: 8 − 10 + 2 = 0; x = 1/2: 1/2 − 5/2 + 2 = 0", note: "Both roots work." },
      ],
      answer: "x = 1/2 or x = 2",
    },
    watchOut: "Watch the sign of b. If b = −5, then −b = +5, and (−5)² = 25. Dropping a sign is the most common formula mistake.",
  },
};

export function getLessonMethod(lessonId: string): LessonMethod | null {
  return LESSON_METHODS[lessonId] ?? null;
}
