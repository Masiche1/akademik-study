import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, table, text } from "../../_bulk.ts";

/* KCSE Form 1 Mathematics expansion B.
 * Extends the existing strands with: properties of triangles; angles formed
 * by parallel lines and transversals; circles (parts, circumference and
 * area); composite plane figures, parallelogram and trapezium areas;
 * bearings and map scales; and data handling with basic probability.
 * Question keys use the prefix kcmath-b-. */

const triangleProps = makeConcept({
  slug: "properties-of-triangles",
  title: "Properties of triangles",
  summary:
    "Classify triangles by sides and angles, use the exterior angle property and triangle inequalities, and find unknown angles and sides.",
  lesson: {
    objectives: [
      "Classify triangles as equilateral, isosceles or scalene and acute, right or obtuse",
      "Use the exterior angle property of a triangle",
      "Apply the triangle inequality",
      "Find unknown angles and sides in triangles",
    ],
    explanation: [
      "Triangles are named by their sides: equilateral (three equal sides and three $60^\\circ$ angles), isosceles (two equal sides and two equal base angles) and scalene (no equal sides). They are also named by angles: acute (all angles less than $90^\\circ$), right (one $90^\\circ$ angle) and obtuse (one angle greater than $90^\\circ$).",
      "The exterior angle of a triangle equals the sum of the two interior angles opposite to it. Equivalently, an exterior angle and its adjacent interior angle sum to $180^\\circ$. This property lets us find angles without measuring inside the triangle.",
      "Three lengths can form a triangle only if the sum of any two is greater than the third — for example $3, 4, 5$ works but $2, 3, 6$ does not because $2+3 < 6$. The perimeter is the sum of all three sides.",
    ],
    keyFacts: [
      {
        title: "Exterior angle",
        statement:
          "An exterior angle equals the sum of the two interior opposite angles.",
      },
      {
        title: "Isosceles",
        statement: "Two equal sides mean two equal base angles.",
      },
      {
        title: "Triangle inequality",
        statement:
          "The sum of any two sides must be greater than the third side.",
      },
    ],
    workedExample: {
      problem:
        "Two interior angles of a triangle are $45^\\circ$ and $65^\\circ$. Find the exterior angle at the third vertex.",
      steps: [
        "The exterior angle at a vertex equals the sum of the two interior opposite angles.",
        "$45^\\circ + 65^\\circ = 110^\\circ$.",
      ],
      answer: "$110^\\circ$",
    },
    commonMistakes: [
      "Confusing the exterior angle with the adjacent interior angle — they sum to $180^\\circ$, not equal each other",
      "Forgetting that isosceles triangles have two equal base angles, not the vertex angle",
      "Testing only one pair of sides for the triangle inequality",
    ],
    realLifeLink:
      "Roof trusses, bridges and bicycle frames are built from triangles because they are rigid; surveyors use triangle properties to measure distances indirectly.",
  },
  principles: [
    {
      kind: "law",
      title: "Exterior angle property",
      statement:
        "An exterior angle of a triangle equals the sum of the interior angles opposite it.",
    },
    {
      kind: "definition",
      title: "Types of triangles",
      statement:
        "By sides: equilateral, isosceles, scalene. By angles: acute, right, obtuse.",
    },
    {
      kind: "property",
      title: "Triangle inequality",
      statement:
        "Three lengths form a triangle only if each pair sums to more than the third length.",
    },
  ],
  questions: [
    q1(
      "kcmath-b-tri-01",
      "foundation",
      "What is the size of each angle in an equilateral triangle?",
      num(60, "°"),
      "$60^\\circ$",
      ["All three angles are equal: $180^\\circ \\div 3 = 60^\\circ$."],
    ),
    bq({
      key: "kcmath-b-tri-02",
      difficulty: "foundation",
      prompt:
        "In an isosceles triangle two angles are each $65^\\circ$. Find the third angle.",
      answer: num(50, "°"),
      finalAnswer: "$50^\\circ$",
      steps: [
        [
          "Use the triangle angle sum",
          "The third angle $= 180^\\circ - 2 \\times 65^\\circ$.",
          "M1",
        ],
        ["Evaluate", "$= 180^\\circ - 130^\\circ = 50^\\circ$.", "A1"],
      ],
    }),
    q1(
      "kcmath-b-tri-03",
      "foundation",
      "Which of these triangles is scalene?",
      mcq(
        [
          "Sides $5, 5, 5$",
          "Sides $4, 4, 6$",
          "Sides $3, 5, 7$",
          "Sides $6, 6, 6$",
        ],
        2,
      ),
      "Sides $3, 5, 7$",
      ["Scalene means all sides are different."],
    ),
    q1(
      "kcmath-b-tri-04",
      "foundation",
      "Two angles of a triangle are $90^\\circ$ and $45^\\circ$. Find the third angle.",
      num(45, "°"),
      "$45^\\circ$",
      ["$180^\\circ - 90^\\circ - 45^\\circ = 45^\\circ$."],
    ),
    q1(
      "kcmath-b-tri-05",
      "foundation",
      "What is the sum of the three exterior angles of any triangle?",
      num(360, "°"),
      "$360^\\circ$",
      ["One exterior angle at each vertex; together they make a full turn."],
    ),
    q1(
      "kcmath-b-tri-06",
      "foundation",
      "Which set of lengths CANNOT form a triangle?",
      mcq(["$3, 4, 5$", "$5, 6, 8$", "$2, 3, 6$", "$7, 8, 9$"], 2),
      "$2, 3, 6$",
      ["$2+3=5 < 6$, so the triangle inequality fails."],
    ),
    q1(
      "kcmath-b-tri-07",
      "foundation",
      "A median of a triangle joins a vertex to…",
      mcq(
        [
          "The opposite side at any point",
          "The midpoint of the opposite side",
          "The midpoint of another side",
          "The centre of the triangle",
        ],
        1,
      ),
      "The midpoint of the opposite side",
      ["By definition a median meets the opposite side at its midpoint."],
    ),
    q1(
      "kcmath-b-tri-08",
      "foundation",
      "An angle bisector of a triangle divides an angle into…",
      mcq(
        [
          "Two equal angles",
          "Two supplementary angles",
          "Two right angles",
          "A right angle and an acute angle",
        ],
        0,
      ),
      "Two equal angles",
      ["'Bisect' means cut into two equal parts."],
    ),
    q1(
      "kcmath-b-tri-09",
      "foundation",
      "The altitude of a triangle is the perpendicular from a vertex to…",
      mcq(
        [
          "The nearest vertex",
          "The opposite side",
          "The midpoint of a side",
          "The exterior angle",
        ],
        1,
      ),
      "The opposite side",
      [
        "The altitude is perpendicular to the opposite side (or its extension).",
      ],
    ),
    q1(
      "kcmath-b-tri-10",
      "foundation",
      "A triangle with angles $40^\\circ$, $60^\\circ$ and $80^\\circ$ is classified as…",
      mcq(["Right-angled", "Obtuse", "Acute", "Equilateral"], 2),
      "Acute",
      ["All angles are less than $90^\\circ$."],
    ),
    q1(
      "kcmath-b-tri-11",
      "standard",
      "Find the perimeter of a triangle with sides $5$ cm, $7$ cm and $9$ cm.",
      num(21, "cm"),
      "$21$ cm",
      ["$5+7+9=21$ cm."],
    ),
    bq({
      key: "kcmath-b-tri-12",
      difficulty: "standard",
      prompt:
        "An isosceles triangle has perimeter $30$ cm and its equal sides are $9$ cm each. Find the base.",
      answer: num(12, "cm"),
      finalAnswer: "$12$ cm",
      steps: [
        ["Subtract the equal sides", "Base $= 30 - 2 \\times 9$.", "M1"],
        ["Evaluate", "$= 30 - 18 = 12$ cm.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-tri-13",
      difficulty: "standard",
      prompt:
        "The angles of a triangle are in the ratio $1:2:3$. Find the largest angle.",
      answer: num(90, "°"),
      finalAnswer: "$90^\\circ$",
      steps: [
        [
          "Find one part",
          "Total parts $=6$; each part $=180^\\circ\\div6=30^\\circ$.",
          "M1",
        ],
        [
          "Find the largest angle",
          "Largest $=3$ parts $=3 \\times 30^\\circ=90^\\circ$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath-b-tri-14",
      difficulty: "standard",
      prompt:
        "One angle of a triangle is $110^\\circ$ and the other two are equal. Find each of the equal angles.",
      answer: num(35, "°"),
      finalAnswer: "$35^\\circ$ each",
      steps: [
        ["Find the remaining sum", "$180^\\circ-110^\\circ=70^\\circ$.", "M1"],
        ["Share equally", "$70^\\circ\\div2=35^\\circ$.", "A1"],
      ],
    }),
    q1(
      "kcmath-b-tri-15",
      "standard",
      "An exterior angle of a triangle is $120^\\circ$. Find the adjacent interior angle.",
      num(60, "°"),
      "$60^\\circ$",
      [
        "Exterior and adjacent interior angles sum to $180^\\circ$: $180^\\circ-120^\\circ=60^\\circ$.",
      ],
    ),
    bq({
      key: "kcmath-b-tri-16",
      difficulty: "standard",
      prompt:
        "In triangle $ABC$, $\\hat{A}=50^\\circ$ and $\\hat{B}=60^\\circ$. Find the exterior angle at $C$.",
      answer: num(110, "°"),
      finalAnswer: "$110^\\circ$",
      steps: [
        [
          "Find the interior angle at $C$",
          "$\\hat{C}=180^\\circ-50^\\circ-60^\\circ=70^\\circ$.",
          "M1",
        ],
        [
          "Find the exterior angle",
          "Exterior $=180^\\circ-70^\\circ=110^\\circ$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath-b-tri-17",
      "standard",
      "A median of a triangle divides it into two triangles that are equal in…",
      mcq(["Perimeter", "Area", "Base length", "Height"], 1),
      "Area",
      [
        "The two smaller triangles share the same height and equal bases, so their areas are equal.",
      ],
    ),
    bq({
      key: "kcmath-b-tri-18",
      difficulty: "standard",
      prompt:
        "The angles of a triangle are $2x$, $3x$ and $4x$ degrees. Find the value of $x$.",
      answer: num(20),
      finalAnswer: "$x=20$",
      steps: [
        ["Use the angle sum", "$2x+3x+4x=180$, so $9x=180$.", "M1"],
        ["Solve", "$x=20$.", "A1"],
      ],
    }),
    q1(
      "kcmath-b-tri-19",
      "standard",
      "An isosceles triangle has a vertex angle of $40^\\circ$. Find each base angle.",
      num(70, "°"),
      "$70^\\circ$ each",
      ["Base angles $=(180^\\circ-40^\\circ)\\div2=70^\\circ$."],
    ),
    q1(
      "kcmath-b-tri-20",
      "advanced",
      "In triangle $ABC$, $\\hat{A}=40^\\circ$, $\\hat{B}=60^\\circ$ and $\\hat{C}=80^\\circ$. Which side is the longest?",
      mcq(
        [
          "$AB$ (opposite $C$)",
          "$BC$ (opposite $A$)",
          "$AC$ (opposite $B$)",
          "All sides are equal",
        ],
        0,
      ),
      "$AB$ (opposite $C$)",
      ["The longest side is opposite the largest angle, $\\hat{C}=80^\\circ$."],
    ),
    bq({
      key: "kcmath-b-tri-21",
      difficulty: "advanced",
      prompt:
        "The sides of a triangle are in the ratio $3:4:5$ and its perimeter is $24$ cm. Find the longest side.",
      answer: num(10, "cm"),
      finalAnswer: "$10$ cm",
      steps: [
        [
          "Find one part",
          "Total parts $=12$; one part $=24\\div12=2$ cm.",
          "M1",
        ],
        [
          "Find the longest side",
          "Longest $=5$ parts $=5\\times2=10$ cm.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath-b-tri-22",
      difficulty: "advanced",
      prompt:
        "The exterior angle of a triangle is $135^\\circ$ and one interior opposite angle is $55^\\circ$. Find the other interior opposite angle.",
      answer: num(80, "°"),
      finalAnswer: "$80^\\circ$",
      steps: [
        [
          "Use the exterior angle property",
          "Other angle $=135^\\circ-55^\\circ$.",
          "M1",
        ],
        ["Evaluate", "$=80^\\circ$.", "A1"],
      ],
    }),
  ],
});

const parallelLines = makeConcept({
  slug: "parallel-lines-and-transversals",
  title: "Parallel lines and transversals",
  summary:
    "Identify angle types formed when a transversal cuts parallel lines and use angle properties to find unknowns.",
  lesson: {
    objectives: [
      "Identify vertically opposite, corresponding, alternate and co-interior angles",
      "Use angle properties on parallel lines",
      "Find unknown angles using algebra",
      "Apply angle facts at a point and on a straight line",
    ],
    explanation: [
      "When a transversal crosses two parallel lines it creates several angle pairs. Vertically opposite angles (opposite each other at an intersection) are always equal. Angles on a straight line sum to $180^\\circ$, and angles at a point sum to $360^\\circ$.",
      "With parallel lines: corresponding angles (same position at each intersection, like the letter $F$) are equal; alternate interior angles (between the lines, on opposite sides of the transversal, like a $Z$) are equal; co-interior angles (between the lines, on the same side of the transversal, like a $C$) are supplementary — they sum to $180^\\circ$.",
      "These facts solve problems with algebra: if corresponding angles are $(3x+20)^\\circ$ and $70^\\circ$, then $3x+20=70$, giving $x=\\frac{50}{3}$... but with co-interior angles $(5x-10)^\\circ$ and $(3x+30)^\\circ$ we write $5x-10+3x+30=180$, giving $8x=160$ and $x=20$.",
    ],
    keyFacts: [
      {
        title: "Vertically opposite",
        statement: "Angles opposite each other at an intersection are equal.",
      },
      {
        title: "Corresponding",
        statement: "Corresponding angles on parallel lines are equal.",
      },
      {
        title: "Alternate interior",
        statement: "Alternate interior angles on parallel lines are equal.",
      },
      {
        title: "Co-interior",
        statement: "Co-interior angles on parallel lines sum to $180^\\circ$.",
      },
    ],
    workedExample: {
      problem:
        "Two parallel lines are cut by a transversal. Co-interior angles are $(5x-10)^\\circ$ and $(3x+30)^\\circ$. Find $x$.",
      steps: [
        "Co-interior angles sum to $180^\\circ$: $5x-10+3x+30=180$.",
        "Simplify: $8x+20=180$, so $8x=160$.",
        "$x=20$.",
      ],
      answer: "$x=20$",
    },
    commonMistakes: [
      "Using 'equal' for co-interior angles — they are supplementary, not equal",
      "Applying parallel-line facts when the lines are not parallel",
      "Mixing up corresponding and alternate angles positions",
    ],
    realLifeLink:
      "Railway tracks, ladder rungs, window frames and road markings all use parallel lines; these angle facts are how surveyors and builders check alignment.",
  },
  principles: [
    {
      kind: "law",
      title: "Parallel line angle facts",
      statement:
        "Corresponding and alternate interior angles are equal; co-interior angles are supplementary.",
    },
    {
      kind: "law",
      title: "Angles at a point",
      statement:
        "Angles around a point sum to $360^\\circ$; angles on a straight line sum to $180^\\circ$.",
    },
  ],
  questions: [
    q1(
      "kcmath-b-par-01",
      "foundation",
      "Two angles are vertically opposite. One is $65^\\circ$. What is the other?",
      num(65, "°"),
      "$65^\\circ$",
      ["Vertically opposite angles are equal."],
    ),
    bq({
      key: "kcmath-b-par-02",
      difficulty: "foundation",
      prompt:
        "Two angles on a straight line are $110^\\circ$ and $x$. Find $x$.",
      answer: num(70, "°"),
      finalAnswer: "$70^\\circ$",
      steps: [
        ["Use the straight-line sum", "$110^\\circ + x = 180^\\circ$.", "M1"],
        ["Solve", "$x = 70^\\circ$.", "A1"],
      ],
    }),
    q1(
      "kcmath-b-par-03",
      "foundation",
      "An angle on a straight line measures $135^\\circ$. Find the adjacent angle.",
      num(45, "°"),
      "$45^\\circ$",
      ["$180^\\circ - 135^\\circ = 45^\\circ$."],
    ),
    q1(
      "kcmath-b-par-04",
      "foundation",
      "When a transversal cuts two parallel lines, corresponding angles are…",
      mcq(["Supplementary", "Equal", "Complementary", "Always $90^\\circ$"], 1),
      "Equal",
      ["Corresponding angles on parallel lines are equal."],
    ),
    q1(
      "kcmath-b-par-05",
      "foundation",
      "Alternate interior angles lie…",
      mcq(
        [
          "On the same side of the transversal, outside the lines",
          "On opposite sides of the transversal, between the lines",
          "On the same side, between the lines",
          "Outside both lines",
        ],
        1,
      ),
      "On opposite sides of the transversal, between the lines",
      ["That is the definition of alternate interior angles."],
    ),
    q1(
      "kcmath-b-par-06",
      "foundation",
      "If two lines are parallel, co-interior angles are…",
      text(["supplementary", "equal", "complementary"]),
      "Supplementary",
      ["They sum to $180^\\circ$."],
    ),
    q1(
      "kcmath-b-par-07",
      "foundation",
      "Two angles are complementary. One is $40^\\circ$. What is the other?",
      num(50, "°"),
      "$50^\\circ$",
      [
        "Complementary angles sum to $90^\\circ$: $90^\\circ-40^\\circ=50^\\circ$.",
      ],
    ),
    q1(
      "kcmath-b-par-08",
      "standard",
      "Two parallel lines are cut by a transversal. A corresponding angle to an angle of $115^\\circ$ is…",
      num(115, "°"),
      "$115^\\circ$",
      ["Corresponding angles on parallel lines are equal."],
    ),
    bq({
      key: "kcmath-b-par-09",
      difficulty: "standard",
      prompt:
        "Co-interior angles formed by a transversal on parallel lines are $3x$ and $2x+30$ degrees. Find $x$.",
      answer: num(30),
      finalAnswer: "$x=30$",
      steps: [
        [
          "Write the equation",
          "Co-interior angles sum to $180^\\circ$: $3x+2x+30=180$.",
          "M1",
        ],
        ["Solve", "$5x=150$, so $x=30$.", "A1"],
      ],
    }),
    q1(
      "kcmath-b-par-10",
      "standard",
      "Alternate interior angles on parallel lines are $x$ and $65^\\circ$. Find $x$.",
      num(65, "°"),
      "$65^\\circ$",
      ["Alternate interior angles are equal."],
    ),
    bq({
      key: "kcmath-b-par-11",
      difficulty: "standard",
      prompt:
        "Corresponding angles on parallel lines are $(2x+10)^\\circ$ and $70^\\circ$. Find $x$.",
      answer: num(30),
      finalAnswer: "$x=30$",
      steps: [
        ["Set the angles equal", "$2x+10=70$.", "M1"],
        ["Solve", "$2x=60$, so $x=30$.", "A1"],
      ],
    }),
    q1(
      "kcmath-b-par-12",
      "standard",
      "A transversal makes a $50^\\circ$ angle with one of two parallel lines. Find the co-interior angle on the same side.",
      num(130, "°"),
      "$130^\\circ$",
      [
        "Co-interior angles sum to $180^\\circ$: $180^\\circ-50^\\circ=130^\\circ$.",
      ],
    ),
    bq({
      key: "kcmath-b-par-13",
      difficulty: "standard",
      prompt:
        "Three angles around a point measure $80^\\circ$, $110^\\circ$ and $x$. Find $x$.",
      answer: num(170, "°"),
      finalAnswer: "$170^\\circ$",
      steps: [
        ["Use the point sum", "$80^\\circ+110^\\circ+x=360^\\circ$.", "M1"],
        ["Solve", "$x=360^\\circ-190^\\circ=170^\\circ$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-par-14",
      difficulty: "standard",
      prompt:
        "A line parallel to the base of a triangle passes through the vertex opposite the base, cutting the sides. Using parallel-line angle facts, the exterior angle at that vertex equals the sum of which angles?",
      answer: text([
        "the two interior angles at the base",
        "the two base angles",
        "the two interior opposite angles",
      ]),
      finalAnswer: "The two interior opposite (base) angles",
      steps: [
        [
          "Apply the exterior angle property",
          "The exterior angle equals the sum of the two interior opposite angles.",
          "M1",
        ],
        [
          "Identify them",
          "With the parallel line, those are the two base angles of the triangle.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath-b-par-15",
      difficulty: "standard",
      prompt: "An angle is twice its complement. Find the angle.",
      answer: num(60, "°"),
      finalAnswer: "$60^\\circ$",
      steps: [
        [
          "Write the equation",
          "Let the complement be $x$: $2x + x = 90$.",
          "M1",
        ],
        ["Solve", "$3x=90$, so $x=60^\\circ$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-par-16",
      difficulty: "advanced",
      prompt:
        "Corresponding angles on parallel lines measure $(3x+20)^\\circ$ and $(2x+40)^\\circ$. Find $x$.",
      answer: num(20),
      finalAnswer: "$x=20$",
      steps: [
        ["Set the angles equal", "$3x+20=2x+40$.", "M1"],
        ["Solve", "$x=20$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-par-17",
      difficulty: "advanced",
      prompt:
        "Co-interior angles on parallel lines measure $(5x-10)^\\circ$ and $(3x+30)^\\circ$. Find $x$.",
      answer: num(20),
      finalAnswer: "$x=20$",
      steps: [
        ["Write the equation", "$5x-10+3x+30=180$.", "M1"],
        ["Solve", "$8x=160$, so $x=20$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-par-18",
      difficulty: "advanced",
      prompt:
        "Alternate interior angles on parallel lines measure $(7y-5)^\\circ$ and $(3y+35)^\\circ$. Find $y$.",
      answer: num(10),
      finalAnswer: "$y=10$",
      steps: [
        ["Set the angles equal", "$7y-5=3y+35$.", "M1"],
        ["Solve", "$4y=40$, so $y=10$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-par-19",
      difficulty: "advanced",
      prompt:
        "Corresponding angles on parallel lines measure $4a$ degrees and $(6a-20)$ degrees. Find $a$.",
      answer: num(10),
      finalAnswer: "$a=10$",
      steps: [
        ["Set the angles equal", "$4a=6a-20$.", "M1"],
        ["Solve", "$20=2a$, so $a=10$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-par-20",
      difficulty: "advanced",
      prompt:
        "Three angles on one side of a straight line measure $x$, $2x$ and $3x$ degrees. Find the largest angle.",
      answer: num(90, "°"),
      finalAnswer: "$90^\\circ$",
      steps: [
        [
          "Use the straight-line sum",
          "$x+2x+3x=180$, so $6x=180$ and $x=30$.",
          "M1",
        ],
        ["Find the largest", "Largest $=3x=90^\\circ$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-par-21",
      difficulty: "advanced",
      prompt:
        "A corresponding angle is $4x$ degrees and its pair is $(3x+25)$ degrees. Find the value of the angle.",
      answer: num(100, "°"),
      finalAnswer: "$100^\\circ$",
      steps: [
        ["Set the angles equal", "$4x=3x+25$, so $x=25$.", "M1"],
        ["Find the angle", "$4x=4 \\times 25=100^\\circ$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-par-22",
      difficulty: "advanced",
      prompt:
        "Four angles around a point are in the ratio $1:2:3:4$. Find the largest angle.",
      answer: num(160, "°"),
      finalAnswer: "$160^\\circ$",
      steps: [
        [
          "Find one part",
          "Total parts $=10$; each part $=360^\\circ\\div10=36^\\circ$.",
          "M1",
        ],
        [
          "Find the largest",
          "Largest $=4$ parts $=4\\times36^\\circ=160^\\circ$.",
          "A1",
        ],
      ],
    }),
  ],
});

const circles = makeConcept({
  slug: "circles-circumference-and-area",
  title: "Circles: circumference and area",
  summary:
    "Identify parts of a circle, and use $C=\\pi d$, $C=2\\pi r$ and $A=\\pi r^2$ with $\\pi=\\frac{22}{7}$ or $3.14$.",
  lesson: {
    objectives: [
      "Name the radius, diameter, chord, tangent, arc and sector of a circle",
      "Calculate circumference using $C=\\pi d$ or $C=2\\pi r$",
      "Calculate area using $A=\\pi r^2$",
      "Solve for radius or diameter given circumference or area",
    ],
    explanation: [
      "A circle has a centre and every point on its edge is the same distance, the radius $r$, from the centre. The diameter $d$ passes through the centre and equals $2r$. A chord joins two points on the circle; a tangent touches the circle at exactly one point; an arc is part of the circumference; a sector is the region bounded by two radii and an arc.",
      "The circumference (distance around) is $C=\\pi d = 2\\pi r$. The area is $A=\\pi r^2$. Use $\\pi=\\frac{22}{7}$ when the radius or diameter is a multiple of $7$, and $\\pi=3.14$ otherwise. For example, $r=7$ gives $C=2\\times\\frac{22}{7}\\times7=44$ cm and $A=\\frac{22}{7}\\times49=154$ cm².",
      "To reverse the formulae: given $C$, find $d=C/\\pi$ then $r=d/2$; given $A$, find $r=\\sqrt{A/\\pi}$. A semicircle's curved length is half the circumference, and its area is half the circle's area; a quarter circle uses one quarter.",
    ],
    keyFacts: [
      {
        title: "Circumference",
        statement: "$C=\\pi d=2\\pi r$.",
      },
      {
        title: "Area",
        statement: "$A=\\pi r^2$.",
      },
      {
        title: "Pi",
        statement: "$\\pi \\approx \\frac{22}{7}$ or $3.14$.",
      },
      {
        title: "Parts",
        statement: "Radius, diameter, chord, tangent, arc, sector, centre.",
      },
    ],
    workedExample: {
      problem:
        "Find the area of a circle of radius $14$ cm, using $\\pi=\\frac{22}{7}$.",
      steps: [
        "$A=\\pi r^2=\\frac{22}{7}\\times14^2$.",
        "$=\\frac{22}{7}\\times196=22\\times28$.",
        "$=616$ cm².",
      ],
      answer: "$616$ cm²",
    },
    commonMistakes: [
      "Using diameter instead of radius in $A=\\pi r^2$",
      "Forgetting to square the radius before multiplying by $\\pi$",
      "Confusing circumference (a length) with area (square units)",
    ],
    realLifeLink:
      "Wheels, plates, drums and roundabouts are circles — odometers count revolutions, and painters estimate circular surfaces by area.",
  },
  principles: [
    {
      kind: "formula",
      title: "Circumference",
      statement: "$C=\\pi d=2\\pi r$.",
    },
    {
      kind: "formula",
      title: "Area of a circle",
      statement: "$A=\\pi r^2$.",
    },
    {
      kind: "definition",
      title: "Tangent",
      statement:
        "A tangent is a line that touches a circle at exactly one point.",
    },
  ],
  questions: [
    q1(
      "kcmath-b-cir-01",
      "foundation",
      "A circle has diameter $14$ cm. What is its radius?",
      num(7, "cm"),
      "$7$ cm",
      ["Radius $=$ diameter $\\div 2 = 14\\div2=7$ cm."],
    ),
    q1(
      "kcmath-b-cir-02",
      "foundation",
      "A circle has radius $6$ cm. What is its diameter?",
      num(12, "cm"),
      "$12$ cm",
      ["Diameter $=2r=2\\times6=12$ cm."],
    ),
    q1(
      "kcmath-b-cir-03",
      "foundation",
      "Find the circumference of a circle with diameter $7$ cm, using $\\pi=\\frac{22}{7}$.",
      num(22, "cm"),
      "$22$ cm",
      ["$C=\\pi d=\\frac{22}{7}\\times7=22$ cm."],
    ),
    q1(
      "kcmath-b-cir-04",
      "foundation",
      "The line joining the centre of a circle to a point on its circumference is called the…",
      mcq(["Diameter", "Radius", "Chord", "Tangent"], 1),
      "Radius",
      ["The radius is the distance from centre to circumference."],
    ),
    q1(
      "kcmath-b-cir-05",
      "foundation",
      "A chord of a circle is…",
      mcq(
        [
          "A line touching the circle once",
          "A line joining two points on the circle",
          "A line through the centre",
          "Half the circumference",
        ],
        1,
      ),
      "A line joining two points on the circle",
      ["That is the definition of a chord."],
    ),
    q1(
      "kcmath-b-cir-06",
      "foundation",
      "A tangent to a circle touches it at…",
      mcq(
        ["Two points", "Exactly one point", "Three points", "Every point"],
        1,
      ),
      "Exactly one point",
      ["A tangent touches at one point only."],
    ),
    q1(
      "kcmath-b-cir-07",
      "foundation",
      "Find the circumference of a circle of radius $14$ cm, using $\\pi=\\frac{22}{7}$.",
      num(88, "cm"),
      "$88$ cm",
      ["$C=2\\pi r=2\\times\\frac{22}{7}\\times14=88$ cm."],
    ),
    q1(
      "kcmath-b-cir-08",
      "foundation",
      "An arc of a circle is…",
      mcq(
        [
          "A straight line inside the circle",
          "A part of the circumference",
          "A line through the centre",
          "The area inside",
        ],
        1,
      ),
      "A part of the circumference",
      ["An arc is a section of the circle's edge."],
    ),
    q1(
      "kcmath-b-cir-09",
      "foundation",
      "A sector of a circle is bounded by…",
      mcq(
        [
          "Two chords and an arc",
          "Two radii and an arc",
          "A diameter and a tangent",
          "Two tangents",
        ],
        1,
      ),
      "Two radii and an arc",
      ["A sector looks like a slice of the circle."],
    ),
    bq({
      key: "kcmath-b-cir-10",
      difficulty: "standard",
      prompt:
        "A circle has circumference $44$ cm. Find its diameter, using $\\pi=\\frac{22}{7}$.",
      answer: num(14, "cm"),
      finalAnswer: "$14$ cm",
      steps: [
        ["Use $C=\\pi d$", "$44=\\frac{22}{7}\\times d$.", "M1"],
        [
          "Solve for $d$",
          "$d=44\\div\\frac{22}{7}=44\\times\\frac{7}{22}=14$ cm.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath-b-cir-11",
      "standard",
      "Find the circumference of a circle of radius $21$ cm, using $\\pi=\\frac{22}{7}$.",
      num(132, "cm"),
      "$132$ cm",
      ["$C=2\\times\\frac{22}{7}\\times21=2\\times22\\times3=132$ cm."],
    ),
    q1(
      "kcmath-b-cir-12",
      "standard",
      "Find the circumference of a circle of diameter $35$ cm, using $\\pi=\\frac{22}{7}$.",
      num(110, "cm"),
      "$110$ cm",
      ["$C=\\frac{22}{7}\\times35=22\\times5=110$ cm."],
    ),
    q1(
      "kcmath-b-cir-13",
      "standard",
      "Find the area of a circle of radius $7$ cm, using $\\pi=\\frac{22}{7}$.",
      num(154, "cm²"),
      "$154$ cm²",
      [
        "$A=\\frac{22}{7}\\times7^2=\\frac{22}{7}\\times49=22\\times7=154$ cm².",
      ],
    ),
    q1(
      "kcmath-b-cir-14",
      "standard",
      "Find the area of a circle of radius $14$ cm, using $\\pi=\\frac{22}{7}$.",
      num(616, "cm²"),
      "$616$ cm²",
      ["$A=\\frac{22}{7}\\times196=22\\times28=616$ cm²."],
    ),
    q1(
      "kcmath-b-cir-15",
      "standard",
      "Find the area of a circle of radius $3.5$ cm, using $\\pi=\\frac{22}{7}$.",
      num(38.5, "cm²"),
      "$38.5$ cm²",
      ["$A=\\frac{22}{7}\\times3.5^2=\\frac{22}{7}\\times12.25=38.5$ cm²."],
    ),
    bq({
      key: "kcmath-b-cir-16",
      difficulty: "standard",
      prompt:
        "A circle has area $154$ cm². Find its radius, using $\\pi=\\frac{22}{7}$.",
      answer: num(7, "cm"),
      finalAnswer: "$7$ cm",
      steps: [
        [
          "Use $A=\\pi r^2$",
          "$154=\\frac{22}{7}r^2$, so $r^2=154\\times\\frac{7}{22}=49$.",
          "M1",
        ],
        ["Find $r$", "$r=\\sqrt{49}=7$ cm.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-cir-17",
      difficulty: "standard",
      prompt:
        "Find the circumference of a semicircle of radius $7$ cm, using $\\pi=\\frac{22}{7}$.",
      answer: num(36, "cm"),
      finalAnswer: "$36$ cm",
      steps: [
        [
          "Find the curved part",
          "Half circumference $=\\frac{1}{2}\\times2\\pi r=\\pi r=\\frac{22}{7}\\times7=22$ cm.",
          "M1",
        ],
        ["Add the diameter", "$22+14=36$ cm.", "A1"],
      ],
      notes: [
        "The boundary of a semicircular region includes the straight diameter.",
      ],
    }),
    q1(
      "kcmath-b-cir-18",
      "standard",
      "Find the area of a quarter circle of radius $14$ cm, using $\\pi=\\frac{22}{7}$.",
      num(154, "cm²"),
      "$154$ cm²",
      ["Full area $=616$ cm²; quarter $=616\\div4=154$ cm²."],
    ),
    q1(
      "kcmath-b-cir-19",
      "advanced",
      "Which is greater: the circumference of a circle of radius $7$ cm, or the perimeter of a square of side $7$ cm? Use $\\pi=\\frac{22}{7}$.",
      mcq(
        [
          "The square's perimeter",
          "The circle's circumference",
          "They are equal",
          "Cannot be told",
        ],
        1,
      ),
      "The circle's circumference",
      [
        "Circle $C=2\\times\\frac{22}{7}\\times7=44$ cm; square $P=4\\times7=28$ cm.",
      ],
    ),
    bq({
      key: "kcmath-b-cir-20",
      difficulty: "advanced",
      prompt:
        "A bicycle wheel has radius $0.35$ m. How far does the bicycle move in one complete revolution of the wheel? Use $\\pi=\\frac{22}{7}$.",
      answer: num(2.2, "m"),
      finalAnswer: "$2.2$ m",
      steps: [
        [
          "One revolution = one circumference",
          "$C=2\\pi r=2\\times\\frac{22}{7}\\times0.35$.",
          "M1",
        ],
        ["Evaluate", "$=2\\times22\\times0.05=2.2$ m.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-cir-21",
      difficulty: "advanced",
      prompt:
        "Two concentric circles have radii $7$ cm and $14$ cm. Find the area of the ring between them, using $\\pi=\\frac{22}{7}$.",
      answer: num(462, "cm²"),
      finalAnswer: "$462$ cm²",
      steps: [
        [
          "Subtract the areas",
          "Ring area $=\\pi(14^2-7^2)=\\frac{22}{7}(196-49)=\\frac{22}{7}\\times147$.",
          "M1",
        ],
        ["Evaluate", "$=22\\times21=462$ cm².", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-cir-22",
      difficulty: "advanced",
      prompt:
        "Find the area of a circle of radius $3.5$ cm, using $\\pi=3.14$.",
      answer: num(38.5, "cm²", 0.2),
      finalAnswer: "About $38.5$ cm²",
      steps: [
        ["Apply the formula", "$A=3.14\\times3.5^2=3.14\\times12.25$.", "M1"],
        ["Evaluate", "$\\approx38.5$ cm².", "A1"],
      ],
    }),
  ],
});

const composite = makeConcept({
  slug: "composite-figures-and-trapezium",
  title: "Composite figures, parallelogram and trapezium",
  summary:
    "Find areas of parallelograms, trapeziums and composite shapes made of rectangles, triangles and circles.",
  lesson: {
    objectives: [
      "Find the area of a parallelogram and a trapezium",
      "Find areas of composite (combined) plane figures",
      "Find perimeters of composite figures",
      "Use circle formulae inside composite figures",
    ],
    explanation: [
      "A parallelogram has area $A = bh$ where $b$ is the base and $h$ the perpendicular height — not the slant side. A trapezium has two parallel sides $a$ and $b$ and height $h$, with area $A = \\frac{1}{2}(a+b)h$.",
      "Composite figures are shapes made by joining or cutting simple shapes. To find the area, split the figure into rectangles, triangles, parallelograms, trapeziums or circles, find each area and add them — or subtract a removed part from the whole. For example, an L-shape is two rectangles; a rectangular frame is the outer rectangle minus the inner rectangle.",
      "The height used in area formulae must be perpendicular to the base. When a figure has a sloping side, find the perpendicular height before applying the formula.",
    ],
    keyFacts: [
      {
        title: "Parallelogram",
        statement: "Area $= bh$ (base times perpendicular height).",
      },
      {
        title: "Trapezium",
        statement:
          "Area $= \\frac{1}{2}(a+b)h$ where $a,b$ are the parallel sides.",
      },
      {
        title: "Composite figures",
        statement:
          "Split into simple shapes, find each area, then add or subtract.",
      },
    ],
    workedExample: {
      problem:
        "Find the area of a trapezium with parallel sides $8$ cm and $12$ cm and height $5$ cm.",
      steps: [
        "$A=\\frac{1}{2}(a+b)h=\\frac{1}{2}(8+12)\\times5$.",
        "$=\\frac{1}{2}\\times20\\times5=50$ cm².",
      ],
      answer: "$50$ cm²",
    },
    commonMistakes: [
      "Using the slant side of a parallelogram as the height",
      "Forgetting the $\\frac{1}{2}$ in the trapezium formula",
      "Adding areas when a part is removed — subtract instead",
    ],
    realLifeLink:
      "Fields, roofs, road signs and floor plans are often irregular shapes whose areas are found by splitting them into rectangles, triangles and circles.",
  },
  principles: [
    {
      kind: "formula",
      title: "Area of a parallelogram",
      statement: "$A=bh$.",
    },
    {
      kind: "formula",
      title: "Area of a trapezium",
      statement: "$A=\\frac{1}{2}(a+b)h$.",
    },
    {
      kind: "principle",
      title: "Composite areas",
      statement:
        "Area of a composite figure = sum or difference of the areas of its parts.",
    },
  ],
  questions: [
    q1(
      "kcmath-b-com-01",
      "foundation",
      "Find the area of a parallelogram with base $12$ cm and perpendicular height $5$ cm.",
      num(60, "cm²"),
      "$60$ cm²",
      ["$A=bh=12\\times5=60$ cm²."],
    ),
    bq({
      key: "kcmath-b-com-02",
      difficulty: "foundation",
      prompt:
        "Find the area of a trapezium with parallel sides $8$ cm and $12$ cm and height $5$ cm.",
      answer: num(50, "cm²"),
      finalAnswer: "$50$ cm²",
      steps: [
        ["Apply the formula", "$A=\\frac{1}{2}(8+12)\\times5$.", "M1"],
        ["Evaluate", "$=\\frac{1}{2}\\times20\\times5=50$ cm².", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-com-03",
      difficulty: "foundation",
      prompt:
        "An L-shaped figure is made of two rectangles: one $8$ cm by $5$ cm and another $4$ cm by $3$ cm. Find its total area.",
      answer: num(52, "cm²"),
      finalAnswer: "$52$ cm²",
      steps: [
        ["Find each area", "$8\\times5=40$ and $4\\times3=12$ cm².", "M1"],
        ["Add", "$40+12=52$ cm².", "A1"],
      ],
    }),
    q1(
      "kcmath-b-com-04",
      "foundation",
      "Find the area of a square of side $7$ cm.",
      num(49, "cm²"),
      "$49$ cm²",
      ["$A=s^2=7^2=49$ cm²."],
    ),
    q1(
      "kcmath-b-com-05",
      "foundation",
      "Find the area of a rectangle $9$ cm long and $7$ cm wide.",
      num(63, "cm²"),
      "$63$ cm²",
      ["$A=lw=9\\times7=63$ cm²."],
    ),
    q1(
      "kcmath-b-com-06",
      "foundation",
      "Find the area of a parallelogram with base $15$ cm and height $8$ cm.",
      num(120, "cm²"),
      "$120$ cm²",
      ["$A=bh=15\\times8=120$ cm²."],
    ),
    q1(
      "kcmath-b-com-07",
      "foundation",
      "Find the area of a trapezium with parallel sides $6$ cm and $10$ cm and height $4$ cm.",
      num(32, "cm²"),
      "$32$ cm²",
      ["$A=\\frac{1}{2}(6+10)\\times4=\\frac{1}{2}\\times16\\times4=32$ cm²."],
    ),
    q1(
      "kcmath-b-com-08",
      "foundation",
      "Which formula gives the area of a trapezium with parallel sides $a$ and $b$ and height $h$?",
      mcq(["$bh$", "$\\frac{1}{2}(a+b)h$", "$(a+b)h$", "$\\frac{1}{2}bh$"], 1),
      "$\\frac{1}{2}(a+b)h$",
      ["Average the parallel sides, then multiply by the height."],
    ),
    q1(
      "kcmath-b-com-09",
      "foundation",
      "The height of a parallelogram used in its area formula must be…",
      mcq(
        [
          "The slant side",
          "The perpendicular distance between the parallel sides",
          "Half the base",
          "The longest side",
        ],
        1,
      ),
      "The perpendicular distance between the parallel sides",
      ["Area uses perpendicular height, not the slant side."],
    ),
    bq({
      key: "kcmath-b-com-10",
      difficulty: "standard",
      prompt:
        "Find the area of a trapezium with parallel sides $5$ cm and $9$ cm and height $6$ cm.",
      answer: num(42, "cm²"),
      finalAnswer: "$42$ cm²",
      steps: [
        ["Apply the formula", "$A=\\frac{1}{2}(5+9)\\times6$.", "M1"],
        ["Evaluate", "$=\\frac{1}{2}\\times14\\times6=42$ cm².", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-com-11",
      difficulty: "standard",
      prompt:
        "A rectangular plot $12$ m by $8$ m has a square flower bed $4$ m by $4$ m removed from one corner. Find the remaining area.",
      answer: num(80, "m²"),
      finalAnswer: "$80$ m²",
      steps: [
        [
          "Find both areas",
          "Plot $=12\\times8=96$ m²; bed $=4\\times4=16$ m².",
          "M1",
        ],
        ["Subtract", "$96-16=80$ m².", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-com-12",
      difficulty: "standard",
      prompt:
        "A composite figure is a square of side $10$ cm with a triangle of base $10$ cm and height $6$ cm attached on top. Find the total area.",
      answer: num(130, "cm²"),
      finalAnswer: "$130$ cm²",
      steps: [
        [
          "Find each area",
          "Square $=10^2=100$ cm²; triangle $=\\frac{1}{2}\\times10\\times6=30$ cm².",
          "M1",
        ],
        ["Add", "$100+30=130$ cm².", "A1"],
      ],
    }),
    q1(
      "kcmath-b-com-13",
      "standard",
      "Find the area of a parallelogram with base $14$ cm and height $9$ cm.",
      num(126, "cm²"),
      "$126$ cm²",
      ["$A=bh=14\\times9=126$ cm²."],
    ),
    bq({
      key: "kcmath-b-com-14",
      difficulty: "standard",
      prompt:
        "Find the area of a trapezium with parallel sides $11$ cm and $7$ cm and height $8$ cm.",
      answer: num(72, "cm²"),
      finalAnswer: "$72$ cm²",
      steps: [
        ["Apply the formula", "$A=\\frac{1}{2}(11+7)\\times8$.", "M1"],
        ["Evaluate", "$=\\frac{1}{2}\\times18\\times8=72$ cm².", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-com-15",
      difficulty: "standard",
      prompt:
        "A rectangular field $30$ m by $20$ m contains a semicircular pond of radius $7$ m. Find the area of the field outside the pond, using $\\pi=\\frac{22}{7}$.",
      answer: num(523, "m²"),
      finalAnswer: "$523$ m²",
      steps: [
        [
          "Find both areas",
          "Field $=30\\times20=600$ m²; pond $=\\frac{1}{2}\\times\\frac{22}{7}\\times7^2=77$ m².",
          "M1",
        ],
        ["Subtract", "$600-77=523$ m².", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-com-16",
      difficulty: "standard",
      prompt:
        "Two rectangles measure $15$ cm by $10$ cm and $8$ cm by $6$ cm. Find the sum of their areas.",
      answer: num(198, "cm²"),
      finalAnswer: "$198$ cm²",
      steps: [
        ["Find each area", "$150$ cm² and $48$ cm².", "M1"],
        ["Add", "$150+48=198$ cm².", "A1"],
      ],
    }),
    q1(
      "kcmath-b-com-17",
      "standard",
      "A parallelogram has adjacent sides $9$ cm and $13$ cm. Find its perimeter.",
      num(44, "cm"),
      "$44$ cm",
      ["Perimeter $=2(9+13)=44$ cm."],
    ),
    bq({
      key: "kcmath-b-com-18",
      difficulty: "advanced",
      prompt:
        "A composite figure is a rectangle $16$ cm by $10$ cm with a triangle of base $16$ cm and height $5$ cm on top. Find the total area.",
      answer: num(200, "cm²"),
      finalAnswer: "$200$ cm²",
      steps: [
        [
          "Find each area",
          "Rectangle $=160$ cm²; triangle $=\\frac{1}{2}\\times16\\times5=40$ cm².",
          "M1",
        ],
        ["Add", "$160+40=200$ cm².", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-com-19",
      difficulty: "advanced",
      prompt:
        "A shape consists of a trapezium with parallel sides $8$ cm and $12$ cm, height $6$ cm, and a triangle with base $8$ cm and height $6$ cm. Find the total area.",
      answer: num(84, "cm²"),
      finalAnswer: "$84$ cm²",
      steps: [
        [
          "Find each area",
          "Trapezium $=\\frac{1}{2}(8+12)\\times6=60$ cm²; triangle $=\\frac{1}{2}\\times8\\times6=24$ cm².",
          "M1",
        ],
        ["Add", "$60+24=84$ cm².", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-com-20",
      difficulty: "advanced",
      prompt:
        "A photo frame is a rectangle $20$ cm by $15$ cm with a rectangular opening $16$ cm by $11$ cm. Find the area of the frame.",
      answer: num(124, "cm²"),
      finalAnswer: "$124$ cm²",
      steps: [
        ["Find both areas", "Outer $=300$ cm²; opening $=176$ cm².", "M1"],
        ["Subtract", "$300-176=124$ cm².", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-com-21",
      difficulty: "advanced",
      prompt:
        "A rectangular garden $25$ m by $18$ m has a circular flower bed of radius $7$ m at the centre. Find the area of the garden outside the bed, using $\\pi=\\frac{22}{7}$.",
      answer: num(296, "m²"),
      finalAnswer: "$296$ m²",
      steps: [
        [
          "Find both areas",
          "Garden $=450$ m²; bed $=\\frac{22}{7}\\times49=154$ m².",
          "M1",
        ],
        ["Subtract", "$450-154=296$ m².", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-com-22",
      difficulty: "advanced",
      prompt:
        "Three square tiles have sides $5$ cm, $7$ cm and $9$ cm. Find the sum of their areas.",
      answer: num(155, "cm²"),
      finalAnswer: "$155$ cm²",
      steps: [
        ["Find each area", "$25+49+81$ cm².", "M1"],
        ["Add", "$=155$ cm².", "A1"],
      ],
    }),
  ],
});

const bearings = makeConcept({
  slug: "bearings-and-map-scales",
  title: "Bearings and map scales",
  summary:
    "Measure and describe directions using three-figure bearings, find back bearings, and use map scales and grid references.",
  lesson: {
    objectives: [
      "Define a bearing and the three-figure bearing convention",
      "Convert compass descriptions to bearings and back",
      "Find back (reverse) bearings",
      "Use map scales to convert map distances to real distances and use grid references",
    ],
    explanation: [
      "A bearing is the angle measured clockwise from the north line. Bearings are always written as three figures: north is $000^\\circ$, east is $090^\\circ$, south is $180^\\circ$ and west is $270^\\circ$. A direction $30^\\circ$ east of north is bearing $030^\\circ$; $60^\\circ$ west of south is $180^\\circ+60^\\circ=240^\\circ$.",
      "The back bearing — the direction from B back to A when the bearing from A to B is known — is found by adding $180^\\circ$ (or subtracting $180^\\circ$ if the result exceeds $360^\\circ$, then reducing below $360^\\circ$). For example, if A→B is $060^\\circ$, then B→A is $060^\\circ+180^\\circ=240^\\circ$.",
      "A map scale like $1:50\\,000$ means $1$ cm on the map represents $50\\,000$ cm $=500$ m on the ground. To convert, multiply the map distance by the scale denominator and convert units. Grid references name a square on a grid, such as column $D$, row $7$ written as $D7$.",
    ],
    keyFacts: [
      {
        title: "Bearing",
        statement:
          "Angle measured clockwise from north; always written as three figures, e.g. $045^\\circ$.",
      },
      {
        title: "Cardinal bearings",
        statement:
          "$N=000^\\circ$, $E=090^\\circ$, $S=180^\\circ$, $W=270^\\circ$.",
      },
      {
        title: "Back bearing",
        statement: "Add or subtract $180^\\circ$ to reverse a bearing.",
      },
      {
        title: "Map scale",
        statement:
          "Scale $1:n$ means $1$ unit on the map equals $n$ units on the ground.",
      },
    ],
    workedExample: {
      problem:
        "A hiker walks on a bearing of $060^\\circ$. What bearing must she use to return to the start?",
      steps: [
        "The return direction is the back bearing: $060^\\circ+180^\\circ$.",
        "$=240^\\circ$.",
      ],
      answer: "$240^\\circ$",
    },
    commonMistakes: [
      "Writing bearings as two figures instead of three ($45^\\circ$ instead of $045^\\circ$)",
      "Measuring bearings anticlockwise instead of clockwise from north",
      "Forgetting to convert the scale denominator to the same units before multiplying",
    ],
    realLifeLink:
      "Navigators, pilots and hikers use bearings to describe direction; maps and GPS use scales and grid references to locate places precisely.",
  },
  principles: [
    {
      kind: "convention",
      title: "Three-figure bearings",
      statement:
        "Bearings are measured clockwise from north and written with three digits.",
    },
    {
      kind: "formula",
      title: "Map scale",
      statement: "Ground distance = map distance × scale denominator.",
    },
  ],
  questions: [
    q1(
      "kcmath-b-bear-01",
      "foundation",
      "A bearing is measured clockwise from…",
      mcq(
        [
          "The east line",
          "The north line",
          "The south line",
          "The previous direction",
        ],
        1,
      ),
      "The north line",
      ["Bearings always start from north, measured clockwise."],
    ),
    q1(
      "kcmath-b-bear-02",
      "foundation",
      "What is the bearing of due east?",
      num(90),
      "$090^\\circ$",
      ["East is $90^\\circ$ clockwise from north."],
    ),
    q1(
      "kcmath-b-bear-03",
      "foundation",
      "What is the bearing of due south?",
      num(180),
      "$180^\\circ$",
      ["South is $180^\\circ$ clockwise from north."],
    ),
    q1(
      "kcmath-b-bear-04",
      "foundation",
      "What is the bearing of due west?",
      num(270),
      "$270^\\circ$",
      ["West is $270^\\circ$ clockwise from north."],
    ),
    q1(
      "kcmath-b-bear-05",
      "foundation",
      "Which is the correct way to write a bearing of forty-five degrees?",
      mcq(["$45^\\circ$", "$045^\\circ$", "$450^\\circ$", "$0.45^\\circ$"], 1),
      "$045^\\circ$",
      ["Bearings are always written as three figures."],
    ),
    q1(
      "kcmath-b-bear-06",
      "foundation",
      "A direction described as 'north-east' has a bearing of…",
      mcq(["$045^\\circ$", "$090^\\circ$", "$135^\\circ$", "$225^\\circ$"], 0),
      "$045^\\circ$",
      [
        "North-east is halfway between north ($000^\\circ$) and east ($090^\\circ$).",
      ],
    ),
    q1(
      "kcmath-b-bear-07",
      "foundation",
      "The bearing of due north is…",
      num(0),
      "$000^\\circ$",
      ["North is the starting direction, $000^\\circ$."],
    ),
    bq({
      key: "kcmath-b-bear-08",
      difficulty: "standard",
      prompt: "Write the bearing for a direction $30^\\circ$ east of north.",
      answer: num(30),
      finalAnswer: "$030^\\circ$",
      steps: [
        [
          "Measure from north",
          "$30^\\circ$ clockwise from north is already the bearing.",
          "M1",
        ],
        ["Write three figures", "$030^\\circ$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-bear-09",
      difficulty: "standard",
      prompt: "Write the bearing for a direction $60^\\circ$ west of south.",
      answer: num(240),
      finalAnswer: "$240^\\circ$",
      steps: [
        [
          "Start from south",
          "South is bearing $180^\\circ$; moving $60^\\circ$ towards the west adds $60^\\circ$: $180^\\circ+60^\\circ$.",
          "M1",
        ],
        ["Evaluate", "$=240^\\circ$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-bear-10",
      difficulty: "standard",
      prompt: "Write the bearing for a direction $45^\\circ$ east of west.",
      answer: num(315),
      finalAnswer: "$315^\\circ$",
      steps: [
        [
          "Start from west",
          "West is $270^\\circ$; going clockwise past north adds $45^\\circ$: $270^\\circ+45^\\circ$.",
          "M1",
        ],
        ["Evaluate", "$=315^\\circ$.", "A1"],
      ],
    }),
    q1(
      "kcmath-b-bear-11",
      "standard",
      "The bearing from A to B is $060^\\circ$. What is the bearing from B back to A?",
      num(240),
      "$240^\\circ$",
      ["Back bearing $=060^\\circ+180^\\circ=240^\\circ$."],
    ),
    bq({
      key: "kcmath-b-bear-12",
      difficulty: "standard",
      prompt: "Write the bearing for a direction $120^\\circ$ east of south.",
      answer: num(300),
      finalAnswer: "$300^\\circ$",
      steps: [
        [
          "Start from south",
          "South is $180^\\circ$; add $120^\\circ$ clockwise: $180^\\circ+120^\\circ$.",
          "M1",
        ],
        ["Evaluate", "$=300^\\circ$.", "A1"],
      ],
    }),
    q1(
      "kcmath-b-bear-13",
      "standard",
      "A bearing of $135^\\circ$ points in which compass direction?",
      mcq(["North-east", "South-east", "South-west", "North-west"], 1),
      "South-east",
      ["$135^\\circ$ is between south ($180^\\circ$) and east ($090^\\circ$)."],
    ),
    q1(
      "kcmath-b-bear-14",
      "standard",
      "On a map with scale $1:50\\,000$, $1$ cm represents how many metres on the ground?",
      num(500, "m"),
      "$500$ m",
      ["$50\\,000$ cm $=500$ m."],
    ),
    q1(
      "kcmath-b-bear-15",
      "standard",
      "On a map with scale $1:100\\,000$, a road measures $3$ cm. What is the real distance?",
      num(3, "km"),
      "$3$ km",
      ["$3\\times100\\,000$ cm $=300\\,000$ cm $=3$ km."],
    ),
    bq({
      key: "kcmath-b-bear-16",
      difficulty: "advanced",
      prompt:
        "Express a bearing of $300^\\circ$ as an angle from a cardinal direction.",
      answer: text([
        "60° west of north",
        "$60^\\circ$ west of north",
        "60 degrees west of north",
      ]),
      finalAnswer: "$60^\\circ$ west of north",
      steps: [
        [
          "Find the angle back to north",
          "$360^\\circ-300^\\circ=60^\\circ$ anticlockwise from north.",
          "M1",
        ],
        ["Describe it", "$60^\\circ$ west of north.", "A1"],
      ],
    }),
    q1(
      "kcmath-b-bear-17",
      "advanced",
      "A hiker walks $5$ km on bearing $090^\\circ$ then $3$ km on bearing $180^\\circ$. The general direction of the end point from the start is…",
      mcq(["North-east", "South-east", "South-west", "North-west"], 1),
      "South-east",
      ["East then south of east gives a south-easterly overall direction."],
    ),
    bq({
      key: "kcmath-b-bear-18",
      difficulty: "advanced",
      prompt:
        "The bearing of B from A is $200^\\circ$. Find the bearing of A from B.",
      answer: num(20),
      finalAnswer: "$020^\\circ$",
      steps: [
        ["Apply the back bearing", "$200^\\circ-180^\\circ=20^\\circ$.", "M1"],
        ["Write three figures", "$020^\\circ$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-bear-19",
      difficulty: "advanced",
      prompt:
        "On a map with scale $1:25\\,000$, two towns are $8$ cm apart. Find the real distance.",
      answer: num(2, "km"),
      finalAnswer: "$2$ km",
      steps: [
        ["Multiply by the scale", "$8\\times25\\,000=200\\,000$ cm.", "M1"],
        ["Convert to km", "$200\\,000$ cm $=2$ km.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-b-bear-20",
      difficulty: "advanced",
      prompt:
        "The bearing of A from B is $120^\\circ$. Find the bearing of B from A.",
      answer: num(300),
      finalAnswer: "$300^\\circ$",
      steps: [
        ["Apply the back bearing", "$120^\\circ+180^\\circ=300^\\circ$.", "M1"],
        ["State the bearing", "$300^\\circ$.", "A1"],
      ],
    }),
    q1(
      "kcmath-b-bear-21",
      "advanced",
      "On a grid map, a school is in column D and row 7. Its grid reference is…",
      text(["D7", "d7", "7D"]),
      "$D7$",
      ["Grid references are written column letter first, then row number."],
    ),
    bq({
      key: "kcmath-b-bear-22",
      difficulty: "advanced",
      prompt:
        "On a school plan each grid square represents $250$ m. Two classrooms are $4$ squares apart. Find the real distance between them.",
      answer: num(1, "km"),
      finalAnswer: "$1$ km",
      steps: [
        ["Multiply squares by the scale", "$4\\times250=1\\,000$ m.", "M1"],
        ["Convert to km", "$1\\,000$ m $=1$ km.", "A1"],
      ],
    }),
  ],
});

const dataTable = table(
  ["Measure", "Formula", "Example"],
  [
    ["Mean", "Sum of values / number of values", "Mean of 2, 4, 6 is 4"],
    ["Median", "Middle value of ordered data", "Median of 1, 3, 5 is 3"],
    ["Mode", "Most frequent value", "Mode of 2, 2, 5 is 2"],
    ["Range", "Highest - lowest", "Range of 2, 4, 6 is 4"],
    ["Probability", "Favourable / total outcomes", "P(head) = 1/2"],
  ],
  "Summary of data measures",
);

const dataHandling = makeConcept({
  slug: "data-handling-and-probability",
  title: "Data handling and probability",
  summary:
    "Organise and interpret data with tally charts, frequency tables and graphs, and find simple theoretical probabilities.",
  lesson: {
    objectives: [
      "Record and interpret data using tally marks and frequency tables",
      "Read and describe pictograms and bar graphs",
      "Calculate theoretical probability as favourable outcomes over total outcomes",
      "Combine simple probabilities of events",
    ],
    explanation: [
      "Data can be recorded with tally marks — four vertical strokes plus a diagonal for five — and organised in a frequency table that lists each value and how often it occurs. A pictogram uses symbols where one symbol may stand for several items; a bar graph uses bar heights to compare frequencies. The mode is the most frequent value, the median the middle value, the mean the average and the range the spread.",
      "Probability measures how likely an event is, from $0$ (impossible) to $1$ (certain). For equally likely outcomes, $P(\\text{event}) = \\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$. A fair die has $6$ outcomes, so $P(\\text{even}) = \\frac{3}{6} = \\frac{1}{2}$; a fair coin gives $P(\\text{head}) = \\frac{1}{2}$.",
      "For two independent events like two coin tosses there are $4$ equally likely outcomes: HH, HT, TH, TT. So $P(\\text{two heads}) = \\frac{1}{4}$ and $P(\\text{at least one head}) = \\frac{3}{4}$. With objects in a bag, count the favourable objects over the total.",
    ],
    keyFacts: [
      {
        title: "Probability",
        statement:
          "$P = \\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$ for equally likely outcomes.",
      },
      {
        title: "Range of probability",
        statement:
          "$0 =$ impossible, $1 =$ certain, $\\frac{1}{2} =$ even chance.",
      },
      {
        title: "Frequency",
        statement:
          "Frequency is the number of times a value occurs in a data set.",
      },
      {
        title: "Tally",
        statement:
          "Five tally marks are written as four verticals plus one diagonal.",
      },
    ],
    workedExample: {
      problem:
        "A bag contains $4$ red and $6$ blue balls. Find the probability of drawing a red ball.",
      steps: [
        "Total balls $=4+6=10$; favourable (red) $=4$.",
        "$P(\\text{red})=\\frac{4}{10}=\\frac{2}{5}$.",
      ],
      answer: "$\\frac{2}{5}$ ($0.4$)",
    },
    commonMistakes: [
      "Inverting the probability fraction — favourable goes on top",
      "Counting outcomes that are not equally likely as if they were",
      "Forgetting that 'not an event' has probability $1-P(\\text{event})$",
    ],
    realLifeLink:
      "Weather forecasts, board games, sports results and insurance all use probability; shops use frequency tables to track which products sell best.",
    diagrams: [dataTable],
  },
  principles: [
    {
      kind: "formula",
      title: "Theoretical probability",
      statement:
        "$P(\\text{event})=\\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$.",
    },
    {
      kind: "law",
      title: "Complement",
      statement: "$P(\\text{not }E)=1-P(E)$.",
    },
  ],
  questions: [
    q1(
      "kcmath-b-dat-01",
      "foundation",
      "Five tally marks are written as…",
      mcq(
        [
          "Five vertical strokes",
          "Four vertical strokes and one diagonal",
          "Two groups of two and one",
          "A cross and four dots",
        ],
        1,
      ),
      "Four vertical strokes and one diagonal",
      ["The fifth tally is drawn diagonally across the first four."],
    ),
    q1(
      "kcmath-b-dat-02",
      "foundation",
      "The frequency of a value is…",
      mcq(
        [
          "Its position in the table",
          "The number of times it occurs",
          "Its largest value",
          "The range of the data",
        ],
        1,
      ),
      "The number of times it occurs",
      ["Frequency counts occurrences."],
    ),
    q1(
      "kcmath-b-dat-03",
      "foundation",
      "Find the mode of $2, 3, 3, 5, 3$.",
      num(3),
      "$3$",
      ["$3$ appears three times, more than any other value."],
    ),
    q1(
      "kcmath-b-dat-04",
      "foundation",
      "Find the range of $4, 9, 2, 15$.",
      num(13),
      "$13$",
      ["Range $=15-2=13$."],
    ),
    q1(
      "kcmath-b-dat-05",
      "foundation",
      "The probability of an impossible event is…",
      num(0),
      "$0$",
      ["Impossible events have probability $0$."],
    ),
    q1(
      "kcmath-b-dat-06",
      "foundation",
      "The probability of a certain event is…",
      num(1),
      "$1$",
      ["Certain events have probability $1$."],
    ),
    q1(
      "kcmath-b-dat-07",
      "foundation",
      "A fair coin is tossed once. What is $P(\\text{head})$?",
      text(["$\\frac{1}{2}$", "1/2", "0.5", "$0.5$"]),
      "$\\frac{1}{2}$",
      ["One favourable outcome out of two equally likely outcomes."],
    ),
    q1(
      "kcmath-b-dat-08",
      "foundation",
      "In a bar graph, the tallest bar represents…",
      mcq(
        [
          "The smallest frequency",
          "The most frequent category",
          "The mean",
          "The range",
        ],
        1,
      ),
      "The most frequent category",
      ["Bar height shows frequency; the tallest bar is the most frequent."],
    ),
    q1(
      "kcmath-b-dat-09",
      "foundation",
      "A pictogram represents data using…",
      mcq(
        ["Tally marks only", "Pictures or symbols", "Fractions", "Angles"],
        1,
      ),
      "Pictures or symbols",
      ["Each symbol stands for one or more items."],
    ),
    bq({
      key: "kcmath-b-dat-10",
      difficulty: "standard",
      prompt:
        "The frequencies of values $1, 2, 3, 4, 5$ in a survey are $3, 7, 5, 2, 1$. Find the total frequency.",
      answer: num(18),
      finalAnswer: "$18$",
      steps: [
        ["Add the frequencies", "$3+7+5+2+1$.", "M1"],
        ["Evaluate", "$=18$ responses.", "A1"],
      ],
    }),
    q1(
      "kcmath-b-dat-11",
      "standard",
      "Find the mean of $6, 10, 14$.",
      num(10),
      "$10$",
      ["Mean $=(6+10+14)\\div3=30\\div3=10$."],
    ),
    q1(
      "kcmath-b-dat-12",
      "standard",
      "Find the median of $3, 7, 9, 11, 15$.",
      num(9),
      "$9$",
      ["The middle (3rd) value of the ordered data is $9$."],
    ),
    q1(
      "kcmath-b-dat-13",
      "standard",
      "Find the mode of $5, 5, 8, 8, 8, 12$.",
      num(8),
      "$8$",
      ["$8$ appears three times, the most of any value."],
    ),
    q1(
      "kcmath-b-dat-14",
      "standard",
      "A fair die is rolled once. What is $P(\\text{rolling a }6)$?",
      text(["$\\frac{1}{6}$", "1/6", "0.167"]),
      "$\\frac{1}{6}$",
      ["One favourable outcome out of six."],
    ),
    q1(
      "kcmath-b-dat-15",
      "standard",
      "A bag has $4$ red and $6$ blue balls. What is $P(\\text{red})$?",
      text(["$\\frac{2}{5}$", "2/5", "0.4"]),
      "$\\frac{2}{5}$",
      ["$\\frac{4}{10}=\\frac{2}{5}$."],
    ),
    q1(
      "kcmath-b-dat-16",
      "standard",
      "A spinner has $8$ equal sectors, $3$ of them red. What is $P(\\text{red})$?",
      text(["$\\frac{3}{8}$", "3/8", "0.375"]),
      "$\\frac{3}{8}$",
      ["Three favourable sectors out of eight."],
    ),
    q1(
      "kcmath-b-dat-17",
      "standard",
      "A fair coin is tossed once. What is $P(\\text{not head})$, i.e. $P(\\text{tail})$?",
      num(0.5),
      "$0.5$",
      ["There is one tail out of two outcomes: $\\frac{1}{2}=0.5$."],
    ),
    q1(
      "kcmath-b-dat-18",
      "advanced",
      "Two fair coins are tossed together. What is $P(\\text{two heads})$?",
      text(["$\\frac{1}{4}$", "1/4", "0.25"]),
      "$\\frac{1}{4}$",
      ["Outcomes: HH, HT, TH, TT — one favourable out of four."],
    ),
    q1(
      "kcmath-b-dat-19",
      "advanced",
      "A fair die is rolled. What is $P(\\text{an even number or a }3)$?",
      text(["$\\frac{2}{3}$", "2/3", "0.667"]),
      "$\\frac{2}{3}$",
      [
        "Even numbers are $2,4,6$ plus $3$ — four favourable outcomes out of six.",
      ],
    ),
    bq({
      key: "kcmath-b-dat-20",
      difficulty: "advanced",
      prompt:
        "A spinner has $12$ equal sectors: $4$ blue, $5$ red and $3$ green. Find $P(\\text{blue})$ in its simplest form.",
      answer: text(["$\\frac{1}{3}$", "1/3"]),
      finalAnswer: "$\\frac{1}{3}$",
      steps: [
        ["Count the outcomes", "$P(\\text{blue})=\\frac{4}{12}$.", "M1"],
        ["Simplify", "$=\\frac{1}{3}$.", "A1"],
      ],
    }),
    q1(
      "kcmath-b-dat-21",
      "advanced",
      "The scores of eight students are $50, 60, 70, 70, 80, 80, 90, 100$. Find the mean.",
      num(75),
      "$75$",
      ["Sum $=600$; mean $=600\\div8=75$."],
    ),
    q1(
      "kcmath-b-dat-22",
      "advanced",
      "Two fair coins are tossed together. What is $P(\\text{at least one head})$?",
      text(["$\\frac{3}{4}$", "3/4", "0.75"]),
      "$\\frac{3}{4}$",
      ["Outcomes HH, HT, TH, TT — three have at least one head."],
    ),
  ],
});

export const kcseMathF1ExpandB: StrandSeed[] = [
  {
    slug: "further-geometry",
    title: "Further Geometry",
    subStrands: [
      {
        slug: "triangles",
        title: "Triangles",
        description:
          "Types of triangles, exterior angles, the triangle inequality and unknown angles.",
        concepts: [triangleProps],
      },
      {
        slug: "parallel-lines",
        title: "Parallel lines and transversals",
        description:
          "Vertically opposite, corresponding, alternate and co-interior angles on parallel lines.",
        concepts: [parallelLines],
      },
      {
        slug: "circles",
        title: "Circles",
        description: "Parts of a circle, circumference and area using pi.",
        concepts: [circles],
      },
    ],
  },
  {
    slug: "measurement-and-data",
    title: "Measurement and Data",
    subStrands: [
      {
        slug: "composite-figures",
        title: "Composite figures",
        description: "Areas of parallelograms, trapeziums and combined shapes.",
        concepts: [composite],
      },
      {
        slug: "bearings-and-maps",
        title: "Bearings and maps",
        description:
          "Three-figure bearings, back bearings, map scales and grid references.",
        concepts: [bearings],
      },
      {
        slug: "data-and-probability",
        title: "Data and probability",
        description:
          "Tally charts, frequency tables, graphs and basic probability.",
        concepts: [dataHandling],
      },
    ],
  },
];
