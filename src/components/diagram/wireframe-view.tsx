import type { WireframeDiagram } from "@/convex/schema/diagram.ts";
import SvgFrame from "./svg-frame.tsx";
import SvgText from "./svg-text.tsx";
import { add, arcPath, centroid, COMPASS, len, mid, scale, sub, unit, type Vec } from "./svg-utils.ts";

const PAD = 46;
const TARGET = 280;
// Oblique projection: depth (z) recedes up and to the right at about 35°, half scale
const DEPTH_X = 0.45;
const DEPTH_Y = 0.32;

function makeProjector(d: WireframeDiagram) {
  const flat = d.points.map((p) => ({ x: p.x + p.z * DEPTH_X, y: p.y + p.z * DEPTH_Y }));
  const xs = flat.map((p) => p.x);
  const ys = flat.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxY = Math.max(...ys);
  const spanX = Math.max(Math.max(...xs) - minX, 1e-6);
  const spanY = Math.max(maxY - Math.min(...ys), 1e-6);
  const k = TARGET / Math.max(spanX, spanY);
  const map = new Map<string, Vec>(
    d.points.map((p, i) => [p.id, { x: PAD + (flat[i].x - minX) * k, y: PAD + (maxY - flat[i].y) * k }]),
  );
  return { map, width: spanX * k + PAD * 2, height: spanY * k + PAD * 2 };
}

/** 3D solid with visible edges solid and hidden edges dashed. */
export default function WireframeView({ diagram }: { diagram: WireframeDiagram }) {
  const { map, width, height } = makeProjector(diagram);
  const center = centroid([...map.values()]);
  const get = (id: string): Vec => map.get(id) ?? center;
  // Hidden edges first so visible edges sit on top where they cross
  const edges = [...diagram.edges].sort((a, b) => Number(Boolean(b.hidden)) - Number(Boolean(a.hidden)));

  return (
    <SvgFrame width={width} height={height} label={diagram.caption ?? "3D shape"}>
      {diagram.faces?.map((f, i) => (
        <polygon key={`f${i}`} points={f.points.map((id) => `${get(id).x},${get(id).y}`).join(" ")} className="fill-accent/35" />
      ))}

      {edges.map((e, i) => {
        const a = get(e.from);
        const b = get(e.to);
        return (
          <line
            key={`e${i}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            className={e.hidden ? "stroke-muted-foreground" : "stroke-foreground"}
            strokeWidth={e.hidden ? 1.4 : 2}
            strokeDasharray={e.hidden ? "6 5" : undefined}
            strokeLinecap="round"
          />
        );
      })}

      {diagram.angles?.map((ang, i) => {
        const c = get(ang.vertex);
        const a = get(ang.from);
        const b = get(ang.to);
        if (ang.right) {
          const ua = scale(unit(sub(a, c)), 11);
          const ub = scale(unit(sub(b, c)), 11);
          const p1 = add(c, ua);
          const p2 = add(p1, ub);
          const p3 = add(c, ub);
          return (
            <polyline key={`a${i}`} points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`} fill="none" className="stroke-foreground" strokeWidth={1.4} />
          );
        }
        const { d, bisector } = arcPath(c, 20, a, b);
        const lp = add(c, scale(bisector, 34));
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

      {diagram.edges.map((e, i) => {
        if (!e.label) return null;
        const a = get(e.from);
        const b = get(e.to);
        const m = mid(a, b);
        const dir = unit(sub(b, a));
        let nrm: Vec = e.labelSide === "right" ? { x: -dir.y, y: dir.x } : { x: dir.y, y: -dir.x };
        if (!e.labelSide) {
          const away = sub(m, center);
          if (nrm.x * away.x + nrm.y * away.y < 0) nrm = scale(nrm, -1);
        }
        // Labels beside near-vertical lines need room for the text's width
        const lp = add(m, scale(nrm, 12 + Math.abs(nrm.x) * e.label.length * 3.4));
        return (
          <SvgText key={`l${i}`} x={lp.x} y={lp.y} size={12}>
            {e.label}
          </SvgText>
        );
      })}

      {diagram.points.map((p) => {
        if (!p.label) return null;
        const pos = get(p.id);
        const dir = p.labelPos ? COMPASS[p.labelPos] : unit(sub(pos, center));
        const lp = add(pos, scale(len(dir) === 0 ? { x: 0, y: -1 } : dir, 14));
        return (
          <SvgText key={p.id} x={lp.x} y={lp.y} bold>
            {p.label}
          </SvgText>
        );
      })}
    </SvgFrame>
  );
}
