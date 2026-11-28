import { useState } from "react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { moments } from "@/lib/science.ts";
import { SimControls, SimReadout, SimSlider } from "./sim-controls.tsx";

type Props = {
  leftForce: number;
  leftDistance: number;
  rightForce: number;
  rightDistance: number;
  hideResult?: boolean;
  interactive: boolean;
};

const W = 520;
const H = 230;
const PIVOT_X = W / 2;
const BEAM_Y = 90;
const PX_PER_CM = 4.6; // 50 cm each side of the pivot

function Weight({ x, force, side }: { x: number; force: number; side: "L" | "R" }) {
  const size = 18 + Math.min(force, 20) * 1.2;
  return (
    <g>
      <line x1={x} y1={0} x2={x} y2={40} strokeWidth={1.4} className="stroke-foreground" />
      <rect x={x - size / 2} y={40} width={size} height={size} rx={3} className={side === "L" ? "fill-chart-4/50 stroke-foreground" : "fill-chart-2/60 stroke-foreground"} strokeWidth={1.4} />
      <SvgText x={x} y={40 + size + 12} size={11} bold>{`${force} N`}</SvgText>
    </g>
  );
}

/** Metre rule on a central pivot; it tilts towards the side with the larger moment. */
function Beam({ leftForce, leftDistance, rightForce, rightDistance, hideResult }: Omit<Props, "interactive">) {
  const r = moments(leftForce, leftDistance, rightForce, rightDistance);
  const diff = r.clockwise - r.anticlockwise;
  // Freeze the beam level in questions so the picture does not give the answer away
  const angle = hideResult || diff === 0 ? 0 : diff > 0 ? 6 : -6;
  const lx = PIVOT_X - leftDistance * PX_PER_CM;
  const rx = PIVOT_X + rightDistance * PX_PER_CM;
  return (
    <SvgFrame width={W} height={H} label="Metre rule balanced on a pivot with a weight on each side" maxWidth={600}>
      <g transform={`rotate(${angle} ${PIVOT_X} ${BEAM_Y})`}>
        <rect x={PIVOT_X - 50 * PX_PER_CM} y={BEAM_Y - 6} width={100 * PX_PER_CM} height={12} rx={2} className="fill-accent/60 stroke-foreground" strokeWidth={1.2} />
        {Array.from({ length: 11 }).map((_, i) => {
          const x = PIVOT_X - 50 * PX_PER_CM + i * 10 * PX_PER_CM;
          return <line key={i} x1={x} y1={BEAM_Y - 6} x2={x} y2={BEAM_Y + 1} strokeWidth={1} className="stroke-foreground" />;
        })}
        <g transform={`translate(0 ${BEAM_Y + 6}) rotate(${-angle} ${lx} 0)`}>
          <Weight x={lx} force={leftForce} side="L" />
        </g>
        <g transform={`translate(0 ${BEAM_Y + 6}) rotate(${-angle} ${rx} 0)`}>
          <Weight x={rx} force={rightForce} side="R" />
        </g>
        <SvgText x={(lx + PIVOT_X) / 2} y={BEAM_Y - 18} size={11}>{`${leftDistance} cm`}</SvgText>
        <SvgText x={(rx + PIVOT_X) / 2} y={BEAM_Y - 18} size={11}>{`${rightDistance} cm`}</SvgText>
      </g>
      <path d={`M ${PIVOT_X} ${BEAM_Y + 6} L ${PIVOT_X - 16} ${BEAM_Y + 34} H ${PIVOT_X + 16} Z`} className="fill-primary" />
      <line x1={PIVOT_X - 120} y1={BEAM_Y + 34} x2={PIVOT_X + 120} y2={BEAM_Y + 34} strokeWidth={2} className="stroke-muted-foreground" />
      <SvgText x={PIVOT_X} y={BEAM_Y + 48} size={10} className="fill-muted-foreground">pivot (50 cm mark)</SvgText>
    </SvgFrame>
  );
}

/** Principle of moments: drag the weights and distances until the rule balances. */
export default function MomentsSim(props: Props) {
  const [lf, setLf] = useState(props.leftForce);
  const [ld, setLd] = useState(props.leftDistance);
  const [rf, setRf] = useState(props.rightForce);
  const [rd, setRd] = useState(props.rightDistance);
  const r = moments(lf, ld, rf, rd);

  return (
    <div className="space-y-3">
      <Beam leftForce={lf} leftDistance={ld} rightForce={rf} rightDistance={rd} hideResult={props.hideResult} />
      {!props.hideResult && (
        <SimReadout
          items={[
            { label: "Anticlockwise moment", value: `${lf} × ${ld} = ${r.anticlockwise} N cm` },
            { label: "Clockwise moment", value: `${rf} × ${rd} = ${r.clockwise} N cm` },
            { label: "Result", value: r.state === "balanced" ? "Balanced" : r.state === "tips left" ? "Tips to the left" : "Tips to the right" },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimSlider label="Left force" value={lf} min={1} max={20} unit="N" onChange={setLf} />
          <SimSlider label="Left distance" value={ld} min={5} max={50} step={5} unit="cm" onChange={setLd} />
          <SimSlider label="Right force" value={rf} min={1} max={20} unit="N" onChange={setRf} />
          <SimSlider label="Right distance" value={rd} min={5} max={50} step={5} unit="cm" onChange={setRd} />
        </SimControls>
      )}
    </div>
  );
}
