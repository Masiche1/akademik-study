import { useId } from "react";
import type { GeometryRegion } from "@/convex/schema/diagram.ts";
import { add, len, scale, sub, unit, type Vec } from "./svg-utils.ts";

type Props = {
  regions: GeometryRegion[];
  get: (id: string) => Vec;
  k: number;
};

/** Sweep from `a` to `b` anticlockwise (maths sense) around `c`; returns the SVG arc pieces. */
function arcBetween(c: Vec, a: Vec, b: Vec) {
  const r = len(sub(a, c));
  // SVG y points down, so maths angles use -y
  const angA = Math.atan2(-(a.y - c.y), a.x - c.x);
  let angB = Math.atan2(-(b.y - c.y), b.x - c.x);
  if (angB <= angA + 1e-9) angB += Math.PI * 2;
  const large = angB - angA > Math.PI ? 1 : 0;
  // Snap the end point onto the circle in case `to` is not exactly at radius r
  const end = add(c, scale(unit(sub(b, c)), r));
  return { r, large, start: a, end };
}

function regionPath(region: GeometryRegion, get: (id: string) => Vec, k: number): { area: string; edge: string } {
  switch (region.kind) {
    case "polygon": {
      const d = region.points.map((id, i) => `${i ? "L" : "M"} ${get(id).x} ${get(id).y}`).join(" ") + " Z";
      return { area: d, edge: d };
    }
    case "circle": {
      const c = get(region.center);
      const r = region.radius * k;
      const d = `M ${c.x - r} ${c.y} A ${r} ${r} 0 1 0 ${c.x + r} ${c.y} A ${r} ${r} 0 1 0 ${c.x - r} ${c.y} Z`;
      return { area: d, edge: d };
    }
    case "sector":
    case "segment": {
      const c = get(region.center);
      const { r, large, start, end } = arcBetween(c, get(region.from), get(region.to));
      const arc = `A ${r} ${r} 0 ${large} 0 ${end.x} ${end.y}`;
      const area =
        region.kind === "sector"
          ? `M ${c.x} ${c.y} L ${start.x} ${start.y} ${arc} Z`
          : `M ${start.x} ${start.y} ${arc} Z`;
      return { area, edge: region.outline === "arc" ? `M ${start.x} ${start.y} ${arc}` : area };
    }
  }
}

const FILL: Record<GeometryRegion["fill"], string> = {
  shaded: "fill-accent/45",
  blank: "fill-card",
  plain: "fill-primary/5",
};

/** Shaded parts, cut-outs and tinted shapes for "find the shaded area" questions. */
export default function GeometryRegions({ regions, get, k }: Props) {
  const hatchId = `hatch-${useId().replace(/:/g, "")}`;
  return (
    <>
      <defs>
        <pattern id={hatchId} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" className="stroke-foreground/45" strokeWidth={1.3} />
        </pattern>
      </defs>
      {regions.map((region, i) => {
        const { area, edge } = regionPath(region, get, k);
        return (
          <g key={`rg${i}`}>
            <path d={area} className={FILL[region.fill]} fillRule="evenodd" />
            {region.fill === "shaded" && <path d={area} fill={`url(#${hatchId})`} />}
            {region.outline !== "none" && (
              <path d={edge} fill="none" className="stroke-foreground" strokeWidth={2} strokeLinejoin="round" />
            )}
          </g>
        );
      })}
    </>
  );
}
