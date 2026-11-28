import type { ClockDiagram, NumberLineDiagram, SquareGridDiagram } from "@/convex/schema/diagram.ts";
import SvgFrame from "./svg-frame.tsx";
import SvgText from "./svg-text.tsx";
import { fmt, ticks } from "./svg-utils.ts";

export function SquareGridView({ diagram }: { diagram: SquareGridDiagram }) {
  const cell = Math.min(36, 360 / Math.max(diagram.cols, diagram.rows));
  const pad = 12;
  const w = diagram.cols * cell + pad * 2;
  const h = diagram.rows * cell + pad * 2 + (diagram.unitLabel ? 22 : 0);
  return (
    <SvgFrame width={w} height={h} label={diagram.caption ?? "Square grid"}>
      {diagram.shaded.map((s, i) => (
        <rect
          key={i}
          x={pad + s.col * cell}
          y={pad + s.row * cell}
          width={s.w * cell}
          height={s.h * cell}
          className={i % 2 ? "fill-accent/70" : "fill-primary/35"}
        />
      ))}
      {Array.from({ length: diagram.cols + 1 }).map((_, i) => (
        <line key={`v${i}`} x1={pad + i * cell} y1={pad} x2={pad + i * cell} y2={pad + diagram.rows * cell} className="stroke-border" strokeWidth={1} />
      ))}
      {Array.from({ length: diagram.rows + 1 }).map((_, i) => (
        <line key={`h${i}`} x1={pad} y1={pad + i * cell} x2={pad + diagram.cols * cell} y2={pad + i * cell} className="stroke-border" strokeWidth={1} />
      ))}
      {diagram.shaded.map((s, i) => (
        <rect
          key={`o${i}`}
          x={pad + s.col * cell}
          y={pad + s.row * cell}
          width={s.w * cell}
          height={s.h * cell}
          fill="none"
          className="stroke-foreground"
          strokeWidth={2}
        />
      ))}
      {diagram.unitLabel && (
        <SvgText x={w / 2} y={h - 10} size={11} className="fill-muted-foreground">
          {diagram.unitLabel}
        </SvgText>
      )}
    </SvgFrame>
  );
}

export function NumberLineView({ diagram }: { diagram: NumberLineDiagram }) {
  const W = 460;
  const pad = 26;
  const y = 70;
  const px = (v: number) => pad + ((v - diagram.min) / Math.max(diagram.max - diagram.min, 1e-9)) * (W - pad * 2);
  const tks = ticks(diagram.min, diagram.max, diagram.step);
  return (
    <SvgFrame width={W} height={110} label={diagram.caption ?? "Number line"} maxWidth={500}>
      <defs>
        <marker id="nl-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-foreground" />
        </marker>
      </defs>
      <line x1={pad - 14} y1={y} x2={W - pad + 14} y2={y} className="stroke-foreground" strokeWidth={1.8} markerStart="url(#nl-arrow)" markerEnd="url(#nl-arrow)" />
      {tks.map((t) => (
        <g key={t}>
          <line x1={px(t)} y1={y - 6} x2={px(t)} y2={y + 6} className="stroke-foreground" strokeWidth={1.4} />
          <SvgText x={px(t)} y={y + 18} size={11}>
            {fmt(t)}
          </SvgText>
        </g>
      ))}
      {diagram.ranges?.map((r, i) => (
        <g key={`r${i}`}>
          <line x1={px(r.from)} y1={y} x2={px(r.to)} y2={y} className="stroke-primary" strokeWidth={5} strokeLinecap="round" />
          <circle cx={px(r.from)} cy={y} r={5.5} className={r.fromOpen ? "fill-card stroke-primary" : "fill-primary stroke-primary"} strokeWidth={2} />
          <circle cx={px(r.to)} cy={y} r={5.5} className={r.toOpen ? "fill-card stroke-primary" : "fill-primary stroke-primary"} strokeWidth={2} />
        </g>
      ))}
      {diagram.jumps?.map((j, i) => {
        const a = px(j.from);
        const b = px(j.to);
        const h = Math.min(40, Math.abs(b - a) * 0.5 + 10);
        return (
          <g key={`j${i}`}>
            <path d={`M ${a} ${y - 4} Q ${(a + b) / 2} ${y - h * 1.6} ${b} ${y - 4}`} fill="none" className="stroke-chart-3" strokeWidth={2} />
            <polygon points={`${b},${y - 3} ${b + (b > a ? -7 : 7)},${y - 10} ${b + (b > a ? -1 : 1)},${y - 12}`} className="fill-chart-3" />
            {j.label && (
              <SvgText x={(a + b) / 2} y={y - h * 0.8 - 10} size={11} className="fill-chart-3" bold>
                {j.label}
              </SvgText>
            )}
          </g>
        );
      })}
      {diagram.points?.map((p, i) => (
        <g key={`p${i}`}>
          <circle cx={px(p.value)} cy={y} r={5.5} className={p.open ? "fill-card stroke-chart-3" : "fill-chart-3 stroke-chart-3"} strokeWidth={2} />
          {p.label && (
            <SvgText x={px(p.value)} y={y - 18} size={12} bold>
              {p.label}
            </SvgText>
          )}
        </g>
      ))}
    </SvgFrame>
  );
}

export function ClockView({ diagram }: { diagram: ClockDiagram }) {
  const c = 110;
  const r = 92;
  const minAngle = (diagram.minutes / 60) * Math.PI * 2;
  const hrAngle = (((diagram.hours % 12) + diagram.minutes / 60) / 12) * Math.PI * 2;
  const hand = (ang: number, l: number) => ({ x: c + l * Math.sin(ang), y: c - l * Math.cos(ang) });
  const m = hand(minAngle, r * 0.8);
  const h = hand(hrAngle, r * 0.52);
  return (
    <SvgFrame width={220} height={220} label={diagram.caption ?? "Clock"} maxWidth={240}>
      <circle cx={c} cy={c} r={r} className="fill-card stroke-foreground" strokeWidth={3} />
      {Array.from({ length: 60 }).map((_, i) => {
        const a = (i / 60) * Math.PI * 2;
        const p1 = hand(a, r - (i % 5 ? 4 : 9));
        const p2 = hand(a, r - 1);
        return <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} className="stroke-foreground" strokeWidth={i % 5 ? 1 : 2} />;
      })}
      {Array.from({ length: 12 }).map((_, i) => {
        const p = hand(((i + 1) / 12) * Math.PI * 2, r - 22);
        return (
          <SvgText key={i} x={p.x} y={p.y} size={14} bold>
            {String(i + 1)}
          </SvgText>
        );
      })}
      <line x1={c} y1={c} x2={h.x} y2={h.y} className="stroke-foreground" strokeWidth={5} strokeLinecap="round" />
      <line x1={c} y1={c} x2={m.x} y2={m.y} className="stroke-primary" strokeWidth={3} strokeLinecap="round" />
      <circle cx={c} cy={c} r={5} className="fill-foreground" />
    </SvgFrame>
  );
}
