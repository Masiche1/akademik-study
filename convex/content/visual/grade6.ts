import type { Diagram } from "../../schema/diagram.ts";
import type { GradeExtras } from "../types.ts";
import { hp, makeConcept, p, s, vq } from "./_helpers.ts";

/** Triangle with base on the x-axis, a dashed perpendicular height and a right angle mark. */
const triangle = (
  base: number,
  apexX: number,
  height: number,
  baseLabel: string,
  heightLabel: string,
): Diagram => ({
  type: "geometry",
  points: [
    p("A", 0, 0, "sw"),
    p("B", base, 0, "se"),
    p("C", apexX, height, "n"),
    hp("H", apexX, 0),
  ],
  polygons: [{ points: ["A", "B", "C"] }],
  segments: [
    { from: "A", to: "B", label: baseLabel },
    {
      from: "C",
      to: "H",
      dashed: true,
      label: heightLabel,
      labelSide: "right",
    },
  ],
  angles: [{ vertex: "H", from: "B", to: "C", right: true }],
});

/** Parallelogram with a dashed perpendicular height from D, and the slanted side labelled. */
const parallelogram = (
  base: number,
  shift: number,
  height: number,
  baseLabel: string,
  heightLabel: string,
  slantLabel?: string,
): Diagram => ({
  type: "geometry",
  points: [
    p("A", 0, 0, "sw"),
    p("B", base, 0, "se"),
    p("C", base + shift, height, "ne"),
    p("D", shift, height, "nw"),
    hp("H", shift, 0),
  ],
  polygons: [{ points: ["A", "B", "C", "D"] }],
  segments: [
    { from: "A", to: "B", label: baseLabel },
    {
      from: "D",
      to: "H",
      dashed: true,
      label: heightLabel,
      labelSide: "right",
    },
    ...(slantLabel ? [{ from: "B", to: "C", label: slantLabel }] : []),
  ],
  angles: [{ vertex: "H", from: "B", to: "D", right: true }],
});

const areaConcept = makeConcept({
  slug: "area-of-triangles-and-parallelograms",
  title: "Area of triangles and parallelograms",
  summary:
    "Use the base and the perpendicular height to find the area of triangles and parallelograms.",
  lesson: {
    objectives: [
      "Pick out the base and perpendicular height in a diagram",
      "Find the area of a parallelogram as base times height",
      "Find the area of a triangle as half of base times height",
    ],
    explanation: [
      "The height of a triangle or parallelogram is measured at a right angle to the base. It is drawn as a dashed line with a small square at the foot. It is not the slanted side.",
      "A parallelogram can be cut and rearranged into a rectangle, so its area is base $\\times$ height.",
      "A triangle is half of a parallelogram with the same base and height, so its area is $\\frac{1}{2}\\times$ base $\\times$ height.",
    ],
    keyFacts: [
      { title: "Parallelogram", statement: "Area $=b\\times h$." },
      {
        title: "Triangle",
        statement: "Area $=\\frac{1}{2}\\times b\\times h$.",
      },
      {
        title: "Height",
        statement: "Always perpendicular to the base, never the slanted side.",
      },
    ],
    workedExample: {
      problem: "Find the area of the triangle.",
      diagram: triangle(8, 3, 6, "8 cm", "6 cm"),
      steps: [
        "Base $=8$ cm and perpendicular height $=6$ cm.",
        "Area $=\\frac{1}{2}\\times8\\times6=24\\ \\mathrm{cm}^2$.",
      ],
      answer: "$24\\ \\mathrm{cm}^2$",
    },
    commonMistakes: [
      "Using the slanted side as the height",
      "Forgetting the $\\frac{1}{2}$ for a triangle",
      "Writing cm instead of $\\mathrm{cm}^2$",
    ],
    realLifeLink:
      "Roof builders and farmers use these areas to cover triangular roofs and plots.",
    diagrams: [
      {
        ...parallelogram(8, 3.3, 5, "8 cm", "5 cm", "6 cm"),
        caption:
          "The height is the dashed line (5 cm), not the slanted side (6 cm).",
      },
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Parallelogram",
      statement: "Area $=b\\times h$.",
    },
    {
      kind: "formula",
      title: "Triangle",
      statement: "Area $=\\frac{1}{2}bh$.",
    },
  ],
  questions: [
    vq({
      key: "v6-area-1",
      difficulty: "foundation",
      prompt: "Find the area of the triangle.",
      diagram: triangle(10, 4, 7, "10 cm", "7 cm"),
      answer: { type: "numeric", value: 35, unit: "cm²" },
      finalAnswer: "$35\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "$\\frac{1}{2}\\times10\\times7$",
          "Half of base times height.",
          "M1",
        ),
        s("$35\\ \\mathrm{cm}^2$", "Include the unit.", "A1"),
      ],
    }),
    vq({
      key: "v6-area-2",
      difficulty: "standard",
      prompt: "Find the area of the parallelogram.",
      diagram: parallelogram(9, 3, 4, "9 cm", "4 cm", "5 cm"),
      answer: { type: "numeric", value: 36, unit: "cm²" },
      finalAnswer: "$36\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Use base 9 cm and perpendicular height 4 cm",
          "The 5 cm side is slanted, so it is not the height.",
          "M1",
        ),
        s("$9\\times4=36\\ \\mathrm{cm}^2$", "Base times height.", "A1"),
      ],
      notes: ["45 comes from using the slanted side as the height."],
    }),
    vq({
      key: "v6-area-3",
      difficulty: "standard",
      prompt:
        "A farmer's plot is a triangle with the measurements shown. Find its area.",
      diagram: triangle(14, 5, 8, "14 m", "8 m"),
      answer: { type: "numeric", value: 56, unit: "m²" },
      finalAnswer: "$56\\ \\mathrm{m}^2$",
      steps: [
        s(
          "$\\frac{1}{2}\\times14\\times8$",
          "Half of base times height.",
          "M1",
        ),
        s("$7\\times8=56\\ \\mathrm{m}^2$", "Calculate.", "A1"),
      ],
    }),
    vq({
      key: "v6-area-4",
      difficulty: "advanced",
      prompt:
        "The triangle has an area of $48\\ \\mathrm{cm}^2$ and a base of 12 cm. Find its perpendicular height $h$.",
      diagram: triangle(12, 5, 8, "12 cm", "h"),
      answer: { type: "numeric", value: 8, unit: "cm" },
      finalAnswer: "$h=8$ cm",
      steps: [
        s(
          "$\\frac{1}{2}\\times12\\times h=48$, so $6h=48$",
          "Write the area formula with the known values.",
          "M1",
        ),
        s("$h=48\\div6$", "Divide both sides by 6.", "M1"),
        s("$h=8$ cm", "Height.", "A1"),
      ],
    }),
  ],
});

const volumeConcept = makeConcept({
  slug: "volume-of-cuboids-and-cubes-from-diagrams",
  title: "Volume of cuboids and cubes",
  summary:
    "Multiply length, width and height to find volume, and work backwards to find a missing edge.",
  lesson: {
    objectives: [
      "Find the volume of a cuboid from its labelled edges",
      "Find the volume of a cube from one edge",
      "Find a missing edge when the volume is known",
    ],
    explanation: [
      "Volume is the space inside a solid. For a cuboid, volume $=l\\times w\\times h$, measured in cubic units such as $\\mathrm{cm}^3$.",
      "A cube has all edges equal, so volume $=s\\times s\\times s$.",
      "If the volume and two edges are known, divide the volume by the product of those two edges to find the third edge.",
    ],
    keyFacts: [
      { title: "Cuboid", statement: "$V=l\\times w\\times h$." },
      { title: "Cube", statement: "$V=s\\times s\\times s$." },
      {
        title: "Missing edge",
        statement: "Divide the volume by the other two edges multiplied.",
      },
    ],
    workedExample: {
      problem: "Find the volume of the cuboid.",
      diagram: {
        type: "solid",
        shape: "cuboid",
        labels: { length: "7 cm", width: "3 cm", height: "4 cm" },
        dims: [7, 3, 4],
      },
      steps: ["$V=7\\times3\\times4$.", "$7\\times3=21$ and $21\\times4=84$."],
      answer: "$84\\ \\mathrm{cm}^3$",
    },
    commonMistakes: [
      "Adding the edges instead of multiplying",
      "Writing $\\mathrm{cm}^2$ for a volume",
      "Using $s\\times3$ instead of $s\\times s\\times s$ for a cube",
    ],
    realLifeLink:
      "The amount of water a tank holds and the space in a lorry load both depend on volume.",
    diagrams: [
      {
        type: "solid",
        shape: "cube",
        labels: { length: "4 cm" },
        caption: "A cube with edges of 4 cm.",
      },
    ],
  },
  principles: [
    { kind: "formula", title: "Cuboid", statement: "$V=lwh$." },
    { kind: "formula", title: "Cube", statement: "$V=s^3$." },
  ],
  questions: [
    vq({
      key: "v6-vol-1",
      difficulty: "foundation",
      prompt: "Find the volume of the cuboid.",
      diagram: {
        type: "solid",
        shape: "cuboid",
        labels: { length: "6 cm", width: "4 cm", height: "3 cm" },
        dims: [6, 4, 3],
      },
      answer: { type: "numeric", value: 72, unit: "cm³" },
      finalAnswer: "$72\\ \\mathrm{cm}^3$",
      steps: [
        s("$6\\times4\\times3$", "Length times width times height.", "M1"),
        s("$72\\ \\mathrm{cm}^3$", "Calculate: $24\\times3=72$.", "A1"),
      ],
    }),
    vq({
      key: "v6-vol-2",
      difficulty: "standard",
      prompt: "Find the volume of the cube.",
      diagram: { type: "solid", shape: "cube", labels: { length: "5 cm" } },
      answer: { type: "numeric", value: 125, unit: "cm³" },
      finalAnswer: "$125\\ \\mathrm{cm}^3$",
      steps: [
        s("$5\\times5\\times5$", "All edges are equal.", "M1"),
        s("$125\\ \\mathrm{cm}^3$", "Calculate: $25\\times5=125$.", "A1"),
      ],
      notes: ["15 comes from $5\\times3$."],
    }),
    vq({
      key: "v6-vol-3",
      difficulty: "standard",
      prompt: "A water tank is a cuboid. Find its volume in $\\mathrm{cm}^3$.",
      diagram: {
        type: "solid",
        shape: "cuboid",
        labels: { length: "20 cm", width: "10 cm", height: "8 cm" },
        dims: [20, 10, 8],
      },
      answer: { type: "numeric", value: 1600, unit: "cm³" },
      finalAnswer: "$1600\\ \\mathrm{cm}^3$",
      steps: [
        s("$20\\times10\\times8$", "Multiply the three edges.", "M1"),
        s("$200\\times8=1600\\ \\mathrm{cm}^3$", "Calculate.", "A1"),
      ],
    }),
    vq({
      key: "v6-vol-4",
      difficulty: "advanced",
      prompt:
        "The cuboid has a volume of $120\\ \\mathrm{cm}^3$. Find its height $h$.",
      diagram: {
        type: "solid",
        shape: "cuboid",
        labels: { length: "6 cm", width: "4 cm", height: "h" },
        dims: [6, 4, 5],
      },
      answer: { type: "numeric", value: 5, unit: "cm" },
      finalAnswer: "$h=5$ cm",
      steps: [
        s(
          "$6\\times4\\times h=120$, so $24h=120$",
          "Write the volume equation.",
          "M1",
        ),
        s("$h=120\\div24$", "Divide both sides by 24.", "M1"),
        s("$h=5$ cm", "Height.", "A1"),
      ],
    }),
  ],
});

/** Triangle with the given base angles; coordinates are worked out from the sine rule. */
const trianglePoints = [
  p("A", 0, 0, "sw"),
  p("B", 6, 0, "se"),
  p("C", 3.68, 6.37, "n"),
];

const angleConcept = makeConcept({
  slug: "angles-in-triangles-and-at-a-point",
  title: "Angles in triangles and at a point",
  summary:
    "Angles in a triangle add up to 180 degrees and angles round a point add up to 360 degrees.",
  lesson: {
    objectives: [
      "Use the angle sum of a triangle",
      "Use equal base angles in an isosceles triangle",
      "Use angles at a point adding up to $360^\\circ$",
    ],
    explanation: [
      "The three angles of any triangle add up to $180^\\circ$. If two angles are known, subtract their sum from $180^\\circ$ to find the third.",
      "In an isosceles triangle the two marked equal sides have equal angles opposite them. These are the base angles.",
      "Angles that fit together round a point make a full turn, so they add up to $360^\\circ$.",
    ],
    keyFacts: [
      { title: "Triangle", statement: "Angles add up to $180^\\circ$." },
      { title: "At a point", statement: "Angles add up to $360^\\circ$." },
      {
        title: "Isosceles",
        statement: "Two sides equal, so two angles equal.",
      },
    ],
    workedExample: {
      problem: "Find angle $x$.",
      diagram: {
        type: "geometry",
        points: trianglePoints,
        polygons: [{ points: ["A", "B", "C"] }],
        angles: [
          { vertex: "A", from: "B", to: "C", label: "60°" },
          { vertex: "B", from: "C", to: "A", label: "70°" },
          { vertex: "C", from: "A", to: "B", label: "x" },
        ],
      },
      steps: [
        "$60^\\circ+70^\\circ=130^\\circ$.",
        "$x=180^\\circ-130^\\circ=50^\\circ$.",
      ],
      answer: "$50^\\circ$",
    },
    commonMistakes: [
      "Subtracting from $360^\\circ$ for a triangle",
      "Forgetting that base angles of an isosceles triangle are equal",
      "Using $180^\\circ$ instead of $360^\\circ$ at a point",
    ],
    realLifeLink:
      "Surveyors and carpenters use angle sums to check roof frames and plots.",
  },
  principles: [
    {
      kind: "property",
      title: "Triangle angle sum",
      statement: "The angles of a triangle add up to $180^\\circ$.",
    },
    {
      kind: "property",
      title: "Angles at a point",
      statement: "They add up to $360^\\circ$.",
    },
  ],
  questions: [
    vq({
      key: "v6-ang-1",
      difficulty: "foundation",
      prompt: "Find angle $x$ in the triangle.",
      diagram: {
        type: "geometry",
        points: trianglePoints,
        polygons: [{ points: ["A", "B", "C"] }],
        angles: [
          { vertex: "A", from: "B", to: "C", label: "60°" },
          { vertex: "B", from: "C", to: "A", label: "70°" },
          { vertex: "C", from: "A", to: "B", label: "x" },
        ],
      },
      answer: { type: "numeric", value: 50, unit: "°" },
      finalAnswer: "$50^\\circ$",
      steps: [
        s("$60^\\circ+70^\\circ=130^\\circ$", "Add the known angles.", "M1"),
        s("$180^\\circ-130^\\circ=50^\\circ$", "Angles in a triangle.", "A1"),
      ],
    }),
    vq({
      key: "v6-ang-2",
      difficulty: "standard",
      prompt:
        "The triangle is isosceles. The two sides with tick marks are equal. Find the base angle $x$.",
      diagram: {
        type: "geometry",
        points: [p("A", 0, 0, "sw"), p("B", 6, 0, "se"), p("C", 3, 8.24, "n")],
        polygons: [{ points: ["A", "B", "C"] }],
        segments: [
          { from: "A", to: "C", ticks: 1 },
          { from: "B", to: "C", ticks: 1 },
        ],
        angles: [
          { vertex: "C", from: "A", to: "B", label: "40°" },
          { vertex: "A", from: "B", to: "C", label: "x" },
          { vertex: "B", from: "C", to: "A", label: "x" },
        ],
      },
      answer: { type: "numeric", value: 70, unit: "°" },
      finalAnswer: "$70^\\circ$",
      steps: [
        s(
          "$180^\\circ-40^\\circ=140^\\circ$ for the two base angles",
          "Angles in a triangle.",
          "M1",
        ),
        s("$140^\\circ\\div2=70^\\circ$", "The base angles are equal.", "A1"),
      ],
    }),
    vq({
      key: "v6-ang-3",
      difficulty: "standard",
      prompt: "Four angles meet at point O. One is a right angle. Find $x$.",
      diagram: {
        type: "geometry",
        points: [
          p("O", 0, 0, "se"),
          p("P", 4, 0, "e"),
          p("Q", 0, 4, "n"),
          p("R", -3.76, -1.37, "w"),
          p("S", 2, -3.46, "se"),
        ],
        segments: [
          { from: "O", to: "P" },
          { from: "O", to: "Q" },
          { from: "O", to: "R" },
          { from: "O", to: "S" },
        ],
        angles: [
          { vertex: "O", from: "P", to: "Q", right: true },
          { vertex: "O", from: "Q", to: "R", label: "110°" },
          { vertex: "O", from: "R", to: "S", label: "100°" },
          { vertex: "O", from: "S", to: "P", label: "x" },
        ],
      },
      answer: { type: "numeric", value: 60, unit: "°" },
      finalAnswer: "$60^\\circ$",
      steps: [
        s(
          "$90^\\circ+110^\\circ+100^\\circ=300^\\circ$",
          "Add the known angles.",
          "M1",
        ),
        s("$360^\\circ-300^\\circ=60^\\circ$", "Angles at a point.", "A1"),
      ],
    }),
    vq({
      key: "v6-ang-4",
      difficulty: "advanced",
      prompt:
        "The angles of the triangle are $x$, $2x$ and $3x$. Find the value of $x$.",
      diagram: {
        type: "geometry",
        points: [p("A", 0, 0, "sw"), p("B", 8, 0, "se"), p("C", 8, 4.62, "ne")],
        polygons: [{ points: ["A", "B", "C"] }],
        angles: [
          { vertex: "A", from: "B", to: "C", label: "x" },
          { vertex: "C", from: "A", to: "B", label: "2x" },
          { vertex: "B", from: "C", to: "A", label: "3x" },
        ],
      },
      answer: { type: "numeric", value: 30, unit: "°" },
      finalAnswer: "$x=30^\\circ$",
      steps: [
        s(
          "$x+2x+3x=180^\\circ$, so $6x=180^\\circ$",
          "Angles in a triangle.",
          "M1",
        ),
        s("$x=180^\\circ\\div6$", "Divide by 6.", "M1"),
        s("$x=30^\\circ$", "Value of $x$.", "A1"),
      ],
    }),
  ],
});

const solidsConcept = makeConcept({
  slug: "faces-edges-and-vertices-of-solids",
  title: "Faces, edges and vertices of solids",
  summary:
    "Count the faces, edges and vertices of cubes, cuboids, pyramids and prisms from their pictures.",
  lesson: {
    objectives: [
      "Name the faces, edges and vertices of a solid",
      "Count them for a cube, cuboid, pyramid and prism",
      "Use the pattern $F+V-E=2$ to check counts",
    ],
    explanation: [
      "A face is a flat surface of a solid. An edge is where two faces meet. A vertex is a corner where edges meet.",
      "A cube and a cuboid each have 6 faces, 12 edges and 8 vertices. A square-based pyramid has 5 faces, 8 edges and 5 vertices. A triangular prism has 5 faces, 9 edges and 6 vertices.",
      "In pictures, dashed lines show edges hidden at the back. Count them too. For solids with flat faces, faces $+$ vertices $-$ edges $=2$.",
    ],
    keyFacts: [
      { title: "Cube and cuboid", statement: "6 faces, 12 edges, 8 vertices." },
      { title: "Square pyramid", statement: "5 faces, 8 edges, 5 vertices." },
      { title: "Triangular prism", statement: "5 faces, 9 edges, 6 vertices." },
    ],
    workedExample: {
      problem: "How many vertices does the square-based pyramid have?",
      diagram: {
        type: "solid",
        shape: "pyramid",
        labels: { length: "4 cm", height: "6 cm" },
      },
      steps: [
        "There are 4 corners on the base.",
        "There is 1 apex at the top.",
        "$4+1=5$.",
      ],
      answer: "5 vertices",
    },
    commonMistakes: [
      "Forgetting the hidden edges drawn with dashed lines",
      "Mixing up edges and vertices",
      "Counting the curved surface of a cylinder as a flat face",
    ],
    realLifeLink:
      "Boxes, tents and roofs are solids; builders count their faces and edges when making frames.",
    diagrams: [
      {
        type: "solid",
        shape: "triangularPrism",
        labels: { width: "3 cm", height: "4 cm", length: "8 cm" },
        caption:
          "A triangular prism: 2 triangular faces and 3 rectangular faces.",
      },
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Face, edge, vertex",
      statement:
        "A face is a flat surface, an edge is where two faces meet, a vertex is a corner.",
    },
    {
      kind: "property",
      title: "Euler's rule",
      statement: "For solids with flat faces, $F+V-E=2$.",
    },
  ],
  questions: [
    vq({
      key: "v6-solid-1",
      difficulty: "foundation",
      prompt: "How many faces does this cube have?",
      diagram: { type: "solid", shape: "cube" },
      answer: { type: "mcq", options: ["4", "6", "8", "12"], correctIndex: 1 },
      finalAnswer: "6",
      steps: [
        s(
          "Top, bottom, front, back, left and right",
          "Count every face including hidden ones.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v6-solid-2",
      difficulty: "standard",
      prompt: "How many vertices does this square-based pyramid have?",
      diagram: { type: "solid", shape: "pyramid" },
      answer: { type: "numeric", value: 5 },
      finalAnswer: "5",
      steps: [
        s("4 vertices on the base", "Count the corners of the square.", "M1"),
        s("$4+1=5$ with the apex", "Add the top point.", "A1"),
      ],
    }),
    vq({
      key: "v6-solid-3",
      difficulty: "standard",
      prompt: "How many edges does this triangular prism have?",
      diagram: { type: "solid", shape: "triangularPrism" },
      answer: { type: "numeric", value: 9 },
      finalAnswer: "9",
      steps: [
        s(
          "3 edges on each triangle: $3+3=6$",
          "Count the edges of the two triangular ends.",
          "M1",
        ),
        s(
          "3 edges joining the ends: $6+3=9$",
          "Add the lengthwise edges.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "v6-solid-4",
      difficulty: "advanced",
      prompt:
        "A cuboid has 6 faces and 8 vertices. Use $F+V-E=2$ to find the number of edges.",
      diagram: { type: "solid", shape: "cuboid", dims: [1.6, 0.9, 1] },
      answer: { type: "numeric", value: 12 },
      finalAnswer: "12 edges",
      steps: [
        s("$6+8-E=2$", "Substitute into the rule.", "M1"),
        s("$14-E=2$, so $E=12$", "Solve for $E$.", "A1"),
      ],
    }),
  ],
});

/** Number line showing x between two values, with open or closed ends. */
const betweenLine = (
  from: number,
  to: number,
  fromOpen: boolean,
  toOpen: boolean,
): Diagram => ({
  type: "numberLine",
  min: 0,
  max: 10,
  step: 1,
  ranges: [{ from, to, fromOpen, toOpen }],
});

const inequalityConcept = makeConcept({
  slug: "graphing-inequalities-on-a-number-line",
  title: "Inequalities on a number line",
  summary:
    "Read and write inequalities from a shaded number line using open and closed circles.",
  lesson: {
    objectives: [
      "Tell open and closed circles apart",
      "Write an inequality from a number line",
      "List whole numbers that satisfy an inequality",
    ],
    explanation: [
      "An open circle means the number is NOT included, as with $<$ and $>$. A closed (filled) circle means it IS included, as with $\\le$ and $\\ge$.",
      "The shaded line shows all the values that $x$ can take, from the left circle to the right circle.",
      "An inequality like $2<x\\le7$ has two ends. List the whole numbers by starting just after the open end and stopping at the closed end.",
    ],
    keyFacts: [
      { title: "Open circle", statement: "Not included: $<$ or $>$." },
      { title: "Closed circle", statement: "Included: $\\le$ or $\\ge$." },
    ],
    workedExample: {
      problem: "Write the inequality shown on the number line.",
      diagram: betweenLine(3, 8, true, true),
      steps: [
        "The circle at 3 is open, so 3 is not included: $3<x$.",
        "The circle at 8 is open too: $x<8$.",
      ],
      answer: "$3<x<8$",
    },
    commonMistakes: [
      "Mixing up open and closed circles",
      "Reading the ends in the wrong order",
      "Including the open end when listing whole numbers",
    ],
    realLifeLink:
      "Age limits and weight limits are inequalities, for example children under 12 travel at half fare.",
    diagrams: [
      {
        ...betweenLine(2, 6, false, true),
        caption: "Closed circle at 2 and open circle at 6.",
      },
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Circles",
      statement: "Open circle: not included. Closed circle: included.",
    },
  ],
  questions: [
    vq({
      key: "v6-ineq-1",
      difficulty: "foundation",
      prompt: "Which inequality is shown on the number line?",
      diagram: betweenLine(3, 8, true, true),
      answer: {
        type: "mcq",
        options: ["$3<x<8$", "$3\\le x\\le8$", "$3<x\\le8$", "$x>8$"],
        correctIndex: 0,
      },
      finalAnswer: "$3<x<8$",
      steps: [
        s("Open circle at 3", "3 is not included.", "B1"),
        s("Open circle at 8", "8 is not included.", "B1"),
      ],
    }),
    vq({
      key: "v6-ineq-2",
      difficulty: "standard",
      prompt: "Which inequality is shown on the number line?",
      diagram: betweenLine(1, 6, false, false),
      answer: {
        type: "mcq",
        options: ["$1<x<6$", "$1\\le x\\le6$", "$1\\le x<6$", "$x\\ge6$"],
        correctIndex: 1,
      },
      finalAnswer: "$1\\le x\\le6$",
      steps: [
        s("Closed circle at 1", "1 is included.", "B1"),
        s("Closed circle at 6", "6 is included.", "B1"),
      ],
    }),
    vq({
      key: "v6-ineq-3",
      difficulty: "standard",
      prompt: "Which inequality is shown on the number line?",
      diagram: betweenLine(2, 7, true, false),
      answer: {
        type: "mcq",
        options: ["$2<x\\le7$", "$2\\le x<7$", "$2\\le x\\le7$", "$2<x<7$"],
        correctIndex: 0,
      },
      finalAnswer: "$2<x\\le7$",
      steps: [
        s("Open circle at 2: $2<x$", "2 is not included.", "B1"),
        s("Closed circle at 7: $x\\le7$", "7 is included.", "B1"),
      ],
    }),
    vq({
      key: "v6-ineq-4",
      difficulty: "advanced",
      prompt:
        "How many whole numbers satisfy the inequality shown on the number line?",
      diagram: betweenLine(2, 7, true, false),
      answer: { type: "numeric", value: 5 },
      finalAnswer: "5 whole numbers (3, 4, 5, 6, 7)",
      steps: [
        s("2 is not included but 7 is", "Read the circles.", "M1"),
        s("3, 4, 5, 6, 7", "List the whole numbers.", "M1"),
        s("5 numbers", "Count them.", "A1"),
      ],
    }),
  ],
});

/** Grade 6 visual practice: area, volume, angles, solids and inequalities. */
export const visual6: GradeExtras = {
  numbers: { concepts: { inequalities: [inequalityConcept] } },
  measurement: { concepts: { area: [areaConcept], volume: [volumeConcept] } },
  geometry: {
    concepts: {
      angles: [angleConcept],
      "three-dimensional-objects": [solidsConcept],
    },
  },
};
