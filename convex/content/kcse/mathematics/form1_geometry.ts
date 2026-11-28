import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

const angles = makeConcept({
  slug: "angles-and-plane-figures",
  title: "Angles and plane figures",
  summary:
    "Classify angles, use complementary and supplementary angles, and apply the angle sum of triangles and polygons.",
  lesson: {
    objectives: [
      "Identify acute, right, obtuse, straight and reflex angles",
      "Use complementary and supplementary angle facts",
      "Apply the triangle angle sum of $180^\\circ$",
      "Find interior angle sums of polygons",
    ],
    explanation: [
      "Angles are measured in degrees. An acute angle is less than $90^\\circ$, a right angle is exactly $90^\\circ$, an obtuse angle is between $90^\\circ$ and $180^\\circ$, a straight angle is $180^\\circ$ and a reflex angle is greater than $180^\\circ$ but less than $360^\\circ$.",
      "Two angles are complementary if they add to $90^\\circ$, and supplementary if they add to $180^\\circ$. Angles on a straight line are supplementary, and the three angles of a triangle always add to $180^\\circ$.",
      "For any polygon with $n$ sides, the sum of the interior angles is $(n-2)\\times180^\\circ$. For example, a quadrilateral has $(4-2)\\times180^\\circ=360^\\circ$, and a regular polygon has equal interior angles, so each angle is the sum divided by $n$.",
    ],
    keyFacts: [
      {
        title: "Triangle sum",
        statement: "The interior angles of a triangle add to $180^\\circ$.",
      },
      {
        title: "Polygon sum",
        statement:
          "Interior angle sum $=(n-2)\\times180^\\circ$ for an $n$-sided polygon.",
      },
      {
        title: "Complementary and supplementary",
        statement:
          "Complementary angles sum to $90^\\circ$; supplementary angles sum to $180^\\circ$.",
      },
    ],
    workedExample: {
      problem:
        "Two angles of a triangle are $50^\\circ$ and $60^\\circ$. Find the third angle.",
      steps: [
        "Triangle angles add to $180^\\circ$.",
        "Third angle $=180^\\circ-50^\\circ-60^\\circ$.",
        "$=70^\\circ$.",
      ],
      answer: "$70^\\circ$",
    },
    commonMistakes: [
      "Using $360^\\circ$ for a triangle instead of $180^\\circ$",
      "Forgetting to subtract $2$ from the number of sides before multiplying by $180^\\circ$",
      "Calling an angle of exactly $90^\\circ$ obtuse",
    ],
    realLifeLink:
      "Angles are used in construction, navigation, map reading, sports field markings and design.",
  },
  principles: [
    {
      kind: "law",
      title: "Triangle angle sum",
      statement: "The three interior angles of a triangle add to $180^\\circ$.",
    },
    {
      kind: "formula",
      title: "Polygon interior angles",
      statement: "Sum $=(n-2)\\times180^\\circ$.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-math-angles-1",
      "foundation",
      "Find the complement of an angle of $35^\\circ$.",
      num(55, "°"),
      "$55^\\circ$",
      [
        "Complementary angles add to $90^\\circ$: $90^\\circ-35^\\circ=55^\\circ$.",
      ],
    ),
    q1(
      "kcse-f1-math-angles-2",
      "standard",
      "Two angles of a triangle are $50^\\circ$ and $60^\\circ$. Find the third angle.",
      num(70, "°"),
      "$70^\\circ$",
      ["$180^\\circ-50^\\circ-60^\\circ=70^\\circ$."],
    ),
    bq({
      key: "kcse-f1-math-angles-3",
      difficulty: "standard",
      prompt:
        "Find the sum of the interior angles of a hexagon and the size of each interior angle of a regular hexagon.",
      answer: text(["720°; 120° each", "$720^\\circ$; $120^\\circ$ each"]),
      finalAnswer: "$720^\\circ$; each angle $=120^\\circ$",
      steps: [
        [
          "Find the angle sum",
          "Hexagon has $n=6$ sides: $(6-2)\\times180^\\circ=4\\times180^\\circ=720^\\circ$.",
          "M1",
        ],
        [
          "Find each angle",
          "A regular hexagon has equal angles: $720^\\circ\\div6=120^\\circ$.",
          "A1",
        ],
      ],
    }),
  ],
});

const coordinates = makeConcept({
  slug: "coordinates-and-graphs",
  title: "Coordinates and linear graphs",
  summary:
    "Plot and name points on the coordinate plane, find gradients and write equations of straight lines in the form $y=mx+c$.",
  lesson: {
    objectives: [
      "Read and plot ordered pairs $(x,y)$",
      "Identify the four quadrants",
      "Calculate gradient from two points or a graph",
      "Write the equation of a line as $y=mx+c$",
    ],
    explanation: [
      "A coordinate plane has a horizontal $x$-axis and a vertical $y$-axis meeting at the origin $(0,0)$. A point is written as $(x,y)$: move $x$ units along the $x$-axis, then $y$ units parallel to the $y$-axis. The plane is divided into four quadrants; quadrant I is where both $x$ and $y$ are positive.",
      "The gradient $m$ of a straight line measures steepness: $m=\\frac{\\text{rise}}{\\text{run}}=\\frac{y_2-y_1}{x_2-x_1}$. A positive gradient rises to the right, a negative gradient falls to the right, and zero gradient is horizontal.",
      "Every straight line can be written as $y=mx+c$, where $m$ is the gradient and $c$ is the $y$-intercept, the value of $y$ where the line crosses the $y$-axis. For example, a line with gradient $2$ crossing the $y$-axis at $5$ has equation $y=2x+5$.",
    ],
    keyFacts: [
      {
        title: "Ordered pair",
        statement:
          "$(x,y)$ means $x$ along the horizontal axis and $y$ along the vertical axis.",
      },
      {
        title: "Gradient",
        statement: "$m=\\frac{y_2-y_1}{x_2-x_1}$.",
      },
      {
        title: "Line equation",
        statement: "$y=mx+c$, with $m$ the gradient and $c$ the $y$-intercept.",
      },
    ],
    workedExample: {
      problem: "Find the gradient of the line through $(1,2)$ and $(3,8)$.",
      steps: [
        "Use $m=\\frac{y_2-y_1}{x_2-x_1}$.",
        "$m=\\frac{8-2}{3-1}=\\frac{6}{2}$.",
        "$m=3$.",
      ],
      answer: "$m=3$",
    },
    commonMistakes: [
      "Reversing the coordinates as $(y,x)$ when plotting",
      "Dividing run by rise instead of rise by run for gradient",
      "Confusing the $y$-intercept with the $x$-intercept",
    ],
    realLifeLink:
      "Coordinates and graphs are used in maps, GPS navigation, business charts and science experiments.",
  },
  principles: [
    {
      kind: "formula",
      title: "Gradient",
      statement: "$m=\\frac{\\text{rise}}{\\text{run}}$.",
    },
    {
      kind: "definition",
      title: "Coordinate",
      statement:
        "An ordered pair $(x,y)$ locates a point by horizontal then vertical displacement from the origin.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-math-coordinates-1",
      "foundation",
      "In which quadrant is the point $(3,-2)$?",
      mcq(["Quadrant I", "Quadrant II", "Quadrant III", "Quadrant IV"], 3),
      "Quadrant IV",
      ["$x>0$ and $y<0$ places the point in Quadrant IV."],
    ),
    q1(
      "kcse-f1-math-coordinates-2",
      "standard",
      "Find the gradient of the line through $(1,2)$ and $(3,8)$.",
      num(3),
      "$m=3$",
      ["$m=\\frac{8-2}{3-1}=\\frac{6}{2}=3$."],
    ),
    bq({
      key: "kcse-f1-math-coordinates-3",
      difficulty: "standard",
      prompt:
        "A straight line has gradient $2$ and crosses the $y$-axis at $5$. Write its equation and find the value of $y$ when $x=4$.",
      answer: text(["y=2x+5; y=13", "$y=2x+5$; $y=13$ when $x=4$"]),
      finalAnswer: "$y=2x+5$; when $x=4$, $y=13$",
      steps: [
        [
          "Write the equation",
          "$y=mx+c$ with $m=2$ and $c=5$, so $y=2x+5$.",
          "M1",
        ],
        ["Substitute $x=4$", "$y=2(4)+5=8+5=13$.", "A1"],
      ],
    }),
  ],
});

export const kcseMathF1GeometryStrands: StrandSeed[] = [
  {
    slug: "geometry",
    title: "Geometry",
    subStrands: [
      {
        slug: "angles-and-plane-figures",
        title: "Angles and plane figures",
        description:
          "Angle types, complementary and supplementary angles, and polygon angle sums.",
        concepts: [angles],
      },
      {
        slug: "coordinates-and-graphs",
        title: "Coordinates and graphs",
        description:
          "Coordinate plane, quadrants, gradient and equations of straight lines.",
        concepts: [coordinates],
      },
    ],
  },
];
