import type { Diagram } from "../../schema/diagram.ts";
import type { GradeExtras } from "../types.ts";
import { makeConcept, p, s, vq } from "./_helpers.ts";

/** Rectangle drawn to scale with its length and width labelled. */
const rectangle = (
  l: number,
  w: number,
  lengthLabel: string,
  widthLabel: string,
): Diagram => ({
  type: "geometry",
  points: [
    p("A", 0, 0, "sw"),
    p("B", l, 0, "se"),
    p("C", l, w, "ne"),
    p("D", 0, w, "nw"),
  ],
  polygons: [{ points: ["A", "B", "C", "D"] }],
  segments: [
    { from: "A", to: "B", label: lengthLabel },
    { from: "B", to: "C", label: widthLabel },
  ],
  angles: [{ vertex: "A", from: "B", to: "D", right: true }],
});

/** L-shape: 10 wide, 8 tall, with a 6 by 4 piece removed from the top right. */
const lShape: Diagram = {
  type: "geometry",
  points: [
    p("A", 0, 0, "sw"),
    p("B", 10, 0, "se"),
    p("C", 10, 4, "ne"),
    p("D", 4, 4, "se"),
    p("E", 4, 8, "ne"),
    p("F", 0, 8, "nw"),
  ],
  polygons: [{ points: ["A", "B", "C", "D", "E", "F"] }],
  segments: [
    { from: "A", to: "B", label: "10 cm" },
    { from: "B", to: "C", label: "4 cm" },
    { from: "C", to: "D", label: "6 cm" },
    { from: "E", to: "F", label: "4 cm" },
    { from: "F", to: "A", label: "8 cm" },
  ],
};

const rectangles = makeConcept({
  slug: "rectangle-perimeter-and-area-from-diagrams",
  title: "Perimeter and area of rectangles and L-shapes",
  summary:
    "Use the side lengths marked on a diagram to find the perimeter and area of rectangles and composite shapes.",
  lesson: {
    objectives: [
      "Find the area and perimeter of a rectangle from its labelled sides",
      "Split an L-shape into rectangles to find its area",
      "Find a missing side when the area is known",
    ],
    explanation: [
      "The perimeter of a shape is the distance round its edges. For a rectangle, add all four sides: $2\\times(l+w)$.",
      "The area is the space inside. For a rectangle, area $=l\\times w$, and the answer is in square units such as $\\mathrm{cm}^2$.",
      "A composite shape such as an L-shape can be split into rectangles. Find the area of each part, then add the parts together.",
    ],
    keyFacts: [
      {
        title: "Perimeter",
        statement: "Add the lengths of all the sides. Rectangle: $2(l+w)$.",
      },
      { title: "Area", statement: "Rectangle: $l\\times w$, in square units." },
      { title: "Missing side", statement: "Width $=$ area $\\div$ length." },
    ],
    workedExample: {
      problem: "Find the area and perimeter of the rectangle.",
      diagram: rectangle(9, 4, "9 cm", "4 cm"),
      steps: [
        "Area $=9\\times4=36\\ \\mathrm{cm}^2$.",
        "Perimeter $=9+4+9+4=26$ cm.",
      ],
      answer: "Area $36\\ \\mathrm{cm}^2$, perimeter 26 cm",
    },
    commonMistakes: [
      "Adding only the two labelled sides for perimeter",
      "Writing cm instead of $\\mathrm{cm}^2$ for area",
      "Multiplying all the labelled sides of an L-shape together",
    ],
    realLifeLink:
      "Fencing a shamba needs the perimeter; buying floor tiles needs the area.",
    diagrams: [
      {
        ...lShape,
        caption: "Split this L-shape into two rectangles to find its area.",
      },
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Rectangle",
      statement: "Area $=l\\times w$; perimeter $=2(l+w)$.",
    },
    {
      kind: "property",
      title: "Composite shapes",
      statement:
        "The area of a composite shape is the sum of the areas of its parts.",
    },
  ],
  questions: [
    vq({
      key: "v5-rect-1",
      difficulty: "foundation",
      prompt: "Find the area of the rectangle.",
      diagram: rectangle(8, 5, "8 cm", "5 cm"),
      answer: { type: "numeric", value: 40, unit: "cm²" },
      finalAnswer: "$40\\ \\mathrm{cm}^2$",
      steps: [
        s("$8\\times5$", "Area is length times width.", "M1"),
        s("$40\\ \\mathrm{cm}^2$", "Give the unit in square cm.", "A1"),
      ],
    }),
    vq({
      key: "v5-rect-2",
      difficulty: "standard",
      prompt: "Find the perimeter of the rectangle.",
      diagram: rectangle(12, 7, "12 cm", "7 cm"),
      answer: { type: "numeric", value: 38, unit: "cm" },
      finalAnswer: "38 cm",
      steps: [
        s("$12+7+12+7$", "Add all four sides.", "M1"),
        s("38 cm", "Total distance round.", "A1"),
      ],
      notes: ["84 is the area, not the perimeter."],
    }),
    vq({
      key: "v5-rect-3",
      difficulty: "standard",
      prompt: "The diagram shows an L-shaped floor. Find its area.",
      diagram: lShape,
      answer: { type: "numeric", value: 56, unit: "cm²" },
      finalAnswer: "$56\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Bottom rectangle: $10\\times4=40$",
          "Split the shape; the bottom part is 10 cm by 4 cm.",
          "M1",
        ),
        s(
          "Top rectangle: $4\\times4=16$",
          "The upper part is 4 cm wide and $8-4=4$ cm tall.",
          "M1",
        ),
        s("$40+16=56\\ \\mathrm{cm}^2$", "Add the two areas.", "A1"),
      ],
    }),
    vq({
      key: "v5-rect-4",
      difficulty: "advanced",
      prompt:
        "The rectangular field has an area of $60\\ \\mathrm{m}^2$ and a length of 12 m. Find its perimeter.",
      diagram: rectangle(12, 5, "12 m", "w"),
      answer: { type: "numeric", value: 34, unit: "m" },
      finalAnswer: "34 m",
      steps: [
        s("$w=60\\div12=5$ m", "Width is area divided by length.", "M1"),
        s("$12+5+12+5$", "Add the four sides.", "M1"),
        s("34 m", "Perimeter.", "A1"),
      ],
    }),
  ],
});

const cubes = makeConcept({
  slug: "volume-by-counting-cubes",
  title: "Volume by counting cubes",
  summary:
    "Find the volume of a solid by counting the unit cubes that build it, and link this to length times width times height.",
  lesson: {
    objectives: [
      "Count the cubes in a stack of unit cubes",
      "Find the volume of a cuboid as length times width times height",
      "Give volume in cubic units",
    ],
    explanation: [
      "Volume is the amount of space a solid takes up. We measure it by counting unit cubes; one cube with sides of 1 cm has a volume of $1\\ \\mathrm{cm}^3$.",
      "To count cubes in a picture, count the cubes in each column and add them. Remember cubes hidden behind the front ones.",
      "For a cuboid, the number of cubes in one layer is length $\\times$ width. Multiply by the height to get the number of layers: volume $=l\\times w\\times h$.",
    ],
    keyFacts: [
      {
        title: "Unit cube",
        statement: "A cube of side 1 cm has volume $1\\ \\mathrm{cm}^3$.",
      },
      {
        title: "Cuboid",
        statement: "Volume $=l\\times w\\times h$, in cubic units.",
      },
    ],
    workedExample: {
      problem:
        "Each cube has volume $1\\ \\mathrm{cm}^3$. Find the volume of the solid.",
      diagram: {
        type: "blocks",
        heights: [
          [2, 2, 2],
          [2, 2, 2],
        ],
      },
      steps: [
        "Each layer has $3\\times2=6$ cubes.",
        "There are 2 layers: $6\\times2=12$.",
      ],
      answer: "$12\\ \\mathrm{cm}^3$",
    },
    commonMistakes: [
      "Counting only the cubes you can see",
      "Writing cm or $\\mathrm{cm}^2$ instead of $\\mathrm{cm}^3$",
      "Adding length, width and height instead of multiplying",
    ],
    realLifeLink:
      "Packing boxes into a matatu boot or stacking crates in a store uses volume.",
    diagrams: [
      {
        type: "solid",
        shape: "cuboid",
        labels: { length: "5 cm", width: "3 cm", height: "4 cm" },
        dims: [5, 3, 4],
        caption: "A cuboid 5 cm long, 3 cm wide and 4 cm high.",
      },
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Volume",
      statement: "The space occupied by a solid, measured in cubic units.",
    },
    {
      kind: "formula",
      title: "Cuboid",
      statement: "Volume $=l\\times w\\times h$.",
    },
  ],
  questions: [
    vq({
      key: "v5-vol-1",
      difficulty: "foundation",
      prompt:
        "The solid is one layer of unit cubes. Each cube has volume $1\\ \\mathrm{cm}^3$. Find the volume.",
      diagram: {
        type: "blocks",
        heights: [
          [1, 1, 1, 1],
          [1, 1, 1, 1],
        ],
      },
      answer: { type: "numeric", value: 8, unit: "cm³" },
      finalAnswer: "$8\\ \\mathrm{cm}^3$",
      steps: [
        s("4 cubes in each of 2 rows", "Count the cubes in one layer.", "M1"),
        s("$4\\times2=8\\ \\mathrm{cm}^3$", "Multiply.", "A1"),
      ],
    }),
    vq({
      key: "v5-vol-2",
      difficulty: "standard",
      prompt:
        "Each cube has volume $1\\ \\mathrm{cm}^3$. How many cubes make this block, and what is its volume?",
      diagram: {
        type: "blocks",
        heights: [
          [3, 3, 3],
          [3, 3, 3],
        ],
      },
      answer: { type: "numeric", value: 18, unit: "cm³" },
      finalAnswer: "$18\\ \\mathrm{cm}^3$",
      steps: [
        s("One layer: $3\\times2=6$ cubes", "Count a layer.", "M1"),
        s("3 layers: $6\\times3=18$", "Multiply by the height.", "A1"),
      ],
    }),
    vq({
      key: "v5-vol-3",
      difficulty: "standard",
      prompt:
        "The staircase is made of unit cubes, each of volume $1\\ \\mathrm{cm}^3$. The steps have heights 3, 2 and 1 and the staircase is 2 cubes deep. Find the volume.",
      diagram: {
        type: "blocks",
        heights: [
          [3, 2, 1],
          [3, 2, 1],
        ],
      },
      answer: { type: "numeric", value: 12, unit: "cm³" },
      finalAnswer: "$12\\ \\mathrm{cm}^3$",
      steps: [
        s("One row: $3+2+1=6$ cubes", "Add the columns in a row.", "M1"),
        s("2 rows: $6\\times2=12$", "Double it for the hidden row.", "M1"),
        s("$12\\ \\mathrm{cm}^3$", "Include the unit.", "A1"),
      ],
    }),
    vq({
      key: "v5-vol-4",
      difficulty: "advanced",
      prompt:
        "A box is 5 cm long, 3 cm wide and 4 cm high. How many cubes of side 1 cm fit exactly inside it?",
      diagram: {
        type: "solid",
        shape: "cuboid",
        labels: { length: "5 cm", width: "3 cm", height: "4 cm" },
        dims: [5, 3, 4],
      },
      answer: { type: "numeric", value: 60 },
      finalAnswer: "60 cubes (volume $60\\ \\mathrm{cm}^3$)",
      steps: [
        s("One layer: $5\\times3=15$ cubes", "Length times width.", "M1"),
        s("4 layers: $15\\times4=60$", "Multiply by the height.", "M1"),
        s("60 cubes", "Each cube is $1\\ \\mathrm{cm}^3$.", "A1"),
      ],
    }),
  ],
});

const lineAngles = makeConcept({
  slug: "finding-angles-on-a-straight-line-from-diagrams",
  title: "Finding angles on a straight line",
  summary:
    "Angles that meet on a straight line add up to 180 degrees, so a missing angle is found by subtraction.",
  lesson: {
    objectives: [
      "State that angles on a straight line add up to $180^\\circ$",
      "Find one missing angle on a straight line",
      "Use a letter such as $x$ for an unknown angle",
    ],
    explanation: [
      "A straight line is half a turn, which is $180^\\circ$. Angles that sit side by side on a straight line add up to $180^\\circ$.",
      "To find a missing angle, add the known angles and take the total away from $180^\\circ$.",
      "When angles are given as $x$ and $2x$, add them as in algebra: $x+2x=3x=180^\\circ$.",
    ],
    keyFacts: [
      {
        title: "Straight line",
        statement: "Angles on a straight line add up to $180^\\circ$.",
      },
      { title: "Right angle", statement: "A small square marks $90^\\circ$." },
    ],
    workedExample: {
      problem: "Find the size of angle $x$.",
      diagram: {
        type: "geometry",
        points: [
          p("A", -5, 0, "w"),
          p("B", 5, 0, "e"),
          p("O", 0, 0, "s"),
          p("C", -2.57, 3.06, "nw"),
        ],
        segments: [
          { from: "A", to: "B" },
          { from: "O", to: "C" },
        ],
        angles: [
          { vertex: "O", from: "A", to: "C", label: "50°" },
          { vertex: "O", from: "C", to: "B", label: "x" },
        ],
      },
      steps: [
        "The angles lie on a straight line, so they add up to $180^\\circ$.",
        "$x=180^\\circ-50^\\circ=130^\\circ$.",
      ],
      answer: "$130^\\circ$",
    },
    commonMistakes: [
      "Subtracting from $90^\\circ$ or $360^\\circ$ instead of $180^\\circ$",
      "Forgetting to include every angle on the line",
      "Leaving out the degree sign",
    ],
    realLifeLink:
      "A door opening against a straight wall makes two angles that together form a straight line.",
  },
  principles: [
    {
      kind: "property",
      title: "Angles on a straight line",
      statement: "They add up to $180^\\circ$.",
    },
  ],
  questions: [
    vq({
      key: "v5-line-1",
      difficulty: "foundation",
      prompt: "Find the size of angle $x$.",
      diagram: {
        type: "geometry",
        points: [
          p("A", -5, 0, "w"),
          p("B", 5, 0, "e"),
          p("O", 0, 0, "s"),
          p("C", -2.57, 3.06, "nw"),
        ],
        segments: [
          { from: "A", to: "B" },
          { from: "O", to: "C" },
        ],
        angles: [
          { vertex: "O", from: "A", to: "C", label: "50°" },
          { vertex: "O", from: "C", to: "B", label: "x" },
        ],
      },
      answer: { type: "numeric", value: 130, unit: "°" },
      finalAnswer: "$130^\\circ$",
      steps: [
        s("$x+50^\\circ=180^\\circ$", "Angles on a straight line.", "M1"),
        s("$x=130^\\circ$", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "v5-line-2",
      difficulty: "standard",
      prompt: "Three angles lie on a straight line. Find $x$.",
      diagram: {
        type: "geometry",
        points: [
          p("A", -5, 0, "w"),
          p("B", 5, 0, "e"),
          p("O", 0, 0, "s"),
          p("C", 3.06, 2.57, "ne"),
          p("D", -1.69, 3.63, "nw"),
        ],
        segments: [
          { from: "A", to: "B" },
          { from: "O", to: "C" },
          { from: "O", to: "D" },
        ],
        angles: [
          { vertex: "O", from: "B", to: "C", label: "40°" },
          { vertex: "O", from: "C", to: "D", label: "75°" },
          { vertex: "O", from: "D", to: "A", label: "x" },
        ],
      },
      answer: { type: "numeric", value: 65, unit: "°" },
      finalAnswer: "$65^\\circ$",
      steps: [
        s("$40^\\circ+75^\\circ=115^\\circ$", "Add the known angles.", "M1"),
        s(
          "$180^\\circ-115^\\circ=65^\\circ$",
          "Subtract from a straight line.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "v5-line-3",
      difficulty: "standard",
      prompt:
        "The two angles on the straight line are $x$ and $2x$. Find the value of $x$.",
      diagram: {
        type: "geometry",
        points: [
          p("A", -5, 0, "w"),
          p("B", 5, 0, "e"),
          p("O", 0, 0, "s"),
          p("C", 2, 3.46, "ne"),
        ],
        segments: [
          { from: "A", to: "B" },
          { from: "O", to: "C" },
        ],
        angles: [
          { vertex: "O", from: "B", to: "C", label: "x" },
          { vertex: "O", from: "C", to: "A", label: "2x" },
        ],
      },
      answer: { type: "numeric", value: 60, unit: "°" },
      finalAnswer: "$x=60^\\circ$",
      steps: [
        s(
          "$x+2x=180^\\circ$, so $3x=180^\\circ$",
          "Angles on a straight line.",
          "M1",
        ),
        s("$x=180^\\circ\\div3=60^\\circ$", "Divide by 3.", "A1"),
      ],
    }),
    vq({
      key: "v5-line-4",
      difficulty: "advanced",
      prompt: "Find $x$. One of the angles on the line is a right angle.",
      diagram: {
        type: "geometry",
        points: [
          p("A", -5, 0, "w"),
          p("B", 5, 0, "e"),
          p("O", 0, 0, "s"),
          p("C", 2.29, 3.28, "ne"),
          p("D", -3.28, 2.29, "nw"),
        ],
        segments: [
          { from: "A", to: "B" },
          { from: "O", to: "C" },
          { from: "O", to: "D" },
        ],
        angles: [
          { vertex: "O", from: "B", to: "C", label: "x" },
          { vertex: "O", from: "C", to: "D", right: true },
          { vertex: "O", from: "D", to: "A", label: "35°" },
        ],
      },
      answer: { type: "numeric", value: 55, unit: "°" },
      finalAnswer: "$55^\\circ$",
      steps: [
        s(
          "Right angle $=90^\\circ$",
          "The square mark means $90^\\circ$.",
          "B1",
        ),
        s(
          "$x+90^\\circ+35^\\circ=180^\\circ$",
          "Angles on a straight line.",
          "M1",
        ),
        s("$x=180^\\circ-125^\\circ=55^\\circ$", "Subtract.", "A1"),
      ],
    }),
  ],
});

const fractionLine = makeConcept({
  slug: "fractions-and-decimals-on-a-number-line",
  title: "Fractions on a number line",
  summary:
    "Read and place fractions and mixed numbers on a number line divided into equal parts.",
  lesson: {
    objectives: [
      "Read a fraction from a point on a number line",
      "Write a point between two whole numbers as a mixed number",
      "Add fractions by jumping along the line",
    ],
    explanation: [
      "On a number line from 0 to 1 divided into 4 equal parts, each mark is a quarter. The marks are $\\frac{1}{4}$, $\\frac{2}{4}=\\frac{1}{2}$ and $\\frac{3}{4}$.",
      "A point between 1 and 2 is a mixed number: a whole number and a fraction. For example 1.25 is $1\\frac{1}{4}$.",
      "To add fractions, start at the first fraction and jump to the right by the second fraction.",
    ],
    keyFacts: [
      {
        title: "Quarters",
        statement:
          "$\\frac{1}{4}=0.25$, $\\frac{1}{2}=0.5$, $\\frac{3}{4}=0.75$.",
      },
      {
        title: "Mixed number",
        statement: "A whole number plus a fraction, such as $1\\frac{1}{2}$.",
      },
    ],
    workedExample: {
      problem: "What fraction does point A show?",
      diagram: {
        type: "numberLine",
        min: 0,
        max: 1,
        step: 0.25,
        points: [{ value: 0.5, label: "A" }],
      },
      steps: [
        "The line from 0 to 1 is split into 4 equal parts.",
        "A is at 2 of the 4 parts, so it is $\\frac{2}{4}=\\frac{1}{2}$.",
      ],
      answer: "$\\frac{1}{2}$",
    },
    commonMistakes: [
      "Counting the marks instead of the spaces between them",
      "Reading 0.75 as $\\frac{7}{5}$",
      "Forgetting the whole number in a mixed number",
    ],
    realLifeLink:
      "A ruler and a measuring jug are number lines marked in fractions.",
    diagrams: [
      {
        type: "numberLine",
        min: 0,
        max: 2,
        step: 0.25,
        points: [{ value: 1.25, label: "B" }],
        caption: "Point B is one whole and one quarter after zero.",
      },
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Equal parts",
      statement:
        "The denominator is the number of equal parts between two whole numbers.",
    },
  ],
  questions: [
    vq({
      key: "v5-fl-1",
      difficulty: "foundation",
      prompt:
        "The line from 0 to 1 is split into 4 equal parts. Which fraction is point A?",
      diagram: {
        type: "numberLine",
        min: 0,
        max: 1,
        step: 0.25,
        points: [{ value: 0.75, label: "A" }],
      },
      answer: {
        type: "mcq",
        options: [
          "$\\frac{1}{4}$",
          "$\\frac{2}{4}$",
          "$\\frac{3}{4}$",
          "$\\frac{4}{3}$",
        ],
        correctIndex: 2,
      },
      finalAnswer: "$\\frac{3}{4}$",
      steps: [
        s("A is 3 parts out of 4 from 0", "Count the spaces from zero.", "B1"),
      ],
    }),
    vq({
      key: "v5-fl-2",
      difficulty: "standard",
      prompt:
        "Each whole on the line is split into 4 equal parts. Which mixed number is point B?",
      diagram: {
        type: "numberLine",
        min: 0,
        max: 2,
        step: 0.25,
        points: [{ value: 1.75, label: "B" }],
      },
      answer: {
        type: "mcq",
        options: [
          "$1\\frac{1}{4}$",
          "$1\\frac{1}{2}$",
          "$1\\frac{3}{4}$",
          "$\\frac{3}{4}$",
        ],
        correctIndex: 2,
      },
      finalAnswer: "$1\\frac{3}{4}$",
      steps: [
        s("B is after 1 and before 2", "The whole number part is 1.", "B1"),
        s("It is 3 quarters past 1", "Count the spaces after 1.", "B1"),
      ],
    }),
    vq({
      key: "v5-fl-3",
      difficulty: "standard",
      prompt:
        "The line from 0 to 1 is split into 4 equal parts. P is at $\\frac{1}{4}$ and Q is at $\\frac{3}{4}$. What fraction of the whole is the distance from P to Q?",
      diagram: {
        type: "numberLine",
        min: 0,
        max: 1,
        step: 0.25,
        points: [
          { value: 0.25, label: "P" },
          { value: 0.75, label: "Q" },
        ],
      },
      answer: {
        type: "mcq",
        options: ["$\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{3}{4}$", "$1$"],
        correctIndex: 1,
      },
      finalAnswer: "$\\frac{1}{2}$",
      steps: [
        s(
          "$\\frac{3}{4}-\\frac{1}{4}$",
          "Distance is the larger minus the smaller.",
          "M1",
        ),
        s("$\\frac{2}{4}=\\frac{1}{2}$", "Simplify.", "A1"),
      ],
    }),
    vq({
      key: "v5-fl-4",
      difficulty: "advanced",
      prompt:
        "Wanjiru starts at $\\frac{1}{4}$ and jumps forward $\\frac{3}{4}$, then jumps forward another $\\frac{1}{2}$. Where does she land?",
      diagram: {
        type: "numberLine",
        min: 0,
        max: 2,
        step: 0.25,
        points: [{ value: 0.25, label: "Start" }],
        jumps: [
          { from: 0.25, to: 1, label: "3/4" },
          { from: 1, to: 1.5, label: "1/2" },
        ],
      },
      answer: {
        type: "mcq",
        options: [
          "$1$",
          "$1\\frac{1}{4}$",
          "$1\\frac{1}{2}$",
          "$1\\frac{3}{4}$",
        ],
        correctIndex: 2,
      },
      finalAnswer: "$1\\frac{1}{2}$",
      steps: [
        s(
          "$\\frac{1}{4}+\\frac{3}{4}=1$",
          "After the first jump she is at 1.",
          "M1",
        ),
        s("$1+\\frac{1}{2}$", "Add the second jump.", "M1"),
        s("$1\\frac{1}{2}$", "Mixed number.", "A1"),
      ],
    }),
  ],
});

const barCompare = makeConcept({
  slug: "comparing-values-on-bar-graphs",
  title: "Comparing values on bar graphs",
  summary:
    "Read bars against a scale, then find differences, totals and averages.",
  lesson: {
    objectives: [
      "Read a bar height using the scale",
      "Find differences and totals from a bar graph",
      "Find the mean from a bar graph",
    ],
    explanation: [
      "First check the scale: how much does one line on the vertical axis stand for? Then read across from the top of each bar.",
      "To compare two bars, subtract the smaller from the larger. To find a total, add all the bar values.",
      "The mean is the total divided by the number of bars.",
    ],
    keyFacts: [
      { title: "Difference", statement: "Larger value $-$ smaller value." },
      { title: "Mean", statement: "Total $\\div$ number of bars." },
    ],
    workedExample: {
      problem: "How many more learners chose football than netball?",
      diagram: {
        type: "barChart",
        categories: ["Football", "Netball", "Athletics", "Chess"],
        values: [24, 16, 20, 8],
        yStep: 4,
        xLabel: "Sport",
        yLabel: "Learners",
      },
      steps: ["Football is 24 and netball is 16.", "$24-16=8$."],
      answer: "8 more learners",
    },
    commonMistakes: [
      "Reading the scale as steps of 1 when it is not",
      "Adding instead of subtracting for a difference",
      "Dividing by the wrong number of bars for the mean",
    ],
    realLifeLink:
      "Newspapers and school reports use bar graphs to compare results.",
    diagrams: [
      {
        type: "lineGraph",
        categories: ["Jan", "Feb", "Mar", "Apr", "May"],
        values: [20, 35, 30, 45, 50],
        yStep: 10,
        xLabel: "Month",
        yLabel: "Trees planted",
        caption: "A line graph shows how a value changes over time.",
      },
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Reading a bar",
      statement: "Read across from the top of the bar to the vertical scale.",
    },
  ],
  questions: [
    vq({
      key: "v5-bar-1",
      difficulty: "foundation",
      prompt:
        "The graph shows books borrowed from the school library. On which day were the most books borrowed?",
      diagram: {
        type: "barChart",
        categories: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        values: [12, 18, 9, 15, 21],
        yStep: 3,
        xLabel: "Day",
        yLabel: "Books",
      },
      answer: {
        type: "mcq",
        options: ["Monday", "Tuesday", "Thursday", "Friday"],
        correctIndex: 3,
      },
      finalAnswer: "Friday",
      steps: [
        s("Friday has the tallest bar", "Most means greatest value.", "B1"),
      ],
    }),
    vq({
      key: "v5-bar-2",
      difficulty: "standard",
      prompt: "How many books were borrowed on Tuesday?",
      diagram: {
        type: "barChart",
        categories: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        values: [12, 18, 9, 15, 21],
        yStep: 3,
        xLabel: "Day",
        yLabel: "Books",
      },
      answer: { type: "numeric", value: 18 },
      finalAnswer: "18 books",
      steps: [
        s(
          "Read across from the top of the Tuesday bar",
          "Each line on the scale is 3 books.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v5-bar-3",
      difficulty: "standard",
      prompt: "How many more books were borrowed on Friday than on Wednesday?",
      diagram: {
        type: "barChart",
        categories: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        values: [12, 18, 9, 15, 21],
        yStep: 3,
        xLabel: "Day",
        yLabel: "Books",
      },
      answer: { type: "numeric", value: 12 },
      finalAnswer: "12 books",
      steps: [
        s("Friday 21, Wednesday 9", "Read both bars.", "M1"),
        s("$21-9=12$", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "v5-bar-4",
      difficulty: "advanced",
      prompt: "Find the mean number of books borrowed per day.",
      diagram: {
        type: "barChart",
        categories: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        values: [12, 18, 9, 15, 21],
        yStep: 3,
        xLabel: "Day",
        yLabel: "Books",
      },
      answer: { type: "numeric", value: 15, unit: "books" },
      finalAnswer: "15 books per day",
      steps: [
        s("$12+18+9+15+21=75$", "Add all the bars.", "M1"),
        s("$75\\div5=15$", "Divide by the 5 days.", "M1"),
        s("15 books", "Mean.", "A1"),
      ],
    }),
  ],
});

/** Grade 5 visual practice: rectangles, volume, straight-line angles, fractions and bar graphs. */
export const visual5: GradeExtras = {
  numbers: { concepts: { fractions: [fractionLine] } },
  measurement: { concepts: { area: [rectangles], volume: [cubes] } },
  geometry: { concepts: { angles: [lineAngles] } },
  "data-handling": { concepts: { "bar-graphs": [barCompare] } },
};
