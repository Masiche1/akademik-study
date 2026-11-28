import type { GradeExtras } from "../../types.ts";
import { construction, stage } from "../_constructions.ts";
import { makeConcept, s, vq } from "../_helpers.ts";
import {
  angle30Steps,
  angle45Steps,
  angle60Steps,
  angleBisectorSteps,
  parallelSteps,
  perpBisectorSteps,
  perpFromPointSteps,
  rightAngleSteps,
} from "./library_basic.ts";

/* Grade 7: step-by-step ruler-and-compass constructions */

const perpBisector = perpBisectorSteps();
const angleBisector = angleBisectorSteps(70);
const perpFromPoint = perpFromPointSteps();
const angle60 = angle60Steps();
const angle30 = angle30Steps();
const angle45 = angle45Steps();
const parallel = parallelSteps();

const basicConstructions = makeConcept({
  slug: "step-by-step-ruler-and-compass-constructions",
  title: "Step-by-step constructions: bisectors, perpendiculars and angles",
  summary:
    "Follow illustrated steps to bisect lines and angles, draw perpendiculars and parallels, and construct 90°, 60°, 45° and 30°.",
  lesson: {
    objectives: [
      "Construct a perpendicular bisector and an angle bisector",
      "Drop a perpendicular from a point to a line and erect one at a point on a line",
      "Construct $60^\\circ$, $30^\\circ$, $90^\\circ$ and $45^\\circ$ without a protractor",
      "Construct a line through a point parallel to a given line",
    ],
    explanation: [
      "A construction uses only a ruler (to draw straight lines) and a pair of compasses (to draw arcs). Leave every construction arc on your drawing: the arcs are the evidence the examiner looks for.",
      "Most constructions rely on one idea: two arcs with the same radius drawn from two points cross at points that are the same distance from both. That is why the compass width must not change between paired arcs.",
      "Use the step-by-step pictures below. Press Next step to add one move at a time; the new marks in each step are highlighted.",
    ],
    keyFacts: [
      {
        title: "Perpendicular bisector",
        statement:
          "Every point on it is the same distance from $A$ and $B$; it cuts $AB$ in half at $90^\\circ$.",
      },
      {
        title: "Angle bisector",
        statement: "Splits an angle into two equal parts.",
      },
      {
        title: "60° and its family",
        statement:
          "$60^\\circ$ comes from an equilateral triangle; bisect it for $30^\\circ$. Bisect $90^\\circ$ for $45^\\circ$.",
      },
    ],
    workedExample: {
      problem: "Construct an angle of $30^\\circ$ at $A$ on the line $AB$.",
      diagram: stage(
        angle30,
        angle30.length,
        "Arcs for 60°, then the bisector arcs crossing at R.",
      ),
      steps: [
        "With centre $A$, draw an arc cutting $AB$ at $X$.",
        "Same radius, centre $X$: cut the first arc at $Y$. Angle $YAB=60^\\circ$.",
        "From $X$ and $Y$ draw equal arcs crossing at $R$.",
        "Join $AR$: angle $RAB=30^\\circ$.",
      ],
      answer: "Angle $RAB=30^\\circ$, with all construction arcs shown.",
    },
    commonMistakes: [
      "Changing the compass width between two arcs that must match",
      "Rubbing out the construction arcs",
      "Using a radius less than half of $AB$, so the arcs never meet",
      "Measuring with a protractor when a construction is asked for",
    ],
    realLifeLink:
      "Fundis set out square corners for a house foundation with pegs and string in exactly the same way as the 90° construction.",
    constructions: [
      construction("Perpendicular bisector of a line", perpBisector),
      construction("Bisecting an angle", angleBisector),
      construction("Perpendicular from a point to a line", perpFromPoint),
      construction("Constructing 90° at a point", rightAngleSteps()),
      construction("Constructing 60°", angle60),
      construction("Constructing 30°", angle30),
      construction("Constructing 45°", angle45),
      construction("Line parallel to a given line", parallel),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Equal arcs",
      statement:
        "Points where equal arcs from $A$ and $B$ cross are equidistant from $A$ and $B$.",
    },
    {
      kind: "convention",
      title: "Show construction",
      statement: "All construction arcs must be left visible.",
    },
  ],
  questions: [
    vq({
      key: "c7-steps-1",
      difficulty: "foundation",
      prompt:
        "Arcs of the same radius have been drawn from $A$ and $B$, crossing at $P$ and $Q$. What is the next step to construct the perpendicular bisector of $AB$?",
      diagram: stage(perpBisector, 3),
      answer: {
        type: "mcq",
        options: [
          "Join $P$ to $Q$",
          "Join $A$ to $P$",
          "Draw a circle with centre $A$",
          "Measure $AB$ with a protractor",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Join $P$ to $Q$",
      steps: [
        s(
          "$PQ$ passes through both crossing points",
          "Both are equidistant from $A$ and $B$.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "c7-steps-2",
      difficulty: "foundation",
      prompt:
        "$PQ$ is the perpendicular bisector of $AB=6$ cm and meets it at $M$. Find the length $AM$.",
      diagram: stage(perpBisector),
      answer: { type: "numeric", value: 3, unit: "cm" },
      finalAnswer: "$AM=3$ cm",
      steps: [
        s(
          "$AM=\\frac{1}{2}\\times6=3$",
          "The bisector cuts $AB$ in half.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "c7-steps-3",
      difficulty: "standard",
      prompt:
        "$OR$ has been constructed to bisect angle $AOB=70^\\circ$. Find angle $ROB$.",
      diagram: stage(angleBisector),
      answer: { type: "numeric", value: 35, unit: "°" },
      finalAnswer: "$35^\\circ$",
      steps: [
        s("$70\\div2=35^\\circ$", "A bisector gives two equal angles.", "B1"),
      ],
    }),
    vq({
      key: "c7-steps-4",
      difficulty: "standard",
      prompt:
        "In this construction, $AX=XY=AY$ because the compass width was not changed. What is angle $YAX$, and why?",
      diagram: stage(angle60, 3),
      answer: {
        type: "mcq",
        options: [
          "$60^\\circ$, because triangle $AXY$ is equilateral",
          "$90^\\circ$, because $AY$ is perpendicular",
          "$45^\\circ$, because it is half a right angle",
          "$30^\\circ$, because it is a third of $90^\\circ$",
        ],
        correctIndex: 0,
      },
      finalAnswer: "$60^\\circ$: triangle $AXY$ is equilateral",
      steps: [
        s(
          "All three sides equal one compass width",
          "Equilateral triangle.",
          "M1",
        ),
        s(
          "Each angle is $60^\\circ$",
          "Angles of an equilateral triangle.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "c7-steps-5",
      difficulty: "standard",
      prompt:
        "A $60^\\circ$ angle has been constructed at $A$ and two equal arcs from $X$ and $Y$ cross at $R$. What angle will $AR$ make with $AB$?",
      diagram: stage(angle30, 2),
      answer: { type: "numeric", value: 30, unit: "°" },
      finalAnswer: "$30^\\circ$",
      steps: [
        s(
          "$R$ lies on the bisector of the $60^\\circ$ angle",
          "Equal arcs from $X$ and $Y$.",
          "M1",
        ),
        s("$60\\div2=30^\\circ$", "Half of 60°.", "A1"),
      ],
    }),
    vq({
      key: "c7-steps-6",
      difficulty: "standard",
      prompt: "The construction shows angle $RPB$. Which sequence produced it?",
      diagram: stage(angle45),
      answer: {
        type: "mcq",
        options: [
          "Construct $90^\\circ$ at $P$, then bisect it",
          "Construct $60^\\circ$, then bisect it",
          "Construct $60^\\circ$ twice",
          "Bisect $AB$, then bisect again",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Construct $90^\\circ$, then bisect it ($45^\\circ$)",
      steps: [
        s(
          "The first arcs make a right angle $QPB$",
          "Perpendicular at a point.",
          "M1",
        ),
        s(
          "Bisecting $90^\\circ$ gives $45^\\circ$",
          "Second set of arcs.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "c7-steps-7",
      difficulty: "standard",
      prompt:
        "$PN$ was constructed from $P$ to the line $AB$. Why is $PN$ the shortest distance from $P$ to the line?",
      diagram: stage(perpFromPoint),
      answer: {
        type: "mcq",
        options: [
          "It is perpendicular to $AB$",
          "It is the longest line",
          "$N$ is the midpoint of $AB$",
          "It bisects angle $APB$",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Because $PN\\perp AB$",
      steps: [
        s(
          "Angle $PNB=90^\\circ$",
          "The arcs from $X$ and $Y$ make a perpendicular.",
          "B1",
        ),
      ],
      notes: ["$N$ is the midpoint of $XY$, not of $AB$."],
    }),
    vq({
      key: "c7-steps-8",
      difficulty: "advanced",
      prompt:
        "The line through $P$ and $Q$ was constructed using $PQ=AX$ and $XQ=AP$. Explain why it is parallel to $AB$.",
      diagram: stage(parallel),
      answer: {
        type: "mcq",
        options: [
          "$APQX$ has both pairs of opposite sides equal, so it is a parallelogram",
          "$PQ$ is perpendicular to $AP$",
          "Angle $PAX=90^\\circ$",
          "$P$ and $Q$ are the same distance from $A$",
        ],
        correctIndex: 0,
      },
      finalAnswer: "$APQX$ is a parallelogram, so $PQ\\parallel AX$",
      steps: [
        s("$PQ=AX$ and $XQ=AP$", "From the compass settings.", "M1"),
        s(
          "A quadrilateral with both pairs of opposite sides equal is a parallelogram",
          "So opposite sides are parallel.",
          "A1",
        ),
      ],
    }),
  ],
});

export const constructions7: GradeExtras = {
  geometry: { concepts: { "geometrical-constructions": [basicConstructions] } },
};
