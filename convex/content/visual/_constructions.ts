import type { GeometryDiagram } from "../../schema/diagram.ts";

/**
 * Authoring helpers for ruler-and-compass constructions. Coordinates are
 * computed in code (circle intersections, centres) so diagrams stay exact.
 * A construction is a list of steps; each step adds a layer of marks. Step n
 * shows layers 1..n with the newest layer highlighted.
 */

type G = GeometryDiagram;
export type Pt = G["points"][number];
type Seg = NonNullable<G["segments"]>[number];
type Arc = NonNullable<G["arcs"]>[number];
type Circ = NonNullable<G["circles"]>[number];
type Ang = NonNullable<G["angles"]>[number];
type Poly = NonNullable<G["polygons"]>[number];
type Compass = NonNullable<Pt["labelPos"]>;

export type Layer = {
  points?: Pt[];
  segments?: Seg[];
  arcs?: Arc[];
  circles?: Circ[];
  angles?: Ang[];
  polygons?: Poly[];
};
export type ConstructionStep = { text: string; add: Layer };
export type XY = { x: number; y: number };

const round = (n: number) => Math.round(n * 1000) / 1000;

export const xy = (x: number, y: number): XY => ({ x, y });
export const dist = (a: XY, b: XY) => Math.hypot(b.x - a.x, b.y - a.y);
export const angleDeg = (c: XY, p: XY) =>
  (Math.atan2(p.y - c.y, p.x - c.x) * 180) / Math.PI;
export const polar = (c: XY, r: number, deg: number): XY => ({
  x: c.x + r * Math.cos((deg * Math.PI) / 180),
  y: c.y + r * Math.sin((deg * Math.PI) / 180),
});
export const lerp = (a: XY, b: XY, t: number): XY => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
});

/** Where two circles cross: [left of the direction c1→c2, right of it]. */
export function cc(c1: XY, r1: number, c2: XY, r2: number): [XY, XY] {
  const d = dist(c1, c2);
  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(r1 * r1 - a * a, 0));
  const ux = (c2.x - c1.x) / d;
  const uy = (c2.y - c1.y) / d;
  const m = { x: c1.x + a * ux, y: c1.y + a * uy };
  return [
    { x: m.x - h * uy, y: m.y + h * ux },
    { x: m.x + h * uy, y: m.y - h * ux },
  ];
}

export function circumcentre(a: XY, b: XY, c: XY): XY {
  const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
  const sa = a.x * a.x + a.y * a.y;
  const sb = b.x * b.x + b.y * b.y;
  const sc = c.x * c.x + c.y * c.y;
  return {
    x: (sa * (b.y - c.y) + sb * (c.y - a.y) + sc * (a.y - b.y)) / d,
    y: (sa * (c.x - b.x) + sb * (a.x - c.x) + sc * (b.x - a.x)) / d,
  };
}

export function incentre(a: XY, b: XY, c: XY): { at: XY; r: number } {
  const la = dist(b, c);
  const lb = dist(a, c);
  const lc = dist(a, b);
  const p = la + lb + lc;
  const at = {
    x: (la * a.x + lb * b.x + lc * c.x) / p,
    y: (la * a.y + lb * b.y + lc * c.y) / p,
  };
  const s = p / 2;
  const area = Math.sqrt(s * (s - la) * (s - lb) * (s - lc));
  return { at, r: area / s };
}

/** Foot of the perpendicular from p to the line through a and b. */
export function foot(p: XY, a: XY, b: XY): XY {
  const t =
    ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / dist(a, b) ** 2;
  return lerp(a, b, t);
}

/** Labelled point. */
export const pt = (
  id: string,
  at: XY,
  labelPos?: Compass,
  label: string = id,
): Pt => ({
  id,
  x: round(at.x),
  y: round(at.y),
  label,
  ...(labelPos ? { labelPos } : {}),
});

/** Unlabelled dot (e.g. where arcs cross). */
export const dot = (id: string, at: XY): Pt => ({
  id,
  x: round(at.x),
  y: round(at.y),
});

/** Invisible point, used as the far end of an extended line. */
export const ghost = (id: string, at: XY): Pt => ({
  id,
  x: round(at.x),
  y: round(at.y),
  hidden: true,
});

export const seg = (
  from: string,
  to: string,
  extra: Omit<Seg, "from" | "to"> = {},
): Seg => ({ from, to, ...extra });

/** Short compass arc centred at `c` passing through `through`. */
export function arcThru(center: string, c: XY, through: XY, spread = 16): Arc {
  const a = angleDeg(c, through);
  return {
    center,
    radius: round(dist(c, through)),
    from: round(a - spread),
    to: round(a + spread),
  };
}

/** Compass arc centred at `c` through p1 and p2, going the short way round (radius |c p1|). */
export function arcBetween(
  center: string,
  c: XY,
  p1: XY,
  p2: XY,
  pad = 8,
): Arc {
  const sweep = (angleDeg(c, p2) - angleDeg(c, p1) + 360) % 360;
  return sweep > 180
    ? arcSpan(center, c, p2, p1, pad)
    : arcSpan(center, c, p1, p2, pad);
}

/** Compass arc centred at `c` sweeping anticlockwise from point p1 round to p2 (radius |c p1|). */
export function arcSpan(center: string, c: XY, p1: XY, p2: XY, pad = 8): Arc {
  const a1 = angleDeg(c, p1);
  let a2 = angleDeg(c, p2);
  if (a2 < a1) a2 += 360;
  return {
    center,
    radius: round(dist(c, p1)),
    from: round(a1 - pad),
    to: round(a2 + pad),
  };
}

const emph = <T extends object>(items: T[] | undefined, on: boolean): T[] =>
  (items ?? []).map((i) => (on ? { ...i, emphasis: true } : i));

function combine(layers: Layer[], highlightLast: boolean): Required<Layer> {
  const out: Required<Layer> = {
    points: [],
    segments: [],
    arcs: [],
    circles: [],
    angles: [],
    polygons: [],
  };
  layers.forEach((l, i) => {
    const on = highlightLast && i === layers.length - 1;
    out.points.push(...emph(l.points, on));
    out.segments.push(...emph(l.segments, on));
    out.arcs.push(...emph(l.arcs, on));
    out.circles.push(...emph(l.circles, on));
    out.angles.push(...(l.angles ?? []));
    out.polygons.push(...(l.polygons ?? []));
  });
  return out;
}

function toDiagram(
  l: Required<Layer>,
  extraPoints: Pt[] = [],
  caption?: string,
): GeometryDiagram {
  return {
    type: "geometry",
    ...(caption ? { caption } : {}),
    points: [...l.points, ...extraPoints],
    ...(l.polygons.length ? { polygons: l.polygons } : {}),
    ...(l.segments.length ? { segments: l.segments } : {}),
    ...(l.angles.length ? { angles: l.angles } : {}),
    ...(l.circles.length ? { circles: l.circles } : {}),
    ...(l.arcs.length ? { arcs: l.arcs } : {}),
  };
}

/** Two invisible corner points so every step of a construction uses the same scale. */
function frame(all: Required<Layer>): Pt[] {
  const byId = new Map(all.points.map((p) => [p.id, p]));
  const xs: number[] = [];
  const ys: number[] = [];
  for (const p of all.points) {
    xs.push(p.x);
    ys.push(p.y);
  }
  for (const c of all.circles) {
    const p = byId.get(c.center);
    if (!p) continue;
    xs.push(p.x - c.radius, p.x + c.radius);
    ys.push(p.y - c.radius, p.y + c.radius);
  }
  for (const a of all.arcs) {
    const p = byId.get(a.center);
    if (!p) continue;
    for (let t = a.from; t <= a.to; t += (a.to - a.from) / 8 || 1) {
      const q = polar(p, a.radius, t);
      xs.push(q.x);
      ys.push(q.y);
    }
  }
  return [
    ghost("frameMin", xy(Math.min(...xs), Math.min(...ys))),
    ghost("frameMax", xy(Math.max(...xs), Math.max(...ys))),
  ];
}

/** Step-by-step construction for a lesson: one diagram per step, newest marks highlighted. */
export function construction(title: string, steps: ConstructionStep[]) {
  const layers = steps.map((s) => s.add);
  const bounds = frame(combine(layers, false));
  return {
    title,
    steps: steps.map((s, i) => ({
      text: s.text,
      diagram: toDiagram(combine(layers.slice(0, i + 1), true), bounds),
    })),
  };
}

/** The construction after its first `n` steps (all of them by default), without highlighting. */
export function stage(
  steps: ConstructionStep[],
  n: number = steps.length,
  caption?: string,
): GeometryDiagram {
  return toDiagram(
    combine(
      steps.slice(0, n).map((s) => s.add),
      false,
    ),
    [],
    caption,
  );
}

/** Collapse earlier steps into one "set-up" step, e.g. "Construct 60° as before". */
export function asSetup(
  text: string,
  steps: ConstructionStep[],
): ConstructionStep {
  // Angle marks are dropped so the new step's marks are not crowded
  const all = combine(
    steps.map((s) => s.add),
    false,
  );
  return { text, add: { ...all, angles: [] } };
}

/** Of two crossing points, the one further from `o` (e.g. away from an angle's vertex). */
export const farFrom = (o: XY, pair: [XY, XY]): XY =>
  dist(o, pair[0]) > dist(o, pair[1]) ? pair[0] : pair[1];
