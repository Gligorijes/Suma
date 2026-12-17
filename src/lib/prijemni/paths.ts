/** Route helpers for the Prijemni module (kept free of content so clients stay light). */
export const PRIJEMNI_BASE = "/ucenje/prijemni";
export const PRIJEMNI_ERRORS_HREF = `${PRIJEMNI_BASE}/greske`;

export function prijemniAreaHref(areaId: string): string {
  return `${PRIJEMNI_BASE}/oblasti/${areaId}`;
}

export function prijemniSimulationHref(simulationId: string): string {
  return `${PRIJEMNI_BASE}/simulacije/${simulationId}`;
}
