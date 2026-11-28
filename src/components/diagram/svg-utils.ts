export type Vec = { x: number; y: number };

export const add = (a: Vec, b: Vec): Vec => ({ x: a.x + b.x, y: a.y + b.y });
export const sub = (a: Vec, b: Vec): Vec => ({ x: a.x - b.x, y: a.y - b.y });
export const scale = (a: Vec, k: number): Vec => ({ x: a.x * k, y: a.y * k });
export const len = (a: Vec): number => Math.hypot(a.x, a.y);
export const unit = (a: Vec): Vec => {
  const l = len(a);
  return l === 0 ? { x: 0, y: 0 } : scale(a, 1 / l);
};
export const mid = (a: Vec, b: Vec): Vec => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

/** Interior angle arc of radius r at c between rays to a and b, plus its bisector direction. */
export function arcPath(c: Vec, r: number, a: Vec, b: Vec): { d: string; bisector: Vec } {
  const ua = unit(sub(a, c));
  const ub = unit(sub(b, c));
  const start = add(c, scale(ua, r));
  const end = add(c, scale(ub, r));
  // Choose the short way round
  const cross = ua.x * ub.y - ua.y * ub.x;
  const sweep = cross > 0 ? 1 : 0;
  const bis = unit(add(ua, ub));
  return {
    d: `M ${start.x} ${start.y} A ${r} ${r} 0 0 ${sweep} ${end.x} ${end.y}`,
    bisector: len(bis) === 0 ? { x: -ua.y, y: ua.x } : bis,
  };
}

export function centroid(points: Vec[]): Vec {
  if (points.length === 0) return { x: 0, y: 0 };
  const s = points.reduce((acc, p) => add(acc, p), { x: 0, y: 0 });
  return scale(s, 1 / points.length);
}

/** A "nice" axis step (1, 2, 5 × 10ⁿ) giving roughly `target` intervals. */
export function niceStep(span: number, target = 5): number {
  if (span <= 0) return 1;
  const raw = span / target;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const n = raw / pow;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return m * pow;
}

/** Tick values from min to max (inclusive) at `step`, free of float drift. */
export function ticks(min: number, max: number, step: number): number[] {
  const out: number[] = [];
  const start = Math.ceil(min / step - 1e-9);
  const end = Math.floor(max / step + 1e-9);
  for (let i = start; i <= end; i++) out.push(Number((i * step).toFixed(6)));
  return out;
}

export const fmt = (n: number): string =>
  Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)));

export const COMPASS: Record<string, Vec> = {
  n: { x: 0, y: -1 },
  s: { x: 0, y: 1 },
  e: { x: 1, y: 0 },
  w: { x: -1, y: 0 },
  ne: { x: 0.75, y: -0.75 },
  nw: { x: -0.75, y: -0.75 },
  se: { x: 0.75, y: 0.75 },
  sw: { x: -0.75, y: 0.75 },
};

/** Ordered chart palette classes, theme-aware via CSS variables. */
export const CHART_FILLS = [
  "fill-chart-1",
  "fill-chart-2",
  "fill-chart-4",
  "fill-chart-5",
  "fill-chart-3",
] as const;
