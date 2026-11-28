import type { ConceptSeed, QuestionSeed } from "../../types.ts";

const makeQuestion = (
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principles: QuestionSeed["markscheme"]["principles"],
  steps: QuestionSeed["markscheme"]["steps"],
  finalAnswer: string,
): QuestionSeed => ({
  key,
  difficulty,
  marks,
  prompt,
  answer,
  markscheme: {
    principles,
    steps,
    finalAnswer,
    examinerNotes: [
      "Check that the stated angle property or compass step is applied correctly.",
    ],
  },
});

const transversalAngles: ConceptSeed = {
  slug: "angles-on-parallel-lines-and-transversals",
  title: "Angles on parallel lines and transversals",
  summary:
    "Use corresponding, alternate and co-interior angle relationships when a transversal crosses parallel lines.",
  lesson: {
    objectives: [
      "Identify corresponding, alternate and co-interior angles",
      "Use angle relationships on parallel lines",
      "Explain why an angle equation applies",
    ],
    explanation: [
      "A transversal is a straight line that crosses two other lines. When those lines are parallel, the repeated angle pattern gives useful facts: corresponding angles are equal and alternate interior angles are equal.",
      "Co-interior angles lie between the parallel lines on the same side of the transversal. They add to 180°. These properties follow because angles on a straight line add to 180° and vertically opposite angles are equal.",
      "First identify the angle pair by its position, then write the relationship and calculate. Do not use these parallel-line facts unless the lines are stated or marked parallel.",
    ],
    keyFacts: [
      {
        title: "Corresponding and alternate",
        statement:
          "Corresponding angles and alternate interior angles are equal when the lines are parallel.",
      },
      {
        title: "Co-interior",
        statement:
          "Co-interior angles on the same side of a transversal sum to 180°.",
      },
    ],
    workedExample: {
      problem:
        "Two parallel lines are crossed by a transversal. A co-interior angle is 112°. Find the other co-interior angle on that side.",
      steps: [
        "Co-interior angles sum to 180°.",
        "Unknown angle $=180°-112°=68°$.",
      ],
      answer: "68°",
    },
    commonMistakes: [
      "Treating co-interior angles as equal",
      "Using parallel-line facts when the lines are not known to be parallel",
      "Confusing corresponding positions with alternate positions",
    ],
    realLifeLink:
      "Parallel-line angle facts help interpret road markings, railway tracks and repeated patterns in building frames.",
  },
  questions: [
    makeQuestion(
      "g7xb-transversal-1",
      "foundation",
      1,
      "Two parallel lines are crossed by a transversal. An angle is 73°. What is the size of its corresponding angle?",
      {
        type: "mcq",
        options: ["73°", "107°", "180°", "287°"],
        correctIndex: 0,
      },
      [
        {
          kind: "property",
          title: "Corresponding angles",
          statement:
            "Corresponding angles are equal when the lines crossed by a transversal are parallel.",
        },
      ],
      [
        {
          working: "Corresponding angle $=73°$.",
          reasoning:
            "The angle occupies the corresponding position on the second parallel line.",
          marks: "B1",
        },
      ],
      "73°",
    ),
    makeQuestion(
      "g7xb-transversal-2",
      "standard",
      2,
      "Two parallel lines are cut by a transversal. One co-interior angle is 124°. Find the other co-interior angle on the same side.",
      { type: "numeric", value: 56, unit: "°" },
      [
        {
          kind: "property",
          title: "Co-interior angles",
          statement:
            "Co-interior angles on the same side of a transversal sum to 180°.",
        },
      ],
      [
        {
          working: "$x+124°=180°$.",
          reasoning:
            "The two co-interior angles together form a straight-angle total.",
          marks: "M1",
        },
        {
          working: "$x=180°-124°=56°$.",
          reasoning: "Subtract the known angle from their total.",
          marks: "A1",
        },
      ],
      "56°",
    ),
    makeQuestion(
      "g7xb-transversal-3",
      "standard",
      2,
      "Two parallel lines are crossed by a transversal. An interior angle is 68°. Find the alternate interior angle on the opposite side of the transversal.",
      { type: "numeric", value: 68, unit: "°" },
      [
        {
          kind: "property",
          title: "Alternate interior angles",
          statement:
            "Alternate interior angles are equal when the lines are parallel.",
        },
      ],
      [
        {
          working: "The two angles are an alternate interior pair.",
          reasoning:
            "They lie between the parallel lines and on opposite sides of the transversal.",
          marks: "M1",
        },
        {
          working: "Unknown angle $=68°$.",
          reasoning: "Alternate interior angles are equal for parallel lines.",
          marks: "A1",
        },
      ],
      "68°",
    ),
    makeQuestion(
      "g7xb-transversal-4",
      "advanced",
      3,
      "Two parallel lines are crossed by a transversal. A pair of co-interior angles are $(3x+10)°$ and $(2x+20)°$. Find $x$ and both angle sizes.",
      {
        type: "text",
        accepted: [
          "x = 30; angles 100° and 80°",
          "30; 100 degrees and 80 degrees",
          "x=30, 100 and 80",
        ],
      },
      [
        {
          kind: "property",
          title: "Co-interior angles",
          statement: "Co-interior angles on parallel lines sum to 180°.",
        },
      ],
      [
        {
          working: "$(3x+10)+(2x+20)=180$.",
          reasoning: "The expressions represent a co-interior angle pair.",
          marks: "M1",
        },
        {
          working: "$5x+30=180$, so $5x=150$ and $x=30$.",
          reasoning: "Collect like terms and solve the linear equation.",
          marks: "M1",
        },
        {
          working: "Angles: $3(30)+10=100°$ and $2(30)+20=80°$.",
          reasoning:
            "Substitute $x=30$ into both expressions; the angles sum to 180°.",
          marks: "A1",
        },
      ],
      "$x=30$; the angles are 100° and 80°.",
    ),
  ],
};

const polygonAngles: ConceptSeed = {
  slug: "interior-angles-of-polygons",
  title: "Interior angles of polygons",
  summary:
    "Find missing interior angles by using the angle sum for triangles and familiar polygons.",
  lesson: {
    objectives: [
      "Recognise the interior angle sum of common polygons",
      "Find an unknown polygon angle",
      "Use equal angles in regular polygons",
    ],
    explanation: [
      "A polygon is a closed shape made from straight sides. A diagonal from one vertex splits a polygon into triangles. An $n$-sided polygon can be split into $n-2$ triangles, so its interior angle sum is $(n-2)\\times180°$.",
      "For a regular polygon, all interior angles are equal. Divide the total angle sum by the number of sides to find one interior angle. For a non-regular polygon, subtract the known angles from the total to find an unknown one.",
      "Check that a calculated interior angle is sensible: each angle in a convex polygon is greater than 0° and less than 180°. A quadrilateral's interior angles always sum to 360°.",
    ],
    keyFacts: [
      {
        title: "Interior angle sum",
        statement: "For a polygon with $n$ sides, sum $=(n-2)\\times180°$.",
      },
      {
        title: "Regular polygon",
        statement:
          "Each interior angle of a regular polygon = interior angle sum $\\div n$.",
      },
    ],
    workedExample: {
      problem: "Find each interior angle of a regular hexagon.",
      steps: [
        "Sum $=(6-2)\\times180°=720°$.",
        "Each angle $=720°\\div6=120°$.",
      ],
      answer: "120°",
    },
    commonMistakes: [
      "Using the number of sides rather than $n-2$ triangles",
      "Assuming angles are equal in a polygon that is not stated to be regular",
      "Forgetting to divide the angle sum for a regular polygon",
    ],
    realLifeLink:
      "Polygon angle facts help when laying tiles or designing signs and frames with straight-sided shapes.",
  },
  questions: [
    makeQuestion(
      "g7xb-polygon-1",
      "foundation",
      1,
      "What is the sum of the interior angles of a quadrilateral?",
      {
        type: "mcq",
        options: ["180°", "270°", "360°", "540°"],
        correctIndex: 2,
      },
      [
        {
          kind: "property",
          title: "Quadrilateral angle sum",
          statement: "A quadrilateral's interior angles sum to 360°.",
        },
      ],
      [
        {
          working:
            "A quadrilateral can be split into two triangles: $2\\times180°=360°$.",
          reasoning:
            "Each triangle contributes 180° to the polygon's interior angle sum.",
          marks: "B1",
        },
      ],
      "360°",
    ),
    makeQuestion(
      "g7xb-polygon-2",
      "standard",
      2,
      "Three interior angles of a quadrilateral are 85°, 90° and 105°. Find the fourth angle.",
      { type: "numeric", value: 80, unit: "°" },
      [
        {
          kind: "property",
          title: "Quadrilateral angle sum",
          statement: "The four interior angles of a quadrilateral sum to 360°.",
        },
      ],
      [
        {
          working: "Known angles sum: $85°+90°+105°=280°$.",
          reasoning: "Add the three known interior angles.",
          marks: "M1",
        },
        {
          working: "Fourth angle $=360°-280°=80°$.",
          reasoning:
            "Subtract the known total from the quadrilateral's angle sum.",
          marks: "A1",
        },
      ],
      "80°",
    ),
    makeQuestion(
      "g7xb-polygon-3",
      "standard",
      2,
      "Find each interior angle of a regular pentagon.",
      { type: "numeric", value: 108, unit: "°" },
      [
        {
          kind: "formula",
          title: "Polygon interior angle sum",
          statement:
            "An $n$-sided polygon has interior angle sum $(n-2)\\times180°$.",
        },
        {
          kind: "property",
          title: "Regular polygon",
          statement: "All interior angles in a regular polygon are equal.",
        },
      ],
      [
        {
          working: "Pentagon sum $=(5-2)\\times180°=540°$.",
          reasoning: "A pentagon divides into three triangles from one vertex.",
          marks: "M1",
        },
        {
          working: "Each angle $=540°\\div5=108°$.",
          reasoning: "Divide the total equally among the five equal angles.",
          marks: "A1",
        },
      ],
      "108°",
    ),
    makeQuestion(
      "g7xb-polygon-4",
      "advanced",
      3,
      "The interior angles of a hexagon are 110°, 125°, 130°, 115°, 140° and $x°$. Find $x$.",
      { type: "numeric", value: 100, unit: "°" },
      [
        {
          kind: "formula",
          title: "Hexagon interior angle sum",
          statement:
            "For six sides, the interior angle sum is $(6-2)\\times180°=720°$.",
        },
      ],
      [
        {
          working: "Known sum $=110+125+130+115+140=620°$.",
          reasoning: "Add all five given interior angles.",
          marks: "M1",
        },
        {
          working: "$x=720°-620°$.",
          reasoning: "The six interior angles must make the hexagon total.",
          marks: "M1",
        },
        {
          working: "$x=100°$.",
          reasoning: "Subtracting gives the missing interior angle.",
          marks: "A1",
        },
      ],
      "100°",
    ),
  ],
};

const constructingCommonAngles: ConceptSeed = {
  slug: "constructing-common-angles-with-compass-and-ruler",
  title: "Constructing common angles with compass and ruler",
  summary:
    "Construct 60°, 30°, 90° and 45° angles using standard equilateral-triangle and bisector steps.",
  lesson: {
    objectives: [
      "Construct a 60° angle using equal compass arcs",
      "Bisect angles to construct 30° and 45°",
      "Construct a perpendicular 90° angle with ruler and compass",
    ],
    explanation: [
      "A 60° angle can be constructed from an equilateral triangle: with compass radius equal to a chosen segment, draw arcs from its endpoints until they meet, then join the meeting point to the segment's endpoint. All three sides are equal, so each angle is 60°.",
      "To construct 30°, bisect a constructed 60° angle. To construct 45°, bisect a right angle. An angle bisector is made by marking equal distances on both arms with an arc and drawing equal-radius arcs from those marks; joining their intersection to the vertex halves the angle.",
      "A 90° angle can be made by constructing a perpendicular to a line at the chosen point. Use equal compass radii from two points on the line and join the intersection of the arcs to the chosen point. Leave construction arcs visible so the method can be checked.",
    ],
    keyFacts: [
      {
        title: "Equilateral triangle",
        statement:
          "Each interior angle is 60° because the three equal angles sum to 180°.",
      },
      {
        title: "Angle bisection",
        statement:
          "A bisector divides an angle into two equal parts: 60° becomes 30° and 90° becomes 45°.",
      },
    ],
    workedExample: {
      problem: "Describe how to construct a 30° angle using ruler and compass.",
      steps: [
        "Construct a 60° angle using an equilateral-triangle arc construction.",
        "Draw an arc from the vertex crossing both arms.",
        "From the two crossing points, draw equal-radius arcs that meet inside the angle; join their meeting point to the vertex.",
      ],
      answer: "The 60° angle is bisected into two 30° angles.",
    },
    commonMistakes: [
      "Changing compass width between arcs that should be equal",
      "Using a protractor instead of describing the requested construction",
      "Forgetting that bisection halves the angle",
    ],
    realLifeLink:
      "Compass-and-ruler constructions make accurate corners and repeated angles for technical drawings and craft patterns.",
  },
  questions: [
    makeQuestion(
      "g7xb-construct-1",
      "foundation",
      1,
      "An equilateral triangle is constructed with a ruler and compass. What is the size of each interior angle?",
      { type: "mcq", options: ["30°", "45°", "60°", "90°"], correctIndex: 2 },
      [
        {
          kind: "property",
          title: "Equilateral triangle",
          statement: "Its three equal angles sum to 180°.",
        },
      ],
      [
        {
          working: "$180°\\div3=60°$.",
          reasoning:
            "The three equal interior angles share the triangle's 180° sum.",
          marks: "B1",
        },
      ],
      "60°",
    ),
    makeQuestion(
      "g7xb-construct-2",
      "standard",
      2,
      "A 60° angle is bisected using ruler and compass. State the size of each angle and the key arc step that makes the construction accurate.",
      {
        type: "text",
        accepted: [
          "30° each; draw equal-radius arcs from the two points marked on the arms",
          "30 degrees each; equal arcs from the arm marks meet",
          "30 each; use equal compass widths",
        ],
      },
      [
        {
          kind: "definition",
          title: "Angle bisector",
          statement:
            "An angle bisector divides an angle into two equal angles.",
        },
        {
          kind: "principle",
          title: "Equal arcs",
          statement:
            "Using the same compass radius from the two arm marks creates a point equidistant from both marks.",
        },
      ],
      [
        {
          working: "$60°\\div2=30°$.",
          reasoning:
            "The constructed ray divides the original angle into equal parts.",
          marks: "M1",
        },
        {
          working:
            "Use equal-radius arcs from the two arm marks and join their intersection to the vertex.",
          reasoning:
            "The equal arcs ensure the constructed ray is the angle bisector.",
          marks: "A1",
        },
      ],
      "Each angle is 30°; use equal-radius arcs from the two marked arm points.",
    ),
    makeQuestion(
      "g7xb-construct-3",
      "standard",
      2,
      "A 90° angle is bisected. What angle is produced, and how can the 90° angle be obtained by construction?",
      {
        type: "text",
        accepted: [
          "45°; construct a perpendicular to a straight line",
          "45 degrees; construct a perpendicular",
          "45; use equal arcs to construct a right angle",
        ],
      },
      [
        {
          kind: "property",
          title: "Angle bisector",
          statement: "Bisecting a 90° angle produces two equal 45° angles.",
        },
        {
          kind: "definition",
          title: "Perpendicular lines",
          statement: "Perpendicular lines meet at 90°.",
        },
      ],
      [
        {
          working: "$90°\\div2=45°$.",
          reasoning:
            "The bisector divides the right angle into two equal halves.",
          marks: "M1",
        },
        {
          working:
            "Construct the right angle by constructing a perpendicular to a line.",
          reasoning: "Perpendicular lines meet at a right angle of 90°.",
          marks: "A1",
        },
      ],
      "Each angle is 45°; first construct a perpendicular for the 90° angle.",
    ),
    makeQuestion(
      "g7xb-construct-4",
      "advanced",
      3,
      "Give ruler-and-compass steps to construct a 30° angle from a straight line, starting at a point on the line.",
      {
        type: "text",
        accepted: [
          "construct a 60 degree angle using equal radius arcs for an equilateral triangle, then bisect it with equal arcs from the two arm marks",
          "make a 60° angle with equal compass arcs then bisect the angle",
          "construct 60 degrees and bisect with compass arcs",
        ],
      },
      [
        {
          kind: "principle",
          title: "Equilateral triangle construction",
          statement:
            "Equal-length sides form an equilateral triangle with 60° interior angles.",
        },
        {
          kind: "definition",
          title: "Angle bisector",
          statement:
            "An angle bisector divides an angle into two equal angles.",
        },
      ],
      [
        {
          working:
            "With compass width equal to a chosen segment, draw arcs from its endpoints to form an equilateral triangle; join the vertex to an endpoint to make 60°.",
          reasoning:
            "The equal sides produce a 60° angle in the equilateral triangle.",
          marks: "M1",
        },
        {
          working:
            "Draw an arc from the angle vertex across both arms; from the two marks draw equal-radius intersecting arcs.",
          reasoning: "Equal compass arcs locate the angle-bisector direction.",
          marks: "M1",
        },
        {
          working:
            "Join the vertex to the arcs' intersection; $60°\\div2=30°$.",
          reasoning: "The ray bisects the 60° angle, giving the required 30°.",
          marks: "A1",
        },
      ],
      "Construct a 60° equilateral-triangle angle, then bisect it with equal-radius compass arcs to obtain 30°.",
    ),
  ],
};

export const geometryConcepts = {
  angles: [transversalAngles, polygonAngles],
  "geometrical-constructions": [constructingCommonAngles],
} satisfies Record<string, ConceptSeed[]>;
