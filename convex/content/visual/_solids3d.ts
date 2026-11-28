import type { WireframeDiagram } from "../../schema/diagram.ts";

/**
 * Builders for 3D wireframe solids. The renderer uses an oblique view from the
 * front-right and slightly above, so the back-bottom-left corner is hidden and
 * every edge meeting it is dashed. Lines inside the solid are dashed too.
 */

type Edge = WireframeDiagram["edges"][number];
type Extras = {
  edgeLabels?: Record<string, string>;
  // Which side of from→to each label sits on, keyed like edgeLabels
  edgeSides?: Record<string, "left" | "right">;
  extraPoints?: WireframeDiagram["points"];
  extraEdges?: Edge[];
  faces?: WireframeDiagram["faces"];
  angles?: WireframeDiagram["angles"];
  caption?: string;
};

const edge = (from: string, to: string, hidden = false): Edge => ({
  from,
  to,
  ...(hidden ? { hidden } : {}),
});

/** Hidden internal line, e.g. a space diagonal or a height. */
export const inner = (from: string, to: string, label?: string): Edge => ({
  from,
  to,
  hidden: true,
  ...(label ? { label } : {}),
});

function assemble(
  points: WireframeDiagram["points"],
  edges: Edge[],
  x: Extras,
): WireframeDiagram {
  const labelled = edges.map((e) => {
    const label = x.edgeLabels?.[`${e.from}${e.to}`];
    const labelSide = x.edgeSides?.[`${e.from}${e.to}`];
    return label ? { ...e, label, ...(labelSide ? { labelSide } : {}) } : e;
  });
  return {
    type: "wireframe",
    points: [...points, ...(x.extraPoints ?? [])],
    edges: [...labelled, ...(x.extraEdges ?? [])],
    ...(x.faces ? { faces: x.faces } : {}),
    ...(x.angles ? { angles: x.angles } : {}),
    ...(x.caption ? { caption: x.caption } : {}),
  };
}

/** Cuboid ABCDEFGH: base ABCD (A front-left, D back-left, hidden), top EFGH above it. */
export function cuboid(
  l: number,
  h: number,
  d: number,
  x: Extras = {},
): WireframeDiagram {
  const points = [
    { id: "A", x: 0, y: 0, z: 0, label: "A" },
    { id: "B", x: l, y: 0, z: 0, label: "B" },
    { id: "C", x: l, y: 0, z: d, label: "C" },
    { id: "D", x: 0, y: 0, z: d, label: "D" },
    { id: "E", x: 0, y: h, z: 0, label: "E" },
    { id: "F", x: l, y: h, z: 0, label: "F" },
    { id: "G", x: l, y: h, z: d, label: "G" },
    { id: "H", x: 0, y: h, z: d, label: "H" },
  ];
  const edges = [
    edge("A", "B"),
    edge("B", "C"),
    edge("C", "D", true),
    edge("D", "A", true),
    edge("E", "F"),
    edge("F", "G"),
    edge("G", "H"),
    edge("H", "E"),
    edge("A", "E"),
    edge("B", "F"),
    edge("C", "G"),
    edge("D", "H", true),
  ];
  return assemble(points, edges, x);
}

/**
 * Right prism from a front cross-section `profile` ([x, y] corners, anticlockwise).
 * Front corners are F0, F1, ...; back corners B0, B1, .... Edge labels are keyed
 * like "F0F1" or "F1B1". An edge is dashed when both faces meeting at it face away
 * from the viewer (who sees the front, the top and the right). The front is shaded.
 */
export function prism(
  profile: number[][],
  len: number,
  x: Extras = {},
): WireframeDiagram {
  const n = profile.length;
  const points = [
    ...profile.map(([px, py], i) => ({ id: `F${i}`, x: px, y: py, z: 0 })),
    ...profile.map(([px, py], i) => ({ id: `B${i}`, x: px, y: py, z: len })),
  ];
  const next = (i: number) => (i + 1) % n;
  // Side face i joins corners i and i+1; its outward normal is (dy, -dx) for an anticlockwise profile
  const sideVisible = profile.map(([x0, y0], i) => {
    const [x1, y1] = profile[next(i)];
    return (y1 - y0) * 0.45 + -(x1 - x0) * 0.32 > 1e-9;
  });
  const edges = [
    ...profile.map((_, i) => edge(`F${i}`, `F${next(i)}`)),
    ...profile.map((_, i) => edge(`B${i}`, `B${next(i)}`, !sideVisible[i])),
    ...profile.map((_, i) =>
      edge(`F${i}`, `B${i}`, !sideVisible[i] && !sideVisible[(i - 1 + n) % n]),
    ),
  ];
  const faces = x.faces ?? [{ points: profile.map((_, i) => `F${i}`) }];
  return assemble(points, edges, { ...x, faces });
}

/** Right pyramid VABCD on a rectangular base, with base centre O (unlabelled unless used). */
export function pyramid(
  l: number,
  h: number,
  d: number,
  x: Extras & { showHeight?: boolean } = {},
): WireframeDiagram {
  const points = [
    { id: "A", x: 0, y: 0, z: 0, label: "A" },
    { id: "B", x: l, y: 0, z: 0, label: "B" },
    { id: "C", x: l, y: 0, z: d, label: "C" },
    { id: "D", x: 0, y: 0, z: d, label: "D" },
    { id: "V", x: l / 2, y: h, z: d / 2, label: "V", labelPos: "n" as const },
    {
      id: "O",
      x: l / 2,
      y: 0,
      z: d / 2,
      ...(x.showHeight ? { label: "O", labelPos: "e" as const } : {}),
    },
  ];
  const edges = [
    edge("A", "B"),
    edge("B", "C"),
    edge("C", "D", true),
    edge("D", "A", true),
    edge("V", "A"),
    edge("V", "B"),
    edge("V", "C"),
    edge("V", "D", true),
    ...(x.showHeight ? [inner("V", "O")] : []),
  ];
  return assemble(points, edges, x);
}

/**
 * Triangular prism: front triangle ABC (C is the top, `apexX` across from A), back face DEF.
 * D, behind A, is hidden.
 */
export function triPrism(
  w: number,
  h: number,
  len: number,
  apexX = w / 2,
  x: Extras = {},
): WireframeDiagram {
  const points = [
    { id: "A", x: 0, y: 0, z: 0, label: "A" },
    { id: "B", x: w, y: 0, z: 0, label: "B" },
    { id: "C", x: apexX, y: h, z: 0, label: "C" },
    { id: "D", x: 0, y: 0, z: len, label: "D" },
    { id: "E", x: w, y: 0, z: len, label: "E" },
    { id: "F", x: apexX, y: h, z: len, label: "F" },
  ];
  const edges = [
    edge("A", "B"),
    edge("B", "C"),
    edge("C", "A"),
    edge("D", "E", true),
    edge("E", "F"),
    edge("F", "D", true),
    edge("A", "D", true),
    edge("B", "E"),
    edge("C", "F"),
  ];
  return assemble(points, edges, x);
}
