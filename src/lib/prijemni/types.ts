import type { SrednjaQuizItem } from "@/lib/srednja/types";

/**
 * Prijemni modul — FTN / PMF entrance-exam preparation.
 *
 * Five thematic problem sets (8 tasks each, 40 tasks total), three timed
 * simulations assembled from those tasks, a local progress/error store
 * (`suma.prijemni.v1`) and a dynamic revision plan.
 */

export type PrijemniAreaId =
  | "algebra-i-funkcije"
  | "trigonometrija-i-geometrija"
  | "nizovi-i-analiza"
  | "verovatnoca-i-kombinatorika"
  | "kompleksni-konike-matrice";

export type PrijemniDifficulty = 1 | 2 | 3;

export interface PrijemniArea {
  id: PrijemniAreaId;
  slug: PrijemniAreaId;
  title: string;
  shortTitle: string;
  /** Short teaser for cards. */
  description: string;
  /** Longer intro on the area page. */
  intro: string;
  topics: string[];
}

export interface PrijemniTask extends SrednjaQuizItem {
  id: string;
  areaId: PrijemniAreaId;
  /** Short task name used in the error notebook and review. */
  title: string;
  difficulty: PrijemniDifficulty;
}

export type PrijemniTrack = "ftn" | "pmf" | "mixed";

export interface PrijemniSimulation {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  track: PrijemniTrack;
  trackLabel: string;
  durationMinutes: number;
  description: string;
  taskIds: string[];
}
