import type { StrandSeed } from "../../types.ts";

export const geometry: StrandSeed = {
  slug: "geometry",
  title: "Geometry",
  subStrands: [
    {
      slug: "angles",
      title: "Angles",
      description:
        "Classify, measure and calculate angles using angle facts about lines and shapes.",
      concepts: [
        {
          slug: "angle-properties-and-calculations",
          title: "Angle properties and calculations",
          summary:
            "Classify angles and use straight-line, point and triangle angle sums to find unknown angles.",
          lesson: {
            objectives: [
              "Classify angles by their size",
              "Use angles on a straight line and around a point",
              "Find unknown angles in triangles and intersecting lines",
            ],
            explanation: [
              "An angle measures a turn and is measured in degrees. An acute angle is less than 90°, a right angle is 90°, an obtuse angle is between 90° and 180°, and a straight angle is 180°.",
              "Angles on a straight line add to 180°. Angles around a point add to 360°. Vertically opposite angles formed by two intersecting straight lines are equal.",
              "The interior angles of a triangle add to 180°. To find an unknown angle, identify the relevant relationship, form a subtraction or equality, and state the answer in degrees.",
            ],
            keyFacts: [
              {
                title: "Straight line",
                statement: "Adjacent angles on a straight line sum to 180°.",
              },
              {
                title: "Triangle",
                statement:
                  "The three interior angles of a triangle sum to 180°.",
              },
              {
                title: "Vertically opposite",
                statement: "Vertically opposite angles are equal.",
              },
            ],
            workedExample: {
              problem:
                "Two angles in a triangle are 48° and 67°. Find the third angle.",
              steps: [
                "Triangle angle sum $=180$°.",
                "Third angle $=180-48-67=65$°.",
              ],
              answer: "65°",
            },
            commonMistakes: [
              "Using 360° for angles on a straight line",
              "Assuming adjacent angles are equal without a stated property",
              "Forgetting that a triangle's interior angles sum to 180°",
            ],
            realLifeLink:
              "Angle properties support accurate roof framing, road design and setting out corners in construction.",
          },
          questions: [
            {
              key: "g7-ang-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "An angle measures 128°. How is it classified?",
              answer: {
                type: "mcq",
                options: ["Acute", "Right", "Obtuse", "Reflex"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Obtuse angle",
                    statement:
                      "An obtuse angle is greater than 90° and less than 180°.",
                  },
                ],
                steps: [
                  {
                    working: "$90°<128°<180°$",
                    reasoning:
                      "The measure lies strictly between a right and a straight angle.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "Obtuse angle",
              },
            },
            {
              key: "g7-ang-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Two angles on a straight line are $x$ and 73°. Find $x$.",
              answer: { type: "numeric", value: 107, unit: "°" },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Angles on a straight line",
                    statement:
                      "Adjacent angles on a straight line sum to 180°.",
                  },
                ],
                steps: [
                  {
                    working: "$x+73°=180°$",
                    reasoning:
                      "The two adjacent angles together make a straight angle.",
                    marks: "M1",
                  },
                  {
                    working: "$x=180°-73°=107°$",
                    reasoning: "Subtract the known angle from 180°.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "107°",
              },
            },
            {
              key: "g7-ang-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Two straight lines intersect. One angle is 64°. Find the vertically opposite angle.",
              answer: { type: "numeric", value: 64, unit: "°" },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Vertically opposite angles",
                    statement: "Vertically opposite angles are equal.",
                  },
                ],
                steps: [
                  {
                    working:
                      "The required angle is vertically opposite the 64° angle.",
                    reasoning:
                      "The intersecting lines form a pair of equal opposite angles.",
                    marks: "M1",
                  },
                  {
                    working: "$x=64°$",
                    reasoning:
                      "Vertically opposite angles have the same measure.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "64°",
              },
            },
            {
              key: "g7-ang-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "An isosceles triangle has a vertex angle of 36°. Find the size of each equal base angle.",
              answer: { type: "numeric", value: 72, unit: "°" },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Triangle angle sum",
                    statement: "Interior angles of a triangle sum to 180°.",
                  },
                  {
                    kind: "property",
                    title: "Isosceles triangle",
                    statement: "The angles opposite equal sides are equal.",
                  },
                ],
                steps: [
                  {
                    working: "Sum of base angles $=180°-36°=144°$",
                    reasoning:
                      "Subtract the vertex angle from the triangle's total angle sum.",
                    marks: "M1",
                  },
                  {
                    working: "Each base angle $=144° \\div 2$",
                    reasoning:
                      "The two base angles are equal and share the remaining 144°.",
                    marks: "M1",
                  },
                  {
                    working: "Each base angle $=72°$",
                    reasoning:
                      "Dividing the remaining angle equally gives each base angle.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "72° each",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "geometrical-constructions",
      title: "Geometrical constructions",
      description:
        "Use a ruler and compass to construct perpendicular bisectors and angle bisectors accurately.",
      concepts: [
        {
          slug: "bisectors-and-perpendicular-constructions",
          title: "Bisectors and perpendicular constructions",
          summary:
            "Construct and interpret angle bisectors and perpendicular bisectors using geometrical instruments.",
          lesson: {
            objectives: [
              "Construct the perpendicular bisector of a line segment",
              "Construct the bisector of an angle",
              "Use equal-radius arcs to justify a construction",
            ],
            explanation: [
              "A geometrical construction is made using a ruler and compass to produce an accurate result. The compass preserves equal distances; construction arcs provide evidence for the required relationship.",
              "To construct the perpendicular bisector of a segment, set the compass to a radius greater than half the segment. Draw arcs from each endpoint so they cross above and below, then join the crossing points. The resulting line meets the segment at 90° and halfway along it.",
              "To bisect an angle, draw an arc centred at the vertex that crosses both arms. From those two crossing points, draw equal-radius arcs that meet. Join the vertex to their intersection; this line divides the angle into two equal angles.",
            ],
            keyFacts: [
              {
                title: "Perpendicular bisector",
                statement: "It meets a segment at its midpoint and at 90°.",
              },
              {
                title: "Angle bisector",
                statement: "It divides an angle into two equal angles.",
              },
            ],
            workedExample: {
              problem:
                "Construct the bisector of a 70° angle and state the size of each part.",
              steps: [
                "Draw an arc centred at the vertex to mark both arms.",
                "Using equal compass width from each mark, draw intersecting arcs inside the angle.",
                "Join the vertex to the arc intersection; $70° \\div 2=35°$.",
              ],
              answer: "Two angles of 35° each",
            },
            commonMistakes: [
              "Using a compass radius smaller than half the segment for its perpendicular bisector",
              "Changing compass width between paired arcs",
              "Joining the wrong intersection point to the angle vertex",
            ],
            realLifeLink:
              "Accurate bisectors help place a post midway between two points or divide a corner evenly when setting out a structure.",
          },
          questions: [
            {
              key: "g7-gc-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "A 10 cm line segment is bisected perpendicularly. How long is each half?",
              answer: {
                type: "mcq",
                options: ["2 cm", "5 cm", "10 cm", "20 cm"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Bisector",
                    statement:
                      "A bisector divides a line segment into two equal parts.",
                  },
                ],
                steps: [
                  {
                    working: "$10 \\div 2=5$ cm",
                    reasoning: "The segment is divided into two equal lengths.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "5 cm",
              },
            },
            {
              key: "g7-gc-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "An angle of 86° is bisected. Find the size of each smaller angle.",
              answer: { type: "numeric", value: 43, unit: "°" },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Angle bisector",
                    statement:
                      "An angle bisector divides an angle into two equal angles.",
                  },
                ],
                steps: [
                  {
                    working: "$86° \\div 2$",
                    reasoning: "The two parts have equal measure.",
                    marks: "M1",
                  },
                  {
                    working: "$43°$",
                    reasoning: "Half of 86° is 43°.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "43° each",
              },
            },
            {
              key: "g7-gc-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "When constructing the perpendicular bisector of a 12 cm segment, what minimum condition must the compass radius satisfy for the arcs from the endpoints to intersect on both sides of the segment?",
              answer: {
                type: "mcq",
                options: [
                  "It must be less than 3 cm",
                  "It must equal 3 cm",
                  "It must be greater than 6 cm",
                  "It must be greater than 12 cm",
                ],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Intersecting arcs",
                    statement:
                      "Two equal-radius arcs centred at the segment endpoints intersect on both sides when their radius exceeds half the distance between centres.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Half of 12 cm is 6 cm; choose a radius greater than 6 cm.",
                    reasoning:
                      "A radius greater than half the endpoint separation allows the arcs to cross above and below the segment.",
                    marks: "M1",
                  },
                  {
                    working: "Required condition: radius $>6$ cm",
                    reasoning:
                      "The radius need not exceed the full segment length.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "A compass radius greater than 6 cm",
              },
            },
            {
              key: "g7-gc-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A straight line of length 14 cm is marked from A to B. Using a ruler and compass, describe how to construct its perpendicular bisector and state how far the bisector's midpoint is from A.",
              answer: {
                type: "text",
                accepted: [
                  "set compass radius greater than 7 cm; draw arcs centred at a and b above and below the segment; join the arc intersections; midpoint is 7 cm from a",
                  "greater than 7 cm; arcs from a and b intersect above and below; join intersections; midpoint 7 cm from a",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Perpendicular bisector",
                    statement:
                      "A perpendicular bisector passes through the midpoint of a segment at a right angle.",
                  },
                  {
                    kind: "principle",
                    title: "Equal-radius arcs",
                    statement:
                      "Arcs of equal radius from both endpoints intersect at points equidistant from the endpoints.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Set the compass radius greater than 7 cm and draw intersecting arcs from A and B on both sides.",
                    reasoning:
                      "The radius must exceed half of 14 cm so the arcs cross on both sides.",
                    marks: "M1",
                  },
                  {
                    working:
                      "Join the two arc intersections with a straight line.",
                    reasoning:
                      "Each intersection is equidistant from A and B, so the joining line is the perpendicular bisector.",
                    marks: "M1",
                  },
                  {
                    working: "Midpoint distance from A $=14 \\div 2=7$ cm.",
                    reasoning:
                      "A midpoint divides the segment into two equal lengths.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "Construct the line through the two equal-radius arc intersections; the midpoint is 7 cm from A.",
              },
            },
          ],
        },
      ],
    },
  ],
};
