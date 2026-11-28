import { useState } from "react";
import { motion } from "motion/react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { bubbleRate } from "@/lib/science.ts";
import { SimControls, SimReadout, SimSlider } from "./sim-controls.tsx";

type Props = { lampDistance: number; hideResult?: boolean; interactive: boolean };

const W = 460;
const H = 240;
const BEAKER_X = 300;

/** Pondweed in a beaker under a lamp. Bubbles of oxygen rise faster as the lamp comes closer. */
export default function PhotosynthesisSim(props: Props) {
  const [d, setD] = useState(props.lampDistance);
  const rate = bubbleRate(d);
  const lampX = BEAKER_X - 30 - d * 4;
  const bubbleCount = Math.min(10, Math.max(1, Math.round(rate / 5)));
  // Animation time per bubble: faster for a higher rate
  const rise = Math.max(0.6, 6 - rate / 10);

  return (
    <div className="space-y-3">
      <SvgFrame width={W} height={H} label="Pondweed experiment: lamp distance and oxygen bubbles" maxWidth={560}>
        {/* Lamp and light rays */}
        <g>
          <rect x={lampX - 16} y={92} width={22} height={34} rx={4} className="fill-muted-foreground" />
          <circle cx={lampX + 12} cy={109} r={11} className="fill-accent stroke-accent-foreground/40" strokeWidth={1} />
          {[-1, 0, 1].map((i) => (
            <line key={i} x1={lampX + 26} y1={109 + i * 10} x2={BEAKER_X - 30} y2={130 + i * 22} strokeWidth={1.5} strokeDasharray="4 4" className="stroke-accent" />
          ))}
          <line x1={lampX + 12} y1={200} x2={BEAKER_X - 30} y2={200} strokeWidth={1} className="stroke-foreground" />
          <SvgText x={(lampX + BEAKER_X - 18) / 2} y={212} size={11}>{`${d} cm`}</SvgText>
        </g>
        {/* Beaker with water */}
        <rect x={BEAKER_X - 30} y={60} width={120} height={150} rx={4} fill="none" strokeWidth={2} className="stroke-foreground" />
        <rect x={BEAKER_X - 28} y={78} width={116} height={130} className="fill-chart-4/15" />
        {/* Inverted funnel and test tube collecting gas */}
        <path d={`M ${BEAKER_X} 200 L ${BEAKER_X + 20} 150 L ${BEAKER_X + 40} 150 L ${BEAKER_X + 60} 200`} fill="none" strokeWidth={1.5} className="stroke-foreground" />
        <rect x={BEAKER_X + 22} y={40} width={16} height={110} rx={8} fill="none" strokeWidth={1.5} className="stroke-foreground" />
        {/* Pondweed */}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${BEAKER_X + 22 + i * 8} 205 q ${i % 2 ? 8 : -8} -15 0 -30 q ${i % 2 ? -8 : 8} -15 0 -28`} fill="none" strokeWidth={3} strokeLinecap="round" className="stroke-chart-5" />
        ))}
        {/* Rising bubbles */}
        {Array.from({ length: bubbleCount }).map((_, i) => (
          <motion.circle
            key={`${d}-${i}`}
            cx={BEAKER_X + 30}
            r={2.5}
            className="fill-card stroke-primary"
            strokeWidth={1}
            initial={{ cy: 150, opacity: 0 }}
            animate={{ cy: 50, opacity: [0, 1, 1, 0] }}
            transition={{ duration: rise, delay: (i * rise) / bubbleCount, repeat: Infinity, ease: "linear" }}
          />
        ))}
        <SvgText x={BEAKER_X + 30} y={28} size={11}>oxygen</SvgText>
      </SvgFrame>
      {!props.hideResult && (
        <SimReadout
          items={[
            { label: "Lamp distance", value: `${d} cm` },
            { label: "Bubbles per minute", value: rate },
            { label: "Light intensity", value: d <= 15 ? "High" : d <= 30 ? "Medium" : "Low" },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimSlider label="Lamp distance" value={d} min={10} max={50} step={5} unit="cm" onChange={setD} />
        </SimControls>
      )}
    </div>
  );
}
