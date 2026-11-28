import type { GradeExtras } from "../../types.ts";
import { construction, stage } from "../_constructions.ts";
import { makeConcept, s, vq } from "../_helpers.ts";
import {
  circumcircleSteps,
  hexagonSteps,
  incircleSteps,
  inscribedSquareSteps,
  parallelogramSteps,
  rectangleSteps,
  trapeziumSteps,
  triangleSASSteps,
  triangleSSSSteps,
} from "./library_shapes.ts";
import { excircles } from "./excircles.ts";

/* Grade 8: constructing triangles, quadrilaterals and circles step by step */

const sss = triangleSSSSteps(7, 5, 6);
const sas = triangleSASSteps(6, 5);
const square = rectangleSteps(5, 5);
const rectangle = rectangleSteps(6, 4);
const rhombus = parallelogramSteps(5, 5);
const parallelogram = parallelogramSteps(7, 4);
const trapezium = trapeziumSteps();

const shapeConstructions = makeConcept({
  slug: "constructing-triangles-and-quadrilaterals-step-by-step",
  title: "Constructing triangles and quadrilaterals step by step",
  summary:
    "Construct triangles (SSS, SAS) and squares, rectangles, rhombuses, parallelograms and trapeziums with ruler and compass.",
  lesson: {
    objectives: [
      "Construct a triangle given three sides, or two sides and the included angle",
      "Construct a square and a rectangle using a constructed right angle",
      "Construct a rhombus, a parallelogram and a trapezium using a constructed $60^\\circ$ angle",
      "Explain why each construction gives the required shape",
    ],
    explanation: [
      "Start every construction with a rough sketch labelled with the given measurements. Then draw the longest given side as the base.",
      "For quadrilaterals, construct the angle at $A$ first (a right angle for squares and rectangles, $60^\\circ$ here for rhombuses and parallelograms), mark the second side along it, then find the fourth corner with two arcs: one with the length of the top side, one with the length of the right side.",
      "Use the step-by-step pictures below. Each step adds one move with the compass or ruler; the new marks are highlighted.",
    ],
    keyFacts: [
      {
        title: "SSS",
        statement:
          "Base first, then arcs of the other two lengths from its ends.",
      },
      {
        title: "Fourth corner",
        statement:
          "Arcs from $D$ (radius $AB$) and from $B$ (radius $AD$) meet at $C$.",
      },
      {
        title: "Shape check",
        statement:
          "Square: 4 equal sides, $90^\\circ$. Rhombus: 4 equal sides. Parallelogram: opposite sides equal. Trapezium: one pair of parallel sides.",
      },
    ],
    workedExample: {
      problem: "Construct a rectangle $ABCD$ with $AB=6$ cm and $AD=4$ cm.",
      diagram: stage(
        rectangle,
        rectangle.length,
        "All construction arcs are left visible.",
      ),
      steps: [
        "Draw $AB=6$ cm and construct $90^\\circ$ at $A$.",
        "Mark $D$ on the perpendicular with $AD=4$ cm.",
        "Arc of radius 6 cm from $D$ and arc of radius 4 cm from $B$ meet at $C$.",
        "Join $BC$ and $CD$.",
      ],
      answer: "Rectangle $ABCD$; check that $AC=BD\\approx7.2$ cm.",
    },
    commonMistakes: [
      "Swapping the radii when finding the fourth corner",
      "Drawing the angle with a protractor instead of constructing it",
      "Not checking the finished shape (measure the diagonals of a rectangle: they should be equal)",
    ],
    realLifeLink:
      "Carpenters mark out rectangular window frames and check them by measuring that both diagonals are the same length.",
    constructions: [
      construction("Triangle from three sides (SSS)", sss),
      construction(
        "Triangle from two sides and the angle between them (SAS)",
        sas,
      ),
      construction("Square, side 5 cm", square),
      construction("Rectangle 6 cm by 4 cm", rectangle),
      construction("Rhombus, side 5 cm, angle 60°", rhombus),
      construction("Parallelogram 7 cm by 4 cm, angle 60°", parallelogram),
      construction("Trapezium with AB parallel to DC", trapezium),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Parallelogram test",
      statement:
        "A quadrilateral with both pairs of opposite sides equal is a parallelogram.",
    },
    {
      kind: "property",
      title: "Rectangle diagonals",
      statement: "The diagonals of a rectangle are equal.",
    },
    {
      kind: "convention",
      title: "Show construction",
      statement:
        "Leave all arcs visible; do not use a protractor for constructed angles.",
    },
  ],
  questions: [
    vq({
      key: "c8-shape-1",
      difficulty: "foundation",
      prompt:
        "Triangle $ABC$ is being constructed with $AB=7$ cm, $AC=5$ cm and $BC=6$ cm. An arc has been drawn from $A$. What radius should the arc from $B$ have?",
      diagram: stage(sss, 2),
      answer: { type: "numeric", value: 6, unit: "cm" },
      finalAnswer: "$6$ cm",
      steps: [
        s("The arc from $B$ marks points 6 cm from $B$", "$BC=6$ cm.", "B1"),
      ],
    }),
    vq({
      key: "c8-shape-2",
      difficulty: "foundation",
      prompt:
        "Which shape is being constructed? $AB=AD=5$ cm and the angle at $A$ is a constructed right angle.",
      diagram: stage(square, 4),
      answer: {
        type: "mcq",
        options: ["Square", "Rhombus with angle 60°", "Trapezium", "Kite"],
        correctIndex: 0,
      },
      finalAnswer: "A square",
      steps: [
        s(
          "Equal adjacent sides with a $90^\\circ$ angle",
          "All four sides will be 5 cm with right angles.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "c8-shape-3",
      difficulty: "standard",
      prompt:
        "In the rectangle construction, $D$ has been marked. To find $C$, what radius should the arc centred at $D$ have, and what radius should the arc centred at $B$ have?",
      diagram: stage(rectangle, 4),
      answer: {
        type: "mcq",
        options: [
          "From $D$: 6 cm; from $B$: 4 cm",
          "From $D$: 4 cm; from $B$: 6 cm",
          "Both 6 cm",
          "Both 4 cm",
        ],
        correctIndex: 0,
      },
      finalAnswer: "From $D$: $6$ cm, from $B$: $4$ cm",
      steps: [
        s("$DC=AB=6$ cm", "Opposite sides equal.", "M1"),
        s("$BC=AD=4$ cm", "Opposite sides equal.", "A1"),
      ],
    }),
    vq({
      key: "c8-shape-4",
      difficulty: "standard",
      prompt:
        "After constructing the rectangle $ABCD$ ($AB=6$ cm, $AD=4$ cm), the diagonal $AC$ is measured. What length should it be, to 1 decimal place?",
      diagram: stage(rectangle),
      answer: { type: "numeric", value: 7.2, unit: "cm", tolerance: 0.05 },
      finalAnswer: "$AC\\approx7.2$ cm",
      steps: [
        s("$AC^2=6^2+4^2=52$", "Pythagoras in triangle $ABC$.", "M1"),
        s("$AC=\\sqrt{52}=7.2$", "Square root.", "A1"),
      ],
    }),
    vq({
      key: "c8-shape-5",
      difficulty: "standard",
      prompt:
        "Rhombus $ABCD$ has sides 5 cm and angle $DAB=60^\\circ$. How long is the diagonal $BD$?",
      diagram: stage(rhombus),
      answer: { type: "numeric", value: 5, unit: "cm" },
      finalAnswer: "$BD=5$ cm",
      steps: [
        s(
          "$AB=AD=5$ and angle $A=60^\\circ$",
          "Triangle $ABD$ is isosceles with a 60° angle.",
          "M1",
        ),
        s("So triangle $ABD$ is equilateral: $BD=5$", "All angles 60°.", "A1"),
      ],
    }),
    vq({
      key: "c8-shape-6",
      difficulty: "advanced",
      prompt:
        "Parallelogram $ABCD$ has $AB=7$ cm, $AD=4$ cm and angle $A=60^\\circ$. Find its area to 1 decimal place.",
      diagram: stage(parallelogram),
      answer: { type: "numeric", value: 24.2, unit: "cm²", tolerance: 0.1 },
      finalAnswer: "$24.2\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Height $=4\\sin60^\\circ=3.464$",
          "Perpendicular height from $D$.",
          "M1",
        ),
        s("Area $=7\\times3.464$", "Base times height.", "M1"),
        s("$=24.2$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "c8-shape-7",
      difficulty: "advanced",
      prompt:
        "In the trapezium construction, $AXCD$ was made a parallelogram. Which two sides of $ABCD$ are therefore parallel?",
      diagram: stage(trapezium),
      answer: {
        type: "mcq",
        options: [
          "$DC$ and $AB$",
          "$AD$ and $BC$",
          "$AD$ and $DC$",
          "$AB$ and $BC$",
        ],
        correctIndex: 0,
      },
      finalAnswer: "$DC\\parallel AB$",
      steps: [
        s(
          "In parallelogram $AXCD$, $DC\\parallel AX$",
          "Opposite sides of a parallelogram.",
          "M1",
        ),
        s("$AX$ lies along $AB$, so $DC\\parallel AB$", "Same line.", "A1"),
      ],
    }),
    vq({
      key: "c8-shape-8",
      difficulty: "standard",
      prompt:
        "In the SAS construction, $AB=6$ cm, $AC=5$ cm and angle $A=60^\\circ$. Find the length of $BC$ to 1 decimal place.",
      diagram: stage(sas),
      answer: { type: "numeric", value: 5.6, unit: "cm", tolerance: 0.05 },
      finalAnswer: "$BC\\approx5.6$ cm",
      steps: [
        s("$BC^2=6^2+5^2-2(6)(5)\\cos60^\\circ$", "Cosine rule.", "M1"),
        s("$=61-30=31$", "$\\cos60^\\circ=0.5$.", "M1"),
        s("$BC=\\sqrt{31}=5.6$", "Square root.", "A1"),
      ],
      notes: [
        "Students without the cosine rule can measure: the accurate drawing gives about 5.6 cm.",
      ],
    }),
  ],
});

/* ---------- Inscribed and circumscribed circles, regular polygons in circles ---------- */

const circum = circumcircleSteps();
const incircle = incircleSteps();
const hexagon = hexagonSteps(4);
const squareInCircle = inscribedSquareSteps(4);

const circleConstructions = makeConcept({
  slug: "inscribed-and-circumscribed-circles",
  title: "Inscribed and circumscribed circles",
  summary:
    "Construct the circle through a triangle's corners, the circle touching its sides, and regular polygons inside a circle.",
  lesson: {
    objectives: [
      "Construct the circumscribed circle of a triangle using perpendicular bisectors",
      "Construct the inscribed circle of a triangle using angle bisectors",
      "Inscribe a regular hexagon and a square in a circle",
    ],
    explanation: [
      "A circumscribed circle (circumcircle) passes through all three corners of a triangle. Its centre, the circumcentre $O$, is where the perpendicular bisectors of the sides meet, because each bisector is the set of points equidistant from two corners.",
      "An inscribed circle (incircle) sits inside the triangle and touches all three sides. Its centre, the incentre $I$, is where the angle bisectors meet, because each bisector is the set of points equidistant from two sides. The radius is the perpendicular distance from $I$ to a side.",
      "A regular hexagon fits in a circle with each side equal to the radius, so step the compass round the circle six times. For a square, draw two perpendicular diameters.",
    ],
    keyFacts: [
      {
        title: "Circumcentre",
        statement:
          "Meeting point of the perpendicular bisectors of the sides. Radius $=OA=OB=OC$.",
      },
      {
        title: "Incentre",
        statement:
          "Meeting point of the angle bisectors. Radius $=$ perpendicular distance to a side.",
      },
      {
        title: "Right-angled triangle",
        statement: "The circumcentre is the midpoint of the hypotenuse.",
      },
    ],
    workedExample: {
      problem: "Construct the circle that passes through $A$, $B$ and $C$.",
      diagram: stage(
        circum,
        circum.length,
        "Two perpendicular bisectors meet at the circumcentre O.",
      ),
      steps: [
        "Construct the perpendicular bisector of $AB$.",
        "Construct the perpendicular bisector of $BC$; they meet at $O$.",
        "With centre $O$ and radius $OA$, draw the circle.",
      ],
      answer: "The circle through $A$, $B$ and $C$, with centre $O$.",
    },
    commonMistakes: [
      "Mixing up the two: circumcircle uses perpendicular bisectors of sides, incircle uses angle bisectors",
      "Using $IA$ (to a corner) as the incircle radius instead of the perpendicular distance to a side",
      "Changing the compass width while stepping round the circle for a hexagon",
    ],
    realLifeLink:
      "To place a water tank equally far from three homesteads, find the circumcentre of the triangle they make.",
    constructions: [
      construction("Circumscribed circle of a triangle", circum),
      construction("Inscribed circle of a triangle", incircle),
      construction("Regular hexagon inscribed in a circle", hexagon),
      construction("Square inscribed in a circle", squareInCircle),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Perpendicular bisector",
      statement:
        "Points on it are equidistant from the two ends of the segment.",
    },
    {
      kind: "property",
      title: "Angle bisector",
      statement: "Points on it are equidistant from the two arms of the angle.",
    },
    {
      kind: "property",
      title: "Hexagon in a circle",
      statement:
        "Each side of a regular hexagon inscribed in a circle equals the radius.",
    },
  ],
  questions: [
    vq({
      key: "c8-circ-1",
      difficulty: "foundation",
      prompt:
        "To construct the circle passing through all three corners of triangle $ABC$, which lines must you construct first?",
      diagram: stage(circum, 1),
      answer: {
        type: "mcq",
        options: [
          "Perpendicular bisectors of two sides",
          "Bisectors of two angles",
          "Two medians",
          "Two altitudes",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Perpendicular bisectors of two sides",
      steps: [
        s(
          "They meet at a point equidistant from all three corners",
          "Each bisector is equidistant from two corners.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "c8-circ-2",
      difficulty: "foundation",
      prompt:
        "The angle bisectors of $A$ and $B$ meet at $I$. What is $I$ the centre of?",
      diagram: stage(incircle, 3),
      answer: {
        type: "mcq",
        options: [
          "The inscribed circle, touching all three sides",
          "The circumscribed circle, through all three corners",
          "Side $AB$",
          "The triangle's largest angle",
        ],
        correctIndex: 0,
      },
      finalAnswer: "The inscribed circle (incircle)",
      steps: [
        s(
          "$I$ is equidistant from all three sides",
          "Points on an angle bisector are equidistant from its arms.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "c8-circ-3",
      difficulty: "standard",
      prompt:
        "A regular hexagon is inscribed in a circle of radius 4 cm. Find the perimeter of the hexagon.",
      diagram: stage(hexagon),
      answer: { type: "numeric", value: 24, unit: "cm" },
      finalAnswer: "$24$ cm",
      steps: [
        s(
          "Each side $=$ radius $=4$ cm",
          "The compass width was not changed.",
          "M1",
        ),
        s("$6\\times4=24$", "Six sides.", "A1"),
      ],
    }),
    vq({
      key: "c8-circ-4",
      difficulty: "standard",
      prompt:
        "A right-angled triangle has sides 6 cm, 8 cm and 10 cm. Find the radius of its circumscribed circle.",
      answer: { type: "numeric", value: 5, unit: "cm" },
      finalAnswer: "$5$ cm",
      steps: [
        s(
          "The circumcentre is the midpoint of the hypotenuse",
          "Angle in a semicircle is $90^\\circ$.",
          "M1",
        ),
        s("$r=10\\div2=5$", "Half the hypotenuse.", "A1"),
      ],
    }),
    vq({
      key: "c8-circ-5",
      difficulty: "advanced",
      prompt:
        "A square $ABCD$ is inscribed in a circle of radius 4 cm, as shown. Find the area of the square.",
      diagram: stage(squareInCircle),
      answer: { type: "numeric", value: 32, unit: "cm²" },
      finalAnswer: "$32\\ \\mathrm{cm}^2$",
      steps: [
        s("$AB^2=4^2+4^2=32$", "Triangle $AOB$ is right-angled at $O$.", "M1"),
        s("Area $=AB^2=32$", "Area of a square is side squared.", "A1"),
      ],
      notes: [
        "Alternative: area $=\\frac{1}{2}d_1d_2=\\frac{1}{2}\\times8\\times8=32$.",
      ],
    }),
    vq({
      key: "c8-circ-6",
      difficulty: "advanced",
      prompt:
        "Triangle $ABC$ has $AB=7$ cm, $BC=6$ cm and $AC=5$ cm. Its area is $14.7\\ \\mathrm{cm}^2$. Using $r=\\dfrac{\\text{area}}{s}$, where $s$ is half the perimeter, find the radius of the inscribed circle to 1 decimal place.",
      diagram: stage(incircle),
      answer: { type: "numeric", value: 1.6, unit: "cm", tolerance: 0.05 },
      finalAnswer: "$r\\approx1.6$ cm",
      steps: [
        s("$s=\\frac{7+6+5}{2}=9$", "Half the perimeter.", "M1"),
        s("$r=14.7\\div9=1.6$", "Substitute.", "A1"),
      ],
      notes: [
        "Check against the accurate drawing: $IN$ measures about 1.6 cm.",
      ],
    }),
  ],
});

export const constructions8: GradeExtras = {
  geometry: {
    concepts: {
      "geometrical-constructions": [
        shapeConstructions,
        circleConstructions,
        excircles,
      ],
    },
  },
};
