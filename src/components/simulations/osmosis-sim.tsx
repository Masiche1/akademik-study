import { useState } from "react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { osmosisFlow } from "@/lib/science.ts";
import { SimControls, SimReadout, SimSlider } from "./sim-controls.tsx";

type Props = { inside: number; outside: number; hideResult?: boolean; interactive: boolean };

const W = 460;
const H = 270;

/** Sugar molecules drawn as dots; density follows concentration. Deterministic layout. */
function Dots({ x, y, w, h, n }: { x: number; y: number; w: number; h: number; n: number }) {
  const cols = 6;
  return (
    <g className="fill-chart-2">
      {Array.from({ length: n }).map((_, i) => {
        const cx = x + ((i % cols) + 0.5 + ((i * 7) % 3) * 0.15) * (w / cols);
        const cy = y + (Math.floor(i / cols) + 0.6) * 13;
        return cy < y + h ? <circle key={i} cx={cx} cy={cy} r={3.2} /> : null;
      })}
    </g>
  );
}

function Apparatus({ inside, outside, hideResult }: Omit<Props, "interactive">) {
  const flow = osmosisFlow(inside, outside);
  const rise = hideResult ? 0 : flow === "into the tubing" ? 46 : flow === "out of the tubing" ? -26 : 0;
  const tubeTop = 110 - rise;
  return (
    <SvgFrame width={W} height={H} label="Visking tubing containing sugar solution in a beaker of solution" maxWidth={520}>
      {/* beaker */}
      <rect x={90} y={120} width={280} height={130} className="fill-chart-4/15" />
      <path d="M 86 70 V 252 H 374 V 70" fill="none" strokeWidth={2.5} className="stroke-foreground" />
      <Dots x={96} y={126} w={70} h={118} n={Math.round(outside * 1.6)} />
      <Dots x={294} y={126} w={70} h={118} n={Math.round(outside * 1.6)} />
      {/* capillary tube and tubing */}
      <rect x={225} y={20} width={10} height={170} rx={2} fill="none" strokeWidth={1.5} className="stroke-foreground" />
      <rect x={226} y={tubeTop} width={8} height={190 - tubeTop} className="fill-chart-2/40" />
      <line x1={218} y1={110} x2={242} y2={110} strokeWidth={1.2} strokeDasharray="3 2" className="stroke-muted-foreground" />
      <SvgText x={246} y={110} size={10} anchor="start" className="fill-muted-foreground">start level</SvgText>
      <path d="M 190 180 Q 180 240 230 244 Q 280 240 270 180 Z" className="fill-chart-2/25 stroke-primary" strokeWidth={2.5} strokeDasharray="6 3" />
      <Dots x={196} y={188} w={68} h={48} n={Math.round(inside * 1.6)} />
      {!hideResult && flow !== "no net movement" && (
        <g className="stroke-chart-4" strokeWidth={2.5}>
          {[
            [140, 182],
            [320, 278],
          ].map(([outer, inner]) => (
            <line key={outer} x1={flow === "into the tubing" ? outer : inner} y1={214} x2={flow === "into the tubing" ? inner : outer} y2={214} markerEnd="url(#osm-arrow)" />
          ))}
        </g>
      )}
      <defs>
        <marker id="osm-arrow" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-chart-4" />
        </marker>
      </defs>
      <SvgText x={120} y={60} size={11}>{`outside: ${outside} % sugar`}</SvgText>
      <SvgText x={340} y={60} size={11}>{`inside: ${inside} % sugar`}</SvgText>
      <SvgText x={230} y={262} size={10} className="fill-muted-foreground">Visking tubing (partially permeable)</SvgText>
    </SvgFrame>
  );
}

/** Osmometer: water crosses the membrane towards the more concentrated sugar solution. */
export default function OsmosisSim(props: Props) {
  const [inside, setInside] = useState(props.inside);
  const [outside, setOutside] = useState(props.outside);
  const flow = osmosisFlow(inside, outside);
  const level = flow === "into the tubing" ? "Rises" : flow === "out of the tubing" ? "Falls" : "Stays the same";

  return (
    <div className="space-y-3">
      <Apparatus inside={inside} outside={outside} hideResult={props.hideResult} />
      {!props.hideResult && (
        <SimReadout
          items={[
            { label: "Water moves", value: flow === "no net movement" ? "No net movement" : flow.charAt(0).toUpperCase() + flow.slice(1) },
            { label: "Level in tube", value: level },
            { label: "Solution outside is", value: outside < inside ? "Hypotonic" : outside > inside ? "Hypertonic" : "Isotonic" },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimSlider label="Sugar inside" value={inside} min={0} max={20} unit="%" onChange={setInside} />
          <SimSlider label="Sugar outside" value={outside} min={0} max={20} unit="%" onChange={setOutside} />
        </SimControls>
      )}
    </div>
  );
}
