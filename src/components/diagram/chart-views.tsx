import type { ReactNode } from "react";
import type {
  BarChartDiagram,
  HistogramDiagram,
  LineGraphDiagram,
  PieChartDiagram,
} from "@/convex/schema/diagram.ts";
import SvgFrame from "./svg-frame.tsx";
import SvgText from "./svg-text.tsx";
import { CHART_FILLS, fmt, niceStep, ticks } from "./svg-utils.ts";

const W = 440;
const H = 290;
const L = 52;
const R = 16;
const T = 18;
const B = 54;
const plotW = W - L - R;
const plotH = H - T - B;

type AxesProps = {
  yMax: number;
  yStep: number;
  xLabel?: string;
  yLabel?: string;
  label: string;
  children: ReactNode;
};

/** Shared frame for charts with a numeric y-axis from 0. */
function Axes({ yMax, yStep, xLabel, yLabel, label, children }: AxesProps) {
  const py = (v: number) => T + plotH - (v / yMax) * plotH;
  return (
    <SvgFrame width={W} height={H} label={label} maxWidth={480}>
      {ticks(0, yMax, yStep).map((t) => (
        <g key={t}>
          <line x1={L} y1={py(t)} x2={W - R} y2={py(t)} className="stroke-border" strokeWidth={1} />
          <SvgText x={L - 6} y={py(t)} anchor="end" size={10} className="fill-muted-foreground">
            {fmt(t)}
          </SvgText>
        </g>
      ))}
      {children}
      <line x1={L} y1={T} x2={L} y2={T + plotH} className="stroke-foreground" strokeWidth={1.5} />
      <line x1={L} y1={T + plotH} x2={W - R} y2={T + plotH} className="stroke-foreground" strokeWidth={1.5} />
      {xLabel && (
        <SvgText x={L + plotW / 2} y={H - 10} size={12} bold>
          {xLabel}
        </SvgText>
      )}
      {yLabel && (
        <g transform={`translate(14 ${T + plotH / 2}) rotate(-90)`}>
          <SvgText x={0} y={0} size={12} bold>
            {yLabel}
          </SvgText>
        </g>
      )}
    </SvgFrame>
  );
}

function yScale(values: number[], step?: number) {
  const max = Math.max(...values, 1);
  const s = step ?? niceStep(max, 5);
  return { yStep: s, yMax: Math.ceil(max / s - 1e-9) * s || s };
}

export function BarChartView({ diagram }: { diagram: BarChartDiagram }) {
  const { yMax, yStep } = yScale(diagram.values, diagram.yStep);
  const n = diagram.categories.length || 1;
  const slot = plotW / n;
  const bw = Math.min(slot * 0.62, 56);
  return (
    <Axes yMax={yMax} yStep={yStep} xLabel={diagram.xLabel} yLabel={diagram.yLabel} label={diagram.caption ?? "Bar chart"}>
      {diagram.categories.map((c, i) => {
        const v = diagram.values[i] ?? 0;
        const h = (v / yMax) * plotH;
        const x = L + slot * i + (slot - bw) / 2;
        return (
          <g key={c + i}>
            <rect x={x} y={T + plotH - h} width={bw} height={h} rx={3} className={CHART_FILLS[0]} />
            <SvgText x={x + bw / 2} y={T + plotH + 14} size={11}>
              {c}
            </SvgText>
          </g>
        );
      })}
    </Axes>
  );
}

export function LineGraphView({ diagram }: { diagram: LineGraphDiagram }) {
  const { yMax, yStep } = yScale(diagram.values, diagram.yStep);
  const n = diagram.categories.length || 1;
  const slot = plotW / n;
  const pts = diagram.categories.map((_, i) => ({
    x: L + slot * i + slot / 2,
    y: T + plotH - ((diagram.values[i] ?? 0) / yMax) * plotH,
  }));
  return (
    <Axes yMax={yMax} yStep={yStep} xLabel={diagram.xLabel} yLabel={diagram.yLabel} label={diagram.caption ?? "Line graph"}>
      <polyline
        points={pts.map((p) => `${p.x},${p.y}`).join(" ")}
        fill="none"
        className="stroke-chart-1"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={4} className="fill-chart-2 stroke-card" strokeWidth={1.5} />
          <SvgText x={p.x} y={T + plotH + 14} size={11}>
            {diagram.categories[i]}
          </SvgText>
        </g>
      ))}
    </Axes>
  );
}

export function HistogramView({ diagram }: { diagram: HistogramDiagram }) {
  const cls = diagram.classes;
  const heights = cls.map((c) => (diagram.density ? c.frequency / Math.max(c.to - c.from, 1e-9) : c.frequency));
  const { yMax, yStep } = yScale(heights, diagram.yStep);
  const x0 = Math.min(...cls.map((c) => c.from));
  const x1 = Math.max(...cls.map((c) => c.to));
  const span = Math.max(x1 - x0, 1e-9);
  // Leave half a class either side for the frequency polygon to touch the axis
  const firstW = cls[0] ? cls[0].to - cls[0].from : 0;
  const lastW = cls.length ? cls[cls.length - 1].to - cls[cls.length - 1].from : 0;
  const lo = diagram.frequencyPolygon ? x0 - firstW / 2 : x0;
  const hi = diagram.frequencyPolygon ? x1 + lastW / 2 : x1;
  const px = (x: number) => L + 8 + ((x - lo) / Math.max(hi - lo, span)) * (plotW - 16);
  const py = (v: number) => T + plotH - (v / yMax) * plotH;
  const boundaries = [...new Set(cls.flatMap((c) => [c.from, c.to]))].sort((a, b) => a - b);
  const poly = diagram.frequencyPolygon
    ? [
        { x: px(x0 - firstW / 2), y: py(0) },
        ...cls.map((c, i) => ({ x: px((c.from + c.to) / 2), y: py(heights[i]) })),
        { x: px(x1 + lastW / 2), y: py(0) },
      ]
    : [];
  return (
    <Axes
      yMax={yMax}
      yStep={yStep}
      xLabel={diagram.xLabel}
      yLabel={diagram.yLabel ?? (diagram.density ? "Frequency density" : "Frequency")}
      label={diagram.caption ?? "Histogram"}
    >
      {cls.map((c, i) => (
        <rect
          key={i}
          x={px(c.from)}
          y={py(heights[i])}
          width={px(c.to) - px(c.from)}
          height={plotH - (py(heights[i]) - T)}
          className="fill-chart-1/70 stroke-card"
          strokeWidth={1.5}
        />
      ))}
      {boundaries.map((b) => (
        <SvgText key={b} x={px(b)} y={T + plotH + 14} size={10}>
          {fmt(b)}
        </SvgText>
      ))}
      {poly.length > 0 && (
        <>
          <polyline points={poly.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" className="stroke-chart-3" strokeWidth={2.2} />
          {poly.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={3.2} className="fill-chart-3" />
          ))}
        </>
      )}
    </Axes>
  );
}

export function PieChartView({ diagram }: { diagram: PieChartDiagram }) {
  const total = diagram.slices.reduce((t, s) => t + s.value, 0) || 1;
  const cx = 150;
  const cy = 150;
  const r = 110;
  // Each slice starts where the previous ended, from 12 o'clock clockwise
  const starts = diagram.slices.map((_, i) =>
    diagram.slices.slice(0, i).reduce((t, x) => t + (x.value / total) * Math.PI * 2, 0),
  );
  const legendH = diagram.slices.length * 22;
  return (
    <SvgFrame width={460} height={Math.max(300, legendH + 40)} label={diagram.caption ?? "Pie chart"} maxWidth={480}>
      {diagram.slices.map((s, i) => {
        const a0 = starts[i];
        const sweep = (s.value / total) * Math.PI * 2;
        const a1 = a0 + sweep;
        const p0 = { x: cx + r * Math.sin(a0), y: cy - r * Math.cos(a0) };
        const p1 = { x: cx + r * Math.sin(a1), y: cy - r * Math.cos(a1) };
        const midA = a0 + sweep / 2;
        const lp = { x: cx + r * 0.62 * Math.sin(midA), y: cy - r * 0.62 * Math.cos(midA) };
        const deg = Math.round((s.value / total) * 360);
        const d =
          diagram.slices.length === 1
            ? `M ${cx - r} ${cy} A ${r} ${r} 0 1 1 ${cx + r} ${cy} A ${r} ${r} 0 1 1 ${cx - r} ${cy}`
            : `M ${cx} ${cy} L ${p0.x} ${p0.y} A ${r} ${r} 0 ${sweep > Math.PI ? 1 : 0} 1 ${p1.x} ${p1.y} Z`;
        return (
          <g key={s.label}>
            <path d={d} className={`${CHART_FILLS[i % CHART_FILLS.length]} stroke-card`} strokeWidth={2} />
            {diagram.showAngles && sweep > 0.3 && (
              <SvgText x={lp.x} y={lp.y} size={12} bold>
                {`${deg}°`}
              </SvgText>
            )}
          </g>
        );
      })}
      {diagram.slices.map((s, i) => (
        <g key={`lg${s.label}`}>
          <rect x={290} y={30 + i * 22} width={14} height={14} rx={3} className={CHART_FILLS[i % CHART_FILLS.length]} />
          <SvgText x={312} y={37 + i * 22} anchor="start" size={12}>
            {s.label}
          </SvgText>
        </g>
      ))}
    </SvgFrame>
  );
}
