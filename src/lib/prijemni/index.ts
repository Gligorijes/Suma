import { PRIJEMNI_AREAS, PRIJEMNI_SIMULATIONS, PRIJEMNI_TASKS } from "./content";
import type {
  PrijemniArea,
  PrijemniAreaId,
  PrijemniDifficulty,
  PrijemniSimulation,
  PrijemniTask,
  PrijemniTrack,
} from "./types";

export * from "./types";
export { PRIJEMNI_AREAS, PRIJEMNI_SIMULATIONS, PRIJEMNI_TASKS };
export * from "./paths";

export const PRIJEMNI_AREA_COUNT = PRIJEMNI_AREAS.length;
export const PRIJEMNI_TASK_COUNT = PRIJEMNI_TASKS.length;
export const PRIJEMNI_SIMULATION_COUNT = PRIJEMNI_SIMULATIONS.length;
export const PRIJEMNI_SIMULATION_SLOT_COUNT = PRIJEMNI_SIMULATIONS.reduce(
  (sum, simulation) => sum + simulation.taskIds.length,
  0,
);

export const PRIJEMNI_DIFFICULTY_LABELS: Record<PrijemniDifficulty, string> = {
  1: "osnovni",
  2: "srednji",
  3: "napredni",
};

export const PRIJEMNI_TRACK_LABELS: Record<PrijemniTrack, string> = {
  ftn: "FTN profil",
  pmf: "PMF profil",
  mixed: "FTN + PMF",
};

const tasksById = new Map<string, PrijemniTask>(PRIJEMNI_TASKS.map((task) => [task.id, task]));
const areasById = new Map<string, PrijemniArea>(PRIJEMNI_AREAS.map((area) => [area.id, area]));
const simulationsById = new Map<string, PrijemniSimulation>(
  PRIJEMNI_SIMULATIONS.map((simulation) => [simulation.id, simulation]),
);

export function getPrijemniTask(id: string): PrijemniTask | undefined {
  return tasksById.get(id);
}

export function getPrijemniArea(id: string): PrijemniArea | undefined {
  return areasById.get(id);
}

export function getPrijemniSimulation(id: string): PrijemniSimulation | undefined {
  return simulationsById.get(id);
}

const tasksByArea = new Map<PrijemniAreaId, PrijemniTask[]>();
for (const area of PRIJEMNI_AREAS) {
  tasksByArea.set(
    area.id,
    PRIJEMNI_TASKS.filter((task) => task.areaId === area.id),
  );
}

export function getPrijemniTasksByArea(areaId: PrijemniAreaId): PrijemniTask[] {
  return tasksByArea.get(areaId) ?? [];
}

/** Tasks of a simulation in paper order. Throws if the data references an unknown task id. */
export function getPrijemniSimulationTasks(simulation: PrijemniSimulation): PrijemniTask[] {
  return simulation.taskIds.map((id) => {
    const task = tasksById.get(id);
    if (!task) throw new Error(`Prijemni simulation ${simulation.id} references unknown task ${id}`);
    return task;
  });
}

export function getPrijemniAreaTaskCount(areaId: PrijemniAreaId): number {
  return getPrijemniTasksByArea(areaId).length;
}
