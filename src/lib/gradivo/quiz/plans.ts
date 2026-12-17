import type { QuestionFormat } from "@/lib/engine/types";
import type { GradivoQuizPlan } from "./types";

/**
 * Quiz blueprints for all 88 Gradivo lessons (grades 1–8).
 *
 * Keys are "<grade>/<lesson-slug>" and match entries in src/lib/gradivo.
 * Every lesson gets 5 fresh questions built from the templates in
 * `templates/gradeN.ts`; the order is shuffled on every attempt.
 */

function plan(
  ...items: Array<[template: string, format: QuestionFormat, count: number]>
): GradivoQuizPlan {
  return { templates: items.map(([template, format, count]) => ({ template, format, count })) };
}

export const GRADIVO_QUIZ_PLANS: Record<string, GradivoQuizPlan> = {
  /* ------------------------------ 1. razred ------------------------------ */
  "1/odnosi-u-prostoru": plan(
    ["g1Spatial", "choice", 2],
    ["g1HeightChain", "choice", 3],
  ),
  "1/skupovi": plan(
    ["g1SetMembership", "choice", 2],
    ["g1Subset", "choice", 2],
    ["g1SetCount", "input", 1],
  ),
  "1/linije-i-figure": plan(
    ["g1Lines", "choice", 3],
    ["g1Shapes", "choice", 2],
  ),
  "1/geometrijska-tela": plan(
    ["g1Solids", "choice", 3],
    ["g1FlatOrSolid", "choice", 2],
  ),
  "1/brojevi-do-10": plan(
    ["g1CompareTo10", "choice", 2],
    ["g1Neighbor", "choice", 1],
    ["g1Ordinal", "choice", 1],
    ["g1NumberSequence", "input", 1],
  ),
  "1/sabiranje-i-oduzimanje-do-10": plan(
    ["g1AddSubTo10", "choice", 3],
    ["g1MakeTen", "input", 2],
  ),
  "1/brojevi-do-20": plan(
    ["g1TensAndOnes20", "input", 2],
    ["g1AddSubTo20", "input", 3],
  ),
  "1/brojevi-do-100": plan(
    ["g1CompareTo100", "choice", 2],
    ["g1TensAndOnes100", "input", 1],
    ["g1AddSubTens", "input", 1],
    ["g1TwoDigitOnes", "input", 1],
  ),
  "1/duzina-i-novac": plan(
    ["g1LengthConvert", "input", 3],
    ["g1Money", "input", 2],
  ),
  "1/vreme": plan(
    ["g1TimeUnits", "input", 3],
    ["g1ClockFullHour", "choice", 2],
  ),

  /* ------------------------------ 2. razred ------------------------------ */
  "2/sabiranje-i-oduzimanje-do-100": plan(
    ["g2AddSub100", "input", 3],
    ["g2MissingTerm100", "choice", 2],
  ),
  "2/izrazi-jednacine-nejednacine": plan(
    ["g2Brackets", "input", 2],
    ["g2Equation", "choice", 2],
    ["g2Inequality", "choice", 1],
  ),
  "2/mnozenje": plan(
    ["g2TimesTable", "choice", 3],
    ["g2MissingFactor", "input", 2],
  ),
  "2/deljenje": plan(
    ["g2DivideTable", "choice", 3],
    ["g2MissingDividend", "input", 1],
    ["g2DivideFacts", "choice", 1],
  ),
  "2/redosled-operacija": plan(
    ["g2OrderOfOperations", "input", 4],
    ["g2OrderLeftToRight", "input", 1],
  ),
  "2/razlomci-uvod": plan(
    ["g2HalfQuarterTenth", "choice", 3],
    ["g2FractionTerms", "choice", 2],
  ),
  "2/prava-poluprava-duz": plan(
    ["g2LinesFacts", "choice", 3],
    ["g2SegmentCompare", "input", 2],
  ),
  "2/obim-i-simetrija": plan(
    ["g2Perimeter", "input", 3],
    ["g2Symmetry", "choice", 2],
  ),
  "2/duzina-masa-zapremina": plan(
    ["g2UnitsSmall", "input", 3],
    ["g2UnitChoice", "choice", 2],
  ),
  "2/vreme": plan(
    ["g2TimeUnits", "input", 2],
    ["g2ClockMinutes", "choice", 2],
    ["g2TimeDuration", "input", 1],
  ),

  /* ------------------------------ 3. razred ------------------------------ */
  "3/brojevi-do-1000": plan(
    ["g3PlaceValue", "input", 2],
    ["g3CompareTo1000", "choice", 1],
    ["g3Rounding", "input", 2],
  ),
  "3/rimski-brojevi": plan(
    ["g3RomanToNumber", "input", 3],
    ["g3NumberToRoman", "choice", 2],
  ),
  "3/sabiranje-i-oduzimanje-do-1000": plan(
    ["g3AddSub1000", "input", 3],
    ["g3AddSub1000Tens", "input", 2],
  ),
  "3/mnozenje-i-deljenje-jednocifrenim": plan(
    ["g3MultiplyByOneDigit", "input", 3],
    ["g3DivideByOneDigit", "input", 2],
  ),
  "3/deljenje-sa-ostatkom": plan(
    ["g3DivisionQuotientRemainder", "choice", 2],
    ["g3DivisionRemainderInput", "input", 2],
    ["g3FindDividend", "input", 1],
  ),
  "3/jednacine-i-nejednacine": plan(
    ["g3EquationMulDiv", "input", 2],
    ["g3EquationTwoStep", "input", 2],
    ["g3InequalityMul", "choice", 1],
  ),
  "3/razlomci": plan(
    ["g3FractionOfAmount", "input", 2],
    ["g3CompareFractions", "choice", 1],
    ["g3FractionTermsInput", "input", 1],
    ["g3MixedNumber", "choice", 1],
  ),
  "3/ugao-i-prave": plan(
    ["g3AngleType", "choice", 3],
    ["g3AngleFacts", "choice", 2],
  ),
  "3/trouglovi": plan(
    ["g3TriangleTypes", "choice", 2],
    ["g3TrianglePerimeter", "input", 2],
    ["g3TriangleRule", "choice", 1],
  ),
  "3/krug-i-kruznica": plan(
    ["g3CircleRadiusDiameter", "input", 3],
    ["g3CircleFacts", "choice", 2],
  ),
  "3/pretvaranje-jedinica": plan(["g3UnitConvert", "input", 5]),

  /* ------------------------------ 4. razred ------------------------------ */
  "4/visecifreni-brojevi": plan(
    ["g4PlaceValueBig", "input", 2],
    ["g4CompareBig", "choice", 1],
    ["g4RoundingBig", "input", 1],
    ["g4SetsFacts", "choice", 1],
  ),
  "4/pismeno-sabiranje-i-oduzimanje": plan(
    ["g4AddSubBig", "input", 3],
    ["g4SubtractFromRound", "input", 2],
  ),
  "4/pismeno-mnozenje": plan(
    ["g4MultiplyByTwoDigit", "input", 3],
    ["g4MultiplyByMultiDigit", "input", 2],
  ),
  "4/pismeno-deljenje": plan(
    ["g4DivideByTwoDigit", "input", 3],
    ["g4DivideRemainderInput", "input", 2],
  ),
  "4/svojstva-izrazi-jednacine": plan(
    ["g4ExpressionWithBrackets", "input", 2],
    ["g4EquationTwoStep", "input", 2],
    ["g4Inequality", "input", 1],
  ),
  "4/pravougaonik-i-kvadrat": plan(
    ["g4PerimeterRectSquare", "input", 3],
    ["g4RectSquareFacts", "choice", 2],
  ),
  "4/povrsina": plan(
    ["g4AreaRectSquare", "input", 3],
    ["g4AreaUnits", "input", 2],
  ),
  "4/kocka-i-kvadar": plan(
    ["g4CubeCuboidSurface", "input", 3],
    ["g4SolidElements", "choice", 2],
  ),
  "4/zapremina": plan(
    ["g4VolumeCubeCuboid", "input", 3],
    ["g4VolumeUnits", "input", 2],
  ),
  "4/tabele-i-dijagrami": plan(
    ["g4ChartRange", "input", 3],
    ["g4ChartScale", "input", 2],
  ),

  /* ------------------------------ 5. razred ------------------------------ */
  "5/skupovi-operacije": plan(
    ["g5SetOperations", "choice", 3],
    ["g5SubsetCheck", "choice", 1],
    ["g5SetCount", "input", 1],
  ),
  "5/stepeni": plan(
    ["g5Powers", "input", 3],
    ["g5PowersRules", "choice", 2],
  ),
  "5/deljivost": plan(
    ["g5Divisibility", "choice", 3],
    ["g5DivisibilityRules", "choice", 2],
  ),
  "5/prosti-i-slozeni": plan(
    ["g5PrimeOrComposite", "choice", 3],
    ["g5PrimeFactorization", "choice", 2],
  ),
  "5/nzd-i-nzs": plan(["g5GcdLcm", "input", 5]),
  "5/geometrija-osnovni-pojmovi": plan(
    ["g5CircleTerms", "choice", 2],
    ["g5PolygonPerimeter", "input", 2],
    ["g5CircleRadius", "input", 1],
  ),
  "5/uglovi": plan(
    ["g5AnglePairs", "input", 3],
    ["g5AngleMinutes", "input", 2],
  ),
  "5/razlomci-i-decimale": plan(
    ["g5ExpandFraction", "choice", 1],
    ["g5SimplifyFraction", "input", 2],
    ["g5FractionToDecimal", "input", 1],
    ["g5CompareValues", "choice", 1],
  ),
  "5/sabiranje-i-oduzimanje-razlomaka": plan(
    ["g5AddSubFractionsSameDen", "choice", 1],
    ["g5AddSubFractionsDiffDen", "input", 3],
    ["g5MixedFractions", "choice", 1],
  ),
  "5/mnozenje-i-deljenje-razlomaka": plan(
    ["g5MultiplyFractions", "input", 2],
    ["g5DivideFractions", "input", 2],
    ["g5Reciprocal", "choice", 1],
  ),
  "5/operacije-sa-decimalnim-brojevima": plan(
    ["g5DecimalAddSub", "input", 2],
    ["g5DecimalMultiply", "input", 1],
    ["g5DecimalDivide", "input", 1],
    ["g5DecimalBy10_100_1000", "input", 1],
  ),
  "5/jednacine-i-nejednacine": plan(
    ["g5FractionEquation", "input", 2],
    ["g5DecimalEquation", "input", 2],
    ["g5InequalityQ", "choice", 1],
  ),

  /* ------------------------------ 6. razred ------------------------------ */
  "6/celi-brojevi": plan(
    ["g6AbsoluteValue", "input", 1],
    ["g6CompareIntegers", "choice", 2],
    ["g6Opposite", "input", 2],
  ),
  "6/operacije-sa-celim-brojevima": plan(
    ["g6IntegerAddSub", "input", 2],
    ["g6IntegerMulDiv", "input", 2],
    ["g6IntegerEquation", "input", 1],
  ),
  "6/trougao-uglovi-i-stranice": plan(
    ["g6TriangleAngles", "input", 2],
    ["g6ExteriorAngle", "input", 2],
    ["g6TriangleFacts", "choice", 1],
  ),
  "6/podudarnost-trouglova": plan(["g6CongruenceFacts", "choice", 5]),
  "6/znacajne-tacke-trougla": plan(["g6TriangleCenters", "choice", 5]),
  "6/racionalni-brojevi": plan(
    ["g6RationalCompare", "choice", 2],
    ["g6RationalConvert", "input", 2],
    ["g6RationalAbsolute", "input", 1],
  ),
  "6/operacije-u-q": plan(
    ["g6FractionOps", "input", 2],
    ["g6DecimalOps", "input", 2],
    ["g6NegOrderOps", "input", 1],
  ),
  "6/dvojni-razlomci-i-jednacine": plan(
    ["g6ComplexFraction", "input", 1],
    ["g6EquationQ", "input", 2],
    ["g6EquationDecimalQ", "input", 1],
    ["g6InequalityQ", "choice", 1],
  ),
  "6/paralelogrami": plan(
    ["g6QuadrilateralAngles", "input", 2],
    ["g6ParallelogramFacts", "choice", 3],
  ),
  "6/trapez-i-deltoid": plan(
    ["g6TrapezMidline", "input", 2],
    ["g6TrapezDeltoidFacts", "choice", 3],
  ),
  "6/povrsina-cetvorougla-i-trougla": plan(
    ["g6AreaParallelogram", "input", 1],
    ["g6AreaTriangle", "input", 1],
    ["g6AreaTrapez", "input", 1],
    ["g6AreaDeltoid", "input", 1],
    ["g6AreaFormulaFacts", "choice", 1],
  ),

  /* ------------------------------ 7. razred ------------------------------ */
  "7/kvadratni-koren-i-realni-brojevi": plan(
    ["g7SquareRoot", "input", 2],
    ["g7SquareRational", "input", 1],
    ["g7RealNumbersFacts", "choice", 2],
  ),
  "7/racunanje-sa-korenima": plan(
    ["g7SimplifyRoot", "choice", 2],
    ["g7MultiplyRoots", "input", 1],
    ["g7RootAddLike", "choice", 1],
    ["g7Rationalize", "choice", 1],
  ),
  "7/pitagorina-teorema": plan(
    ["g7PythagorasHypotenuse", "input", 2],
    ["g7PythagorasLeg", "input", 2],
    ["g7PythagorasRectDiagonal", "input", 1],
  ),
  "7/rastojanje-dve-tacke": plan(
    ["g7DistancePoints", "input", 4],
    ["g7DistanceAxis", "input", 1],
  ),
  "7/monomi-i-polinomi": plan(
    ["g7Monom", "input", 1],
    ["g7AddSubPolynomials", "choice", 1],
    ["g7MultiplyMonomialPolynomial", "choice", 1],
    ["g7MultiplyBinomials", "choice", 1],
    ["g7PolynomialDegree", "input", 1],
  ),
  "7/formule-i-faktorisanje": plan(
    ["g7SquareOfBinomial", "choice", 1],
    ["g7DiffSquaresExpand", "choice", 1],
    ["g7FactorOutGcf", "choice", 1],
    ["g7FactorDiffSquares", "choice", 1],
    ["g7FactorByGrouping", "choice", 1],
  ),
  "7/mnogougao": plan(
    ["g7PolygonAngleSum", "input", 1],
    ["g7PolygonDiagonals", "input", 1],
    ["g7RegularPolygonAngles", "input", 2],
    ["g7RegularPolygonFacts", "choice", 1],
  ),
  "7/krug": plan(
    ["g7CircleCircumference", "input", 1],
    ["g7CircleArea", "input", 1],
    ["g7CircleArc", "input", 1],
    ["g7CircleSectorArea", "input", 1],
    ["g7CircleRing", "input", 1],
  ),
  "7/direktna-proporcionalnost": plan(
    ["g7DirectProportion", "input", 3],
    ["g7DirectProportionFacts", "choice", 2],
  ),
  "7/obrnuta-proporcionalnost": plan(
    ["g7InverseProportion", "input", 3],
    ["g7InverseProportionFacts", "choice", 2],
  ),
  "7/procenti-i-kamate": plan(
    ["g7PercentOf", "input", 1],
    ["g7PercentPart", "input", 1],
    ["g7PercentBase", "input", 1],
    ["g7Discount", "input", 1],
    ["g7Interest", "input", 1],
  ),
  "7/statistika-i-verovatnoca": plan(
    ["g7Mean", "input", 1],
    ["g7Median", "input", 1],
    ["g7Mode", "input", 1],
    ["g7Probability", "input", 2],
  ),

  /* ------------------------------ 8. razred ------------------------------ */
  "8/slicnost": plan(
    ["g8SimilarityScale", "input", 2],
    ["g8Tales", "input", 1],
    ["g8SimilarTrianglesSide", "input", 1],
    ["g8SimilarityFacts", "choice", 1],
  ),
  "8/slicnost-pravouglog-trougla": plan(
    ["g8EuclidLeg", "input", 2],
    ["g8EuclidHeight", "input", 1],
    ["g8EuclidProjection", "input", 1],
    ["g8EuclidFacts", "choice", 1],
  ),
  "8/linearne-jednacine": plan(
    ["g8LinearEquationBrackets", "input", 2],
    ["g8LinearEquationFractions", "input", 1],
    ["g8LinearEquationAbs", "choice", 1],
    ["g8LinearEquationWord", "input", 1],
  ),
  "8/linearne-nejednacine": plan(
    ["g8LinearInequality", "choice", 3],
    ["g8IntervalNotation", "choice", 1],
    ["g8DoubleInequality", "input", 1],
  ),
  "8/linearna-funkcija": plan(
    ["g8FunctionValue", "input", 1],
    ["g8FunctionZero", "input", 1],
    ["g8FunctionSign", "choice", 1],
    ["g8FunctionFacts", "choice", 2],
  ),
  "8/sistemi-jednacina": plan(
    ["g8SystemChoice", "choice", 2],
    ["g8SystemElimination", "choice", 1],
    ["g8SystemXInput", "input", 1],
    ["g8SystemWord", "input", 1],
  ),
  "8/sistemi-zadaci": plan(
    ["g8SystemSolutionCount", "choice", 3],
    ["g8SystemWordProblem", "input", 2],
  ),
  "8/prizma": plan(
    ["g8PrismVolume", "input", 1],
    ["g8PrismSurface", "input", 1],
    ["g8PrismLateral", "input", 1],
    ["g8PrismFacts", "choice", 2],
  ),
  "8/piramida": plan(
    ["g8PyramidVolume", "input", 1],
    ["g8PyramidLateral", "input", 1],
    ["g8PyramidApothem", "input", 1],
    ["g8PyramidFacts", "choice", 2],
  ),
  "8/valjak": plan(
    ["g8CylinderVolume", "input", 1],
    ["g8CylinderSurface", "input", 1],
    ["g8CylinderLateral", "input", 1],
    ["g8CylinderFacts", "choice", 2],
  ),
  "8/kupa": plan(
    ["g8ConeVolume", "input", 1],
    ["g8ConeSurface", "input", 1],
    ["g8ConeGeneratrix", "input", 1],
    ["g8ConeFacts", "choice", 2],
  ),
  "8/lopta": plan(
    ["g8SphereSurface", "input", 1],
    ["g8SphereVolume", "input", 1],
    ["g8Hemisphere", "input", 1],
    ["g8SphereFacts", "choice", 2],
  ),
};
