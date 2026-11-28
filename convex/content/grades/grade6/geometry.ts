import type { QuestionSeed, StrandSeed } from "../../types.ts";

type Step = QuestionSeed["markscheme"]["steps"][number];
type Principle = QuestionSeed["markscheme"]["principles"][number];

function q(
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principles: Principle[],
  steps: Step[],
  finalAnswer: string,
  examinerNotes?: string[],
): QuestionSeed {
  return {
    key,
    difficulty,
    marks,
    prompt,
    answer,
    markscheme: {
      principles,
      steps,
      finalAnswer,
      ...(examinerNotes === undefined ? {} : { examinerNotes }),
    },
  };
}

export const geometry: StrandSeed = {
  slug: "geometry",
  title: "Geometry",
  subStrands: [
    {
      slug: "lines",
      title: "Lines",
      description:
        "Identify and describe parallel, perpendicular and intersecting lines in plane shapes and familiar settings.",
      concepts: [
        {
          slug: "recognise-line-relationships",
          title: "Recognise line relationships",
          summary:
            "Distinguish parallel, perpendicular and intersecting lines by their direction and meeting points.",
          lesson: {
            objectives: [
              "Identify parallel and perpendicular lines",
              "Recognise intersecting lines",
              "Find line relationships in shapes and familiar objects",
            ],
            explanation: [
              "A line is straight and extends in both directions. In drawings, a line segment has two endpoints; geometry diagrams often use segments to show line relationships.",
              "Parallel lines stay the same distance apart and never meet, even when extended. Perpendicular lines meet at a right angle, which measures 90 degrees.",
              "Intersecting lines cross at a point. Perpendicular lines are a special pair of intersecting lines because the angle between them is a right angle.",
            ],
            keyFacts: [
              {
                title: "Parallel lines",
                statement:
                  "Parallel lines in the same plane do not meet and remain the same distance apart.",
              },
              {
                title: "Perpendicular lines",
                statement:
                  "Perpendicular lines intersect to form a right angle of 90 degrees.",
              },
            ],
            workedExample: {
              problem:
                "A rectangle is labelled ABCD in order around its boundary. Name one pair of perpendicular sides.",
              steps: [
                "Adjacent sides meet at a corner of the rectangle.",
                "Each rectangle corner is a right angle.",
                "Therefore, AB and BC are perpendicular.",
              ],
              answer: "AB and BC",
            },
            commonMistakes: [
              "Calling any two intersecting lines perpendicular",
              "Assuming parallel lines must be horizontal",
            ],
            realLifeLink:
              "Parallel and perpendicular lines appear in classroom floor tiles, window frames and road markings.",
          },
          questions: [
            q(
              "g6-geo-lines-1",
              "foundation",
              1,
              "Which pair of lines meet at a right angle?",
              {
                type: "mcq",
                options: [
                  "Parallel lines",
                  "Perpendicular lines",
                  "Curved lines",
                  "Slanting lines",
                ],
                correctIndex: 1,
              },
              [
                {
                  kind: "definition",
                  title: "Perpendicular lines",
                  statement:
                    "Perpendicular lines intersect to form a right angle of 90 degrees.",
                },
              ],
              [
                {
                  working: "Perpendicular lines form a 90-degree angle.",
                  reasoning:
                    "A right angle is the defining feature of perpendicular lines.",
                  marks: "B1",
                },
              ],
              "Perpendicular lines",
            ),
            q(
              "g6-geo-lines-2",
              "standard",
              2,
              "A rectangular window has sides AB, BC, CD and DA in order. Name a pair of parallel sides.",
              {
                type: "text",
                accepted: ["ab and cd", "cd and ab", "bc and da", "da and bc"],
              },
              [
                {
                  kind: "property",
                  title: "Opposite sides of a rectangle",
                  statement: "Opposite sides of a rectangle are parallel.",
                },
              ],
              [
                {
                  working: "AB is opposite CD; BC is opposite DA.",
                  reasoning:
                    "Sides opposite one another in a rectangle stay the same distance apart.",
                  marks: "M1",
                },
                {
                  working: "AB and CD (or BC and DA)",
                  reasoning: "Either pair of opposite sides is parallel.",
                  marks: "A1",
                },
              ],
              "AB and CD, or BC and DA",
            ),
            q(
              "g6-geo-lines-3",
              "standard",
              2,
              "Two straight roads cross. The angle between them is 90 degrees. What relationship do the roads have?",
              {
                type: "mcq",
                options: [
                  "They are parallel",
                  "They are perpendicular",
                  "They do not intersect",
                  "They are curved",
                ],
                correctIndex: 1,
              },
              [
                {
                  kind: "definition",
                  title: "Perpendicular lines",
                  statement:
                    "Two intersecting straight lines are perpendicular when they form a 90-degree angle.",
                },
              ],
              [
                {
                  working: "The roads intersect and the angle is 90 degrees.",
                  reasoning: "They meet and form a right angle.",
                  marks: "M1",
                },
                {
                  working: "The roads are perpendicular.",
                  reasoning:
                    "Intersecting at 90 degrees satisfies the definition of perpendicular lines.",
                  marks: "A1",
                },
              ],
              "Perpendicular",
            ),
            q(
              "g6-geo-lines-4",
              "advanced",
              3,
              "A rectangular school garden has adjacent sides of 18 m and 11 m. State the relationship between the two adjacent sides and explain how you know.",
              {
                type: "text",
                accepted: [
                  "perpendicular; adjacent sides of a rectangle meet at 90 degrees",
                  "perpendicular because adjacent sides meet at a right angle",
                  "perpendicular; they meet at a right angle",
                ],
              },
              [
                {
                  kind: "property",
                  title: "Rectangle angles",
                  statement:
                    "Each interior angle of a rectangle is a right angle of 90 degrees.",
                },
                {
                  kind: "definition",
                  title: "Perpendicular",
                  statement:
                    "Lines that meet at a right angle are perpendicular.",
                },
              ],
              [
                {
                  working: "The sides are adjacent sides of a rectangle.",
                  reasoning:
                    "Adjacent sides meet at a vertex of the rectangle.",
                  marks: "B1",
                },
                {
                  working: "They meet at 90 degrees.",
                  reasoning:
                    "Every interior angle of a rectangle is a right angle.",
                  marks: "M1",
                },
                {
                  working: "Therefore, the sides are perpendicular.",
                  reasoning:
                    "Lines meeting at 90 degrees are perpendicular, regardless of their lengths.",
                  marks: "A1",
                },
              ],
              "The adjacent sides are perpendicular because they meet at 90 degrees.",
            ),
          ],
        },
      ],
    },
    {
      slug: "angles",
      title: "Angles",
      description:
        "Recognise, compare, estimate and measure angles using degrees and a protractor.",
      concepts: [
        {
          slug: "classify-and-measure-angles",
          title: "Classify and measure angles",
          summary:
            "Classify angles by size and use a protractor to measure or draw angles in degrees.",
          lesson: {
            objectives: [
              "Recognise right, acute, obtuse and straight angles",
              "Measure an angle in degrees with a protractor",
              "Use a known angle property to reason about a simple diagram",
            ],
            explanation: [
              "An angle is formed when two rays meet at a common endpoint called the vertex. Angle size measures the amount of turn between the rays, not the length of the arms.",
              "A right angle is 90 degrees; an acute angle is less than 90 degrees; an obtuse angle is greater than 90 degrees but less than 180 degrees; a straight angle is 180 degrees.",
              "Place the centre of a protractor on the vertex and align its baseline with one arm. Read the scale that begins at zero on that arm, then include the degree symbol.",
            ],
            keyFacts: [
              {
                title: "Angle categories",
                statement:
                  "Acute: less than 90 degrees; right: 90 degrees; obtuse: between 90 and 180 degrees; straight: 180 degrees.",
              },
              {
                title: "Angles on a straight line",
                statement:
                  "Adjacent angles on a straight line add to 180 degrees.",
              },
            ],
            workedExample: {
              problem:
                "An angle on a straight line is split into 125 degrees and x degrees. Find x.",
              steps: [
                "Angles on a straight line add to 180 degrees.",
                "125 + x = 180.",
                "x = 180 - 125 = 55.",
              ],
              answer: "55 degrees",
            },
            commonMistakes: [
              "Reading the protractor scale that begins at 180 instead of zero on the starting arm",
              "Confusing an obtuse angle with an angle greater than a straight angle",
            ],
            realLifeLink:
              "Angles help describe turns at road junctions and the corners of roofs, doors and classroom furniture.",
          },
          questions: [
            q(
              "g6-geo-angle-1",
              "foundation",
              1,
              "An angle of 42 degrees is which type of angle?",
              {
                type: "mcq",
                options: ["Acute", "Right", "Obtuse", "Straight"],
                correctIndex: 0,
              },
              [
                {
                  kind: "definition",
                  title: "Acute angle",
                  statement:
                    "An acute angle is greater than 0 degrees and less than 90 degrees.",
                },
              ],
              [
                {
                  working: "42 is less than 90.",
                  reasoning: "An angle smaller than a right angle is acute.",
                  marks: "B1",
                },
              ],
              "Acute angle",
            ),
            q(
              "g6-geo-angle-2",
              "standard",
              2,
              "An angle is 138 degrees. Is it acute, right or obtuse?",
              { type: "text", accepted: ["obtuse", "an obtuse angle"] },
              [
                {
                  kind: "definition",
                  title: "Obtuse angle",
                  statement:
                    "An obtuse angle is greater than 90 degrees and less than 180 degrees.",
                },
              ],
              [
                {
                  working: "90 < 138 < 180",
                  reasoning:
                    "Compare the angle with a right angle and a straight angle.",
                  marks: "M1",
                },
                {
                  working: "It is obtuse.",
                  reasoning: "An angle between 90 and 180 degrees is obtuse.",
                  marks: "A1",
                },
              ],
              "Obtuse angle",
            ),
            q(
              "g6-geo-angle-3",
              "standard",
              2,
              "Two adjacent angles on a straight line are 67 degrees and x degrees. Find x.",
              { type: "numeric", value: 113, unit: "degrees" },
              [
                {
                  kind: "property",
                  title: "Angles on a straight line",
                  statement:
                    "Adjacent angles on a straight line sum to 180 degrees.",
                },
              ],
              [
                {
                  working: "67 + x = 180",
                  reasoning:
                    "The two adjacent angles together form a straight angle.",
                  marks: "M1",
                },
                {
                  working: "x = 180 - 67 = 113 degrees",
                  reasoning: "Subtract the known angle from 180 degrees.",
                  marks: "A1",
                },
              ],
              "113 degrees",
            ),
            q(
              "g6-geo-angle-4",
              "advanced",
              3,
              "Two angles on a straight line are in the ratio 2:3. Find the size of the larger angle.",
              { type: "numeric", value: 108, unit: "degrees" },
              [
                {
                  kind: "property",
                  title: "Angles on a straight line",
                  statement: "The two adjacent angles sum to 180 degrees.",
                },
                {
                  kind: "principle",
                  title: "Ratio parts",
                  statement:
                    "In a ratio, quantities are represented by equal-sized parts.",
                },
              ],
              [
                {
                  working: "Total parts = 2 + 3 = 5",
                  reasoning:
                    "The two angles are made from five equal ratio parts altogether.",
                  marks: "M1",
                },
                {
                  working: "One part = 180 \u00f7 5 = 36 degrees",
                  reasoning:
                    "The full 180-degree straight angle is shared equally among five parts.",
                  marks: "M1",
                },
                {
                  working: "Larger angle = 3 \u00d7 36 = 108 degrees",
                  reasoning:
                    "The larger angle corresponds to three ratio parts.",
                  marks: "A1",
                },
              ],
              "108 degrees",
            ),
          ],
        },
      ],
    },
    {
      slug: "three-dimensional-objects",
      title: "3D objects",
      description:
        "Identify and describe three-dimensional objects using their faces, edges and vertices.",
      concepts: [
        {
          slug: "describe-three-dimensional-objects",
          title: "Describe three-dimensional objects",
          summary:
            "Classify common solids and identify their faces, edges, vertices and distinguishing properties.",
          lesson: {
            objectives: [
              "Recognise cubes, cuboids, cylinders, cones and spheres",
              "Count faces, edges and vertices of common solids",
              "Match a solid to its properties and familiar objects",
            ],
            explanation: [
              "A three-dimensional object has length, width and height. A face is a flat or curved surface, an edge is where two faces meet, and a vertex is a corner where edges meet.",
              "A cube has six square faces, 12 edges and 8 vertices. A cuboid also has six faces, 12 edges and 8 vertices, but its faces are rectangles (a square face is also a rectangle).",
              "Some solids have curved surfaces. A cylinder has two flat circular faces and one curved surface; a cone has one flat circular face, one curved surface and one vertex; a sphere has one curved surface and no edges or vertices.",
            ],
            keyFacts: [
              {
                title: "Cube and cuboid",
                statement: "Each has 6 faces, 12 edges and 8 vertices.",
              },
              {
                title: "Curved solids",
                statement:
                  "A sphere has no flat face, edge or vertex; a cone has one vertex.",
              },
            ],
            workedExample: {
              problem: "How many faces, edges and vertices does a cube have?",
              steps: [
                "A cube has a top and bottom face, plus four side faces: 6 faces.",
                "It has four edges around the top, four around the bottom and four joining them: 12 edges.",
                "It has four top corners and four bottom corners: 8 vertices.",
              ],
              answer: "6 faces, 12 edges and 8 vertices",
            },
            commonMistakes: [
              "Counting only visible faces in a drawing",
              "Calling a curved surface an edge",
            ],
            realLifeLink:
              "Solids can be recognised in everyday Kenyan items such as a dice, a tin, a ball or a water tank.",
          },
          questions: [
            q(
              "g6-geo-3d-1",
              "foundation",
              1,
              "How many vertices does a cube have?",
              { type: "numeric", value: 8, unit: "vertices" },
              [
                {
                  kind: "property",
                  title: "Cube",
                  statement:
                    "A cube has 8 vertices, 12 edges and 6 square faces.",
                },
              ],
              [
                {
                  working:
                    "A cube has 4 vertices on the top and 4 on the bottom.",
                  reasoning:
                    "Each square face contributes four corners, with the top and bottom corners distinct.",
                  marks: "B1",
                },
              ],
              "8 vertices",
            ),
            q(
              "g6-geo-3d-2",
              "standard",
              2,
              "A closed tin has two flat circular ends and one curved surface. What 3D object is it?",
              { type: "text", accepted: ["cylinder", "a cylinder"] },
              [
                {
                  kind: "definition",
                  title: "Cylinder",
                  statement:
                    "A cylinder has two circular flat faces and one curved surface.",
                },
              ],
              [
                {
                  working: "The object has two circular flat faces.",
                  reasoning:
                    "The pair of matching circular ends is a defining feature of a cylinder.",
                  marks: "M1",
                },
                {
                  working: "It is a cylinder.",
                  reasoning:
                    "Its two circular faces and curved surface match the cylinder properties.",
                  marks: "A1",
                },
              ],
              "Cylinder",
            ),
            q(
              "g6-geo-3d-3",
              "standard",
              2,
              "Which solid has one circular flat face, one curved surface and one vertex?",
              {
                type: "mcq",
                options: ["Cylinder", "Cone", "Sphere", "Cuboid"],
                correctIndex: 1,
              },
              [
                {
                  kind: "definition",
                  title: "Cone",
                  statement:
                    "A cone has one circular flat face, one curved surface and one vertex.",
                },
              ],
              [
                {
                  working: "A cone has a circular base and one pointed vertex.",
                  reasoning:
                    "The curved surface narrows from the circular base to the single vertex.",
                  marks: "M1",
                },
                {
                  working: "Cone",
                  reasoning:
                    "Only the cone matches all three stated properties.",
                  marks: "A1",
                },
              ],
              "Cone",
            ),
            q(
              "g6-geo-3d-4",
              "advanced",
              3,
              "A cuboid has 6 faces, 12 edges and 8 vertices. A cube also has these counts. Give one property that distinguishes a cube from a cuboid that is not a cube.",
              {
                type: "text",
                accepted: [
                  "a cube has all square faces",
                  "all faces of a cube are squares",
                  "a cube has six square faces",
                ],
              },
              [
                {
                  kind: "property",
                  title: "Cube faces",
                  statement: "All six faces of a cube are congruent squares.",
                },
                {
                  kind: "property",
                  title: "Cuboid faces",
                  statement:
                    "A cuboid has rectangular faces, which need not all be squares.",
                },
              ],
              [
                {
                  working:
                    "Both solids have the same number of faces, edges and vertices.",
                  reasoning:
                    "The counts alone do not distinguish a cube from a cuboid.",
                  marks: "B1",
                },
                {
                  working: "A cube has six square faces.",
                  reasoning:
                    "The shape of the faces is the distinguishing property.",
                  marks: "M1",
                },
                {
                  working:
                    "A non-cube cuboid has rectangular faces that are not all squares.",
                  reasoning:
                    "Its dimensions need not be equal, unlike those of a cube.",
                  marks: "A1",
                },
              ],
              "A cube has six square faces; a non-cube cuboid does not have all square faces.",
            ),
          ],
        },
      ],
    },
  ],
};
