import type { QuestionSeed, StrandSeed } from "../../types.ts";

type Principle = QuestionSeed["markscheme"]["principles"][number];
type Step = QuestionSeed["markscheme"]["steps"][number];
const principle = (
  kind: Principle["kind"],
  title: string,
  statement: string,
): Principle => ({ kind, title, statement });
const q = (
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principles: Principle[],
  steps: Step[],
  finalAnswer: string,
  examinerNotes: string[] = [],
): QuestionSeed => ({
  key,
  difficulty,
  marks,
  prompt,
  answer,
  markscheme: { principles, steps, finalAnswer, examinerNotes },
});

export const geometry: StrandSeed = {
  slug: "geometry",
  title: "Geometry",
  subStrands: [
    {
      slug: "lines",
      title: "Lines",
      description:
        "Identify, describe and draw straight, curved, parallel and perpendicular lines in the environment.",
      concepts: [
        {
          slug: "types-of-lines",
          title: "Types of lines",
          summary:
            "Recognise straight and curved lines and identify parallel and perpendicular lines.",
          lesson: {
            objectives: [
              "Distinguish straight lines from curved lines",
              "Identify parallel lines that remain the same distance apart",
              "Identify perpendicular lines that meet at a right angle",
            ],
            explanation: [
              "A straight line has no bend. A curved line changes direction smoothly. We can find both types in everyday objects, drawings and buildings.",
              "Parallel lines lie in the same plane and remain the same distance apart; they do not meet even when extended. The opposite edges of a ruler or the lines on exercise-book paper can be parallel.",
              "Perpendicular lines meet or cross to form a right angle. A corner of a set square or book can help check for a right angle.",
            ],
            keyFacts: [
              {
                title: "Parallel lines",
                statement:
                  "Parallel lines stay the same distance apart and do not meet.",
              },
              {
                title: "Perpendicular lines",
                statement: "Perpendicular lines meet at a right angle.",
              },
            ],
            workedExample: {
              problem:
                "The two long edges of a rectangular classroom door are straight and do not meet. How are they related?",
              steps: [
                "The edges are both straight.",
                "They remain the same distance apart.",
                "Straight lines that remain the same distance apart are parallel.",
              ],
              answer: "They are parallel straight lines.",
            },
            commonMistakes: [
              "Calling lines parallel merely because they do not meet in a short drawing",
              "Calling any two crossing lines perpendicular even when the angle is not a right angle",
              "Confusing a curved line with a bent line made from straight segments",
            ],
            realLifeLink:
              "Window frames, classroom doors and the lines on a ruled exercise book show straight, parallel or perpendicular lines.",
          },
          questions: [
            q(
              "g4-geo-lines-1",
              "foundation",
              1,
              "Which pair of lines stays the same distance apart and never meets?",
              {
                type: "mcq",
                options: ["curved", "parallel", "perpendicular", "crossing"],
                correctIndex: 1,
              },
              [
                principle(
                  "definition",
                  "Parallel lines",
                  "Parallel lines remain the same distance apart and do not meet.",
                ),
              ],
              [
                {
                  working:
                    "The described pair stays equally far apart and does not meet.",
                  reasoning: "That is the defining property of parallel lines.",
                  marks: "B1",
                },
              ],
              "Parallel lines",
            ),
            q(
              "g4-geo-lines-2",
              "standard",
              2,
              "The horizontal and vertical edges meet at the corner of a rectangular chalkboard. What kind of lines are they?",
              {
                type: "text",
                accepted: ["perpendicular", "perpendicular lines"],
              },
              [
                principle(
                  "definition",
                  "Perpendicular lines",
                  "Perpendicular lines meet to form a right angle.",
                ),
              ],
              [
                {
                  working:
                    "The horizontal and vertical edges meet at a square corner.",
                  reasoning: "A square corner is a right angle.",
                  marks: "M1",
                },
                {
                  working: "They are perpendicular lines.",
                  reasoning:
                    "Lines meeting at a right angle are perpendicular.",
                  marks: "A1",
                },
              ],
              "Perpendicular lines",
            ),
            q(
              "g4-geo-lines-3",
              "standard",
              2,
              "Name the type of line that best describes the path of a winding road on a simple map.",
              {
                type: "mcq",
                options: ["straight", "curved", "parallel", "perpendicular"],
                correctIndex: 1,
              },
              [
                principle(
                  "definition",
                  "Curved line",
                  "A curved line changes direction smoothly and is not straight.",
                ),
              ],
              [
                {
                  working: "A winding path changes direction.",
                  reasoning:
                    "A line that changes direction smoothly is represented as curved.",
                  marks: "M1",
                },
                {
                  working: "Curved line",
                  reasoning:
                    "The line is not straight and does not describe a pair of parallel or perpendicular lines.",
                  marks: "A1",
                },
              ],
              "A curved line",
            ),
            q(
              "g4-geo-lines-4",
              "advanced",
              3,
              "A rectangular window has two vertical sides and two horizontal sides. How many pairs of parallel sides does it have, and how many corners are formed by perpendicular sides?",
              {
                type: "text",
                accepted: [
                  "2 pairs; 4 corners",
                  "two pairs; four corners",
                  "2 pairs of parallel sides and 4 right-angle corners",
                ],
              },
              [
                principle(
                  "property",
                  "Rectangle sides",
                  "Opposite sides of a rectangle are parallel; adjacent sides meet perpendicularly at each corner.",
                ),
              ],
              [
                {
                  working:
                    "The two vertical sides form one parallel pair; the two horizontal sides form another.",
                  reasoning:
                    "Each pair of opposite sides stays the same distance apart.",
                  marks: "M1",
                },
                {
                  working: "The rectangle has 4 corners.",
                  reasoning:
                    "Each corner is formed by one vertical and one horizontal side meeting at a right angle.",
                  marks: "M1",
                },
                {
                  working:
                    "2 pairs of parallel sides and 4 perpendicular corners.",
                  reasoning:
                    "The counts describe all opposite side pairs and all corners.",
                  marks: "A1",
                },
              ],
              "2 pairs of parallel sides; 4 perpendicular corners",
            ),
          ],
        },
      ],
    },
    {
      slug: "angles",
      title: "Angles",
      description:
        "Recognise, compare and classify angles as right, acute or obtuse using familiar references.",
      concepts: [
        {
          slug: "recognising-angles",
          title: "Recognising angles",
          summary:
            "Identify an angle as a turn and classify it by comparing with a right angle.",
          lesson: {
            objectives: [
              "Identify the arms and vertex of an angle",
              "Recognise a right angle",
              "Classify angles as acute, right or obtuse by comparison with a right angle",
            ],
            explanation: [
              "An angle is formed when two straight arms meet at a point called the vertex. It describes the amount of turn between the arms, not the length of the arms.",
              "A right angle is the square corner of a book or set square. An acute angle is smaller than a right angle, while an obtuse angle is larger than a right angle but smaller than a straight angle.",
              "Compare an angle with a right-angle corner to classify it. The orientation does not matter: a rotated right angle remains a right angle.",
            ],
            keyFacts: [
              {
                title: "Angle parts",
                statement:
                  "The two sides of an angle are its arms; the point where they meet is its vertex.",
              },
              {
                title: "Angle types",
                statement:
                  "Acute: less than a right angle; right: equal to a right angle; obtuse: greater than a right angle and less than a straight angle.",
              },
            ],
            workedExample: {
              problem:
                "A clock's hands make an angle smaller than the square corner of a book. Classify the angle.",
              steps: [
                "Use the book corner as a right-angle reference.",
                "The clock-hand angle is smaller than the reference.",
                "An angle smaller than a right angle is acute.",
              ],
              answer: "An acute angle",
            },
            commonMistakes: [
              "Classifying an angle by the length of its arms",
              "Thinking a right angle must point upwards or sideways",
              "Calling an obtuse angle acute because it looks narrow when rotated",
            ],
            realLifeLink:
              "Learners can find angles in the hands of a clock, the corners of buildings and the opening of a classroom door.",
          },
          questions: [
            q(
              "g4-geo-angle-1",
              "foundation",
              1,
              "An angle equal to the square corner of an exercise book is a:",
              {
                type: "mcq",
                options: [
                  "acute angle",
                  "right angle",
                  "obtuse angle",
                  "curved angle",
                ],
                correctIndex: 1,
              },
              [
                principle(
                  "definition",
                  "Right angle",
                  "A right angle is equal to the square corner of a rectangle or square.",
                ),
              ],
              [
                {
                  working: "The angle equals a square corner.",
                  reasoning:
                    "A square corner is the reference for a right angle.",
                  marks: "B1",
                },
              ],
              "Right angle",
            ),
            q(
              "g4-geo-angle-2",
              "standard",
              2,
              "An angle is smaller than a right angle. What is its name?",
              { type: "text", accepted: ["acute", "acute angle"] },
              [
                principle(
                  "definition",
                  "Acute angle",
                  "An acute angle is smaller than a right angle.",
                ),
              ],
              [
                {
                  working: "Compare it with a right angle.",
                  reasoning:
                    "The angle is stated to be smaller than the reference angle.",
                  marks: "M1",
                },
                {
                  working: "Acute angle",
                  reasoning: "Angles smaller than a right angle are acute.",
                  marks: "A1",
                },
              ],
              "An acute angle",
            ),
            q(
              "g4-geo-angle-3",
              "standard",
              2,
              "A classroom door is opened wider than a square corner but not all the way straight. Is the angle acute, right or obtuse?",
              {
                type: "mcq",
                options: ["acute", "right", "obtuse", "straight"],
                correctIndex: 2,
              },
              [
                principle(
                  "definition",
                  "Obtuse angle",
                  "An obtuse angle is greater than a right angle and less than a straight angle.",
                ),
              ],
              [
                {
                  working:
                    "The opening is wider than a right angle and less than a straight angle.",
                  reasoning:
                    "Both comparisons identify the interval for an obtuse angle.",
                  marks: "M1",
                },
                {
                  working: "Obtuse",
                  reasoning: "An angle in this interval is obtuse.",
                  marks: "A1",
                },
              ],
              "Obtuse angle",
            ),
            q(
              "g4-geo-angle-4",
              "advanced",
              3,
              "A learner turns from facing north to facing east, making a square-corner turn. State the type of angle and explain why turning the other way to face west also makes a right angle from north.",
              {
                type: "text",
                accepted: [
                  "right angle; both turns are quarter turns",
                  "right angle; north to east and north to west are each 90 degrees",
                  "both are right angles because each is a quarter turn",
                ],
              },
              [
                principle(
                  "convention",
                  "Angle as a turn",
                  "A right angle is a quarter turn; its classification depends on the size of the turn, not its direction.",
                ),
              ],
              [
                {
                  working: "North to east is one quarter turn.",
                  reasoning:
                    "A quarter turn is the size of a square-corner angle.",
                  marks: "M1",
                },
                {
                  working:
                    "North to west is also one quarter turn in the opposite direction.",
                  reasoning:
                    "Changing direction does not change the amount of turn.",
                  marks: "M1",
                },
                {
                  working: "Both turns form right angles.",
                  reasoning:
                    "The classification is determined by the equal quarter-turn size.",
                  marks: "A1",
                },
              ],
              "Both are right angles because each is a quarter turn",
            ),
          ],
        },
      ],
    },
    {
      slug: "two-dimensional-shapes",
      title: "2D shapes",
      description:
        "Identify and describe two-dimensional shapes by their sides, vertices and properties.",
      concepts: [
        {
          slug: "properties-of-2d-shapes",
          title: "Properties of 2D shapes",
          summary:
            "Name common plane shapes and classify them by sides, vertices and equal sides.",
          lesson: {
            objectives: [
              "Identify triangles, quadrilaterals and common polygons",
              "Count sides and vertices of familiar shapes",
              "Describe squares and rectangles using their properties",
            ],
            explanation: [
              "A two-dimensional (2D) shape is flat. Its boundary is made from straight sides or a curved edge. A polygon is a closed 2D shape made only from straight line segments.",
              "A triangle has three sides and three vertices. A quadrilateral has four sides and four vertices. The prefix ‘quad’ means four.",
              "A square has four equal sides and four right angles. A rectangle also has four right angles, and its opposite sides are equal. These properties help distinguish shapes even when they are rotated.",
            ],
            keyFacts: [
              {
                title: "Polygon",
                statement:
                  "A polygon is a closed 2D shape made of straight line segments.",
              },
              {
                title: "Square and rectangle",
                statement:
                  "A square has 4 equal sides and 4 right angles; a rectangle has 4 right angles and equal opposite sides.",
              },
            ],
            workedExample: {
              problem: "How many sides and vertices does a hexagon have?",
              steps: [
                "A hexagon is a polygon with six sides.",
                "Each pair of neighbouring sides meets at a vertex.",
                "It has six vertices, one at each meeting point.",
              ],
              answer: "6 sides and 6 vertices",
            },
            commonMistakes: [
              "Counting a corner twice when counting vertices",
              "Calling a rotated square a different shape",
              "Calling an open figure a polygon",
            ],
            realLifeLink:
              "Traffic signs, floor tiles and woven patterns around Kenya use familiar 2D shapes.",
          },
          questions: [
            q(
              "g4-geo-shape-1",
              "foundation",
              1,
              "How many sides does a triangle have?",
              { type: "mcq", options: ["2", "3", "4", "5"], correctIndex: 1 },
              [
                principle(
                  "definition",
                  "Triangle",
                  "A triangle is a polygon with three sides and three vertices.",
                ),
              ],
              [
                {
                  working: "A triangle has three sides.",
                  reasoning: "The prefix tri- indicates three.",
                  marks: "B1",
                },
              ],
              "3 sides",
            ),
            q(
              "g4-geo-shape-2",
              "standard",
              2,
              "A shape is a closed polygon with 4 sides and 4 vertices. What is the general name for it?",
              { type: "text", accepted: ["quadrilateral", "a quadrilateral"] },
              [
                principle(
                  "definition",
                  "Quadrilateral",
                  "A quadrilateral is a polygon with four sides and four vertices.",
                ),
              ],
              [
                {
                  working: "The shape has four sides.",
                  reasoning:
                    "A closed polygon with four sides is a quadrilateral.",
                  marks: "M1",
                },
                {
                  working: "Quadrilateral",
                  reasoning:
                    "The name applies to the whole class of four-sided polygons.",
                  marks: "A1",
                },
              ],
              "A quadrilateral",
            ),
            q(
              "g4-geo-shape-3",
              "standard",
              2,
              "Which statement describes a square?",
              {
                type: "mcq",
                options: [
                  "It has 3 equal sides",
                  "It has 4 equal sides and 4 right angles",
                  "It has 4 curved sides",
                  "It has 2 sides and 2 vertices",
                ],
                correctIndex: 1,
              },
              [
                principle(
                  "property",
                  "Square properties",
                  "A square has four equal sides and four right angles.",
                ),
              ],
              [
                {
                  working: "A square has four sides of equal length.",
                  reasoning:
                    "Equal side lengths distinguish it from a general rectangle.",
                  marks: "M1",
                },
                {
                  working: "It also has four right angles.",
                  reasoning:
                    "Both properties are needed to describe a square accurately.",
                  marks: "A1",
                },
              ],
              "It has 4 equal sides and 4 right angles",
              [
                "A rectangle has 4 right angles, but its sides are not all necessarily equal.",
              ],
            ),
            q(
              "g4-geo-shape-4",
              "advanced",
              3,
              "A rectangular sign has a perimeter made of 2 sides of 8 cm and 2 sides of 5 cm. How many sides and vertices does it have, and what is its perimeter?",
              {
                type: "text",
                accepted: [
                  "4 sides, 4 vertices; 26 cm",
                  "4 sides and 4 vertices; perimeter 26 cm",
                ],
              },
              [
                principle(
                  "property",
                  "Rectangle",
                  "A rectangle has four sides and four vertices, with opposite sides equal.",
                ),
                principle(
                  "formula",
                  "Perimeter",
                  "The perimeter is the total length of all sides.",
                ),
              ],
              [
                {
                  working: "A rectangle has 4 sides and 4 vertices.",
                  reasoning:
                    "Each of its four corners is a vertex where adjacent sides meet.",
                  marks: "M1",
                },
                {
                  working: "$8+5+8+5=26$ cm.",
                  reasoning:
                    "Add the lengths of all four boundary sides to find perimeter.",
                  marks: "M1",
                },
                {
                  working: "4 sides, 4 vertices; perimeter 26 cm.",
                  reasoning:
                    "The shape properties and measured boundary total are both included.",
                  marks: "A1",
                },
              ],
              "4 sides, 4 vertices; perimeter 26 cm",
            ),
          ],
        },
      ],
    },
  ],
};
