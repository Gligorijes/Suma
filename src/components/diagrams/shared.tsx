import type { ReactNode } from "react";
import type { DiagramTone } from "@/lib/diagrams/types";

export const C = {
  ink: "#152033",
  muted: "#526075",
  line: "#d8cfbe",
  paper: "#f5efe4",
  cream: "#fffbf3",
  cobalt: "#2847e0",
  cobaltDeep: "#1a31a6",
  cobaltSoft: "#dce4ff",
  coral: "#ff6a45",
  coralDeep: "#c94522",
  coralSoft: "#ffe2d8",
  sun: "#ffc947",
  sunSoft: "#fff0c2",
  mint: "#1f9d76",
  mintDeep: "#157457",
  mintSoft: "#d8f1e4",
  lilac: "#ddd5ff",
  white: "#ffffff",
} as const;

export const TONES: Record<DiagramTone, { stroke: string; fill: string; text: string }> = {
  cobalt: { stroke: C.cobalt, fill: C.cobaltSoft, text: C.cobaltDeep },
  coral: { stroke: C.coral, fill: C.coralSoft, text: C.coralDeep },
  mint: { stroke: C.mint, fill: C.mintSoft, text: C.mintDeep },
  sun: { stroke: C.sun, fill: C.sunSoft, text: C.ink },
  ink: { stroke: C.ink, fill: C.paper, text: C.ink },
};

export const FONT = "var(--font-dm-sans), ui-sans-serif, system-ui, sans-serif";
export const DISPLAY = "var(--font-display), var(--font-dm-sans), ui-sans-serif, sans-serif";
export const MONO = "var(--font-jetbrains-mono), ui-monospace, monospace";

export function T({
  x,
  y,
  children,
  size = 14,
  weight = 600,
  fill = C.ink,
  anchor = "middle",
  italic = false,
  font = FONT,
  opacity,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  weight?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  italic?: boolean;
  font?: string;
  opacity?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontFamily={font}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      fontStyle={italic ? "italic" : undefined}
      opacity={opacity}
      dominantBaseline="middle"
    >
      {children}
    </text>
  );
}

export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = C.ink,
  width = 2.2,
  dashed = false,
  head = 9,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  dashed?: boolean;
  head?: number;
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const bx = x2 - Math.cos(angle) * head;
  const by = y2 - Math.sin(angle) * head;
  const leftX = bx + Math.cos(angle + Math.PI / 2) * (head * 0.45);
  const leftY = by + Math.sin(angle + Math.PI / 2) * (head * 0.45);
  const rightX = bx + Math.cos(angle - Math.PI / 2) * (head * 0.45);
  const rightY = by + Math.sin(angle - Math.PI / 2) * (head * 0.45);
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={bx}
        y2={by}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed ? "5 5" : undefined}
        strokeLinecap="round"
      />
      <polygon points={`${x2},${y2} ${leftX},${leftY} ${rightX},${rightY}`} fill={color} />
    </g>
  );
}

export function RightAngleMark({
  x,
  y,
  size = 12,
  rotate = 0,
  color = C.ink,
}: {
  x: number;
  y: number;
  size?: number;
  rotate?: number;
  color?: string;
}) {
  return (
    <path
      d={`M ${x + size} ${y} L ${x + size} ${y + size} L ${x} ${y + size}`}
      fill="none"
      stroke={color}
      strokeWidth={2}
      transform={`rotate(${rotate} ${x} ${y})`}
    />
  );
}

export function AngleArc({
  cx,
  cy,
  r,
  startDeg,
  endDeg,
  color = C.coral,
  width = 2,
  fill,
}: {
  cx: number;
  cy: number;
  r: number;
  startDeg: number;
  endDeg: number;
  color?: string;
  width?: number;
  fill?: string;
}) {
  const start = (startDeg * Math.PI) / 180;
  const end = (endDeg * Math.PI) / 180;
  const sx = cx + Math.cos(start) * r;
  const sy = cy - Math.sin(start) * r;
  const ex = cx + Math.cos(end) * r;
  const ey = cy - Math.sin(end) * r;
  const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  const sweep = endDeg > startDeg ? 0 : 1;
  const d = `M ${cx} ${cy} L ${sx} ${sy} A ${r} ${r} 0 ${large} ${sweep} ${ex} ${ey} Z`;
  return (
    <g>
      {fill ? <path d={d} fill={fill} opacity={0.75} /> : null}
      <path
        d={`M ${sx} ${sy} A ${r} ${r} 0 ${large} ${sweep} ${ex} ${ey}`}
        fill="none"
        stroke={color}
        strokeWidth={width}
      />
    </g>
  );
}

export function CircleLabel({
  cx,
  cy,
  r,
  label,
  color = C.ink,
  size = 13,
  weight = 700,
  anchor = "middle",
}: {
  cx: number;
  cy: number;
  r: number;
  label: string;
  color?: string;
  size?: number;
  weight?: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={C.cream} stroke={color} strokeWidth={1.8} />
      <T x={cx} y={cy + 0.5} size={size} weight={weight} fill={color} anchor={anchor}>
        {label}
      </T>
    </g>
  );
}

export function Dot({
  x,
  y,
  color = C.ink,
  r = 4.5,
  open = false,
}: {
  x: number;
  y: number;
  color?: string;
  r?: number;
  open?: boolean;
}) {
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      fill={open ? C.cream : color}
      stroke={color}
      strokeWidth={2.4}
    />
  );
}

export interface GraphBox {
  left: number;
  right: number;
  top: number;
  bottom: number;
  xmin: number;
  xmax: number;
  ymin: number;
  ymax: number;
}

export function makeBox(
  xmin: number,
  xmax: number,
  ymin: number,
  ymax: number,
  pad: Partial<{ left: number; right: number; top: number; bottom: number }> = {},
): GraphBox {
  return {
    xmin,
    xmax,
    ymin,
    ymax,
    left: pad.left ?? 64,
    right: pad.right ?? 574,
    top: pad.top ?? 26,
    bottom: pad.bottom ?? 298,
  };
}

export function gx(box: GraphBox, x: number): number {
  return box.left + ((x - box.xmin) / (box.xmax - box.xmin)) * (box.right - box.left);
}

export function gy(box: GraphBox, y: number): number {
  return box.bottom - ((y - box.ymin) / (box.ymax - box.ymin)) * (box.bottom - box.top);
}

export function GraphAxes({
  box,
  xTicks,
  yTicks,
  xLabel,
  yLabel,
  xTickLabel,
  yTickLabel,
  grid = true,
  zeroLabels = true,
}: {
  box: GraphBox;
  xTicks: number[];
  yTicks: number[];
  xLabel?: string;
  yLabel?: string;
  xTickLabel?: (value: number) => string;
  yTickLabel?: (value: number) => string;
  grid?: boolean;
  zeroLabels?: boolean;
}) {
  const x0 = gx(box, 0);
  const y0 = gy(box, 0);
  const clampX = (x: number) => Math.min(box.right - 2, Math.max(box.left + 2, x));
  const clampY = (y: number) => Math.min(box.bottom - 2, Math.max(box.top + 2, y));
  const showX0 = box.xmin <= 0 && box.xmax >= 0;
  const showY0 = box.ymin <= 0 && box.ymax >= 0;
  return (
    <g>
      <rect
        x={box.left}
        y={box.top}
        width={box.right - box.left}
        height={box.bottom - box.top}
        fill={C.cream}
        stroke={C.line}
        strokeWidth={1.5}
        rx={10}
      />
      {grid ? (
        <g opacity={0.7}>
          {xTicks.map((value) => (
            <line
              key={`gx-${value}`}
              x1={gx(box, value)}
              y1={box.top}
              x2={gx(box, value)}
              y2={box.bottom}
              stroke={C.line}
              strokeWidth={1}
              strokeDasharray="2 5"
            />
          ))}
          {yTicks.map((value) => (
            <line
              key={`gy-${value}`}
              x1={box.left}
              y1={gy(box, value)}
              x2={box.right}
              y2={gy(box, value)}
              stroke={C.line}
              strokeWidth={1}
              strokeDasharray="2 5"
            />
          ))}
          <line x1={box.left + 2} y1={box.bottom} x2={box.right - 2} y2={box.bottom} stroke={C.ink} strokeWidth={2} />
          <line x1={box.left} y1={box.top + 2} x2={box.left} y2={box.bottom - 2} stroke={C.ink} strokeWidth={2} />
        </g>
      ) : null}
      {xTicks.map((value) =>
        Math.abs(value) < 1e-9 && zeroLabels ? null : (
          <g key={`tx-${value}`}>
            <line
              x1={gx(box, value)}
              y1={box.bottom - 4}
              x2={gx(box, value)}
              y2={box.bottom + 4}
              stroke={C.ink}
              strokeWidth={1.8}
            />
            <T x={gx(box, value)} y={box.bottom + 16} size={11} weight={600} fill={C.muted}>
              {xTickLabel ? xTickLabel(value) : value}
            </T>
          </g>
        ),
      )}
      {yTicks.map((value) =>
        Math.abs(value) < 1e-9 && zeroLabels ? null : (
          <g key={`ty-${value}`}>
            <line
              x1={box.left - 4}
              y1={gy(box, value)}
              x2={box.left + 4}
              y2={gy(box, value)}
              stroke={C.ink}
              strokeWidth={1.8}
            />
            <T x={box.left - 10} y={gy(box, value)} size={11} weight={600} fill={C.muted} anchor="end">
              {yTickLabel ? yTickLabel(value) : value}
            </T>
          </g>
        ),
      )}
      {showX0 ? (
        <line x1={clampX(x0)} y1={box.bottom} x2={clampX(x0)} y2={box.top} stroke={C.ink} strokeWidth={2} />
      ) : null}
      {showY0 ? (
        <line x1={box.left} y1={clampY(y0)} x2={box.right} y2={clampY(y0)} stroke={C.ink} strokeWidth={2} />
      ) : null}
      {xLabel ? (
        <T x={box.right - 6} y={clampY(y0) - 14} size={13} weight={700} anchor="end" italic>
          {xLabel}
        </T>
      ) : null}
      {yLabel ? (
        <T x={clampX(x0) + 14} y={box.top + 10} size={13} weight={700} anchor="start" italic>
          {yLabel}
        </T>
      ) : null}
    </g>
  );
}

export function curvePoints(
  fn: (x: number) => number,
  xmin: number,
  xmax: number,
  samples = 160,
): Array<[number, number]> {
  const points: Array<[number, number]> = [];
  for (let i = 0; i <= samples; i++) {
    const x = xmin + ((xmax - xmin) * i) / samples;
    const y = fn(x);
    if (Number.isFinite(y)) points.push([x, y]);
  }
  return points;
}

export function polylinePath(
  points: Array<[number, number]>,
  box: GraphBox,
  breakOnJump = false,
  jumpLimit = 100,
): string {
  let d = "";
  let previous: [number, number] | null = null;
  let pen = false;
  for (const [x, y] of points) {
    const px = gx(box, x);
    const py = gy(box, y);
    if (!Number.isFinite(px) || !Number.isFinite(py)) {
      pen = false;
      previous = null;
      continue;
    }
    const jump = breakOnJump && previous && Math.abs(py - previous[1]) > jumpLimit;
    if (!pen || jump) d += ` M ${px.toFixed(1)} ${py.toFixed(1)}`;
    else d += ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
    pen = true;
    previous = [px, py];
  }
  return d.trim();
}

export function niceTicks(min: number, max: number, count = 6): number[] {
  const span = max - min;
  if (!Number.isFinite(span) || span <= 0) return [min];
  const rawStep = span / Math.max(2, count);
  const pow = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const candidates = [1, 2, 2.5, 5, 10].map((m) => m * pow);
  const step = candidates.find((c) => span / c <= count) ?? candidates[candidates.length - 1];
  const start = Math.ceil(min / step) * step;
  const ticks: number[] = [];
  for (let value = start; value <= max + step * 1e-6; value += step) {
    ticks.push(Math.abs(value) < step * 1e-6 ? 0 : Number(value.toFixed(6)));
  }
  return ticks;
}

export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = (deg * Math.PI) / 180;
  return [cx + Math.cos(rad) * r, cy - Math.sin(rad) * r];
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
