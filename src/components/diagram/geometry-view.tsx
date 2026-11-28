import type { GeometryDiagram } from "@/convex/schema/diagram.ts";
import { cn } from "@/lib/utils.ts";
import SvgFrame from "./svg-frame.tsx";
import SvgText from "./svg-text.tsx";
import GeometryRegions from "./geometry-regions.tsx";
import { add, arcPath, centroid, COMPASS, len, mid, scale, sub, unit, type Vec } from "./svg-utils.ts";

const PAD = 36;
const TARGET = 300;

/** Fits math coordinates (y up) into an SVG box (y down). */
function makeProjector(d: GeometryDiagram) {
  const xs = d.points.map((p) => p.x);
  const ys = d.points.map((p) => p.y);
  // Circles extend the bounds beyond their centres
  for (const c of [...(d.circles ?? []), ...(d.regions ?? []).flatMap((r) => (r.kind === "circle" ? [r] : []))]) {
    const p = d.points.find((q) => q.id === c.center);
    if (!p) continue;
    xs.push(p.x - c.radius, p.x + c.radius);
    ys.push(p.y - c.radius, p.y + c.radius);
  }
  // Compass arcs: include sampled points along each arc
  for (const a of d.arcs ?? []) {
    const p = d.points.find((q) => q.id === a.center);
    if (!p) continue;
    for (const t of arcSamples(a.from, a.to)) {
      xs.push(p.x + a.radius * Math.cos(t));
      ys.push(p.y + a.radius * Math.sin(t));
    }
  }
  // Sectors and segments: include sampled points along the curved edge
  for (const r of d.regions ?? []) {
    if (r.kind !== "sector" && r.kind !== "segment") continue;
    const c = d.points.find((q) => q.id === r.center);
    const a = d.points.find((q) => q.id === r.from);
    const b = d.points.find((q) => q.id === r.to);
    if (!c || !a || !b) continue;
    const rad = Math.hypot(a.x - c.x, a.y - c.y);
    const deg = (q: { x: number; y: number }) => (Math.atan2(q.y - c.y, q.x - c.x) * 180) / Math.PI;
    for (const t of arcSamples(deg(a), deg(b))) {
      xs.push(c.x + rad * Math.cos(t));
      ys.push(c.y + rad * Math.sin(t));
    }
  }
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const spanX = Math.max(maxX - minX, 1e-6);
  const spanY = Math.max(maxY - minY, 1e-6);
  const k = TARGET / Math.max(spanX, spanY);
  const width = spanX * k + PAD * 2;
  const height = spanY * k + PAD * 2;
  const project = (x: number, y: number): Vec => ({
    x: PAD + (x - minX) * k,
    y: PAD + (maxY - y) * k,
  });
  return { project, k, width, height };
}

/** Radian angles along an anticlockwise arc from `from`° to `to`°. */
function arcSamples(from: number, to: number): number[] {
  const end = to < from ? to + 360 : to;
  const n = 12;
  return Array.from({ length: n + 1 }, (_, i) => ((from + ((end - from) * i) / n) * Math.PI) / 180);
}

// Marks added in the current construction step are drawn in the primary colour
const strokeFor = (emphasis?: boolean) => (emphasis ? "stroke-primary" : "stroke-foreground");

function Ticks({ a, b, n }: { a: Vec; b: Vec; n: number }) {
  const m = mid(a, b);
  const dir = unit(sub(b, a));
  const nrm = { x: -dir.y, y: dir.x };
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const c = add(m, scale(dir, (i - (n - 1) / 2) * 5));
        const p1 = add(c, scale(nrm, 6));
        const p2 = add(c, scale(nrm, -6));
        return <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} className="stroke-foreground" strokeWidth={1.5} />;
      })}
    </>
  );
}

function ParallelMarks({ a, b, n }: { a: Vec; b: Vec; n: number }) {
  const m = mid(a, b);
  const dir = unit(sub(b, a));
  const nrm = { x: -dir.y, y: dir.x };
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const tip = add(m, scale(dir, (i - (n - 1) / 2) * 7 + 4));
        const back = add(tip, scale(dir, -7));
        const l = add(back, scale(nrm, 5));
        const r = add(back, scale(nrm, -5));
        return (
          <polyline
            key={i}
            points={`${l.x},${l.y} ${tip.x},${tip.y} ${r.x},${r.y}`}
            fill="none"
            className="stroke-foreground"
            strokeWidth={1.5}
          />
        );
      })}
    </>
  );
}

export default function GeometryView({ diagram }: { diagram: GeometryDiagram }) {
  const { project, k, width, height } = makeProjector(diagram);
  const pts = new Map(diagram.points.map((p) => [p.id, project(p.x, p.y)]));
  const center = centroid([...pts.values()]);
  const get = (id: string): Vec => pts.get(id) ?? center;

  return (
    <SvgFrame width={width} height={height} label={diagram.caption ?? "Geometry diagram"}>
      <defs>
        <marker id="geo-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-foreground" />
        </marker>
      </defs>

      {diagram.regions && <GeometryRegions regions={diagram.regions} get={get} k={k} />}

      {diagram.circles?.map((c, i) => {
        const p = get(c.center);
        return (
          <circle
            key={`c${i}`}
            cx={p.x}
            cy={p.y}
            r={c.radius * k}
            className={cn(c.shaded ? "fill-primary/15" : "fill-none", strokeFor(c.emphasis))}
            strokeWidth={c.emphasis ? 2.4 : 1.8}
          />
        );
      })}

      {diagram.arcs?.map((a, i) => {
        const c = diagram.points.find((q) => q.id === a.center);
        if (!c) return null;
        const end = a.to < a.from ? a.to + 360 : a.to;
        const at = (deg: number) =>
          project(c.x + a.radius * Math.cos((deg * Math.PI) / 180), c.y + a.radius * Math.sin((deg * Math.PI) / 180));
        const s0 = at(a.from);
        const s1 = at(end);
        const r = a.radius * k;
        const large = end - a.from > 180 ? 1 : 0;
        return (
          <path
            key={`arc${i}`}
            d={`M ${s0.x} ${s0.y} A ${r} ${r} 0 ${large} 0 ${s1.x} ${s1.y}`}
            fill="none"
            className={strokeFor(a.emphasis)}
            strokeWidth={a.emphasis ? 2.2 : 1.4}
            strokeLinecap="round"
          />
        );
      })}

      {diagram.sectors?.map((s, i) => {
        const c = get(s.center);
        const a = get(s.from);
        const b = get(s.to);
        const r = len(sub(a, c));
        const ua = unit(sub(a, c));
        const ub = unit(sub(b, c));
        // Anticlockwise in maths = clockwise sweep flag 0 in SVG (y flipped)
        const angA = Math.atan2(-ua.y, ua.x);
        let angB = Math.atan2(-ub.y, ub.x);
        if (angB < angA) angB += Math.PI * 2;
        const large = angB - angA > Math.PI ? 1 : 0;
        const end = add(c, scale(ub, r));
        return (
          <path
            key={`s${i}`}
            d={`M ${c.x} ${c.y} L ${a.x} ${a.y} A ${r} ${r} 0 ${large} 0 ${end.x} ${end.y} Z`}
            className={s.shaded ? "fill-accent/40 stroke-foreground" : "fill-none stroke-foreground"}
            strokeWidth={1.8}
          />
        );
      })}

      {diagram.polygons?.map((poly, i) => (
        <polygon
          key={`p${i}`}
          points={poly.points.map((id) => `${get(id).x},${get(id).y}`).join(" ")}
          className={poly.shaded ? "fill-primary/15 stroke-foreground" : "fill-primary/5 stroke-foreground"}
          strokeWidth={2}
          strokeLinejoin="round"
        />
      ))}

      {diagram.segments?.map((s, i) => {
        const a = get(s.from);
        const b = get(s.to);
        return (
          <g key={`l${i}`}>
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className={strokeFor(s.emphasis)}
              strokeWidth={s.emphasis ? 2.6 : s.dashed ? 1.5 : 2}
              strokeDasharray={s.dashed ? "6 4" : undefined}
              markerEnd={s.arrow ? "url(#geo-arrow)" : undefined}
            />
            {s.ticks ? <Ticks a={a} b={b} n={s.ticks} /> : null}
            {s.parallel ? <ParallelMarks a={a} b={b} n={s.parallel} /> : null}
          </g>
        );
      })}

      {diagram.angles?.map((ang, i) => {
        const c = get(ang.vertex);
        const a = get(ang.from);
        const b = get(ang.to);
        if (ang.right) {
          const ua = scale(unit(sub(a, c)), 13);
          const ub = scale(unit(sub(b, c)), 13);
          const p1 = add(c, ua);
          const p2 = add(add(c, ua), ub);
          const p3 = add(c, ub);
          return (
            <polyline
              key={`a${i}`}
              points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`}
              fill="none"
              className="stroke-foreground"
              strokeWidth={1.5}
            />
          );
        }
        const { d, bisector } = arcPath(c, 22, a, b);
        const lp = add(c, scale(bisector, 38));
        return (
          <g key={`a${i}`}>
            <path d={d} fill="none" className="stroke-primary" strokeWidth={1.8} />
            {ang.label && (
              <SvgText x={lp.x} y={lp.y} className="fill-primary" size={12}>
                {ang.label}
              </SvgText>
            )}
          </g>
        );
      })}

      {diagram.segments?.map((s, i) => {
        if (!s.label) return null;
        const a = get(s.from);
        const b = get(s.to);
        const m = mid(a, b);
        const dir = unit(sub(b, a));
        let nrm: Vec = { x: dir.y, y: -dir.x };
        if (s.labelSide === "left") nrm = { x: dir.y, y: -dir.x };
        else if (s.labelSide === "right") nrm = { x: -dir.y, y: dir.x };
        else {
          // Default: push the label away from the figure's centre
          const away = sub(m, center);
          if (nrm.x * away.x + nrm.y * away.y < 0) nrm = scale(nrm, -1);
        }
        const lp = add(m, scale(nrm, 15));
        return (
          <SvgText key={`sl${i}`} x={lp.x} y={lp.y} size={12}>
            {s.label}
          </SvgText>
        );
      })}

      {diagram.texts?.map((t, i) => {
        const pos = project(t.x, t.y);
        return (
          <SvgText key={`t${i}`} x={pos.x} y={pos.y} size={12}>
            {t.text}
          </SvgText>
        );
      })}

      {diagram.points.map((p) => {
        const pos = get(p.id);
        const dir = p.labelPos ? COMPASS[p.labelPos] : unit(sub(pos, center));
        const lp = add(pos, scale(len(dir) === 0 ? { x: 0, y: -1 } : dir, 15));
        return (
          <g key={p.id}>
            {!p.hidden && (
              <circle cx={pos.x} cy={pos.y} r={p.emphasis ? 3.6 : 2.6} className={p.emphasis ? "fill-primary" : "fill-foreground"} />
            )}
            {p.label && (
              <SvgText x={lp.x} y={lp.y} bold className={p.emphasis ? "fill-primary" : undefined}>
                {p.label}
              </SvgText>
            )}
          </g>
        );
      })}
    </SvgFrame>
  );
}
