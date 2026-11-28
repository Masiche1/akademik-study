import { useState } from "react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { liquidPressure, solidPressure } from "@/lib/science.ts";
import { SimControls, SimReadout, SimSlider, SimToggle } from "./sim-controls.tsx";

type Mode = "solid" | "liquid";
type Props = {
  mode: Mode;
  force?: number;
  area?: number;
  depth?: number;
  density?: number;
  hideResult?: boolean;
  interactive: boolean;
};

const W = 460;
const H = 240;
const MODES = [
  { value: "solid", label: "Solids" },
  { value: "liquid", label: "Liquids" },
] as const;
const LIQUIDS: readonly { value: string; label: string }[] = [
  { value: "800", label: "Paraffin" },
  { value: "1000", label: "Water" },
  { value: "13600", label: "Mercury" },
];

const fmt = (n: number) => n.toLocaleString("en-KE");

function SolidScene({ force, area }: { force: number; area: number }) {
  // Block width shows the contact area; the sponge sinks more for higher pressure
  const p = solidPressure(force, area);
  const w = 40 + area * 1200;
  const sink = Math.min(40, p / 1500);
  const x = W / 2 - w / 2;
  return (
    <SvgFrame width={W} height={H} label="Block pressing on a sponge" maxWidth={560}>
      <rect x={40} y={150 + sink} width={W - 80} height={60 - sink} rx={6} className="fill-accent/40" />
      <path d={`M 40 150 Q ${x} 150 ${x} ${150 + sink} H ${x + w} Q ${x + w} 150 ${W - 40} 150`} fill="none" strokeWidth={1.5} className="stroke-accent-foreground/50" />
      <rect x={x} y={150 + sink - 70} width={w} height={70} rx={3} className="fill-chart-4/40 stroke-foreground" strokeWidth={1.5} />
      <line x1={W / 2} y1={20} x2={W / 2} y2={150 + sink - 76} strokeWidth={2.5} className="stroke-destructive" markerEnd="url(#p-arrow)" />
      <defs>
        <marker id="p-arrow" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-destructive" />
        </marker>
      </defs>
      <SvgText x={W / 2 + 12} y={36} anchor="start" size={12}>{`Force ${force} N`}</SvgText>
      <SvgText x={W / 2} y={225} size={11}>{`contact area ${area} m²`}</SvgText>
    </SvgFrame>
  );
}

function LiquidScene({ depth, density }: { depth: number; density: number }) {
  // Tank 10 m deep; three holes show jets that reach further at greater depth
  const top = 30;
  const scale = 16;
  const probeY = top + depth * scale;
  return (
    <SvgFrame width={W} height={H} label="Tank of liquid with a pressure probe" maxWidth={560}>
      <rect x={120} y={top} width={160} height={10 * scale} className="fill-chart-4/25" />
      <path d={`M 120 ${top - 10} V ${top + 10 * scale} H 280 V ${top - 10}`} fill="none" strokeWidth={2} className="stroke-foreground" />
      {[2, 5, 8].map((d) => {
        const y = top + d * scale;
        const reach = 20 + d * 12;
        return <path key={d} d={`M 280 ${y} q ${reach * 0.6} 0 ${reach} ${40 + d * 3}`} fill="none" strokeWidth={2.5} strokeLinecap="round" className="stroke-chart-4" />;
      })}
      <line x1={110} y1={top} x2={110} y2={probeY} strokeWidth={1.2} className="stroke-foreground" />
      <SvgText x={104} y={(top + probeY) / 2} anchor="end" size={11}>{`h = ${depth} m`}</SvgText>
      <circle cx={200} cy={probeY} r={6} className="fill-destructive" />
      <SvgText x={200} y={probeY + 16} size={11}>probe</SvgText>
      <SvgText x={380} y={top + 2} size={11}>deeper hole,</SvgText>
      <SvgText x={380} y={top + 16} size={11}>longer jet</SvgText>
    </SvgFrame>
  );
}

/** Pressure in solids (P = F ÷ A) and liquids (P = hρg), with sliders. */
export default function PressureSim(props: Props) {
  const [mode, setMode] = useState<Mode>(props.mode);
  const [force, setForce] = useState(props.force ?? 600);
  const [area, setArea] = useState(props.area ?? 0.05);
  const [depth, setDepth] = useState(props.depth ?? 5);
  const [density, setDensity] = useState(props.density ?? 1000);

  const solid = mode === "solid";
  const p = solid ? solidPressure(force, area) : liquidPressure(depth, density);

  return (
    <div className="space-y-3">
      {solid ? <SolidScene force={force} area={area} /> : <LiquidScene depth={depth} density={density} />}
      {!props.hideResult && (
        <SimReadout
          items={
            solid
              ? [
                  { label: "Formula", value: "P = F ÷ A" },
                  { label: "Working", value: `${force} ÷ ${area}` },
                  { label: "Pressure", value: `${fmt(p)} Pa` },
                ]
              : [
                  { label: "Formula", value: "P = h × ρ × g" },
                  { label: "Working", value: `${depth} × ${fmt(density)} × 10` },
                  { label: "Pressure", value: `${fmt(p)} Pa` },
                ]
          }
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimToggle options={MODES} value={mode} onChange={setMode} />
          {solid ? (
            <>
              <SimSlider label="Force" value={force} min={100} max={1000} step={50} unit="N" onChange={setForce} />
              <SimSlider label="Area" value={area} min={0.01} max={0.2} step={0.01} unit="m²" onChange={(v) => setArea(Math.round(v * 100) / 100)} />
            </>
          ) : (
            <>
              <SimSlider label="Depth" value={depth} min={1} max={10} unit="m" onChange={setDepth} />
              <SimToggle options={LIQUIDS} value={String(density)} onChange={(v) => setDensity(Number(v))} />
            </>
          )}
        </SimControls>
      )}
    </div>
  );
}
