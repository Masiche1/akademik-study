import { useState } from "react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { LIQUID_NAME, floatsIn, type Liquid } from "@/lib/science.ts";
import { SimControls, SimReadout, SimToggle } from "./sim-controls.tsx";

type Obj = { name: string; density: number };
type Props = { liquid: Liquid; objects: Obj[]; hideResult?: boolean; interactive: boolean };

const W = 520;
const H = 270;
const TANK_L = 40;
const TANK_R = 480;
const SURFACE = 110;
const FLOOR = 248;
const LIQUIDS = [
  { value: "water", label: "Water" },
  { value: "saltWater", label: "Salty water" },
  { value: "oil", label: "Cooking oil" },
] as const;
const LIQUID_FILL: Record<Liquid, string> = {
  water: "fill-chart-4/25",
  saltWater: "fill-chart-4/40",
  oil: "fill-chart-2/35",
};

/** Tank of liquid; each object sits at the surface (floats), on the floor (sinks) or is held above it (question). */
function Tank({ liquid, objects, hideResult }: Omit<Props, "interactive">) {
  const slot = (TANK_R - TANK_L) / Math.max(objects.length, 1);
  return (
    <SvgFrame width={W} height={H} label={`Objects placed in ${LIQUID_NAME[liquid].toLowerCase()}`} maxWidth={600}>
      <rect x={TANK_L} y={SURFACE} width={TANK_R - TANK_L} height={FLOOR - SURFACE} className={LIQUID_FILL[liquid]} />
      <line x1={TANK_L} y1={SURFACE} x2={TANK_R} y2={SURFACE} strokeWidth={1.5} strokeDasharray="6 4" className="stroke-chart-4" />
      <path d={`M ${TANK_L - 4} 60 V ${FLOOR + 2} H ${TANK_R + 4} V 60`} fill="none" strokeWidth={2.5} className="stroke-foreground" />
      <SvgText x={TANK_L + 8} y={(SURFACE + FLOOR) / 2} size={11} anchor="start" className="fill-muted-foreground">{LIQUID_NAME[liquid]}</SvgText>
      {objects.map((o, i) => {
        const cx = TANK_L + slot * (i + 0.5);
        const size = 30;
        const floats = floatsIn(o.density, liquid);
        // Floating objects sit partly under the surface, in proportion to their density
        const y = hideResult ? 22 : floats ? SURFACE - size * (1 - o.density / 1.3) : FLOOR - size;
        return (
          <g key={o.name}>
            <rect x={cx - size / 2} y={y} width={size} height={size} rx={5} strokeWidth={1.5} className={floats || hideResult ? "fill-accent stroke-foreground" : "fill-chart-3/70 stroke-foreground"} />
            <SvgText x={cx} y={hideResult ? 66 : floats ? SURFACE - size - 12 : FLOOR - size - 12} size={11} bold>{o.name}</SvgText>
          </g>
        );
      })}
    </SvgFrame>
  );
}

/** Floating and sinking: switch the liquid and see which objects float. */
export default function FloatSinkSim(props: Props) {
  const [liquid, setLiquid] = useState<Liquid>(props.liquid);
  return (
    <div className="space-y-3">
      <Tank liquid={liquid} objects={props.objects} hideResult={props.hideResult} />
      {!props.hideResult && (
        <SimReadout items={props.objects.map((o) => ({ label: o.name, value: floatsIn(o.density, liquid) ? "Floats" : "Sinks" }))} />
      )}
      {props.interactive && (
        <SimControls>
          <SimToggle options={LIQUIDS} value={liquid} onChange={setLiquid} />
        </SimControls>
      )}
    </div>
  );
}
