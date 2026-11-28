import { useState } from "react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { fmt } from "@/components/diagram/svg-utils.ts";
import { massRemaining } from "@/lib/science.ts";
import { SimControls, SimReadout, SimSlider } from "./sim-controls.tsx";

type Props = {
  halfLife: number;
  initialMass: number;
  elapsed?: number;
  unit?: string;
  hideResult?: boolean;
  interactive: boolean;
};

const W = 520;
const H = 280;
const L = 56;
const R = 20;
const T = 28;
const B = 46;
const HALF_LIVES = 5;

/** Decay curve over five half-lives, with dashed guide lines at each half-life. */
function DecayGraph({ halfLife, initialMass, elapsed, unit, hideResult }: Required<Omit<Props, "interactive" | "hideResult">> & { hideResult?: boolean }) {
  const tMax = halfLife * HALF_LIVES;
  const sx = (t: number) => L + (t / tMax) * (W - L - R);
  const sy = (m: number) => T + (1 - m / initialMass) * (H - T - B);
  const pts = Array.from({ length: 121 }, (_, i) => {
    const t = (i / 120) * tMax;
    return `${sx(t)},${sy(massRemaining(initialMass, halfLife, t))}`;
  });
  const mNow = massRemaining(initialMass, halfLife, elapsed);
  return (
    <SvgFrame width={W} height={H} label="Graph of mass of radioactive sample against time" maxWidth={600}>
      {Array.from({ length: HALF_LIVES + 1 }).map((_, i) => (
        <g key={i}>
          <line x1={sx(i * halfLife)} y1={T} x2={sx(i * halfLife)} y2={H - B} strokeWidth={0.7} className="stroke-border" />
          <SvgText x={sx(i * halfLife)} y={H - B + 14} size={10}>{fmt(i * halfLife)}</SvgText>
        </g>
      ))}
      {[0, 0.25, 0.5, 0.75, 1].map((f) => (
        <g key={f}>
          <line x1={L} y1={sy(initialMass * f)} x2={W - R} y2={sy(initialMass * f)} strokeWidth={0.7} className="stroke-border" />
          <SvgText x={L - 6} y={sy(initialMass * f)} size={10} anchor="end">{fmt(initialMass * f)}</SvgText>
        </g>
      ))}
      <line x1={L} y1={H - B} x2={W - R} y2={H - B} strokeWidth={1.5} className="stroke-foreground" />
      <line x1={L} y1={T} x2={L} y2={H - B} strokeWidth={1.5} className="stroke-foreground" />
      <SvgText x={(L + W - R) / 2} y={H - 10} size={11}>{`Time (${unit})`}</SvgText>
      <SvgText x={L + 10} y={T - 10} size={11} anchor="start">Mass (g)</SvgText>
      <polyline points={pts.join(" ")} fill="none" strokeWidth={3} className="stroke-primary" />
      {!hideResult &&
        [1, 2, 3].map((n) => {
          const x = sx(n * halfLife);
          const y = sy(initialMass / 2 ** n);
          return <path key={n} d={`M ${L} ${y} H ${x} V ${H - B}`} fill="none" strokeDasharray="4 3" strokeWidth={1.2} className="stroke-chart-3" />;
        })}
      {!hideResult && elapsed > 0 && (
        <>
          <circle cx={sx(Math.min(elapsed, tMax))} cy={sy(mNow)} r={5} className="fill-destructive" />
          <SvgText x={sx(Math.min(elapsed, tMax)) + 8} y={sy(mNow) - 10} size={11} anchor="start" bold>{`${fmt(mNow)} g`}</SvgText>
        </>
      )}
    </SvgFrame>
  );
}

/** Half-life explorer: slide the time to see how much of the sample is left. */
export default function HalfLifeSim(props: Props) {
  const unit = props.unit ?? "days";
  const [halfLife, setHalfLife] = useState(props.halfLife);
  const [elapsed, setElapsed] = useState(props.elapsed ?? props.halfLife);
  const m = massRemaining(props.initialMass, halfLife, elapsed);
  const n = elapsed / halfLife;

  return (
    <div className="space-y-3">
      <DecayGraph halfLife={halfLife} initialMass={props.initialMass} elapsed={elapsed} unit={unit} hideResult={props.hideResult} />
      {!props.hideResult && (
        <SimReadout
          items={[
            { label: "Half-lives passed", value: fmt(n) },
            { label: "Mass left", value: `${fmt(m)} g` },
            { label: "Fraction left", value: Number.isInteger(n) ? `1/${2 ** n}` : `${fmt((m / props.initialMass) * 100)} %` },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimSlider label="Half-life" value={halfLife} min={1} max={20} unit={unit} onChange={(v) => { setHalfLife(v); setElapsed((e) => Math.min(e, v * HALF_LIVES)); }} />
          <SimSlider label="Time passed" value={elapsed} min={0} max={halfLife * HALF_LIVES} step={halfLife / 4} unit={unit} onChange={setElapsed} />
        </SimControls>
      )}
    </div>
  );
}
