import { useState } from "react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { slopeEffort } from "@/lib/science.ts";
import { SimControls, SimReadout, SimSlider } from "./sim-controls.tsx";

type Props = { load: number; height: number; length: number; hideResult?: boolean; interactive: boolean };

const W = 520;
const H = 260;
const BASE_X = 50;
const GROUND = 230;
const MAX_RUN_PX = 380;
const MAX_RISE_PX = 170;

/** Ramp scaled to fill the frame, with the load half-way up; the effort arrow points up the slope. */
function Ramp({ load, height, length, hideResult }: Omit<Props, "interactive">) {
  const run = Math.sqrt(Math.max(length ** 2 - height ** 2, 0));
  const pxM = Math.min(MAX_RUN_PX / run, MAX_RISE_PX / height);
  const topX = BASE_X + run * pxM;
  const topY = GROUND - height * pxM;
  const slopePx = length * pxM;
  const deg = (-Math.atan2(height, run) * 180) / Math.PI;
  const mx = (BASE_X + topX) / 2;
  const my = (GROUND + topY) / 2;
  return (
    <SvgFrame width={W} height={H} label="Load being pushed up a slope" maxWidth={600}>
      <line x1={20} y1={GROUND} x2={W - 20} y2={GROUND} strokeWidth={2} className="stroke-muted-foreground" />
      <path d={`M ${BASE_X} ${GROUND} L ${topX} ${topY} V ${GROUND} Z`} className="fill-accent/40 stroke-foreground" strokeWidth={1.5} />
      <g transform={`rotate(${deg} ${mx} ${my})`}>
        <rect x={mx - 20} y={my - 34} width={40} height={34} rx={3} className="fill-chart-4/60 stroke-foreground" strokeWidth={1.4} />
        <SvgText x={mx} y={my - 17} size={11} bold>{`${load} N`}</SvgText>
        <line x1={mx + 24} y1={my - 17} x2={mx + 74} y2={my - 17} strokeWidth={3} className="stroke-destructive" markerEnd="url(#slope-arrow)" />
        <SvgText x={mx + 60} y={my - 32} size={11} bold className="fill-destructive">{hideResult ? "effort ?" : `effort ${slopeEffort(load, height, length)} N`}</SvgText>
        <SvgText x={mx - slopePx * 0.3} y={my - 12} size={11}>{`length ${length} m`}</SvgText>
      </g>
      <defs>
        <marker id="slope-arrow" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5} markerHeight={5} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-destructive" />
        </marker>
      </defs>
      <SvgText x={topX + 10} y={(GROUND + topY) / 2} size={11} anchor="start">{`height ${height} m`}</SvgText>
    </SvgFrame>
  );
}

/** Slopes: a longer, gentler slope needs less effort to raise the same load. */
export default function SlopeSim(props: Props) {
  const [height, setHeight] = useState(props.height);
  const [length, setLength] = useState(props.length);
  const effort = slopeEffort(props.load, height, length);
  return (
    <div className="space-y-3">
      <Ramp load={props.load} height={height} length={length} hideResult={props.hideResult} />
      {!props.hideResult && (
        <SimReadout
          items={[
            { label: "Lifting straight up", value: `${props.load} N` },
            { label: "Pushing up the slope", value: `${effort} N` },
            { label: "Effort saved", value: `${Math.round((props.load - effort) * 10) / 10} N` },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimSlider label="Slope length" value={length} min={1} max={10} step={0.5} unit="m" onChange={(v) => { setLength(v); setHeight((h) => Math.min(h, v - 0.5)); }} />
          <SimSlider label="Height" value={height} min={0.5} max={Math.min(5, length - 0.5)} step={0.5} unit="m" onChange={setHeight} />
        </SimControls>
      )}
    </div>
  );
}
