import { useState } from "react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { SHADOW_OBJECT_CM, SHADOW_SCREEN_CM, shadowHeight } from "@/lib/science.ts";
import { SimControls, SimReadout, SimSlider } from "./sim-controls.tsx";

type Props = { distance: number; hideResult?: boolean; interactive: boolean };

const W = 520;
const H = 250;
const TORCH_X = 50;
const AXIS_Y = 118;
const PX_X = 7; // px per cm along the bench
const PX_Y = 6; // px per cm up the screen
const SCREEN_X = TORCH_X + SHADOW_SCREEN_CM * PX_X;

/** Torch, opaque object and screen; light rays graze the object's edges to mark the shadow. */
function Bench({ distance, hideResult }: Omit<Props, "interactive">) {
  const ox = TORCH_X + distance * PX_X;
  const half = (SHADOW_OBJECT_CM / 2) * PX_Y;
  const shadowHalf = (shadowHeight(distance) / 2) * PX_Y;
  return (
    <SvgFrame width={W} height={H} label="Torch shining on an object, casting a shadow on a screen" maxWidth={600}>
      {!hideResult && (
        <>
          <path d={`M ${TORCH_X} ${AXIS_Y} L ${SCREEN_X} ${AXIS_Y - shadowHalf} V ${AXIS_Y + shadowHalf} Z`} className="fill-accent/20" />
          {[-1, 1].map((sgn) => (
            <line key={sgn} x1={TORCH_X} y1={AXIS_Y} x2={SCREEN_X} y2={AXIS_Y + sgn * shadowHalf} strokeWidth={1.2} strokeDasharray="5 3" className="stroke-chart-2" />
          ))}
          <rect x={SCREEN_X - 1} y={AXIS_Y - shadowHalf} width={10} height={shadowHalf * 2} className="fill-foreground/80" />
          <SvgText x={SCREEN_X - 10} y={AXIS_Y - shadowHalf - 10} size={11} anchor="end" bold>{`shadow ${shadowHeight(distance)} cm`}</SvgText>
        </>
      )}
      {/* torch */}
      <rect x={TORCH_X - 36} y={AXIS_Y - 9} width={30} height={18} rx={3} className="fill-muted-foreground" />
      <path d={`M ${TORCH_X - 6} ${AXIS_Y - 13} L ${TORCH_X} ${AXIS_Y - 5} V ${AXIS_Y + 5} L ${TORCH_X - 6} ${AXIS_Y + 13} Z`} className="fill-accent stroke-foreground" strokeWidth={1} />
      <SvgText x={TORCH_X - 20} y={AXIS_Y + 26} size={10} className="fill-muted-foreground">torch</SvgText>
      {/* object */}
      <rect x={ox - 4} y={AXIS_Y - half} width={8} height={half * 2} className="fill-chart-3" />
      <SvgText x={ox} y={AXIS_Y + half + 14} size={10}>object</SvgText>
      {/* screen */}
      <rect x={SCREEN_X + 9} y={14} width={6} height={H - 50} className="fill-border" />
      <SvgText x={SCREEN_X + 8} y={H - 26} size={10} className="fill-muted-foreground">screen</SvgText>
      {/* bench scale */}
      <line x1={TORCH_X} y1={H - 12} x2={ox} y2={H - 12} strokeWidth={1.2} className="stroke-primary" />
      <SvgText x={(TORCH_X + ox) / 2} y={H - 12} size={10} bold>{`${distance} cm`}</SvgText>
    </SvgFrame>
  );
}

/** Shadows: move the object towards or away from the torch and watch the shadow size. */
export default function ShadowSim(props: Props) {
  const [distance, setDistance] = useState(props.distance);
  const h = shadowHeight(distance);
  return (
    <div className="space-y-3">
      <Bench distance={distance} hideResult={props.hideResult} />
      {!props.hideResult && (
        <SimReadout
          items={[
            { label: "Object to torch", value: `${distance} cm` },
            { label: "Shadow height", value: `${h} cm` },
            { label: "Shadow is", value: `${Math.round((h / SHADOW_OBJECT_CM) * 10) / 10} × the object` },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimSlider label="Object distance" value={distance} min={10} max={50} step={5} unit="cm" onChange={setDistance} />
        </SimControls>
      )}
    </div>
  );
}
