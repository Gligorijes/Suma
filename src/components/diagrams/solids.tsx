import type { ReactNode } from "react";
import type { DiagramSpec } from "@/lib/diagrams/types";
import { C, Dot, RightAngleMark, T } from "./shared";

type Spec = DiagramSpec;

function Cube3D({ section = false }: { section?: boolean }) {
  return (
    <g>
      {/* back/top/right */}
      <polygon points="245,78 395,78 395,222 245,222" fill={C.cream} stroke={C.muted} strokeWidth={1.8} strokeDasharray="6 5" />
      <polygon points="200,113 245,78 395,78 350,113" fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
      <polygon points="350,113 395,78 395,222 350,258" fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
      <rect x={200} y={113} width={150} height={145} fill={C.cream} stroke={C.ink} strokeWidth={2.6} />
      {section ? (
        <polygon points="245,78 395,78 350,258 200,258" fill={C.sun} opacity={0.75} stroke={C.coralDeep} strokeWidth={2.6} />
      ) : null}
      <T x={275} y={276} size={15} weight={800} italic>a</T>
      <T x={405} y={185} size={15} weight={800} italic>{section ? "" : "a"}</T>
      {section ? (
        <T x={300} y={300} size={13} weight={700} fill={C.coralDeep}>dijagonalni presek</T>
      ) : (
        <T x={300} y={300} size={13} weight={700} fill={C.muted}>kocka: 6 kvadrata, 12 ivica, 8 temena</T>
      )}
    </g>
  );
}

function SolidFigure({ shape }: { shape: Extract<Spec, { kind: "solid" }>["shape"] }) {
  if (shape === "cube") return <Cube3D />;
  if (shape === "cuboid") {
    return (
      <g>
        <polygon points="242,96 448,96 448,220 242,220" fill={C.cream} stroke={C.muted} strokeWidth={1.8} strokeDasharray="6 5" />
        <polygon points="176,132 242,96 448,96 382,132" fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
        <polygon points="382,132 448,96 448,220 382,256" fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
        <rect x={176} y={132} width={206} height={124} fill={C.cream} stroke={C.ink} strokeWidth={2.6} />
        <T x={279} y={274} size={15} weight={800} italic>a</T>
        <T x={392} y={204} size={15} weight={800} italic anchor="start">c</T>
        <T x={360} y={108} size={15} weight={800} italic>b</T>
        <T x={300} y={302} size={13} weight={700} fill={C.muted}>kvadar: P = 2(ab + ac + bc), V = abc</T>
      </g>
    );
  }
  if (shape === "prism") {
    return (
      <g>
        <polygon points="246,214 444,214 322,76 124,76" fill={C.cobaltSoft} opacity={0.55} stroke={C.muted} strokeWidth={1.8} strokeDasharray="6 5" />
        <polygon points="176,252 376,252 258,112" fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
        <polygon points="252,216 448,216 334,80" fill={C.cream} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" opacity={0.92} />
        <line x1={176} y1={252} x2={252} y2={216} stroke={C.ink} strokeWidth={2.4} />
        <line x1={376} y1={252} x2={448} y2={216} stroke={C.ink} strokeWidth={2.4} />
        <line x1={258} y1={112} x2={334} y2={80} stroke={C.ink} strokeWidth={2.4} />
        <line x1={258} y1={112} x2={252} y2={216} stroke={C.muted} strokeWidth={1.8} strokeDasharray="6 5" />
        <T x={268} y={206} size={16} weight={800} italic fill={C.cobaltDeep}>B</T>
        <T x={350} y={250} size={13} weight={700} fill={C.muted}>osnova</T>
        <T x={426} y={130} size={15} weight={800} italic fill={C.coralDeep}>H</T>
        <T x={300} y={302} size={13} weight={700} fill={C.muted}>prizma: P = 2B + M, V = B · H</T>
      </g>
    );
  }
  if (shape === "pyramid") {
    return (
      <g>
        <polygon points="156,242 372,272 462,216 248,188" fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <polygon points="156,242 462,216 310,64" fill={C.coralSoft} opacity={0.55} stroke="none" />
        <polygon points="156,242 372,272 310,64" fill={C.cream} opacity={0.35} stroke="none" />
        <line x1={310} y1={64} x2={156} y2={242} stroke={C.ink} strokeWidth={2.4} />
        <line x1={310} y1={64} x2={372} y2={272} stroke={C.ink} strokeWidth={2.4} />
        <line x1={310} y1={64} x2={462} y2={216} stroke={C.ink} strokeWidth={2.4} />
        <line x1={310} y1={64} x2={248} y2={188} stroke={C.muted} strokeWidth={1.8} strokeDasharray="6 5" />
        <line x1={310} y1={64} x2={308} y2={228} stroke={C.coralDeep} strokeWidth={2} strokeDasharray="5 4" />
        <RightAngleMark x={292} y={212} size={14} rotate={0} color={C.coralDeep} />
        <T x={322} y={154} size={15} weight={800} italic fill={C.coralDeep} anchor="start">H</T>
        <T x={418} y={164} size={15} weight={800} italic fill={C.cobaltDeep}>s</T>
        <T x={306} y={250} size={15} weight={800} italic fill={C.cobaltDeep}>B</T>
        <T x={300} y={302} size={13} weight={700} fill={C.muted}>piramida: P = B + M, V = B · H / 3</T>
      </g>
    );
  }
  if (shape === "cylinder") {
    return (
      <g>
        <ellipse cx={300} cy={242} rx={98} ry={30} fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
        <path d="M 202 102 V 242 A 98 30 0 0 0 398 242 V 102" fill={C.cream} stroke={C.ink} strokeWidth={2.6} />
        <ellipse cx={300} cy={102} rx={98} ry={30} fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.6} />
        <line x1={300} y1={102} x2={392} y2={92} stroke={C.coralDeep} strokeWidth={2.2} />
        <Dot x={300} y={102} r={4} />
        <T x={310} y={88} size={15} weight={800} italic fill={C.coralDeep} anchor="start">r</T>
        <line x1={420} y1={102} x2={420} y2={242} stroke={C.muted} strokeWidth={1.8} strokeDasharray="5 4" />
        <T x={432} y={172} size={15} weight={800} italic fill={C.muted} anchor="start">H</T>
        <T x={300} y={304} size={13} weight={700} fill={C.muted}>valjak: P = 2B + 2πrH = 2πr(r + H), V = B · H = πr²H</T>
      </g>
    );
  }
  if (shape === "cone") {
    return (
      <g>
        <ellipse cx={300} cy={244} rx={102} ry={31} fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
        <path d="M 300 62 L 198 244 A 102 31 0 0 0 402 244 Z" fill={C.coralSoft} opacity={0.7} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
        <line x1={300} y1={62} x2={300} y2={244} stroke={C.muted} strokeWidth={1.8} strokeDasharray="5 4" />
        <line x1={300} y1={244} x2={396} y2={232} stroke={C.coralDeep} strokeWidth={2.2} />
        <Dot x={300} y={244} r={4} />
        <RightAngleMark x={286} y={228} size={14} rotate={0} color={C.coralDeep} />
        <T x={310} y={164} size={15} weight={800} italic fill={C.muted} anchor="start">H</T>
        <T x={356} y={250} size={15} weight={800} italic fill={C.coralDeep} anchor="start">r</T>
        <T x={402} y={154} size={15} weight={800} italic fill={C.cobaltDeep} anchor="start">s</T>
        <T x={300} y={304} size={13} weight={700} fill={C.muted}>kupa: s² = r² + H², P = B + πrs, V = πr²H / 3</T>
      </g>
    );
  }
  // sphere
  return (
    <g>
      <circle cx={300} cy={170} r={118} fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={2.8} />
      <ellipse cx={300} cy={170} rx={118} ry={34} fill="none" stroke={C.ink} strokeWidth={1.8} strokeDasharray="6 5" />
      <ellipse cx={300} cy={170} rx={42} ry={118} fill="none" stroke={C.muted} strokeWidth={1.4} strokeDasharray="4 5" opacity={0.6} />
      <line x1={300} y1={170} x2={384} y2={112} stroke={C.coralDeep} strokeWidth={2.4} />
      <Dot x={300} y={170} r={4.5} />
      <T x={284} y={186} size={15} weight={800} italic>O</T>
      <T x={356} y={132} size={16} weight={800} italic fill={C.coralDeep}>r</T>
      <T x={300} y={312} size={13} weight={700} fill={C.muted}>lopta: P = 4πr², V = 4πr³ / 3</T>
    </g>
  );
}

function SolidNet({ shape }: { shape: Extract<Spec, { kind: "solid-net" }>["shape"] }) {
  if (shape === "cube" || shape === "cuboid") {
    const w = shape === "cube" ? 74 : 96;
    const h = shape === "cube" ? 74 : 58;
    return (
      <g>
        <g transform={`translate(${300 - w / 2 - w}, 28)`}>
          {[0, 1, 2, 3].map((i) => (
            <rect key={`v-${i}`} x={w} y={i * h} width={w} height={h} fill={C.cream} stroke={C.ink} strokeWidth={2.4} />
          ))}
          <rect x={0} y={h} width={w} height={h} fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
          <rect x={2 * w} y={h} width={w} height={h} fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
          {shape === "cube" ? (
            <>
              <T x={w / 2} y={h * 2 + 4} size={16} weight={800} italic>A</T>
              <T x={2 * w + w / 2} y={h * 2 + 4} size={14} weight={700} fill={C.muted}>6 kvadrata</T>
            </>
          ) : (
            <>
              <T x={w + w / 2} y={h + 42} size={13} weight={700} fill={C.muted}>mreža kvadra</T>
            </>
          )}
        </g>
        <T x={300} y={322} size={13} weight={700} fill={C.muted}>
          {shape === "cube" ? "mreža kocke — 6 jednakih kvadrata" : "mreža kvadra — 6 pravougaonika (3 para)"}
        </T>
      </g>
    );
  }
  if (shape === "cylinder") {
    return (
      <g>
        <circle cx={300} cy={80} r={38} fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
        <rect x={190} y={124} width={220} height={104} fill={C.cream} stroke={C.ink} strokeWidth={2.4} />
        <circle cx={300} cy={268} r={38} fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
        <line x1={300} y1={80} x2={338} y2={80} stroke={C.coralDeep} strokeWidth={2.2} />
        <T x={350} y={80} size={14} weight={800} italic fill={C.coralDeep} anchor="start">r</T>
        <T x={300} y={172} size={15} weight={800} italic>2πr</T>
        <T x={424} y={176} size={15} weight={800} italic fill={C.muted} anchor="start">H</T>
        <T x={300} y={320} size={13} weight={700} fill={C.muted}>mreža valjka — pravougaonik (2πr × H) + dva kruga (r)</T>
      </g>
    );
  }
  if (shape === "cone") {
    return (
      <g>
        <circle cx={158} cy={168} r={62} fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
        <line x1={158} y1={168} x2={220} y2={168} stroke={C.coralDeep} strokeWidth={2.2} />
        <T x={192} y={188} size={14} weight={800} italic fill={C.coralDeep}>r</T>
        <T x={158} y={246} size={13} weight={700} fill={C.muted}>osnova</T>
        <path d="M 356 168 L 512 80 A 168 168 0 0 1 512 256 Z" fill={C.sunSoft} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <T x={448} y={168} size={14} weight={800} fill={C.muted}>omotač</T>
        <T x={418} y={112} size={13} weight={700} fill={C.muted}>s</T>
        <T x={300} y={312} size={13} weight={700} fill={C.muted}>mreža kupe — krug (osnova) + kružni isečak (omotač, poluprečnik s)</T>
      </g>
    );
  }
  if (shape === "pyramid") {
    return (
      <g>
        <polygon points="300,32 238,112 362,112" fill={C.coralSoft} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <polygon points="238,112 272,112 272,218 238,218" fill={C.cream} stroke="none" />
        <polygon points="328,112 362,112 362,218 328,218" fill={C.cream} stroke="none" />
        <polygon points="272,112 328,112 328,218 272,218" fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
        <polygon points="272,218 238,218 222,290 238,290" fill="none" />
        <polygon points="272,218 328,218 300,300" fill={C.coralSoft} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <polygon points="272,112 328,112 300,32" fill={C.coralSoft} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <polygon points="272,112 272,218 196,165" fill={C.coralSoft} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <polygon points="328,112 328,218 404,165" fill={C.coralSoft} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <T x={300} y={170} size={15} weight={800} italic fill={C.cobaltDeep}>B</T>
        <T x={300} y={320} size={13} weight={700} fill={C.muted}>mreža piramide — kvadrat (osnova) + 4 trouglaste bočne strane</T>
      </g>
    );
  }
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={196 + i * 108} y={110} width={108} height={92} fill={i === 1 ? C.cobaltSoft : C.cream} stroke={C.ink} strokeWidth={2.4} />
      ))}
      <polygon points="304,110 412,110 358,38" fill={C.coralSoft} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
      <polygon points="304,202 412,202 358,280" fill={C.coralSoft} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
      <T x={300} y={314} size={13} weight={700} fill={C.muted}>mreža prizme — 3 bočna pravougaonika + 2 trouglaste osnove</T>
    </g>
  );
}

function SolidSection({ shape }: { shape: Extract<Spec, { kind: "solid-section" }>["shape"] }) {
  if (shape === "cube") return <Cube3D section />;
  if (shape === "cylinder") {
    return (
      <g>
        <ellipse cx={300} cy={242} rx={98} ry={30} fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
        <path d="M 202 102 V 242 A 98 30 0 0 0 398 242 V 102" fill={C.cream} stroke={C.ink} strokeWidth={2.4} />
        <ellipse cx={300} cy={102} rx={98} ry={30} fill={C.cream} stroke={C.ink} strokeWidth={2.4} />
        <rect x={202} y={102} width={196} height={140} fill={C.sun} opacity={0.55} stroke={C.coralDeep} strokeWidth={2.6} />
        <line x1={300} y1={102} x2={300} y2={242} stroke={C.coralDeep} strokeWidth={2} strokeDasharray="5 4" />
        <T x={300} y={174} size={14} weight={800} fill={C.coralDeep}>osni presek</T>
        <T x={300} y={308} size={13} weight={700} fill={C.muted}>osni presek valjka je pravougaonik 2r × H</T>
      </g>
    );
  }
  if (shape === "cone") {
    return (
      <g>
        <ellipse cx={300} cy={244} rx={102} ry={31} fill={C.cobaltSoft} stroke={C.ink} strokeWidth={2.4} />
        <path d="M 300 62 L 198 244 A 102 31 0 0 0 402 244 Z" fill={C.cream} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <polygon points="300,62 198,244 402,244" fill={C.sun} opacity={0.65} stroke={C.coralDeep} strokeWidth={2.6} strokeLinejoin="round" />
        <line x1={300} y1={62} x2={300} y2={244} stroke={C.coralDeep} strokeWidth={2} strokeDasharray="5 4" />
        <T x={300} y={170} size={13} weight={800} fill={C.coralDeep}>osni presek</T>
        <T x={300} y={308} size={13} weight={700} fill={C.muted}>osni presek kupe je jednakokraki trougao (osnovica 2r, visina H)</T>
      </g>
    );
  }
  return (
    <g>
      <circle cx={300} cy={170} r={118} fill={C.cobaltSoft} stroke={C.cobalt} strokeWidth={2.8} />
      <ellipse cx={300} cy={170} rx={118} ry={38} fill={C.sun} opacity={0.75} stroke={C.coralDeep} strokeWidth={2.6} />
      <Dot x={300} y={170} r={5} />
      <T x={286} y={190} size={15} weight={800} italic>O</T>
      <T x={300} y={122} size={14} weight={800} fill={C.coralDeep}>veliki krug</T>
      <T x={300} y={312} size={13} weight={700} fill={C.muted}>presek lopte kroz centar je veliki krug poluprečnika r</T>
    </g>
  );
}

export function renderSolidDiagram(spec: Spec): ReactNode {
  switch (spec.kind) {
    case "solid":
      return <SolidFigure shape={spec.shape} />;
    case "solid-net":
      return <SolidNet shape={spec.shape} />;
    case "solid-section":
      return <SolidSection shape={spec.shape} />;
    default:
      return null;
  }
}
