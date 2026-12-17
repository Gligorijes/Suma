import type { SrednjaQuizItem } from "../types";
import { year1Practice } from "./year1";
import { year2Practice } from "./year2";
import { year3Practice } from "./year3";
import { year4Practice } from "./year4";

/**
 * Extra practice bank for high-school lessons: 5 additional questions per
 * lesson, keyed by year and lesson slug. The practice round combines these
 * with the 5 quiz questions into a shuffled 10-question round.
 */
export const SREDNJA_PRACTICE_BY_YEAR: Record<number, Record<string, SrednjaQuizItem[]>> = {
  1: year1Practice,
  2: year2Practice,
  3: year3Practice,
  4: year4Practice,
};

export const SREDNJA_PRACTICE_ITEM_COUNT = Object.values(SREDNJA_PRACTICE_BY_YEAR).reduce(
  (sum, bank) => sum + Object.values(bank).reduce((bankSum, items) => bankSum + items.length, 0),
  0,
);

export function getSrednjaPractice(year: number, slug: string): SrednjaQuizItem[] {
  return SREDNJA_PRACTICE_BY_YEAR[year]?.[slug] ?? [];
}
