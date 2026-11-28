import type { GeometryDiagram } from "../../schema/diagram.ts";
import type { GradeExtras } from "../types.ts";
import { makeConcept, s, vq } from "./_helpers.ts";
import {
  circleR,
  corners,
  geo,
  ids,
  polyR,
  rectWithSemicircleTop,
  sectorR,
  seg,
  segmentR,
  stadium,
} from "./_areas.ts";

/* Areas and perimeters of composite shapes, half and quarter circles, and shaded parts. */

const PI = "Use $\\pi=\\frac{22}{7}$.";

/* ------------------------------ Shared diagrams ------------------------------ */

/** L-shape: 10 × 8 rectangle with a 4 × 3 corner removed (top right). */
const lShape = (unit: string, showAll = true): GeometryDiagram =>
  geo({
    points: corners("L", [
      [0, 0],
      [10, 0],
      [10, 5],
      [6, 5],
      [6, 8],
      [0, 8],
    ]),
    regions: [polyR(ids("L", 6))],
    segments: [
      seg("L0", "L1", `10 ${unit}`),
      seg("L1", "L2", showAll ? `5 ${unit}` : undefined),
      seg("L2", "L3", `4 ${unit}`),
      seg("L3", "L4", `3 ${unit}`),
      seg("L4", "L5", showAll ? `6 ${unit}` : undefined),
      seg("L5", "L0", `8 ${unit}`),
    ],
  });

/** U-shape: 12 × 7 rectangle with a 4 × 5 notch cut from the middle of the top. */
const uShape = (unit: string): GeometryDiagram =>
  geo({
    points: corners("U", [
      [0, 0],
      [12, 0],
      [12, 7],
      [8, 7],
      [8, 2],
      [4, 2],
      [4, 7],
      [0, 7],
    ]),
    regions: [polyR(ids("U", 8))],
    segments: [
      seg("U0", "U1", `12 ${unit}`),
      seg("U1", "U2", `7 ${unit}`),
      seg("U2", "U3", `4 ${unit}`),
      seg("U3", "U4", `5 ${unit}`),
      seg("U4", "U5", `4 ${unit}`),
      seg("U5", "U6"),
      seg("U6", "U7", `4 ${unit}`),
      seg("U7", "U0"),
    ],
  });

/** House outline: 8 × 5 rectangle with a triangle of height 3 on top. */
const house = (caption?: string): GeometryDiagram =>
  geo({
    ...(caption ? { caption } : {}),
    points: [
      ...corners("P", [
        [0, 0],
        [8, 0],
        [8, 5],
        [4, 8],
        [0, 5],
      ]),
      { id: "H", x: 4, y: 5, hidden: true },
    ],
    regions: [polyR(ids("P", 5))],
    segments: [
      seg("P0", "P1", "8 cm"),
      seg("P1", "P2", "5 cm"),
      seg("P4", "P2", undefined, { dashed: true }),
      seg("P3", "H", "3 cm", { dashed: true, labelSide: "left" }),
    ],
    angles: [{ vertex: "H", from: "P2", to: "P3", right: true }],
  });
const houseShape = house(
  "Split along the dashed line: a rectangle and a triangle.",
);

const semicircle = (d: number, label: string): GeometryDiagram =>
  geo({
    points: [
      { id: "O", x: 0, y: 0, hidden: true },
      { id: "A", x: d / 2, y: 0, hidden: true },
      { id: "B", x: -d / 2, y: 0, hidden: true },
    ],
    regions: [sectorR("O", "A", "B")],
    segments: [seg("B", "A", label)],
  });

const quadrant = (r: number, label: string): GeometryDiagram =>
  geo({
    points: [
      { id: "O", x: 0, y: 0, label: "O", labelPos: "sw" },
      { id: "A", x: r, y: 0, hidden: true },
      { id: "B", x: 0, y: r, hidden: true },
    ],
    regions: [sectorR("O", "A", "B")],
    segments: [seg("O", "A", label), seg("B", "O", label)],
    angles: [{ vertex: "O", from: "A", to: "B", right: true }],
  });

/** Square S0..S3 of side n. */
const square = (n: number) =>
  corners("S", [
    [0, 0],
    [n, 0],
    [n, n],
    [0, n],
  ]);
const squareSides = (label: string) => [
  seg("S0", "S1", label),
  seg("S1", "S2"),
  seg("S2", "S3"),
  seg("S3", "S0"),
];

const ring = (
  R: number,
  r: number,
  labels: [string, string],
  caption?: string,
): GeometryDiagram =>
  geo({
    ...(caption ? { caption } : {}),
    points: [
      { id: "O", x: 0, y: 0, label: "O", labelPos: "sw" },
      { id: "A", x: R, y: 0, hidden: true },
      { id: "B", x: 0, y: r, hidden: true },
    ],
    regions: [circleR("O", R, "shaded"), circleR("O", r, "blank")],
    segments: [
      seg("O", "A", labels[0], { labelSide: "left" }),
      seg("O", "B", labels[1], { labelSide: "left" }),
    ],
  });

const leaf = (n: number, label: string, caption?: string): GeometryDiagram =>
  geo({
    ...(caption ? { caption } : {}),
    points: square(n),
    regions: [
      polyR(ids("S", 4), "plain", "none"),
      segmentR("S0", "S1", "S3", "shaded", "arc"),
      segmentR("S2", "S3", "S1", "shaded", "arc"),
    ],
    segments: squareSides(label),
  });

/* ------------------------------------------------------------------ */
/* Grade 7: area and perimeter of composite shapes                    */
/* ------------------------------------------------------------------ */

const composite7 = makeConcept({
  slug: "area-and-perimeter-of-composite-shapes",
  title: "Area and perimeter of composite shapes",
  summary:
    "Split L-shapes, U-shapes and house shapes into rectangles and triangles, find missing sides and work out the perimeter.",
  lesson: {
    objectives: [
      "Split a composite shape into rectangles and triangles",
      "Find an area by adding parts or by subtracting a cut-out from a big rectangle",
      "Work out missing side lengths, then find the perimeter",
    ],
    explanation: [
      "A composite shape is made of simple shapes joined together. To find its area, either split it into rectangles and triangles and add the areas, or draw the big rectangle around it and subtract the missing piece.",
      "The perimeter is the distance all the way round the outside. Find any missing sides first: opposite sides of a rectangular outline add up to the same total. Lines you draw to split the shape are not part of the perimeter.",
      "A shaded border (like a path round a lawn) is the big rectangle minus the inner rectangle.",
    ],
    keyFacts: [
      {
        title: "Add or subtract",
        statement: "Area $=$ sum of the parts, or big shape $-$ cut-out.",
      },
      {
        title: "Missing sides",
        statement:
          "Horizontal pieces on the top add up to the bottom; vertical pieces on the right add up to the left.",
      },
      {
        title: "Perimeter",
        statement:
          "Add every outside edge once. Dashed splitting lines do not count.",
      },
    ],
    workedExample: {
      problem: "Find the area of the L-shaped floor.",
      diagram: lShape("m"),
      steps: [
        "Big rectangle $=10\\times8=80$.",
        "Missing corner $=4\\times3=12$.",
        "Area $=80-12=68$.",
      ],
      answer: "$68\\ \\mathrm{m}^2$",
    },
    commonMistakes: [
      "Adding the dashed splitting line to the perimeter",
      "Forgetting to halve when part of the shape is a triangle",
      "Using a guessed length instead of working out the missing side",
    ],
    realLifeLink:
      "Fundis use these steps to estimate tiles for an L-shaped room and fencing for an irregular plot.",
    diagrams: [houseShape],
  },
  principles: [
    {
      kind: "principle",
      title: "Composite area",
      statement:
        "Split into simple shapes and add, or subtract the cut-out from a bigger shape.",
    },
    {
      kind: "definition",
      title: "Perimeter",
      statement: "The total length of the outside edges.",
    },
  ],
  questions: [
    vq({
      key: "c7-comp-1",
      difficulty: "foundation",
      prompt: "Find the area of the L-shaped figure.",
      diagram: lShape("cm"),
      answer: { type: "numeric", value: 68, unit: "cm²" },
      finalAnswer: "$68\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "$10\\times8-4\\times3$",
          "Big rectangle minus the missing corner.",
          "M1",
        ),
        s("$80-12=68$", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "c7-comp-2",
      difficulty: "standard",
      prompt:
        "Two sides of the L-shape are not labelled. Work them out, then find the perimeter.",
      diagram: lShape("cm", false),
      answer: { type: "numeric", value: 36, unit: "cm" },
      finalAnswer: "$36$ cm",
      steps: [
        s(
          "Right side $=8-3=5$; top $=10-4=6$",
          "Opposite pieces add to the full side.",
          "B1",
        ),
        s("$10+5+4+3+6+8$", "Add every outside edge.", "M1"),
        s("$=36$", "Total.", "A1"),
      ],
    }),
    vq({
      key: "c7-comp-3",
      difficulty: "foundation",
      prompt: "Find the area of the house-shaped figure.",
      diagram: house(),
      answer: { type: "numeric", value: 52, unit: "cm²" },
      finalAnswer: "$52\\ \\mathrm{cm}^2$",
      steps: [
        s("Rectangle $=8\\times5=40$", "Bottom part.", "M1"),
        s("Triangle $=\\frac12\\times8\\times3=12$", "Top part.", "M1"),
        s("$40+12=52$", "Add.", "A1"),
      ],
    }),
    vq({
      key: "c7-comp-4",
      difficulty: "standard",
      prompt:
        "Find the area and the perimeter of the U-shaped figure. Enter the area.",
      diagram: uShape("cm"),
      answer: { type: "numeric", value: 64, unit: "cm²" },
      finalAnswer: "Area $64\\ \\mathrm{cm}^2$; perimeter $48$ cm",
      steps: [
        s(
          "$12\\times7-4\\times5=84-20=64$",
          "Big rectangle minus the notch.",
          "M1 A1",
        ),
        s(
          "Unlabelled sides: left $=7$ cm, inside of the notch $=5$ cm",
          "Match each to the equal side opposite it.",
          "B1",
        ),
        s("$12+7+4+5+4+5+4+7=48$", "Perimeter: every outside edge once.", "B1"),
      ],
      notes: ["Enter the area as the answer."],
    }),
    vq({
      key: "c7-comp-5",
      difficulty: "standard",
      prompt:
        "A lawn 20 m by 14 m has a path 2 m wide inside its edge (shaded). Find the area of the path.",
      diagram: geo({
        points: [
          ...corners("O", [
            [0, 0],
            [20, 0],
            [20, 14],
            [0, 14],
          ]),
          ...corners("I", [
            [2, 2],
            [18, 2],
            [18, 12],
            [2, 12],
          ]),
        ],
        regions: [polyR(ids("O", 4), "shaded"), polyR(ids("I", 4), "blank")],
        segments: [seg("O0", "O1", "20 m"), seg("O1", "O2", "14 m")],
        texts: [
          { x: 10, y: 1, text: "2 m" },
          { x: 10, y: 7, text: "lawn" },
        ],
      }),
      answer: { type: "numeric", value: 120, unit: "m²" },
      finalAnswer: "$120\\ \\mathrm{m}^2$",
      steps: [
        s("Outer $=20\\times14=280$", "Whole rectangle.", "M1"),
        s(
          "Inner $=16\\times10=160$",
          "Take 2 m off each side: $20-4$, $14-4$.",
          "M1",
        ),
        s("$280-160=120$", "The path is what is left.", "A1"),
      ],
    }),
    vq({
      key: "c7-comp-6",
      difficulty: "advanced",
      prompt:
        "The L-shaped floor is to be tiled. Tiles cost KSh 850 per square metre. Find the cost.",
      diagram: lShape("m"),
      answer: { type: "numeric", value: 57800, unit: "KSh" },
      finalAnswer: "KSh 57,800",
      steps: [
        s(
          "Area $=80-12=68\\ \\mathrm{m}^2$",
          "Big rectangle minus the corner.",
          "M1 A1",
        ),
        s("$68\\times850=57\\,800$", "Cost per square metre times area.", "B1"),
      ],
    }),
    vq({
      key: "c7-comp-7",
      difficulty: "advanced",
      prompt:
        "A U-shaped plot is fenced all round. Fencing costs KSh 120 per metre. Find the cost.",
      diagram: uShape("m"),
      answer: { type: "numeric", value: 5760, unit: "KSh" },
      finalAnswer: "KSh 5,760",
      steps: [
        s(
          "Perimeter $=12+7+4+5+4+5+4+7=48$ m",
          "Find the unlabelled sides first: left 7 m and notch side 5 m.",
          "M1 A1",
        ),
        s("$48\\times120=5\\,760$", "Cost.", "B1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Grade 8: half and quarter circles and composite shapes with arcs    */
/* ------------------------------------------------------------------ */

const semi8 = makeConcept({
  slug: "semicircles-quadrants-and-composite-shapes",
  title: "Half and quarter circles in composite shapes",
  summary:
    "Areas and perimeters of semicircles, quadrants, windows and running tracks.",
  lesson: {
    objectives: [
      "Find the area and perimeter of a semicircle and a quadrant",
      "Find the area of shapes made from rectangles and semicircles",
      "Find the perimeter of composite shapes, counting curved edges correctly",
    ],
    explanation: [
      "A semicircle is half a circle: area $\\frac12\\pi r^2$. A quadrant is a quarter: area $\\frac14\\pi r^2$.",
      "Perimeter needs care. A semicircle's perimeter is the curved arc $\\frac12\\times2\\pi r=\\pi r$ plus the straight diameter. A quadrant's perimeter is $\\frac14\\times2\\pi r$ plus two radii.",
      "In a composite shape, only count the outside edges. In a window (rectangle with a semicircle on top), the diameter of the semicircle is inside the shape, so it is not part of the perimeter.",
    ],
    keyFacts: [
      {
        title: "Semicircle",
        statement: "Area $\\frac12\\pi r^2$; perimeter $\\pi r+2r$.",
      },
      {
        title: "Quadrant",
        statement: "Area $\\frac14\\pi r^2$; perimeter $\\frac12\\pi r+2r$.",
      },
      {
        title: "Running track",
        statement: "Two semicircular ends make one full circle.",
      },
    ],
    workedExample: {
      problem: `A window is a 14 cm by 10 cm rectangle with a semicircle on top. Find its area. ${PI}`,
      diagram: rectWithSemicircleTop(14, 10, { w: "14 cm", h: "10 cm" }),
      steps: [
        "Rectangle $=14\\times10=140$.",
        "Semicircle radius $=7$: $\\frac12\\times\\frac{22}{7}\\times7^2=77$.",
        "Total $=140+77=217$.",
      ],
      answer: "$217\\ \\mathrm{cm}^2$",
    },
    commonMistakes: [
      "Using the diameter as the radius",
      "Leaving out the straight edge when finding the perimeter of a semicircle on its own",
      "Including the inside diameter in the perimeter of a window or running track",
    ],
    realLifeLink:
      "Running tracks, arched windows and semicircular flower beds are all measured this way.",
    diagrams: [
      quadrant(7, "7 cm"),
      stadium(
        100,
        70,
        { l: "100 m", d: "70 m" },
        "Running track: two semicircles make one full circle.",
      ),
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Semicircle",
      statement: "Area $\\frac12\\pi r^2$, arc $\\pi r$.",
    },
    {
      kind: "formula",
      title: "Quadrant",
      statement: "Area $\\frac14\\pi r^2$, arc $\\frac12\\pi r$.",
    },
  ],
  questions: [
    vq({
      key: "c8-semi-1",
      difficulty: "foundation",
      prompt: `Find the area of the semicircle. ${PI}`,
      diagram: semicircle(14, "14 cm"),
      answer: { type: "numeric", value: 77, unit: "cm²" },
      finalAnswer: "$77\\ \\mathrm{cm}^2$",
      steps: [
        s("$r=7$", "Half the diameter.", "B1"),
        s("$\\frac12\\times\\frac{22}{7}\\times49=77$", "Half a circle.", "A1"),
      ],
    }),
    vq({
      key: "c8-semi-2",
      difficulty: "standard",
      prompt: `Find the perimeter of the semicircle. ${PI}`,
      diagram: semicircle(14, "14 cm"),
      answer: { type: "numeric", value: 36, unit: "cm" },
      finalAnswer: "$36$ cm",
      steps: [
        s(
          "Arc $=\\frac12\\times\\frac{22}{7}\\times14=22$",
          "Half the circumference.",
          "M1",
        ),
        s("$22+14=36$", "Add the straight diameter.", "A1"),
      ],
    }),
    vq({
      key: "c8-semi-3",
      difficulty: "standard",
      prompt: `Find (a) the area and (b) the perimeter of the quadrant. ${PI} Enter the area.`,
      diagram: quadrant(7, "7 cm"),
      answer: { type: "numeric", value: 38.5, unit: "cm²" },
      finalAnswer: "(a) $38.5\\ \\mathrm{cm}^2$, (b) $25$ cm",
      steps: [
        s(
          "$\\frac14\\times\\frac{22}{7}\\times49=38.5$",
          "A quarter of the circle.",
          "M1 A1",
        ),
        s(
          "Arc $=\\frac14\\times44=11$; perimeter $=11+7+7=25$",
          "Arc plus two radii.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "c8-semi-4",
      difficulty: "standard",
      prompt: `Find the area of the window. ${PI}`,
      diagram: rectWithSemicircleTop(14, 10, { w: "14 cm", h: "10 cm" }),
      answer: { type: "numeric", value: 217, unit: "cm²" },
      finalAnswer: "$217\\ \\mathrm{cm}^2$",
      steps: [
        s("Rectangle $=140$", "$14\\times10$.", "M1"),
        s(
          "Semicircle $=\\frac12\\times\\frac{22}{7}\\times7^2=77$",
          "Radius 7.",
          "M1",
        ),
        s("$140+77=217$", "Add.", "A1"),
      ],
    }),
    vq({
      key: "c8-semi-5",
      difficulty: "advanced",
      prompt: `Find the perimeter of the window. ${PI}`,
      diagram: rectWithSemicircleTop(14, 10, { w: "14 cm", h: "10 cm" }),
      answer: { type: "numeric", value: 56, unit: "cm" },
      finalAnswer: "$56$ cm",
      steps: [
        s(
          "Arc $=\\frac12\\times\\frac{22}{7}\\times14=22$",
          "Curved top.",
          "M1",
        ),
        s(
          "$14+10+10+22=56$",
          "Bottom, two sides and the arc. The dashed diameter is inside.",
          "M1 A1",
        ),
      ],
    }),
    vq({
      key: "c8-semi-6",
      difficulty: "standard",
      prompt: `A running track has two straights of 100 m and semicircular ends of diameter 70 m. Find the distance once round the track. ${PI}`,
      diagram: stadium(100, 70, { l: "100 m", d: "70 m" }),
      answer: { type: "numeric", value: 420, unit: "m" },
      finalAnswer: "$420$ m",
      steps: [
        s(
          "Two ends $=\\pi d=\\frac{22}{7}\\times70=220$",
          "Two semicircles make one circle.",
          "M1",
        ),
        s("$220+2\\times100=420$", "Add the straights.", "A1"),
      ],
    }),
    vq({
      key: "c8-semi-7",
      difficulty: "advanced",
      prompt: `Find the area enclosed by the running track. ${PI}`,
      diagram: stadium(100, 70, { l: "100 m", d: "70 m" }),
      answer: { type: "numeric", value: 10850, unit: "m²" },
      finalAnswer: "$10\\,850\\ \\mathrm{m}^2$",
      steps: [
        s("Rectangle $=100\\times70=7\\,000$", "Middle part.", "M1"),
        s(
          "Circle $=\\frac{22}{7}\\times35^2=3\\,850$",
          "Two semicircles, radius 35.",
          "M1",
        ),
        s("$7\\,000+3\\,850=10\\,850$", "Add.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Grade 9: area of shaded parts                                       */
/* ------------------------------------------------------------------ */

const shaded9 = makeConcept({
  slug: "area-of-shaded-parts",
  title: "Area of shaded parts",
  summary:
    "Find shaded areas by subtracting the white parts: corners outside circles, rings, segments and overlapping quarter circles.",
  lesson: {
    objectives: [
      "Find a shaded area as whole shape minus the unshaded parts",
      "Find the area of a ring and of a segment",
      "Break harder shaded shapes into pieces whose areas you know",
    ],
    explanation: [
      "Most shaded-area questions work the same way: shaded area $=$ area of the whole shape $-$ area of the white parts.",
      "A ring (between two circles with the same centre) has area $\\pi R^2-\\pi r^2=\\pi(R^2-r^2)$. A segment is a sector minus the triangle under its chord.",
      "For harder shapes, look for pieces you know. The leaf made by two quarter circles in a square is two segments, so it equals two quadrants minus the square.",
    ],
    keyFacts: [
      { title: "Shaded area", statement: "Whole $-$ unshaded." },
      { title: "Ring", statement: "$\\pi(R^2-r^2)$." },
      {
        title: "Segment",
        statement:
          "Sector $-$ triangle. For a quadrant: $\\frac14\\pi r^2-\\frac12r^2$.",
      },
    ],
    workedExample: {
      problem: `Find the area of the shaded leaf inside a square of side 14 cm. ${PI}`,
      diagram: leaf(14, "14 cm"),
      steps: [
        "Each quadrant $=\\frac14\\times\\frac{22}{7}\\times14^2=154$.",
        "Two quadrants cover the square once and the leaf twice: $2\\times154=308$.",
        "Leaf $=308-14^2=308-196=112$.",
      ],
      answer: "$112\\ \\mathrm{cm}^2$",
    },
    commonMistakes: [
      "Using $\\pi(R-r)^2$ for a ring",
      "Forgetting to subtract the triangle when finding a segment",
      "Using a diameter as a radius when a circle fits inside a square",
    ],
    realLifeLink:
      "Paving a path round a pond, cutting a logo from a sheet, or painting the corners of a wall around a round window all need shaded areas.",
    diagrams: [
      ring(
        10.5,
        7,
        ["R = 10.5 cm", "r = 7 cm"],
        "Ring: the shaded part between two circles.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Shaded area",
      statement: "Whole shape minus the unshaded parts.",
    },
    { kind: "formula", title: "Ring", statement: "$A=\\pi(R^2-r^2)$." },
  ],
  questions: [
    vq({
      key: "c9-shade-1",
      difficulty: "foundation",
      prompt: "Find the shaded area.",
      diagram: geo({
        points: [
          ...corners("R", [
            [0, 0],
            [12, 0],
            [12, 8],
            [0, 8],
          ]),
          { id: "T", x: 6, y: 0, hidden: true },
        ],
        regions: [
          polyR(ids("R", 4), "shaded"),
          polyR(["R3", "T", "R2"], "blank"),
        ],
        segments: [seg("R0", "R1", "12 cm"), seg("R1", "R2", "8 cm")],
      }),
      answer: { type: "numeric", value: 48, unit: "cm²" },
      finalAnswer: "$48\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Rectangle $=96$; triangle $=\\frac12\\times12\\times8=48$",
          "Whole and white part.",
          "M1",
        ),
        s("$96-48=48$", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "c9-shade-2",
      difficulty: "foundation",
      prompt: `A quarter circle is drawn inside a square of side 14 cm, centred at one corner. Find the shaded area. ${PI}`,
      diagram: geo({
        points: square(14),
        regions: [
          polyR(ids("S", 4), "shaded"),
          sectorR("S0", "S1", "S3", "blank"),
        ],
        segments: squareSides("14 cm"),
      }),
      answer: { type: "numeric", value: 42, unit: "cm²" },
      finalAnswer: "$42\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Square $=196$; quadrant $=\\frac14\\times\\frac{22}{7}\\times196=154$",
          "Whole and white part.",
          "M1",
        ),
        s("$196-154=42$", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "c9-shade-3",
      difficulty: "standard",
      prompt: `Find the area of the shaded ring. ${PI}`,
      diagram: ring(10.5, 7, ["10.5 cm", "7 cm"]),
      answer: { type: "numeric", value: 192.5, unit: "cm²" },
      finalAnswer: "$192.5\\ \\mathrm{cm}^2$",
      steps: [
        s("$\\frac{22}{7}\\times(10.5^2-7^2)$", "$\\pi(R^2-r^2)$.", "M1"),
        s("$=\\frac{22}{7}\\times61.25=192.5$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "c9-shade-4",
      difficulty: "standard",
      prompt: `A circle fits exactly inside a square of side 14 cm. Find the total shaded area of the four corners. ${PI}`,
      diagram: geo({
        points: [...square(14), { id: "O", x: 7, y: 7, hidden: true }],
        regions: [polyR(ids("S", 4), "shaded"), circleR("O", 7, "blank")],
        segments: squareSides("14 cm"),
      }),
      answer: { type: "numeric", value: 42, unit: "cm²" },
      finalAnswer: "$42\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Radius $=7$ (half the side)",
          "The circle touches all four sides.",
          "B1",
        ),
        s("$196-\\frac{22}{7}\\times49=196-154$", "Square minus circle.", "M1"),
        s("$=42$", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "c9-shade-5",
      difficulty: "standard",
      prompt: `Find the area of the shaded segment of the quadrant. ${PI}`,
      diagram: geo({
        points: [
          { id: "O", x: 0, y: 0, label: "O", labelPos: "sw" },
          { id: "A", x: 14, y: 0, label: "A", labelPos: "se" },
          { id: "B", x: 0, y: 14, label: "B", labelPos: "nw" },
        ],
        regions: [sectorR("O", "A", "B"), segmentR("O", "A", "B")],
        segments: [seg("O", "A", "14 cm"), seg("B", "O", "14 cm")],
        angles: [{ vertex: "O", from: "A", to: "B", right: true }],
      }),
      answer: { type: "numeric", value: 56, unit: "cm²" },
      finalAnswer: "$56\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Quadrant $=\\frac14\\times\\frac{22}{7}\\times196=154$",
          "Sector OAB.",
          "M1",
        ),
        s("Triangle $=\\frac12\\times14\\times14=98$", "Triangle OAB.", "M1"),
        s("$154-98=56$", "Segment = sector minus triangle.", "A1"),
      ],
    }),
    vq({
      key: "c9-shade-6",
      difficulty: "standard",
      prompt: `A semicircle is cut from a 14 cm by 7 cm rectangle. Find the shaded area left. ${PI}`,
      diagram: geo({
        points: [
          ...corners("R", [
            [0, 0],
            [14, 0],
            [14, 7],
            [0, 7],
          ]),
          { id: "M", x: 7, y: 0, hidden: true },
        ],
        regions: [
          polyR(ids("R", 4), "shaded"),
          sectorR("M", "R1", "R0", "blank"),
        ],
        segments: [seg("R0", "R1", "14 cm"), seg("R1", "R2", "7 cm")],
      }),
      answer: { type: "numeric", value: 21, unit: "cm²" },
      finalAnswer: "$21\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Rectangle $=98$; semicircle $=\\frac12\\times\\frac{22}{7}\\times49=77$",
          "Radius 7.",
          "M1",
        ),
        s("$98-77=21$", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "c9-shade-7",
      difficulty: "advanced",
      prompt: `Two quarter circles are drawn inside a square of side 14 cm, centred at opposite corners. Find the shaded area where they overlap. ${PI}`,
      diagram: leaf(14, "14 cm"),
      answer: { type: "numeric", value: 112, unit: "cm²" },
      finalAnswer: "$112\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Each quadrant $=154$",
          "$\\frac14\\times\\frac{22}{7}\\times14^2$.",
          "M1",
        ),
        s("Each segment $=154-98=56$", "The leaf is two segments.", "M1"),
        s("$2\\times56=112$", "Add.", "A1"),
      ],
    }),
    vq({
      key: "c9-shade-8",
      difficulty: "advanced",
      prompt: `A circular pond of radius 14 m has a path 3.5 m wide all round it. Paving costs KSh 200 per square metre. Find the cost of paving the path. ${PI}`,
      diagram: geo({
        points: [
          { id: "O", x: 0, y: 0, hidden: true },
          { id: "A", x: 14, y: 0, hidden: true },
        ],
        regions: [circleR("O", 17.5, "shaded"), circleR("O", 14, "blank")],
        segments: [seg("O", "A", "14 m", { labelSide: "left" })],
        texts: [
          { x: 15.5, y: 14, text: "path 3.5 m wide" },
          { x: 0, y: -6, text: "pond" },
        ],
      }),
      answer: { type: "numeric", value: 69300, unit: "KSh" },
      finalAnswer: "KSh 69,300",
      steps: [
        s("$R=14+3.5=17.5$", "Outer radius of the path.", "B1"),
        s(
          "$\\frac{22}{7}\\times(17.5^2-14^2)=\\frac{22}{7}\\times110.25=346.5$",
          "Ring area.",
          "M1 A1",
        ),
        s("$346.5\\times200=69\\,300$", "Cost.", "B1"),
      ],
    }),
  ],
});

export const areas7: GradeExtras = {
  measurements: { concepts: { area: [composite7] } },
};
export const areas8: GradeExtras = {
  measurements: { concepts: { circles: [semi8] } },
};
export const areas9: GradeExtras = {
  measurements: { concepts: { area: [shaded9] } },
};
