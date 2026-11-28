import { construction, stage } from "../_constructions.ts";
import { makeConcept, s, vq } from "../_helpers.ts";
import { excircleSteps } from "./library_excircle.ts";

/* Grade 8: escribed circles (excircles), using triangle AB = 7, BC = 6, AC = 5 cm */

const ex = excircleSteps("B");

export const excircles = makeConcept({
  slug: "escribed-circles",
  title: "Escribed circles (excircles)",
  summary:
    "Construct a circle outside a triangle that touches one side and the other two sides produced.",
  lesson: {
    objectives: [
      "Know that an escribed circle touches one side of a triangle and the other two sides produced",
      "Construct an escribed circle using the bisectors of two exterior angles",
      "Compare escribed, inscribed and circumscribed circles",
    ],
    explanation: [
      "An escribed circle (excircle) lies outside the triangle. It touches one side, and the other two sides after they have been produced (extended). Every triangle has three escribed circles, one opposite each vertex.",
      "Its centre, the excentre $J$, must be the same distance from all three lines. Points on the bisector of an angle are equidistant from its arms, so $J$ is where the bisectors of two exterior angles meet. (The interior bisector of the third angle passes through $J$ too.)",
      "The radius is the perpendicular distance from $J$ to any of the three lines. Construct the perpendicular from $J$ to one side produced, then draw the circle.",
    ],
    keyFacts: [
      {
        title: "Excentre",
        statement: "Meeting point of the bisectors of two exterior angles.",
      },
      {
        title: "Radius",
        statement:
          "Perpendicular distance from $J$ to a side (or a side produced).",
      },
      {
        title: "Three circles",
        statement:
          "Circumcircle: through the corners. Incircle: inside, touching the sides. Excircle: outside, touching one side and two sides produced.",
      },
    ],
    workedExample: {
      problem:
        "Construct the escribed circle of triangle $ABC$ opposite $B$ ($AB=7$, $BC=6$, $AC=5$ cm).",
      diagram: stage(
        ex,
        ex.length,
        "The escribed circle opposite B touches AC, and BA and BC produced.",
      ),
      steps: [
        "Produce $BA$ beyond $A$ and $BC$ beyond $C$.",
        "Bisect the exterior angles at $A$ and at $C$; they meet at $J$.",
        "Drop the perpendicular $JT$ to $BA$ produced.",
        "With centre $J$ and radius $JT$, draw the circle.",
      ],
      answer:
        "A circle of radius about 3.7 cm touching $AC$, $BA$ produced and $BC$ produced.",
    },
    commonMistakes: [
      "Bisecting the interior angles (that gives the incircle, not the escribed circle)",
      "Forgetting to produce the sides, so the circle seems to touch nothing",
      "Using $JA$ (distance to a corner) as the radius instead of the perpendicular distance $JT$",
    ],
    realLifeLink:
      "A circular water tank placed beyond the corner of a triangular plot so that it just touches three straight fences is located by an excentre.",
    constructions: [construction("Escribed circle opposite B", ex)],
  },
  principles: [
    {
      kind: "definition",
      title: "Escribed circle",
      statement:
        "A circle outside a triangle touching one side and the other two sides produced.",
    },
    {
      kind: "property",
      title: "Exterior bisectors",
      statement: "The bisectors of two exterior angles meet at the excentre.",
    },
    {
      kind: "formula",
      title: "Exradius",
      statement:
        "$r=\\dfrac{\\text{area}}{s-b}$, where $s$ is half the perimeter and $b$ is the side the circle touches.",
    },
  ],
  questions: [
    vq({
      key: "c8-ex-1",
      difficulty: "foundation",
      prompt:
        "The sides $BA$ and $BC$ have been produced. To find the centre of the escribed circle opposite $B$, which lines should be constructed next?",
      diagram: stage(ex, 2),
      answer: {
        type: "mcq",
        options: [
          "Bisectors of the exterior angles at $A$ and $C$",
          "Bisectors of the interior angles at $A$ and $C$",
          "Perpendicular bisectors of $AB$ and $BC$",
          "The medians from $A$ and $C$",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Bisectors of the exterior angles at $A$ and $C$",
      steps: [
        s(
          "The centre is equidistant from $AC$, $BA$ produced and $BC$ produced",
          "Points on an angle bisector are equidistant from its arms.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "c8-ex-2",
      difficulty: "foundation",
      prompt: "How many escribed circles does a triangle have?",
      answer: { type: "numeric", value: 3 },
      finalAnswer: "$3$",
      steps: [
        s(
          "One opposite each vertex",
          "Each excircle touches one side directly.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "c8-ex-3",
      difficulty: "standard",
      prompt:
        "The escribed circle opposite $B$ is shown. Which side of the triangle does it touch without being produced?",
      diagram: stage(ex),
      answer: {
        type: "mcq",
        options: ["$AC$", "$AB$", "$BC$", "None of them"],
        correctIndex: 0,
      },
      finalAnswer: "$AC$",
      steps: [
        s(
          "It touches the side opposite $B$, which is $AC$",
          "$BA$ and $BC$ are touched only after being produced.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "c8-ex-4",
      difficulty: "standard",
      prompt:
        "Triangle $ABC$ has $AB=7$ cm, $BC=6$ cm and $AC=5$ cm. The tangent from $B$ to the escribed circle opposite $B$ has length $BT$ equal to half the perimeter. Find $AT$.",
      diagram: stage(ex),
      answer: { type: "numeric", value: 2, unit: "cm" },
      finalAnswer: "$AT=2$ cm",
      steps: [
        s("$BT=\\frac{7+6+5}{2}=9$", "Half the perimeter.", "M1"),
        s("$AT=BT-AB=9-7=2$", "$T$ lies on $BA$ produced.", "A1"),
      ],
    }),
    vq({
      key: "c8-ex-5",
      difficulty: "advanced",
      prompt:
        "For the same triangle, the area is $14.7\\ \\mathrm{cm}^2$. Use $r=\\dfrac{\\text{area}}{s-b}$, where $s$ is half the perimeter and $b=AC$, to find the radius of the escribed circle opposite $B$, to 1 decimal place.",
      diagram: stage(ex),
      answer: { type: "numeric", value: 3.7, unit: "cm", tolerance: 0.05 },
      finalAnswer: "$r\\approx3.7$ cm",
      steps: [
        s(
          "$s=9$, so $s-b=9-5=4$",
          "Half the perimeter minus the side touched.",
          "M1",
        ),
        s("$r=14.7\\div4=3.7$", "Substitute.", "A1"),
      ],
      notes: [
        "Check against the accurate drawing: $JT$ measures about 3.7 cm, which is larger than the incircle radius of 1.6 cm.",
      ],
    }),
    vq({
      key: "c8-ex-6",
      difficulty: "advanced",
      prompt:
        "Which statement correctly matches each circle with how its centre is found?",
      answer: {
        type: "mcq",
        options: [
          "Circumcircle: perpendicular bisectors. Incircle: interior angle bisectors. Excircle: exterior angle bisectors.",
          "Circumcircle: interior angle bisectors. Incircle: perpendicular bisectors. Excircle: exterior angle bisectors.",
          "Circumcircle: exterior angle bisectors. Incircle: interior angle bisectors. Excircle: perpendicular bisectors.",
          "All three use perpendicular bisectors of the sides.",
        ],
        correctIndex: 0,
      },
      finalAnswer:
        "Perpendicular bisectors, interior angle bisectors, exterior angle bisectors",
      steps: [
        s(
          "Circumcentre is equidistant from the corners",
          "Perpendicular bisectors.",
          "B1",
        ),
        s(
          "Incentre and excentre are equidistant from the sides",
          "Interior bisectors inside, exterior bisectors outside.",
          "B1",
        ),
      ],
    }),
  ],
});
