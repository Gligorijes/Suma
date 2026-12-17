import { PRIJEMNI_BASE, PRIJEMNI_ERRORS_HREF, prijemniAreaHref, prijemniSimulationHref } from "./paths";
import type { PrijemniStore } from "./storage";

/** Lightweight references passed from server pages to client components. */
export interface PrijemniTopicRef {
  id: string;
  title: string;
  total: number;
}

export interface PrijemniSimulationRef {
  id: string;
  title: string;
  total: number;
  durationMinutes?: number;
}

export interface PrijemniTopicProgress {
  id: string;
  title: string;
  total: number;
  attempts: number;
  best: number;
  lastScore: number;
  completed: boolean;
  percent: number | null;
  unresolvedErrors: number;
}

export interface PrijemniSimulationProgress {
  id: string;
  title: string;
  total: number;
  attempts: number;
  best: number;
  lastScore: number;
  lastDurationSec: number | null;
  completed: boolean;
  percent: number | null;
}

export interface PrijemniStats {
  topicsTotal: number;
  topicsCompleted: number;
  simulationsTotal: number;
  simulationsCompleted: number;
  totalAttempts: number;
  averagePercent: number | null;
  unresolvedErrors: number;
  trackedErrors: number;
  areas: PrijemniTopicProgress[];
  simulations: PrijemniSimulationProgress[];
}

export interface RevisionPlanItem {
  id: string;
  priority: 1 | 2 | 3;
  title: string;
  body: string;
  href?: string;
  actionLabel?: string;
}

function percentOf(best: number, total: number): number {
  return total > 0 ? Math.round((best / total) * 100) : 0;
}

export function computePrijemniStats(
  store: PrijemniStore,
  topics: PrijemniTopicRef[],
  simulations: PrijemniSimulationRef[],
): PrijemniStats {
  const unresolvedByArea = new Map<string, number>();
  let unresolvedErrors = 0;
  const errorValues = Object.values(store.errors);
  for (const error of errorValues) {
    if (!error.resolved) {
      unresolvedErrors += 1;
      unresolvedByArea.set(error.areaId, (unresolvedByArea.get(error.areaId) ?? 0) + 1);
    }
  }

  let topicsCompleted = 0;
  let sumBest = 0;
  let sumTotal = 0;
  let totalAttempts = 0;

  const areas: PrijemniTopicProgress[] = topics.map((topic) => {
    const record = store.topics[topic.id];
    const completed = Boolean(record && record.attempts > 0);
    const attempts = record?.attempts ?? 0;
    const best = record?.best ?? 0;
    totalAttempts += attempts;
    if (completed && record) {
      topicsCompleted += 1;
      sumBest += record.best;
      sumTotal += Math.max(1, record.total || topic.total);
    }
    return {
      id: topic.id,
      title: topic.title,
      total: topic.total,
      attempts,
      best,
      lastScore: record?.lastScore ?? 0,
      completed,
      percent: completed ? percentOf(best, topic.total) : null,
      unresolvedErrors: unresolvedByArea.get(topic.id) ?? 0,
    };
  });

  let simulationsCompleted = 0;
  const simulationProgress: PrijemniSimulationProgress[] = simulations.map((simulation) => {
    const record = store.simulations[simulation.id];
    const completed = Boolean(record && record.attempts > 0);
    const attempts = record?.attempts ?? 0;
    const best = record?.best ?? 0;
    totalAttempts += attempts;
    if (completed && record) {
      simulationsCompleted += 1;
      sumBest += record.best;
      sumTotal += Math.max(1, record.total || simulation.total);
    }
    return {
      id: simulation.id,
      title: simulation.title,
      total: simulation.total,
      attempts,
      best,
      lastScore: record?.lastScore ?? 0,
      lastDurationSec: record?.lastDurationSec ?? null,
      completed,
      percent: completed ? percentOf(best, simulation.total) : null,
    };
  });

  return {
    topicsTotal: topics.length,
    topicsCompleted,
    simulationsTotal: simulations.length,
    simulationsCompleted,
    totalAttempts,
    averagePercent: sumTotal > 0 ? Math.round((sumBest / sumTotal) * 100) : null,
    unresolvedErrors,
    trackedErrors: errorValues.length,
    areas,
    simulations: simulationProgress,
  };
}

/**
 * Dynamic revision plan derived from local results and the error notebook.
 * The first items always have the highest priority (1 = hit immediately).
 */
export function buildRevisionPlan(
  store: PrijemniStore,
  topics: PrijemniTopicRef[],
  simulations: PrijemniSimulationRef[],
): RevisionPlanItem[] {
  const stats = computePrijemniStats(store, topics, simulations);
  if (stats.totalAttempts === 0) {
    const firstTopic = topics[0];
    const firstSimulation = simulations[0];
    const items: RevisionPlanItem[] = [];
    if (firstTopic) {
      items.push({
        id: "start-topic",
        priority: 1,
        title: `Počni sa tematskom zbirkom: ${firstTopic.title}`,
        body: `Uradi prvih ${firstTopic.total} prijemnih zadataka bez žurbe. Pomoć i ceo postupak su dostupni, a greške se same upisuju u beležnik.`,
        href: prijemniAreaHref(firstTopic.id),
        actionLabel: "Otvori zbirku",
      });
    }
    items.push({
      id: "start-plan",
      priority: 2,
      title: "Pređi redom kroz svih 5 oblasti",
      body: "Svaka oblast ima 8 tipičnih zadataka sa prijemnih rokova. Kada jedna oblast bude sigurna, pređi na sledeću, pa tek onda na simulacije.",
      href: `${PRIJEMNI_BASE}#oblasti`,
      actionLabel: "Sve oblasti",
    });
    if (firstSimulation) {
      items.push({
        id: "start-sim",
        priority: 3,
        title: "Prva simulacija posle oblasti",
        body: `Kada prođeš osnovne zbirke, isprobaj ${firstSimulation.title}${firstSimulation.durationMinutes ? ` (${firstSimulation.durationMinutes} min)` : ""} i proveri tempo.`,
        href: prijemniSimulationHref(firstSimulation.id),
        actionLabel: "Pogledaj simulaciju",
      });
    }
    return items;
  }

  type Candidate = RevisionPlanItem & { rank: number; order: number };
  const candidates: Candidate[] = [];
  let order = 0;
  const push = (
    rank: number,
    priority: 1 | 2 | 3,
    item: Omit<RevisionPlanItem, "priority">,
  ) => {
    candidates.push({ ...item, priority, rank, order: order++ });
  };

  if (stats.unresolvedErrors > 0) {
    push(
      0,
      1,
      {
        id: "errors",
        title: "Očisti beležnik grešaka",
        body: `Imaš ${stats.unresolvedErrors} ${stats.unresolvedErrors === 1 ? "nerešenu grešku" : "nerešenih grešaka"}. Prođi objašnjenja i postupke, pa označi šta si savladao.`,
        href: PRIJEMNI_ERRORS_HREF,
        actionLabel: "Otvori beležnik",
      },
    );
  }

  const topicById = new Map(topics.map((topic) => [topic.id, topic]));
  for (const area of stats.areas) {
    const topic = topicById.get(area.id);
    if (!topic) continue;
    if (area.completed && (area.percent ?? 0) < 60) {
      push(
        1,
        1,
        {
          id: `retry-${area.id}`,
          title: `Ponovi oblast: ${area.title}`,
          body: `Najbolji skor je ${area.best}/${area.total} (${area.percent ?? 0}%). Ovo je najslabija oblast — prvo prođi postupke iz beležnika grešaka, pa ponovi zbirku.`,
          href: prijemniAreaHref(area.id),
          actionLabel: "Ponovi zbirku",
        },
      );
    } else if (area.completed && (area.percent ?? 0) < 85) {
      push(
        2,
        2,
        {
          id: `strengthen-${area.id}`,
          title: `Učvrsti oblast: ${area.title}`,
          body: `Skor ${area.best}/${area.total} (${area.percent ?? 0}%) je dobar, ali još nije siguran. Jedan ponovni krug sa razumevanjem postupka podiže preciznost.`,
          href: prijemniAreaHref(area.id),
          actionLabel: "Otvori zbirku",
        },
      );
    } else if (!area.completed) {
      push(
        3,
        2,
        {
          id: `start-${area.id}`,
          title: `Uradi tematsku zbirku: ${area.title}`,
          body: `${area.total} zadataka iz ove oblasti te još čeka. Bez vremenskog ograničenja — prvo razumevanje, pa brzina.`,
          href: prijemniAreaHref(area.id),
          actionLabel: "Otvori zbirku",
        },
      );
    }
  }

  const simById = new Map(simulations.map((sim) => [sim.id, sim]));
  for (const simulation of stats.simulations) {
    const sim = simById.get(simulation.id);
    if (!sim) continue;
    if (simulation.completed && (simulation.percent ?? 0) < 60) {
      push(
        1.5,
        1,
        {
          id: `retry-${simulation.id}`,
          title: `Ponovi simulaciju: ${simulation.title}`,
          body: `Najbolji skor je ${simulation.best}/${simulation.total} (${simulation.percent ?? 0}%). Prvo obnovi oblasti u kojima je bilo grešaka, pa pokušaj ponovo pod istim vremenom.`,
          href: prijemniSimulationHref(simulation.id),
          actionLabel: "Nova simulacija",
        },
      );
    } else if (!simulation.completed && stats.topicsCompleted > 0) {
      push(
        4,
        3,
        {
          id: `sim-${simulation.id}`,
          title: `Odradi simulaciju: ${simulation.title}`,
          body: `${simulation.total} zadataka${sim.durationMinutes ? ` za ${sim.durationMinutes} minuta` : ""}, bez pomoći i postupka do kraja — provera tempa i mirnoće pred prijemni.`,
          href: prijemniSimulationHref(simulation.id),
          actionLabel: "Otvori simulaciju",
        },
      );
    }
  }

  if (candidates.length === 0) {
    const allStrong =
      stats.topicsCompleted === stats.topicsTotal &&
      stats.simulationsCompleted === stats.simulationsTotal &&
      stats.unresolvedErrors === 0;
    if (allStrong) {
      const finalSim = simulations[simulations.length - 1];
      return [
        {
          id: "maintain",
          priority: 3,
          title: "Održavaj tempo do prijemnog",
          body: "Sve oblasti i simulacije su na visokom nivou i nema nerešenih grešaka. Reši završnu probu još jednom pod vremenom i pregledaj eventualne greške — rutina je sada najvažnija.",
          href: finalSim ? prijemniSimulationHref(finalSim.id) : `${PRIJEMNI_BASE}#simulacije`,
          actionLabel: "Završna provera",
        },
      ];
    }
    return [
      {
        id: "keep-going",
        priority: 3,
        title: "Nastavi sa simulacijama",
        body: "Tematske zbirke su na dobrom nivou. Sada je red na simulacijama pod vremenom da učvrstiš tempo i strategiju.",
        href: `${PRIJEMNI_BASE}#simulacije`,
        actionLabel: "Simulacije",
      },
    ];
  }

  return candidates
    .sort((a, b) => a.rank - b.rank || a.order - b.order)
    .slice(0, 6)
    .map((candidate) => ({
      id: candidate.id,
      priority: candidate.priority,
      title: candidate.title,
      body: candidate.body,
      href: candidate.href,
      actionLabel: candidate.actionLabel,
    }));
}

/** Format seconds as mm:ss for timers and durations. */
export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/** Serbian-friendly duration label, e.g. "4 min 12 s" or "38 s". */
export function formatDurationLabel(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  if (minutes === 0) return `${seconds} s`;
  return seconds === 0 ? `${minutes} min` : `${minutes} min ${seconds} s`;
}
