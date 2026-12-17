import type { ReactNode } from "react";
import type { DiagramSpec } from "@/lib/diagrams/types";
import {
  AngleArc,
  Arrow,
  C,
  DISPLAY,
  Dot,
  GraphAxes,
  T,
  clamp,
  curvePoints,
  gx,
  gy,
  makeBox,
  niceTicks,
  polar,
  polylinePath,
  type GraphBox,
} from "./shared";

type Spec = DiagramSpec;

function fmt(value: number, digits = 2): string {
  const rounded = Number(value.toFixed(digits));
  return String(rounded).replace(".", ",").replace("-", "−");
}

function Segment({
  box,
  x1,
  y1,
  x2,
  y2,
  color = C.coral,
  width = 2.4,
  dashed = false,
}: {
  box: GraphBox;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  dashed?: boolean;
}) {
  return (
    <line
      x1={gx(box, x1)}
      y1={gy(box, y1)}
      x2={gx(box, x2)}
      y2={gy(box, y2)}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "7 6" : undefined}
      strokeLinecap="round"
    />
  );
}

/* ------------------------------ Linear graph ------------------------------ */

function LinearGraph({ spec }: { spec: Extract<Spec, { kind: "linear-graph" }> }) {
  const { k, n, points = [] } = spec;
  const xmin = -5;
  const xmax = 5;
  const yA = k * xmin + n;
  const yB = k * xmax + n;
  let ymin = Math.min(0, yA, yB);
  let ymax = Math.max(0, yA, yB);
  if (ymax - ymin < 2) {
    ymin -= 1;
    ymax += 1;
  }
  const pad = (ymax - ymin) * 0.12;
  ymin = Math.floor((ymin - pad) * 2) / 2;
  ymax = Math.ceil((ymax + pad) * 2) / 2;
  const box = makeBox(xmin, xmax, ymin, ymax);
  const xTicks = niceTicks(xmin, xmax, 8).filter((v) => Math.abs(v % 1) < 1e-9 || Math.abs(v % 2) < 1e-9);
  const yTicks = niceTicks(ymin, ymax, 6);
  const lineLabel = `y = ${k === 1 ? "" : k === -1 ? "−" : fmt(k)}x ${n >= 0 ? "+" : "−"} ${fmt(Math.abs(n))}`;
  const zeroX = k !== 0 ? -n / k : null;
  const showTriangle = xmin + 0.4 < 1 && 1 < xmax - 0.2 && Math.abs(n + k) <= ymax && n >= ymin;
  return (
    <g>
      <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} fill={C.cream} stroke={C.line} strokeWidth={1.5} />
      {xTicks.map((value) => (
        <line key={`gx-${value}`} x1={gx(box, value)} y1={box.top} x2={gx(box, value)} y2={box.bottom} stroke={C.line} strokeDasharray="2 5" />
      ))}
      {yTicks.map((value) => (
        <line key={`gy-${value}`} x1={box.left} y1={gy(box, value)} x2={box.right} y2={gy(box, value)} stroke={C.line} strokeDasharray="2 5" />
      ))}
      <line x1={box.left} y1={gy(box, 0)} x2={box.right} y2={gy(box, 0)} stroke={C.ink} strokeWidth={2} />
      <line x1={gx(box, 0)} y1={box.top} x2={gx(box, 0)} y2={box.bottom} stroke={C.ink} strokeWidth={2} />
      {xTicks.map((value) => (
        <T key={`tx-${value}`} x={gx(box, value)} y={box.bottom + 15} size={11} weight={600} fill={C.muted}>
          {fmt(value)}
        </T>
      ))}
      {yTicks.map((value) => (
        <T key={`ty-${value}`} x={box.left - 10} y={gy(box, value)} size={11} weight={600} fill={C.muted} anchor="end">
          {fmt(value)}
        </T>
      ))}
      <T x={box.right - 10} y={gy(box, 0) - 14} size={13} weight={700} anchor="end" italic>x</T>
      <T x={gx(box, 0) + 12} y={box.top + 12} size={13} weight={700} anchor="start" italic>y</T>
      <clipPath id="linear-clip-local">
        <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} />
      </clipPath>
      <g clipPath="url(#linear-clip-local)">
        <line x1={gx(box, xmin)} y1={gy(box, yA)} x2={gx(box, xmax)} y2={gy(box, yB)} stroke={C.cobalt} strokeWidth={3.4} strokeLinecap="round" />
      </g>
      {showTriangle ? (
        <>
          <Segment box={box} x1={0} y1={n} x2={1} y2={n} color={C.coralDeep} width={2.2} dashed />
          <Segment box={box} x1={1} y1={n} x2={1} y2={n + k} color={C.coralDeep} width={2.2} dashed />
          <T x={gx(box, 0.5)} y={gy(box, n) - 10} size={13} weight={800} fill={C.coralDeep}>1</T>
          <T x={gx(box, 1) + 14} y={gy(box, n + k / 2)} size={13} weight={800} fill={C.coralDeep} anchor="start">k = {fmt(k)}</T>
        </>
      ) : null}
      {n >= ymin && n <= ymax ? (
        <>
          <Dot x={gx(box, 0)} y={gy(box, n)} color={C.coralDeep} r={5} />
          <T x={gx(box, 0) - 12} y={gy(box, n) + 22} size={12} weight={800} fill={C.coralDeep} anchor="end">n = {fmt(n)}</T>
        </>
      ) : null}
      {zeroX !== null && zeroX >= xmin && zeroX <= xmax ? (
        <>
          <Dot x={gx(box, zeroX)} y={gy(box, 0)} color={C.mintDeep} r={5.5} />
          <T x={gx(box, zeroX)} y={gy(box, 0) - 18} size={12} weight={800} fill={C.mintDeep}>nula</T>
        </>
      ) : null}
      {points.map((point, idx) =>
        point.x >= xmin && point.x <= xmax && point.y >= ymin && point.y <= ymax ? (
          <g key={idx}>
            <Dot x={gx(box, point.x)} y={gy(box, point.y)} color={C.ink} r={4.5} />
            {point.label ? (
              <T x={gx(box, point.x) + 10} y={gy(box, point.y) - 14} size={12} weight={700} anchor="start">
                {point.label}
              </T>
            ) : null}
          </g>
        ) : null,
      )}
      <T x={box.left + 14} y={box.top + 16} size={14} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
        {lineLabel}
      </T>
    </g>
  );
}

/* ----------------------------- Quadratic graph ---------------------------- */

function QuadraticGraph({ spec }: { spec: Extract<Spec, { kind: "quadratic-graph" }> }) {
  const { a, b, c } = spec;
  const safeA = a === 0 ? 0.001 : a;
  const xv = -b / (2 * safeA);
  const yv = c - (b * b) / (4 * safeA);
  const xmin = xv - 3.2;
  const xmax = xv + 3.2;
  const yAt = (x: number) => a * x * x + b * x + c;
  const yL = yAt(xmin);
  const yR = yAt(xmax);
  let ymin = Math.min(yv, yL, yR, 0);
  let ymax = Math.max(yv, yL, yR, 0);
  if (ymax - ymin < 2) {
    ymin -= 1;
    ymax += 1;
  }
  const pad = (ymax - ymin) * 0.1;
  ymin = Math.floor((ymin - pad) * 2) / 2;
  ymax = Math.ceil((ymax + pad) * 2) / 2;
  const box = makeBox(xmin, xmax, ymin, ymax);
  const xTicks = niceTicks(xmin, xmax, 6);
  const yTicks = niceTicks(ymin, ymax, 5);
  const points = curvePoints(yAt, xmin, xmax, 180);
  const D = b * b - 4 * a * c;
  const roots: [number, number] | null = D >= 0 && a !== 0 ? [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)] : null;
  const clipId = "quad-clip-local";
  const labelA = a === 1 ? "x²" : a === -1 ? "−x²" : `${fmt(a)}x²`;
  const labelB = b === 0 ? "" : ` ${b > 0 ? "+" : "−"} ${Math.abs(b) === 1 ? "" : fmt(Math.abs(b))}x`;
  const labelC = c === 0 ? "" : ` ${c > 0 ? "+" : "−"} ${fmt(Math.abs(c))}`;
  const formulaText = `y = ${labelA}${labelB}${labelC}`;
  const pillWidth = Math.min(250, 34 + formulaText.length * 8.4);
  return (
    <g>
      <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} fill={C.cream} stroke={C.line} strokeWidth={1.5} />
      {xTicks.map((value) => (
        <line key={`gx-${value}`} x1={gx(box, value)} y1={box.top} x2={gx(box, value)} y2={box.bottom} stroke={C.line} strokeDasharray="2 5" />
      ))}
      {yTicks.map((value) => (
        <line key={`gy-${value}`} x1={box.left} y1={gy(box, value)} x2={box.right} y2={gy(box, value)} stroke={C.line} strokeDasharray="2 5" />
      ))}
      <line x1={box.left} y1={gy(box, 0)} x2={box.right} y2={gy(box, 0)} stroke={C.ink} strokeWidth={2} />
      <line x1={gx(box, 0)} y1={box.top} x2={gx(box, 0)} y2={box.bottom} stroke={C.ink} strokeWidth={2} />
      {xTicks.map((value) => (
        <T key={`tx-${value}`} x={gx(box, value)} y={box.bottom + 15} size={11} weight={600} fill={C.muted}>{fmt(value)}</T>
      ))}
      {yTicks.map((value) => (
        <T key={`ty-${value}`} x={box.left - 10} y={gy(box, value)} size={11} weight={600} fill={C.muted} anchor="end">{fmt(value)}</T>
      ))}
      <T x={box.right - 10} y={gy(box, 0) - 14} size={13} weight={700} anchor="end" italic>x</T>
      <T x={gx(box, 0) + 12} y={box.top + 12} size={13} weight={700} anchor="start" italic>y</T>
      <clipPath id={clipId}>
        <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <line
          x1={gx(box, xv)}
          y1={box.top}
          x2={gx(box, xv)}
          y2={box.bottom}
          stroke={C.coralDeep}
          strokeWidth={1.8}
          strokeDasharray="6 5"
        />
        <path d={polylinePath(points, box)} fill="none" stroke={C.cobalt} strokeWidth={3.6} strokeLinecap="round" />
      </g>
      <Dot x={gx(box, xv)} y={gy(box, yv)} color={C.coralDeep} r={6} />
      <T x={gx(box, xv) + 10} y={gy(box, yv) + (a > 0 ? 18 : -18)} size={12} weight={800} fill={C.coralDeep} anchor="start">
        V({fmt(xv, 1)}, {fmt(yv, 1)})
      </T>
      {roots
        ? roots.map((root, idx) =>
            root >= xmin && root <= xmax ? (
              <g key={idx}>
                <Dot x={gx(box, root)} y={gy(box, 0)} color={C.mintDeep} r={5.5} />
                <T x={gx(box, root)} y={gy(box, 0) - 16} size={12} weight={800} fill={C.mintDeep}>
                  x{idx === 0 ? "₁" : "₂"} = {fmt(root, 2)}
                </T>
              </g>
            ) : null,
          )
        : null}
      <rect x={box.left + 8} y={box.top + 5} width={pillWidth} height={24} rx={8} fill={C.cream} opacity={0.95} />
      <T x={box.left + 18} y={box.top + 17} size={14} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
        {formulaText}
      </T>
      <T x={box.right - 12} y={box.top + 16} size={12} weight={700} fill={C.muted} anchor="end">
        {a > 0 ? "otvara se nagore" : "otvara se nadole"} · D {D > 0 ? "> 0" : D === 0 ? "= 0" : "< 0"}
      </T>
    </g>
  );
}

/* ----------------------------- Function graphs ---------------------------- */

const PI = Math.PI;

function piLabel(value: number): string {
  if (Math.abs(value) < 1e-6) return "0";
  const multiple = value / PI;
  if (Math.abs(multiple - Math.round(multiple)) < 1e-6) {
    const rounded = Math.round(multiple);
    if (rounded === 1) return "π";
    if (rounded === -1) return "−π";
    return `${rounded}π`.replace("-", "−");
  }
  const half = value / (PI / 2);
  if (Math.abs(half - Math.round(half)) < 1e-6) {
    const rounded = Math.round(half);
    if (rounded === 1) return "π/2";
    if (rounded === -1) return "−π/2";
    return `${rounded}π/2`.replace("-", "−");
  }
  return fmt(value, 1);
}

function FunctionGraph({ spec }: { spec: Extract<Spec, { kind: "function-graph" }> }) {
  const { fn } = spec;
  let xmin = -4;
  let xmax = 4;
  let ymin = -2;
  let ymax = 2;
  let xTicks: number[] = [];
  let yTicks: number[] = [];
  let curveFn: (x: number) => number = (x) => x;
  let customPlotMin: number | null = null;
  let jump = false;
  let verticalAsymptotes: number[] = [];
  let horizontalAsymptotes: number[] = [];
  let xTickLabel: ((v: number) => string) | undefined;

  if (fn === "exp") {
    xmin = -3.2; xmax = 3.2; ymin = -1.2; ymax = 8;
    xTicks = [-3, -2, -1, 1, 2, 3]; yTicks = [2, 4, 6, 8];
    curveFn = (x) => Math.pow(2, x); horizontalAsymptotes = [0];
  } else if (fn === "log") {
    xmin = -0.6; xmax = 8.6; ymin = -3.2; ymax = 3.2; customPlotMin = 0.04;
    xTicks = [2, 4, 6, 8]; yTicks = [-2, -1, 1, 2];
    curveFn = (x) => Math.log2(x); verticalAsymptotes = [0];
  } else if (fn === "sin") {
    xmin = -2 * PI - 0.4; xmax = 2 * PI + 0.4; ymin = -1.7; ymax = 1.7;
    xTicks = [-2 * PI, -PI, 0, PI, 2 * PI]; yTicks = [-1, 1]; xTickLabel = piLabel;
    curveFn = Math.sin;
  } else if (fn === "cos") {
    xmin = -2 * PI - 0.4; xmax = 2 * PI + 0.4; ymin = -1.7; ymax = 1.7;
    xTicks = [-2 * PI, -PI, 0, PI, 2 * PI]; yTicks = [-1, 1]; xTickLabel = piLabel;
    curveFn = Math.cos;
  } else if (fn === "tan") {
    xmin = -1.32 * PI; xmax = 1.32 * PI; ymin = -4; ymax = 4;
    xTicks = [-PI, 0, PI]; yTicks = [-2, 2]; xTickLabel = piLabel;
    curveFn = Math.tan; jump = true; verticalAsymptotes = [-PI / 2, PI / 2];
  } else if (fn === "abs") {
    xmin = -4; xmax = 4; ymin = -1; ymax = 5; xTicks = [-3, -2, -1, 1, 2, 3]; yTicks = [2, 4];
    curveFn = Math.abs;
  } else if (fn === "reciprocal") {
    xmin = -4.2; xmax = 4.2; ymin = -4.2; ymax = 4.2; xTicks = [-3, -2, -1, 1, 2, 3]; yTicks = [-3, -2, -1, 1, 2, 3];
    curveFn = (x) => 1 / x; jump = true; verticalAsymptotes = [0]; horizontalAsymptotes = [0];
  } else if (fn === "sqrt") {
    xmin = -1; xmax = 8.6; ymin = -1.2; ymax = 3.6; customPlotMin = 0;
    xTicks = [1, 2, 4, 6, 8]; yTicks = [1, 2, 3];
    curveFn = (x) => Math.sqrt(x);
  } else {
    xmin = -2.2; xmax = 2.2; ymin = -8.6; ymax = 8.6; xTicks = [-2, -1, 1, 2]; yTicks = [-8, -4, 4, 8];
    curveFn = (x) => x * x * x;
  }

  const box = makeBox(xmin, xmax, ymin, ymax);
  const points = curvePoints(curveFn, customPlotMin ?? xmin, xmax, 220).filter(([, y]) => Number.isFinite(y));
  const clipId = "fn-clip-local";

  return (
    <g>
      <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} fill={C.cream} stroke={C.line} strokeWidth={1.5} />
      {xTicks.filter((v) => v !== 0).map((value) => (
        <line key={`gx-${value}`} x1={gx(box, value)} y1={box.top} x2={gx(box, value)} y2={box.bottom} stroke={C.line} strokeDasharray="2 5" />
      ))}
      {yTicks.filter((v) => v !== 0).map((value) => (
        <line key={`gy-${value}`} x1={box.left} y1={gy(box, value)} x2={box.right} y2={gy(box, value)} stroke={C.line} strokeDasharray="2 5" />
      ))}
      <line x1={box.left} y1={gy(box, 0)} x2={box.right} y2={gy(box, 0)} stroke={C.ink} strokeWidth={2} />
      <line x1={gx(box, 0)} y1={box.top} x2={gx(box, 0)} y2={box.bottom} stroke={C.ink} strokeWidth={2} />
      {xTicks.map((value) => (
        <T key={`tx-${value}`} x={gx(box, value)} y={box.bottom + 15} size={11} weight={600} fill={C.muted}>
          {xTickLabel ? xTickLabel(value) : fmt(value)}
        </T>
      ))}
      {yTicks.map((value) => (
        <T key={`ty-${value}`} x={box.left - 10} y={gy(box, value)} size={11} weight={600} fill={C.muted} anchor="end">
          {fmt(value)}
        </T>
      ))}
      <T x={box.right - 10} y={gy(box, 0) - 14} size={13} weight={700} anchor="end" italic>x</T>
      <T x={gx(box, 0) + 12} y={box.top + 12} size={13} weight={700} anchor="start" italic>y</T>
      <clipPath id={clipId}>
        <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        {verticalAsymptotes.map((value) => (
          <line key={`va-${value}`} x1={gx(box, value)} y1={box.top} x2={gx(box, value)} y2={box.bottom} stroke={C.coral} strokeWidth={2.2} strokeDasharray="7 6" />
        ))}
        {horizontalAsymptotes.map((value) => (
          <line key={`ha-${value}`} x1={box.left} y1={gy(box, value)} x2={box.right} y2={gy(box, value)} stroke={C.coral} strokeWidth={2.2} strokeDasharray="7 6" />
        ))}
        <path
          d={polylinePath(points, box, jump, jump ? 120 : 10_000)}
          fill="none"
          stroke={C.cobalt}
          strokeWidth={3.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

/* ----------------------------- Transform graph ---------------------------- */

function TransformGraph() {
  const box = makeBox(-1.4, 5.2, -1.6, 8);
  const xTicks = [0, 1, 2, 3, 4, 5];
  const yTicks = [2, 4, 6, 8];
  const parent = curvePoints((x) => x * x, -1.2, 2.75, 90);
  const shifted = curvePoints((x) => (x - 2) * (x - 2) + 1, -0.6, 4.6, 120);
  const clipId = "transform-clip-local";
  return (
    <g>
      <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} fill={C.cream} stroke={C.line} strokeWidth={1.5} />
      {xTicks.filter((v) => v !== 0).map((value) => (
        <line key={value} x1={gx(box, value)} y1={box.top} x2={gx(box, value)} y2={box.bottom} stroke={C.line} strokeDasharray="2 5" />
      ))}
      {yTicks.map((value) => (
        <line key={value} x1={box.left} y1={gy(box, value)} x2={box.right} y2={gy(box, value)} stroke={C.line} strokeDasharray="2 5" />
      ))}
      <line x1={box.left} y1={gy(box, 0)} x2={box.right} y2={gy(box, 0)} stroke={C.ink} strokeWidth={2} />
      <line x1={gx(box, 0)} y1={box.top} x2={gx(box, 0)} y2={box.bottom} stroke={C.ink} strokeWidth={2} />
      {xTicks.map((value) => (
        <T key={`tx-${value}`} x={gx(box, value)} y={box.bottom + 15} size={11} weight={600} fill={C.muted}>{value}</T>
      ))}
      {yTicks.map((value) => (
        <T key={`ty-${value}`} x={box.left - 10} y={gy(box, value)} size={11} weight={600} fill={C.muted} anchor="end">{value}</T>
      ))}
      <T x={box.right - 10} y={gy(box, 0) - 14} size={13} weight={700} anchor="end" italic>x</T>
      <T x={gx(box, 0) + 12} y={box.top + 12} size={13} weight={700} anchor="start" italic>y</T>
      <clipPath id={clipId}>
        <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <path d={polylinePath(parent, box)} fill="none" stroke={C.cobalt} strokeWidth={3.4} />
        <path d={polylinePath(shifted, box)} fill="none" stroke={C.coralDeep} strokeWidth={3.4} />
        <Arrow x1={gx(box, 0.75)} y1={gy(box, 0.6)} x2={gx(box, 1.75)} y2={gy(box, 1.7)} color={C.muted} width={2.2} dashed head={10} />
      </g>
      <Dot x={gx(box, 0)} y={gy(box, 0)} color={C.cobalt} r={5.5} />
      <Dot x={gx(box, 2)} y={gy(box, 1)} color={C.coralDeep} r={5.5} />
      <T x={gx(box, 1.35)} y={gy(box, 2.4)} size={13} weight={800} fill={C.cobaltDeep}>y = x²</T>
      <T x={gx(box, 4.15)} y={gy(box, 0.2)} size={13} weight={800} fill={C.coralDeep}>y = (x − 2)² + 1</T>
      <T x={gx(box, 2.55)} y={gy(box, 1.4)} size={12} weight={700} fill={C.muted} anchor="start">(2, 1)</T>
    </g>
  );
}

/* ------------------------------- Unit circle ------------------------------ */

function UnitCircle({ variant }: { variant: "standard" | "quadrants" }) {
  const cx = 300;
  const cy = 172;
  const r = 116;
  if (variant === "quadrants") {
    return (
      <g>
        <line x1={cx - 160} y1={cy} x2={cx + 170} y2={cy} stroke={C.ink} strokeWidth={2.2} />
        <line x1={cx} y1={cy + 150} x2={cx} y2={cy - 160} stroke={C.ink} strokeWidth={2.2} />
        <polygon points={`${cx + 178},${cy} ${cx + 164},${cy - 5} ${cx + 164},${cy + 5}`} fill={C.ink} />
        <polygon points={`${cx},${cy - 168} ${cx - 5},${cy - 154} ${cx + 5},${cy - 154}`} fill={C.ink} />
        <circle cx={cx} cy={cy} r={r} fill={C.cream} stroke={C.cobalt} strokeWidth={2.8} />
        <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={C.muted} strokeWidth={1.8} strokeDasharray="5 4" />
        <line x1={cx} y1={cy} x2={cx} y2={cy - r} stroke={C.muted} strokeWidth={1.8} strokeDasharray="5 4" />
        <T x={cx + r + 12} y={cy + 4} size={13} weight={800} anchor="start">1</T>
        <T x={cx - 12} y={cy - r - 10} size={13} weight={800} anchor="end">1</T>
        <T x={cx - r - 12} y={cy + 4} size={13} weight={800} anchor="end">−1</T>
        <T x={cx + 12} y={cy + r + 12} size={13} weight={800} anchor="start">−1</T>
        <T x={cx + 62} y={cy - 62} size={17} weight={800} font={DISPLAY} fill={C.cobaltDeep}>I</T>
        <T x={cx + 62} y={cy - 30} size={11} weight={700} fill={C.muted}>(+cos, +sin)</T>
        <T x={cx - 62} y={cy - 62} size={17} weight={800} font={DISPLAY} fill={C.coralDeep}>II</T>
        <T x={cx - 62} y={cy - 30} size={11} weight={700} fill={C.muted}>(−cos, +sin)</T>
        <T x={cx - 62} y={cy + 46} size={17} weight={800} font={DISPLAY} fill={C.coralDeep}>III</T>
        <T x={cx - 62} y={cy + 76} size={11} weight={700} fill={C.muted}>(−cos, −sin)</T>
        <T x={cx + 62} y={cy + 46} size={17} weight={800} font={DISPLAY} fill={C.cobaltDeep}>IV</T>
        <T x={cx + 62} y={cy + 76} size={11} weight={700} fill={C.muted}>(+cos, −sin)</T>
        <T x={cx + 172} y={cy + 22} size={13} weight={700} anchor="end" italic>x</T>
        <T x={cx + 14} y={cy - 158} size={13} weight={700} anchor="start" italic>y</T>
        <T x={cx} y={322} size={13} weight={700} fill={C.muted}>znaci trigonometrijskih funkcija po kvadrantima</T>
      </g>
    );
  }
  const deg = 55;
  const P = polar(cx, cy, r, deg);
  const cosX = cx + Math.cos((deg * Math.PI) / 180) * r;
  const sinY = cy - Math.sin((deg * Math.PI) / 180) * r;
  return (
    <g>
      <line x1={cx - 160} y1={cy} x2={cx + 170} y2={cy} stroke={C.ink} strokeWidth={2.2} />
      <line x1={cx} y1={cy + 150} x2={cx} y2={cy - 160} stroke={C.ink} strokeWidth={2.2} />
      <polygon points={`${cx + 180},${cy} ${cx + 166},${cy - 5} ${cx + 166},${cy + 5}`} fill={C.ink} />
      <polygon points={`${cx},${cy - 170} ${cx - 5},${cy - 156} ${cx + 5},${cy - 156}`} fill={C.ink} />
      <circle cx={cx} cy={cy} r={r} fill={C.cream} stroke={C.cobalt} strokeWidth={2.8} />
      <line x1={cx} y1={cy} x2={P[0]} y2={P[1]} stroke={C.coralDeep} strokeWidth={2.6} />
      <line x1={P[0]} y1={P[1]} x2={cosX} y2={cy} stroke={C.ink} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={P[0]} y1={P[1]} x2={cx} y2={sinY} stroke={C.ink} strokeWidth={2} strokeDasharray="5 4" />
      <AngleArc cx={cx} cy={cy} r={36} startDeg={0} endDeg={deg} color={C.mint} width={2.4} fill={C.mintSoft} />
      <Dot x={P[0]} y={P[1]} color={C.coralDeep} r={6} />
      <Dot x={cx} y={cy} r={4.5} />
      <T x={cx + 66} y={cy - 28} size={18} weight={800} italic fill={C.mintDeep}>α</T>
      <T x={P[0] + 16} y={P[1] - 12} size={14} weight={800} italic fill={C.coralDeep} anchor="start">P(cos α, sin α)</T>
      <T x={(cx + cosX) / 2} y={cy + 20} size={14} weight={800} fill={C.cobaltDeep}>cos α</T>
      <T x={cx - 12} y={(cy + sinY) / 2} size={14} weight={800} fill={C.cobaltDeep} anchor="end">sin α</T>
      <T x={cx - 14} y={cy + 16} size={14} weight={800} italic>O</T>
      <T x={cx + r + 12} y={cy + 18} size={12} weight={700} fill={C.muted} anchor="start">1</T>
      <T x={cx - 12} y={cy - r - 10} size={12} weight={700} fill={C.muted} anchor="end">1</T>
      <T x={cx - r - 12} y={cy + 18} size={12} weight={700} fill={C.muted} anchor="end">−1</T>
      <T x={cx + 12} y={cy + r + 14} size={12} weight={700} fill={C.muted} anchor="start">−1</T>
      <T x={cx + 172} y={cy + 22} size={13} weight={700} anchor="end" italic>x</T>
      <T x={cx + 14} y={cy - 158} size={13} weight={700} anchor="start" italic>y</T>
      <T x={cx} y={322} size={13} weight={700} fill={C.muted}>tačka P na jediničnoj kružnici: x = cos α, y = sin α</T>
    </g>
  );
}

/* --------------------------------- Vectors -------------------------------- */

function VectorArrow({
  box,
  x1,
  y1,
  x2,
  y2,
  color,
  width = 3,
  dashed = false,
}: {
  box: GraphBox;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  width?: number;
  dashed?: boolean;
}) {
  return (
    <Arrow
      x1={gx(box, x1)}
      y1={gy(box, y1)}
      x2={gx(box, x2)}
      y2={gy(box, y2)}
      color={color}
      width={width}
      dashed={dashed}
      head={10}
    />
  );
}

function VectorsDiagram({ spec }: { spec: Extract<Spec, { kind: "vectors" }> }) {
  const box = makeBox(-5, 5, -3.6, 3.6);
  const xTicks = [-4, -2, 2, 4];
  const yTicks = [-2, 2];
  const { mode } = spec;
  const u = spec.u ?? [3, 1.2];
  const v = spec.v ?? [1.2, 2.2];
  const axes = (
    <>
      <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} fill={C.cream} stroke={C.line} strokeWidth={1.5} />
      {xTicks.map((value) => (
        <g key={`x-${value}`}>
          <line x1={gx(box, value)} y1={box.top} x2={gx(box, value)} y2={box.bottom} stroke={C.line} strokeDasharray="2 5" />
          <T x={gx(box, value)} y={box.bottom + 14} size={11} weight={600} fill={C.muted}>{value}</T>
        </g>
      ))}
      {yTicks.map((value) => (
        <g key={`y-${value}`}>
          <line x1={box.left} y1={gy(box, value)} x2={box.right} y2={gy(box, value)} stroke={C.line} strokeDasharray="2 5" />
          <T x={box.left - 10} y={gy(box, value)} size={11} weight={600} fill={C.muted} anchor="end">{value}</T>
        </g>
      ))}
      <line x1={box.left} y1={gy(box, 0)} x2={box.right} y2={gy(box, 0)} stroke={C.ink} strokeWidth={2} />
      <line x1={gx(box, 0)} y1={box.top} x2={gx(box, 0)} y2={box.bottom} stroke={C.ink} strokeWidth={2} />
    </>
  );
  if (mode === "distance" || mode === "midpoint") {
    const A: [number, number] = [-3, -1.4];
    const B: [number, number] = [2.5, 1.6];
    const M: [number, number] = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    return (
      <g>
        {axes}
        <Segment box={box} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} color={C.cobalt} width={2.8} />
        <Segment box={box} x1={A[0]} y1={A[1]} x2={B[0]} y2={A[1]} color={C.coral} width={2} dashed />
        <Segment box={box} x1={B[0]} y1={A[1]} x2={B[0]} y2={B[1]} color={C.coral} width={2} dashed />
        <Dot x={gx(box, A[0])} y={gy(box, A[1])} color={C.cobalt} r={5.5} />
        <Dot x={gx(box, B[0])} y={gy(box, B[1])} color={C.cobalt} r={5.5} />
        <T x={gx(box, A[0]) - 12} y={gy(box, A[1]) - 12} size={14} weight={800} italic>A</T>
        <T x={gx(box, B[0]) + 12} y={gy(box, B[1]) - 12} size={14} weight={800} italic>B</T>
        <T x={gx(box, (A[0] + B[0]) / 2)} y={gy(box, A[1]) + 16} size={12} weight={800} fill={C.coralDeep}>Δx = {fmt(B[0] - A[0], 1)}</T>
        <T x={gx(box, B[0]) + 12} y={gy(box, (A[1] + B[1]) / 2)} size={12} weight={800} fill={C.coralDeep} anchor="start">Δy = {fmt(B[1] - A[1], 1)}</T>
        {mode === "midpoint" ? (
          <>
            <Dot x={gx(box, M[0])} y={gy(box, M[1])} color={C.mintDeep} r={6} />
            <T x={gx(box, M[0]) + 10} y={gy(box, M[1]) + 16} size={13} weight={800} fill={C.mintDeep} anchor="start">M (sredina)</T>
          </>
        ) : null}
        <T x={box.left + 14} y={box.top + 16} size={13} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
          {mode === "midpoint" ? "sredina duži: M = ((x₁+x₂)/2, (y₁+y₂)/2)" : "rastojanje: d = √((x₂−x₁)² + (y₂−y₁)²)"}
        </T>
      </g>
    );
  }
  const sum: [number, number] = [u[0] + v[0], u[1] + v[1]];
  const dot = u[0] * v[0] + u[1] * v[1];
  const lenU = Math.hypot(u[0], u[1]);
  const lenV = Math.hypot(v[0], v[1]);
  const angleU = (Math.atan2(u[1], u[0]) * 180) / Math.PI;
  const angleV = (Math.atan2(v[1], v[0]) * 180) / Math.PI;
  const k = dot / (lenU * lenU);
  const proj: [number, number] = [u[0] * k, u[1] * k];
  return (
    <g>
      {axes}
      {mode === "sum" ? (
        <>
          <Segment box={box} x1={u[0]} y1={u[1]} x2={sum[0]} y2={sum[1]} color={C.muted} width={1.8} dashed />
          <Segment box={box} x1={v[0]} y1={v[1]} x2={sum[0]} y2={sum[1]} color={C.muted} width={1.8} dashed />
          <VectorArrow box={box} x1={0} y1={0} x2={u[0]} y2={u[1]} color={C.cobalt} />
          <VectorArrow box={box} x1={0} y1={0} x2={v[0]} y2={v[1]} color={C.coralDeep} />
          <VectorArrow box={box} x1={0} y1={0} x2={sum[0]} y2={sum[1]} color={C.mintDeep} />
          <T x={gx(box, u[0]) + 10} y={gy(box, u[1]) + 12} size={15} weight={800} italic fill={C.cobaltDeep} anchor="start">u</T>
          <T x={gx(box, v[0]) - 10} y={gy(box, v[1]) - 4} size={15} weight={800} italic fill={C.coralDeep} anchor="end">v</T>
          <T x={gx(box, sum[0]) + 10} y={gy(box, sum[1]) - 10} size={15} weight={800} italic fill={C.mintDeep} anchor="start">u + v</T>
          <T x={box.left + 14} y={box.top + 16} size={13} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
            pravilo paralelograma: u + v
          </T>
        </>
      ) : (
        <>
          <Segment box={box} x1={v[0]} y1={v[1]} x2={proj[0]} y2={proj[1]} color={C.muted} width={2} dashed />
          <Segment box={box} x1={0} y1={0} x2={proj[0]} y2={proj[1]} color={C.muted} width={4} />
          <VectorArrow box={box} x1={0} y1={0} x2={u[0]} y2={u[1]} color={C.cobalt} />
          <VectorArrow box={box} x1={0} y1={0} x2={v[0]} y2={v[1]} color={C.coralDeep} />
          <AngleArc cx={gx(box, 0)} cy={gy(box, 0)} r={34} startDeg={angleV} endDeg={angleU} color={C.mintDeep} width={2.4} fill={C.mintSoft} />
          <T x={gx(box, 0.85)} y={gy(box, 0.6)} size={15} weight={800} italic fill={C.mintDeep}>θ</T>
          <T x={gx(box, u[0]) + 10} y={gy(box, u[1]) + 12} size={15} weight={800} italic fill={C.cobaltDeep} anchor="start">u</T>
          <T x={gx(box, v[0]) - 10} y={gy(box, v[1]) - 4} size={15} weight={800} italic fill={C.coralDeep} anchor="end">v</T>
          <T x={gx(box, proj[0])} y={gy(box, proj[1]) + 18} size={12} weight={700} fill={C.muted}>projekcija</T>
          <T x={box.left + 14} y={box.top + 16} size={13} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
            u · v = |u||v| cos θ = {fmt(dot, 2)}
          </T>
          <T x={box.right - 12} y={box.top + 16} size={11.5} weight={700} fill={C.muted} anchor="end">
            |u| = {fmt(lenU, 2)} · |v| = {fmt(lenV, 2)}
          </T>
        </>
      )}
    </g>
  );
}

/* ----------------------------- Analytic graph ----------------------------- */

function AnalyticGraph({ spec }: { spec: Extract<Spec, { kind: "analytic-graph" }> }) {
  const box = makeBox(-6, 6, -4.8, 4.8);
  const xTicks = [-4, -2, 2, 4];
  const yTicks = [-4, -2, 2, 4];
  const r = 4;
  const clipId = "analytic-clip-local";
  const line =
    spec.mode === "secant"
      ? { x1: -6, y1: 0.6 * -6 + 1, x2: 6, y2: 0.6 * 6 + 1, label: "y = 0,6x + 1" }
      : spec.mode === "tangent"
        ? { x1: 4, y1: -4.8, x2: 4, y2: 4.8, label: "x = 4 (tangenta)" }
        : spec.mode === "external"
          ? { x1: 5, y1: -4.8, x2: 5, y2: 4.8, label: "x = 5 (van kruga)" }
          : null;
  const secantPoints: Array<[number, number]> = [
    [2.912, 2.747],
    [-3.792, -1.275],
  ];
  return (
    <g>
      <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} fill={C.cream} stroke={C.line} strokeWidth={1.5} />
      {xTicks.map((value) => (
        <g key={`x-${value}`}>
          <line x1={gx(box, value)} y1={box.top} x2={gx(box, value)} y2={box.bottom} stroke={C.line} strokeDasharray="2 5" />
          <T x={gx(box, value)} y={box.bottom + 14} size={11} weight={600} fill={C.muted}>{value}</T>
        </g>
      ))}
      {yTicks.map((value) => (
        <g key={`y-${value}`}>
          <line x1={box.left} y1={gy(box, value)} x2={box.right} y2={gy(box, value)} stroke={C.line} strokeDasharray="2 5" />
          <T x={box.left - 10} y={gy(box, value)} size={11} weight={600} fill={C.muted} anchor="end">{value}</T>
        </g>
      ))}
      <line x1={box.left} y1={gy(box, 0)} x2={box.right} y2={gy(box, 0)} stroke={C.ink} strokeWidth={2} />
      <line x1={gx(box, 0)} y1={box.top} x2={gx(box, 0)} y2={box.bottom} stroke={C.ink} strokeWidth={2} />
      <T x={box.right - 10} y={gy(box, 0) - 14} size={13} weight={700} anchor="end" italic>x</T>
      <T x={gx(box, 0) + 12} y={box.top + 12} size={13} weight={700} anchor="start" italic>y</T>
      <clipPath id={clipId}>
        <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <circle cx={gx(box, 0)} cy={gy(box, 0)} r={Math.abs(gx(box, r) - gx(box, 0))} fill={C.cobaltSoft} fillOpacity={0.45} stroke={C.cobalt} strokeWidth={3} />
        {line ? <line x1={gx(box, line.x1)} y1={gy(box, line.y1)} x2={gx(box, line.x2)} y2={gy(box, line.y2)} stroke={C.coralDeep} strokeWidth={3} /> : null}
      </g>
      <Dot x={gx(box, 0)} y={gy(box, 0)} color={C.ink} r={4.5} />
      <T x={gx(box, 0) - 12} y={gy(box, 0) + 16} size={14} weight={800} italic>O</T>
      <line x1={gx(box, 0)} y1={gy(box, 0)} x2={gx(box, r * Math.cos(Math.PI / 4))} y2={gy(box, r * Math.sin(Math.PI / 4))} stroke={C.coralDeep} strokeWidth={2.2} />
      <T x={gx(box, 1.65)} y={gy(box, 1.95)} size={14} weight={800} italic fill={C.coralDeep}>r = 4</T>
      {spec.mode === "circle" ? (
        <T x={box.left + 14} y={box.top + 16} size={13} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
          x² + y² = r² = 16
        </T>
      ) : null}
      {spec.mode === "secant" && line ? (
        <>
          {secantPoints.map((point, idx) => (
            <Dot key={idx} x={gx(box, point[0])} y={gy(box, point[1])} color={C.coralDeep} r={5.5} />
          ))}
          <T x={gx(box, -5.7)} y={gy(box, 0.6 * -5.7 + 1) - 14} size={12} weight={800} fill={C.coralDeep} anchor="start">{line.label}</T>
          <T x={box.left + 14} y={box.top + 16} size={12.5} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
            d &lt; r → sečica (2 zajedničke tačke)
          </T>
        </>
      ) : null}
      {spec.mode === "tangent" && line ? (
        <>
          <Dot x={gx(box, 4)} y={gy(box, 0)} color={C.coralDeep} r={5.5} />
          <T x={gx(box, 3.6)} y={gy(box, 0) - 18} size={12} weight={800} fill={C.coralDeep}>T(4, 0)</T>
          <T x={box.left + 14} y={box.top + 16} size={12.5} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
            d = r → tangenta (1 zajednička tačka)
          </T>
        </>
      ) : null}
      {spec.mode === "external" && line ? (
        <>
          <T x={gx(box, 5) - 10} y={box.top + 46} size={12} weight={800} fill={C.coralDeep} anchor="end">{line.label}</T>
          <T x={box.left + 14} y={box.top + 16} size={12.5} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
            d &gt; r → prava ne seče krug
          </T>
        </>
      ) : null}
    </g>
  );
}

/* ---------------------------------- Conic --------------------------------- */

function ConicFigure({ spec }: { spec: Extract<Spec, { kind: "conic" }> }) {
  const { shape } = spec;
  if (shape === "circle") {
    const box = makeBox(-4.6, 4.6, -3.4, 3.4);
    const r = 2.5;
    return (
      <g>
        <GraphAxes box={box} xTicks={[-4, -2, 0, 2, 4]} yTicks={[-3, -2, -1, 0, 1, 2, 3]} xLabel="x" yLabel="y" />
        <circle cx={gx(box, 0)} cy={gy(box, 0)} r={Math.abs(gx(box, r) - gx(box, 0))} fill={C.cobaltSoft} fillOpacity={0.45} stroke={C.cobalt} strokeWidth={3.2} />
        <line x1={gx(box, 0)} y1={gy(box, 0)} x2={gx(box, r * Math.cos(0.7))} y2={gy(box, r * Math.sin(0.7))} stroke={C.coralDeep} strokeWidth={2.4} />
        <Dot x={gx(box, 0)} y={gy(box, 0)} r={4.5} />
        <T x={gx(box, 0) - 12} y={gy(box, 0) + 16} size={14} weight={800} italic>O</T>
        <T x={gx(box, 1.8)} y={gy(box, 1.5) - 12} size={14} weight={800} italic fill={C.coralDeep}>r</T>
      </g>
    );
  }
  if (shape === "ellipse") {
    const box = makeBox(-4.6, 4.6, -3.4, 3.4);
    const a = 3.2;
    const b = 2;
    const c = Math.sqrt(a * a - b * b);
    return (
      <g>
        <GraphAxes box={box} xTicks={[-4, -2, 0, 2, 4]} yTicks={[-3, -2, -1, 0, 1, 2, 3]} xLabel="x" yLabel="y" />
        <ellipse cx={gx(box, 0)} cy={gy(box, 0)} rx={gx(box, a) - gx(box, 0)} ry={gy(box, 0) - gy(box, b)} fill={C.cobaltSoft} fillOpacity={0.45} stroke={C.cobalt} strokeWidth={3.2} />
        <line x1={gx(box, 0)} y1={gy(box, 0)} x2={gx(box, a)} y2={gy(box, 0)} stroke={C.coralDeep} strokeWidth={2.2} />
        <line x1={gx(box, 0)} y1={gy(box, 0)} x2={gx(box, 0)} y2={gy(box, b)} stroke={C.mintDeep} strokeWidth={2.2} />
        <Dot x={gx(box, c)} y={gy(box, 0)} color={C.coralDeep} r={5} />
        <Dot x={gx(box, -c)} y={gy(box, 0)} color={C.coralDeep} r={5} />
        <Dot x={gx(box, 0)} y={gy(box, 0)} r={4.5} />
        <T x={gx(box, a / 2)} y={gy(box, 0) + 16} size={13} weight={800} italic fill={C.coralDeep}>a</T>
        <T x={gx(box, 0) - 12} y={gy(box, b / 2)} size={13} weight={800} italic fill={C.mintDeep} anchor="end">b</T>
        <T x={gx(box, c) - 4} y={gy(box, 0) - 16} size={12} weight={800} fill={C.coralDeep}>F₁</T>
        <T x={gx(box, -c) + 4} y={gy(box, 0) - 16} size={12} weight={800} fill={C.coralDeep}>F₂</T>
      </g>
    );
  }
  if (shape === "hyperbola") {
    const box = makeBox(-5, 5, -4, 4);
    const a = 2;
    const b = 1.5;
    const c = Math.sqrt(a * a + b * b);
    const branch = (sign: number) => {
      const pts: Array<[number, number]> = [];
      for (let t = -1.55; t <= 1.55; t += 0.05) {
        pts.push([sign * a * Math.cosh(t), b * Math.sinh(t)]);
      }
      return polylinePath(pts, box);
    };
    const clipId = "hyperbola-clip-local";
    return (
      <g>
        <GraphAxes box={box} xTicks={[-4, -2, 0, 2, 4]} yTicks={[-3, -2, -1, 0, 1, 2, 3]} xLabel="x" yLabel="y" />
        <clipPath id={clipId}>
          <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          <line x1={gx(box, -4.8)} y1={gy(box, (-b / a) * -4.8)} x2={gx(box, 4.8)} y2={gy(box, (-b / a) * 4.8)} stroke={C.muted} strokeWidth={1.8} strokeDasharray="7 6" />
          <line x1={gx(box, -4.8)} y1={gy(box, (b / a) * -4.8)} x2={gx(box, 4.8)} y2={gy(box, (b / a) * 4.8)} stroke={C.muted} strokeWidth={1.8} strokeDasharray="7 6" />
          <path d={branch(1)} fill="none" stroke={C.cobalt} strokeWidth={3.6} strokeLinecap="round" />
          <path d={branch(-1)} fill="none" stroke={C.cobalt} strokeWidth={3.6} strokeLinecap="round" />
        </g>
        <Dot x={gx(box, a)} y={gy(box, 0)} color={C.coralDeep} r={5} />
        <Dot x={gx(box, -a)} y={gy(box, 0)} color={C.coralDeep} r={5} />
        <Dot x={gx(box, c)} y={gy(box, 0)} color={C.mintDeep} r={4.5} />
        <Dot x={gx(box, -c)} y={gy(box, 0)} color={C.mintDeep} r={4.5} />
        <T x={gx(box, a) + 2} y={gy(box, 0) + 20} size={13} weight={800} italic fill={C.coralDeep}>a</T>
        <T x={gx(box, -a) - 2} y={gy(box, 0) + 20} size={13} weight={800} italic fill={C.coralDeep}>−a</T>
        <T x={gx(box, c) + 2} y={gy(box, 0) - 18} size={12} weight={800} fill={C.mintDeep}>F₁</T>
        <T x={gx(box, -c) - 2} y={gy(box, 0) - 18} size={12} weight={800} fill={C.mintDeep}>F₂</T>
      </g>
    );
  }
  // parabola y² = 2px, p = 2 -> y² = 4x, focus (1, 0), directrix x = -1
  const box = makeBox(-2.4, 5.4, -4.6, 4.6);
  const pts: Array<[number, number]> = [];
  for (let y = -4.3; y <= 4.3; y += 0.12) pts.push([(y * y) / 4, y]);
  const clipId = "parabola-clip-local";
  return (
    <g>
      <GraphAxes box={box} xTicks={[-2, -1, 0, 1, 2, 3, 4, 5]} yTicks={[-4, -2, 0, 2, 4]} xLabel="x" yLabel="y" />
      <clipPath id={clipId}>
        <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <line x1={gx(box, -1)} y1={box.top} x2={gx(box, -1)} y2={box.bottom} stroke={C.coralDeep} strokeWidth={2.2} strokeDasharray="7 6" />
        <path d={polylinePath(pts, box)} fill="none" stroke={C.cobalt} strokeWidth={3.8} strokeLinecap="round" />
      </g>
      <Dot x={gx(box, 1)} y={gy(box, 0)} color={C.mintDeep} r={5.5} />
      <Dot x={gx(box, 0)} y={gy(box, 0)} color={C.coralDeep} r={5} />
      <T x={gx(box, 1)} y={gy(box, 0) - 18} size={12} weight={800} fill={C.mintDeep}>F(1, 0)</T>
      <T x={gx(box, -1) - 8} y={box.top + 36} size={12} weight={800} fill={C.coralDeep} anchor="end">x = −1</T>
      <T x={gx(box, 0) - 10} y={gy(box, 0) + 18} size={12} weight={800} fill={C.coralDeep} anchor="end">O</T>
    </g>
  );
}

/* ------------------------------ Complex plane ----------------------------- */

function ComplexPlane({ spec }: { spec: Extract<Spec, { kind: "complex-plane" }> }) {
  const box = makeBox(-4.5, 4.5, -2.6, 2.6);
  const xTicks = [-4, -3, -2, -1, 1, 2, 3, 4];
  const yTicks = [-2, -1, 1, 2];
  const axes = (
    <>
      <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} fill={C.cream} stroke={C.line} strokeWidth={1.5} />
      {xTicks.map((value) => (
        <g key={`x-${value}`}>
          <line x1={gx(box, value)} y1={box.top} x2={gx(box, value)} y2={box.bottom} stroke={C.line} strokeDasharray="2 5" />
          <T x={gx(box, value)} y={box.bottom + 14} size={10.5} weight={600} fill={C.muted}>{value}</T>
        </g>
      ))}
      {yTicks.map((value) => (
        <g key={`y-${value}`}>
          <line x1={box.left} y1={gy(box, value)} x2={box.right} y2={gy(box, value)} stroke={C.line} strokeDasharray="2 5" />
          <T x={box.left - 10} y={gy(box, value)} size={10.5} weight={600} fill={C.muted} anchor="end">{value}</T>
        </g>
      ))}
      <line x1={box.left} y1={gy(box, 0)} x2={box.right} y2={gy(box, 0)} stroke={C.ink} strokeWidth={2} />
      <line x1={gx(box, 0)} y1={box.top} x2={gx(box, 0)} y2={box.bottom} stroke={C.ink} strokeWidth={2} />
      <T x={box.right - 8} y={gy(box, 0) - 14} size={13} weight={800} anchor="end" italic fill={C.cobaltDeep}>Re</T>
      <T x={gx(box, 0) + 12} y={box.top + 12} size={13} weight={800} anchor="start" italic fill={C.coralDeep}>Im</T>
    </>
  );
  if (spec.variant === "add") {
    const z1: [number, number] = [2, 0.8];
    const z2: [number, number] = [0.8, 1.2];
    const sum: [number, number] = [z1[0] + z2[0], z1[1] + z2[1]];
    return (
      <g>
        {axes}
        <Segment box={box} x1={z1[0]} y1={z1[1]} x2={sum[0]} y2={sum[1]} color={C.muted} width={1.8} dashed />
        <Segment box={box} x1={z2[0]} y1={z2[1]} x2={sum[0]} y2={sum[1]} color={C.muted} width={1.8} dashed />
        <VectorArrow box={box} x1={0} y1={0} x2={z1[0]} y2={z1[1]} color={C.cobalt} />
        <VectorArrow box={box} x1={0} y1={0} x2={z2[0]} y2={z2[1]} color={C.coralDeep} />
        <VectorArrow box={box} x1={0} y1={0} x2={sum[0]} y2={sum[1]} color={C.mintDeep} />
        <T x={gx(box, z1[0]) + 8} y={gy(box, z1[1]) + 14} size={14} weight={800} italic fill={C.cobaltDeep} anchor="start">z₁</T>
        <T x={gx(box, z2[0]) - 10} y={gy(box, z2[1]) - 10} size={14} weight={800} italic fill={C.coralDeep} anchor="end">z₂</T>
        <T x={gx(box, sum[0]) + 8} y={gy(box, sum[1]) - 10} size={14} weight={800} italic fill={C.mintDeep} anchor="start">z₁ + z₂</T>
        <T x={box.left + 14} y={box.top + 16} size={13} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
          sabiranje: (a + bi) + (c + di) = (a + c) + (b + d)i
        </T>
      </g>
    );
  }
  if (spec.variant === "roots") {
    const n = clamp(Math.round(spec.n ?? 4), 3, 8);
    const radius = 2.1;
    const pts = Array.from({ length: n }, (_, k) => polar(gx(box, 0), gy(box, 0), Math.abs(gx(box, radius) - gx(box, 0)), (360 * k) / n));
    return (
      <g>
        {axes}
        <circle cx={gx(box, 0)} cy={gy(box, 0)} r={Math.abs(gx(box, radius) - gx(box, 0))} fill={C.cobaltSoft} fillOpacity={0.4} stroke={C.cobalt} strokeWidth={2.8} />
        <line x1={gx(box, 0)} y1={gy(box, 0)} x2={pts[0][0]} y2={pts[0][1]} stroke={C.coralDeep} strokeWidth={2.2} />
        <polygon points={pts.map((p) => `${p[0]},${p[1]}`).join(" ")} fill="none" stroke={C.muted} strokeWidth={1.8} strokeDasharray="5 4" />
        {pts.map((point, index) => (
          <g key={index}>
            <Dot x={point[0]} y={point[1]} color={C.coralDeep} r={5.5} />
            <T x={point[0] + (point[0] >= gx(box, 0) ? 12 : -12)} y={point[1] - 14} size={12} weight={800} fill={C.coralDeep} anchor={point[0] >= gx(box, 0) ? "start" : "end"}>
              w{index === 0 ? "₀" : index === 1 ? "₁" : index === 2 ? "₂" : index === 3 ? "₃" : String(index)}
            </T>
          </g>
        ))}
        <T x={box.left + 14} y={box.top + 16} size={13} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
          n-ti koreni — temena pravilnog {n}-ugla
        </T>
        <T x={box.right - 12} y={box.top + 16} size={11.5} weight={700} fill={C.muted} anchor="end">
          ugao između susednih korena: 2π/{n} = {fmt(360 / n, 1)}°
        </T>
      </g>
    );
  }
  const z: [number, number] = [3, 1.5];
  const arg = (Math.atan2(z[1], z[0]) * 180) / Math.PI;
  const mod = Math.hypot(z[0], z[1]);
  return (
    <g>
      {axes}
      <Segment box={box} x1={z[0]} y1={z[1]} x2={z[0]} y2={0} color={C.muted} width={1.8} dashed />
      <Segment box={box} x1={z[0]} y1={z[1]} x2={0} y2={z[1]} color={C.muted} width={1.8} dashed />
      <VectorArrow box={box} x1={0} y1={0} x2={z[0]} y2={z[1]} color={C.cobalt} />
      <AngleArc cx={gx(box, 0)} cy={gy(box, 0)} r={34} startDeg={0} endDeg={arg} color={C.mintDeep} width={2.4} fill={C.mintSoft} />
      <Dot x={gx(box, z[0])} y={gy(box, z[1])} color={C.cobalt} r={5.5} />
      <T x={gx(box, z[0]) + 12} y={gy(box, z[1]) - 12} size={14} weight={800} italic fill={C.cobaltDeep} anchor="start">z = a + bi</T>
      <T x={gx(box, z[0] / 2)} y={gy(box, z[1]) + 16} size={13} weight={800} fill={C.coralDeep}>|z| = {fmt(mod, 2)}</T>
      <T x={gx(box, 0.92)} y={gy(box, 0) - 12} size={16} weight={800} italic fill={C.mintDeep}>φ</T>
      <T x={gx(box, z[0] / 2)} y={gy(box, 0) + 16} size={12} weight={700} fill={C.muted}>a</T>
      <T x={gx(box, 0) - 12} y={gy(box, z[1] / 2)} size={12} weight={700} fill={C.muted} anchor="end">b</T>
      <T x={box.left + 14} y={box.top + 16} size={13} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
        z = |z|(cos φ + i sin φ)
      </T>
    </g>
  );
}

/* ----------------------------- Derivative graph --------------------------- */

function DerivativeGraph({ spec }: { spec: Extract<Spec, { kind: "derivative-graph" }> }) {
  const { variant } = spec;
  if (variant === "limit-hole") {
    const box = makeBox(-2.6, 3.6, -1.4, 4.8);
    const line = curvePoints((x) => x + 1, -2.6, 3.6, 40);
    const clipId = "hole-clip-local";
    return (
      <g>
        <GraphAxes box={box} xTicks={[-2, -1, 0, 1, 2, 3]} yTicks={[-1, 0, 1, 2, 3, 4]} xLabel="x" yLabel="y" />
        <clipPath id={clipId}>
          <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          <path d={polylinePath(line, box)} fill="none" stroke={C.cobalt} strokeWidth={3.6} strokeLinecap="round" />
        </g>
        <circle cx={gx(box, 1)} cy={gy(box, 2)} r={7} fill={C.cream} stroke={C.coralDeep} strokeWidth={3} />
        <T x={gx(box, 1) + 14} y={gy(box, 2) - 18} size={13} weight={800} fill={C.coralDeep} anchor="start">rupa (1, 2)</T>
        <T x={box.left + 14} y={box.top + 16} size={12.5} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
          lim(x→1) (x² − 1)/(x − 1) = 2
        </T>
        <T x={box.right - 12} y={box.bottom - 14} size={11.5} weight={700} fill={C.muted} anchor="end">
          vrednost u x = 1 nije definisana, granična vrednost jeste
        </T>
      </g>
    );
  }
  if (variant === "asymptote") {
    const box = makeBox(-2.6, 4.4, -2.6, 6.6);
    const leftPts = curvePoints((x) => 1 / (x - 1) + 2, -2.6, 0.94, 80).filter(([, y]) => Number.isFinite(y));
    const rightPts = curvePoints((x) => 1 / (x - 1) + 2, 1.06, 4.4, 80).filter(([, y]) => Number.isFinite(y));
    const clipId = "asym-clip-local";
    return (
      <g>
        <GraphAxes box={box} xTicks={[-2, -1, 0, 1, 2, 3, 4]} yTicks={[-2, 0, 2, 4, 6]} xLabel="x" yLabel="y" />
        <clipPath id={clipId}>
          <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          <line x1={gx(box, 1)} y1={box.top} x2={gx(box, 1)} y2={box.bottom} stroke={C.coralDeep} strokeWidth={2.4} strokeDasharray="7 6" />
          <line x1={box.left} y1={gy(box, 2)} x2={box.right} y2={gy(box, 2)} stroke={C.mintDeep} strokeWidth={2.4} strokeDasharray="7 6" />
          <path d={polylinePath(leftPts, box)} fill="none" stroke={C.cobalt} strokeWidth={3.6} strokeLinecap="round" />
          <path d={polylinePath(rightPts, box)} fill="none" stroke={C.cobalt} strokeWidth={3.6} strokeLinecap="round" />
        </g>
        <T x={gx(box, 1) + 10} y={box.top + 16} size={13} weight={800} fill={C.coralDeep} anchor="start">x = 1 (vertikalna)</T>
        <T x={box.right - 10} y={gy(box, 2) - 16} size={13} weight={800} fill={C.mintDeep} anchor="end">y = 2 (horizontalna)</T>
        <T x={box.left + 14} y={box.top + 16} size={12.5} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
          f(x) = 1/(x − 1) + 2
        </T>
      </g>
    );
  }
  if (variant === "integral") {
    const box = makeBox(-2.4, 2.9, -0.5, 4.3);
    const f = (x: number) => 0.3 * x * x + 1;
    const a = 0.4;
    const b = 2.2;
    const curve = curvePoints(f, -2.4, 2.9, 160);
    const areaPts = curvePoints(f, a, b, 80);
    const areaPath = [
      `M ${gx(box, a)} ${gy(box, 0)}`,
      `L ${gx(box, a)} ${gy(box, f(a))}`,
      ...areaPts.map(([x, y]) => `L ${gx(box, x)} ${gy(box, y)}`),
      `L ${gx(box, b)} ${gy(box, f(b))}`,
      `L ${gx(box, b)} ${gy(box, 0)} Z`,
    ].join(" ");
    const clipId = "integral-clip-local";
    return (
      <g>
        <GraphAxes box={box} xTicks={[-2, -1, 0, 1, 2]} yTicks={[0, 1, 2, 3, 4]} xLabel="x" yLabel="y" />
        <clipPath id={clipId}>
          <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          <path d={areaPath} fill={C.sun} opacity={0.72} />
          <path d={polylinePath(curve, box)} fill="none" stroke={C.cobalt} strokeWidth={3.6} strokeLinecap="round" />
        </g>
        <line x1={gx(box, a)} y1={gy(box, 0)} x2={gx(box, a)} y2={gy(box, f(a))} stroke={C.coralDeep} strokeWidth={2.2} strokeDasharray="5 4" />
        <line x1={gx(box, b)} y1={gy(box, 0)} x2={gx(box, b)} y2={gy(box, f(b))} stroke={C.coralDeep} strokeWidth={2.2} strokeDasharray="5 4" />
        <T x={gx(box, a)} y={gy(box, 0) + 16} size={13} weight={800} fill={C.coralDeep}>a</T>
        <T x={gx(box, b)} y={gy(box, 0) + 16} size={13} weight={800} fill={C.coralDeep}>b</T>
        <T x={gx(box, 1.3)} y={gy(box, 1.5)} size={16} weight={800} fill={C.coralDeep} font={DISPLAY}>P</T>
        <T x={box.left + 14} y={box.top + 16} size={13} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
          P = ∫ₐᵇ f(x) dx
        </T>
      </g>
    );
  }
  const f = (x: number) => (x * x * x) / 3 - x;
  const df = (x: number) => x * x - 1;
  const isTangent = variant === "tangent";
  const x0 = 1.65;
  const box = isTangent ? makeBox(-2.4, 3.2, -3.2, 4.4) : makeBox(-2.8, 2.8, -3.2, 3.2);
  const curve = curvePoints(f, box.xmin, box.xmax, 180);
  const clipId = isTangent ? "tangent-clip-local" : "extrema-clip-local";
  const xTicks = isTangent ? [-2, -1, 1, 2, 3] : [-2, -1, 1, 2];
  const yTicks = isTangent ? [-2, -1, 1, 2, 3, 4] : [-3, -2, -1, 1, 2, 3];
  return (
    <g>
      <GraphAxes box={box} xTicks={xTicks} yTicks={yTicks} xLabel="x" yLabel="y" />
      <clipPath id={clipId}>
        <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} rx={10} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <path d={polylinePath(curve, box)} fill="none" stroke={C.cobalt} strokeWidth={3.6} strokeLinecap="round" />
        {isTangent ? (
          <line
            x1={gx(box, box.xmin)}
            y1={gy(box, df(x0) * (box.xmin - x0) + f(x0))}
            x2={gx(box, box.xmax)}
            y2={gy(box, df(x0) * (box.xmax - x0) + f(x0))}
            stroke={C.coralDeep}
            strokeWidth={2.6}
          />
        ) : (
          <>
            <line x1={gx(box, -1.7)} y1={gy(box, 2 / 3)} x2={gx(box, -0.3)} y2={gy(box, 2 / 3)} stroke={C.coralDeep} strokeWidth={2.4} strokeDasharray="6 5" />
            <line x1={gx(box, 0.3)} y1={gy(box, -2 / 3)} x2={gx(box, 1.7)} y2={gy(box, -2 / 3)} stroke={C.coralDeep} strokeWidth={2.4} strokeDasharray="6 5" />
          </>
        )}
      </g>
      {isTangent ? (
        <>
          <Dot x={gx(box, x0)} y={gy(box, f(x0))} color={C.coralDeep} r={6} />
          <T x={gx(box, x0) + 10} y={gy(box, f(x0)) - 18} size={13} weight={800} fill={C.coralDeep} anchor="start">P(x₀, f(x₀))</T>
          <T x={gx(box, 2.5)} y={gy(box, 0.7)} size={13} weight={800} fill={C.coralDeep} anchor="start">tangenta</T>
          <T x={box.left + 14} y={box.top + 16} size={13} weight={800} fill={C.cobaltDeep} anchor="start" font={DISPLAY}>
            f′(x₀) = {fmt(df(x0), 2)}
          </T>
          <T x={box.right - 12} y={box.bottom - 14} size={11.5} weight={700} fill={C.muted} anchor="end">
            f(x) = x³/3 − x
          </T>
        </>
      ) : (
        <>
          <Dot x={gx(box, -1)} y={gy(box, 2 / 3)} color={C.coralDeep} r={6} />
          <Dot x={gx(box, 1)} y={gy(box, -2 / 3)} color={C.mintDeep} r={6} />
          <T x={gx(box, -1)} y={gy(box, 2 / 3) - 20} size={12} weight={800} fill={C.coralDeep}>lokalni maksimum</T>
          <T x={gx(box, 1)} y={gy(box, -2 / 3) + 22} size={12} weight={800} fill={C.mintDeep}>lokalni minimum</T>
          <T x={gx(box, -2.3)} y={gy(box, 2.7)} size={16} weight={800} fill={C.cobaltDeep}>+</T>
          <T x={gx(box, 0)} y={gy(box, 2.7)} size={16} weight={800} fill={C.coralDeep}>−</T>
          <T x={gx(box, 2.3)} y={gy(box, 2.7)} size={16} weight={800} fill={C.cobaltDeep}>+</T>
        </>
      )}
    </g>
  );
}

/* -------------------------------- Dispatcher ------------------------------- */

export function renderGraphDiagram(spec: Spec): ReactNode {
  switch (spec.kind) {
    case "linear-graph":
      return <LinearGraph spec={spec} />;
    case "quadratic-graph":
      return <QuadraticGraph spec={spec} />;
    case "function-graph":
      return <FunctionGraph spec={spec} />;
    case "transform-graph":
      return <TransformGraph />;
    case "unit-circle":
      return <UnitCircle variant={spec.variant} />;
    case "vectors":
      return <VectorsDiagram spec={spec} />;
    case "analytic-graph":
      return <AnalyticGraph spec={spec} />;
    case "conic":
      return <ConicFigure spec={spec} />;
    case "complex-plane":
      return <ComplexPlane spec={spec} />;
    case "derivative-graph":
      return <DerivativeGraph spec={spec} />;
    default:
      return null;
  }
}
