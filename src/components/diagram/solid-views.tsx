import type { BlocksDiagram, SolidDiagram } from "@/convex/schema/diagram.ts";
import SvgFrame from "./svg-frame.tsx";
import SvgText from "./svg-text.tsx";
import { Line } from "./solid-parts.tsx";
import { EDGE, FACE, INSIDE, TOP, pts, type P } from "./solid-style.ts";
import CompositeSolid from "./composite-solid.tsx";

/** Oblique cuboid or cube with hidden edges dashed. */
function Box({ d }: { d: SolidDiagram }) {
  const [l, w, h] = d.shape === "cube" ? [1, 1, 1] : [d.dims?.[0] ?? 1.6, d.dims?.[1] ?? 0.9, d.dims?.[2] ?? 1];
  const k = 150 / Math.max(l, h, w);
  const L = l * k;
  const H = h * k;
  const D = w * k * 0.55;
  const ox = 50;
  const oy = 40 + D * 0.7;
  const dx = D * 0.87;
  const dy = -D * 0.5;
  const f: P[] = [[ox, oy], [ox + L, oy], [ox + L, oy + H], [ox, oy + H]];
  const b: P[] = f.map(([x, y]) => [x + dx, y + dy]);
  const lab = d.labels ?? {};
  const open = d.variant === "openTop";
  return (
    <SvgFrame width={ox + L + dx + 70} height={oy + H + 40} label={d.caption ?? d.shape}>
      <polygon points={pts([f[0], f[1], b[1], b[0]])} className={open ? INSIDE : TOP} />
      <polygon points={pts([f[1], b[1], b[2], f[2]])} className={FACE} />
      <polygon points={pts(f)} className={FACE} />
      {/* Hidden edges meet at the back-bottom-left corner */}
      <Line a={b[3]} b={b[0]} hidden />
      <Line a={b[3]} b={b[2]} hidden />
      <Line a={b[3]} b={f[3]} hidden />
      <polygon points={pts(f)} fill="none" className={EDGE} strokeWidth={2} strokeLinejoin="round" />
      <Line a={f[0]} b={b[0]} />
      <Line a={f[1]} b={b[1]} />
      <Line a={f[2]} b={b[2]} />
      <Line a={b[0]} b={b[1]} />
      <Line a={b[1]} b={b[2]} />
      {lab.length && <SvgText x={ox + L / 2} y={oy + H + 16} size={12}>{lab.length}</SvgText>}
      {lab.height && <SvgText x={ox - 10} y={oy + H / 2} anchor="end" size={12}>{lab.height}</SvgText>}
      {lab.width && (
        <SvgText x={ox + L + dx / 2 + 10} y={oy + H + dy / 2 + 6} anchor="start" size={12}>
          {lab.width}
        </SvgText>
      )}
    </SvgFrame>
  );
}

function Cylinder({ d }: { d: SolidDiagram }) {
  const cx = 130;
  const rx = 70;
  const ry = 20;
  const top = 55;
  const bot = 225;
  const lab = d.labels ?? {};
  const open = d.variant === "openTop" || d.variant === "openEnds";
  const hollow = d.variant === "hollow";
  const irx = rx * 0.58;
  const iry = ry * 0.58;
  // Radius labels sit above the rim so they never cover the ellipses
  const labelY = top - ry - 12;
  return (
    <SvgFrame width={290} height={275} label={d.caption ?? "Cylinder"}>
      <path d={`M ${cx - rx} ${top} L ${cx - rx} ${bot} A ${rx} ${ry} 0 0 0 ${cx + rx} ${bot} L ${cx + rx} ${top} Z`} className={FACE} />
      <path d={`M ${cx - rx} ${bot} A ${rx} ${ry} 0 0 1 ${cx + rx} ${bot}`} fill="none" className={EDGE} strokeWidth={1.2} strokeDasharray="5 4" />
      <path d={`M ${cx - rx} ${bot} A ${rx} ${ry} 0 0 0 ${cx + rx} ${bot}`} fill="none" className={EDGE} strokeWidth={2} />
      {/* Open: no lid, so the top is a rim with the dark inside showing */}
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} className={`${open ? INSIDE : TOP} ${EDGE}`} strokeWidth={2} />
      {hollow && (
        <>
          <ellipse cx={cx} cy={top} rx={irx} ry={iry} className={`${INSIDE} ${EDGE}`} strokeWidth={1.6} />
          {/* The hole runs right through: its walls are hidden inside */}
          <Line a={[cx - irx, top]} b={[cx - irx, bot]} hidden />
          <Line a={[cx + irx, top]} b={[cx + irx, bot]} hidden />
          <path d={`M ${cx - irx} ${bot} A ${irx} ${iry} 0 0 0 ${cx + irx} ${bot}`} fill="none" className={EDGE} strokeWidth={1.2} strokeDasharray="5 4" />
        </>
      )}
      <Line a={[cx - rx, top]} b={[cx - rx, bot]} />
      <Line a={[cx + rx, top]} b={[cx + rx, bot]} />
      <circle cx={cx} cy={top} r={2.5} className="fill-foreground" />
      <Line a={[cx, top]} b={[cx + rx, top]} hidden />
      {hollow && <Line a={[cx, top]} b={[cx - irx, top]} hidden />}
      {lab.radius && <SvgText x={cx + rx / 2 + 8} y={hollow ? labelY : top - 12} size={12}>{lab.radius}</SvgText>}
      {lab.innerRadius && <SvgText x={cx - irx / 2 - 8} y={labelY} size={12}>{lab.innerRadius}</SvgText>}
      {lab.height && <SvgText x={cx + rx + 10} y={(top + bot) / 2} anchor="start" size={12}>{lab.height}</SvgText>}
    </SvgFrame>
  );
}

function Cone({ d }: { d: SolidDiagram }) {
  const cx = 130;
  const rx = 75;
  const ry = 20;
  const apex: P = [cx, 30];
  const base = 210;
  const lab = d.labels ?? {};
  return (
    <SvgFrame width={290} height={255} label={d.caption ?? "Cone"}>
      <path d={`M ${apex[0]} ${apex[1]} L ${cx - rx} ${base} A ${rx} ${ry} 0 0 0 ${cx + rx} ${base} Z`} className={FACE} />
      <path d={`M ${cx - rx} ${base} A ${rx} ${ry} 0 0 1 ${cx + rx} ${base}`} fill="none" className={EDGE} strokeWidth={1.2} strokeDasharray="5 4" />
      <path d={`M ${cx - rx} ${base} A ${rx} ${ry} 0 0 0 ${cx + rx} ${base}`} fill="none" className={EDGE} strokeWidth={2} />
      <Line a={apex} b={[cx - rx, base]} />
      <Line a={apex} b={[cx + rx, base]} />
      <Line a={apex} b={[cx, base]} hidden />
      <Line a={[cx, base]} b={[cx + rx, base]} hidden />
      <polyline points={pts([[cx, base - 10], [cx + 10, base - 10], [cx + 10, base]])} fill="none" className={EDGE} strokeWidth={1.2} />
      {lab.height && <SvgText x={cx + 6} y={base - 45} anchor="start" size={12}>{lab.height}</SvgText>}
      {lab.slant && <SvgText x={cx + rx / 2 + 16} y={(apex[1] + base) / 2 - 6} anchor="start" size={12}>{lab.slant}</SvgText>}
      {lab.radius && <SvgText x={cx + rx / 2} y={base + 30} size={12}>{lab.radius}</SvgText>}
    </SvgFrame>
  );
}

function Pyramid({ d }: { d: SolidDiagram }) {
  // Square base drawn obliquely, apex above the centre
  const f: P[] = [[50, 210], [210, 210]];
  const bk: P[] = [[100, 175], [260, 175]];
  const centre: P = [155, 192];
  const apex: P = [155, 40];
  const lab = d.labels ?? {};
  return (
    <SvgFrame width={300} height={245} label={d.caption ?? "Pyramid"}>
      <polygon points={pts([apex, f[0], f[1]])} className={FACE} />
      <polygon points={pts([apex, f[1], bk[1]])} className={TOP} />
      <Line a={bk[0]} b={f[0]} hidden />
      <Line a={bk[0]} b={bk[1]} hidden />
      <Line a={apex} b={bk[0]} hidden />
      <Line a={apex} b={centre} hidden />
      <Line a={f[0]} b={f[1]} />
      <Line a={f[1]} b={bk[1]} />
      <Line a={apex} b={f[0]} />
      <Line a={apex} b={f[1]} />
      <Line a={apex} b={bk[1]} />
      {lab.length && <SvgText x={130} y={226} size={12}>{lab.length}</SvgText>}
      {lab.width && <SvgText x={246} y={200} anchor="start" size={12}>{lab.width}</SvgText>}
      {lab.height && <SvgText x={148} y={120} anchor="end" size={12}>{lab.height}</SvgText>}
      {lab.slant && <SvgText x={196} y={118} anchor="start" size={12}>{lab.slant}</SvgText>}
    </SvgFrame>
  );
}

function Prism({ d }: { d: SolidDiagram }) {
  // Triangular cross-section at the front, extruded back
  const f: P[] = [[40, 200], [170, 200], [105, 90]];
  const off: P = [100, -50];
  const b = f.map(([x, y]) => [x + off[0], y + off[1]] as P);
  const lab = d.labels ?? {};
  return (
    <SvgFrame width={310} height={240} label={d.caption ?? "Triangular prism"}>
      <polygon points={pts([f[1], b[1], b[2], f[2]])} className={TOP} />
      <polygon points={pts(f)} className={FACE} />
      <Line a={f[0]} b={b[0]} hidden />
      <Line a={b[0]} b={b[1]} hidden />
      <Line a={b[0]} b={b[2]} hidden />
      <polygon points={pts(f)} fill="none" className={EDGE} strokeWidth={2} strokeLinejoin="round" />
      <Line a={f[1]} b={b[1]} />
      <Line a={f[2]} b={b[2]} />
      <Line a={b[1]} b={b[2]} />
      <Line a={f[2]} b={[105, 200]} hidden />
      {lab.width && <SvgText x={105} y={216} size={12}>{lab.width}</SvgText>}
      {lab.height && <SvgText x={98} y={150} anchor="end" size={12}>{lab.height}</SvgText>}
      {lab.length && <SvgText x={232} y={184} anchor="start" size={12}>{lab.length}</SvgText>}
    </SvgFrame>
  );
}

function Sphere({ d }: { d: SolidDiagram }) {
  const cx = 130;
  const cy = d.shape === "hemisphere" ? 70 : 130;
  const r = 95;
  const hemi = d.shape === "hemisphere";
  const lab = d.labels ?? {};
  const hollow = d.variant === "hollow";
  const ir = r * 0.62;
  return (
    <SvgFrame width={270} height={hemi ? 190 : 260} label={d.caption ?? d.shape}>
      {hemi ? (
        <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy} Z`} className={`${FACE} ${EDGE}`} strokeWidth={2} />
      ) : (
        <circle cx={cx} cy={cy} r={r} className={`${FACE} ${EDGE}`} strokeWidth={2} />
      )}
      {/* A hollow hemisphere is a bowl: the rim is a ring with the inside showing */}
      {hemi && hollow && (
        <>
          <ellipse cx={cx} cy={cy} rx={r} ry={24} className={`${TOP} ${EDGE}`} strokeWidth={2} />
          <ellipse cx={cx} cy={cy} rx={ir} ry={24 * 0.62} className={`${INSIDE} ${EDGE}`} strokeWidth={1.6} />
        </>
      )}
      {!hemi && hollow && <circle cx={cx} cy={cy} r={ir} fill="none" className={EDGE} strokeWidth={1.2} strokeDasharray="5 4" />}
      {!(hemi && hollow) && (
        <>
          <path d={`M ${cx - r} ${cy} A ${r} ${24} 0 0 0 ${cx + r} ${cy}`} fill="none" className={EDGE} strokeWidth={1.6} />
          <path
            d={`M ${cx - r} ${cy} A ${r} ${24} 0 0 1 ${cx + r} ${cy}`}
            fill="none"
            className={hemi ? `${TOP} ${EDGE}` : EDGE}
            strokeWidth={hemi ? 2 : 1.2}
            strokeDasharray={hemi ? undefined : "5 4"}
          />
        </>
      )}
      <circle cx={cx} cy={cy} r={2.5} className="fill-foreground" />
      <Line a={[cx, cy]} b={[cx + r, cy]} hidden />
      {hollow && <Line a={[cx, cy]} b={[cx - ir, cy]} hidden />}
      {lab.radius && <SvgText x={cx + r / 2} y={hemi && hollow ? cy - 38 : cy - 12} size={12}>{lab.radius}</SvgText>}
      {lab.innerRadius && <SvgText x={cx - ir / 2} y={hemi && hollow ? cy - 38 : cy - 12} size={12}>{lab.innerRadius}</SvgText>}
    </SvgFrame>
  );
}

export function SolidView({ diagram }: { diagram: SolidDiagram }) {
  switch (diagram.shape) {
    case "cube":
    case "cuboid":
      return <Box d={diagram} />;
    case "cylinder":
      return <Cylinder d={diagram} />;
    case "cone":
      return <Cone d={diagram} />;
    case "pyramid":
      return <Pyramid d={diagram} />;
    case "triangularPrism":
      return <Prism d={diagram} />;
    case "sphere":
    case "hemisphere":
      return <Sphere d={diagram} />;
    case "cylinderHemisphere":
    case "coneHemisphere":
    case "cylinderCone":
      return <CompositeSolid d={diagram} />;
  }
}

/** Isometric unit cubes, drawn back to front so nearer cubes overlap correctly. */
export function BlocksView({ diagram }: { diagram: BlocksDiagram }) {
  const a = 30;
  const cos = a * 0.866;
  const sin = a * 0.5;
  const rows = diagram.heights.length;
  const cols = Math.max(0, ...diagram.heights.map((r) => r.length));
  const maxH = Math.max(1, ...diagram.heights.flat());
  const ox = rows * cos + 16;
  const oy = maxH * a + 16;
  const P = (c: number, r: number, z: number): P => [ox + (c - r) * cos, oy + (c + r) * sin - z * a];
  const cubes: { c: number; r: number; z: number }[] = [];
  diagram.heights.forEach((row, r) =>
    row.forEach((h, c) => {
      for (let z = 0; z < h; z++) cubes.push({ c, r, z });
    }),
  );
  // Painter's order: the viewer looks from +c, +r, +z, so draw far cubes first
  cubes.sort((a, b) => a.c + a.r + a.z - (b.c + b.r + b.z) || a.z - b.z);
  return (
    <SvgFrame width={(rows + cols) * cos + 32} height={oy + (rows + cols) * sin + 16} label={diagram.caption ?? "Stack of cubes"} maxWidth={360}>
      {cubes.map(({ c, r, z }) => (
        <g key={`${c}-${r}-${z}`} className="stroke-foreground" strokeWidth={1.4} strokeLinejoin="round">
          <polygon points={pts([P(c, r, z + 1), P(c + 1, r, z + 1), P(c + 1, r + 1, z + 1), P(c, r + 1, z + 1)])} className="fill-accent" />
          <polygon points={pts([P(c + 1, r, z + 1), P(c + 1, r + 1, z + 1), P(c + 1, r + 1, z), P(c + 1, r, z)])} className="fill-chart-5" />
          <polygon points={pts([P(c, r + 1, z + 1), P(c + 1, r + 1, z + 1), P(c + 1, r + 1, z), P(c, r + 1, z)])} className="fill-chart-4" />
        </g>
      ))}
    </SvgFrame>
  );
}
