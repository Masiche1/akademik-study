import type { GeometryDiagram, GeometryRegion } from "../../schema/diagram.ts";

/* Builders for area diagrams: composite shapes, half and quarter circles, shaded parts. */

type Seg = NonNullable<GeometryDiagram["segments"]>[number];
type Fill = GeometryRegion["fill"];
type Outline = GeometryRegion["outline"];

export const geo = (d: Omit<GeometryDiagram, "type">): GeometryDiagram => ({
  type: "geometry",
  ...d,
});

/**
 * Edge with a length label. Walk a shape's corners anticlockwise and use side "right"
 * to put each label outside the shape.
 */
export const seg = (
  from: string,
  to: string,
  label?: string,
  extra: Partial<Seg> = { labelSide: "right" },
): Seg => ({
  from,
  to,
  ...(label ? { label } : {}),
  ...extra,
});

const outlined = (outline?: Outline) => (outline ? { outline } : {});

export const polyR = (
  points: string[],
  fill: Fill = "plain",
  outline?: Outline,
): GeometryRegion => ({
  kind: "polygon",
  points,
  fill,
  ...outlined(outline),
});

export const circleR = (
  center: string,
  radius: number,
  fill: Fill = "plain",
  outline?: Outline,
): GeometryRegion => ({
  kind: "circle",
  center,
  radius,
  fill,
  ...outlined(outline),
});

/** Sector anticlockwise from point `from` to point `to` around `center`. */
export const sectorR = (
  center: string,
  from: string,
  to: string,
  fill: Fill = "plain",
  outline?: Outline,
): GeometryRegion => ({
  kind: "sector",
  center,
  from,
  to,
  fill,
  ...outlined(outline),
});

/** Segment (between chord and arc) anticlockwise from `from` to `to` around `center`. */
export const segmentR = (
  center: string,
  from: string,
  to: string,
  fill: Fill = "shaded",
  outline?: Outline,
): GeometryRegion => ({
  kind: "segment",
  center,
  from,
  to,
  fill,
  ...outlined(outline),
});

/** Hidden corner points named `${prefix}0`, `${prefix}1`, ... */
export const corners = (prefix: string, xy: number[][]) =>
  xy.map(([x, y], i) => ({ id: `${prefix}${i}`, x, y, hidden: true }));

export const ids = (prefix: string, n: number) =>
  Array.from({ length: n }, (_, i) => `${prefix}${i}`);

/** Rectangle w × h with a semicircle on its top side (diameter dashed). */
export function rectWithSemicircleTop(
  w: number,
  h: number,
  labels: { w: string; h: string },
  caption?: string,
): GeometryDiagram {
  return geo({
    ...(caption ? { caption } : {}),
    points: [
      ...corners("R", [
        [0, 0],
        [w, 0],
        [w, h],
        [0, h],
      ]),
      { id: "O", x: w / 2, y: h, hidden: true },
    ],
    regions: [
      polyR(ids("R", 4), "plain", "none"),
      sectorR("O", "R2", "R3", "plain", "arc"),
    ],
    segments: [
      seg("R0", "R1", labels.w),
      seg("R1", "R2", labels.h),
      seg("R3", "R0"),
      seg("R3", "R2", undefined, { dashed: true }),
    ],
  });
}

/** Running track: rectangle with a semicircle on each short end. */
export function stadium(
  l: number,
  d: number,
  labels: { l: string; d: string },
  caption?: string,
): GeometryDiagram {
  return geo({
    ...(caption ? { caption } : {}),
    points: [
      ...corners("R", [
        [0, 0],
        [l, 0],
        [l, d],
        [0, d],
      ]),
      { id: "L", x: 0, y: d / 2, hidden: true },
      { id: "M", x: l, y: d / 2, hidden: true },
    ],
    regions: [
      polyR(ids("R", 4), "plain", "none"),
      sectorR("M", "R1", "R2", "plain", "arc"),
      sectorR("L", "R3", "R0", "plain", "arc"),
    ],
    segments: [
      seg("R0", "R1", labels.l),
      seg("R2", "R3"),
      seg("R1", "R2", labels.d, { dashed: true, labelSide: "right" }),
    ],
  });
}
