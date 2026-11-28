import type { SolidDiagram } from "@/convex/schema/diagram.ts";
import SvgFrame from "./svg-frame.tsx";
import SvgText from "./svg-text.tsx";
import { Line, Rim } from "./solid-parts.tsx";
import { EDGE, FACE, TOP } from "./solid-style.ts";

const CX = 130;
const RX = 70;
const RY = 18;

type Layout = { width: number; height: number; joint: number };

/**
 * Composite solids made of two parts that share a circular joint:
 * cylinderHemisphere (grain store), coneHemisphere (toy), cylinderCone (hut).
 */
export default function CompositeSolid({ d }: { d: SolidDiagram }) {
  const lab = d.labels ?? {};
  const layout: Record<"cylinderHemisphere" | "coneHemisphere" | "cylinderCone", Layout> = {
    cylinderHemisphere: { width: 290, height: 280, joint: 115 },
    coneHemisphere: { width: 290, height: 270, joint: 160 },
    cylinderCone: { width: 290, height: 280, joint: 125 },
  };
  if (d.shape !== "cylinderHemisphere" && d.shape !== "coneHemisphere" && d.shape !== "cylinderCone") return null;
  const { width, height, joint } = layout[d.shape];
  const bottom = 240;
  const apexY = 30;
  const left = CX - RX;
  const right = CX + RX;

  const dome = <path d={`M ${left} ${joint} A ${RX} ${RX} 0 0 1 ${right} ${joint} Z`} className={`${TOP} ${EDGE}`} strokeWidth={2} />;
  const bowl = <path d={`M ${left} ${joint} A ${RX} ${RX} 0 0 0 ${right} ${joint} Z`} className={FACE} />;
  const bowlEdge = <path d={`M ${left} ${joint} A ${RX} ${RX} 0 0 0 ${right} ${joint}`} fill="none" className={EDGE} strokeWidth={2} />;
  const cone = <path d={`M ${CX} ${apexY} L ${left} ${joint} L ${right} ${joint} Z`} className={TOP} />;
  const coneEdges = (
    <>
      <Line a={[CX, apexY]} b={[left, joint]} />
      <Line a={[CX, apexY]} b={[right, joint]} />
    </>
  );
  const cylinder = (
    <>
      <path d={`M ${left} ${joint} L ${left} ${bottom} A ${RX} ${RY} 0 0 0 ${right} ${bottom} L ${right} ${joint} Z`} className={FACE} />
      <Line a={[left, joint]} b={[left, bottom]} />
      <Line a={[right, joint]} b={[right, bottom]} />
      <Rim cx={CX} cy={bottom} rx={RX} ry={RY} />
    </>
  );
  const hasCylinder = d.shape !== "coneHemisphere";
  const hasCone = d.shape !== "cylinderHemisphere";

  return (
    <SvgFrame width={width} height={height} label={d.caption ?? "Composite solid"}>
      {hasCylinder && cylinder}
      {d.shape === "cylinderHemisphere" && dome}
      {d.shape === "coneHemisphere" && (
        <>
          {bowl}
          {bowlEdge}
        </>
      )}
      {hasCone && (
        <>
          {cone}
          {coneEdges}
        </>
      )}
      {/* The joint circle: front visible, back hidden behind the top part */}
      <Rim cx={CX} cy={joint} rx={RX} ry={RY} />
      <circle cx={CX} cy={joint} r={2.5} className="fill-foreground" />
      <Line a={[CX, joint]} b={[right, joint]} hidden />
      {hasCone && lab.topHeight && <Line a={[CX, apexY]} b={[CX, joint]} hidden />}

      {lab.radius && (
        <SvgText x={CX + RX / 2} y={joint + RY + 12} size={12}>
          {lab.radius}
        </SvgText>
      )}
      {hasCone && lab.topHeight && (
        <SvgText x={CX - 6} y={(apexY + joint) / 2 + 10} anchor="end" size={12}>
          {lab.topHeight}
        </SvgText>
      )}
      {hasCone && lab.slant && (
        <SvgText x={CX + RX / 2 + 12} y={(apexY + joint) / 2 - 8} anchor="start" size={12}>
          {lab.slant}
        </SvgText>
      )}
      {hasCylinder && lab.height && (
        <SvgText x={right + 10} y={(joint + bottom) / 2} anchor="start" size={12}>
          {lab.height}
        </SvgText>
      )}
    </SvgFrame>
  );
}
