import { useState } from "react";
import { motion } from "motion/react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { Switch } from "@/components/ui/switch.tsx";
import { circuit } from "@/lib/science.ts";
import { SimControls, SimReadout, SimSlider, SimToggle } from "./sim-controls.tsx";

type Arrangement = "series" | "parallel";
type Props = {
  cells: number;
  bulbs: number;
  arrangement: Arrangement;
  switchClosed?: boolean;
  hideResult?: boolean;
  interactive: boolean;
};

const W = 460;
const H = 260;
const LEFT = 60;
const RIGHT = 400;
const TOP = 50;
const BOTTOM = 210;
const ARRANGEMENTS = [
  { value: "series", label: "Series" },
  { value: "parallel", label: "Parallel" },
] as const;

function Bulb({ x, y, glow }: { x: number; y: number; glow: number }) {
  return (
    <g>
      {glow > 0 && <circle cx={x} cy={y} r={10 + Math.min(14, glow * 6)} className="fill-accent" opacity={Math.min(0.55, 0.15 + glow * 0.15)} />}
      <circle cx={x} cy={y} r={10} strokeWidth={1.6} className={glow > 0 ? "fill-accent stroke-foreground" : "fill-card stroke-foreground"} />
      <line x1={x - 7} y1={y - 7} x2={x + 7} y2={y + 7} strokeWidth={1.4} className="stroke-foreground" />
      <line x1={x - 7} y1={y + 7} x2={x + 7} y2={y - 7} strokeWidth={1.4} className="stroke-foreground" />
    </g>
  );
}

/** Cells, switch and bulbs. Bulbs glow by the power each receives; current dots flow when closed. */
export default function CircuitSim(props: Props) {
  const [cells, setCells] = useState(props.cells);
  const [bulbs, setBulbs] = useState(props.bulbs);
  const [arr, setArr] = useState<Arrangement>(props.arrangement);
  const [closed, setClosed] = useState(props.switchClosed ?? true);
  const r = circuit(cells, bulbs, arr, closed);

  // Battery on the left side, switch on the top, bulbs on the right side
  const cellGap = 14;
  const cellTop = (TOP + BOTTOM) / 2 - (cells * cellGap) / 2;
  const bulbYs = Array.from({ length: bulbs }, (_, i) => TOP + ((i + 1) * (BOTTOM - TOP)) / (bulbs + 1));
  const bulbXs = Array.from({ length: bulbs }, (_, i) => RIGHT - 40 - i * 60);

  return (
    <div className="space-y-3">
      <SvgFrame width={W} height={H} label={`Circuit with ${cells} cells and ${bulbs} bulbs in ${arr}`} maxWidth={560}>
        {/* Outer loop wire, broken where the battery sits */}
        <path d={`M ${LEFT} ${cellTop} V ${TOP} H ${RIGHT} V ${BOTTOM} H ${LEFT} V ${cellTop + cells * cellGap}`} fill="none" strokeWidth={2} className="stroke-foreground" />
        {/* Cells: long thin (+) and short thick (−) plates */}
        {Array.from({ length: cells }).map((_, i) => {
          const y = cellTop + i * cellGap;
          return (
            <g key={i}>
              <rect x={LEFT - 18} y={y - 1} width={36} height={cellGap} className="fill-card" />
              <line x1={LEFT - 16} y1={y + 3} x2={LEFT + 16} y2={y + 3} strokeWidth={2} className="stroke-foreground" />
              <line x1={LEFT - 8} y1={y + 9} x2={LEFT + 8} y2={y + 9} strokeWidth={4} className="stroke-foreground" />
            </g>
          );
        })}
        <SvgText x={LEFT - 30} y={(TOP + BOTTOM) / 2} anchor="end" size={11}>{`${r.volts} V`}</SvgText>
        {/* Switch on the top wire */}
        <rect x={150} y={TOP - 4} width={50} height={8} className="fill-card" />
        <circle cx={152} cy={TOP} r={3} className="fill-foreground" />
        <circle cx={198} cy={TOP} r={3} className="fill-foreground" />
        <line x1={152} y1={TOP} x2={closed ? 198 : 192} y2={closed ? TOP : TOP - 22} strokeWidth={2.2} className="stroke-foreground" />
        <SvgText x={175} y={TOP - 30} size={11}>{closed ? "switch closed" : "switch open"}</SvgText>

        {arr === "series"
          ? bulbYs.map((y, i) => (
              <g key={i}>
                <rect x={RIGHT - 12} y={y - 12} width={24} height={24} className="fill-card" />
                <Bulb x={RIGHT} y={y} glow={r.brightness} />
              </g>
            ))
          : bulbXs.map((x, i) => (
              <g key={i}>
                <line x1={x} y1={TOP} x2={x} y2={BOTTOM} strokeWidth={2} className="stroke-foreground" />
                <rect x={x - 12} y={(TOP + BOTTOM) / 2 - 12} width={24} height={24} className="fill-card" />
                <Bulb x={x} y={(TOP + BOTTOM) / 2} glow={r.brightness} />
              </g>
            ))}
        {/* In parallel, the right side wire is replaced by the branches */}
        {arr === "parallel" && <line x1={RIGHT} y1={TOP + 1} x2={RIGHT} y2={BOTTOM - 1} strokeWidth={4} className="stroke-card" />}

        {/* Moving charge along the bottom wire shows current flowing */}
        {r.totalCurrent > 0 &&
          [0, 1, 2, 3].map((i) => (
            <motion.circle
              key={`${arr}-${cells}-${bulbs}-${i}`}
              cy={BOTTOM}
              r={3}
              className="fill-primary"
              initial={{ cx: RIGHT }}
              animate={{ cx: LEFT }}
              transition={{ duration: Math.max(0.8, 3 / r.totalCurrent), delay: i * 0.6, repeat: Infinity, ease: "linear" }}
            />
          ))}
        <SvgText x={(LEFT + RIGHT) / 2} y={BOTTOM + 22} size={11}>
          {r.totalCurrent > 0 ? "current flows (conventional: + to −)" : "no current: the circuit is broken"}
        </SvgText>
      </SvgFrame>
      {!props.hideResult && (
        <SimReadout
          items={[
            { label: "Voltage of cells", value: `${r.volts} V` },
            { label: "Current from cells", value: `${r.totalCurrent} A` },
            { label: "Each bulb", value: r.bulbCurrent > 0 ? `${r.bulbVolts} V, ${r.bulbCurrent} A` : "Off" },
            { label: "Brightness", value: r.brightness > 0 ? `${r.brightness} × one cell, one bulb` : "Off" },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SimToggle options={ARRANGEMENTS} value={arr} onChange={setArr} />
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <Switch checked={closed} onCheckedChange={(v) => setClosed(v)} className="cursor-pointer" />
              Close the switch
            </label>
          </div>
          <SimSlider label="Cells (1.5 V)" value={cells} min={1} max={4} onChange={setCells} />
          <SimSlider label="Bulbs" value={bulbs} min={1} max={3} onChange={setBulbs} />
        </SimControls>
      )}
    </div>
  );
}
