import type { Diagram } from "../../schema/diagram.ts";
import type { GradeExtras } from "../types.ts";
import { hp, makeConcept, p, s, vq } from "./_helpers.ts";

/** Circle of radius r centred at O, with a labelled radius segment. */
const circleWithRadius = (r: number, label: string): Diagram => ({
  type: "geometry",
  points: [p("O", 0, 0, "n"), hp("R", r, 0)],
  circles: [{ center: "O", radius: r, shaded: true }],
  segments: [{ from: "O", to: "R", label }],
});

/** Circle with a labelled diameter. */
const circleWithDiameter = (r: number, label: string): Diagram => ({
  type: "geometry",
  points: [hp("L", -r, 0), hp("R", r, 0), p("O", 0, 0, "s")],
  circles: [{ center: "O", radius: r, shaded: true }],
  segments: [{ from: "L", to: "R", label }],
});

const ring = (outer: string, inner: string): Diagram => ({
  type: "geometry",
  points: [p("O", 0, 0, "s"), hp("A", 10, 0), hp("B", 0, 6)],
  circles: [
    { center: "O", radius: 10, shaded: true },
    { center: "O", radius: 6 },
  ],
  segments: [
    { from: "O", to: "A", label: outer },
    { from: "O", to: "B", label: inner },
  ],
});

const circles = makeConcept({
  slug: "circle-measures-from-diagrams",
  title: "Circumference and area from circle diagrams",
  summary:
    "Use the radius or diameter marked on a circle to find its circumference and area.",
  lesson: {
    objectives: [
      "Read the radius or diameter from a diagram",
      "Find the circumference of a circle",
      "Find the area of a circle and of a ring",
    ],
    explanation: [
      "The radius is the distance from the centre to the edge. The diameter goes right across through the centre, so $d=2r$.",
      "The circumference is the distance around the circle: $C=2\\pi r=\\pi d$. The area inside is $A=\\pi r^2$.",
      "Use $\\pi=\\frac{22}{7}$ when the radius is a multiple of 7, and $\\pi=3.142$ otherwise, unless told differently. For a ring, subtract the area of the inner circle from the area of the outer circle.",
    ],
    keyFacts: [
      { title: "Circumference", statement: "$C=2\\pi r$ or $C=\\pi d$." },
      { title: "Area", statement: "$A=\\pi r^2$." },
      { title: "Ring", statement: "Area $=\\pi R^2-\\pi r^2$." },
    ],
    workedExample: {
      problem: "Find the area of the circle. Use $\\pi=\\frac{22}{7}$.",
      diagram: circleWithRadius(7, "r = 7 cm"),
      steps: ["$A=\\pi r^2=\\frac{22}{7}\\times7\\times7$.", "$A=154$."],
      answer: "$154\\ \\mathrm{cm}^2$",
    },
    commonMistakes: [
      "Using the diameter as the radius in $\\pi r^2$",
      "Squaring $\\pi r$ instead of just $r$",
      "Giving area in cm instead of $\\mathrm{cm}^2$",
    ],
    realLifeLink:
      "Wheels, round tables and water tanks all need circumference or area calculations.",
    diagrams: [circleWithDiameter(5, "d = 10 cm")],
  },
  principles: [
    { kind: "formula", title: "Circumference", statement: "$C=2\\pi r$." },
    { kind: "formula", title: "Area of a circle", statement: "$A=\\pi r^2$." },
  ],
  questions: [
    vq({
      key: "v8-circ-1",
      difficulty: "foundation",
      prompt: "Find the circumference of the circle. Use $\\pi=\\frac{22}{7}$.",
      diagram: circleWithRadius(7, "r = 7 cm"),
      answer: {
        type: "mcq",
        options: ["44 cm", "154 cm", "22 cm", "49 cm"],
        correctIndex: 0,
      },
      finalAnswer: "44 cm",
      steps: [
        s("$C=2\\times\\frac{22}{7}\\times7$", "Use $C=2\\pi r$.", "M1"),
        s("$C=44$", "Calculate.", "A1"),
      ],
      notes: ["154 is the area, not the circumference."],
    }),
    vq({
      key: "v8-circ-2",
      difficulty: "standard",
      prompt: "Find the area of the circle. Use $\\pi=\\frac{22}{7}$.",
      diagram: circleWithRadius(14, "r = 14 cm"),
      answer: { type: "numeric", value: 616, unit: "cm²" },
      finalAnswer: "$616\\ \\mathrm{cm}^2$",
      steps: [
        s("$A=\\frac{22}{7}\\times14\\times14$", "Use $A=\\pi r^2$.", "M1"),
        s("$A=616$", "Calculate.", "A1"),
      ],
    }),
    vq({
      key: "v8-circ-3",
      difficulty: "standard",
      prompt: "Find the circumference of the circle. Use $\\pi=3.142$.",
      diagram: circleWithDiameter(10, "d = 20 cm"),
      answer: { type: "numeric", value: 62.84, unit: "cm", tolerance: 0.05 },
      finalAnswer: "62.84 cm",
      steps: [
        s("$C=\\pi d=3.142\\times20$", "The diameter is given.", "M1"),
        s("$C=62.84$", "Calculate.", "A1"),
      ],
    }),
    vq({
      key: "v8-circ-4",
      difficulty: "advanced",
      prompt:
        "A circular pond of radius 6 m is surrounded by a path 4 m wide, so the outer radius is 10 m. Find the area of the path. Use $\\pi=3.142$.",
      diagram: ring("R = 10 m", "r = 6 m"),
      answer: { type: "numeric", value: 201.09, unit: "m²", tolerance: 0.1 },
      finalAnswer: "$201.09\\ \\mathrm{m}^2$",
      steps: [
        s(
          "Outer area $=3.142\\times10^2=314.2$",
          "Area of the whole circle.",
          "M1",
        ),
        s("Inner area $=3.142\\times6^2=113.112$", "Area of the pond.", "M1"),
        s("$314.2-113.112=201.088$", "Subtract to find the path.", "A1"),
      ],
    }),
  ],
});

const cuboidSolid = (
  l: string,
  w: string,
  h: string,
  dims: number[],
): Diagram => ({
  type: "solid",
  shape: "cuboid",
  labels: { length: l, width: w, height: h },
  dims,
});

const cylinderSolid = (r: string, h: string): Diagram => ({
  type: "solid",
  shape: "cylinder",
  labels: { radius: r, height: h },
});

const solids = makeConcept({
  slug: "volume-and-surface-area-from-solid-diagrams",
  title: "Volume and surface area of cuboids and cylinders",
  summary:
    "Read dimensions from solid diagrams to find volume and total surface area.",
  lesson: {
    objectives: [
      "Find the volume of a cuboid and a cylinder",
      "Find the total surface area of a cuboid",
      "Find the total surface area of a closed cylinder",
    ],
    explanation: [
      "Volume is the space inside a solid. For a cuboid, $V=l\\times w\\times h$. For a cylinder, $V=\\pi r^2h$ (area of the circular base times the height).",
      "Surface area is the total area of all the faces. For a cuboid, $A=2(lw+lh+wh)$. For a closed cylinder, $A=2\\pi r^2+2\\pi rh=2\\pi r(r+h)$, which is two circles and one curved rectangle.",
      "Volume is in cubic units such as $\\mathrm{cm}^3$, and surface area is in square units such as $\\mathrm{cm}^2$.",
    ],
    keyFacts: [
      { title: "Cuboid", statement: "$V=lwh$, $A=2(lw+lh+wh)$." },
      { title: "Cylinder", statement: "$V=\\pi r^2h$, $A=2\\pi r(r+h)$." },
    ],
    workedExample: {
      problem: "Find the volume of the cuboid.",
      diagram: cuboidSolid("8 cm", "5 cm", "3 cm", [8, 5, 3]),
      steps: ["$V=8\\times5\\times3$.", "$V=120$."],
      answer: "$120\\ \\mathrm{cm}^3$",
    },
    commonMistakes: [
      "Mixing up volume units and area units",
      "Forgetting to count all six faces of a cuboid",
      "Forgetting the two circular ends of a closed cylinder",
    ],
    realLifeLink:
      "Water tanks, boxes and tins are cuboids and cylinders, and their volume tells us how much they hold.",
    diagrams: [cylinderSolid("r = 7 cm", "h = 10 cm")],
  },
  principles: [
    { kind: "formula", title: "Volume of a cuboid", statement: "$V=lwh$." },
    {
      kind: "formula",
      title: "Volume of a cylinder",
      statement: "$V=\\pi r^2h$.",
    },
    {
      kind: "formula",
      title: "Surface area of a cylinder",
      statement: "$A=2\\pi r(r+h)$.",
    },
  ],
  questions: [
    vq({
      key: "v8-sa-1",
      difficulty: "foundation",
      prompt: "Find the volume of the cuboid.",
      diagram: cuboidSolid("5 cm", "4 cm", "3 cm", [5, 4, 3]),
      answer: { type: "numeric", value: 60, unit: "cm³" },
      finalAnswer: "$60\\ \\mathrm{cm}^3$",
      steps: [
        s("$V=5\\times4\\times3$", "Multiply length, width and height.", "M1"),
        s("$V=60$", "Calculate.", "A1"),
      ],
    }),
    vq({
      key: "v8-sa-2",
      difficulty: "standard",
      prompt: "Find the total surface area of the cuboid.",
      diagram: cuboidSolid("6 cm", "3 cm", "2 cm", [6, 3, 2]),
      answer: { type: "numeric", value: 72, unit: "cm²" },
      finalAnswer: "$72\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "$lw=18$, $lh=12$, $wh=6$",
          "Find the three different face areas.",
          "M1",
        ),
        s("$2(18+12+6)$", "There are two of each face.", "M1"),
        s("$=72$", "Calculate.", "A1"),
      ],
    }),
    vq({
      key: "v8-sa-3",
      difficulty: "standard",
      prompt: "Find the volume of the cylinder. Use $\\pi=\\frac{22}{7}$.",
      diagram: cylinderSolid("r = 7 cm", "h = 10 cm"),
      answer: { type: "numeric", value: 1540, unit: "cm³" },
      finalAnswer: "$1540\\ \\mathrm{cm}^3$",
      steps: [
        s(
          "$V=\\frac{22}{7}\\times7\\times7\\times10$",
          "Use $V=\\pi r^2h$.",
          "M1",
        ),
        s("$V=1540$", "Calculate.", "A1"),
      ],
    }),
    vq({
      key: "v8-sa-4",
      difficulty: "advanced",
      prompt:
        "Find the total surface area of the closed cylinder. Use $\\pi=\\frac{22}{7}$.",
      diagram: cylinderSolid("r = 7 cm", "h = 3 cm"),
      answer: { type: "numeric", value: 440, unit: "cm²" },
      finalAnswer: "$440\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "$2\\pi r^2=2\\times\\frac{22}{7}\\times49=308$",
          "Area of the two circular ends.",
          "M1",
        ),
        s(
          "$2\\pi rh=2\\times\\frac{22}{7}\\times7\\times3=132$",
          "Area of the curved surface.",
          "M1",
        ),
        s("$308+132=440$", "Add.", "A1"),
      ],
    }),
  ],
});

const graphBase = {
  type: "graph" as const,
  xRange: [-6, 6],
  yRange: [-6, 6],
  step: 1,
};

const gradientPoints: Diagram = {
  ...graphBase,
  xRange: [-2, 6],
  yRange: [-2, 6],
  functions: [{ coeffs: [2, -1], domain: [-0.5, 3.5] }],
  points: [
    { x: 1, y: 1, label: "A (1, 1)" },
    { x: 3, y: 5, label: "B (3, 5)" },
  ],
};

const lineGraphs = makeConcept({
  slug: "straight-line-graphs-gradient-and-intercepts",
  title: "Straight-line graphs, gradient and intercepts",
  summary:
    "Read the gradient, intercepts and equation of a straight line from its graph.",
  lesson: {
    objectives: [
      "Read the y-intercept from a graph",
      "Find the gradient from two points",
      "Write the equation $y=mx+c$ from a graph",
      "Find where a line crosses the x-axis",
    ],
    explanation: [
      "A straight line has an equation $y=mx+c$. The number $m$ is the gradient (steepness) and $c$ is the y-intercept, where the line crosses the y-axis.",
      "Gradient $=\\frac{\\text{change in } y}{\\text{change in } x}$ between any two points. A line going up to the right has a positive gradient; one going down has a negative gradient.",
      "The line crosses the x-axis where $y=0$. Put $y=0$ in the equation and solve for $x$.",
    ],
    keyFacts: [
      { title: "Equation", statement: "$y=mx+c$." },
      { title: "Gradient", statement: "$m=\\frac{y_2-y_1}{x_2-x_1}$." },
      { title: "x-intercept", statement: "Put $y=0$ and solve." },
    ],
    workedExample: {
      problem: "Find the gradient of the line through A and B.",
      diagram: gradientPoints,
      steps: [
        "Change in $y$: $5-1=4$.",
        "Change in $x$: $3-1=2$.",
        "Gradient $=\\frac{4}{2}=2$.",
      ],
      answer: "2",
    },
    commonMistakes: [
      "Dividing change in $x$ by change in $y$",
      "Ignoring the negative sign for a downward line",
      "Reading the x-intercept as the y-intercept",
    ],
    realLifeLink:
      "Straight-line graphs describe taxi fares, phone bundles and savings that grow at a steady rate.",
    diagrams: [
      {
        ...graphBase,
        xRange: [-2, 6],
        yRange: [-2, 8],
        functions: [{ coeffs: [1, 2], domain: [-2, 6], label: "y = x + 2" }],
      },
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Straight line",
      statement: "$y=mx+c$ with gradient $m$ and y-intercept $c$.",
    },
    {
      kind: "formula",
      title: "Gradient",
      statement: "$m=\\frac{y_2-y_1}{x_2-x_1}$.",
    },
  ],
  questions: [
    vq({
      key: "v8-line-1",
      difficulty: "foundation",
      prompt: "Where does the line $y=2x+1$ cross the y-axis?",
      diagram: {
        ...graphBase,
        xRange: [-3, 3],
        yRange: [-3, 6],
        functions: [{ coeffs: [2, 1], domain: [-2, 2.5], label: "y = 2x + 1" }],
      },
      answer: {
        type: "mcq",
        options: ["1", "2", "-1", "0.5"],
        correctIndex: 0,
      },
      finalAnswer: "$y=1$",
      steps: [
        s(
          "$c=1$ in $y=2x+1$, and the graph crosses the y-axis at 1",
          "The y-intercept is the constant term.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v8-line-2",
      difficulty: "standard",
      prompt: "Find the gradient of the line through A and B.",
      diagram: gradientPoints,
      answer: { type: "numeric", value: 2 },
      finalAnswer: "2",
      steps: [
        s(
          "Rise $=5-1=4$, run $=3-1=2$",
          "Read the changes from the coordinates.",
          "M1",
        ),
        s("$\\frac{4}{2}=2$", "Divide rise by run.", "A1"),
      ],
    }),
    vq({
      key: "v8-line-3",
      difficulty: "standard",
      prompt:
        "The graph shows a straight line through $(0, 3)$ and $(4, 1)$. Which is its equation?",
      diagram: {
        ...graphBase,
        xRange: [-2, 6],
        yRange: [-2, 6],
        functions: [{ coeffs: [-0.5, 3], domain: [-1, 6] }],
        points: [
          { x: 0, y: 3, label: "(0, 3)" },
          { x: 4, y: 1, label: "(4, 1)" },
        ],
      },
      answer: {
        type: "mcq",
        options: ["y = -x/2 + 3", "y = x/2 + 3", "y = -2x + 3", "y = 3x - 1/2"],
        correctIndex: 0,
      },
      finalAnswer: "$y=-\\frac{1}{2}x+3$",
      steps: [
        s(
          "$c=3$",
          "The y-intercept is where the line crosses the y-axis.",
          "B1",
        ),
        s(
          "$m=\\frac{1-3}{4-0}=-\\frac{1}{2}$",
          "The line goes downwards, so the gradient is negative.",
          "M1 A1",
        ),
      ],
    }),
    vq({
      key: "v8-line-4",
      difficulty: "advanced",
      prompt:
        "The graph shows $y=2x-4$. Find the value of $x$ where the line crosses the x-axis.",
      diagram: {
        ...graphBase,
        functions: [{ coeffs: [2, -4], domain: [-1, 5], label: "y = 2x − 4" }],
      },
      answer: { type: "numeric", value: 2 },
      finalAnswer: "$x=2$",
      steps: [
        s("$2x-4=0$", "On the x-axis, $y=0$.", "M1"),
        s("$2x=4$, so $x=2$", "Solve for $x$.", "A1"),
      ],
      solution: {
        ...graphBase,
        functions: [{ coeffs: [2, -4], domain: [-1, 5], label: "y = 2x − 4" }],
        points: [{ x: 2, y: 0, label: "(2, 0)" }],
      },
    }),
  ],
});

const solidFaces = makeConcept({
  slug: "faces-edges-and-vertices-of-solids",
  title: "Faces, edges and vertices of solids",
  summary:
    "Count faces, edges and vertices of common solids and check them with Euler's formula.",
  lesson: {
    objectives: [
      "Define faces, edges and vertices",
      "Count them for cubes, prisms and pyramids",
      "Use $F+V-E=2$",
    ],
    explanation: [
      "A face is a flat surface of a solid. An edge is where two faces meet. A vertex (plural vertices) is a corner where edges meet.",
      "A cube has 6 faces, 12 edges and 8 vertices. A triangular prism has 5 faces, 9 edges and 6 vertices. A square-based pyramid has 5 faces, 8 edges and 5 vertices.",
      "For solids with flat faces, Euler's formula says $F+V-E=2$, where $F$ is faces, $V$ is vertices and $E$ is edges.",
    ],
    keyFacts: [
      { title: "Cube", statement: "6 faces, 12 edges, 8 vertices." },
      { title: "Euler's formula", statement: "$F+V-E=2$." },
    ],
    workedExample: {
      problem: "How many vertices does the square-based pyramid have?",
      diagram: { type: "solid", shape: "pyramid" },
      steps: [
        "The square base has 4 corners.",
        "The top point is 1 more.",
        "$4+1=5$.",
      ],
      answer: "5 vertices",
    },
    commonMistakes: [
      "Counting hidden edges as missing",
      "Mixing up edges and vertices",
      "Forgetting the base when counting faces",
    ],
    realLifeLink:
      "Boxes, tents and roofs are solids; knowing their faces helps in making them from cardboard or sheets.",
    diagrams: [
      {
        type: "solid",
        shape: "triangularPrism",
        caption:
          "A triangular prism: 2 triangular faces and 3 rectangular faces.",
      },
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Euler's formula",
      statement: "$F+V-E=2$ for solids with flat faces.",
    },
    {
      kind: "definition",
      title: "Vertex",
      statement: "A corner where edges meet.",
    },
  ],
  questions: [
    vq({
      key: "v8-face-1",
      difficulty: "foundation",
      prompt: "How many faces does a cube have?",
      diagram: { type: "solid", shape: "cube" },
      answer: { type: "numeric", value: 6 },
      finalAnswer: "6",
      steps: [
        s("Top, bottom and four sides", "Count each flat surface.", "B1"),
      ],
    }),
    vq({
      key: "v8-face-2",
      difficulty: "standard",
      prompt: "How many rectangular faces does the triangular prism have?",
      diagram: { type: "solid", shape: "triangularPrism" },
      answer: { type: "numeric", value: 3 },
      finalAnswer: "3",
      steps: [
        s(
          "One rectangle for each side of the triangle",
          "The triangle has 3 sides.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v8-face-3",
      difficulty: "standard",
      prompt: "How many edges does the square-based pyramid have?",
      diagram: { type: "solid", shape: "pyramid" },
      answer: { type: "numeric", value: 8 },
      finalAnswer: "8",
      steps: [
        s("4 edges around the base", "The base is a square.", "B1"),
        s("4 sloping edges to the top: $4+4=8$", "One from each corner.", "B1"),
      ],
    }),
    vq({
      key: "v8-face-4",
      difficulty: "advanced",
      prompt:
        "The triangular prism has 5 faces and 6 vertices. Use $F+V-E=2$ to find the number of edges.",
      diagram: { type: "solid", shape: "triangularPrism" },
      answer: { type: "numeric", value: 9 },
      finalAnswer: "9",
      steps: [
        s("$5+6-E=2$", "Substitute into Euler's formula.", "M1"),
        s("$11-E=2$, so $E=9$", "Solve for $E$.", "A1"),
      ],
    }),
  ],
});

const sportsPie: Diagram = {
  type: "pieChart",
  slices: [
    { label: "Walk", value: 150 },
    { label: "Bus", value: 120 },
    { label: "Bicycle", value: 60 },
    { label: "Other", value: 30 },
  ],
  showAngles: true,
};

const salesLine: Diagram = {
  type: "lineGraph",
  categories: ["Jan", "Feb", "Mar", "Apr", "May"],
  values: [20, 30, 25, 40, 50],
  yStep: 10,
  xLabel: "Month",
  yLabel: "Sales (KSh thousands)",
};

const dataPresentation = makeConcept({
  slug: "pie-charts-and-line-graphs-from-data",
  title: "Pie charts and line graphs",
  summary:
    "Read pie chart angles and line graph values to answer questions about data.",
  lesson: {
    objectives: [
      "Find the number in a pie chart sector",
      "Read values from a line graph",
      "Find change and percentage change",
    ],
    explanation: [
      "In a pie chart the full circle of $360^\\circ$ stands for the total. A sector with angle $\\theta$ holds $\\frac{\\theta}{360}$ of the total.",
      "A line graph joins points to show how a value changes over time. Read each point against the vertical scale, and look at how steeply the line rises or falls to see big changes.",
      "Change $=$ new value $-$ old value. Percentage change $=\\frac{\\text{change}}{\\text{old value}}\\times100\\%$.",
    ],
    keyFacts: [
      {
        title: "Sector",
        statement: "Number $=\\frac{\\theta}{360}\\times\\text{total}$.",
      },
      {
        title: "Percentage change",
        statement: "$\\frac{\\text{change}}{\\text{original}}\\times100\\%$.",
      },
    ],
    workedExample: {
      problem:
        "The line graph shows monthly sales. By how much did sales rise from March to April?",
      diagram: salesLine,
      steps: ["March: 25. April: 40.", "$40-25=15$."],
      answer: "KSh 15 000",
    },
    commonMistakes: [
      "Reading the scale in steps of 1 when it is in 10s",
      "Dividing by the new value instead of the old value for percentage change",
      "Forgetting that pie chart angles add to $360^\\circ$",
    ],
    realLifeLink:
      "Shops track sales with line graphs, and school surveys use pie charts to show how learners travel.",
    diagrams: [sportsPie],
  },
  principles: [
    {
      kind: "formula",
      title: "Sector amount",
      statement: "Amount $=\\frac{\\theta}{360}\\times\\text{total}$.",
    },
    {
      kind: "formula",
      title: "Percentage change",
      statement: "$\\frac{\\text{new}-\\text{old}}{\\text{old}}\\times100\\%$.",
    },
  ],
  questions: [
    vq({
      key: "v8-data-1",
      difficulty: "foundation",
      prompt:
        "The line graph shows monthly sales in thousands of shillings. What were the sales in April?",
      diagram: salesLine,
      answer: {
        type: "mcq",
        options: ["KSh 40 000", "KSh 25 000", "KSh 30 000", "KSh 50 000"],
        correctIndex: 0,
      },
      finalAnswer: "KSh 40 000",
      steps: [
        s(
          "The April point is at 40 on the scale",
          "Read across to the vertical axis.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v8-data-2",
      difficulty: "standard",
      prompt:
        "In the pie chart, 240 learners were asked how they travel to school. How many walk?",
      diagram: sportsPie,
      answer: { type: "numeric", value: 100, unit: "learners" },
      finalAnswer: "100 learners",
      steps: [
        s("Walk angle $=150^\\circ$", "Read it from the chart.", "B1"),
        s(
          "$\\frac{150}{360}\\times240=100$",
          "Find that share of the total.",
          "M1 A1",
        ),
      ],
    }),
    vq({
      key: "v8-data-3",
      difficulty: "standard",
      prompt:
        "Using the same pie chart, how many more learners come by bus than by bicycle, out of 240 learners?",
      diagram: sportsPie,
      answer: { type: "numeric", value: 40, unit: "learners" },
      finalAnswer: "40 learners",
      steps: [
        s(
          "Bus $=\\frac{120}{360}\\times240=80$",
          "Number who take the bus.",
          "M1",
        ),
        s("Bicycle $=\\frac{60}{360}\\times240=40$", "Number who cycle.", "M1"),
        s("$80-40=40$", "Find the difference.", "A1"),
      ],
    }),
    vq({
      key: "v8-data-4",
      difficulty: "advanced",
      prompt: "Find the percentage increase in sales from March to May.",
      diagram: salesLine,
      answer: { type: "numeric", value: 100, unit: "%" },
      finalAnswer: "100%",
      steps: [
        s("March $=25$, May $=50$", "Read the points.", "B1"),
        s("Increase $=50-25=25$", "Find the change.", "M1"),
        s(
          "$\\frac{25}{25}\\times100=100\\%$",
          "Divide by the original value.",
          "A1",
        ),
      ],
    }),
  ],
});

/** Grade 8 visual practice: circles, solids, straight-line graphs and charts. */
export const visual8: GradeExtras = {
  measurements: {
    concepts: {
      circles: [circles],
      volume: [solids],
    },
  },
  geometry: {
    concepts: {
      "coordinates-and-graphs": [lineGraphs],
      "common-solids": [solidFaces],
    },
  },
  "data-handling-and-probability": {
    concepts: { "data-presentation": [dataPresentation] },
  },
};
