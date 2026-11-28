import type { FoodWebDiagram, TableDiagram } from "@/convex/schema/diagram.ts";
import { cn } from "@/lib/utils.ts";
import SvgFrame from "./svg-frame.tsx";
import { FLOW_ICON, wrapLabel } from "./flow-icons.tsx";

const W = 580;
const LEFT = 92; // column for trophic level names
const BOX_W = 92;
const BOX_H = 30;
const ROW = 78;
const LEVEL_FILL = ["fill-chart-5/25", "fill-chart-2/25", "fill-chart-3/20", "fill-chart-4/20"] as const;
const BAND_FILL = ["fill-chart-5/8", "fill-chart-2/8", "fill-chart-3/6", "fill-chart-4/7"] as const;
const LEVEL_NAME = ["Producers", "Primary consumers", "Secondary consumers", "Tertiary consumers", "Quaternary consumers"];

/** Food chain or web: producers at the bottom, arrows show the direction of energy flow. */
export function FoodWebView({ diagram }: { diagram: FoodWebDiagram }) {
  const levels = Math.max(...diagram.organisms.map((o) => o.level)) + 1;
  const H = levels * ROW + 8;
  const levelY = (lv: number) => H - ROW / 2 - 4 - lv * ROW;
  const pos = new Map(
    diagram.organisms.map((o) => [o.id, { x: LEFT + 50 + o.x * (W - LEFT - 100), y: levelY(o.level) }]),
  );
  return (
    <SvgFrame width={W} height={H} label="Food web" maxWidth={640}>
      <defs>
        <marker id="fw-arrow" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-foreground" />
        </marker>
      </defs>
      {Array.from({ length: levels }).map((_, lv) => (
        <g key={`band${lv}`}>
          <rect x={4} y={levelY(lv) - ROW / 2 + 3} width={W - 8} height={ROW - 6} rx={10} className={BAND_FILL[lv % BAND_FILL.length]} />
          {wrapLabel(LEVEL_NAME[lv] ?? `Level ${lv + 1}`, 11).map((l, i, arr) => (
            <text
              key={i}
              x={14}
              y={levelY(lv) - ((arr.length - 1) * 13) / 2 + i * 13}
              dominantBaseline="central"
              fontSize={10.5}
              fontWeight={600}
              className="fill-muted-foreground font-sans"
            >
              {l}
            </text>
          ))}
          <text x={14} y={levelY(lv) + 24} fontSize={9} className="fill-muted-foreground/80 font-mono">
            {`Level ${lv + 1}`}
          </text>
        </g>
      ))}
      {diagram.links.map((l, i) => {
        const a = pos.get(l.from);
        const b = pos.get(l.to);
        if (!a || !b) return null;
        // Shorten the arrow so it stops at the box edge
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const tx = Math.abs(dy) > 1e-6 ? Math.min((BOX_H / 2 + 3) / Math.abs(dy / len), (BOX_W / 2 + 3) / Math.max(Math.abs(dx / len), 1e-6)) : BOX_W / 2 + 3;
        return (
          <line
            key={i}
            x1={a.x + (dx / len) * tx}
            y1={a.y + (dy / len) * tx}
            x2={b.x - (dx / len) * tx}
            y2={b.y - (dy / len) * tx}
            strokeWidth={1.4}
            markerEnd="url(#fw-arrow)"
            className="stroke-foreground/70"
          />
        );
      })}
      {diagram.organisms.map((o) => {
        const p = pos.get(o.id);
        if (!p) return null;
        const Icon = o.icon ? FLOW_ICON[o.icon] : null;
        const w = Icon ? BOX_W + 14 : BOX_W;
        return (
          <g key={o.id}>
            <rect x={p.x - w / 2} y={p.y - BOX_H / 2} width={w} height={BOX_H} rx={8} strokeWidth={1.2} className={cn("stroke-foreground/40", LEVEL_FILL[o.level % LEVEL_FILL.length])} />
            {Icon && <Icon x={p.x - w / 2 + 6} y={p.y - 8} width={16} height={16} className="text-primary" aria-hidden />}
            <text x={p.x + (Icon ? 9 : 0)} y={p.y} textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600} className="fill-foreground font-sans">
              {o.name}
            </text>
          </g>
        );
      })}
    </SvgFrame>
  );
}

/** Results or data table. "?" cells are highlighted as the value to find. */
export function TableView({ diagram }: { diagram: TableDiagram }) {
  return (
    <div className="mx-auto w-full max-w-xl overflow-x-auto">
      {diagram.title && <p className="mb-2 text-center text-sm font-semibold">{diagram.title}</p>}
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {diagram.headers.map((h, i) => (
              <th key={i} className="border bg-muted px-3 py-1.5 text-left font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {diagram.rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="border px-3 py-1.5">
                  <span className={cn(c === "?" && "rounded bg-accent/40 px-1.5 font-semibold text-accent-foreground")}>{c}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
