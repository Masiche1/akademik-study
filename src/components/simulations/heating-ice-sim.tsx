import { useState } from "react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { heatingCurve } from "@/lib/science.ts";
import { SimControls, SimReadout, SimSlider } from "./sim-controls.tsx";

type Props = { minute: number; hideResult?: boolean; interactive: boolean };

const W = 520;
const H = 280;
const L = 56;
const R = 24;
const T = 24;
const B = 46;
const T_MAX = 18;
const sx = (m: number) => L + (m / T_MAX) * (W - L - R);
const sy = (c: number) => T + (1 - (c + 20) / 140) * (H - T - B);
// Turning points of the curve, lettered for questions
const POINTS: [string, number, number][] = [
  ["A", 0, -10],
  ["B", 2, 0],
  ["C", 6, 0],
  ["D", 14, 100],
  ["E", 18, 100],
];

function Curve({ minute, hideResult }: Omit<Props, "interactive">) {
  const now = heatingCurve(minute);
  return (
    <SvgFrame width={W} height={H} label="Graph of temperature against time when ice is heated" maxWidth={600}>
      {[-20, 0, 20, 40, 60, 80, 100, 120].map((c) => (
        <g key={c}>
          <line x1={L} y1={sy(c)} x2={W - R} y2={sy(c)} strokeWidth={0.7} className="stroke-border" />
          <SvgText x={L - 6} y={sy(c)} size={10} anchor="end">{c}</SvgText>
        </g>
      ))}
      {Array.from({ length: T_MAX / 2 + 1 }, (_, i) => i * 2).map((m) => (
        <SvgText key={m} x={sx(m)} y={H - B + 13} size={10}>{m}</SvgText>
      ))}
      <line x1={L} y1={H - B} x2={W - R} y2={H - B} strokeWidth={1.5} className="stroke-foreground" />
      <line x1={L} y1={T} x2={L} y2={H - B} strokeWidth={1.5} className="stroke-foreground" />
      <SvgText x={(L + W - R) / 2} y={H - 10} size={11}>Time (minutes)</SvgText>
      <SvgText x={L + 8} y={T - 8} size={11} anchor="start">Temperature (°C)</SvgText>
      <polyline points={POINTS.map(([, m, c]) => `${sx(m)},${sy(c)}`).join(" ")} fill="none" strokeWidth={3} className="stroke-primary" />
      {POINTS.map(([l, m, c]) => (
        <SvgText key={l} x={sx(m) + (l === "E" ? -8 : 8)} y={sy(c) - 12} size={12} bold>{l}</SvgText>
      ))}
      {!hideResult && (
        <>
          <SvgText x={sx(4)} y={sy(0) + 16} size={10} className="fill-muted-foreground">melting</SvgText>
          <SvgText x={sx(16)} y={sy(100) + 16} size={10} className="fill-muted-foreground">boiling</SvgText>
          <circle cx={sx(minute)} cy={sy(now.temperature)} r={6} className="fill-destructive" />
        </>
      )}
    </SvgFrame>
  );
}

/** Heating ice: slide the time to follow the temperature and the state of the water. */
export default function HeatingIceSim(props: Props) {
  const [minute, setMinute] = useState(props.minute);
  const now = heatingCurve(minute);
  return (
    <div className="space-y-3">
      <Curve minute={minute} hideResult={props.hideResult} />
      {!props.hideResult && (
        <SimReadout
          items={[
            { label: "Time", value: `${minute} min` },
            { label: "Temperature", value: `${now.temperature} °C` },
            { label: "State", value: now.state.charAt(0).toUpperCase() + now.state.slice(1) },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimSlider label="Heating time" value={minute} min={0} max={T_MAX} step={0.5} unit="min" onChange={setMinute} />
        </SimControls>
      )}
    </div>
  );
}
