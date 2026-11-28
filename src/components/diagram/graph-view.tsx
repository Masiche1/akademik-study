import { useId } from "react";
import type { GraphDiagram } from "@/convex/schema/diagram.ts";
import SvgFrame from "./svg-frame.tsx";
import SvgText from "./svg-text.tsx";
import { CHART_FILLS, centroid, fmt, niceStep, ticks } from "./svg-utils.ts";

const STROKES = ["stroke-chart-1", "stroke-chart-3", "stroke-chart-4", "stroke-chart-2"] as const;
const PAD = 30;

const evalPoly = (coeffs: number[], x: number) => coeffs.reduce((acc, c) => acc * x + c, 0);

const pair = (r: number[], fallback: [number, number]): [number, number] =>
  r.length >= 2 ? [r[0], r[1]] : fallback;

export default function GraphView({ diagram }: { diagram: GraphDiagram }) {
  // Unique per instance so multiple graphs on one page don't share a clip region
  const clipId = `graph-clip-${useId().replace(/:/g, "")}`;
  const [x0, x1] = pair(diagram.xRange, [-5, 5]);
  const [y0, y1] = pair(diagram.yRange, [-5, 5]);
  const step = diagram.step ?? niceStep(Math.max(x1 - x0, y1 - y0), 10);
  const k = 320 / Math.max(x1 - x0, y1 - y0);
  const width = (x1 - x0) * k + PAD * 2;
  const height = (y1 - y0) * k + PAD * 2;
  const px = (x: number) => PAD + (x - x0) * k;
  const py = (y: number) => PAD + (y1 - y) * k;
  // Axes sit at 0 when visible, otherwise on the edge
  const axisX = py(Math.min(Math.max(0, y0), y1));
  const axisY = px(Math.min(Math.max(0, x0), x1));
  const xt = ticks(x0, x1, step);
  const yt = ticks(y0, y1, step);
  // Label every tick unless crowded
  const labelEvery = Math.max(1, Math.ceil(Math.max(xt.length, yt.length) / 12));
  // Function labels go in a legend so they never collide with curves or each other
  const legend = (diagram.functions ?? [])
    .map((f, index) => ({ label: f.label ?? "", dashed: f.dashed, index }))
    .filter((f) => f.label);

  const curve = (coeffs: number[], domain?: number[]) => {
    const [a, b] = domain && domain.length >= 2 ? [domain[0], domain[1]] : [x0, x1];
    const n = 160;
    const parts: string[] = [];
    let pen = false;
    for (let i = 0; i <= n; i++) {
      const x = a + ((b - a) * i) / n;
      const y = evalPoly(coeffs, x);
      // Lift the pen outside the visible range so curves clip cleanly
      if (y < y0 - (y1 - y0) || y > y1 + (y1 - y0)) {
        pen = false;
        continue;
      }
      parts.push(`${pen ? "L" : "M"} ${px(x).toFixed(2)} ${py(y).toFixed(2)}`);
      pen = true;
    }
    return parts.join(" ");
  };

  return (
    <SvgFrame width={width} height={height} label={diagram.caption ?? "Graph"}>
      <defs>
        <clipPath id={clipId}>
          <rect x={PAD} y={PAD} width={width - PAD * 2} height={height - PAD * 2} />
        </clipPath>
      </defs>
      {xt.map((t) => (
        <line key={`gx${t}`} x1={px(t)} y1={PAD} x2={px(t)} y2={height - PAD} className="stroke-border" strokeWidth={1} />
      ))}
      {yt.map((t) => (
        <line key={`gy${t}`} x1={PAD} y1={py(t)} x2={width - PAD} y2={py(t)} className="stroke-border" strokeWidth={1} />
      ))}
      <line x1={PAD - 6} y1={axisX} x2={width - PAD + 8} y2={axisX} className="stroke-foreground" strokeWidth={1.5} />
      <line x1={axisY} y1={height - PAD + 6} x2={axisY} y2={PAD - 8} className="stroke-foreground" strokeWidth={1.5} />
      {xt.map((t, i) =>
        t === 0 || i % labelEvery ? null : (
          <SvgText key={`lx${t}`} x={px(t)} y={axisX + 12} size={10} className="fill-muted-foreground">
            {fmt(t)}
          </SvgText>
        ),
      )}
      {yt.map((t, i) =>
        t === 0 || i % labelEvery ? null : (
          <SvgText key={`ly${t}`} x={axisY - 6} y={py(t)} size={10} anchor="end" className="fill-muted-foreground">
            {fmt(t)}
          </SvgText>
        ),
      )}
      <SvgText x={axisY - 8} y={axisX + 12} size={10} className="fill-muted-foreground">
        0
      </SvgText>
      {/* Right-aligned inside the frame so long axis titles are never clipped */}
      <SvgText x={width - 4} y={axisX - 12} anchor="end" size={12} bold>
        {diagram.xLabel ?? "x"}
      </SvgText>
      <SvgText x={axisY + 8} y={PAD - 16} anchor="start" size={12} bold>
        {diagram.yLabel ?? "y"}
      </SvgText>

      <g clipPath={`url(#${clipId})`}>
        {diagram.polygons?.map((poly, i) => (
          <polygon
            key={`pg${i}`}
            points={poly.points.map((p) => `${px(p[0] ?? 0)},${py(p[1] ?? 0)}`).join(" ")}
            className={`${CHART_FILLS[i % CHART_FILLS.length]} ${STROKES[i % STROKES.length]}`}
            fillOpacity={poly.shaded === false ? 0 : 0.25}
            strokeWidth={2}
            strokeDasharray={poly.dashed ? "6 4" : undefined}
            strokeLinejoin="round"
          />
        ))}
        {diagram.lines?.map((l, i) => (
          <line
            key={`ln${i}`}
            x1={px(l.from[0] ?? 0)}
            y1={py(l.from[1] ?? 0)}
            x2={px(l.to[0] ?? 0)}
            y2={py(l.to[1] ?? 0)}
            className="stroke-chart-4"
            strokeWidth={2}
            strokeDasharray={l.dashed ? "6 4" : undefined}
          />
        ))}
        {diagram.functions?.map((f, i) => (
          <path
            key={`f${i}`}
            d={curve(f.coeffs, f.domain)}
            fill="none"
            className={STROKES[i % STROKES.length]}
            strokeWidth={2.4}
            strokeDasharray={f.dashed ? "6 4" : undefined}
            strokeLinecap="round"
          />
        ))}
      </g>

      {diagram.polygons?.map((poly, i) => {
        if (!poly.label) return null;
        const c = centroid(poly.points.map((p) => ({ x: px(p[0] ?? 0), y: py(p[1] ?? 0) })));
        return (
          <SvgText key={`pl${i}`} x={c.x} y={c.y} bold>
            {poly.label}
          </SvgText>
        );
      })}
      {diagram.lines?.map((l, i) =>
        l.label ? (
          <SvgText key={`ll${i}`} x={px(l.to[0] ?? 0) + 6} y={py(l.to[1] ?? 0) - 10} anchor="start" size={12}>
            {l.label}
          </SvgText>
        ) : null,
      )}
      {legend.length > 0 && (
        <g>
          <rect
            x={PAD + 6}
            y={PAD + 6}
            width={Math.max(...legend.map((f) => f.label.length)) * 7 + 40}
            height={legend.length * 18 + 8}
            rx={6}
            className="fill-card stroke-border"
          />
          {legend.map((f, i) => (
            <g key={`lg${i}`}>
              <line
                x1={PAD + 14}
                y1={PAD + 19 + i * 18}
                x2={PAD + 32}
                y2={PAD + 19 + i * 18}
                className={STROKES[f.index % STROKES.length]}
                strokeWidth={2.6}
                strokeDasharray={f.dashed ? "4 3" : undefined}
              />
              <SvgText x={PAD + 38} y={PAD + 19 + i * 18} anchor="start" size={12} bold>
                {f.label}
              </SvgText>
            </g>
          ))}
        </g>
      )}
      {diagram.points?.map((p, i) => (
        <g key={`pt${i}`}>
          <circle cx={px(p.x)} cy={py(p.y)} r={4} className="fill-primary stroke-card" strokeWidth={1.5} />
          {p.label && (
            <SvgText x={px(p.x) + 7} y={py(p.y) - 10} anchor="start" size={12} bold>
              {p.label}
            </SvgText>
          )}
        </g>
      ))}
    </SvgFrame>
  );
}
