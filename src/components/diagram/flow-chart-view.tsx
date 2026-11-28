import { useId } from "react";
import { RotateCcw } from "lucide-react";
import type { FlowChartDiagram, FlowIcon } from "@/convex/schema/diagram.ts";
import { cn } from "@/lib/utils.ts";
import SvgFrame from "./svg-frame.tsx";
import { FLOW_ICON, wrapLabel } from "./flow-icons.tsx";

const isMissing = (label: string) => label.trim() === "?";
type Step = FlowChartDiagram["steps"][number];

/**
 * Process flow chart in one of three forms:
 * linear = vertical timeline (or a chevron chain when steps have no detail),
 * cycle = stages on a ring, network = labelled stores joined by labelled process arrows.
 */
export default function FlowChartView({ diagram }: { diagram: FlowChartDiagram }) {
  const layout = diagram.layout ?? "linear";
  return (
    <div className="mx-auto w-full max-w-2xl space-y-4">
      {diagram.title && <p className="text-center font-serif text-base font-semibold">{diagram.title}</p>}
      {diagram.image && (
        <img
          src={diagram.image.url}
          alt={diagram.image.alt}
          loading="eager"
          className="aspect-[16/8] w-full rounded-lg border object-cover"
        />
      )}
      {layout === "network" && <NetworkChart diagram={diagram} />}
      {layout === "cycle" && <RingChart diagram={diagram} />}
      {layout === "linear" &&
        (diagram.steps.some((s) => s.detail) ? <Timeline steps={diagram.steps} /> : <ChevronChain steps={diagram.steps} />)}
      {layout !== "linear" && diagram.steps.some((s) => s.detail) && <StepNotes steps={diagram.steps} />}
    </div>
  );
}

function StepBadge({ icon, index, missing }: { icon?: FlowIcon; index: number; missing: boolean }) {
  const Icon = icon ? FLOW_ICON[icon] : null;
  return (
    <span
      className={cn(
        "relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold",
        missing ? "border-accent bg-accent/30 text-accent-foreground dark:text-accent" : "border-primary bg-card text-primary",
      )}
    >
      {missing ? "?" : Icon ? <Icon className="size-4" aria-hidden /> : index + 1}
    </span>
  );
}

/** Vertical timeline: a badge per step on a connecting rail, with the explanation beside it. */
function Timeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative">
      {steps.map((s, i) => {
        const missing = isMissing(s.label);
        return (
          <li key={i} className="relative flex gap-3 pb-4 last:pb-0">
            {i < steps.length - 1 && <span className="absolute top-9 bottom-0 left-[17px] w-0.5 bg-primary/30" aria-hidden />}
            <StepBadge icon={s.icon} index={i} missing={missing} />
            <div className={cn("min-w-0 flex-1 rounded-lg border p-3", missing ? "border-accent bg-accent/15" : "bg-background/60")}>
              <p className="text-sm font-semibold">
                {s.icon && <span className="pr-1.5 font-mono text-xs text-muted-foreground">{i + 1}</span>}
                {missing ? "Missing step" : s.label}
              </p>
              {s.detail && <p className="pt-0.5 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Short process with no explanations: chevron-shaped stages that wrap on small screens. */
function ChevronChain({ steps }: { steps: Step[] }) {
  return (
    <div className="flex flex-wrap justify-center gap-y-2">
      {steps.map((s, i) => {
        const missing = isMissing(s.label);
        const Icon = s.icon ? FLOW_ICON[s.icon] : null;
        return (
          <div
            key={i}
            className={cn(
              "flex min-h-11 items-center gap-1.5 py-2 pr-5 pl-6 text-sm font-medium [clip-path:polygon(0_0,calc(100%-12px)_0,100%_50%,calc(100%-12px)_100%,0_100%,12px_50%)] first:pl-4 first:[clip-path:polygon(0_0,calc(100%-12px)_0,100%_50%,calc(100%-12px)_100%,0_100%)]",
              missing ? "bg-accent/40 text-accent-foreground" : i % 2 ? "bg-primary/20" : "bg-primary/10",
            )}
          >
            {Icon && <Icon className="size-4 shrink-0 text-primary" aria-hidden />}
            {s.label}
          </div>
        );
      })}
    </div>
  );
}

/** Numbered explanations shown under a ring or network diagram. */
function StepNotes({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-2 sm:grid-cols-2">
      {steps.map((s, i) => {
        const missing = isMissing(s.label);
        const Icon = s.icon ? FLOW_ICON[s.icon] : null;
        return (
          <li key={i} className={cn("flex gap-2.5 rounded-lg border p-2.5", missing ? "border-accent bg-accent/15" : "bg-background/60")}>
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
              {i + 1}
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-sm font-semibold">
                {Icon && <Icon className="size-3.5 shrink-0 text-primary" aria-hidden />}
                {missing ? "Missing part" : s.label}
              </p>
              {s.detail && <p className="text-xs leading-relaxed text-muted-foreground">{s.detail}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* SVG building blocks                                                */
/* ------------------------------------------------------------------ */

const LINE_H = 14;
const CHAR_W = 6.6;
const ICON = 18;

type Box = { w: number; h: number; lines: string[] };

function measure(label: string, icon: boolean, wrap: number): Box {
  const lines = wrapLabel(label, wrap);
  const w = Math.max(56, Math.max(...lines.map((l) => l.length)) * CHAR_W + 20);
  const h = lines.length * LINE_H + 14 + (icon ? ICON + 2 : 0);
  return { w, h, lines };
}

const SHAPE_CLASS = {
  store: "fill-primary/12 stroke-primary/60",
  process: "fill-accent/35 stroke-accent",
  decision: "fill-chart-4/15 stroke-chart-4",
  result: "fill-chart-5/20 stroke-chart-5",
} as const;

function NodeBox({
  x, y, box, icon, missing, shape = "store",
}: { x: number; y: number; box: Box; icon?: FlowIcon; missing: boolean; shape?: keyof typeof SHAPE_CLASS }) {
  const Icon = icon && !missing ? FLOW_ICON[icon] : null;
  const top = y - box.h / 2;
  const textTop = top + 7 + (Icon ? ICON + 2 : 0) + LINE_H / 2;
  return (
    <g>
      {/* Solid backing so lines behind the tinted box do not show through */}
      <rect x={x - box.w / 2} y={top} width={box.w} height={box.h} rx={shape === "process" ? box.h / 2 : shape === "decision" ? 4 : 10} className="fill-card" />
      <rect
        x={x - box.w / 2}
        y={top}
        width={box.w}
        height={box.h}
        rx={shape === "process" ? box.h / 2 : shape === "decision" ? 4 : 10}
        strokeWidth={1.5}
        strokeDasharray={shape === "decision" ? "5 3" : undefined}
        className={cn(missing ? "fill-accent/40 stroke-accent" : SHAPE_CLASS[shape])}
      />
      {Icon && <Icon x={x - ICON / 2} y={top + 6} width={ICON} height={ICON} className="text-primary" aria-hidden />}
      {box.lines.map((l, i) => (
        <text
          key={i}
          x={x}
          y={textTop + i * LINE_H}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={12}
          fontWeight={600}
          className="fill-foreground font-sans"
        >
          {l}
        </text>
      ))}
    </g>
  );
}

function ArrowMarker({ id }: { id: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" className="fill-primary" />
    </marker>
  );
}

type Pt = { x: number; y: number };

/** Point where a ray from the centre of a box towards `to` leaves the box, plus a small gap. */
function exitPoint(c: Pt, box: Box, to: Pt): Pt {
  const dx = to.x - c.x;
  const dy = to.y - c.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const t = Math.min(Math.abs(ux) > 1e-6 ? box.w / 2 / Math.abs(ux) : Infinity, Math.abs(uy) > 1e-6 ? box.h / 2 / Math.abs(uy) : Infinity);
  return { x: c.x + ux * (t + 5), y: c.y + uy * (t + 5) };
}

function EdgeLabel({ x, y, text }: { x: number; y: number; text: string }) {
  const lines = wrapLabel(text, 18);
  const missing = isMissing(text);
  const w = Math.max(...lines.map((l) => l.length)) * 6 + (missing ? 20 : 12);
  const h = lines.length * 13 + (missing ? 10 : 6);
  return (
    <g>
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={5}
        className={cn(missing ? "fill-accent" : "fill-card stroke-border")}
        strokeWidth={1}
      />
      {lines.map((l, i) => (
        <text
          key={i}
          x={x}
          y={y - ((lines.length - 1) * 13) / 2 + i * 13}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={missing ? 14 : 10.5}
          fontStyle={missing ? "normal" : "italic"}
          fontWeight={missing ? 700 : 500}
          className={cn("font-sans", missing ? "fill-accent-foreground" : "fill-muted-foreground")}
        >
          {l}
        </text>
      ))}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Network                                                            */
/* ------------------------------------------------------------------ */

const NET_W = 480;
const PAD = 52;

function NetworkChart({ diagram }: { diagram: FlowChartDiagram }) {
  const marker = useId().replace(/:/g, "");
  const H = Math.round(NET_W * (diagram.aspect ?? 0.62));
  const sized = (diagram.nodes ?? []).map((n) => ({ ...n, box: measure(n.label, Boolean(n.icon), n.shape === "process" ? 14 : 15) }));
  // Pad by the largest box so nodes at the edges (x or y = 0 or 1) are never clipped
  const padX = Math.max(PAD, ...sized.map((n) => n.box.w / 2 + 4));
  const padY = Math.max(34, ...sized.map((n) => n.box.h / 2 + 4));
  // Extra room at the bottom for labels on curved arrows that dip below the lowest boxes
  const bottomRoom = (diagram.edges ?? []).some((e) => e.bend) ? 22 : 0;
  const nodes = sized.map((n) => ({ ...n, p: { x: padX + n.x * (NET_W - 2 * padX), y: padY + n.y * (H - 2 * padY - bottomRoom) } }));
  const byId = new Map(nodes.map((n) => [n.id, n]));
  return (
    <SvgFrame width={NET_W} height={H} label={diagram.title ?? "Flow chart"} maxWidth={640}>
      <defs>
        <ArrowMarker id={marker} />
      </defs>
      {(diagram.edges ?? []).map((e, i) => {
        const a = byId.get(e.from);
        const b = byId.get(e.to);
        if (!a || !b) return null;
        const dx = b.p.x - a.p.x;
        const dy = b.p.y - a.p.y;
        const len = Math.hypot(dx, dy) || 1;
        const bend = e.bend ?? 0;
        const ctrl = { x: (a.p.x + b.p.x) / 2 - (dy / len) * bend * len, y: (a.p.y + b.p.y) / 2 + (dx / len) * bend * len };
        const s = exitPoint(a.p, a.box, bend ? ctrl : b.p);
        const t = exitPoint(b.p, b.box, bend ? ctrl : a.p);
        // Straight arrows: put the control point between the box edges so the label sits mid-arrow
        if (!bend) {
          ctrl.x = (s.x + t.x) / 2;
          ctrl.y = (s.y + t.y) / 2;
        }
        // Label at the middle of the visible arrow (between the box edges), on the quadratic curve
        const q = 0.5;
        const mid = {
          x: (1 - q) ** 2 * s.x + 2 * (1 - q) * q * ctrl.x + q ** 2 * t.x,
          y: (1 - q) ** 2 * s.y + 2 * (1 - q) * q * ctrl.y + q ** 2 * t.y,
        };
        return (
          <g key={i}>
            <path
              d={`M ${s.x} ${s.y} Q ${ctrl.x} ${ctrl.y} ${t.x} ${t.y}`}
              fill="none"
              strokeWidth={1.8}
              strokeDasharray={e.dashed ? "6 4" : undefined}
              markerEnd={`url(#${marker})`}
              className="stroke-primary/80"
            />
            {e.label && <EdgeLabel x={mid.x} y={mid.y} text={e.label} />}
          </g>
        );
      })}
      {nodes.map((n) => (
        <NodeBox key={n.id} x={n.p.x} y={n.p.y} box={n.box} icon={n.icon} shape={n.shape} missing={isMissing(n.label)} />
      ))}
    </SvgFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Ring (cycle)                                                       */
/* ------------------------------------------------------------------ */

const RING_W = 440;

function RingChart({ diagram }: { diagram: FlowChartDiagram }) {
  const marker = useId().replace(/:/g, "");
  const n = diagram.steps.length;
  const R = n > 6 ? 158 : 145;
  const cx = RING_W / 2;
  const raw = diagram.steps.map((s, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return { s, a, box: measure(isMissing(s.label) ? "?" : s.label, Boolean(s.icon), n > 6 ? 12 : 14) };
  });
  // Fit the canvas height to the boxes so odd-numbered rings leave no empty band
  const top = Math.min(-R, ...raw.map((r) => R * Math.sin(r.a) - r.box.h / 2)) - 12;
  const bottom = Math.max(...raw.map((r) => R * Math.sin(r.a) + r.box.h / 2), n % 2 ? R * Math.cos(Math.PI / n) + 6 : R) + 12;
  const cy = -top;
  const H = bottom - top;
  const items = raw.map((r) => ({ ...r, p: { x: cx + R * Math.cos(r.a), y: cy + R * Math.sin(r.a) } }));
  const centre = diagram.centre ? wrapLabel(diagram.centre, 16) : [];
  return (
    <SvgFrame width={RING_W} height={H} label={diagram.title ?? "Cycle"} maxWidth={520}>
      <defs>
        <ArrowMarker id={marker} />
      </defs>
      <circle cx={cx} cy={cy} r={R} fill="none" strokeWidth={1} strokeDasharray="2 5" className="stroke-primary/25" />
      {items.map((it, i) => {
        const next = items[(i + 1) % n];
        // Leave a gap around each box, measured as an angle along the ring
        const gapA = (Math.max(it.box.w, it.box.h) / 2 + 8) / R;
        const gapB = (Math.max(next.box.w, next.box.h) / 2 + 8) / R;
        const a0 = it.a + gapA * 0.8;
        const a1 = next.a + (i === n - 1 ? 2 * Math.PI : 0) - gapB * 0.8;
        if (a1 <= a0) return null;
        const p0 = { x: cx + R * Math.cos(a0), y: cy + R * Math.sin(a0) };
        const p1 = { x: cx + R * Math.cos(a1), y: cy + R * Math.sin(a1) };
        return (
          <path
            key={`arc${i}`}
            d={`M ${p0.x} ${p0.y} A ${R} ${R} 0 0 1 ${p1.x} ${p1.y}`}
            fill="none"
            strokeWidth={2.2}
            markerEnd={`url(#${marker})`}
            className="stroke-primary"
          />
        );
      })}
      {centre.length > 0 && (
        <g>
          <circle cx={cx} cy={cy} r={58} className="fill-primary/8" />
          <RotateCcw x={cx - 9} y={cy - centre.length * 8 - 22} width={18} height={18} className="text-primary" aria-hidden />
          {centre.map((l, i) => (
            <text
              key={i}
              x={cx}
              y={cy - ((centre.length - 1) * 15) / 2 + i * 15 + 6}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={13}
              fontWeight={700}
              className="fill-primary font-serif"
            >
              {l}
            </text>
          ))}
        </g>
      )}
      {items.map((it, i) => (
        <g key={i}>
          <NodeBox x={it.p.x} y={it.p.y} box={it.box} icon={it.s.icon} missing={isMissing(it.s.label)} />
          <circle cx={it.p.x - it.box.w / 2 + 2} cy={it.p.y - it.box.h / 2 + 2} r={9} className="fill-primary" />
          <text
            x={it.p.x - it.box.w / 2 + 2}
            y={it.p.y - it.box.h / 2 + 2}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={10}
            fontWeight={700}
            className="fill-primary-foreground font-sans"
          >
            {i + 1}
          </text>
        </g>
      ))}
    </SvgFrame>
  );
}
