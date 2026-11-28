import {
  arcBetween,
  arcThru,
  asSetup,
  cc,
  farFrom,
  ghost,
  lerp,
  polar,
  pt,
  seg,
  xy,
  type ConstructionStep,
  type Layer,
  type XY,
} from "../_constructions.ts";

/* Reusable ruler-and-compass recipes. Lengths are in cm. */

type BisectIds = { v: string; p: string; q: string; r: string };

/**
 * Bisect the angle at V, given P and Q on its arms at equal distance from V.
 * Returns the crossing arcs (step 1) and the bisector line (step 2).
 */
export function bisector(
  ids: BisectIds,
  V: XY,
  P: XY,
  Q: XY,
  r: number,
  reach = 1.25,
): { R: XY; arcs: Layer; line: Layer } {
  const R = farFrom(V, cc(P, r, Q, r));
  return {
    R,
    arcs: { arcs: [arcThru(ids.p, P, R), arcThru(ids.q, Q, R)] },
    line: {
      points: [ghost(`${ids.r}end`, lerp(V, R, reach))],
      segments: [seg(ids.v, `${ids.r}end`)],
    },
  };
}

/* ---------- Perpendicular bisector of AB ---------- */
export function perpBisectorSteps(len = 6, r = 4): ConstructionStep[] {
  const A = xy(0, 0);
  const B = xy(len, 0);
  const [X, Y] = cc(A, r, B, r);
  return [
    {
      text: `Draw the line $AB$, ${len} cm long.`,
      add: {
        points: [pt("A", A, "w"), pt("B", B, "e")],
        segments: [seg("A", "B", { label: `${len} cm`, labelSide: "right" })],
      },
    },
    {
      text: `Open the compass to more than half of $AB$ (say ${r} cm). With centre $A$, draw an arc above and an arc below $AB$.`,
      add: { arcs: [arcThru("A", A, X), arcThru("A", A, Y)] },
    },
    {
      text: "Keep the same radius. With centre $B$, draw arcs that cross the first two at $P$ and $Q$.",
      add: {
        arcs: [arcThru("B", B, X), arcThru("B", B, Y)],
        points: [pt("P", X, "n"), pt("Q", Y, "s")],
      },
    },
    {
      text: "Join $P$ to $Q$. $PQ$ cuts $AB$ at its midpoint $M$ at $90^\\circ$, so $AM=MB$.",
      add: {
        segments: [seg("P", "Q")],
        points: [pt("M", xy(len / 2, 0), "nw")],
        angles: [{ vertex: "M", from: "B", to: "P", right: true }],
      },
    },
  ];
}

/* ---------- Bisector of angle AOB ---------- */
export function angleBisectorSteps(deg = 70): ConstructionStep[] {
  const O = xy(0, 0);
  const A = xy(6, 0);
  const B = polar(O, 6, deg);
  const P = xy(3, 0);
  const Q = polar(O, 3, deg);
  const b = bisector({ v: "O", p: "P", q: "Q", r: "R" }, O, P, Q, 2.6, 2.2);
  return [
    {
      text: `Draw the angle $AOB$ (${deg}°).`,
      add: {
        points: [pt("O", O, "sw"), pt("A", A, "e"), pt("B", B, "n")],
        segments: [seg("O", "A"), seg("O", "B")],
        angles: [{ vertex: "O", from: "A", to: "B", label: `${deg}°` }],
      },
    },
    {
      text: "With centre $O$, draw an arc that cuts $OA$ at $P$ and $OB$ at $Q$.",
      add: {
        arcs: [arcBetween("O", O, P, Q)],
        points: [pt("P", P, "s"), pt("Q", Q, "w")],
      },
    },
    {
      text: "With centres $P$ and $Q$ and the same radius, draw two arcs that cross at $R$.",
      add: { ...b.arcs, points: [pt("R", b.R, "ne")] },
    },
    {
      text: `Join $O$ to $R$ and extend it. $OR$ bisects the angle: each part is ${deg / 2}°.`,
      add: b.line,
    },
  ];
}

/* ---------- Perpendicular from a point P to the line AB ---------- */
export function perpFromPointSteps(): ConstructionStep[] {
  const A = xy(0, 0);
  const B = xy(8, 0);
  const P = xy(3.5, 4);
  const X = xy(0.5, 0);
  const Y = xy(6.5, 0);
  const Q = cc(X, 4.5, Y, 4.5)[1];
  return [
    {
      text: "Draw the line $AB$ and mark the point $P$ above it.",
      add: {
        points: [pt("A", A, "w"), pt("B", B, "e"), pt("P", P, "n")],
        segments: [seg("A", "B")],
      },
    },
    {
      text: "With centre $P$, draw an arc that cuts $AB$ at $X$ and $Y$.",
      add: {
        arcs: [arcBetween("P", P, X, Y)],
        points: [pt("X", X, "nw"), pt("Y", Y, "ne")],
      },
    },
    {
      text: "With centres $X$ and $Y$ and the same radius, draw arcs that cross below $AB$ at $Q$.",
      add: {
        arcs: [arcThru("X", X, Q), arcThru("Y", Y, Q)],
        points: [pt("Q", Q, "s")],
      },
    },
    {
      text: "Join $P$ to $Q$. It meets $AB$ at $N$ at $90^\\circ$. $PN$ is the shortest distance from $P$ to the line.",
      add: {
        segments: [seg("P", "Q")],
        points: [pt("N", xy(3.5, 0), "se")],
        angles: [{ vertex: "N", from: "B", to: "P", right: true }],
      },
    },
  ];
}

/* ---------- 90° at a point P on a line ---------- */
export function rightAngleSteps(): ConstructionStep[] {
  const A = xy(0, 0);
  const B = xy(8, 0);
  const P = xy(4, 0);
  const X = xy(1.5, 0);
  const Y = xy(6.5, 0);
  const Qtop = cc(X, 4, Y, 4)[0];
  return [
    {
      text: "Draw the line $AB$ and mark the point $P$ on it.",
      add: {
        points: [pt("A", A, "w"), pt("B", B, "e"), pt("P", P, "s")],
        segments: [seg("A", "B")],
      },
    },
    {
      text: "With centre $P$ and a small radius, draw arcs that cut the line at $X$ and $Y$.",
      add: {
        arcs: [arcThru("P", P, X), arcThru("P", P, Y)],
        points: [pt("X", X, "s"), pt("Y", Y, "s")],
      },
    },
    {
      text: "Open the compass wider. With centres $X$ and $Y$, draw arcs that cross at $Q$.",
      add: {
        arcs: [arcThru("X", X, Qtop), arcThru("Y", Y, Qtop)],
        points: [pt("Q", Qtop, "n")],
      },
    },
    {
      text: "Join $P$ to $Q$. Angle $QPB=90^\\circ$.",
      add: {
        segments: [seg("P", "Q")],
        angles: [{ vertex: "P", from: "Y", to: "Q", right: true }],
      },
    },
  ];
}

/* ---------- 60° at A ---------- */
const A60 = xy(0, 0);
const X60 = xy(4, 0);
const Y60 = polar(A60, 4, 60);

export function angle60Steps(): ConstructionStep[] {
  return [
    {
      text: "Draw the line $AB$.",
      add: {
        points: [pt("A", A60, "sw"), pt("B", xy(7, 0), "e")],
        segments: [seg("A", "B")],
      },
    },
    {
      text: "With centre $A$, draw a long arc that cuts $AB$ at $X$.",
      add: {
        arcs: [{ center: "A", radius: 4, from: -6, to: 80 }],
        points: [pt("X", X60, "s")],
      },
    },
    {
      text: "Keep the same radius. With centre $X$, draw an arc that crosses the first arc at $Y$.",
      add: { arcs: [arcThru("X", X60, Y60, 18)], points: [pt("Y", Y60, "e")] },
    },
    {
      text: "Join $A$ to $Y$ and extend it. Triangle $AXY$ is equilateral, so angle $YAB=60^\\circ$.",
      add: {
        points: [ghost("Yend", polar(A60, 6.5, 60))],
        segments: [seg("A", "Yend")],
        angles: [{ vertex: "A", from: "B", to: "Y", label: "60°" }],
      },
    },
  ];
}

/* ---------- 30° by bisecting 60° ---------- */
export function angle30Steps(): ConstructionStep[] {
  const b = bisector(
    { v: "A", p: "X", q: "Y", r: "R" },
    A60,
    X60,
    Y60,
    2.6,
    1.6,
  );
  return [
    asSetup(
      "Construct an angle of $60^\\circ$ at $A$ as before, with arc points $X$ and $Y$.",
      angle60Steps(),
    ),
    {
      text: "With centres $X$ and $Y$ and the same radius, draw arcs that cross at $R$.",
      add: { ...b.arcs, points: [pt("R", b.R, "e")] },
    },
    {
      text: "Join $A$ to $R$. This bisects the $60^\\circ$ angle, so angle $RAB=30^\\circ$.",
      add: {
        ...b.line,
        angles: [{ vertex: "A", from: "B", to: "R", label: "30°" }],
      },
    },
  ];
}

/* ---------- 45° by bisecting 90° ---------- */
export function angle45Steps(): ConstructionStep[] {
  const P = xy(4, 0);
  const Y = xy(6.5, 0);
  const Z = xy(4, 2.5);
  const b = bisector({ v: "P", p: "Y", q: "Z", r: "R" }, P, Y, Z, 2.4, 1.5);
  return [
    asSetup(
      "Construct a $90^\\circ$ angle $QPB$ at $P$ as before.",
      rightAngleSteps(),
    ),
    {
      text: "With centre $P$, draw an arc that cuts $PB$ at $Y$ and $PQ$ at $Z$.",
      add: { arcs: [arcBetween("P", P, Y, Z)], points: [pt("Z", Z, "w")] },
    },
    {
      text: "With centres $Y$ and $Z$, draw arcs that cross at $R$.",
      add: { ...b.arcs, points: [pt("R", b.R, "ne")] },
    },
    {
      text: "Join $P$ to $R$. It bisects the right angle, so angle $RPB=45^\\circ$.",
      add: {
        ...b.line,
        angles: [{ vertex: "P", from: "B", to: "R", label: "45°" }],
      },
    },
  ];
}

/* ---------- Line through P parallel to AB ---------- */
export function parallelSteps(): ConstructionStep[] {
  const A = xy(0, 0);
  const X = xy(5, 0);
  const P = xy(2, 3);
  const Q = xy(7, 3);
  return [
    {
      text: "Draw the line $AB$ and mark $P$ above it. Join $A$ to $P$ and mark a point $X$ on $AB$ (here $AX=5$ cm).",
      add: {
        points: [
          pt("A", A, "sw"),
          pt("B", xy(8, 0), "e"),
          pt("P", P, "nw"),
          pt("X", X, "s"),
        ],
        segments: [seg("A", "B"), seg("A", "P")],
      },
    },
    {
      text: "Set the compass to $AX$. With centre $P$, draw an arc to the right of $P$.",
      add: { arcs: [arcThru("P", P, Q, 12)] },
    },
    {
      text: "Set the compass to $AP$. With centre $X$, draw an arc that crosses the first arc at $Q$.",
      add: { arcs: [arcThru("X", X, Q, 14)], points: [pt("Q", Q, "ne")] },
    },
    {
      text: "Draw the line through $P$ and $Q$. $APQX$ is a parallelogram (opposite sides equal), so $PQ$ is parallel to $AB$.",
      add: {
        points: [ghost("L", xy(-0.5, 3)), ghost("Rt", xy(8.5, 3))],
        segments: [
          seg("L", "Rt", { parallel: 1 }),
          seg("X", "B", { parallel: 1 }),
        ],
      },
    },
  ];
}
