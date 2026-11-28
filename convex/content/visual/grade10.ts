import type { GeometryDiagram, GraphDiagram } from "../../schema/diagram.ts";
import type { GradeExtras } from "../types.ts";
import { hp, makeConcept, p, s, vq } from "./_helpers.ts";

type Compass = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

const round3 = (n: number) => Math.round(n * 1000) / 1000;

/** Point on a circle centred at the origin: radius r, angle in degrees anticlockwise from east. */
function onCircle(
  id: string,
  r: number,
  deg: number,
  pos: Compass,
  label: string = id,
) {
  const t = (deg * Math.PI) / 180;
  return p(id, round3(r * Math.cos(t)), round3(r * Math.sin(t)), pos, label);
}

const O = p("O", 0, 0, "s");

/* ------------------------------------------------------------------ */
/* 1. Quadratic graphs                                                 */
/* ------------------------------------------------------------------ */

const quadGraphs = makeConcept({
  slug: "reading-quadratic-graphs",
  title: "Reading quadratic graphs",
  summary:
    "Read the roots, turning point and y-intercept from the graph of a quadratic.",
  lesson: {
    objectives: [
      "Read the roots where the curve cuts the x-axis",
      "Find the turning point and the line of symmetry",
      "Read the y-intercept and link the graph to its equation",
    ],
    explanation: [
      "The graph of $y=ax^2+bx+c$ is a smooth curve called a parabola. If $a>0$ it opens upwards and has a minimum point; if $a<0$ it opens downwards and has a maximum point.",
      "The roots (solutions of $ax^2+bx+c=0$) are the x-values where the curve crosses the x-axis. The y-intercept is $c$, where the curve crosses the y-axis.",
      "The curve is symmetrical. The turning point lies on the line of symmetry, exactly halfway between the two roots.",
    ],
    keyFacts: [
      {
        title: "Roots",
        statement: "Where the curve meets the x-axis ($y=0$).",
      },
      { title: "y-intercept", statement: "$y=c$ when $x=0$." },
      {
        title: "Symmetry",
        statement:
          "The turning point has x-coordinate halfway between the roots.",
      },
    ],
    workedExample: {
      problem:
        "The graph shows $y=x^2-2x-3$. Read the roots and the turning point.",
      diagram: {
        type: "graph",
        xRange: [-3, 5],
        yRange: [-5, 6],
        xLabel: "x",
        yLabel: "y",
        functions: [{ coeffs: [1, -2, -3] }],
        points: [
          { x: -1, y: 0, label: "(-1, 0)" },
          { x: 3, y: 0, label: "(3, 0)" },
          { x: 1, y: -4, label: "(1, -4)" },
        ],
      },
      steps: [
        "The curve cuts the x-axis at $x=-1$ and $x=3$.",
        "Halfway between them is $x=1$, the line of symmetry.",
        "The lowest point is $(1,-4)$.",
      ],
      answer: "Roots $-1$ and $3$; turning point $(1,-4)$",
    },
    commonMistakes: [
      "Reading the turning point as a root",
      "Giving only the x-coordinate of the turning point",
      "Forgetting that the roots are x-values, not y-values",
    ],
    realLifeLink:
      "The path of a ball thrown in the air is a parabola; its highest point is the turning point.",
    diagrams: [
      {
        type: "graph",
        xRange: [-4, 4],
        yRange: [-6, 6],
        xLabel: "x",
        yLabel: "y",
        functions: [
          { coeffs: [1, 0, -2], label: "a > 0: minimum" },
          { coeffs: [-1, 0, 2], label: "a < 0: maximum" },
        ],
        caption: "Opening up gives a minimum; opening down gives a maximum.",
      },
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Roots",
      statement:
        "The roots of $ax^2+bx+c=0$ are the x-intercepts of the graph.",
    },
    {
      kind: "property",
      title: "Symmetry",
      statement:
        "The line of symmetry passes through the turning point, halfway between the roots.",
    },
  ],
  questions: [
    vq({
      key: "v10-quad-1",
      difficulty: "foundation",
      prompt:
        "The graph shows $y=x^2-4$. At which two values of $x$ does the curve cut the x-axis?",
      diagram: {
        type: "graph",
        xRange: [-4, 4],
        yRange: [-6, 8],
        xLabel: "x",
        yLabel: "y",
        functions: [{ coeffs: [1, 0, -4] }],
      },
      answer: {
        type: "mcq",
        options: [
          "$x=-2$ and $x=2$",
          "$x=-4$ and $x=4$",
          "$x=0$ and $x=4$",
          "$x=-4$ only",
        ],
        correctIndex: 0,
      },
      finalAnswer: "$x=-2$ and $x=2$",
      steps: [
        s(
          "Curve crosses the x-axis at $-2$ and $2$",
          "Roots are where $y=0$.",
          "B1",
        ),
        s("Both values stated", "Two roots.", "B1"),
      ],
    }),
    vq({
      key: "v10-quad-2",
      difficulty: "standard",
      prompt:
        "The graph shows $y=x^2-2x-3$. Write down the coordinates of the turning point.",
      diagram: {
        type: "graph",
        xRange: [-3, 5],
        yRange: [-6, 6],
        xLabel: "x",
        yLabel: "y",
        functions: [{ coeffs: [1, -2, -3] }],
      },
      answer: {
        type: "text",
        accepted: ["(1, -4)", "(1,-4)", "1,-4", "1, -4"],
      },
      finalAnswer: "$(1,-4)$",
      steps: [
        s(
          "Roots at $-1$ and $3$, so $x=\\dfrac{-1+3}{2}=1$",
          "Turning point is halfway between the roots.",
          "M1",
        ),
        s("$y=1-2-3=-4$, so $(1,-4)$", "Substitute $x=1$.", "A1"),
      ],
      solution: {
        type: "graph",
        xRange: [-3, 5],
        yRange: [-6, 6],
        xLabel: "x",
        yLabel: "y",
        functions: [{ coeffs: [1, -2, -3] }],
        points: [
          { x: -1, y: 0, label: "(-1, 0)" },
          { x: 3, y: 0, label: "(3, 0)" },
          { x: 1, y: -4, label: "(1, -4)" },
        ],
        lines: [{ from: [1, -6], to: [1, 6], dashed: true, label: "x = 1" }],
      },
    }),
    vq({
      key: "v10-quad-3",
      difficulty: "standard",
      prompt:
        "The graph shows $y=-x^2+2x+3$. What is the maximum value of $y$?",
      diagram: {
        type: "graph",
        xRange: [-3, 5],
        yRange: [-6, 6],
        xLabel: "x",
        yLabel: "y",
        functions: [{ coeffs: [-1, 2, 3] }],
      },
      answer: { type: "numeric", value: 4 },
      finalAnswer: "$4$",
      steps: [
        s(
          "Roots at $-1$ and $3$, so turning point at $x=1$",
          "Halfway between the roots.",
          "M1",
        ),
        s("$y=-1+2+3=4$", "Substitute $x=1$.", "A1"),
      ],
      notes: ["The maximum value is the y-coordinate of the turning point."],
    }),
    vq({
      key: "v10-quad-4",
      difficulty: "advanced",
      prompt:
        "The curve cuts the x-axis at $(1,0)$ and $(3,0)$ and the y-axis at $(0,3)$. Which equation does the graph show?",
      diagram: {
        type: "graph",
        xRange: [-2, 6],
        yRange: [-3, 8],
        xLabel: "x",
        yLabel: "y",
        functions: [{ coeffs: [1, -4, 3] }],
        points: [
          { x: 1, y: 0, label: "(1, 0)" },
          { x: 3, y: 0, label: "(3, 0)" },
          { x: 0, y: 3, label: "(0, 3)" },
        ],
      },
      answer: {
        type: "mcq",
        options: [
          "$y=x^2-4x+3$",
          "$y=x^2+4x+3$",
          "$y=-x^2+4x-3$",
          "$y=x^2-4x-3$",
        ],
        correctIndex: 0,
      },
      finalAnswer: "$y=x^2-4x+3$",
      steps: [
        s("$y=a(x-1)(x-3)$", "Write the factors from the roots.", "M1"),
        s("$3=a(-1)(-3)\\Rightarrow a=1$", "Use $(0,3)$ to find $a$.", "M1"),
        s("$y=x^2-4x+3$", "Expand.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Circle angle properties                                          */
/* ------------------------------------------------------------------ */

const R = 4;
const seg = (from: string, to: string, label?: string) => ({
  from,
  to,
  ...(label ? { label } : {}),
});

const centreAngle: GeometryDiagram = {
  type: "geometry",
  points: [
    O,
    onCircle("A", R, 50, "ne"),
    onCircle("B", R, 130, "nw"),
    onCircle("C", R, 270, "s"),
  ],
  circles: [{ center: "O", radius: R }],
  segments: [seg("O", "A"), seg("O", "B"), seg("C", "A"), seg("C", "B")],
  angles: [
    { vertex: "O", from: "A", to: "B", label: "80°" },
    { vertex: "C", from: "A", to: "B", label: "x" },
  ],
};

const circles = makeConcept({
  slug: "circle-angle-properties-in-diagrams",
  title: "Angle properties of a circle",
  summary:
    "Use the angle at the centre, angles in the same segment, the semicircle and cyclic quadrilaterals to find angles.",
  lesson: {
    objectives: [
      "State and use the angle at the centre theorem",
      "Use angles in the same segment and in a semicircle",
      "Use opposite angles of a cyclic quadrilateral",
    ],
    explanation: [
      "The angle at the centre is twice the angle at the circumference when both stand on the same arc. So if an arc makes $80^\\circ$ at the centre, it makes $40^\\circ$ at any point on the remaining circumference.",
      "Angles in the same segment (standing on the same chord) are equal. An angle in a semicircle, standing on a diameter, is $90^\\circ$.",
      "A cyclic quadrilateral has all four corners on a circle. Its opposite angles add up to $180^\\circ$.",
    ],
    keyFacts: [
      {
        title: "Centre",
        statement: "Angle at centre $=2\\times$ angle at circumference.",
      },
      {
        title: "Same segment",
        statement: "Angles on the same chord in the same segment are equal.",
      },
      {
        title: "Cyclic quadrilateral",
        statement: "Opposite angles sum to $180^\\circ$.",
      },
    ],
    workedExample: {
      problem:
        "Angle $AOB=80^\\circ$ at the centre. Find angle $ACB$ at the circumference.",
      diagram: centreAngle,
      steps: [
        "Both angles stand on the same arc $AB$.",
        "Angle at circumference $=\\dfrac{80^\\circ}{2}=40^\\circ$.",
      ],
      answer: "$x=40^\\circ$",
    },
    commonMistakes: [
      "Doubling instead of halving when going from the centre to the circumference",
      "Using the theorem when the angles do not stand on the same arc",
      "Adding adjacent angles instead of opposite angles in a cyclic quadrilateral",
    ],
    realLifeLink:
      "Stadium designers and wheel makers rely on circle geometry to place seats and spokes evenly.",
    diagrams: [
      {
        type: "geometry",
        points: [
          onCircle("A", R, 0, "e"),
          onCircle("B", R, 180, "w"),
          onCircle("C", R, 70, "ne"),
          O,
        ],
        circles: [{ center: "O", radius: R }],
        segments: [seg("A", "B"), seg("C", "A"), seg("C", "B")],
        angles: [{ vertex: "C", from: "A", to: "B", right: true }],
        caption: "The angle in a semicircle is 90° (AB is a diameter).",
      },
    ],
  },
  principles: [
    {
      kind: "law",
      title: "Angle at the centre",
      statement:
        "The angle at the centre is twice the angle at the circumference on the same arc.",
    },
    {
      kind: "law",
      title: "Same segment",
      statement: "Angles in the same segment are equal.",
    },
    {
      kind: "law",
      title: "Cyclic quadrilateral",
      statement:
        "Opposite angles of a cyclic quadrilateral add up to $180^\\circ$.",
    },
  ],
  questions: [
    vq({
      key: "v10-circ-1",
      difficulty: "foundation",
      prompt:
        "O is the centre of the circle and angle $AOB=80^\\circ$. Find the value of $x$, angle $ACB$.",
      diagram: centreAngle,
      answer: { type: "numeric", value: 40, unit: "°" },
      finalAnswer: "$x=40^\\circ$",
      steps: [
        s(
          "$x=\\dfrac{80^\\circ}{2}$",
          "Angle at the circumference is half the angle at the centre.",
          "M1",
        ),
        s("$x=40^\\circ$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "v10-circ-2",
      difficulty: "standard",
      prompt:
        "Angle $ACB=35^\\circ$. C and D lie on the same segment of the circle. Find $x$, angle $ADB$.",
      diagram: {
        type: "geometry",
        points: [
          hp("O", 0, 0),
          onCircle("A", R, 55, "ne"),
          onCircle("B", R, 125, "nw"),
          onCircle("C", R, 220, "sw"),
          onCircle("D", R, 320, "se"),
        ],
        circles: [{ center: "O", radius: R }],
        segments: [
          seg("A", "B"),
          seg("C", "A"),
          seg("C", "B"),
          seg("D", "A"),
          seg("D", "B"),
        ],
        angles: [
          { vertex: "C", from: "A", to: "B", label: "35°" },
          { vertex: "D", from: "A", to: "B", label: "x" },
        ],
      },
      answer: { type: "numeric", value: 35, unit: "°" },
      finalAnswer: "$x=35^\\circ$",
      steps: [
        s(
          "Angles $ACB$ and $ADB$ stand on chord $AB$ in the same segment",
          "Identify the property.",
          "M1",
        ),
        s("$x=35^\\circ$", "Angles in the same segment are equal.", "A1"),
      ],
    }),
    vq({
      key: "v10-circ-3",
      difficulty: "standard",
      prompt:
        "ABCD is a cyclic quadrilateral and angle $ABC=105^\\circ$. Find $x$, angle $ADC$.",
      diagram: {
        type: "geometry",
        points: [
          onCircle("A", R, 90, "n"),
          onCircle("B", R, 160, "w"),
          onCircle("C", R, 240, "sw"),
          onCircle("D", R, 340, "e"),
          O,
        ],
        circles: [{ center: "O", radius: R }],
        polygons: [{ points: ["A", "B", "C", "D"] }],
        angles: [
          { vertex: "B", from: "A", to: "C", label: "105°" },
          { vertex: "D", from: "A", to: "C", label: "x" },
        ],
      },
      answer: { type: "numeric", value: 75, unit: "°" },
      finalAnswer: "$x=75^\\circ$",
      steps: [
        s(
          "$x+105^\\circ=180^\\circ$",
          "Opposite angles of a cyclic quadrilateral add to $180^\\circ$.",
          "M1",
        ),
        s("$x=75^\\circ$", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "v10-circ-4",
      difficulty: "advanced",
      prompt:
        "AB is a diameter of the circle with centre O, and angle $CAB=32^\\circ$. Find $x$, angle $ABC$.",
      diagram: {
        type: "geometry",
        points: [
          onCircle("A", R, 180, "w"),
          onCircle("B", R, 0, "e"),
          onCircle("C", R, 64, "ne"),
          O,
        ],
        circles: [{ center: "O", radius: R }],
        segments: [seg("A", "B"), seg("A", "C"), seg("B", "C")],
        angles: [
          { vertex: "A", from: "B", to: "C", label: "32°" },
          { vertex: "B", from: "C", to: "A", label: "x" },
        ],
      },
      answer: { type: "numeric", value: 58, unit: "°" },
      finalAnswer: "$x=58^\\circ$",
      steps: [
        s("Angle $ACB=90^\\circ$", "Angle in a semicircle.", "B1"),
        s(
          "$x=180^\\circ-90^\\circ-32^\\circ$",
          "Angles in a triangle add to $180^\\circ$.",
          "M1",
        ),
        s("$x=58^\\circ$", "Evaluate.", "A1"),
      ],
      solution: {
        type: "geometry",
        points: [
          onCircle("A", R, 180, "w"),
          onCircle("B", R, 0, "e"),
          onCircle("C", R, 64, "ne"),
          O,
        ],
        circles: [{ center: "O", radius: R }],
        segments: [seg("A", "B"), seg("A", "C"), seg("B", "C")],
        angles: [
          { vertex: "A", from: "B", to: "C", label: "32°" },
          { vertex: "C", from: "A", to: "B", right: true },
          { vertex: "B", from: "C", to: "A", label: "58°" },
        ],
      },
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Reflection and rotation on a grid                                */
/* ------------------------------------------------------------------ */

const transformations = makeConcept({
  slug: "reflection-and-rotation-on-a-grid",
  title: "Reflection and rotation on a grid",
  summary:
    "Find images under reflection in a mirror line and rotation about a centre, and describe the transformation.",
  lesson: {
    objectives: [
      "Find the image of a point in a vertical mirror line and in $y=x$",
      "Rotate a shape through $90^\\circ$ about the origin",
      "Describe a transformation completely",
    ],
    explanation: [
      "In a reflection, each point and its image are the same distance from the mirror line, on opposite sides. The line joining them is perpendicular to the mirror. In the line $y=x$, the point $(a,b)$ goes to $(b,a)$.",
      "A rotation turns a shape about a fixed point called the centre through a given angle and direction. About the origin, a $90^\\circ$ anticlockwise turn sends $(x,y)$ to $(-y,x)$, and a $90^\\circ$ clockwise turn sends $(x,y)$ to $(y,-x)$.",
      "To describe a reflection give the mirror line. To describe a rotation give the centre, the angle and the direction. Object and image are congruent in both.",
    ],
    keyFacts: [
      { title: "Reflection in $y=x$", statement: "$(a,b)\\to(b,a)$." },
      {
        title: "Rotation $90^\\circ$ anticlockwise (origin)",
        statement: "$(x,y)\\to(-y,x)$.",
      },
      {
        title: "Rotation $90^\\circ$ clockwise (origin)",
        statement: "$(x,y)\\to(y,-x)$.",
      },
    ],
    workedExample: {
      problem: "Reflect the triangle $(1,1),(3,1),(1,2)$ in the line $y=x$.",
      diagram: {
        type: "graph",
        xRange: [-1, 5],
        yRange: [-1, 5],
        xLabel: "x",
        yLabel: "y",
        polygons: [
          {
            points: [
              [1, 1],
              [3, 1],
              [1, 2],
            ],
            label: "Object",
          },
          {
            points: [
              [1, 1],
              [1, 3],
              [2, 1],
            ],
            label: "Image",
            dashed: true,
          },
        ],
        lines: [{ from: [-1, -1], to: [5, 5], dashed: true, label: "y = x" }],
      },
      steps: [
        "Swap the coordinates of each point.",
        "$(1,1)\\to(1,1)$, $(3,1)\\to(1,3)$, $(1,2)\\to(2,1)$.",
      ],
      answer: "Image: $(1,1),(1,3),(2,1)$",
    },
    commonMistakes: [
      "Rotating in the wrong direction",
      "Describing a rotation without the centre",
      "Measuring the distance to the mirror along a slant instead of perpendicular",
    ],
    realLifeLink:
      "Patterns on kitenge fabric and baskets repeat by reflection and rotation.",
  },
  principles: [
    {
      kind: "property",
      title: "Reflection",
      statement:
        "A point and its image are equidistant from the mirror line, joined by a line perpendicular to it.",
    },
    {
      kind: "property",
      title: "Rotation",
      statement:
        "Every point turns through the same angle about the centre; distances from the centre stay equal.",
    },
  ],
  questions: [
    vq({
      key: "v10-trf-1",
      difficulty: "foundation",
      prompt:
        "Point A is reflected in the line $x=3$. What are the coordinates of the image of A?",
      diagram: {
        type: "graph",
        xRange: [-1, 7],
        yRange: [-1, 5],
        xLabel: "x",
        yLabel: "y",
        points: [{ x: 1, y: 2, label: "A (1, 2)" }],
        lines: [{ from: [3, -1], to: [3, 5], dashed: true, label: "x = 3" }],
      },
      answer: {
        type: "mcq",
        options: ["(5, 2)", "(3, 2)", "(1, 4)", "(-1, 2)"],
        correctIndex: 0,
      },
      finalAnswer: "$(5,2)$",
      steps: [
        s(
          "A is 2 units left of the mirror line",
          "Distance from $x=1$ to $x=3$.",
          "M1",
        ),
        s(
          "Image is 2 units right: $(5,2)$",
          "Same distance on the other side.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "v10-trf-2",
      difficulty: "standard",
      prompt:
        "Triangle PQR is reflected in the line $y=x$. Find the coordinates of the image of R.",
      diagram: {
        type: "graph",
        xRange: [-1, 7],
        yRange: [-1, 7],
        xLabel: "x",
        yLabel: "y",
        polygons: [
          {
            points: [
              [2, 1],
              [5, 1],
              [5, 3],
            ],
            label: "PQR",
          },
        ],
        points: [
          { x: 2, y: 1, label: "P" },
          { x: 5, y: 1, label: "Q" },
          { x: 5, y: 3, label: "R" },
        ],
        lines: [{ from: [-1, -1], to: [7, 7], dashed: true, label: "y = x" }],
      },
      answer: { type: "text", accepted: ["(3, 5)", "(3,5)", "3,5", "3, 5"] },
      finalAnswer: "$R'=(3,5)$",
      steps: [
        s("$R=(5,3)$", "Read R from the grid.", "B1"),
        s("Swap coordinates: $R'=(3,5)$", "Reflection in $y=x$.", "A1"),
      ],
      solution: {
        type: "graph",
        xRange: [-1, 7],
        yRange: [-1, 7],
        xLabel: "x",
        yLabel: "y",
        polygons: [
          {
            points: [
              [2, 1],
              [5, 1],
              [5, 3],
            ],
            label: "PQR",
          },
          {
            points: [
              [1, 2],
              [1, 5],
              [3, 5],
            ],
            label: "Image",
            dashed: true,
          },
        ],
        lines: [{ from: [-1, -1], to: [7, 7], dashed: true, label: "y = x" }],
        points: [{ x: 3, y: 5, label: "R′ (3, 5)" }],
      },
    }),
    vq({
      key: "v10-trf-3",
      difficulty: "standard",
      prompt:
        "Triangle ABC is rotated through $90^\\circ$ anticlockwise about the origin O. Find the image of C.",
      diagram: {
        type: "graph",
        xRange: [-6, 6],
        yRange: [-2, 6],
        xLabel: "x",
        yLabel: "y",
        polygons: [
          {
            points: [
              [2, 1],
              [4, 1],
              [4, 2],
            ],
            label: "ABC",
          },
        ],
        points: [
          { x: 0, y: 0, label: "O" },
          { x: 2, y: 1, label: "A" },
          { x: 4, y: 1, label: "B" },
          { x: 4, y: 2, label: "C" },
        ],
      },
      answer: {
        type: "text",
        accepted: ["(-2, 4)", "(-2,4)", "-2,4", "-2, 4"],
      },
      finalAnswer: "$C'=(-2,4)$",
      steps: [
        s("$C=(4,2)$", "Read C from the grid.", "B1"),
        s(
          "$(x,y)\\to(-y,x)$ gives $(-2,4)$",
          "Rule for $90^\\circ$ anticlockwise.",
          "A1",
        ),
      ],
      solution: {
        type: "graph",
        xRange: [-6, 6],
        yRange: [-2, 6],
        xLabel: "x",
        yLabel: "y",
        polygons: [
          {
            points: [
              [2, 1],
              [4, 1],
              [4, 2],
            ],
            label: "ABC",
          },
          {
            points: [
              [-1, 2],
              [-1, 4],
              [-2, 4],
            ],
            label: "Image",
            dashed: true,
          },
        ],
        points: [
          { x: 0, y: 0, label: "O" },
          { x: -2, y: 4, label: "C′ (-2, 4)" },
        ],
      },
    }),
    vq({
      key: "v10-trf-4",
      difficulty: "advanced",
      prompt:
        "Triangle A is mapped onto triangle B by a rotation about the origin O. Which describes the transformation?",
      diagram: {
        type: "graph",
        xRange: [-4, 5],
        yRange: [-5, 4],
        xLabel: "x",
        yLabel: "y",
        polygons: [
          {
            points: [
              [1, 1],
              [3, 1],
              [3, 2],
            ],
            label: "A",
          },
          {
            points: [
              [1, -1],
              [1, -3],
              [2, -3],
            ],
            label: "B",
          },
        ],
        points: [{ x: 0, y: 0, label: "O" }],
      },
      answer: {
        type: "mcq",
        options: [
          "Rotation $90^\\circ$ clockwise about O",
          "Rotation $90^\\circ$ anticlockwise about O",
          "Rotation $180^\\circ$ about O",
          "Reflection in the x-axis",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Rotation through $90^\\circ$ clockwise about the origin",
      steps: [
        s(
          "$(3,1)\\to(1,-3)$ and $(1,1)\\to(1,-1)$",
          "Track two matching points.",
          "M1",
        ),
        s("$(x,y)\\to(y,-x)$", "This is the clockwise $90^\\circ$ rule.", "M1"),
        s(
          "Rotation, $90^\\circ$ clockwise, centre O",
          "Give angle, direction and centre.",
          "A1",
        ),
      ],
      solution: {
        type: "graph",
        xRange: [-4, 5],
        yRange: [-5, 4],
        xLabel: "x",
        yLabel: "y",
        polygons: [
          {
            points: [
              [1, 1],
              [3, 1],
              [3, 2],
            ],
            label: "A",
          },
          {
            points: [
              [1, -1],
              [1, -3],
              [2, -3],
            ],
            label: "B",
          },
        ],
        lines: [
          { from: [0, 0], to: [3, 1], dashed: true },
          { from: [0, 0], to: [1, -3], dashed: true },
        ],
        points: [{ x: 0, y: 0, label: "O" }],
      },
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Sectors and segments                                             */
/* ------------------------------------------------------------------ */

/** Sector OAB of radius r with A on the x-axis and angle `deg` at O. */
function sectorDiagram(
  r: number,
  deg: number,
  rLabel: string,
  opts: { shaded?: boolean; chord?: boolean } = {},
): GeometryDiagram {
  return {
    type: "geometry",
    points: [
      p("O", 0, 0, "sw"),
      onCircle("A", r, 0, "e"),
      onCircle("B", r, deg, "n"),
    ],
    sectors: [{ center: "O", from: "A", to: "B", shaded: opts.shaded ?? true }],
    segments: [
      seg("O", "A", rLabel),
      seg("O", "B", rLabel),
      ...(opts.chord ? [seg("A", "B")] : []),
    ],
    angles: [
      {
        vertex: "O",
        from: "A",
        to: "B",
        ...(deg === 90 ? { right: true } : { label: `${deg}°` }),
      },
    ],
  };
}

const sectors = makeConcept({
  slug: "sectors-and-segments-in-diagrams",
  title: "Area of sectors and segments",
  summary:
    "Use the angle and radius shown to find sector areas, arc lengths and segment areas.",
  lesson: {
    objectives: [
      "Find the area of a sector from its angle and radius",
      "Find the length of an arc",
      "Find the area of a segment by subtracting a triangle",
    ],
    explanation: [
      "A sector is a slice of a circle between two radii. Its area is the fraction $\\dfrac{\\theta}{360}$ of the whole circle: $A=\\dfrac{\\theta}{360}\\times\\pi r^2$. The arc length is $\\dfrac{\\theta}{360}\\times2\\pi r$.",
      "A segment is the part of a circle between a chord and its arc. Area of segment $=$ area of sector $-$ area of triangle.",
      "The triangle area is $\\frac{1}{2}r^2\\sin\\theta$. For a $90^\\circ$ angle it is simply $\\frac{1}{2}r^2$.",
    ],
    keyFacts: [
      { title: "Sector area", statement: "$\\dfrac{\\theta}{360}\\pi r^2$." },
      {
        title: "Arc length",
        statement: "$\\dfrac{\\theta}{360}\\times2\\pi r$.",
      },
      { title: "Segment", statement: "Sector area $-$ triangle area." },
    ],
    workedExample: {
      problem: "Find the area of the sector. Use $\\pi=3.14$.",
      diagram: sectorDiagram(10, 90, "10 cm"),
      steps: [
        "$\\theta=90^\\circ$, so the sector is $\\frac{90}{360}=\\frac{1}{4}$ of a circle.",
        "$A=\\frac{1}{4}\\times3.14\\times10^2=78.5$.",
      ],
      answer: "$78.5\\ \\mathrm{cm}^2$",
    },
    commonMistakes: [
      "Using the diameter instead of the radius",
      "Mixing up arc length and area formulae",
      "Forgetting to subtract the triangle when finding a segment",
    ],
    realLifeLink: "A slice of pizza or a fan-shaped flower bed is a sector.",
  },
  principles: [
    {
      kind: "formula",
      title: "Sector area",
      statement: "$A=\\dfrac{\\theta}{360}\\pi r^2$.",
    },
    {
      kind: "formula",
      title: "Arc length",
      statement: "$l=\\dfrac{\\theta}{360}\\times2\\pi r$.",
    },
    {
      kind: "formula",
      title: "Segment",
      statement: "Segment area $=$ sector area $-$ triangle area.",
    },
  ],
  questions: [
    vq({
      key: "v10-sec-1",
      difficulty: "foundation",
      prompt: "Find the area of the shaded sector. Use $\\pi=3.14$.",
      diagram: sectorDiagram(10, 90, "10 cm"),
      answer: { type: "numeric", value: 78.5, unit: "cm²", tolerance: 0.5 },
      finalAnswer: "$78.5\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "$\\frac{90}{360}\\times3.14\\times10^2$",
          "Fraction of the circle times $\\pi r^2$.",
          "M1",
        ),
        s("$=78.5$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "v10-sec-2",
      difficulty: "standard",
      prompt: "Find the length of the arc AB. Use $\\pi=3.14$.",
      diagram: sectorDiagram(12, 60, "12 cm", { shaded: false }),
      answer: { type: "numeric", value: 12.56, unit: "cm", tolerance: 0.1 },
      finalAnswer: "$12.56$ cm",
      steps: [
        s(
          "$\\frac{60}{360}\\times2\\times3.14\\times12$",
          "Fraction of the circumference.",
          "M1",
        ),
        s("$=12.56$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "v10-sec-3",
      difficulty: "standard",
      prompt: "Find the area of the shaded sector. Use $\\pi=\\frac{22}{7}$.",
      diagram: sectorDiagram(21, 120, "21 cm"),
      answer: { type: "numeric", value: 462, unit: "cm²", tolerance: 1 },
      finalAnswer: "$462\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "$\\frac{120}{360}\\times\\frac{22}{7}\\times21^2$",
          "Fraction times $\\pi r^2$.",
          "M1",
        ),
        s(
          "$\\frac{1}{3}\\times22\\times63$",
          "Simplify $\\frac{21^2}{7}=63$.",
          "M1",
        ),
        s("$=462$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "v10-sec-4",
      difficulty: "advanced",
      prompt:
        "OAB is a sector with radius 10 cm and angle $90^\\circ$. Find the area of the segment between the chord AB and the arc AB. Use $\\pi=3.14$.",
      diagram: sectorDiagram(10, 90, "10 cm", { shaded: false, chord: true }),
      answer: { type: "numeric", value: 28.5, unit: "cm²", tolerance: 0.2 },
      finalAnswer: "$28.5\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Sector $=\\frac{1}{4}\\times3.14\\times10^2=78.5$",
          "Area of the sector.",
          "M1",
        ),
        s(
          "Triangle $=\\frac{1}{2}\\times10\\times10=50$",
          "Right-angled triangle OAB.",
          "M1",
        ),
        s("Segment $=78.5-50=28.5$", "Subtract.", "A1"),
      ],
      solution: {
        ...sectorDiagram(10, 90, "10 cm", { shaded: false, chord: true }),
        polygons: [{ points: ["O", "A", "B"], shaded: true }],
      },
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Motion graphs                                                    */
/* ------------------------------------------------------------------ */

const CYCLIST: GraphDiagram = {
  type: "graph",
  xRange: [0, 6],
  yRange: [0, 80],
  xLabel: "Time (h)",
  yLabel: "Distance (km)",
  lines: [
    { from: [0, 0], to: [2, 60] },
    { from: [2, 60], to: [3, 60] },
    { from: [3, 60], to: [5, 0] },
  ],
  points: [
    { x: 2, y: 60, label: "(2, 60)" },
    { x: 3, y: 60, label: "(3, 60)" },
    { x: 5, y: 0, label: "(5, 0)" },
  ],
};

const motion = makeConcept({
  slug: "reading-motion-graphs",
  title: "Distance-time and velocity-time graphs",
  summary: "Read speed, acceleration and distance from motion graphs.",
  lesson: {
    objectives: [
      "Find speed from the gradient of a distance-time graph",
      "Find acceleration from the gradient of a velocity-time graph",
      "Find distance as the area under a velocity-time graph",
    ],
    explanation: [
      "On a distance-time graph the gradient is the speed: $\\text{speed}=\\dfrac{\\text{change in distance}}{\\text{change in time}}$. A flat line means the object is at rest.",
      "On a velocity-time graph the gradient is the acceleration. A flat line means constant velocity. The area under the graph is the distance travelled.",
      "Average speed for a whole journey is $\\dfrac{\\text{total distance}}{\\text{total time}}$, including any time spent resting.",
    ],
    keyFacts: [
      { title: "Distance-time gradient", statement: "Speed." },
      { title: "Velocity-time gradient", statement: "Acceleration." },
      {
        title: "Area under velocity-time graph",
        statement: "Distance travelled.",
      },
    ],
    workedExample: {
      problem: "Find the acceleration shown by the velocity-time graph.",
      diagram: {
        type: "graph",
        xRange: [0, 6],
        yRange: [0, 24],
        xLabel: "Time (s)",
        yLabel: "Velocity (m/s)",
        lines: [{ from: [0, 0], to: [5, 20] }],
        points: [{ x: 5, y: 20, label: "(5, 20)" }],
      },
      steps: [
        "Acceleration $=$ gradient $=\\dfrac{20-0}{5-0}$.",
        "$=4\\ \\mathrm{m/s^2}$.",
      ],
      answer: "$4\\ \\mathrm{m/s^2}$",
    },
    commonMistakes: [
      "Reading the gradient of a velocity-time graph as speed",
      "Forgetting the resting time when finding average speed",
      "Using the whole rectangle instead of the trapezium for area",
    ],
    realLifeLink:
      "Bus companies use these graphs to plan journey times and fuel use.",
  },
  principles: [
    {
      kind: "formula",
      title: "Speed",
      statement: "Speed is the gradient of a distance-time graph.",
    },
    {
      kind: "formula",
      title: "Acceleration",
      statement: "Acceleration is the gradient of a velocity-time graph.",
    },
    {
      kind: "property",
      title: "Distance",
      statement: "Distance is the area under a velocity-time graph.",
    },
  ],
  questions: [
    vq({
      key: "v10-mot-1",
      difficulty: "foundation",
      prompt:
        "The velocity-time graph shows a car speeding up steadily. Find its acceleration in $\\mathrm{m/s^2}$.",
      diagram: {
        type: "graph",
        xRange: [0, 6],
        yRange: [0, 24],
        xLabel: "Time (s)",
        yLabel: "Velocity (m/s)",
        lines: [{ from: [0, 0], to: [5, 20] }],
        points: [{ x: 5, y: 20, label: "(5, 20)" }],
      },
      answer: { type: "numeric", value: 4, unit: "m/s²" },
      finalAnswer: "$4\\ \\mathrm{m/s^2}$",
      steps: [
        s("$\\dfrac{20-0}{5-0}$", "Acceleration is the gradient.", "M1"),
        s("$=4$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "v10-mot-2",
      difficulty: "standard",
      prompt:
        "The graph shows the velocity of a train. Find the total distance travelled in metres.",
      diagram: {
        type: "graph",
        xRange: [0, 13],
        yRange: [0, 15],
        xLabel: "Time (s)",
        yLabel: "Velocity (m/s)",
        polygons: [
          {
            points: [
              [0, 0],
              [4, 12],
              [10, 12],
              [12, 0],
            ],
          },
        ],
        points: [
          { x: 4, y: 12, label: "(4, 12)" },
          { x: 10, y: 12, label: "(10, 12)" },
          { x: 12, y: 0, label: "(12, 0)" },
        ],
      },
      answer: { type: "numeric", value: 108, unit: "m" },
      finalAnswer: "$108$ m",
      steps: [
        s(
          "Area is a trapezium with parallel sides 12 s and 6 s, height 12",
          "Distance is the area under the graph.",
          "M1",
        ),
        s("$\\frac{1}{2}(12+6)\\times12$", "Trapezium area.", "M1"),
        s("$=108$", "Evaluate.", "A1"),
      ],
      solution: {
        type: "graph",
        xRange: [0, 13],
        yRange: [0, 15],
        xLabel: "Time (s)",
        yLabel: "Velocity (m/s)",
        polygons: [
          {
            points: [
              [0, 0],
              [4, 12],
              [10, 12],
              [12, 0],
            ],
            shaded: true,
          },
        ],
        points: [
          { x: 4, y: 12, label: "(4, 12)" },
          { x: 10, y: 12, label: "(10, 12)" },
          { x: 12, y: 0, label: "(12, 0)" },
        ],
      },
    }),
    vq({
      key: "v10-mot-3",
      difficulty: "standard",
      prompt:
        "The distance-time graph shows a cyclist's journey. Find the speed in the first 2 hours in km/h.",
      diagram: CYCLIST,
      answer: { type: "numeric", value: 30, unit: "km/h" },
      finalAnswer: "$30$ km/h",
      steps: [
        s("$\\dfrac{60-0}{2-0}$", "Speed is the gradient.", "M1"),
        s("$=30$ km/h", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "v10-mot-4",
      difficulty: "advanced",
      prompt:
        "The cyclist goes out, rests, and returns to the start as shown. Find the average speed for the whole 5 hours in km/h.",
      diagram: CYCLIST,
      answer: { type: "numeric", value: 24, unit: "km/h" },
      finalAnswer: "$24$ km/h",
      steps: [
        s(
          "Out $60$ km and back $60$ km: total $120$ km",
          "Add both directions.",
          "M1",
        ),
        s(
          "Total time $=5$ h, including the rest",
          "The rest counts as time.",
          "B1",
        ),
        s("$\\dfrac{120}{5}=24$", "Total distance over total time.", "A1"),
      ],
      notes: ["A displacement of 0 km is not the distance travelled."],
    }),
  ],
});

/** Grade 10 visual practice: graphs, circles, transformations, sectors and motion. */
export const visual10: GradeExtras = {
  "numbers-and-algebra": {
    concepts: { "quadratic-expressions-and-equations": [quadGraphs] },
  },
  "measurements-and-geometry": {
    concepts: {
      "angle-properties-of-a-circle": [circles],
      "reflection-and-congruence": [transformations],
      "area-of-part-of-a-circle": [sectors],
      "linear-motion": [motion],
    },
  },
};
