import {
  arcBetween,
  arcThru,
  cc,
  dist,
  farFrom,
  foot,
  ghost,
  lerp,
  pt,
  seg,
  type ConstructionStep,
  type Layer,
  type XY,
} from "../_constructions.ts";
import { TRIANGLE, triangleLayer } from "./library_shapes.ts";

/* Escribed circle (excircle) of the shared triangle AB = 7, BC = 6, AC = 5 cm. */

type Vertex = keyof typeof TRIANGLE;

/** Arcs and bisector line for the exterior angle at U, between UW and the extension `ext` of OU. */
function exteriorBisector(u: string, U: XY, W: XY, ext: XY, J: XY): Layer {
  const P = lerp(U, W, 1.6 / dist(U, W));
  const Q = lerp(U, ext, 1.6 / dist(U, ext));
  // The radius must exceed half of PQ or the two arcs will not cross
  const r = Math.max(1.4, dist(P, Q) * 0.75);
  const R = farFrom(U, cc(P, r, Q, r));
  const end = lerp(U, R, (dist(U, J) / dist(U, R)) * 1.2);
  return {
    points: [ghost(`${u}xp`, P), ghost(`${u}xq`, Q), ghost(`${u}xend`, end)],
    arcs: [
      arcBetween(u, U, P, Q, 4),
      arcThru(`${u}xp`, P, R),
      arcThru(`${u}xq`, Q, R),
    ],
    segments: [seg(u, `${u}xend`, { dashed: true })],
  };
}

/** Escribed circle opposite vertex `opp`: it touches the far side and the other two sides produced. */
export function excircleSteps(opp: Vertex): ConstructionStep[] {
  const [u, w] = (["A", "B", "C"] as const).filter((k) => k !== opp);
  const O = TRIANGLE[opp];
  const U = TRIANGLE[u];
  const W = TRIANGLE[w];
  const a = dist(U, W);
  const b = dist(O, W);
  const c = dist(O, U);
  const k = -a + b + c;
  const J = {
    x: (-a * O.x + b * U.x + c * W.x) / k,
    y: (-a * O.y + b * U.y + c * W.y) / k,
  };
  const s = (a + b + c) / 2;
  // Tangent lengths from O equal s, so extend both sides a little past that
  const extU = lerp(O, U, (s + 1.5) / c);
  const extW = lerp(O, W, (s + 1.5) / b);
  const T = foot(J, O, U);
  const r = dist(J, T);
  const centreX = (TRIANGLE.A.x + TRIANGLE.B.x + TRIANGLE.C.x) / 3;
  const jPos = J.x > centreX ? "se" : "sw";
  const exU = exteriorBisector(u, U, W, extU, J);
  const exW = exteriorBisector(w, W, U, extW, J);
  return [
    {
      text: "Draw the triangle $ABC$ (here $AB=7$, $BC=6$, $AC=5$ cm).",
      add: triangleLayer(),
    },
    {
      text: `Produce (extend) $${opp}${u}$ beyond $${u}$ and $${opp}${w}$ beyond $${w}$.`,
      add: {
        points: [ghost("extU", extU), ghost("extW", extW)],
        segments: [seg(u, "extU"), seg(w, "extW")],
      },
    },
    {
      text: `Bisect the exterior angle at $${u}$ (between $${u}${w}$ and $${opp}${u}$ produced).`,
      add: exU,
    },
    {
      text: `Bisect the exterior angle at $${w}$. The two bisectors meet at $J$, the excentre.`,
      add: { ...exW, points: [...(exW.points ?? []), pt("J", J, jPos)] },
    },
    {
      text: `Construct the perpendicular from $J$ to $${opp}${u}$ produced, meeting it at $T$. $JT$ is the radius.`,
      add: {
        points: [pt("T", T, "s")],
        segments: [seg("J", "T")],
        angles: [{ vertex: "T", from: "extU", to: "J", right: true }],
      },
    },
    {
      text: `With centre $J$ and radius $JT$ (about ${r.toFixed(1)} cm), draw the circle. It touches $${u}${w}$ and the other two sides produced.`,
      add: { circles: [{ center: "J", radius: Math.round(r * 1000) / 1000 }] },
    },
  ];
}
