import type { Diagram, HistogramDiagram } from "../../schema/diagram.ts";
import type { GradeExtras } from "../types.ts";
import { makeConcept, p, s, vq } from "./_helpers.ts";

type RtLabels = {
  base?: string;
  height?: string;
  hyp?: string;
  angle?: string;
};

/**
 * Right-angled triangle PQR: right angle at Q, angle at P, Q on the x-axis.
 * `base` and `height` are the true (to scale) lengths of PQ and QR.
 */
function rightTriangle(base: number, height: number, l: RtLabels): Diagram {
  const seg = (from: string, to: string, label?: string) => ({
    from,
    to,
    ...(label ? { label } : {}),
  });
  return {
    type: "geometry",
    points: [
      p("P", 0, 0, "sw"),
      p("Q", base, 0, "se"),
      p("R", base, height, "ne"),
    ],
    polygons: [{ points: ["P", "Q", "R"] }],
    segments: [
      seg("P", "Q", l.base),
      seg("Q", "R", l.height),
      seg("P", "R", l.hyp),
    ],
    angles: [
      {
        vertex: "P",
        from: "Q",
        to: "R",
        ...(l.angle ? { label: l.angle } : {}),
      },
      { vertex: "Q", from: "P", to: "R", right: true },
    ],
  };
}

/* ------------------------------------------------------------------ */
/* 1. Reading straight-line graphs                                     */
/* ------------------------------------------------------------------ */

const lineGraphs = makeConcept({
  slug: "reading-straight-line-graphs",
  title: "Gradient and y-intercept from a graph",
  summary:
    "Read the gradient and y-intercept of a straight line from its graph and use them to write the equation.",
  lesson: {
    objectives: [
      "Read the y-intercept from a graph",
      "Find the gradient using two points on the line",
      "Write the equation $y=mx+c$ from a graph",
    ],
    explanation: [
      "The equation of a straight line is $y=mx+c$. The number $c$ is the y-intercept, where the line crosses the y-axis. The number $m$ is the gradient, which tells us how steep the line is.",
      "To find the gradient, pick two clear points on the line. Gradient $=\\dfrac{\\text{rise}}{\\text{run}}=\\dfrac{y_2-y_1}{x_2-x_1}$. A line going up to the right has a positive gradient; a line going down has a negative gradient.",
      "To write the equation, find $m$ from two points, read $c$ from where the line cuts the y-axis (or find it by substituting a point), then write $y=mx+c$.",
    ],
    keyFacts: [
      {
        title: "Equation",
        statement:
          "$y=mx+c$, where $m$ is the gradient and $c$ is the y-intercept.",
      },
      { title: "Gradient", statement: "$m=\\dfrac{y_2-y_1}{x_2-x_1}$." },
      {
        title: "Direction",
        statement: "Up to the right: $m>0$. Down to the right: $m<0$.",
      },
    ],
    workedExample: {
      problem:
        "Find the gradient and the equation of the line through $(0,1)$ and $(2,5)$.",
      diagram: {
        type: "graph",
        xRange: [-3, 5],
        yRange: [-3, 9],
        xLabel: "x",
        yLabel: "y",
        functions: [{ coeffs: [2, 1] }],
        points: [
          { x: 0, y: 1, label: "(0, 1)" },
          { x: 2, y: 5, label: "(2, 5)" },
        ],
        lines: [
          { from: [0, 1], to: [2, 1], dashed: true, label: "run 2" },
          { from: [2, 1], to: [2, 5], dashed: true, label: "rise 4" },
        ],
      },
      steps: [
        "Rise $=5-1=4$ and run $=2-0=2$.",
        "Gradient $=\\dfrac{4}{2}=2$.",
        "The line cuts the y-axis at $1$, so $c=1$.",
        "Equation: $y=2x+1$.",
      ],
      answer: "$y=2x+1$",
    },
    commonMistakes: [
      "Dividing run by rise instead of rise by run",
      "Mixing the order of the points: use $y_2-y_1$ and $x_2-x_1$ in the same order",
      "Forgetting the negative sign when the line goes down",
    ],
    realLifeLink:
      "A taxi charge of KSh 100 plus KSh 50 per km is a straight line: the intercept is 100 and the gradient is 50.",
    diagrams: [
      {
        type: "graph",
        xRange: [-4, 4],
        yRange: [-4, 6],
        xLabel: "x",
        yLabel: "y",
        functions: [
          { coeffs: [1, 1], label: "up: m > 0" },
          { coeffs: [-1, 1], label: "down: m < 0" },
        ],
        caption:
          "A positive gradient slopes up to the right; a negative gradient slopes down.",
      },
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Line equation",
      statement: "$y=mx+c$ with gradient $m$ and y-intercept $c$.",
    },
    {
      kind: "formula",
      title: "Gradient",
      statement: "$m=\\dfrac{y_2-y_1}{x_2-x_1}$.",
    },
  ],
  questions: [
    vq({
      key: "v9-line-1",
      difficulty: "foundation",
      prompt:
        "The straight line crosses the y-axis at a point. What is the y-intercept of the line?",
      diagram: {
        type: "graph",
        xRange: [-4, 4],
        yRange: [-3, 6],
        xLabel: "x",
        yLabel: "y",
        functions: [{ coeffs: [1, 2] }],
      },
      answer: { type: "numeric", value: 2 },
      finalAnswer: "$2$",
      steps: [
        s(
          "Line cuts the y-axis at $y=2$",
          "The y-intercept is where $x=0$.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v9-line-2",
      difficulty: "standard",
      prompt: "Points A and B lie on the line. Find the gradient of the line.",
      diagram: {
        type: "graph",
        xRange: [-2, 5],
        yRange: [-4, 8],
        xLabel: "x",
        yLabel: "y",
        functions: [{ coeffs: [2, -1] }],
        points: [
          { x: 1, y: 1, label: "A (1, 1)" },
          { x: 3, y: 5, label: "B (3, 5)" },
        ],
      },
      answer: { type: "numeric", value: 2 },
      finalAnswer: "$2$",
      steps: [
        s("$\\dfrac{5-1}{3-1}$", "Rise over run using A and B.", "M1"),
        s("$\\dfrac{4}{2}=2$", "Simplify.", "A1"),
      ],
      solution: {
        type: "graph",
        xRange: [-2, 5],
        yRange: [-4, 8],
        xLabel: "x",
        yLabel: "y",
        functions: [{ coeffs: [2, -1] }],
        points: [
          { x: 1, y: 1, label: "A (1, 1)" },
          { x: 3, y: 5, label: "B (3, 5)" },
        ],
        lines: [
          { from: [1, 1], to: [3, 1], dashed: true, label: "run 2" },
          { from: [3, 1], to: [3, 5], dashed: true, label: "rise 4" },
        ],
      },
    }),
    vq({
      key: "v9-line-3",
      difficulty: "standard",
      prompt: "Find the gradient of the line that passes through A and B.",
      diagram: {
        type: "graph",
        xRange: [-1, 5],
        yRange: [-2, 8],
        xLabel: "x",
        yLabel: "y",
        functions: [{ coeffs: [-2, 6] }],
        points: [
          { x: 1, y: 4, label: "A (1, 4)" },
          { x: 3, y: 0, label: "B (3, 0)" },
        ],
      },
      answer: { type: "numeric", value: -2 },
      finalAnswer: "$-2$",
      steps: [
        s("$\\dfrac{0-4}{3-1}$", "Rise over run from A to B.", "M1"),
        s(
          "$\\dfrac{-4}{2}=-2$",
          "The line goes down, so the gradient is negative.",
          "A1",
        ),
      ],
      notes: [
        "Gradient is negative because the line slopes down to the right.",
      ],
    }),
    vq({
      key: "v9-line-4",
      difficulty: "advanced",
      prompt:
        "The line passes through A and B. Which is the equation of the line?",
      diagram: {
        type: "graph",
        xRange: [-4, 6],
        yRange: [-2, 6],
        xLabel: "x",
        yLabel: "y",
        functions: [{ coeffs: [0.5, 2] }],
        points: [
          { x: -2, y: 1, label: "A (-2, 1)" },
          { x: 4, y: 4, label: "B (4, 4)" },
        ],
      },
      answer: {
        type: "mcq",
        options: ["y = ½x + 2", "y = 2x + ½", "y = ½x + 1", "y = −½x + 2"],
        correctIndex: 0,
      },
      finalAnswer: "$y=\\frac{1}{2}x+2$",
      steps: [
        s(
          "$m=\\dfrac{4-1}{4-(-2)}=\\dfrac{3}{6}=\\dfrac{1}{2}$",
          "Gradient from A and B.",
          "M1",
        ),
        s(
          "$1=\\frac{1}{2}(-2)+c\\Rightarrow c=2$",
          "Substitute A to find $c$.",
          "M1",
        ),
        s("$y=\\frac{1}{2}x+2$", "Write the equation.", "A1"),
      ],
      solution: {
        type: "graph",
        xRange: [-4, 6],
        yRange: [-2, 6],
        xLabel: "x",
        yLabel: "y",
        functions: [{ coeffs: [0.5, 2] }],
        points: [
          { x: -2, y: 1, label: "A (-2, 1)" },
          { x: 4, y: 4, label: "B (4, 4)" },
          { x: 0, y: 2, label: "(0, 2)" },
        ],
        lines: [
          { from: [-2, 1], to: [4, 1], dashed: true, label: "run 6" },
          { from: [4, 1], to: [4, 4], dashed: true, label: "rise 3" },
        ],
      },
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. SOH CAH TOA                                                      */
/* ------------------------------------------------------------------ */

const sohCahToa = makeConcept({
  slug: "sohcahtoa-in-right-triangles",
  title: "SOH CAH TOA in labelled triangles",
  summary:
    "Choose sine, cosine or tangent from the sides given in a right-angled triangle and use it to find a side or an angle.",
  lesson: {
    objectives: [
      "Name the opposite, adjacent and hypotenuse sides",
      "Choose the correct trigonometric ratio",
      "Find a missing side or angle",
    ],
    explanation: [
      "In a right-angled triangle, the hypotenuse is the longest side, opposite the right angle. The opposite side faces the angle $\\theta$ you are working with, and the adjacent side touches $\\theta$.",
      "The three ratios are $\\sin\\theta=\\dfrac{\\text{opp}}{\\text{hyp}}$, $\\cos\\theta=\\dfrac{\\text{adj}}{\\text{hyp}}$ and $\\tan\\theta=\\dfrac{\\text{opp}}{\\text{adj}}$. Remember them as SOH CAH TOA.",
      "Write down which two sides are involved (one is the unknown), pick the matching ratio, then solve. To find an angle use the inverse, for example $\\theta=\\tan^{-1}\\left(\\dfrac{\\text{opp}}{\\text{adj}}\\right)$.",
    ],
    keyFacts: [
      {
        title: "SOH",
        statement:
          "$\\sin\\theta=\\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
      },
      {
        title: "CAH",
        statement:
          "$\\cos\\theta=\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
      },
      {
        title: "TOA",
        statement: "$\\tan\\theta=\\dfrac{\\text{opposite}}{\\text{adjacent}}$",
      },
    ],
    workedExample: {
      problem:
        "Find the length $x$ of the side opposite the $35^\\circ$ angle.",
      diagram: rightTriangle(8.19, 5.74, {
        base: "adjacent",
        height: "x",
        hyp: "10 cm",
        angle: "35°",
      }),
      steps: [
        "We know the hypotenuse (10 cm) and want the opposite side, so use SOH.",
        "$\\sin 35^\\circ=\\dfrac{x}{10}$.",
        "$x=10\\sin 35^\\circ=5.74$ cm.",
      ],
      answer: "$x\\approx5.74$ cm",
    },
    commonMistakes: [
      "Labelling opposite and adjacent from the wrong angle",
      "Using the calculator in radian mode",
      "Using the wrong ratio because the sides were not named first",
    ],
    realLifeLink:
      "Surveyors use trigonometry to find the height of a tree or building from the ground.",
    diagrams: [
      rightTriangle(12, 5, {
        base: "adjacent",
        height: "opposite",
        hyp: "hypotenuse",
        angle: "θ",
      }),
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Sine",
      statement: "$\\sin\\theta=\\dfrac{\\text{opp}}{\\text{hyp}}$.",
    },
    {
      kind: "formula",
      title: "Cosine",
      statement: "$\\cos\\theta=\\dfrac{\\text{adj}}{\\text{hyp}}$.",
    },
    {
      kind: "formula",
      title: "Tangent",
      statement: "$\\tan\\theta=\\dfrac{\\text{opp}}{\\text{adj}}$.",
    },
  ],
  questions: [
    vq({
      key: "v9-trig-1",
      difficulty: "foundation",
      prompt: "Using the sides shown, what is $\\sin\\theta$?",
      diagram: rightTriangle(12, 5, {
        base: "12 cm",
        height: "5 cm",
        hyp: "13 cm",
        angle: "θ",
      }),
      answer: {
        type: "mcq",
        options: ["5/13", "12/13", "5/12", "13/5"],
        correctIndex: 0,
      },
      finalAnswer: "$\\sin\\theta=\\dfrac{5}{13}$",
      steps: [
        s(
          "Opposite $=5$, hypotenuse $=13$",
          "Name the sides from the angle $\\theta$.",
          "B1",
        ),
        s(
          "$\\sin\\theta=\\dfrac{5}{13}$",
          "SOH: opposite over hypotenuse.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v9-trig-2",
      difficulty: "standard",
      prompt: "Find the length $x$ to 2 decimal places.",
      diagram: rightTriangle(6, 7.15, {
        base: "6 cm",
        height: "x",
        angle: "50°",
      }),
      answer: { type: "numeric", value: 7.15, unit: "cm", tolerance: 0.05 },
      finalAnswer: "$x\\approx7.15$ cm",
      steps: [
        s(
          "Adjacent $=6$ and opposite $=x$, so use TOA",
          "Choose the ratio from the sides involved.",
          "M1",
        ),
        s(
          "$x=6\\tan 50^\\circ$",
          "Rearrange $\\tan 50^\\circ=\\dfrac{x}{6}$.",
          "M1",
        ),
        s("$x=7.15$ cm", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "v9-trig-3",
      difficulty: "standard",
      prompt: "Find the angle $\\theta$ to 1 decimal place.",
      diagram: rightTriangle(9, 7, {
        base: "9 cm",
        height: "7 cm",
        angle: "θ",
      }),
      answer: { type: "numeric", value: 37.9, unit: "°", tolerance: 0.1 },
      finalAnswer: "$\\theta\\approx37.9^\\circ$",
      steps: [
        s(
          "$\\tan\\theta=\\dfrac{7}{9}$",
          "Opposite and adjacent are known: TOA.",
          "M1",
        ),
        s(
          "$\\theta=\\tan^{-1}\\left(\\dfrac{7}{9}\\right)$",
          "Use the inverse tangent.",
          "M1",
        ),
        s("$\\theta=37.9^\\circ$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "v9-trig-4",
      difficulty: "advanced",
      prompt: "Find the length of the hypotenuse $x$ to 2 decimal places.",
      diagram: rightTriangle(14.1, 7.5, {
        height: "7.5 cm",
        hyp: "x",
        angle: "28°",
      }),
      answer: { type: "numeric", value: 15.98, unit: "cm", tolerance: 0.05 },
      finalAnswer: "$x\\approx15.98$ cm",
      steps: [
        s(
          "Opposite $=7.5$, hypotenuse $=x$: use SOH",
          "Name the sides from the $28^\\circ$ angle.",
          "M1",
        ),
        s("$\\sin 28^\\circ=\\dfrac{7.5}{x}$", "Set up the equation.", "M1"),
        s(
          "$x=\\dfrac{7.5}{\\sin 28^\\circ}=15.98$ cm",
          "The unknown is on the bottom, so divide.",
          "A1",
        ),
      ],
      notes: [
        "Writing $x=7.5\\sin28^\\circ$ is a common slip: the unknown is the denominator.",
      ],
      solution: rightTriangle(14.1, 7.5, {
        base: "adjacent",
        height: "opposite 7.5 cm",
        hyp: "hypotenuse x",
        angle: "28°",
      }),
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Enlargement on a grid                                            */
/* ------------------------------------------------------------------ */

const enlargement = makeConcept({
  slug: "enlargement-on-a-grid",
  title: "Enlargement on a coordinate grid",
  summary:
    "Find scale factors and centres of enlargement, and draw images on a grid.",
  lesson: {
    objectives: [
      "Find the scale factor from an object and its image",
      "Find the image of a point under an enlargement",
      "Locate the centre of enlargement",
    ],
    explanation: [
      "An enlargement changes the size of a shape but keeps its shape. Every length is multiplied by the scale factor $k$. The angles stay the same.",
      "If the centre is $(a,b)$, the image of a point $(x,y)$ is $(a+k(x-a),\\,b+k(y-b))$. When the centre is the origin this is just $(kx,ky)$.",
      "To find the centre, draw straight lines through each pair of matching corners (object and image). The lines meet at the centre. The area becomes $k^2$ times bigger.",
    ],
    keyFacts: [
      {
        title: "Scale factor",
        statement: "$k=\\dfrac{\\text{image length}}{\\text{object length}}$.",
      },
      {
        title: "Area",
        statement: "Area of image $=k^2\\times$ area of object.",
      },
      {
        title: "Centre",
        statement: "Lines through matching corners meet at the centre.",
      },
    ],
    workedExample: {
      problem:
        "Triangle $(1,1),(2,1),(1,3)$ is enlarged with centre $(0,0)$ and scale factor $2$. Find the image.",
      diagram: {
        type: "graph",
        xRange: [-1, 8],
        yRange: [-1, 8],
        xLabel: "x",
        yLabel: "y",
        polygons: [
          {
            points: [
              [1, 1],
              [2, 1],
              [1, 3],
            ],
            label: "Object",
          },
          {
            points: [
              [2, 2],
              [4, 2],
              [2, 6],
            ],
            label: "Image",
            dashed: true,
          },
        ],
        lines: [
          { from: [0, 0], to: [2, 6], dashed: true },
          { from: [0, 0], to: [4, 2], dashed: true },
        ],
        points: [{ x: 0, y: 0, label: "Centre" }],
      },
      steps: [
        "Multiply each coordinate by 2.",
        "$(1,1)\\to(2,2)$, $(2,1)\\to(4,2)$, $(1,3)\\to(2,6)$.",
      ],
      answer: "Image: $(2,2),(4,2),(2,6)$",
    },
    commonMistakes: [
      "Adding the scale factor instead of multiplying",
      "Measuring distances from the shape instead of from the centre",
      "Forgetting that area grows by $k^2$, not $k$",
    ],
    realLifeLink:
      "Photocopiers and map zoom use enlargement: shapes grow without changing form.",
  },
  principles: [
    {
      kind: "property",
      title: "Enlargement",
      statement: "Lengths are multiplied by $k$; angles are unchanged.",
    },
    {
      kind: "formula",
      title: "Area scale",
      statement: "Area scale factor $=k^2$.",
    },
    {
      kind: "property",
      title: "Centre",
      statement:
        "Lines through matching points of object and image meet at the centre.",
    },
  ],
  questions: [
    vq({
      key: "v9-enl-1",
      difficulty: "foundation",
      prompt:
        "The rectangle is enlarged to give the dashed image. What is the scale factor?",
      diagram: {
        type: "graph",
        xRange: [-1, 8],
        yRange: [-1, 6],
        xLabel: "x",
        yLabel: "y",
        polygons: [
          {
            points: [
              [1, 1],
              [3, 1],
              [3, 2],
              [1, 2],
            ],
            label: "Object",
          },
          {
            points: [
              [2, 2],
              [6, 2],
              [6, 4],
              [2, 4],
            ],
            label: "Image",
            dashed: true,
          },
        ],
      },
      answer: { type: "numeric", value: 2 },
      finalAnswer: "$2$",
      steps: [
        s(
          "Object width $=2$, image width $=4$",
          "Read matching lengths from the grid.",
          "M1",
        ),
        s("$k=\\dfrac{4}{2}=2$", "Image over object.", "A1"),
      ],
    }),
    vq({
      key: "v9-enl-2",
      difficulty: "standard",
      prompt:
        "Triangle A is enlarged to give the dashed triangle with scale factor $2$. Find the coordinates of the centre of enlargement.",
      diagram: {
        type: "graph",
        xRange: [-1, 7],
        yRange: [-1, 7],
        xLabel: "x",
        yLabel: "y",
        polygons: [
          {
            points: [
              [2, 2],
              [3, 2],
              [2, 3],
            ],
            label: "A",
          },
          {
            points: [
              [3, 3],
              [5, 3],
              [3, 5],
            ],
            label: "Image",
            dashed: true,
          },
        ],
      },
      answer: { type: "text", accepted: ["(1, 1)", "(1,1)", "1,1", "1, 1"] },
      finalAnswer: "$(1,1)$",
      steps: [
        s(
          "Draw lines through matching corners, e.g. $(2,3)$ and $(3,5)$",
          "Corresponding points lie on a line through the centre.",
          "M1",
        ),
        s("Lines meet at $(1,1)$", "The intersection is the centre.", "A1"),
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
              [2, 2],
              [3, 2],
              [2, 3],
            ],
            label: "A",
          },
          {
            points: [
              [3, 3],
              [5, 3],
              [3, 5],
            ],
            label: "Image",
            dashed: true,
          },
        ],
        lines: [
          { from: [3, 3], to: [1, 1], dashed: true },
          { from: [5, 3], to: [1, 1], dashed: true },
          { from: [3, 5], to: [1, 1], dashed: true },
        ],
        points: [{ x: 1, y: 1, label: "Centre (1, 1)" }],
      },
    }),
    vq({
      key: "v9-enl-3",
      difficulty: "standard",
      prompt:
        "Triangle PQR has area $3$ square units. It is enlarged with centre the origin to give the dashed image. Find the area of the image in square units.",
      diagram: {
        type: "graph",
        xRange: [-1, 8],
        yRange: [-1, 9],
        xLabel: "x",
        yLabel: "y",
        polygons: [
          {
            points: [
              [1, 1],
              [3, 1],
              [1, 4],
            ],
            label: "PQR",
          },
          {
            points: [
              [2, 2],
              [6, 2],
              [2, 8],
            ],
            label: "Image",
            dashed: true,
          },
        ],
      },
      answer: { type: "numeric", value: 12, unit: "square units" },
      finalAnswer: "12 square units",
      steps: [
        s(
          "Scale factor $k=2$ (for example $2\\to4$ along the base)",
          "Compare matching lengths.",
          "B1",
        ),
        s("Area factor $=2^2=4$", "Area scales by $k^2$.", "M1"),
        s("$4\\times3=12$", "Multiply the object area.", "A1"),
      ],
      notes: [
        "Doubling the area (6) is the common error: area scales by $k^2$.",
      ],
    }),
    vq({
      key: "v9-enl-4",
      difficulty: "advanced",
      prompt:
        "Triangle ABC is enlarged with centre $(1,0)$ and scale factor $3$. Find the coordinates of $C'$, the image of $C$.",
      diagram: {
        type: "graph",
        xRange: [-1, 8],
        yRange: [-1, 7],
        xLabel: "x",
        yLabel: "y",
        polygons: [
          {
            points: [
              [2, 1],
              [3, 1],
              [2, 2],
            ],
            label: "ABC",
          },
        ],
        points: [
          { x: 1, y: 0, label: "Centre (1, 0)" },
          { x: 2, y: 2, label: "C" },
        ],
      },
      answer: { type: "text", accepted: ["(4, 6)", "(4,6)", "4,6", "4, 6"] },
      finalAnswer: "$C'=(4,6)$",
      steps: [
        s(
          "$C-\\text{centre}=(2-1,\\,2-0)=(1,2)$",
          "Vector from the centre to $C$.",
          "M1",
        ),
        s("Multiply by $3$: $(3,6)$", "Apply the scale factor.", "M1"),
        s("$C'=(1+3,\\,0+6)=(4,6)$", "Add back to the centre.", "A1"),
      ],
      solution: {
        type: "graph",
        xRange: [-1, 8],
        yRange: [-1, 7],
        xLabel: "x",
        yLabel: "y",
        polygons: [
          {
            points: [
              [2, 1],
              [3, 1],
              [2, 2],
            ],
            label: "ABC",
          },
          {
            points: [
              [4, 3],
              [7, 3],
              [4, 6],
            ],
            label: "Image",
            dashed: true,
          },
        ],
        lines: [
          { from: [1, 0], to: [4, 6], dashed: true },
          { from: [1, 0], to: [7, 3], dashed: true },
          { from: [1, 0], to: [4, 3], dashed: true },
        ],
        points: [
          { x: 1, y: 0, label: "Centre (1, 0)" },
          { x: 4, y: 6, label: "C′ (4, 6)" },
        ],
      },
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Cones, pyramids and cylinders                                    */
/* ------------------------------------------------------------------ */

const solids = makeConcept({
  slug: "volume-and-area-of-cones-pyramids-cylinders",
  title: "Cones, pyramids and cylinders",
  summary:
    "Use labelled solids to find volumes and surface areas of cylinders, cones and pyramids.",
  lesson: {
    objectives: [
      "Find the volume of a cylinder, cone and pyramid",
      "Find the curved and total surface area of a cone",
      "Read the dimensions from a labelled solid",
    ],
    explanation: [
      "A cylinder has volume $V=\\pi r^2h$. A cone is one third of the cylinder with the same base and height: $V=\\frac{1}{3}\\pi r^2h$. A pyramid has $V=\\frac{1}{3}\\times\\text{base area}\\times h$.",
      "The slant height $l$ of a cone is the distance from the tip down the side to the edge of the base. The curved surface area is $\\pi rl$ and the total surface area is $\\pi r(r+l)$.",
      "Always use the perpendicular height $h$ in volume formulae, not the slant height. Use the value of $\\pi$ the question gives (for example $\\frac{22}{7}$ or $3.14$).",
    ],
    keyFacts: [
      { title: "Cylinder", statement: "$V=\\pi r^2h$." },
      {
        title: "Cone",
        statement: "$V=\\frac{1}{3}\\pi r^2h$; curved area $=\\pi rl$.",
      },
      {
        title: "Pyramid",
        statement: "$V=\\frac{1}{3}\\times\\text{base area}\\times h$.",
      },
    ],
    workedExample: {
      problem: "Find the volume of the cylinder. Use $\\pi=\\frac{22}{7}$.",
      diagram: {
        type: "solid",
        shape: "cylinder",
        labels: { radius: "7 cm", height: "10 cm" },
      },
      steps: [
        "$V=\\pi r^2h=\\frac{22}{7}\\times7^2\\times10$.",
        "$=22\\times7\\times10=1540$.",
      ],
      answer: "$1540\\ \\mathrm{cm}^3$",
    },
    commonMistakes: [
      "Using the slant height instead of the vertical height in volume",
      "Forgetting the $\\frac{1}{3}$ for cones and pyramids",
      "Using the diameter as the radius",
    ],
    realLifeLink:
      "Grain silos, traffic cones and roof tops are cylinders, cones and pyramids.",
    diagrams: [
      {
        type: "solid",
        shape: "cone",
        labels: { radius: "r", height: "h", slant: "l" },
        caption: "A cone: radius r, vertical height h and slant height l.",
      },
    ],
  },
  principles: [
    { kind: "formula", title: "Cylinder volume", statement: "$V=\\pi r^2h$." },
    {
      kind: "formula",
      title: "Cone",
      statement:
        "$V=\\frac{1}{3}\\pi r^2h$; total surface area $=\\pi r(r+l)$.",
    },
    {
      kind: "formula",
      title: "Pyramid",
      statement: "$V=\\frac{1}{3}\\times\\text{base area}\\times h$.",
    },
  ],
  questions: [
    vq({
      key: "v9-solid-1",
      difficulty: "foundation",
      prompt: "Find the volume of the cylinder. Use $\\pi=3.14$.",
      diagram: {
        type: "solid",
        shape: "cylinder",
        labels: { radius: "5 cm", height: "8 cm" },
      },
      answer: { type: "numeric", value: 628, unit: "cm³", tolerance: 1 },
      finalAnswer: "$628\\ \\mathrm{cm}^3$",
      steps: [
        s("$V=3.14\\times5^2\\times8$", "Substitute into $\\pi r^2h$.", "M1"),
        s("$=628$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "v9-solid-2",
      difficulty: "standard",
      prompt: "Find the volume of the cone. Use $\\pi=\\frac{22}{7}$.",
      diagram: {
        type: "solid",
        shape: "cone",
        labels: { radius: "7 cm", height: "12 cm" },
      },
      answer: { type: "numeric", value: 616, unit: "cm³", tolerance: 1 },
      finalAnswer: "$616\\ \\mathrm{cm}^3$",
      steps: [
        s(
          "$V=\\frac{1}{3}\\times\\frac{22}{7}\\times7^2\\times12$",
          "Cone volume formula.",
          "M1",
        ),
        s("$=\\frac{1}{3}\\times22\\times7\\times12$", "Cancel $7$.", "M1"),
        s("$=616$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "v9-solid-3",
      difficulty: "standard",
      prompt: "The pyramid has a square base. Find its volume.",
      diagram: {
        type: "solid",
        shape: "pyramid",
        labels: { length: "6 cm", width: "6 cm", height: "9 cm" },
      },
      answer: { type: "numeric", value: 108, unit: "cm³", tolerance: 0.5 },
      finalAnswer: "$108\\ \\mathrm{cm}^3$",
      steps: [
        s("Base area $=6\\times6=36$", "Square base.", "B1"),
        s("$V=\\frac{1}{3}\\times36\\times9$", "Pyramid formula.", "M1"),
        s("$=108$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "v9-solid-4",
      difficulty: "advanced",
      prompt:
        "Find the total surface area of the cone, including its base. Use $\\pi=3.14$.",
      diagram: {
        type: "solid",
        shape: "cone",
        labels: { radius: "5 cm", slant: "13 cm", height: "h" },
      },
      answer: { type: "numeric", value: 282.6, unit: "cm²", tolerance: 0.5 },
      finalAnswer: "$282.6\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Curved area $=\\pi rl=3.14\\times5\\times13=204.1$",
          "Use the slant height, not $h$.",
          "M1",
        ),
        s(
          "Base area $=\\pi r^2=3.14\\times25=78.5$",
          "Circle at the bottom.",
          "M1",
        ),
        s("Total $=204.1+78.5=282.6$", "Add the two parts.", "A1"),
      ],
      notes: [
        "The height $h$ is not needed for surface area when the slant height is given.",
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Histograms and frequency polygons                                */
/* ------------------------------------------------------------------ */

const SCORES: HistogramDiagram = {
  type: "histogram",
  xLabel: "Marks",
  yLabel: "Frequency",
  yStep: 2,
  classes: [
    { from: 10, to: 20, frequency: 6 },
    { from: 20, to: 30, frequency: 10 },
    { from: 30, to: 40, frequency: 14 },
    { from: 40, to: 50, frequency: 8 },
    { from: 50, to: 60, frequency: 2 },
  ],
};

const histograms = makeConcept({
  slug: "histograms-and-frequency-polygons",
  title: "Histograms and frequency polygons",
  summary:
    "Read grouped data from a histogram, find the modal class and estimate the mean.",
  lesson: {
    objectives: [
      "Read class frequencies from a histogram",
      "Find the total frequency and the modal class",
      "Estimate the mean using class midpoints",
    ],
    explanation: [
      "A histogram shows grouped data. Each bar covers one class and its height is the frequency (when the classes have equal width). The bars touch because the data is continuous.",
      "A frequency polygon joins the middle of the top of each bar with straight lines. The modal class is the class with the tallest bar.",
      "To estimate the mean, multiply each class midpoint by its frequency, add the results, then divide by the total frequency: $\\text{mean}\\approx\\dfrac{\\sum fx}{\\sum f}$.",
    ],
    keyFacts: [
      {
        title: "Midpoint",
        statement: "Midpoint $=\\dfrac{\\text{lower}+\\text{upper}}{2}$.",
      },
      {
        title: "Modal class",
        statement: "The class with the highest frequency.",
      },
      {
        title: "Estimated mean",
        statement: "$\\dfrac{\\sum fx}{\\sum f}$ using midpoints $x$.",
      },
    ],
    workedExample: {
      problem:
        "The histogram shows the marks of 30 learners. Which class is the modal class?",
      diagram: {
        type: "histogram",
        xLabel: "Marks",
        yLabel: "Frequency",
        yStep: 2,
        frequencyPolygon: true,
        classes: [
          { from: 0, to: 10, frequency: 4 },
          { from: 10, to: 20, frequency: 9 },
          { from: 20, to: 30, frequency: 12 },
          { from: 30, to: 40, frequency: 5 },
        ],
      },
      steps: [
        "The tallest bar is the one with frequency 12.",
        "It covers marks 20 to 30.",
      ],
      answer: "The modal class is $20-30$",
    },
    commonMistakes: [
      "Reading the class boundary instead of the bar height",
      "Using the class end instead of the midpoint to estimate the mean",
      "Dividing by the number of classes instead of the total frequency",
    ],
    realLifeLink:
      "A school can use a histogram of exam marks to see how most learners performed.",
    diagrams: [
      {
        ...SCORES,
        frequencyPolygon: true,
        caption:
          "A frequency polygon joins the midpoints of the tops of the bars.",
      },
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Modal class",
      statement: "The class with the greatest frequency.",
    },
    {
      kind: "formula",
      title: "Estimated mean",
      statement:
        "$\\text{mean}\\approx\\dfrac{\\sum fx}{\\sum f}$ with $x$ the class midpoint.",
    },
  ],
  questions: [
    vq({
      key: "v9-hist-1",
      difficulty: "foundation",
      prompt:
        "The histogram shows the marks of learners in a test. How many learners scored from 30 to 40 marks?",
      diagram: SCORES,
      answer: { type: "numeric", value: 14 },
      finalAnswer: "$14$",
      steps: [
        s(
          "Bar for $30-40$ reaches 14",
          "Read the bar height against the scale (each line is 2).",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v9-hist-2",
      difficulty: "standard",
      prompt: "How many learners sat the test altogether?",
      diagram: SCORES,
      answer: { type: "numeric", value: 40 },
      finalAnswer: "$40$",
      steps: [
        s("Frequencies: $6,10,14,8,2$", "Read every bar.", "M1"),
        s("$6+10+14+8+2=40$", "Add the frequencies.", "A1"),
      ],
    }),
    vq({
      key: "v9-hist-3",
      difficulty: "standard",
      prompt: "Which is the modal class?",
      diagram: { ...SCORES, frequencyPolygon: true },
      answer: {
        type: "mcq",
        options: ["10 – 20", "20 – 30", "30 – 40", "40 – 50"],
        correctIndex: 2,
      },
      finalAnswer: "$30-40$",
      steps: [
        s(
          "The tallest bar has frequency 14",
          "Modal class has the highest frequency.",
          "B1",
        ),
        s("It is the class $30-40$", "Read its class limits.", "B1"),
      ],
    }),
    vq({
      key: "v9-hist-4",
      difficulty: "advanced",
      prompt:
        "Estimate the mean mark of the learners using the midpoints of the classes.",
      diagram: { ...SCORES, frequencyPolygon: true },
      answer: { type: "numeric", value: 32.5, tolerance: 0.1 },
      finalAnswer: "$32.5$ marks",
      steps: [
        s(
          "Midpoints: $15,25,35,45,55$",
          "Find the middle of each class.",
          "B1",
        ),
        s(
          "$\\sum fx=90+250+490+360+110=1300$",
          "Multiply midpoint by frequency and add.",
          "M1",
        ),
        s("$\\sum f=40$", "Total frequency.", "B1"),
        s("Mean $=\\dfrac{1300}{40}=32.5$", "Divide.", "A1"),
      ],
    }),
  ],
});

/** Grade 9 visual practice: lines, trigonometry, enlargement, solids and histograms. */
export const visual9: GradeExtras = {
  algebra: { concepts: { "equation-of-a-straight-line": [lineGraphs] } },
  measurements: { concepts: { "volume-of-solids": [solids] } },
  geometry: {
    concepts: {
      trigonometry: [sohCahToa],
      "similarity-and-enlargement": [enlargement],
    },
  },
  "data-handling-and-probability": {
    concepts: { "data-interpretation-grouped-data": [histograms] },
  },
};
