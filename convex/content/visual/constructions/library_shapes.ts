import {
  arcBetween,
  arcThru,
  cc,
  circumcentre,
  dist,
  foot,
  ghost,
  incentre,
  lerp,
  polar,
  pt,
  seg,
  xy,
  type ConstructionStep,
  type Layer,
  type XY,
} from "../_constructions.ts";
import { bisector } from "./library_basic.ts";

/* Ruler-and-compass recipes for triangles, quadrilaterals and circles. Lengths in cm. */

/** 60° at A on the line towards +x: compass arc (radius r), crossing arc, then the ray. */
function sixtyAt(
  A: XY,
  r: number,
  rayLen: number,
): { arcs: Layer; ray: Layer; dir: number } {
  const X = xy(A.x + r, A.y);
  const Y = polar(A, r, 60);
  return {
    dir: 60,
    arcs: {
      arcs: [
        { center: "A", radius: r, from: -6, to: 72 },
        arcThru("X60", X, Y, 16),
      ],
      points: [ghost("X60", X)],
    },
    ray: {
      points: [ghost("ray60", polar(A, rayLen, 60))],
      segments: [seg("A", "ray60")],
    },
  };
}

/* ---------- Triangle from three sides (SSS) ---------- */
export function triangleSSSSteps(c = 7, b = 5, a = 6): ConstructionStep[] {
  const A = xy(0, 0);
  const B = xy(c, 0);
  const C = cc(A, b, B, a)[0];
  return [
    {
      text: `Draw the base $AB=${c}$ cm.`,
      add: {
        points: [pt("A", A, "sw"), pt("B", B, "se")],
        segments: [seg("A", "B", { label: `${c} cm`, labelSide: "right" })],
      },
    },
    {
      text: `Open the compass to ${b} cm. With centre $A$, draw an arc above $AB$.`,
      add: { arcs: [arcThru("A", A, C, 18)] },
    },
    {
      text: `Open the compass to ${a} cm. With centre $B$, draw an arc that crosses the first arc at $C$.`,
      add: { arcs: [arcThru("B", B, C, 18)], points: [pt("C", C, "n")] },
    },
    {
      text: "Join $AC$ and $BC$ to complete the triangle.",
      add: {
        segments: [
          seg("A", "C", { label: `${b} cm` }),
          seg("B", "C", { label: `${a} cm` }),
        ],
      },
    },
  ];
}

/* ---------- Triangle from two sides and the included angle (SAS) ---------- */
export function triangleSASSteps(c = 6, b = 5): ConstructionStep[] {
  const A = xy(0, 0);
  const B = xy(c, 0);
  const C = polar(A, b, 60);
  const s = sixtyAt(A, 3, b + 1.2);
  return [
    {
      text: `Draw the base $AB=${c}$ cm.`,
      add: {
        points: [pt("A", A, "sw"), pt("B", B, "se")],
        segments: [seg("A", "B", { label: `${c} cm`, labelSide: "right" })],
      },
    },
    {
      text: "Construct $60^\\circ$ at $A$: an arc centred at $A$, then an arc of the same radius centred where it cuts $AB$.",
      add: s.arcs,
    },
    {
      text: "Draw the ray from $A$ through the crossing point.",
      add: {
        ...s.ray,
        angles: [{ vertex: "A", from: "B", to: "ray60", label: "60°" }],
      },
    },
    {
      text: `With centre $A$ and radius ${b} cm, mark $C$ on the ray.`,
      add: { arcs: [arcThru("A", A, C, 10)], points: [pt("C", C, "nw")] },
    },
    {
      text: "Join $B$ to $C$ to complete triangle $ABC$.",
      add: { segments: [seg("B", "C")] },
    },
  ];
}

/* ---------- Square and rectangle (90° at A) ---------- */
export function rectangleSteps(w: number, h: number): ConstructionStep[] {
  const name = w === h ? "square" : "rectangle";
  const A = xy(0, 0);
  const B = xy(w, 0);
  const D = xy(0, h);
  const C = xy(w, h);
  const X = xy(-2, 0);
  const Y = xy(2, 0);
  const Q = cc(X, 3.4, Y, 3.4)[0];
  return [
    {
      text: `Draw $AB=${w}$ cm and extend the line a little beyond $A$.`,
      add: {
        points: [pt("A", A, "sw"), pt("B", B, "se"), ghost("L", xy(-3, 0))],
        segments: [seg("L", "B")],
      },
    },
    {
      text: "Construct $90^\\circ$ at $A$: with centre $A$ mark $X$ and $Y$ on the line, then draw arcs from $X$ and $Y$ that cross above $A$.",
      add: {
        points: [ghost("X", X), ghost("Y", Y)],
        arcs: [
          arcThru("A", A, X, 12),
          arcThru("A", A, Y, 12),
          arcThru("X", X, Q, 14),
          arcThru("Y", Y, Q, 14),
        ],
      },
    },
    {
      text: "Draw the perpendicular from $A$ through the crossing point.",
      add: {
        points: [ghost("Top", xy(0, h + 1.2))],
        segments: [seg("A", "Top")],
        angles: [{ vertex: "A", from: "B", to: "Top", right: true }],
      },
    },
    {
      text: `With centre $A$ and radius ${h} cm, mark $D$ on the perpendicular.`,
      add: { arcs: [arcThru("A", A, D, 10)], points: [pt("D", D, "w")] },
    },
    {
      text: `With centre $D$ (radius ${w} cm) and centre $B$ (radius ${h} cm), draw arcs that cross at $C$.`,
      add: {
        arcs: [arcThru("D", D, C, 12), arcThru("B", B, C, 12)],
        points: [pt("C", C, "ne")],
      },
    },
    {
      text: `Join $BC$ and $DC$. $ABCD$ is the ${name}.`,
      add: { segments: [seg("B", "C"), seg("D", "C")] },
    },
  ];
}

/* ---------- Rhombus and parallelogram with angle A = 60° ---------- */
export function parallelogramSteps(w: number, h: number): ConstructionStep[] {
  const name = w === h ? "rhombus" : "parallelogram";
  const A = xy(0, 0);
  const B = xy(w, 0);
  const D = polar(A, h, 60);
  const C = xy(B.x + D.x, D.y);
  const s = sixtyAt(A, 2.5, h + 1);
  return [
    {
      text: `Draw $AB=${w}$ cm.`,
      add: {
        points: [pt("A", A, "sw"), pt("B", B, "se")],
        segments: [seg("A", "B")],
      },
    },
    {
      text: "Construct $60^\\circ$ at $A$ and draw the ray.",
      add: {
        arcs: s.arcs.arcs,
        segments: s.ray.segments,
        points: [...(s.arcs.points ?? []), ...(s.ray.points ?? [])],
        angles: [{ vertex: "A", from: "B", to: "ray60", label: "60°" }],
      },
    },
    {
      text: `With centre $A$ and radius ${h} cm, mark $D$ on the ray.`,
      add: { arcs: [arcThru("A", A, D, 10)], points: [pt("D", D, "w")] },
    },
    {
      text: `With centre $D$ (radius ${w} cm) and centre $B$ (radius ${h} cm), draw arcs that cross at $C$.`,
      add: {
        arcs: [arcThru("D", D, C, 12), arcThru("B", B, C, 12)],
        points: [pt("C", C, "ne")],
      },
    },
    {
      text: `Join $BC$ and $DC$. Opposite sides are equal, so $ABCD$ is a ${name}.`,
      add: { segments: [seg("B", "C"), seg("D", "C")] },
    },
  ];
}

/* ---------- Trapezium: AB = 7, angle A = 60°, AD = 4, DC = 3 parallel to AB ---------- */
export function trapeziumSteps(): ConstructionStep[] {
  const A = xy(0, 0);
  const B = xy(7, 0);
  const D = polar(A, 4, 60);
  const X = xy(3, 0);
  const C = xy(D.x + 3, D.y);
  const s = sixtyAt(A, 2, 5);
  return [
    {
      text: "Draw $AB=7$ cm.",
      add: {
        points: [pt("A", A, "sw"), pt("B", B, "se")],
        segments: [seg("A", "B")],
      },
    },
    {
      text: "Construct $60^\\circ$ at $A$, draw the ray and mark $D$ with $AD=4$ cm.",
      add: {
        segments: s.ray.segments,
        points: [
          ...(s.arcs.points ?? []),
          ...(s.ray.points ?? []),
          pt("D", D, "w"),
        ],
        arcs: [...(s.arcs.arcs ?? []), arcThru("A", A, D, 8)],
      },
    },
    {
      text: "Mark $X$ on $AB$ with $AX=3$ cm (the length of $DC$).",
      add: { points: [pt("X", X, "s")], arcs: [arcThru("A", A, X, 8)] },
    },
    {
      text: "With centre $D$ and radius $AX=3$ cm, then centre $X$ and radius $AD=4$ cm, draw arcs that cross at $C$.",
      add: {
        arcs: [arcThru("D", D, C, 12), arcThru("X", X, C, 12)],
        points: [pt("C", C, "ne")],
      },
    },
    {
      text: "Join $DC$ and $BC$. $AXCD$ is a parallelogram, so $DC$ is parallel to $AB$: $ABCD$ is a trapezium.",
      add: {
        segments: [
          seg("D", "C", { parallel: 1 }),
          seg("B", "C"),
          seg("X", "B", { parallel: 1 }),
        ],
      },
    },
  ];
}

/* ---------- Shared triangle for circle constructions ---------- */
const TA = xy(0, 0);
const TB = xy(7, 0);
const TC = cc(TA, 5, TB, 6)[0];
export const TRIANGLE = { A: TA, B: TB, C: TC } as const;

export function triangleLayer(): Layer {
  return {
    points: [pt("A", TA, "sw"), pt("B", TB, "se"), pt("C", TC, "n")],
    segments: [seg("A", "B"), seg("B", "C"), seg("C", "A")],
  };
}

/** Perpendicular bisector of PQ drawn as arcs plus the line between their crossings. */
function perpBisector(tag: string, P: XY, Q: XY, factor = 0.75): Layer {
  const r = dist(P, Q) * factor;
  const [X, Y] = cc(P, r, Q, r);
  return {
    points: [
      ghost(`${tag}1`, X),
      ghost(`${tag}2`, Y),
      ghost(`${tag}P`, P),
      ghost(`${tag}Q`, Q),
    ],
    arcs: [
      arcThru(`${tag}P`, P, X, 10),
      arcThru(`${tag}P`, P, Y, 10),
      arcThru(`${tag}Q`, Q, X, 10),
      arcThru(`${tag}Q`, Q, Y, 10),
    ],
    segments: [seg(`${tag}1`, `${tag}2`, { dashed: true })],
  };
}

/* ---------- Circumscribed circle (through all three vertices) ---------- */
export function circumcircleSteps(): ConstructionStep[] {
  const O = circumcentre(TA, TB, TC);
  return [
    {
      text: "Draw the triangle $ABC$ (here $AB=7$, $BC=6$, $AC=5$ cm).",
      add: triangleLayer(),
    },
    {
      text: "Construct the perpendicular bisector of $AB$.",
      add: perpBisector("ab", TA, TB),
    },
    {
      text: "Construct the perpendicular bisector of $BC$. The two bisectors meet at $O$, the circumcentre.",
      add: {
        ...perpBisector("bc", TB, TC),
        points: [...(perpBisector("bc", TB, TC).points ?? []), pt("O", O, "w")],
      },
    },
    {
      text: `With centre $O$ and radius $OA$ (about ${dist(O, TA).toFixed(1)} cm), draw the circle. It passes through $A$, $B$ and $C$.`,
      add: {
        circles: [
          { center: "O", radius: Math.round(dist(O, TA) * 1000) / 1000 },
        ],
        segments: [seg("O", "A", { dashed: true })],
      },
    },
  ];
}

/* ---------- Inscribed circle (touching all three sides) ---------- */
export function incircleSteps(): ConstructionStep[] {
  const { at: I, r } = incentre(TA, TB, TC);
  const bisectAt = (v: string, V: XY, U: XY, W: XY) => {
    const P = lerp(V, U, 1.6 / dist(V, U));
    const Q = lerp(V, W, 1.6 / dist(V, W));
    const b = bisector(
      { v, p: `${v}p`, q: `${v}q`, r: `${v}r` },
      V,
      P,
      Q,
      1.4,
      1,
    );
    // Extend each bisector just past the incentre
    const reach = (dist(V, I) / dist(V, b.R)) * 1.35;
    const line = bisector(
      { v, p: `${v}p`, q: `${v}q`, r: `${v}r` },
      V,
      P,
      Q,
      1.4,
      reach,
    ).line;
    return {
      points: [ghost(`${v}p`, P), ghost(`${v}q`, Q), ...(line.points ?? [])],
      arcs: [arcBetween(v, V, P, Q, 4), ...(b.arcs.arcs ?? [])],
      segments: (line.segments ?? []).map((s) => ({ ...s, dashed: true })),
    } satisfies Layer;
  };
  const N = foot(I, TA, TB);
  return [
    { text: "Draw the triangle $ABC$.", add: triangleLayer() },
    { text: "Bisect angle $A$.", add: bisectAt("A", TA, TB, TC) },
    {
      text: "Bisect angle $B$. The bisectors meet at $I$, the incentre.",
      add: {
        ...bisectAt("B", TB, TC, TA),
        points: [...bisectAt("B", TB, TC, TA).points, pt("I", I, "n")],
      },
    },
    {
      text: "Construct the perpendicular from $I$ to $AB$, meeting it at $N$. $IN$ is the radius.",
      add: {
        points: [pt("N", N, "s")],
        segments: [seg("I", "N")],
        angles: [{ vertex: "N", from: "B", to: "I", right: true }],
      },
    },
    {
      text: `With centre $I$ and radius $IN$ (about ${r.toFixed(1)} cm), draw the circle. It touches all three sides.`,
      add: { circles: [{ center: "I", radius: Math.round(r * 1000) / 1000 }] },
    },
  ];
}

/* ---------- Regular hexagon inscribed in a circle ---------- */
export function hexagonSteps(r = 4): ConstructionStep[] {
  const O = xy(0, 0);
  const ids = ["A", "B", "C", "D", "E", "F"];
  const pos = ["e", "ne", "nw", "w", "sw", "se"] as const;
  const V = ids.map((_, i) => polar(O, r, i * 60));
  return [
    {
      text: `Draw a circle with centre $O$ and radius ${r} cm. Mark $A$ on the circle.`,
      add: {
        points: [pt("O", O, "s"), pt("A", V[0], "e")],
        circles: [{ center: "O", radius: r }],
      },
    },
    {
      text: `Keep the compass at ${r} cm (the radius). From $A$, cut the circle at $B$; from $B$ cut at $C$; carry on round to $F$.`,
      add: {
        points: ids.slice(1).map((id, i) => pt(id, V[i + 1], pos[i + 1])),
        arcs: V.slice(0, 5).map((v, i) => arcThru(ids[i], v, V[i + 1], 14)),
      },
    },
    {
      text: "Join $A$, $B$, $C$, $D$, $E$, $F$ in order. Each side equals the radius, so the hexagon is regular.",
      add: { segments: ids.map((id, i) => seg(id, ids[(i + 1) % 6])) },
    },
  ];
}

/* ---------- Square inscribed in a circle ---------- */
export function inscribedSquareSteps(r = 4): ConstructionStep[] {
  const O = xy(0, 0);
  const A = xy(-r, 0);
  const C = xy(r, 0);
  const R = r * 1.5;
  const [X, Y] = cc(A, R, C, R);
  return [
    {
      text: `Draw a circle with centre $O$, radius ${r} cm, and a diameter $AC$.`,
      add: {
        points: [pt("O", O, "se"), pt("A", A, "w"), pt("C", C, "e")],
        circles: [{ center: "O", radius: r }],
        segments: [seg("A", "C")],
      },
    },
    {
      text: "Construct the perpendicular bisector of $AC$: arcs from $A$ and $C$ crossing above and below the circle.",
      add: {
        points: [ghost("X", X), ghost("Y", Y)],
        arcs: [
          arcThru("A", A, X, 8),
          arcThru("A", A, Y, 8),
          arcThru("C", C, X, 8),
          arcThru("C", C, Y, 8),
        ],
        segments: [seg("X", "Y", { dashed: true })],
      },
    },
    {
      text: "The bisector is a second diameter. It meets the circle at $B$ and $D$.",
      add: {
        points: [pt("B", xy(0, r), "ne"), pt("D", xy(0, -r), "se")],
        angles: [{ vertex: "O", from: "C", to: "B", right: true }],
      },
    },
    {
      text: "Join $A$, $B$, $C$, $D$. The diagonals are equal and meet at $90^\\circ$, so $ABCD$ is a square.",
      add: {
        segments: [seg("A", "B"), seg("B", "C"), seg("C", "D"), seg("D", "A")],
      },
    },
  ];
}
