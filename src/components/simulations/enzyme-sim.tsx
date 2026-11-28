import { useState } from "react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { enzymeActivity, isDenatured } from "@/lib/science.ts";
import { SimControls, SimReadout, SimSlider, SimToggle } from "./sim-controls.tsx";

type Variable = "temperature" | "pH";
type Props = {
  variable: Variable;
  value: number;
  optimum?: number;
  enzymeName?: string;
  hideResult?: boolean;
  interactive: boolean;
};

const W = 520;
const H = 260;
const L = 50;
const R = 20;
const T = 20;
const B = 44;
const RANGE: Record<Variable, [number, number, number]> = { temperature: [0, 70, 10], pH: [1, 13, 1] };
const VARS = [
  { value: "temperature", label: "Temperature" },
  { value: "pH", label: "pH" },
] as const;

const defaultOptimum = (v: Variable) => (v === "temperature" ? 37 : 7);

function ActivityGraph({ variable, value, optimum, hideResult }: { variable: Variable; value: number; optimum: number; hideResult?: boolean }) {
  const [min, max, tick] = RANGE[variable];
  const sx = (x: number) => L + ((x - min) / (max - min)) * (W - L - R);
  const sy = (a: number) => T + (1 - a / 100) * (H - T - B);
  const pts = Array.from({ length: 141 }, (_, i) => {
    const x = min + (i / 140) * (max - min);
    return `${sx(x)},${sy(enzymeActivity(variable, x, optimum))}`;
  });
  const ticks = Array.from({ length: Math.floor((max - min) / tick) + 1 }, (_, i) => min + i * tick);
  const a = enzymeActivity(variable, value, optimum);
  return (
    <SvgFrame width={W} height={H} label={`Graph of enzyme activity against ${variable}`} maxWidth={600}>
      {ticks.map((x) => (
        <g key={x}>
          <line x1={sx(x)} y1={T} x2={sx(x)} y2={H - B} strokeWidth={0.7} className="stroke-border" />
          <SvgText x={sx(x)} y={H - B + 13} size={10}>{x}</SvgText>
        </g>
      ))}
      <line x1={L} y1={H - B} x2={W - R} y2={H - B} strokeWidth={1.5} className="stroke-foreground" />
      <line x1={L} y1={T} x2={L} y2={H - B} strokeWidth={1.5} className="stroke-foreground" />
      <SvgText x={(L + W - R) / 2} y={H - 10} size={11}>{variable === "temperature" ? "Temperature (°C)" : "pH"}</SvgText>
      <SvgText x={L + 6} y={T + 2} size={11} anchor="start">Rate of reaction</SvgText>
      <polyline points={pts.join(" ")} fill="none" strokeWidth={3} className="stroke-primary" />
      {!hideResult && (
        <>
          <line x1={sx(optimum)} y1={sy(100)} x2={sx(optimum)} y2={H - B} strokeDasharray="4 3" strokeWidth={1.2} className="stroke-chart-3" />
          <SvgText x={sx(optimum)} y={sy(100) - 8} size={11} bold>optimum</SvgText>
          <circle cx={sx(value)} cy={sy(a)} r={6} className="fill-destructive" />
        </>
      )}
    </SvgFrame>
  );
}

/** Enzyme activity curve: change temperature or pH and watch the rate of reaction. */
export default function EnzymeSim(props: Props) {
  const [variable, setVariable] = useState<Variable>(props.variable);
  const [value, setValue] = useState(props.value);
  const optimum = variable === props.variable ? (props.optimum ?? defaultOptimum(variable)) : defaultOptimum(variable);
  const [min, max] = RANGE[variable];
  const a = enzymeActivity(variable, value, optimum);
  const name = props.enzymeName ?? "The enzyme";

  const status =
    isDenatured(variable, value, optimum) ? "Denatured: active site has changed shape" : a >= 95 ? "Working fastest" : variable === "temperature" && value < optimum ? "Slow: molecules have little kinetic energy" : "Slowing: active site changing shape";

  return (
    <div className="space-y-3">
      <ActivityGraph variable={variable} value={value} optimum={optimum} hideResult={props.hideResult} />
      {!props.hideResult && (
        <SimReadout
          items={[
            { label: variable === "temperature" ? "Temperature" : "pH", value: variable === "temperature" ? `${value} °C` : String(value) },
            { label: "Activity", value: `${a} % of maximum` },
            { label: name, value: status },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimToggle options={VARS} value={variable} onChange={(v) => { setVariable(v); setValue(defaultOptimum(v)); }} />
          <SimSlider label={variable === "temperature" ? "Temperature" : "pH"} value={value} min={min} max={max} step={variable === "temperature" ? 1 : 0.5} unit={variable === "temperature" ? "°C" : undefined} onChange={setValue} />
        </SimControls>
      )}
    </div>
  );
}
