import type { Diagram, GraphDiagram } from "../../schema/diagram.ts";
import type { GradeExtras } from "../types.ts";
import { hp, makeConcept, s, vq } from "./_helpers.ts";

const DEG = Math.PI / 180;
const round3 = (n: number) => Math.round(n * 1000) / 1000;

/** Right triangle with the right angle at the bottom-left; legs drawn to scale. */
function rightTriangle(
  base: number,
  height: number,
  baseLabel: string,
  heightLabel: string,
  hypLabel: string,
): Diagram {
  return {
    type: "geometry",
    points: [hp("A", 0, 0), hp("B", base, 0), hp("C", 0, height)],
    polygons: [{ points: ["A", "B", "C"] }],
    segments: [
      { from: "A", to: "B", label: baseLabel },
      { from: "A", to: "C", label: heightLabel },
      { from: "B", to: "C", label: hypLabel },
    ],
    angles: [{ vertex: "A", from: "B", to: "C", right: true }],
  };
}

const pythagoras = makeConcept({
  slug: "pythagoras-with-right-triangle-diagrams",
  title: "Pythagoras in right-angled triangles",
  summary:
    "Find the hypotenuse or a shorter side of a right-angled triangle from a labelled diagram.",
  lesson: {
    objectives: [
      "Pick out the hypotenuse in a right-angled triangle",
      "Find a missing hypotenuse",
      "Find a missing shorter side",
      "Use the theorem in simple real-life situations",
    ],
    explanation: [
      "In a right-angled triangle the longest side, opposite the right angle, is called the hypotenuse. The small square mark shows the right angle.",
      "Pythagoras' theorem says that the square on the hypotenuse equals the sum of the squares on the other two sides: $c^2=a^2+b^2$.",
      "To find the hypotenuse, add the squares of the two shorter sides and take the square root. To find a shorter side, subtract the square of the known shorter side from the square of the hypotenuse, then take the square root.",
    ],
    keyFacts: [
      {
        title: "Theorem",
        statement: "$c^2=a^2+b^2$, where $c$ is the hypotenuse.",
      },
      {
        title: "Missing hypotenuse",
        statement: "Add the squares, then take the square root.",
      },
      {
        title: "Missing short side",
        statement: "Subtract the squares, then take the square root.",
      },
    ],
    workedExample: {
      problem:
        "The two shorter sides of a right-angled triangle are 3 cm and 4 cm. Find the hypotenuse.",
      diagram: rightTriangle(4, 3, "4 cm", "3 cm", "c"),
      steps: ["$c^2=3^2+4^2=9+16=25$.", "$c=\\sqrt{25}=5$."],
      answer: "5 cm",
    },
    commonMistakes: [
      "Subtracting when finding the hypotenuse",
      "Adding when finding a shorter side",
      "Forgetting to take the square root at the end",
      "Treating a shorter side as the hypotenuse",
    ],
    realLifeLink:
      "Carpenters and builders use the 3-4-5 triangle to check that corners are square, and ladders leaning on walls form right-angled triangles.",
    diagrams: [rightTriangle(12, 5, "12 cm", "5 cm", "13 cm")],
  },
  principles: [
    {
      kind: "law",
      title: "Pythagoras' theorem",
      statement:
        "In a right-angled triangle, $c^2=a^2+b^2$ where $c$ is the hypotenuse.",
    },
    {
      kind: "definition",
      title: "Hypotenuse",
      statement: "The longest side, opposite the right angle.",
    },
  ],
  questions: [
    vq({
      key: "v7-pyth-1",
      difficulty: "foundation",
      prompt: "Find the length of the hypotenuse of the triangle.",
      diagram: rightTriangle(8, 6, "8 cm", "6 cm", "?"),
      answer: {
        type: "mcq",
        options: ["10 cm", "14 cm", "48 cm", "7 cm"],
        correctIndex: 0,
      },
      finalAnswer: "10 cm",
      steps: [
        s(
          "$8^2+6^2=64+36=100$",
          "Add the squares of the two shorter sides.",
          "M1",
        ),
        s("$\\sqrt{100}=10$", "Take the square root.", "A1"),
      ],
      notes: ["14 cm comes from adding the sides instead of the squares."],
    }),
    vq({
      key: "v7-pyth-2",
      difficulty: "standard",
      prompt: "Find the length $x$ of the missing side.",
      diagram: rightTriangle(12, 5, "x", "5 cm", "13 cm"),
      answer: { type: "numeric", value: 12, unit: "cm" },
      finalAnswer: "12 cm",
      steps: [
        s("$x^2=13^2-5^2$", "The hypotenuse is 13 cm, so subtract.", "M1"),
        s("$x^2=169-25=144$", "Work out the squares.", "A1"),
        s("$x=12$", "Take the square root.", "A1"),
      ],
    }),
    vq({
      key: "v7-pyth-3",
      difficulty: "standard",
      prompt:
        "A ladder 2.5 m long leans against a vertical wall. Its foot is 1.5 m from the wall. How high up the wall does the ladder reach?",
      diagram: rightTriangle(1.5, 2, "1.5 m", "h", "2.5 m"),
      answer: { type: "numeric", value: 2, unit: "m" },
      finalAnswer: "2 m",
      steps: [
        s("$h^2=2.5^2-1.5^2$", "The ladder is the hypotenuse.", "M1"),
        s("$h^2=6.25-2.25=4$", "Work out the squares.", "A1"),
        s("$h=2$", "Take the square root.", "A1"),
      ],
    }),
    vq({
      key: "v7-pyth-4",
      difficulty: "advanced",
      prompt:
        "A right-angled triangular plot has shorter sides 9 m and 12 m. Find the length of fencing needed to go all the way round it.",
      diagram: rightTriangle(12, 9, "12 m", "9 m", "?"),
      answer: { type: "numeric", value: 36, unit: "m" },
      finalAnswer: "36 m",
      steps: [
        s("$?^2=9^2+12^2=81+144=225$", "Find the hypotenuse first.", "M1"),
        s("$?=15$", "Take the square root.", "A1"),
        s("$9+12+15=36$", "Perimeter is the sum of all three sides.", "B1"),
      ],
      solution: rightTriangle(12, 9, "12 m", "9 m", "15 m"),
    }),
  ],
});

type Quad = "NE" | "NW" | "SW" | "SE";
type Mark = readonly ["P" | "Q", Quad, string];

/** Two parallel lines cut by a transversal at `theta` degrees; marks label the angles. */
function parallelScene(theta: number, marks: Mark[]): Diagram {
  const dx = 4 / Math.tan(theta * DEG);
  const ux = Math.cos(theta * DEG);
  const uy = Math.sin(theta * DEG);
  const arms = (v: "P" | "Q", quad: Quad): [string, string] => {
    const east = v === "P" ? "B" : "D";
    const west = v === "P" ? "A" : "C";
    const up = v === "P" ? "Q" : "U";
    const down = v === "P" ? "T" : "P";
    if (quad === "NE") return [east, up];
    if (quad === "NW") return [west, up];
    if (quad === "SW") return [west, down];
    return [east, down];
  };
  return {
    type: "geometry",
    points: [
      hp("A", 0, 0),
      hp("B", 10, 0),
      hp("C", 0, 4),
      hp("D", 10, 4),
      hp("P", 4, 0),
      hp("Q", round3(4 + dx), 4),
      hp("T", round3(4 - 1.5 * ux), round3(-1.5 * uy)),
      hp("U", round3(4 + dx + 1.5 * ux), round3(4 + 1.5 * uy)),
    ],
    segments: [
      { from: "A", to: "B", parallel: 1 },
      { from: "C", to: "D", parallel: 1 },
      { from: "T", to: "U" },
    ],
    angles: marks.map(([vertex, quad, label]) => {
      const [from, to] = arms(vertex, quad);
      return { vertex, from, to, label };
    }),
  };
}

const parallelLines = makeConcept({
  slug: "angles-on-parallel-lines-in-diagrams",
  title: "Angles on parallel lines",
  summary:
    "Use corresponding, alternate and co-interior angles to find missing angles on parallel lines.",
  lesson: {
    objectives: [
      "Spot corresponding, alternate and co-interior angles",
      "State which pairs are equal and which add to $180^\\circ$",
      "Find missing angles and solve for $x$",
    ],
    explanation: [
      "A transversal is a line that cuts across two parallel lines. The arrows on the lines show that they are parallel.",
      "Corresponding angles are in the same position at each crossing (an F shape) and are equal. Alternate angles are on opposite sides of the transversal between the parallel lines (a Z shape) and are equal.",
      "Co-interior angles are on the same side of the transversal between the parallel lines (a C or U shape). They add up to $180^\\circ$.",
    ],
    keyFacts: [
      { title: "Corresponding", statement: "F shape: equal angles." },
      { title: "Alternate", statement: "Z shape: equal angles." },
      { title: "Co-interior", statement: "C shape: add up to $180^\\circ$." },
    ],
    workedExample: {
      problem: "Find the angle $x$. Give a reason.",
      diagram: parallelScene(65, [
        ["P", "NE", "65°"],
        ["Q", "NE", "x"],
      ]),
      steps: [
        "The two angles are in the same position at each crossing, so they are corresponding angles.",
        "Corresponding angles are equal, so $x=65^\\circ$.",
      ],
      answer: "$x=65^\\circ$ (corresponding angles)",
    },
    commonMistakes: [
      "Saying co-interior angles are equal",
      "Mixing up alternate and corresponding angles",
      "Using these rules when the lines are not parallel",
    ],
    realLifeLink:
      "Railway tracks, road markings and window frames use parallel lines, and the angles where a path crosses them follow these rules.",
    diagrams: [
      parallelScene(70, [
        ["P", "NE", "70°"],
        ["Q", "SW", "70°"],
      ]),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Corresponding angles",
      statement: "Corresponding angles on parallel lines are equal.",
    },
    {
      kind: "property",
      title: "Alternate angles",
      statement: "Alternate angles on parallel lines are equal.",
    },
    {
      kind: "property",
      title: "Co-interior angles",
      statement: "Co-interior angles on parallel lines add up to $180^\\circ$.",
    },
  ],
  questions: [
    vq({
      key: "v7-par-1",
      difficulty: "foundation",
      prompt: "The two horizontal lines are parallel. Find the angle $x$.",
      diagram: parallelScene(65, [
        ["P", "NE", "65°"],
        ["Q", "NE", "x"],
      ]),
      answer: {
        type: "mcq",
        options: ["65°", "115°", "25°", "180°"],
        correctIndex: 0,
      },
      finalAnswer: "$x=65^\\circ$",
      steps: [s("$x=65^\\circ$", "Corresponding angles are equal.", "B1")],
    }),
    vq({
      key: "v7-par-2",
      difficulty: "standard",
      prompt: "The two horizontal lines are parallel. Find the angle $x$.",
      diagram: parallelScene(65, [
        ["P", "NE", "65°"],
        ["Q", "SE", "x"],
      ]),
      answer: { type: "numeric", value: 115, unit: "°" },
      finalAnswer: "$x=115^\\circ$",
      steps: [
        s(
          "The angles are co-interior",
          "They are between the parallel lines on the same side.",
          "M1",
        ),
        s(
          "$x=180^\\circ-65^\\circ=115^\\circ$",
          "Co-interior angles add up to $180^\\circ$.",
          "A1",
        ),
      ],
      notes: ["Writing 65° treats co-interior angles as equal."],
    }),
    vq({
      key: "v7-par-3",
      difficulty: "standard",
      prompt: "The two horizontal lines are parallel. Find the angle $x$.",
      diagram: parallelScene(57, [
        ["P", "NW", "123°"],
        ["Q", "SW", "x"],
      ]),
      answer: { type: "numeric", value: 57, unit: "°" },
      finalAnswer: "$x=57^\\circ$",
      steps: [
        s(
          "The angles are co-interior",
          "Same side of the transversal, between the parallel lines.",
          "M1",
        ),
        s(
          "$x=180^\\circ-123^\\circ=57^\\circ$",
          "They add up to $180^\\circ$.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "v7-par-4",
      difficulty: "advanced",
      prompt:
        "The two horizontal lines are parallel. The angles are $(2x+20)^\\circ$ and $(x+70)^\\circ$. Find the value of $x$.",
      diagram: parallelScene(80, [
        ["P", "NE", "(2x + 20)°"],
        ["Q", "SE", "(x + 70)°"],
      ]),
      answer: { type: "numeric", value: 30 },
      finalAnswer: "$x=30$",
      steps: [
        s(
          "$(2x+20)+(x+70)=180$",
          "The angles are co-interior, so they add up to $180^\\circ$.",
          "M1",
        ),
        s("$3x+90=180$", "Collect like terms.", "M1"),
        s("$x=30$", "Solve for $x$.", "A1"),
      ],
      solution: parallelScene(80, [
        ["P", "NE", "80°"],
        ["Q", "SE", "100°"],
      ]),
    }),
  ],
});

/** Trapezium with parallel sides along the bottom and top and a dashed height. */
function trapezium(
  bottom: number,
  top: number,
  height: number,
  offset: number,
  labels: [string, string, string],
): Diagram {
  return {
    type: "geometry",
    points: [
      hp("A", 0, 0),
      hp("B", bottom, 0),
      hp("C", offset + top, height),
      hp("D", offset, height),
      hp("F", offset, 0),
    ],
    polygons: [{ points: ["A", "B", "C", "D"] }],
    segments: [
      { from: "A", to: "B", label: labels[0] },
      { from: "D", to: "C", label: labels[1] },
      { from: "D", to: "F", label: labels[2], dashed: true },
    ],
    angles: [{ vertex: "F", from: "B", to: "D", right: true }],
  };
}

const lShape = (labels: [string, string, string, string]): Diagram => ({
  type: "geometry",
  points: [
    hp("A", 0, 0),
    hp("B", 10, 0),
    hp("C", 10, 4),
    hp("D", 4, 4),
    hp("E", 4, 8),
    hp("F", 0, 8),
  ],
  polygons: [{ points: ["A", "B", "C", "D", "E", "F"] }],
  segments: [
    { from: "A", to: "B", label: labels[0] },
    { from: "B", to: "C", label: labels[1] },
    { from: "A", to: "F", label: labels[2] },
    { from: "F", to: "E", label: labels[3] },
  ],
});

const rhombus: Diagram = {
  type: "geometry",
  points: [
    hp("A", -5, 0),
    hp("B", 0, 4),
    hp("C", 5, 0),
    hp("D", 0, -4),
    hp("O", 0, 0),
  ],
  polygons: [{ points: ["A", "B", "C", "D"] }],
  segments: [
    { from: "A", to: "C", label: "10 cm", dashed: true, labelSide: "left" },
    { from: "B", to: "D", label: "8 cm", dashed: true, labelSide: "left" },
  ],
  angles: [{ vertex: "O", from: "C", to: "B", right: true }],
};

const areas = makeConcept({
  slug: "area-of-trapeziums-rhombuses-and-composite-shapes",
  title: "Areas of trapeziums, rhombuses and composite shapes",
  summary:
    "Use diagrams to find areas of trapeziums, rhombuses and shapes made from rectangles.",
  lesson: {
    objectives: [
      "Find the area of a trapezium from its parallel sides and height",
      "Find the area of a rhombus from its diagonals",
      "Split a composite shape into simple parts",
    ],
    explanation: [
      "A trapezium has one pair of parallel sides. Its area is half the sum of the parallel sides multiplied by the perpendicular height: $A=\\frac{1}{2}(a+b)h$. The height is drawn as a dashed line at a right angle to the parallel sides.",
      "A rhombus has four equal sides and diagonals that cross at right angles. Its area is half the product of the diagonals: $A=\\frac{1}{2}d_1d_2$.",
      "For a composite shape, split it into rectangles or triangles, find each area, then add (or subtract a missing piece from a bigger rectangle).",
    ],
    keyFacts: [
      {
        title: "Trapezium",
        statement: "$A=\\frac{1}{2}(a+b)h$ with $h$ the perpendicular height.",
      },
      { title: "Rhombus", statement: "$A=\\frac{1}{2}d_1d_2$." },
      {
        title: "Composite shapes",
        statement: "Split into simple shapes and add the areas.",
      },
    ],
    workedExample: {
      problem: "Find the area of the trapezium.",
      diagram: trapezium(10, 6, 4, 2, ["10 cm", "6 cm", "4 cm"]),
      steps: [
        "$A=\\frac{1}{2}(10+6)\\times4$.",
        "$A=\\frac{1}{2}\\times16\\times4=32$.",
      ],
      answer: "$32\\ \\mathrm{cm}^2$",
    },
    commonMistakes: [
      "Using the slanted side instead of the perpendicular height",
      "Forgetting the half in the formulas",
      "Giving area in cm instead of $\\mathrm{cm}^2$",
    ],
    realLifeLink:
      "Roof panels, plots of land and kite shapes are trapeziums, rhombuses or combinations of rectangles.",
    diagrams: [rhombus],
  },
  principles: [
    {
      kind: "formula",
      title: "Trapezium",
      statement: "$A=\\frac{1}{2}(a+b)h$.",
    },
    { kind: "formula", title: "Rhombus", statement: "$A=\\frac{1}{2}d_1d_2$." },
  ],
  questions: [
    vq({
      key: "v7-area-1",
      difficulty: "foundation",
      prompt: "Find the area of the trapezium.",
      diagram: trapezium(8, 4, 5, 2, ["8 cm", "4 cm", "5 cm"]),
      answer: {
        type: "mcq",
        options: ["30 cm²", "60 cm²", "40 cm²", "17 cm²"],
        correctIndex: 0,
      },
      finalAnswer: "$30\\ \\mathrm{cm}^2$",
      steps: [
        s("$A=\\frac{1}{2}(8+4)\\times5$", "Use the trapezium formula.", "M1"),
        s("$=\\frac{1}{2}\\times12\\times5=30$", "Calculate.", "A1"),
      ],
      notes: ["60 cm² forgets to multiply by one half."],
    }),
    vq({
      key: "v7-area-2",
      difficulty: "standard",
      prompt: "The diagonals of a rhombus are 10 cm and 8 cm. Find its area.",
      diagram: rhombus,
      answer: { type: "numeric", value: 40, unit: "cm²" },
      finalAnswer: "$40\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "$A=\\frac{1}{2}\\times10\\times8$",
          "Use half the product of the diagonals.",
          "M1",
        ),
        s("$A=40$", "Calculate.", "A1"),
      ],
    }),
    vq({
      key: "v7-area-3",
      difficulty: "standard",
      prompt: "The L-shaped floor has right-angled corners. Find its area.",
      diagram: lShape(["10 m", "4 m", "8 m", "4 m"]),
      answer: { type: "numeric", value: 56, unit: "m²" },
      finalAnswer: "$56\\ \\mathrm{m}^2$",
      steps: [
        s(
          "Bottom rectangle: $10\\times4=40$",
          "Split the shape into two rectangles.",
          "M1",
        ),
        s(
          "Top rectangle: $4\\times4=16$",
          "The upper part is 4 m wide and 4 m tall.",
          "M1",
        ),
        s("$40+16=56$", "Add the areas.", "A1"),
      ],
    }),
    vq({
      key: "v7-area-4",
      difficulty: "advanced",
      prompt:
        "A trapezium-shaped plot has parallel sides 14 m and $x$ m, and a perpendicular height of 8 m. Its area is $100\\ \\mathrm{m}^2$. Find $x$.",
      diagram: trapezium(14, 11, 8, 1.5, ["14 m", "x", "8 m"]),
      answer: { type: "numeric", value: 11, unit: "m" },
      finalAnswer: "$x=11$ m",
      steps: [
        s(
          "$\\frac{1}{2}(14+x)\\times8=100$",
          "Substitute into the area formula.",
          "M1",
        ),
        s("$4(14+x)=100$, so $14+x=25$", "Simplify and divide by 4.", "M1"),
        s("$x=11$", "Subtract 14.", "A1"),
      ],
      solution: trapezium(14, 11, 8, 1.5, ["14 m", "11 m", "8 m"]),
    }),
  ],
});

const matatuJourney: GraphDiagram = {
  type: "graph",
  xRange: [0, 30],
  yRange: [0, 20],
  step: 5,
  xLabel: "Time (min)",
  yLabel: "Distance (km)",
  lines: [
    { from: [0, 0], to: [10, 5] },
    { from: [10, 5], to: [15, 5] },
    { from: [15, 5], to: [30, 20] },
  ],
};

const distanceTime = makeConcept({
  slug: "reading-distance-time-graphs",
  title: "Reading distance-time graphs",
  summary:
    "Read distances and times from a journey graph, spot stops and work out speeds.",
  lesson: {
    objectives: [
      "Read distance and time from a distance-time graph",
      "Recognise a stop as a flat line",
      "Find speed from the steepness of a line",
    ],
    explanation: [
      "A distance-time graph shows how far something is from its start as time passes. Time is on the horizontal axis and distance is on the vertical axis.",
      "A sloping line means the object is moving. The steeper the line, the faster it moves. A flat (horizontal) line means the distance is not changing, so the object has stopped.",
      "To find speed on a straight section, divide the change in distance by the change in time: speed $=\\frac{\\text{distance}}{\\text{time}}$.",
    ],
    keyFacts: [
      { title: "Flat line", statement: "The object is not moving." },
      { title: "Steeper line", statement: "A faster speed." },
      { title: "Speed", statement: "Speed $=$ distance $\\div$ time." },
    ],
    workedExample: {
      problem:
        "The graph shows a matatu journey. Find its speed in the first 10 minutes, in km per minute and km per hour.",
      diagram: matatuJourney,
      steps: [
        "In the first 10 minutes it travels 5 km.",
        "Speed $=5\\div10=0.5$ km per minute.",
        "$0.5\\times60=30$ km per hour.",
      ],
      answer: "0.5 km/min, which is 30 km/h",
    },
    commonMistakes: [
      "Reading a flat line as moving at a constant speed",
      "Using the distance at the end instead of the change in distance",
      "Forgetting to convert minutes to hours",
    ],
    realLifeLink:
      "Journey graphs help bus companies and runners see when they stopped and how fast they travelled.",
  },
  principles: [
    {
      kind: "principle",
      title: "Gradient is speed",
      statement:
        "On a distance-time graph, a steeper line means a higher speed.",
    },
    {
      kind: "formula",
      title: "Speed",
      statement: "Speed $=\\frac{\\text{distance}}{\\text{time}}$.",
    },
  ],
  questions: [
    vq({
      key: "v7-dt-1",
      difficulty: "foundation",
      prompt:
        "The graph shows a matatu journey. How far had the matatu travelled after 10 minutes?",
      diagram: matatuJourney,
      answer: { type: "numeric", value: 5, unit: "km" },
      finalAnswer: "5 km",
      steps: [
        s(
          "Read up from 10 min to the line, then across",
          "Each square on the vertical axis is 5 km.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v7-dt-2",
      difficulty: "standard",
      prompt: "For how many minutes did the matatu stop?",
      diagram: matatuJourney,
      answer: { type: "numeric", value: 5, unit: "minutes" },
      finalAnswer: "5 minutes",
      steps: [
        s(
          "The flat part runs from 10 to 15 minutes",
          "A horizontal line means it has stopped.",
          "M1",
        ),
        s("$15-10=5$", "Find the time difference.", "A1"),
      ],
    }),
    vq({
      key: "v7-dt-3",
      difficulty: "standard",
      prompt:
        "Find the speed of the matatu in the last 15 minutes, in km per hour.",
      diagram: matatuJourney,
      answer: { type: "numeric", value: 60, unit: "km/h" },
      finalAnswer: "60 km/h",
      steps: [
        s(
          "Distance $=20-5=15$ km, time $=30-15=15$ min",
          "Read the start and end of the last section.",
          "M1",
        ),
        s("$15\\div15=1$ km per minute", "Divide distance by time.", "M1"),
        s("$1\\times60=60$ km/h", "Convert to km per hour.", "A1"),
      ],
    }),
    vq({
      key: "v7-dt-4",
      difficulty: "advanced",
      prompt:
        "Find the average speed of the matatu for the whole 30-minute journey, in km per hour.",
      diagram: matatuJourney,
      answer: { type: "numeric", value: 40, unit: "km/h" },
      finalAnswer: "40 km/h",
      steps: [
        s(
          "Total distance 20 km, total time 30 min",
          "Include the stop in the total time.",
          "M1",
        ),
        s(
          "$20\\div30=\\frac{2}{3}$ km per minute",
          "Average speed per minute.",
          "M1",
        ),
        s("$\\frac{2}{3}\\times60=40$ km/h", "Convert to km per hour.", "A1"),
      ],
      solution: {
        ...matatuJourney,
        lines: [
          ...(matatuJourney.lines ?? []),
          { from: [0, 0], to: [30, 20], dashed: true },
        ],
      },
    }),
  ],
});

const barJournal: Diagram = {
  type: "barChart",
  categories: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  values: [18, 24, 12, 30, 36],
  yStep: 6,
  xLabel: "Day",
  yLabel: "Books borrowed",
};

const fruitPie = (showAngles: boolean): Diagram => ({
  type: "pieChart",
  slices: [
    { label: "Football", value: 60 },
    { label: "Netball", value: 30 },
    { label: "Athletics", value: 20 },
    { label: "Swimming", value: 10 },
  ],
  showAngles,
});

const charts = makeConcept({
  slug: "pie-charts-and-bar-graphs-practice",
  title: "Pie charts and bar graphs",
  summary:
    "Read pie charts and bar graphs and convert between data values and pie chart angles.",
  lesson: {
    objectives: [
      "Read the largest and smallest items from a pie chart",
      "Find a pie chart angle from data",
      "Find an amount from a pie chart angle",
      "Find totals and means from a bar graph",
    ],
    explanation: [
      "A pie chart is a circle divided into sectors. The whole circle is $360^\\circ$ and each sector is a share of the total.",
      "To find the angle for an item, divide its value by the total and multiply by $360^\\circ$. To find an amount from an angle, divide the angle by $360^\\circ$ and multiply by the total.",
      "A bar graph shows values as bars. Read each bar against the scale, then add to find a total, or add and divide by the number of bars to find the mean.",
    ],
    keyFacts: [
      {
        title: "Angle",
        statement:
          "Angle $=\\frac{\\text{value}}{\\text{total}}\\times360^\\circ$.",
      },
      {
        title: "Amount",
        statement:
          "Amount $=\\frac{\\text{angle}}{360^\\circ}\\times\\text{total}$.",
      },
      {
        title: "Mean",
        statement:
          "Mean $=\\frac{\\text{sum of values}}{\\text{number of values}}$.",
      },
    ],
    workedExample: {
      problem:
        "48 learners chose their favourite fruit. 8 chose oranges. Find the angle of the orange sector on a pie chart.",
      diagram: {
        type: "pieChart",
        slices: [
          { label: "Mango", value: 24 },
          { label: "Banana", value: 12 },
          { label: "Orange", value: 8 },
          { label: "Pawpaw", value: 4 },
        ],
      },
      steps: ["Angle $=\\frac{8}{48}\\times360^\\circ$.", "$=60^\\circ$."],
      answer: "$60^\\circ$",
    },
    commonMistakes: [
      "Dividing by 100 instead of by the total",
      "Forgetting that all the angles add up to $360^\\circ$",
      "Reading a bar scale as steps of 1 when it is not",
    ],
    realLifeLink:
      "Newspapers and school reports use pie charts to show how a budget or a class is divided.",
    diagrams: [fruitPie(true)],
  },
  principles: [
    {
      kind: "formula",
      title: "Pie chart angle",
      statement:
        "Angle $=\\frac{\\text{value}}{\\text{total}}\\times360^\\circ$.",
    },
    {
      kind: "property",
      title: "Full circle",
      statement: "All sector angles add up to $360^\\circ$.",
    },
  ],
  questions: [
    vq({
      key: "v7-pie-1",
      difficulty: "foundation",
      prompt:
        "The pie chart shows the favourite sports of learners. Which sport is the most popular?",
      diagram: fruitPie(false),
      answer: {
        type: "mcq",
        options: ["Football", "Netball", "Athletics", "Swimming"],
        correctIndex: 0,
      },
      finalAnswer: "Football",
      steps: [
        s(
          "Football has the biggest sector",
          "The largest sector is the most popular.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v7-pie-2",
      difficulty: "standard",
      prompt:
        "120 learners were asked about their favourite sport. The pie chart shows the angles. How many learners chose netball?",
      diagram: fruitPie(true),
      answer: { type: "numeric", value: 30, unit: "learners" },
      finalAnswer: "30 learners",
      steps: [
        s("Netball angle $=90^\\circ$", "Read the angle from the chart.", "B1"),
        s(
          "$\\frac{90}{360}\\times120=30$",
          "Find that share of the total.",
          "M1 A1",
        ),
      ],
    }),
    vq({
      key: "v7-pie-3",
      difficulty: "standard",
      prompt:
        "The bar graph shows the number of books borrowed from a school library in a week. Find the mean number of books borrowed per day.",
      diagram: barJournal,
      answer: { type: "numeric", value: 24, unit: "books" },
      finalAnswer: "24 books",
      steps: [
        s(
          "$18+24+12+30+36=120$",
          "Read each bar (the scale goes up in 6s) and add.",
          "M1",
        ),
        s("$120\\div5=24$", "Divide by the number of days.", "A1"),
      ],
    }),
    vq({
      key: "v7-pie-4",
      difficulty: "advanced",
      prompt:
        "The books borrowed in the bar graph are shown on a pie chart. Find the angle of the sector for Friday.",
      diagram: barJournal,
      answer: { type: "numeric", value: 108, unit: "°" },
      finalAnswer: "$108^\\circ$",
      steps: [
        s(
          "Total $=120$, Friday $=36$",
          "Read Friday's bar and use the total.",
          "B1",
        ),
        s(
          "$\\frac{36}{120}\\times360$",
          "Share of the total times $360^\\circ$.",
          "M1",
        ),
        s("$=108^\\circ$", "Calculate.", "A1"),
      ],
      solution: {
        type: "pieChart",
        slices: [
          { label: "Mon", value: 18 },
          { label: "Tue", value: 24 },
          { label: "Wed", value: 12 },
          { label: "Thu", value: 30 },
          { label: "Fri", value: 36 },
        ],
        showAngles: true,
      },
    }),
  ],
});

/** Grade 7 visual practice: Pythagoras, parallel lines, areas, journey graphs and charts. */
export const visual7: GradeExtras = {
  measurements: {
    concepts: {
      "pythagorean-relationship": [pythagoras],
      area: [areas],
      "time-distance-and-speed": [distanceTime],
    },
  },
  geometry: { concepts: { angles: [parallelLines] } },
  "data-handling": {
    concepts: { "data-presentation-and-interpretation": [charts] },
  },
};
