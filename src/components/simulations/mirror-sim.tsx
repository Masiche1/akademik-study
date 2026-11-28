import { useState } from "react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { fmt } from "@/components/diagram/svg-utils.ts";
import { describeImage, mirrorImage, type MirrorKind } from "@/lib/science.ts";
import { SimControls, SimReadout, SimSlider, SimToggle } from "./sim-controls.tsx";

type Props = {
  mirror: MirrorKind;
  focalLength: number;
  objectDistance: number;
  hideResult?: boolean;
  interactive: boolean;
};

const W = 540;
const H = 250;
const AXIS = 125;
const OBJ_H = 42;
const MIRROR_KINDS = [
  { value: "concave", label: "Concave" },
  { value: "convex", label: "Convex" },
] as const;

type Pt = { x: number; y: number };

/** Extends a ray from `from` in direction `dir` to the left edge of the canvas. */
function toLeftEdge(from: Pt, dir: Pt): Pt {
  if (dir.x >= -1e-6) return from;
  const t = (from.x - 8) / -dir.x;
  return { x: from.x + dir.x * t, y: from.y + dir.y * t };
}

function Arrow({ x, y0, y1, className, dashed }: { x: number; y0: number; y1: number; className: string; dashed?: boolean }) {
  const dir = y1 < y0 ? -1 : 1;
  return (
    <g className={className}>
      <line x1={x} y1={y0} x2={x} y2={y1} strokeWidth={3} className="stroke-current" strokeDasharray={dashed ? "5 4" : undefined} />
      <path d={`M ${x - 6} ${y1 - dir * 9} L ${x} ${y1} L ${x + 6} ${y1 - dir * 9}`} fill="none" strokeWidth={3} className="stroke-current" />
    </g>
  );
}

function MirrorDiagram({ mirror, focalLength: f, objectDistance: u, hideResult }: Omit<Props, "interactive">) {
  const img = mirrorImage(mirror, f, u);
  const realV = !img.atInfinity && img.real ? img.v : 0;
  const virtualV = !img.atInfinity && !img.real ? -img.v : 0;
  const front = Math.max(u, mirror === "concave" ? 2 * f : f, realV) * 1.12;
  const back = Math.min(Math.max(virtualV * 1.15, mirror === "convex" ? 2.2 * f : 0.25 * f), front * 1.4);
  const s = (W - 30) / (front + back);
  const pole = 10 + front * s;
  const X = (cm: number) => pole - cm * s; // positive = in front (left)

  const top: Pt = { x: X(u), y: AXIS - OBJ_H };
  const fSigned = mirror === "concave" ? f : -f;
  const F: Pt = { x: X(fSigned), y: AXIS };
  const imageTop: Pt | null = img.atInfinity
    ? null
    : { x: X(img.v), y: AXIS - Math.max(-105, Math.min(105, img.m * OBJ_H)) };

  // Ray 1: parallel to the axis, reflects through (or away from) F
  const hit1: Pt = { x: pole, y: top.y };
  const dir1 = mirror === "concave" ? { x: F.x - hit1.x, y: F.y - hit1.y } : { x: hit1.x - F.x, y: hit1.y - F.y };
  // Ray 2: to the pole, reflects symmetrically about the axis
  const hit2: Pt = { x: pole, y: AXIS };
  const dir2 = { x: -(pole - top.x), y: AXIS - top.y };
  const rays = [
    { hit: hit1, dir: dir1 },
    { hit: hit2, dir: dir2 },
  ];

  const bend = 16;
  const mirrorPath =
    mirror === "concave"
      ? `M ${pole - bend} ${AXIS - 100} Q ${pole + bend} ${AXIS} ${pole - bend} ${AXIS + 100}`
      : `M ${pole + bend} ${AXIS - 100} Q ${pole - bend} ${AXIS} ${pole + bend} ${AXIS + 100}`;
  const marks = [
    { label: "F", x: F.x },
    { label: "C", x: X(2 * fSigned) },
  ].filter((m) => m.x > 4 && m.x < W - 4);

  return (
    <SvgFrame width={W} height={H} label={`Ray diagram for a ${mirror} mirror`} maxWidth={620}>
      <line x1={4} y1={AXIS} x2={W - 4} y2={AXIS} strokeWidth={1} className="stroke-muted-foreground" strokeDasharray="2 3" />
      <path d={mirrorPath} fill="none" strokeWidth={4} className="stroke-chart-4" />
      {/* Hatching on the back (non-reflecting) side; x follows the mirror's quadratic curve */}
      {Array.from({ length: 11 }).map((_, i) => {
        const y = AXIS - 90 + i * 18;
        const t = (y - AXIS + 100) / 200;
        const bulge = 4 * bend * t * (1 - t);
        const xb = mirror === "concave" ? pole - bend + bulge : pole + bend - bulge;
        return <line key={i} x1={xb + 2} y1={y} x2={xb + 10} y2={y - 7} strokeWidth={1} className="stroke-chart-4/60" />;
      })}

      {rays.map((r, i) => {
        const end = toLeftEdge(r.hit, r.dir);
        return (
          <g key={i} className="text-chart-2">
            <line x1={top.x} y1={top.y} x2={r.hit.x} y2={r.hit.y} strokeWidth={1.6} className="stroke-current" />
            <line x1={r.hit.x} y1={r.hit.y} x2={end.x} y2={end.y} strokeWidth={1.6} className="stroke-current" />
            {imageTop && !img.atInfinity && !img.real && (
              <line x1={r.hit.x} y1={r.hit.y} x2={imageTop.x} y2={imageTop.y} strokeWidth={1.3} strokeDasharray="5 4" className="stroke-current" />
            )}
          </g>
        );
      })}

      <Arrow x={top.x} y0={AXIS} y1={top.y} className="text-primary" />
      <SvgText x={top.x} y={AXIS + 14} size={11}>O</SvgText>
      {imageTop && !img.atInfinity && (
        <>
          <Arrow x={imageTop.x} y0={AXIS} y1={imageTop.y} className="text-chart-3" dashed={!img.real} />
          <SvgText x={imageTop.x} y={imageTop.y < AXIS ? AXIS + 14 : AXIS - 14} size={11}>I</SvgText>
        </>
      )}
      {marks.map((m) => (
        <g key={m.label}>
          <circle cx={m.x} cy={AXIS} r={3} className="fill-foreground" />
          <SvgText x={m.x} y={AXIS + 15} size={12} bold>{m.label}</SvgText>
        </g>
      ))}
      <SvgText x={pole + 12} y={AXIS + 15} size={12} bold anchor="start">P</SvgText>
      {!hideResult && (
        <SvgText x={W / 2} y={14} size={11} className="fill-muted-foreground">
          {img.atInfinity ? "Object at F: reflected rays are parallel" : img.real ? "Real image: rays actually meet" : "Virtual image: rays only appear to come from behind the mirror"}
        </SvgText>
      )}
    </SvgFrame>
  );
}

/** Interactive ray diagram for concave and convex mirrors. */
export default function MirrorSim(props: Props) {
  const [mirror, setMirror] = useState(props.mirror);
  const [f, setF] = useState(props.focalLength);
  const [u, setU] = useState(props.objectDistance);
  const img = mirrorImage(mirror, f, u);

  return (
    <div className="space-y-3">
      <MirrorDiagram mirror={mirror} focalLength={f} objectDistance={u} hideResult={props.hideResult} />
      {!props.hideResult && (
        <SimReadout
          items={[
            { label: "Object distance u", value: `${u} cm` },
            { label: "Focal length f", value: `${f} cm` },
            {
              label: "Image distance v",
              value: img.atInfinity ? "infinity" : `${fmt(Math.abs(img.v))} cm ${img.real ? "in front" : "behind"}`,
            },
            { label: "Magnification", value: img.atInfinity ? "n/a" : fmt(Math.abs(img.m)) },
            { label: "Nature of image", value: describeImage(img) },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimToggle options={MIRROR_KINDS} value={mirror} onChange={setMirror} />
          <SimSlider label="Object distance" value={u} min={2} max={60} unit="cm" onChange={setU} />
          <SimSlider label="Focal length" value={f} min={5} max={20} unit="cm" onChange={setF} />
        </SimControls>
      )}
    </div>
  );
}
