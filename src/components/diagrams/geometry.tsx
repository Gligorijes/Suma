import type { ReactNode } from "react";
import type { DiagramSpec, PlaneShapeName } from "@/lib/diagrams/types";
import {
  AngleArc,
  Arrow,
  C,
  CircleLabel,
  DISPLAY,
  Dot,
  MONO,
  RightAngleMark,
  T,
  TONES,
  clamp,
  niceTicks,
  polar,
} from "./shared";

type Spec = DiagramSpec;

function sgn(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
}

/* ------------------------------- Number line ------------------------------ */

function NumberLine({ spec }: { spec: Extract<Spec, { kind: "number-line" }> }) {
  const { min, max, points = [], intervals = [], step } = spec;
  const x1 = 46;
  const x2 = 554;
  const map = (value: number) => x1 + ((clamp(value, min, max) - min) / (max - min)) * (x2 - x1);
  const autoTicks = niceTicks(min, max, 8);
  const ticks =
    step && step > 0
      ? Array.from({ length: Math.round((max - min) / step) + 1 }, (_, i) => min + i * step)
      : autoTicks;
  const axisY = intervals.length > 0 ? 210 : 180;
  const laneBase = axisY - 54;

  return (
    <g>
      <line x1={x1 - 16} y1={axisY} x2={x2 + 16} y2={axisY} stroke={C.ink} strokeWidth={2.4} />
      <polygon points={`${x1 - 20},${axisY} ${x1 - 9},${axisY - 5} ${x1 - 9},${axisY + 5}`} fill={C.ink} />
      <polygon points={`${x2 + 20},${axisY} ${x2 + 9},${axisY - 5} ${x2 + 9},${axisY + 5}`} fill={C.ink} />
      {ticks.map((tick) => (
        <g key={tick}>
          <line x1={map(tick)} y1={axisY - 6} x2={map(tick)} y2={axisY + 6} stroke={C.ink} strokeWidth={1.8} />
          <T x={map(tick)} y={axisY + 21} size={12} weight={600} fill={C.muted}>
            {sgn(tick)}
          </T>
        </g>
      ))}
      {intervals.map((interval, idx) => {
        const laneY = laneBase - idx * 44;
        const tone = TONES[interval.tone ?? (idx % 2 === 0 ? "cobalt" : "coral")];
        const left = map(interval.from);
        const right = map(interval.to);
        const leftArrow = interval.arrowLeft ?? false;
        const rightArrow = interval.arrowRight ?? false;
        const startX = leftArrow ? Math.max(x1 - 8, left - 18) : left;
        const endX = rightArrow ? Math.min(x2 + 8, right + 18) : right;
        return (
          <g key={idx}>
            {interval.arrowLeft ? (
              <Arrow x1={left} y1={laneY} x2={startX} y2={laneY} color={tone.stroke} width={4} head={10} />
            ) : null}
            {interval.arrowRight ? (
              <Arrow x1={right} y1={laneY} x2={endX} y2={laneY} color={tone.stroke} width={4} head={10} />
            ) : null}
            {!interval.arrowLeft || !interval.arrowRight ? (
              <line
                x1={leftArrow ? left : left}
                y1={laneY}
                x2={right}
                y2={laneY}
                stroke={tone.stroke}
                strokeWidth={4.5}
                strokeLinecap="round"
              />
            ) : null}
            <Dot x={left} y={laneY} color={tone.stroke} r={6} open={Boolean(interval.fromOpen)} />
            <Dot x={right} y={laneY} color={tone.stroke} r={6} open={Boolean(interval.toOpen)} />
            <line
              x1={left}
              y1={laneY + 8}
              x2={left}
              y2={laneY + 20}
              stroke={tone.stroke}
              strokeWidth={1.5}
              strokeDasharray="2 4"
            />
            <line
              x1={right}
              y1={laneY + 8}
              x2={right}
              y2={laneY + 20}
              stroke={tone.stroke}
              strokeWidth={1.5}
              strokeDasharray="2 4"
            />
            {interval.label ? (
              <T
                x={(left + right) / 2}
                y={laneY - 19}
                size={14}
                weight={700}
                fill={tone.text}
              >
                {interval.label}
              </T>
            ) : null}
          </g>
        );
      })}
      {points.map((point, idx) => {
        const tone = TONES[point.tone ?? "ink"];
        const px = map(point.value);
        return (
          <g key={idx}>
            <circle
              cx={px}
              cy={axisY}
              r={6}
              fill={point.open ? C.cream : tone.stroke}
              stroke={tone.stroke}
              strokeWidth={2.5}
            />
            {point.label ? (
              <T x={px} y={axisY + 42} size={14} weight={700} fill={tone.text}>
                {point.label}
              </T>
            ) : null}
          </g>
        );
      })}
    </g>
  );
}

/* ---------------------------------- Venn ---------------------------------- */

function Venn({ spec, uid }: { spec: Extract<Spec, { kind: "venn" }>; uid: string }) {
  const labels = spec.labels;
  const regions = spec.regions ?? {};
  const shade = spec.shade;
  const three = labels.length === 3;

  if (!three) {
    const fillA =
      shade === "union" || shade === "a" || shade === "onlyA" ? C.cobaltSoft : shade === "intersection" ? C.cobaltSoft : C.cream;
    const fillB =
      shade === "union" || shade === "b" || shade === "onlyB" ? C.coralSoft : shade === "intersection" ? C.coralSoft : C.cream;
    return (
      <g>
        <clipPath id={`${uid}-venn-b`}>
          <circle cx={360} cy={172} r={102} />
        </clipPath>
        <circle cx={245} cy={172} r={102} fill={fillA} stroke={C.ink} strokeWidth={2.4} />
        <g opacity={shade === "intersection" ? 0.6 : 1}>
          <circle cx={360} cy={172} r={102} fill={fillB} stroke={C.ink} strokeWidth={2.4} />
        </g>
        {shade === "intersection" ? (
          <g clipPath={`url(#${uid}-venn-b)`}>
            <circle cx={245} cy={172} r={102} fill={C.sun} opacity={0.7} stroke="none" />
          </g>
        ) : null}
        <T x={198} y={62} size={19} weight={800} fill={C.cobaltDeep} font={DISPLAY}>
          {labels[0]}
        </T>
        <T x={412} y={62} size={19} weight={800} fill={C.coralDeep} font={DISPLAY}>
          {labels[1]}
        </T>
        {regions.onlyA ? <T x={194} y={172} size={15} weight={700}>{regions.onlyA}</T> : null}
        {regions.both ? <T x={302} y={172} size={15} weight={700}>{regions.both}</T> : null}
        {regions.onlyB ? <T x={412} y={172} size={15} weight={700}>{regions.onlyB}</T> : null}
        {regions.outside ? (
          <T x={74} y={292} size={13} weight={600} fill={C.muted} anchor="start">
            {regions.outside}
          </T>
        ) : null}
      </g>
    );
  }

  const fill = shade ? C.sunSoft : C.cream;
  return (
    <g>
      <circle cx={250} cy={150} r={82} fill={fill} opacity={shade ? 0.85 : 1} stroke={C.ink} strokeWidth={2.4} />
      <circle cx={350} cy={150} r={82} fill={fill} opacity={shade ? 0.85 : 1} stroke={C.ink} strokeWidth={2.4} />
      <circle cx={300} cy={232} r={82} fill={fill} opacity={shade ? 0.85 : 1} stroke={C.ink} strokeWidth={2.4} />
      <T x={184} y={66} size={19} weight={800} fill={C.cobaltDeep} font={DISPLAY}>
        {labels[0]}
      </T>
      <T x={420} y={66} size={19} weight={800} fill={C.coralDeep} font={DISPLAY}>
        {labels[1]}
      </T>
      <T x={300} y={318} size={19} weight={800} fill={C.mintDeep} font={DISPLAY}>
        {labels[2]}
      </T>
      {regions.onlyA ? <T x={198} y={120} size={14} weight={700}>{regions.onlyA}</T> : null}
      {regions.onlyB ? <T x={402} y={120} size={14} weight={700}>{regions.onlyB}</T> : null}
      {regions.onlyC ? <T x={300} y={286} size={14} weight={700}>{regions.onlyC}</T> : null}
      {regions.all ? <T x={300} y={182} size={14} weight={700}>{regions.all}</T> : null}
      {regions.aC ? <T x={246} y={208} size={13} weight={700}>{regions.aC}</T> : null}
      {regions.bC ? <T x={354} y={208} size={13} weight={700}>{regions.bC}</T> : null}
      {regions.both ? <T x={300} y={116} size={13} weight={700}>{regions.both}</T> : null}
      {regions.outside ? (
        <T x={64} y={292} size={13} weight={600} fill={C.muted} anchor="start">
          {regions.outside}
        </T>
      ) : null}
    </g>
  );
}

/* --------------------------------- Balance -------------------------------- */

function Balance({ spec }: { spec: Extract<Spec, { kind: "balance" }> }) {
  const pans = [
    { cx: 150, text: spec.left, fill: C.cobaltSoft, stroke: C.cobalt },
    { cx: 450, text: spec.right, fill: C.sunSoft, stroke: C.ink },
  ];
  return (
    <g>
      <rect x={288} y={132} width={24} height={150} rx={8} fill={C.paper} stroke={C.ink} strokeWidth={2.2} />
      <polygon points="300,268 252,306 348,306" fill={C.sun} stroke={C.ink} strokeWidth={2.4} />
      <line x1={115} y1={118} x2={485} y2={118} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
      <circle cx={300} cy={118} r={13} fill={C.cream} stroke={C.ink} strokeWidth={2.5} />
      <circle cx={300} cy={118} r={4} fill={C.ink} />
      {pans.map((pan) => (
        <g key={pan.cx}>
          <line x1={pan.cx} y1={118} x2={pan.cx} y2={196} stroke={C.ink} strokeWidth={2} />
          <path
            d={`M ${pan.cx - 96} 212 Q ${pan.cx} 182 ${pan.cx + 96} 212 L ${pan.cx + 78} 252 Q ${pan.cx} 270 ${pan.cx - 78} 252 Z`}
            fill={pan.fill}
            stroke={pan.stroke}
            strokeWidth={2.4}
          />
          <T x={pan.cx} y={226} size={20} weight={800} font={DISPLAY}>
            {pan.text}
          </T>
        </g>
      ))}
      <T x={300} y={58} size={14} weight={700} fill={C.muted}>
        leva strana = desna strana
      </T>
    </g>
  );
}

/* ------------------------------ Fraction bars ----------------------------- */

function FractionBars({ spec }: { spec: Extract<Spec, { kind: "fraction-bar" }> }) {
  const rows = spec.rows.slice(0, 3);
  return (
    <g>
      {rows.map((row, idx) => {
        const y = 76 + idx * (rows.length === 1 ? 0 : 86) - (rows.length === 3 ? 10 : 0);
        const parts = Math.max(1, Math.min(24, Math.round(row.parts)));
        const filled = clamp(Math.round(row.filled), 0, parts);
        const x0 = 142;
        const width = 408;
        const cell = width / parts;
        return (
          <g key={idx}>
            {row.label ? (
              <T x={124} y={y + 24} size={15} weight={700} anchor="end">
                {row.label}
              </T>
            ) : null}
            <rect x={x0} y={y} width={width} height={48} rx={8} fill={C.cream} stroke={C.ink} strokeWidth={2.2} />
            {Array.from({ length: filled }, (_, cellIndex) => (
              <rect
                key={cellIndex}
                x={x0 + cellIndex * cell + 1.2}
                y={y + 1.8}
                width={Math.max(0, cell - 2.4)}
                height={44.4}
                rx={4}
                fill={idx % 2 === 0 ? C.sun : C.cobaltSoft}
                stroke={C.ink}
                strokeWidth={1.2}
              />
            ))}
            {Array.from({ length: parts - 1 }, (_, cellIndex) => (
              <line
                key={cellIndex}
                x1={x0 + (cellIndex + 1) * cell}
                y1={y}
                x2={x0 + (cellIndex + 1) * cell}
                y2={y + 48}
                stroke={C.ink}
                strokeWidth={1.4}
              />
            ))}
            <T x={x0 + width} y={y + 66} size={12} weight={600} fill={C.muted} anchor="end">
              {filled}/{parts} obojeno
            </T>
          </g>
        );
      })}
    </g>
  );
}

/* ------------------------------- Basics grid ------------------------------ */

function Basics({ variant }: { variant: "lines" | "shapes" | "solids" }) {
  const cells = [
    { cx: 118, cy: 102 },
    { cx: 300, cy: 102 },
    { cx: 482, cy: 102 },
    { cx: 118, cy: 248 },
    { cx: 300, cy: 248 },
    { cx: 482, cy: 248 },
  ];
  const labels =
    variant === "lines"
      ? ["tačka", "duž", "prava", "poluprava", "kriva linija", "izlomljena linija"]
      : variant === "shapes"
        ? ["krug", "trougao", "kvadrat", "pravougaonik", "petougao", "romb"]
        : ["kocka", "kvadar", "valjak", "kupa", "lopta", "piramida"];

  return (
    <g>
      {cells.map((cell, index) => (
        <g key={labels[index]}>
          <rect
            x={cell.cx - 82}
            y={cell.cy - 66}
            width={164}
            height={136}
            rx={16}
            fill={C.cream}
            stroke={C.line}
            strokeWidth={1.8}
          />
          <T x={cell.cx} y={cell.cy + 54} size={13} weight={700} fill={C.muted}>
            {labels[index]}
          </T>
        </g>
      ))}
      {variant === "lines" ? (
        <>
          <Dot x={118} y={98} r={6} />
          <line x1={262} y1={98} x2={338} y2={98} stroke={C.cobalt} strokeWidth={4} strokeLinecap="round" />
          <Dot x={262} y={98} r={4.5} color={C.cobalt} />
          <Dot x={338} y={98} r={4.5} color={C.cobalt} />
          <Arrow x1={438} y1={98} x2={410} y2={98} color={C.ink} width={3} />
          <Arrow x1={526} y1={98} x2={554} y2={98} color={C.ink} width={3} />
          <line x1={410} y1={98} x2={554} y2={98} stroke={C.ink} strokeWidth={3} />
          <Dot x={94} y={246} r={6} color={C.coral} />
          <line x1={94} y1={246} x2={154} y2={246} stroke={C.coral} strokeWidth={3.5} strokeLinecap="round" />
          <Arrow x1={40} y1={246} x2={94} y2={246} color={C.coral} width={3.2} />
          <path d="M 262 262 C 286 214, 326 278, 348 232" fill="none" stroke={C.cobalt} strokeWidth={3.6} strokeLinecap="round" />
          <polyline
            points="440,248 462,220 486,262 512,228 532,252"
            fill="none"
            stroke={C.coral}
            strokeWidth={3.6}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </>
      ) : null}
      {variant === "shapes" ? (
        <>
          <circle cx={118} cy={98} r={34} fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={3} />
          <polygon points="300,58 342,130 258,130" fill={C.sunSoft} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
          <rect x={78} y={198} width={80} height={80} fill={C.coralSoft} stroke={C.coralDeep} strokeWidth={3} rx={2} />
          <rect x={256} y={68} width={88} height={68} fill={C.mintSoft} stroke={C.mint} strokeWidth={3} rx={3} />
          <polygon points="482,64 528,94 512,142 452,142 436,94" fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={3} strokeLinejoin="round" />
          <polygon points="482,216 526,250 482,284 438,250" fill={C.coralSoft} stroke={C.coralDeep} strokeWidth={3} strokeLinejoin="round" />
        </>
      ) : null}
      {variant === "solids" ? (
        <>
          <polygon points="86,70 140,70 140,122 86,122" fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={2.4} />
          <polygon points="86,70 104,52 158,52 140,70" fill={C.cream} stroke={C.cobalt} strokeWidth={2.4} />
          <polygon points="140,70 158,52 158,104 140,122" fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={2.4} />
          <polygon points="264,76 318,76 318,116 264,116" fill={C.sunSoft} stroke={C.ink} strokeWidth={2.4} />
          <polygon points="264,76 282,58 336,58 318,76" fill={C.cream} stroke={C.ink} strokeWidth={2.4} />
          <polygon points="318,76 336,58 336,98 318,116" fill={C.sunSoft} stroke={C.ink} strokeWidth={2.4} />
          <ellipse cx={482} cy={70} rx={38} ry={13} fill={C.cream} stroke={C.coralDeep} strokeWidth={2.4} />
          <path d="M 444 70 V 116 A 38 13 0 0 0 520 116 V 70" fill={C.coralSoft} stroke={C.coralDeep} strokeWidth={2.4} />
          <ellipse cx={100} cy={258} rx={38} ry={12} fill={C.cream} stroke={C.coralDeep} strokeWidth={2.4} />
          <line x1={100} y1={258} x2={100} y2={214} stroke={C.coralDeep} strokeWidth={2.4} />
          <line x1={100} y1={214} x2={62} y2={258} stroke={C.coralDeep} strokeWidth={2.4} />
          <line x1={100} y1={214} x2={138} y2={258} stroke={C.coralDeep} strokeWidth={2.4} />
          <path d="M 100 214 V 258 A 38 12 0 0 0 138 258" fill={C.coralSoft} stroke="none" opacity={0.65} />
          <ellipse cx={300} cy={262} rx={38} ry={12} fill={C.coralSoft} stroke={C.coralDeep} strokeWidth={2.4} />
          <circle cx={300} cy={228} r={38} fill={C.mintSoft} stroke={C.mint} strokeWidth={2.4} />
          <ellipse cx={300} cy={228} rx={38} ry={10} fill="none" stroke={C.mint} strokeWidth={1.6} strokeDasharray="4 4" />
          <polygon points="444,262 500,274 520,232 468,222" fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={2.2} />
          <line x1={482} y1={216} x2={464} y2={246} stroke={C.cobalt} strokeWidth={2.2} />
          <line x1={482} y1={216} x2={502} y2={258} stroke={C.cobalt} strokeWidth={2.2} />
          <line x1={482} y1={216} x2={484} y2={258} stroke={C.cobalt} strokeWidth={2.2} />
        </>
      ) : null}
    </g>
  );
}

/* ------------------------------ Plane shapes ------------------------------ */

function PlaneShape({ spec }: { spec: Extract<Spec, { kind: "plane-shape" }> }) {
  const shape: PlaneShapeName = spec.shape;
  const a = spec.a ?? "a";
  const b = spec.b ?? "b";
  const h = spec.h ?? "h";
  const r = spec.r ?? "r";
  const d = spec.d ?? "d";

  return (
    <g>
      {shape === "square" ? (
        <>
          <rect x={210} y={55} width={180} height={190} fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={3} rx={2} />
          <T x={300} y={270} size={17} weight={800} italic fill={C.cobaltDeep}>{a}</T>
          <T x={406} y={152} size={17} weight={800} italic fill={C.cobaltDeep} anchor="start">{a}</T>
        </>
      ) : null}
      {shape === "rectangle" ? (
        <>
          <rect x={170} y={72} width={260} height={166} fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={3} rx={2} />
          <T x={300} y={262} size={17} weight={800} italic fill={C.cobaltDeep}>{a}</T>
          <T x={446} y={155} size={17} weight={800} italic fill={C.cobaltDeep} anchor="start">{b}</T>
        </>
      ) : null}
      {shape === "triangle" ? (
        <>
          <polygon points="175,248 430,248 300,64" fill={C.coralSoft} stroke={C.coralDeep} strokeWidth={3} strokeLinejoin="round" />
          <line x1={300} y1={64} x2={300} y2={248} stroke={C.ink} strokeWidth={2} strokeDasharray="6 5" />
          <T x={300} y={274} size={17} weight={800} italic fill={C.coralDeep}>{a}</T>
          <T x={315} y={160} size={17} weight={800} italic anchor="start">{h}</T>
          <T x={375} y={170} size={16} weight={800} italic fill={C.muted}>{b}</T>
        </>
      ) : null}
      {shape === "parallelogram" ? (
        <>
          <polygon points="155,248 385,248 455,82 225,82" fill={C.mintSoft} stroke={C.mint} strokeWidth={3} strokeLinejoin="round" />
          <line x1={455} y1={82} x2={455} y2={248} stroke={C.ink} strokeWidth={2} strokeDasharray="6 5" />
          <T x={270} y={274} size={17} weight={800} italic fill={C.mintDeep}>{a}</T>
          <T x={470} y={168} size={17} weight={800} italic anchor="start">{h}</T>
          <T x={424} y={162} size={16} weight={800} italic fill={C.muted}>{b}</T>
        </>
      ) : null}
      {shape === "trapezoid" ? (
        <>
          <polygon points="140,250 460,250 392,86 208,86" fill={C.sunSoft} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
          <line x1={300} y1={86} x2={300} y2={250} stroke={C.ink} strokeWidth={2} strokeDasharray="6 5" />
          <T x={300} y={276} size={17} weight={800} italic>{a}</T>
          <T x={300} y={68} size={17} weight={800} italic>{b}</T>
          <T x={315} y={168} size={17} weight={800} italic anchor="start">{h}</T>
        </>
      ) : null}
      {shape === "rhombus" ? (
        <>
          <polygon points="300,54 464,168 300,278 136,168" fill={C.coralSoft} stroke={C.coralDeep} strokeWidth={3} strokeLinejoin="round" />
          <line x1={300} y1={54} x2={300} y2={278} stroke={C.ink} strokeWidth={1.8} strokeDasharray="6 5" />
          <line x1={136} y1={168} x2={464} y2={168} stroke={C.ink} strokeWidth={1.8} strokeDasharray="6 5" />
          <T x={398} y={240} size={17} weight={800} italic fill={C.coralDeep}>{a}</T>
        </>
      ) : null}
      {shape === "deltoid" ? (
        <>
          <polygon points="300,52 448,126 300,280 152,126" fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={3} strokeLinejoin="round" />
          <line x1={300} y1={52} x2={300} y2={280} stroke={C.ink} strokeWidth={1.8} strokeDasharray="6 5" />
          <line x1={152} y1={126} x2={448} y2={126} stroke={C.ink} strokeWidth={1.8} strokeDasharray="6 5" />
          <T x={378} y={94} size={16} weight={800} italic fill={C.cobaltDeep}>{a}</T>
          <T x={390} y={214} size={16} weight={800} italic fill={C.cobaltDeep}>{b}</T>
        </>
      ) : null}
      {shape === "circle" ? (
        <>
          <circle cx={300} cy={162} r={112} fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={3} />
          <line x1={300} y1={162} x2={382} y2={104} stroke={C.ink} strokeWidth={2.2} />
          <Dot x={300} y={162} color={C.ink} r={4} />
          <T x={286} y={178} size={15} weight={800} italic>O</T>
          <T x={354} y={124} size={17} weight={800} italic fill={C.cobaltDeep}>{r}</T>
          <line x1={188} y1={162} x2={412} y2={162} stroke={C.coralDeep} strokeWidth={2} strokeDasharray="6 5" />
          <T x={238} y={148} size={15} weight={800} italic fill={C.coralDeep}>{d}</T>
        </>
      ) : null}
      {shape === "quadrilateral" ? (
        <>
          <polygon points="150,244 430,266 474,96 226,68" fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={3} strokeLinejoin="round" />
          <CircleLabel cx={150} cy={244} r={13} label="A" />
          <CircleLabel cx={430} cy={266} r={13} label="B" />
          <CircleLabel cx={474} cy={96} r={13} label="C" />
          <CircleLabel cx={226} cy={68} r={13} label="D" />
        </>
      ) : null}
    </g>
  );
}

/* --------------------------------- Angles --------------------------------- */

function AngleFigure({
  cx,
  cy,
  length,
  degrees,
  label,
  tone = C.cobalt,
}: {
  cx: number;
  cy: number;
  length: number;
  degrees: number;
  label?: string;
  tone?: string;
}) {
  const [rx, ry] = [cx + length, cy];
  const [px, py] = polar(cx, cy, length, degrees);
  return (
    <g>
      <line x1={cx} y1={cy} x2={rx} y2={ry} stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={px} y2={py} stroke={tone} strokeWidth={2.6} strokeLinecap="round" />
      {degrees === 90 ? (
        <path d={`M ${cx} ${cy - 16} L ${cx + 16} ${cy - 16} L ${cx + 16} ${cy}`} fill="none" stroke={tone} strokeWidth={2.2} />
      ) : (
        <AngleArc cx={cx} cy={cy} r={26} startDeg={0} endDeg={degrees} color={tone} fill={TONES.sun?.fill} />
      )}
      {label ? (
        <T x={cx + 46} y={cy - 20} size={16} weight={800} italic fill={tone}>
          {label}
        </T>
      ) : null}
    </g>
  );
}

function Angles({ spec }: { spec: Extract<Spec, { kind: "angles" }> }) {
  const { variant } = spec;
  if (variant === "types") {
    const panels = [
      { cx: 82, cy: 140, deg: 48, length: 100, label: "oštar α < 90°", title: "α" },
      { cx: 358, cy: 140, deg: 90, length: 110, label: "prav α = 90°", title: "α" },
      { cx: 150, cy: 286, deg: 132, length: 92, label: "tup 90° < α < 180°", title: "β" },
      { cx: 440, cy: 286, deg: 180, length: 88, label: "opružen α = 180°", title: "γ" },
    ];
    return (
      <g>
        {panels.map((panel, idx) => (
          <g key={idx}>
            <rect
              x={idx % 2 === 0 ? 30 : 310}
              y={idx < 2 ? 22 : 192}
              width={260}
              height={140}
              rx={14}
              fill={C.cream}
              stroke={C.line}
              strokeWidth={1.8}
            />
            <AngleFigure cx={panel.cx} cy={panel.cy} length={panel.length} degrees={panel.deg} label={panel.title} />
            <T x={idx % 2 === 0 ? 160 : 440} y={idx < 2 ? 152 : 322} size={12} weight={700} fill={C.muted}>
              {panel.label}
            </T>
          </g>
        ))}
      </g>
    );
  }
  if (variant === "adjacent") {
    const vertex = { x: 300, y: 250 };
    const rayEnd = polar(vertex.x, vertex.y, 170, 68);
    return (
      <g>
        <line x1={110} y1={vertex.y} x2={vertex.x} y2={vertex.y} stroke={C.ink} strokeWidth={2.6} />
        <line x1={vertex.x} y1={vertex.y} x2={490} y2={vertex.y} stroke={C.ink} strokeWidth={2.6} />
        <line x1={vertex.x} y1={vertex.y} x2={rayEnd[0]} y2={rayEnd[1]} stroke={C.coral} strokeWidth={2.8} />
        <path d={`M 244 ${vertex.y - 32} A 62 62 0 0 1 ${vertex.x - 18} ${vertex.y - 62}`} fill="none" stroke={C.cobalt} strokeWidth={2.4} />
        <path d={`M ${vertex.x + 20} ${vertex.y - 62} A 66 66 0 0 1 360 ${vertex.y - 8}`} fill="none" stroke={C.coral} strokeWidth={2.4} />
        <Dot x={vertex.x} y={vertex.y} r={5} />
        <T x={vertex.x - 6} y={vertex.y + 20} size={14} weight={800} italic>O</T>
        <T x={192} y={192} size={22} weight={800} italic fill={C.cobaltDeep}>α</T>
        <T x={372} y={192} size={22} weight={800} italic fill={C.coralDeep}>β</T>
        <T x={520} y={vertex.y + 4} size={13} weight={700} fill={C.muted} anchor="start">a</T>
        <T x={90} y={vertex.y + 4} size={13} weight={700} fill={C.muted} anchor="end">a</T>
        <T x={462} y={96} size={13} weight={700} fill={C.coralDeep} anchor="start">zajednički krak</T>
      </g>
    );
  }
  if (variant === "vertical") {
    const cx = 300;
    const cy = 175;
    return (
      <g>
        <line x1={96} y1={192} x2={504} y2={158} stroke={C.ink} strokeWidth={2.8} />
        <line x1={156} y1={62} x2={444} y2={288} stroke={C.cobalt} strokeWidth={2.8} />
        <line x1={140} y1={92} x2={492} y2={62} stroke={C.coral} strokeWidth={2.8} />
        <circle cx={cx} cy={cy} r={5} fill={C.ink} />
        <T x={cx} y={cy - 44} size={22} weight={800} italic fill={C.sunSoft}>α</T>
        <T x={cx + 74} y={cy - 18} size={22} weight={800} italic fill={C.cobaltDeep}>β</T>
        <T x={cx} y={cy + 58} size={22} weight={800} italic fill={C.sunSoft}>α</T>
        <T x={cx - 76} y={cy + 10} size={22} weight={800} italic fill={C.cobaltDeep}>β</T>
        <T x={296} y={cy - 26} size={13} weight={700} fill={C.muted}>α = α</T>
        <T x={332} y={cy + 2} size={13} weight={700} fill={C.muted}>β = β</T>
      </g>
    );
  }
  // parallel + transversal
  const lineY1 = 112;
  const lineY2 = 232;
  const topX = 242;
  const botX = 366;
  return (
    <g>
      <Arrow x1={72} y1={lineY1} x2={74} y2={lineY1} color={C.ink} width={2.6} head={1} />
      <line x1={88} y1={lineY1} x2={532} y2={lineY1} stroke={C.ink} strokeWidth={3} />
      <line x1={88} y1={lineY2} x2={532} y2={lineY2} stroke={C.ink} strokeWidth={3} />
      <polygon points="520,112 506,106 506,118" fill={C.ink} />
      <polygon points="520,232 506,226 506,238" fill={C.ink} />
      <T x={556} y={lineY1} size={16} weight={800} italic anchor="end">a</T>
      <T x={556} y={lineY2} size={16} weight={800} italic anchor="end">b</T>
      <T x={540} y={(lineY1 + lineY2) / 2} size={13} weight={700} fill={C.muted} anchor="end">a ∥ b</T>
      <line x1={488} y1={70} x2={540} y2={70} stroke={C.coral} strokeWidth={2.6} />
      <line x1={488} y1={86} x2={540} y2={86} stroke={C.coral} strokeWidth={2.6} />
      <line x1={176} y1={48} x2={432} y2={296} stroke={C.coral} strokeWidth={2.8} />
      <Dot x={topX} y={lineY1} r={5} color={C.cobalt} />
      <Dot x={botX} y={lineY2} r={5} color={C.cobalt} />
      <path d={`M ${topX + 44} ${lineY1 - 30} A 52 52 0 0 1 ${topX + 58} ${lineY1 - 4}`} fill="none" stroke={C.cobalt} strokeWidth={2.4} />
      <path d={`M ${botX + 44} ${lineY2 - 30} A 52 52 0 0 1 ${botX + 58} ${lineY2 - 4}`} fill="none" stroke={C.cobalt} strokeWidth={2.4} />
      <path d={`M ${topX - 42} ${lineY1 - 32} A 52 52 0 0 0 ${topX - 64} ${lineY1 - 8}`} fill="none" stroke={C.mint} strokeWidth={2.4} />
      <path d={`M ${botX - 42} ${lineY2 - 32} A 52 52 0 0 0 ${botX - 64} ${lineY2 - 8}`} fill="none" stroke={C.mint} strokeWidth={2.4} />
      <T x={topX + 84} y={lineY1 - 34} size={18} weight={800} italic fill={C.cobaltDeep}>α</T>
      <T x={topX - 80} y={lineY1 - 38} size={18} weight={800} italic fill={C.mintDeep}>β</T>
      <T x={botX + 84} y={lineY2 - 34} size={18} weight={800} italic fill={C.cobaltDeep}>α</T>
      <T x={botX - 80} y={lineY2 - 38} size={18} weight={800} italic fill={C.mintDeep}>β</T>
      <T x={234} y={300} size={13} weight={700} fill={C.muted}>α = α, β = β (paralelni uglovi)</T>
    </g>
  );
}

/* -------------------------------- Triangles ------------------------------- */

function MiniTriangleCentres() {
  const panels = [
    { cx: 165, cy: 92, kind: "G", title: "težište G (medijane)" },
    { cx: 435, cy: 92, kind: "H", title: "ortocentar H (visine)" },
    { cx: 165, cy: 246, kind: "O", title: "centar opisanog kruga O" },
    { cx: 435, cy: 246, kind: "I", title: "centar upisanog kruga I" },
  ];
  return (
    <g>
      {panels.map((panel) => {
        const { cx, cy, kind } = panel;
        const A = { x: cx - 72, y: cy + 48 };
        const B = { x: cx + 76, y: cy + 48 };
        const Cc = { x: cx - 4, y: cy - 54 };
        const midAB = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
        const midBC = { x: (B.x + Cc.x) / 2, y: (B.y + Cc.y) / 2 };
        const midCA = { x: (Cc.x + A.x) / 2, y: (Cc.y + A.y) / 2 };
        const centroid = { x: (A.x + B.x + Cc.x) / 3, y: (A.y + B.y + Cc.y) / 3 };
        const circum = { x: cx - 4, y: cy + 12 };
        const incenter = { x: cx - 2, y: cy + 14 };
        const ortho = { x: cx - 4, y: cy + 36 };
        return (
          <g key={kind}>
            <rect x={cx - 128} y={cy - 78} width={256} height={154} rx={14} fill={C.cream} stroke={C.line} strokeWidth={1.8} />
            <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${Cc.x},${Cc.y}`} fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
            {kind === "G" ? (
              <>
                <line x1={A.x} y1={A.y} x2={midBC.x} y2={midBC.y} stroke={C.coral} strokeWidth={1.8} />
                <line x1={B.x} y1={B.y} x2={midCA.x} y2={midCA.y} stroke={C.coral} strokeWidth={1.8} />
                <line x1={Cc.x} y1={Cc.y} x2={midAB.x} y2={midAB.y} stroke={C.coral} strokeWidth={1.8} />
                <Dot x={centroid.x} y={centroid.y} color={C.coralDeep} r={5} />
                <T x={centroid.x + 16} y={centroid.y + 2} size={14} weight={800} italic fill={C.coralDeep} anchor="start">G</T>
              </>
            ) : null}
            {kind === "H" ? (
              <>
                <line x1={Cc.x} y1={Cc.y} x2={midAB.x} y2={midAB.y} stroke={C.mint} strokeWidth={1.8} strokeDasharray="5 4" />
                <line x1={B.x} y1={B.y} x2={midCA.x} y2={midCA.y} stroke={C.mint} strokeWidth={1.8} strokeDasharray="5 4" />
                <line x1={A.x} y1={A.y} x2={midBC.x} y2={midBC.y} stroke={C.mint} strokeWidth={1.8} strokeDasharray="5 4" />
                <Dot x={ortho.x} y={ortho.y} color={C.mintDeep} r={5} />
                <T x={ortho.x + 16} y={ortho.y + 2} size={14} weight={800} italic fill={C.mintDeep} anchor="start">H</T>
              </>
            ) : null}
            {kind === "O" ? (
              <>
                <line x1={midAB.x} y1={midAB.y} x2={midAB.x} y2={cy - 66} stroke={C.coral} strokeWidth={1.6} strokeDasharray="4 4" />
                <line x1={midCA.x} y1={midCA.y} x2={cx + 70} y2={cy + 60} stroke={C.coral} strokeWidth={1.6} strokeDasharray="4 4" />
                <line x1={cx - 4} y1={cy + 10} x2={B.x} y2={B.y} stroke={C.coral} strokeWidth={1.6} strokeDasharray="4 4" />
                <Dot x={circum.x} y={circum.y} color={C.coralDeep} r={5} />
                <T x={circum.x + 16} y={circum.y + 2} size={14} weight={800} italic fill={C.coralDeep} anchor="start">O</T>
              </>
            ) : null}
            {kind === "I" ? (
              <>
                <line x1={A.x} y1={A.y} x2={midBC.x + 12} y2={midBC.y - 12} stroke={C.sun} strokeWidth={2} />
                <line x1={B.x} y1={B.y} x2={midCA.x + 4} y2={midCA.y + 14} stroke={C.sun} strokeWidth={2} />
                <line x1={Cc.x} y1={Cc.y} x2={midAB.x - 2} y2={midAB.y} stroke={C.sun} strokeWidth={2} />
                <Dot x={incenter.x} y={incenter.y} color={C.coralDeep} r={5} />
                <T x={incenter.x + 16} y={incenter.y + 2} size={14} weight={800} italic fill={C.coralDeep} anchor="start">I</T>
              </>
            ) : null}
            <T x={cx} y={cy + 68} size={11} weight={700} fill={C.muted}>
              {panel.title}
            </T>
          </g>
        );
      })}
    </g>
  );
}

function TriangleFigure({ spec }: { spec: Extract<Spec, { kind: "triangle" }> }) {
  const { variant } = spec;
  if (variant === "centres") return <MiniTriangleCentres />;
  if (variant === "similar") {
    return (
      <g>
        <polygon points="84,254 244,254 142,130" fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={2.8} strokeLinejoin="round" />
        <polygon points="318,274 550,274 414,82" fill={C.coralSoft} stroke={C.coralDeep} strokeWidth={2.8} strokeLinejoin="round" />
        <T x={162} y={276} size={15} weight={800} italic fill={C.cobaltDeep}>a</T>
        <T x={94} y={190} size={15} weight={800} italic fill={C.cobaltDeep}>b</T>
        <T x={208} y={180} size={15} weight={800} italic fill={C.cobaltDeep}>c</T>
        <T x={432} y={296} size={15} weight={800} italic fill={C.coralDeep}>ka</T>
        <T x={326} y={184} size={15} weight={800} italic fill={C.coralDeep}>kb</T>
        <T x={502} y={184} size={15} weight={800} italic fill={C.coralDeep}>kc</T>
        <line x1={276} y1={150} x2={314} y2={150} stroke={C.ink} strokeWidth={2} strokeDasharray="4 4" />
        <polygon points="310,144 314,150 310,156" fill={C.ink} />
        <T x={296} y={134} size={13} weight={700} fill={C.muted}>k</T>
        <T x={300} y={52} size={14} weight={700} fill={C.muted}>△ABC ~ △A₁B₁C₁</T>
      </g>
    );
  }
  if (variant === "right" || variant === "euclid") {
    if (variant === "euclid") {
      const A = { x: 130, y: 255 };
      const B = { x: 480, y: 255 };
      const Cc = { x: 248, y: 92 };
      const H = { x: 248, y: 255 };
      return (
        <g>
          <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${Cc.x},${Cc.y}`} fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={2.8} strokeLinejoin="round" />
          <line x1={Cc.x} y1={Cc.y} x2={H.x} y2={H.y} stroke={C.coral} strokeWidth={2.2} strokeDasharray="6 5" />
          <RightAngleMark x={H.x} y={H.y - 16} size={15} rotate={0} color={C.coral} />
          <T x={132} y={238} size={15} weight={800} italic anchor="start" fill={C.cobaltDeep}>A</T>
          <T x={470} y={238} size={15} weight={800} italic anchor="end" fill={C.cobaltDeep}>B</T>
          <T x={260} y={82} size={15} weight={800} italic fill={C.cobaltDeep}>C</T>
          <T x={236} y={272} size={14} weight={800} italic fill={C.coralDeep}>p</T>
          <T x={366} y={272} size={14} weight={800} italic fill={C.coralDeep}>q</T>
          <T x={238} y={176} size={15} weight={800} italic fill={C.coralDeep} anchor="end">h</T>
          <T x={172} y={176} size={14} weight={800} italic fill={C.muted} anchor="end">b</T>
          <T x={386} y={182} size={14} weight={800} italic fill={C.muted}>a</T>
          <T x={306} y={292} size={13} weight={700} fill={C.muted}>c = p + q</T>
        </g>
      );
    }
    return (
      <g>
        <polygon points="178,254 462,254 178,76" fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={2.8} strokeLinejoin="round" />
        <RightAngleMark x={178} y={254} size={17} rotate={0} color={C.coralDeep} />
        <T x={164} y={244} size={15} weight={800} italic anchor="end" fill={C.cobaltDeep}>A</T>
        <T x={474} y={244} size={15} weight={800} italic anchor="start" fill={C.cobaltDeep}>B</T>
        <T x={164} y={68} size={15} weight={800} italic anchor="end" fill={C.cobaltDeep}>C</T>
        <T x={320} y={276} size={17} weight={800} italic fill={C.coralDeep}>a</T>
        <T x={156} y={168} size={17} weight={800} italic fill={C.coralDeep}>b</T>
        <T x={356} y={156} size={17} weight={800} italic fill={C.ink}>c</T>
        <T x={300} y={34} size={16} weight={700} fill={C.muted}>a² + b² = c²</T>
      </g>
    );
  }
  if (variant === "trig") {
    // right angle at B? Standard: angle α at A, opposite a, adjacent b, hypotenuse c
    const A = { x: 172, y: 252 };
    const B = { x: 454, y: 252 };
    const Cc = { x: 454, y: 84 };
    return (
      <g>
        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${Cc.x},${Cc.y}`} fill={C.sunSoft} stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
        <RightAngleMark x={B.x} y={B.y} size={17} rotate={180} color={C.ink} />
        <AngleArc cx={A.x} cy={A.y} r={46} startDeg={0} endDeg={51.7} color={C.coral} width={2.4} fill={C.coralSoft} />
        <T x={206} y={232} size={18} weight={800} italic fill={C.coralDeep}>α</T>
        <T x={300} y={272} size={13} weight={800} italic fill={C.cobaltDeep}>b — nalegla kateta</T>
        <T x={468} y={170} size={13} weight={800} italic fill={C.coralDeep} anchor="start">a — naspramna</T>
        <T x={286} y={126} size={13} weight={800} italic fill={C.mintDeep}>c — hipotenuza</T>
        <T x={260} y={308} size={12} weight={700} fill={C.muted}>sin α = a/c · cos α = b/c · tan α = a/b</T>
      </g>
    );
  }
  if (variant === "cosine") {
    return (
      <g>
        <polygon points="152,254 466,254 300,68" fill={C.coralSoft} stroke={C.coralDeep} strokeWidth={2.8} strokeLinejoin="round" />
        <AngleArc cx={300} cy={68} r={44} startDeg={-106} endDeg={-56} color={C.cobalt} width={2.4} fill={C.cobaltSoft} />
        <T x={300} y={122} size={18} weight={800} italic fill={C.cobaltDeep}>γ</T>
        <T x={300} y={276} size={16} weight={800} italic fill={C.coralDeep}>c</T>
        <T x={216} y={174} size={16} weight={800} italic fill={C.coralDeep}>b</T>
        <T x={394} y={174} size={16} weight={800} italic fill={C.coralDeep}>a</T>
        <T x={146} y={272} size={15} weight={800} italic fill={C.cobaltDeep}>A</T>
        <T x={472} y={272} size={15} weight={800} italic fill={C.cobaltDeep}>B</T>
        <T x={300} y={44} size={15} weight={800} italic fill={C.cobaltDeep}>C</T>
      </g>
    );
  }
  if (variant === "sine") {
    return (
      <g>
        <circle cx={300} cy={172} r={148} fill="none" stroke={C.cobalt} strokeWidth={2} strokeDasharray="7 6" opacity={0.75} />
        <polygon points="168,246 432,254 308,76" fill={C.mintSoft} stroke={C.mint} strokeWidth={2.8} strokeLinejoin="round" />
        <T x={154} y={264} size={15} weight={800} italic fill={C.mintDeep}>A</T>
        <T x={444} y={270} size={15} weight={800} italic fill={C.mintDeep}>B</T>
        <T x={308} y={62} size={15} weight={800} italic fill={C.mintDeep}>C</T>
        <T x={300} y={278} size={15} weight={800} italic fill={C.mintDeep}>c</T>
        <T x={228} y={164} size={15} weight={800} italic fill={C.mintDeep}>b</T>
        <T x={382} y={164} size={15} weight={800} italic fill={C.mintDeep}>a</T>
        <T x={430} y={102} size={13} weight={700} fill={C.muted} anchor="start">R</T>
        <T x={300} y={333} size={11.5} weight={700} fill={C.muted}>a / sin α = b / sin β = c / sin γ = 2R</T>
      </g>
    );
  }
  // general and angles
  const showAngles = variant === "angles";
  return (
    <g>
      <polygon points="160,254 448,258 306,64" fill={showAngles ? C.sunSoft : C.cobaltSoft} stroke={showAngles ? C.ink : C.cobalt} strokeWidth={2.8} strokeLinejoin="round" />
      {showAngles ? (
        <>
          <AngleArc cx={160} cy={254} r={44} startDeg={0} endDeg={55} color={C.cobalt} width={2.4} fill={C.cobaltSoft} />
          <AngleArc cx={448} cy={258} r={42} startDeg={119} endDeg={180} color={C.coral} width={2.4} fill={C.coralSoft} />
          <AngleArc cx={306} cy={64} r={42} startDeg={229} endDeg={305} color={C.mint} width={2.4} fill={C.mintSoft} />
          <T x={214} y={234} size={19} weight={800} italic fill={C.cobaltDeep}>α</T>
          <T x={392} y={236} size={19} weight={800} italic fill={C.coralDeep}>β</T>
          <T x={306} y={128} size={19} weight={800} italic fill={C.mintDeep}>γ</T>
          <T x={300} y={318} size={14} weight={700} fill={C.muted}>α + β + γ = 180°</T>
        </>
      ) : (
        <>
          <CircleLabel cx={160} cy={254} r={13} label="A" />
          <CircleLabel cx={448} cy={258} r={13} label="B" />
          <CircleLabel cx={306} cy={64} r={13} label="C" />
          <T x={318} y={266} size={16} weight={800} italic fill={C.cobaltDeep} anchor="start">a</T>
          <T x={218} y={152} size={16} weight={800} italic fill={C.cobaltDeep} anchor="end">b</T>
          <T x={394} y={152} size={16} weight={800} italic fill={C.cobaltDeep} anchor="start">c</T>
          <T x={300} y={316} size={14} weight={700} fill={C.muted}>△ABC — stranice a, b, c i temena A, B, C</T>
        </>
      )}
    </g>
  );
}

/* --------------------------------- Circle --------------------------------- */

function CircleFigure({ spec }: { spec: Extract<Spec, { kind: "circle" }> }) {
  const cx = 300;
  const cy = 172;
  const r = 112;
  const { variant } = spec;
  if (variant === "angles") {
    const A = polar(cx, cy, r, 210);
    const B = polar(cx, cy, r, 330);
    const Cc = polar(cx, cy, r, 82);
    return (
      <g>
        <circle cx={cx} cy={cy} r={r} fill={C.cream} stroke={C.cobalt} strokeWidth={2.8} />
        <line x1={cx} y1={cy} x2={A[0]} y2={A[1]} stroke={C.ink} strokeWidth={2} />
        <line x1={cx} y1={cy} x2={B[0]} y2={B[1]} stroke={C.ink} strokeWidth={2} />
        <line x1={Cc[0]} y1={Cc[1]} x2={A[0]} y2={A[1]} stroke={C.coralDeep} strokeWidth={2.2} />
        <line x1={Cc[0]} y1={Cc[1]} x2={B[0]} y2={B[1]} stroke={C.coralDeep} strokeWidth={2.2} />
        <path d={`M ${A[0]} ${A[1]} A ${r} ${r} 0 0 0 ${B[0]} ${B[1]}`} fill="none" stroke={C.coral} strokeWidth={5} />
        <Dot x={cx} y={cy} r={4.5} />
        <T x={cx - 14} y={cy + 16} size={14} weight={800} italic>O</T>
        <T x={cx + 8} y={cy + 22} size={17} weight={800} italic fill={C.cobaltDeep}>2α</T>
        <T x={Cc[0]} y={Cc[1] + 22} size={17} weight={800} italic fill={C.coralDeep}>α</T>
        <T x={A[0] - 14} y={A[1] + 22} size={14} weight={800} italic fill={C.muted}>A</T>
        <T x={B[0] + 14} y={B[1] + 22} size={14} weight={800} italic fill={C.muted}>B</T>
        <T x={Cc[0] + 16} y={Cc[1] - 10} size={14} weight={800} italic fill={C.coralDeep} anchor="start">C</T>
        <T x={cx} y={312} size={13} weight={700} fill={C.muted}>centralni ugao = 2 · periferni ugao nad istim lukom</T>
      </g>
    );
  }
  if (variant === "tangent") {
    const Tp = polar(cx, cy, r, 60);
    const A = polar(cx, cy, r, 220);
    // tangent direction at 60° is -30°/150°
    const tx1 = Tp[0] - 180 * Math.cos(Math.PI / 6);
    const ty1 = Tp[1] + 180 * Math.sin(Math.PI / 6);
    const tx2 = Tp[0] + 180 * Math.cos(Math.PI / 6);
    const ty2 = Tp[1] - 180 * Math.sin(Math.PI / 6);
    return (
      <g>
        <circle cx={cx} cy={cy} r={r} fill={C.cream} stroke={C.cobalt} strokeWidth={2.8} />
        <line x1={tx1} y1={ty1} x2={tx2} y2={ty2} stroke={C.coralDeep} strokeWidth={2.8} />
        <line x1={cx} y1={cy} x2={Tp[0]} y2={Tp[1]} stroke={C.ink} strokeWidth={2} strokeDasharray="5 4" />
        <line x1={Tp[0]} y1={Tp[1]} x2={A[0]} y2={A[1]} stroke={C.mintDeep} strokeWidth={2.4} />
        <Dot x={cx} y={cy} r={4.5} />
        <Dot x={Tp[0]} y={Tp[1]} r={5} color={C.coralDeep} />
        <T x={cx - 14} y={cy + 16} size={14} weight={800} italic>O</T>
        <T x={Tp[0] + 10} y={Tp[1] - 18} size={15} weight={800} italic fill={C.coralDeep}>T</T>
        <T x={A[0] - 8} y={A[1] + 22} size={14} weight={800} italic fill={C.mintDeep}>A</T>
        <T x={244} y={66} size={13} weight={700} fill={C.coralDeep} anchor="end">tangenta</T>
        <T x={332} y={150} size={13} weight={700} fill={C.muted} anchor="start">r</T>
        <T x={292} y={254} size={13} weight={700} fill={C.mintDeep} anchor="end">tetiva TA</T>
        <T x={250} y={310} size={13} weight={700} fill={C.muted}>ugao između tangente i tetive = ugao nad tom tetivom</T>
      </g>
    );
  }
  if (variant === "sector") {
    const start = 18;
    const end = 108;
    const S = polar(cx, cy, r, start);
    const E = polar(cx, cy, r, end);
    return (
      <g>
        <circle cx={cx} cy={cy} r={r} fill={C.cream} stroke={C.cobalt} strokeWidth={2.8} />
        <path d={`M ${cx} ${cy} L ${S[0]} ${S[1]} A ${r} ${r} 0 0 0 ${E[0]} ${E[1]} Z`} fill={C.sun} stroke={C.ink} strokeWidth={2.2} opacity={0.92} />
        <line x1={cx} y1={cy} x2={S[0]} y2={S[1]} stroke={C.ink} strokeWidth={2.2} />
        <line x1={cx} y1={cy} x2={E[0]} y2={E[1]} stroke={C.ink} strokeWidth={2.2} />
        <Dot x={cx} y={cy} r={4.5} />
        <T x={cx - 14} y={cy + 15} size={14} weight={800} italic>O</T>
        <T x={cx + 46} y={cy - 34} size={17} weight={800} italic>α</T>
        <T x={348} y={204} size={15} weight={800} italic fill={C.cobaltDeep}>r</T>
        <T x={440} y={160} size={15} weight={800} italic fill={C.coralDeep}>l</T>
        <T x={300} y={312} size={13} weight={700} fill={C.muted}>isečak: P = πr² · α/360°, luk l = 2πr · α/360°</T>
      </g>
    );
  }
  const chordA = polar(cx, cy, r, 212);
  const chordB = polar(cx, cy, r, 326);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={2.8} />
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={C.muted} strokeWidth={2} strokeDasharray="6 5" />
      <line x1={cx} y1={cy} x2={cx} y2={cy - r} stroke={C.coralDeep} strokeWidth={2.4} />
      <line x1={chordA[0]} y1={chordA[1]} x2={chordB[0]} y2={chordB[1]} stroke={C.mintDeep} strokeWidth={2.8} />
      <line x1={116} y1={cy - r} x2={484} y2={cy - r} stroke={C.coral} strokeWidth={2.8} />
      <Dot x={cx} y={cy} r={4.5} />
      <Dot x={cx} y={cy - r} r={5} color={C.coralDeep} />
      <T x={cx - 14} y={cy + 17} size={14} weight={800} italic>O</T>
      <T x={cx + 14} y={cy - 24} size={15} weight={800} italic fill={C.coralDeep}>r</T>
      <T x={232} y={cy - 14} size={14} weight={800} italic fill={C.muted}>d</T>
      <T x={cx + 8} y={cy + 46} size={14} weight={800} italic fill={C.mintDeep}>tetiva</T>
      <T x={470} y={cy - r - 14} size={13} weight={700} fill={C.coralDeep} anchor="end">tangenta</T>
      <T x={cx} y={312} size={13} weight={700} fill={C.muted}>O — centar · r — poluprečnik · d = 2r — prečnik · tetiva spaja dve tačke kružnice</T>
    </g>
  );
}

/* ----------------------------- Regular polygon ---------------------------- */

function RegularPolygon({ spec }: { spec: Extract<Spec, { kind: "regular-polygon" }> }) {
  const sides = clamp(Math.round(spec.sides), 3, 12);
  const cx = 300;
  const cy = 176;
  const r = 118;
  const vertices = Array.from({ length: sides }, (_, index) => polar(cx, cy, r, 90 + (360 * index) / sides));
  const p1 = vertices[0];
  const p2 = vertices[1];
  const mid = { x: (p1[0] + p2[0]) / 2, y: (p1[1] + p2[1]) / 2 };
  return (
    <g>
      <polygon points={vertices.map((p) => `${p[0]},${p[1]}`).join(" ")} fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={2.8} strokeLinejoin="round" />
      <line x1={cx} y1={cy} x2={p1[0]} y2={p1[1]} stroke={C.ink} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={mid.x} y2={mid.y} stroke={C.coralDeep} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={cx} y1={cy} x2={p2[0]} y2={p2[1]} stroke={C.muted} strokeWidth={1.6} strokeDasharray="4 4" />
      <AngleArc cx={cx} cy={cy} r={32} startDeg={90} endDeg={90 + 360 / sides} color={C.mint} width={2.2} fill={C.mintSoft} />
      <Dot x={cx} y={cy} r={4.5} />
      <T x={cx - 15} y={cy + 15} size={14} weight={800} italic>O</T>
      <T x={(cx + p1[0]) / 2 - 12} y={(cy + p1[1]) / 2 - 10} size={16} weight={800} italic fill={C.cobaltDeep}>R</T>
      <T x={(cx + mid.x) / 2 + 4} y={(cy + mid.y) / 2 + 2} size={16} weight={800} italic fill={C.coralDeep}>r</T>
      <T x={cx + 30} y={cy - 44} size={14} weight={800} italic fill={C.mintDeep}>α</T>
      <T x={300} y={322} size={13} weight={700} fill={C.muted}>
        pravilan {sides}-ugao: centralni ugao α = 360° / {sides} = {Math.round((360 / sides) * 10) / 10}°
      </T>
    </g>
  );
}

/* ---------------------------------- Tree ---------------------------------- */

function TreeDiagram({ spec }: { spec: Extract<Spec, { kind: "tree" }> }) {
  const edges =
    spec.mode === "count"
      ? [
          { x1: 80, y1: 172, x2: 260, y2: 86 },
          { x1: 80, y1: 172, x2: 260, y2: 172 },
          { x1: 80, y1: 172, x2: 260, y2: 258 },
          { x1: 260, y1: 86, x2: 442, y2: 56 },
          { x1: 260, y1: 86, x2: 442, y2: 116 },
          { x1: 260, y1: 172, x2: 442, y2: 142 },
          { x1: 260, y1: 172, x2: 442, y2: 202 },
          { x1: 260, y1: 258, x2: 442, y2: 228 },
          { x1: 260, y1: 258, x2: 442, y2: 288 },
        ]
      : [
          { x1: 78, y1: 172, x2: 248, y2: 96 },
          { x1: 78, y1: 172, x2: 248, y2: 246 },
          { x1: 248, y1: 96, x2: 426, y2: 58 },
          { x1: 248, y1: 96, x2: 426, y2: 132 },
          { x1: 248, y1: 246, x2: 426, y2: 210 },
          { x1: 248, y1: 246, x2: 426, y2: 286 },
        ];
  const nodes =
    spec.mode === "count"
      ? [
          { x: 64, y: 172, label: "izbor", tone: C.ink, fill: C.sun },
          { x: 278, y: 86, label: "A", tone: C.ink, fill: C.cobaltSoft },
          { x: 278, y: 172, label: "B", tone: C.ink, fill: C.cobaltSoft },
          { x: 278, y: 258, label: "C", tone: C.ink, fill: C.cobaltSoft },
          ...[56, 116, 142, 202, 228, 288].map((y) => ({ x: 462, y, label: "1 / 2", tone: C.ink, fill: C.cream })),
        ]
      : [
          { x: 62, y: 172, label: "početak", tone: C.ink, fill: C.sun },
          { x: 264, y: 96, label: "A", tone: C.ink, fill: C.cobaltSoft },
          { x: 264, y: 246, label: "A′", tone: C.ink, fill: C.coralSoft },
          { x: 444, y: 58, label: "A ∩ B", tone: C.ink, fill: C.cream },
          { x: 444, y: 132, label: "A ∩ B′", tone: C.ink, fill: C.cream },
          { x: 444, y: 210, label: "A′ ∩ B", tone: C.ink, fill: C.cream },
          { x: 444, y: 286, label: "A′ ∩ B′", tone: C.ink, fill: C.cream },
        ];
  const edgeLabels =
    spec.mode === "count"
      ? ["", "", "", "1", "2", "1", "2", "1", "2"]
      : ["", "", "P(B|A) = 0,5", "P(B′|A) = 0,5", "P(B|A′) = 0,3", "P(B′|A′) = 0,7"];
  return (
    <g>
      {edges.map((edge, index) => (
        <g key={index}>
          <line x1={edge.x1} y1={edge.y1} x2={edge.x2} y2={edge.y2} stroke={C.ink} strokeWidth={2} />
          {edgeLabels[index] ? (
            <T
              x={(edge.x1 + edge.x2) / 2 + (index >= 2 && spec.mode === "probability" ? 6 : 0)}
              y={(edge.y1 + edge.y2) / 2 - 12}
              size={11}
              weight={700}
              fill={C.muted}
            >
              {edgeLabels[index]}
            </T>
          ) : null}
        </g>
      ))}
      {spec.mode === "probability" ? (
        <>
          <T x={164} y={122} size={12} weight={700} fill={C.cobaltDeep}>P(A) = 0,6</T>
          <T x={164} y={222} size={12} weight={700} fill={C.coralDeep}>P(A′) = 0,4</T>
        </>
      ) : null}
      {nodes.map((node, index) => (
        <g key={index}>
          <rect
            x={node.x - (index === 0 ? 40 : 34)}
            y={node.y - 17}
            width={index === 0 ? 80 : 68}
            height={34}
            rx={12}
            fill={node.fill}
            stroke={C.ink}
            strokeWidth={2}
          />
          <T x={node.x} y={node.y + 1} size={index === 0 ? 12 : 12.5} weight={800} font={DISPLAY}>
            {node.label}
          </T>
        </g>
      ))}
    </g>
  );
}

/* ------------------------------- Data chart ------------------------------- */

function DataChart({ spec }: { spec: Extract<Spec, { kind: "data-chart" }> }) {
  const box = { left: 70, right: 540, top: 40, bottom: 270 };
  const ox = (x: number) => box.left + x * (box.right - box.left);
  const oy = (y: number) => box.bottom - y * (box.bottom - box.top);
  const axes = (
    <>
      <line x1={box.left} y1={box.bottom} x2={box.right} y2={box.bottom} stroke={C.ink} strokeWidth={2.2} />
      <line x1={box.left} y1={box.bottom} x2={box.left} y2={box.top} stroke={C.ink} strokeWidth={2.2} />
    </>
  );
  if (spec.variant === "bar") {
    const data = [
      { label: "A", v: 0.45 },
      { label: "B", v: 0.7 },
      { label: "C", v: 0.55 },
      { label: "D", v: 0.9 },
      { label: "E", v: 0.35 },
    ];
    return (
      <g>
        {axes}
        {data.map((item, index) => {
          const w = 58;
          const x = ox(0.1 + index * 0.17);
          const h = item.v * (box.bottom - box.top);
          return (
            <g key={item.label}>
              <rect x={x} y={box.bottom - h} width={w} height={h} rx={6} fill={index === 3 ? C.coral : C.cobaltSoft} stroke={C.ink} strokeWidth={2} />
              <T x={x + w / 2} y={box.bottom + 20} size={14} weight={800}>{item.label}</T>
            </g>
          );
        })}
        <T x={ox(0.5)} y={24} size={12} weight={700} fill={C.muted}>stubičasti dijagram — učestalost po kategorijama</T>
      </g>
    );
  }
  if (spec.variant === "histogram") {
    const heights = [0.18, 0.42, 0.74, 0.92, 0.66, 0.38, 0.16];
    const w = (box.right - box.left) / heights.length;
    return (
      <g>
        {axes}
        {heights.map((h, index) => (
          <g key={index}>
            <rect x={box.left + index * w} y={box.bottom - h * (box.bottom - box.top)} width={w - 2} height={h * (box.bottom - box.top)} fill={C.cobaltSoft} stroke={C.ink} strokeWidth={1.8} />
            <T x={box.left + (index + 0.5) * w} y={box.bottom + 20} size={11} weight={700} fill={C.muted}>{index * 5}–{(index + 1) * 5}</T>
          </g>
        ))}
        <T x={ox(0.5)} y={24} size={12} weight={700} fill={C.muted}>histogram — raspodela učestalosti po intervalima</T>
      </g>
    );
  }
  if (spec.variant === "box") {
    return (
      <g>
        <line x1={box.left} y1={ox(0) + 170} x2={box.right} y2={ox(0) + 170} stroke={C.ink} strokeWidth={2} />
        {[0, 1, 2, 3, 4, 5, 6].map((tick) => (
          <g key={tick}>
            <line x1={box.left + tick * 78} y1={170} x2={box.left + tick * 78} y2={184} stroke={C.ink} strokeWidth={2} />
            <T x={box.left + tick * 78} y={200} size={12} weight={700} fill={C.muted}>{tick}</T>
          </g>
        ))}
        <line x1={box.left + 1.1 * 78} y1={120} x2={box.left + 5.3 * 78} y2={120} stroke={C.ink} strokeWidth={2} />
        <line x1={box.left + 1.1 * 78} y1={102} x2={box.left + 1.1 * 78} y2={138} stroke={C.ink} strokeWidth={2.4} />
        <line x1={box.left + 5.3 * 78} y1={102} x2={box.left + 5.3 * 78} y2={138} stroke={C.ink} strokeWidth={2.4} />
        <rect x={box.left + 1.9 * 78} y={82} width={(3.2 - 1.9) * 78} height={76} rx={6} fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={2.4} />
        <line x1={box.left + 2.6 * 78} y1={82} x2={box.left + 2.6 * 78} y2={158} stroke={C.coralDeep} strokeWidth={3.4} />
        <T x={box.left + 1.1 * 78} y={72} size={12} weight={700} fill={C.muted}>min</T>
        <T x={box.left + 1.9 * 78} y={62} size={12} weight={700} fill={C.cobaltDeep}>Q₁</T>
        <T x={box.left + 2.6 * 78} y={176} size={12} weight={700} fill={C.coralDeep}>Me</T>
        <T x={box.left + 3.2 * 78} y={62} size={12} weight={700} fill={C.cobaltDeep}>Q₃</T>
        <T x={box.left + 5.3 * 78} y={72} size={12} weight={700} fill={C.muted}>max</T>
        <T x={ox(0.5)} y={250} size={12} weight={700} fill={C.muted}>dijagram kutije — medijana, kvartili i raspon</T>
      </g>
    );
  }
  if (spec.variant === "scatter") {
    const pts = [
      [0.12, 0.25], [0.22, 0.38], [0.31, 0.32], [0.4, 0.52], [0.48, 0.46],
      [0.57, 0.66], [0.64, 0.58], [0.72, 0.78], [0.8, 0.72], [0.88, 0.88],
    ];
    return (
      <g>
        {axes}
        <line x1={ox(0.08)} y1={oy(0.18)} x2={ox(0.92)} y2={oy(0.86)} stroke={C.coralDeep} strokeWidth={2.4} strokeDasharray="7 5" />
        {pts.map(([x, y], index) => (
          <circle key={index} cx={ox(x)} cy={oy(y)} r={6} fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={2.2} />
        ))}
        <T x={ox(0.5)} y={24} size={12} weight={700} fill={C.muted}>dijagram rasturanja — pozitivna linearna veza</T>
      </g>
    );
  }
  const probs = [1, 4, 6, 4, 1];
  const labels = ["0", "1", "2", "3", "4"];
  return (
    <g>
      {axes}
      {probs.map((v, index) => {
        const h = (v / 15) * (box.bottom - box.top) * 1.55;
        const x = ox(0.08 + index * 0.18);
        return (
          <g key={index}>
            <rect x={x} y={box.bottom - h} width={64} height={h} rx={6} fill={index === 2 ? C.sun : C.cobaltSoft} stroke={C.ink} strokeWidth={2} />
            <T x={x + 32} y={box.bottom - h - 12} size={12} weight={800}>{v}/16</T>
            <T x={x + 32} y={box.bottom + 20} size={13} weight={800}>{labels[index]}</T>
          </g>
        );
      })}
      <T x={ox(0.5)} y={24} size={12} weight={700} fill={C.muted}>binomna raspodela B(4; 0,5) — broj uspeha k</T>
    </g>
  );
}

/* --------------------------------- Matrix --------------------------------- */

function MatrixBracket({
  rows,
  x,
  y,
}: {
  rows: string[][];
  x: number;
  y: number;
}) {
  const cols = rows[0]?.length ?? 0;
  const cellW = 62;
  const rowH = 38;
  const w = Math.max(96, cols * cellW + 26);
  const h = Math.max(74, rows.length * rowH + 20);
  return (
    <g>
      <path d={`M ${x + 12} ${y} h -10 v ${h} h 10`} fill="none" stroke={C.ink} strokeWidth={3} />
      <path d={`M ${x + w - 12} ${y} h 10 v ${h} h -10`} fill="none" stroke={C.ink} strokeWidth={3} />
      {rows.map((row, r) =>
        row.map((cell, c) => (
          <T
            key={`${r}-${c}`}
            x={x + w / 2 + (c - (cols - 1) / 2) * cellW}
            y={y + h / 2 + (r - (rows.length - 1) / 2) * rowH}
            size={18}
            weight={700}
            font={MONO}
          >
            {cell}
          </T>
        )),
      )}
    </g>
  );
}

function MatrixDiagram({ spec }: { spec: Extract<Spec, { kind: "matrix" }> }) {
  const hasSecond = Boolean(spec.second);
  const firstW = Math.max(96, (spec.rows[0]?.length ?? 0) * 62 + 26);
  const secondW = spec.second ? Math.max(96, (spec.second.rows[0]?.length ?? 0) * 62 + 26) : 0;
  const gap = hasSecond ? 72 : 0;
  const total = firstW + gap + secondW;
  const startX = Math.max(36, (600 - total) / 2);
  const y = 112;
  return (
    <g>
      {spec.label ? (
        <T x={startX + firstW / 2} y={y - 24} size={16} weight={800} font={DISPLAY} fill={C.cobaltDeep}>
          {spec.label}
        </T>
      ) : null}
      <MatrixBracket rows={spec.rows} x={startX} y={y} />
      {spec.second ? (
        <>
          <T x={startX + firstW + gap / 2} y={y + 38} size={26} weight={800} font={DISPLAY}>
            {spec.op ?? "·"}
          </T>
          {spec.second.label ? (
            <T x={startX + firstW + gap + secondW / 2} y={y - 24} size={16} weight={800} font={DISPLAY} fill={C.coralDeep}>
              {spec.second.label}
            </T>
          ) : null}
          <MatrixBracket rows={spec.second.rows} x={startX + firstW + gap} y={y} />
        </>
      ) : null}
    </g>
  );
}

/* -------------------------------- Dispatcher ------------------------------- */

export function renderGeometryDiagram(spec: Spec, uid: string): ReactNode {
  switch (spec.kind) {
    case "number-line":
      return <NumberLine spec={spec} />;
    case "venn":
      return <Venn spec={spec} uid={uid} />;
    case "balance":
      return <Balance spec={spec} />;
    case "fraction-bar":
      return <FractionBars spec={spec} />;
    case "basics":
      return <Basics variant={spec.variant} />;
    case "plane-shape":
      return <PlaneShape spec={spec} />;
    case "angles":
      return <Angles spec={spec} />;
    case "triangle":
      return <TriangleFigure spec={spec} />;
    case "circle":
      return <CircleFigure spec={spec} />;
    case "regular-polygon":
      return <RegularPolygon spec={spec} />;
    case "tree":
      return <TreeDiagram spec={spec} />;
    case "data-chart":
      return <DataChart spec={spec} />;
    case "matrix":
      return <MatrixDiagram spec={spec} />;
    default:
      return null;
  }
}
