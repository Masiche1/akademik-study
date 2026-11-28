import type { StrandSeed } from "../../types.ts";

export const measurementsAndGeometry: StrandSeed = {
  slug: "measurements-and-geometry",
  title: "Measurements and Geometry",
  subStrands: [
    {
      slug: "similarity-and-enlargement",
      title: "Similarity and enlargement",
      description:
        "Use corresponding sides and scale factors to identify similar figures and find unknown lengths.",
      concepts: [
        {
          slug: "similar-figures-and-scale-factor",
          title: "Similar figures and scale factors",
          summary:
            "Recognise similar figures and use a linear scale factor to calculate corresponding lengths and perimeters.",
          lesson: {
            objectives: [
              "Identify corresponding sides in similar figures",
              "Calculate a linear scale factor",
              "Use scale factors to find missing lengths and perimeters",
            ],
            explanation: [
              "Similar figures have the same shape: their corresponding angles are equal and corresponding sides are in a constant ratio. The constant ratio from one figure to another is the linear scale factor.",
              "If a small corresponding length is $a$ and the matching enlarged length is $b$, the scale factor from small to large is $k=\\frac ba$. Multiply every length in the first figure by $k$ to obtain its corresponding length in the second.",
              "Perimeter is a length, so it also changes by the linear scale factor. Area changes by the square of the linear scale factor; this distinction prevents confusing a length ratio with an area ratio.",
            ],
            keyFacts: [
              {
                title: "Similarity",
                statement:
                  "Corresponding angles are equal and corresponding side lengths have a common ratio.",
              },
              {
                title: "Linear scale factor",
                statement:
                  "$k=\\frac{\\text{new corresponding length}}{\\text{original corresponding length}}$.",
              },
              {
                title: "Perimeter and area",
                statement: "Perimeters scale by $k$; areas scale by $k^2$.",
              },
            ],
            workedExample: {
              problem:
                "A model has a length of 12 cm and represents a real item of length 3 m. Find the model-to-real linear scale ratio in simplest form.",
              steps: [
                "Convert 3 m to 300 cm",
                "Model-to-real ratio $=12:300$",
                "Divide both terms by 12 to obtain $1:25$",
              ],
              answer: "Scale ratio $1:25$",
            },
            commonMistakes: [
              "Comparing non-corresponding sides",
              "Using the reciprocal scale factor",
              "Applying the linear factor, rather than its square, to area",
            ],
            realLifeLink:
              "Architects and surveyors use scale drawings to represent buildings and land while preserving the ratios of corresponding lengths.",
          },
          questions: [
            {
              key: "g10-sim-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "Two triangles are similar. A side of 4 cm in the first corresponds to 10 cm in the second. What is the scale factor from the first triangle to the second?",
              answer: {
                type: "mcq",
                options: ["$2.5$", "$0.4$", "$6$", "$14$"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Linear scale factor",
                    statement:
                      "The scale factor is the ratio of a new length to its corresponding original length.",
                  },
                ],
                steps: [
                  {
                    working: "$10\\div4=2.5$.",
                    reasoning:
                      "Divide the second triangle's side by the corresponding first side.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$2.5$",
              },
            },
            {
              key: "g10-sim-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A similar triangle has sides 6 cm, 8 cm and 10 cm. The side corresponding to 8 cm in a larger triangle is 20 cm. Find the larger triangle's perimeter.",
              answer: { type: "numeric", value: 60, unit: "cm" },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Corresponding sides",
                    statement:
                      "For similar figures, all corresponding side lengths are in the same ratio.",
                  },
                  {
                    kind: "formula",
                    title: "Perimeter",
                    statement: "The perimeter is the sum of the side lengths.",
                  },
                ],
                steps: [
                  {
                    working: "$k=20\\div8=2.5$.",
                    reasoning:
                      "The ratio of a corresponding pair gives the enlargement factor.",
                    marks: "M1",
                  },
                  {
                    working: "$2.5(6+8+10)=2.5(24)=60$ cm.",
                    reasoning:
                      "Perimeter scales by the same linear factor as every side.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$60\\text{ cm}$",
              },
            },
            {
              key: "g10-sim-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Two similar plots have corresponding side lengths in the ratio small:large $=3:5$. The small plot has a side of 12 m. Find the corresponding side of the large plot.",
              answer: { type: "numeric", value: 20, unit: "m" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Equivalent ratios",
                    statement:
                      "Corresponding lengths in similar figures have equal ratios.",
                  },
                ],
                steps: [
                  {
                    working: "Scale factor $=\\frac53$.",
                    reasoning:
                      "The ratio is from the small plot to the large plot, so the enlargement factor is $5/3$.",
                    marks: "M1",
                  },
                  {
                    working: "$12\\times\\frac53=20$ m.",
                    reasoning:
                      "Multiply the small corresponding length by the enlargement factor.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$20\\text{ m}$",
              },
            },
            {
              key: "g10-sim-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A map is drawn at a scale of 1:50 000. A straight road measures 7.6 cm on the map. Find its actual length in kilometres.",
              answer: {
                type: "numeric",
                value: 3.8,
                tolerance: 0.001,
                unit: "km",
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Map scale",
                    statement:
                      "A scale of 1:50 000 means one map unit represents 50 000 of the same units on the ground.",
                  },
                  {
                    kind: "convention",
                    title: "Metric length conversion",
                    statement: "$100\\,000$ cm $=1$ km.",
                  },
                ],
                steps: [
                  {
                    working: "$7.6\\times50\\,000=380\\,000$ cm.",
                    reasoning:
                      "Multiply map length by the scale denominator to obtain the real length in the same unit.",
                    marks: "M1",
                  },
                  {
                    working: "$380\\,000$ cm $=3.8$ km.",
                    reasoning:
                      "Convert centimetres to kilometres by dividing by 100 000.",
                    marks: "M1",
                  },
                  {
                    working: "Actual length $=3.8$ km.",
                    reasoning: "The result is expressed in the requested unit.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$3.8\\text{ km}$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "reflection-and-congruence",
      title: "Reflection and congruence",
      description:
        "Reflect points and shapes in a line and explain how reflection preserves lengths, angles and congruence.",
      concepts: [
        {
          slug: "reflection-properties-and-images",
          title: "Reflections and congruent images",
          summary:
            "Locate reflected points and use the invariant properties of reflection to establish congruence.",
          lesson: {
            objectives: [
              "Reflect points in horizontal, vertical and coordinate axes",
              "Describe the line of reflection as a perpendicular bisector",
              "State which measurements remain invariant under reflection",
            ],
            explanation: [
              "A reflection maps each point to the opposite side of a mirror line, at the same perpendicular distance from that line. The mirror line is the perpendicular bisector of the segment joining a point to its image.",
              "Reflection preserves distance and angle size. Therefore an image has the same shape and size as its original: the figures are congruent. Orientation is reversed, so the image is a mirror image rather than a translated copy.",
              "In coordinates, reflection in the $x$-axis maps $(x,y)$ to $(x,-y)$, while reflection in the $y$-axis maps $(x,y)$ to $(-x,y)$. Check the coordinate change against the stated mirror line.",
            ],
            keyFacts: [
              {
                title: "Reflection in the x-axis",
                statement: "$(x,y)\\mapsto(x,-y)$.",
              },
              {
                title: "Reflection in the y-axis",
                statement: "$(x,y)\\mapsto(-x,y)$.",
              },
              {
                title: "Congruence",
                statement:
                  "Congruent figures have equal corresponding sides and equal corresponding angles.",
              },
            ],
            workedExample: {
              problem: "Reflect point $P(3,-2)$ in the $y$-axis.",
              steps: [
                "Reflection in the $y$-axis changes the sign of the $x$-coordinate",
                "Keep $y=-2$ unchanged",
                "Image is $P'(-3,-2)$",
              ],
              answer: "$P'(-3,-2)$",
            },
            commonMistakes: [
              "Changing both coordinates when reflecting in one coordinate axis",
              "Measuring the distance to the mirror line diagonally rather than perpendicularly",
              "Claiming that reflection changes the size of the figure",
            ],
            realLifeLink:
              "Reflection symmetry is used to analyse patterns in beadwork, textile designs and architectural decoration across Kenya.",
          },
          questions: [
            {
              key: "g10-ref-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "Point $A(4,3)$ is reflected in the $x$-axis. What are the coordinates of its image?",
              answer: {
                type: "mcq",
                options: ["$(4,-3)$", "$(-4,3)$", "$(-4,-3)$", "$(3,4)$"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Reflection in x-axis",
                    statement: "The mapping is $(x,y)\\mapsto(x,-y)$.",
                  },
                ],
                steps: [
                  {
                    working: "$(4,3)\\mapsto(4,-3)$.",
                    reasoning:
                      "The $x$-coordinate remains fixed and the sign of $y$ changes.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$(4,-3)$",
              },
            },
            {
              key: "g10-ref-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Point $B(-2,5)$ is reflected in the $y$-axis. Find the image coordinates.",
              answer: { type: "text", accepted: ["(2,5)", "2,5"] },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Reflection in y-axis",
                    statement: "The mapping is $(x,y)\\mapsto(-x,y)$.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Change the sign of the $x$-coordinate: $-2\\mapsto2$.",
                    reasoning:
                      "The point and its image are equally far from the $y$-axis.",
                    marks: "M1",
                  },
                  {
                    working: "$y=5$ remains unchanged; image $(2,5)$.",
                    reasoning:
                      "The mirror line is vertical, so the vertical coordinate is unchanged.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$(2,5)$",
              },
            },
            {
              key: "g10-ref-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A triangle is reflected in a line. State the relationship between its original and image perimeters and give the geometric term for their relationship.",
              answer: {
                type: "text",
                accepted: [
                  "equal; congruent",
                  "the perimeters are equal; the triangles are congruent",
                  "congruent; equal perimeter",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Reflection is an isometry",
                    statement:
                      "A reflection preserves lengths and angle sizes.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Every side length is preserved, so the perimeter is unchanged.",
                    reasoning:
                      "Perimeter is the sum of the side lengths, each of which is invariant under reflection.",
                    marks: "M1",
                  },
                  {
                    working: "The triangles are congruent.",
                    reasoning:
                      "The image has the same size and shape as the original.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "Equal perimeters; the triangles are congruent.",
              },
            },
            {
              key: "g10-ref-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A point $P(7,-1)$ is reflected in the line $x=2$. Find the coordinates of $P'$ and verify that the mirror line is the perpendicular bisector of $PP'$.",
              answer: {
                type: "text",
                accepted: [
                  "(-3,-1); midpoint (2,-1), pp' is horizontal and x=2 is perpendicular",
                  "(-3,-1); midpoint (2,-1), the line is perpendicular to pp'",
                  "(-3,-1); midpoint (2,-1), line x=2 bisects pp' perpendicularly",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Reflection",
                    statement:
                      "A point and its image lie on a line perpendicular to the mirror line and are equidistant from it.",
                  },
                  {
                    kind: "property",
                    title: "Midpoint",
                    statement:
                      "The midpoint of endpoints $(x_1,y_1)$ and $(x_2,y_2)$ is $((x_1+x_2)/2,(y_1+y_2)/2)$.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$P$ is 5 units right of $x=2$, so $P'$ is 5 units left: $(-3,-1)$.",
                    reasoning:
                      "Reflection preserves perpendicular distance from the mirror line.",
                    marks: "M1",
                  },
                  {
                    working:
                      "Midpoint $=\\left(\\frac{7+(-3)}2,\\frac{-1+(-1)}2\\right)=(2,-1)$.",
                    reasoning: "The midpoint lies on the stated mirror line.",
                    marks: "M1",
                  },
                  {
                    working: "$PP'$ is horizontal and $x=2$ is vertical.",
                    reasoning:
                      "The joining segment is perpendicular to the mirror line, confirming the perpendicular-bisector property.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "$P'=(-3,-1)$; $x=2$ bisects $PP'$ at right angles.",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "rotation",
      title: "Rotation",
      description:
        "Rotate points and shapes through specified angles about a centre, using direction and coordinate rules accurately.",
      concepts: [
        {
          slug: "rotations-on-coordinate-plane",
          title: "Rotations on the coordinate plane",
          summary:
            "Apply quarter-turn coordinate rules and describe rotations by centre, angle and direction.",
          lesson: {
            objectives: [
              "Describe a rotation by its centre, angle and direction",
              "Rotate points about the origin through quarter-turns",
              "Recognise that rotation preserves lengths and angles",
            ],
            explanation: [
              "A rotation turns a figure about a fixed centre. It is fully described by the centre, the angle of rotation and the direction, usually clockwise or anticlockwise. Every point stays the same distance from the centre.",
              "For a rotation about the origin, a quarter-turn anticlockwise maps $(x,y)$ to $(-y,x)$; a quarter-turn clockwise maps $(x,y)$ to $(y,-x)$. A half-turn maps $(x,y)$ to $(-x,-y)$.",
              "Rotations preserve lengths and angle sizes, so the image is congruent to the original. Coordinate rules stated here apply to rotations about the origin; for another centre, account for the centre's position.",
            ],
            keyFacts: [
              {
                title: "90° anticlockwise",
                statement: "$(x,y)\\mapsto(-y,x)$ about the origin.",
              },
              {
                title: "90° clockwise",
                statement: "$(x,y)\\mapsto(y,-x)$ about the origin.",
              },
              {
                title: "180° rotation",
                statement: "$(x,y)\\mapsto(-x,-y)$ about the origin.",
              },
            ],
            workedExample: {
              problem:
                "Rotate $Q(2,5)$ through 90° anticlockwise about the origin.",
              steps: [
                "Use $(x,y)\\mapsto(-y,x)$",
                "Substitute $x=2$, $y=5$: $(-5,2)$",
              ],
              answer: "$Q'(-5,2)$",
            },
            commonMistakes: [
              "Confusing clockwise and anticlockwise quarter-turn rules",
              "Changing only one coordinate for a quarter-turn",
              "Describing a rotation without specifying its centre",
            ],
            realLifeLink:
              "Rotation describes the turning of a wheel, wind turbine blade or traditional pattern around a fixed centre.",
          },
          questions: [
            {
              key: "g10-rot-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "Rotate $(2,1)$ through 90° anticlockwise about the origin.",
              answer: {
                type: "mcq",
                options: ["$(-1,2)$", "$(1,-2)$", "$(-2,-1)$", "$(2,-1)$"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "90° anticlockwise",
                    statement: "About the origin, $(x,y)\\mapsto(-y,x)$.",
                  },
                ],
                steps: [
                  {
                    working: "$(2,1)\\mapsto(-1,2)$.",
                    reasoning:
                      "Apply the anticlockwise quarter-turn rule to the coordinates.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$(-1,2)$",
              },
            },
            {
              key: "g10-rot-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Rotate $R(-3,4)$ through 90° clockwise about the origin. Find its image.",
              answer: { type: "text", accepted: ["(4,3)", "4,3"] },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "90° clockwise",
                    statement: "About the origin, $(x,y)\\mapsto(y,-x)$.",
                  },
                ],
                steps: [
                  {
                    working: "$(-3,4)\\mapsto(4,3)$.",
                    reasoning:
                      "The new first coordinate is the old $y$, and the new second coordinate is the negative of the old $x$.",
                    marks: "M1",
                  },
                  {
                    working: "Image $R'=(4,3)$.",
                    reasoning: "Both coordinates follow the clockwise rule.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$R'(4,3)$",
              },
            },
            {
              key: "g10-rot-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Rotate $S(6,-2)$ through 180° about the origin. Give the image coordinates.",
              answer: { type: "text", accepted: ["(-6,2)", "-6,2"] },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Half-turn",
                    statement:
                      "A 180° rotation about the origin maps $(x,y)$ to $(-x,-y)$.",
                  },
                ],
                steps: [
                  {
                    working: "$(6,-2)\\mapsto(-6,2)$.",
                    reasoning:
                      "A half-turn changes the sign of both coordinates.",
                    marks: "M1",
                  },
                  {
                    working: "Image $=(-6,2)$.",
                    reasoning:
                      "The image remains the same distance from the origin, in the opposite direction.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$(-6,2)$",
              },
            },
            {
              key: "g10-rot-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A point $P(2,1)$ is rotated 90° anticlockwise about the origin to $P'$. It is then rotated 90° anticlockwise again about the same centre to $P''$. Find $P''$ and describe the single equivalent rotation.",
              answer: {
                type: "text",
                accepted: [
                  "(-2,-1); 180 degrees anticlockwise",
                  "(-2,-1); 180° anticlockwise",
                  "(-2,-1), 180 degrees",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Composition of rotations",
                    statement:
                      "Successive rotations about the same centre combine by adding their directed angles.",
                  },
                  {
                    kind: "convention",
                    title: "Quarter-turn mapping",
                    statement:
                      "A 90° anticlockwise rotation maps $(x,y)$ to $(-y,x)$.",
                  },
                ],
                steps: [
                  {
                    working: "$P' =(-1,2)$.",
                    reasoning:
                      "Apply the 90° anticlockwise rule to the original point.",
                    marks: "M1",
                  },
                  {
                    working: "$P''=(-2,-1)$.",
                    reasoning: "Apply the same rule to $(-1,2)$.",
                    marks: "M1",
                  },
                  {
                    working: "$90°+90°=180°$ anticlockwise.",
                    reasoning:
                      "Both rotations have the same centre and direction, so their angles add.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "$P''=(-2,-1)$; equivalent to a 180° anticlockwise rotation.",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "angle-properties-of-a-circle",
      title: "Angle properties of a circle",
      description:
        "Use theorems about angles at the centre and circumference, angles in a semicircle, and cyclic quadrilaterals.",
      concepts: [
        {
          slug: "circle-angle-theorems",
          title: "Angles at the centre and circumference",
          summary:
            "Apply core circle theorems to find unknown angles and justify each deduction.",
          lesson: {
            objectives: [
              "Relate the angle at the centre to an angle at the circumference subtended by the same arc",
              "Use the angle in a semicircle theorem",
              "Find angles in cyclic quadrilaterals using opposite-angle properties",
            ],
            explanation: [
              "An angle at the circumference standing on an arc is half the angle at the centre standing on the same arc. Confirm that both angles intercept the same chord or arc before using this relationship.",
              "The angle in a semicircle is a right angle: a triangle formed with the diameter as one side has a 90° angle at the circumference. This follows as a special case of the centre-circumference theorem.",
              "A cyclic quadrilateral has all four vertices on one circle. Its opposite interior angles add to 180°. Identify the quadrilateral's opposite pair, form an equation, and use the fact that the angles of a triangle sum to 180° when required.",
            ],
            keyFacts: [
              {
                title: "Centre and circumference",
                statement:
                  "The angle at the centre is twice the angle at the circumference standing on the same arc.",
              },
              {
                title: "Angle in a semicircle",
                statement:
                  "An angle subtended by a diameter at the circumference is $90°$.",
              },
              {
                title: "Cyclic quadrilateral",
                statement:
                  "Opposite angles in a cyclic quadrilateral sum to $180°$.",
              },
            ],
            workedExample: {
              problem:
                "An angle at the circumference subtending an arc is 32°. Find the angle at the centre subtending the same arc.",
              steps: [
                "The centre angle is twice the circumference angle on the same arc",
                "$2\\times32°=64°$",
              ],
              answer: "$64°$",
            },
            commonMistakes: [
              "Using the centre-circumference rule for angles on different arcs",
              "Halving the circumference angle instead of doubling it to find the centre angle",
              "Using the adjacent-angle sum rather than the opposite-angle rule for a cyclic quadrilateral",
            ],
            realLifeLink:
              "Circle theorems help determine angles in circular structures, wheels, arches and roundabouts when only some measurements are directly available.",
          },
          questions: [
            {
              key: "g10-circle-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "An angle at the circumference is 35° and subtends the same arc as an angle at the centre. Find the angle at the centre.",
              answer: {
                type: "mcq",
                options: ["70°", "35°", "17.5°", "145°"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Centre-circumference theorem",
                    statement:
                      "The angle at the centre is twice the angle at the circumference standing on the same arc.",
                  },
                ],
                steps: [
                  {
                    working: "$2\\times35°=70°$.",
                    reasoning:
                      "The centre angle is twice the circumference angle on the same arc.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$70°$",
              },
            },
            {
              key: "g10-circle-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "AB is a diameter of a circle and C lies on the circumference. Find $\\angle ACB$.",
              answer: { type: "numeric", value: 90, unit: "°" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Angle in a semicircle",
                    statement:
                      "The angle subtended by a diameter at the circumference is a right angle.",
                  },
                ],
                steps: [
                  {
                    working: "$AB$ is a diameter, so it subtends a semicircle.",
                    reasoning:
                      "The endpoints of the diameter define a 180° arc.",
                    marks: "M1",
                  },
                  {
                    working: "$\\angle ACB=90°$.",
                    reasoning: "An angle in a semicircle is a right angle.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$90°$",
              },
            },
            {
              key: "g10-circle-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A cyclic quadrilateral has one interior angle of 112°. Find its opposite interior angle.",
              answer: { type: "numeric", value: 68, unit: "°" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Opposite angles in a cyclic quadrilateral",
                    statement:
                      "Opposite angles of a cyclic quadrilateral sum to 180°.",
                  },
                ],
                steps: [
                  {
                    working: "$180°-112°$.",
                    reasoning:
                      "Opposite angles in a cyclic quadrilateral are supplementary.",
                    marks: "M1",
                  },
                  {
                    working: "$68°$.",
                    reasoning: "Subtract the known angle from 180°.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$68°$",
              },
            },
            {
              key: "g10-circle-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "In a circle, angle $AOB$ at the centre is 148°. Point C lies on the major arc AB, and point D lies on the minor arc AB. Find $\\angle ACB$ and $\\angle ADB$.",
              answer: {
                type: "text",
                accepted: ["74 degrees; 106 degrees", "74°; 106°", "74, 106"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Centre-circumference theorem",
                    statement:
                      "An angle at the circumference is half the angle at the centre standing on the same arc.",
                  },
                  {
                    kind: "convention",
                    title: "Angles on opposite arcs",
                    statement:
                      "The angle subtended by chord AB at points on opposite arcs stands on the complementary minor or major arc.",
                  },
                ],
                steps: [
                  {
                    working: "$\\angle ACB=148°\\div2=74°$.",
                    reasoning:
                      "C lies on the major arc, so the inscribed angle intercepts the minor arc corresponding to the 148° central angle.",
                    marks: "M1",
                  },
                  {
                    working: "Reflex centre angle $=360°-148°=212°$.",
                    reasoning:
                      "D lies on the minor arc, so its angle intercepts the major arc AB.",
                    marks: "M1",
                  },
                  {
                    working: "$\\angle ADB=212°\\div2=106°$.",
                    reasoning:
                      "The circumference angle is half the reflex centre angle standing on the same major arc.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\angle ACB=74°$, $\\angle ADB=106°$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "trigonometry",
      title: "Trigonometry",
      description:
        "Use sine, cosine and tangent ratios in right-angled triangles to find unknown sides and angles.",
      concepts: [
        {
          slug: "right-angled-trigonometry",
          title: "Trigonometric ratios in right-angled triangles",
          summary:
            "Choose and apply the appropriate trigonometric ratio to calculate an unknown side or angle.",
          lesson: {
            objectives: [
              "Identify opposite, adjacent and hypotenuse relative to a stated angle",
              "Choose between sine, cosine and tangent",
              "Calculate unknown lengths and angles using a calculator",
            ],
            explanation: [
              "In a right-angled triangle, the hypotenuse is opposite the right angle and is the longest side. Relative to an acute angle, the opposite side is across from it and the adjacent side touches it but is not the hypotenuse.",
              "The trigonometric ratios are $\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}}$, $\\cos\\theta=\\frac{\\text{adjacent}}{\\text{hypotenuse}}$, and $\\tan\\theta=\\frac{\\text{opposite}}{\\text{adjacent}}$. Select the ratio containing the known and required sides.",
              "To find an angle, use the corresponding inverse ratio, such as $\\theta=\\sin^{-1}(r)$. Ensure the calculator is in degree mode when the angle is required in degrees, and round only as instructed.",
            ],
            keyFacts: [
              {
                title: "Sine ratio",
                statement: "$\\sin\\theta=\\frac{O}{H}$.",
              },
              {
                title: "Cosine ratio",
                statement: "$\\cos\\theta=\\frac{A}{H}$.",
              },
              {
                title: "Tangent ratio",
                statement: "$\\tan\\theta=\\frac{O}{A}$.",
              },
            ],
            workedExample: {
              problem:
                "A right triangle has hypotenuse 10 cm and an acute angle of 30°. Find the side opposite the angle.",
              steps: [
                "Use sine because opposite and hypotenuse are involved",
                "$\\sin30°=\\frac{O}{10}$",
                "$O=10\\sin30°=5$ cm",
              ],
              answer: "$5\\text{ cm}$",
            },
            commonMistakes: [
              "Identifying opposite and adjacent without reference to the specified angle",
              "Using the hypotenuse as a side in the tangent ratio",
              "Using an inverse ratio when finding a side, or failing to use one when finding an angle",
            ],
            realLifeLink:
              "Surveyors can use angles of elevation and measured distances to estimate the height of a building or hill without measuring it directly.",
          },
          questions: [
            {
              key: "g10-trig-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "In a right-angled triangle, relative to angle $\\theta$, the opposite side is 3 cm and the hypotenuse is 5 cm. What is $\\sin\\theta$?",
              answer: {
                type: "mcq",
                options: [
                  "$\\frac35$",
                  "$\\frac45$",
                  "$\\frac53$",
                  "$\\frac34$",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Sine ratio",
                    statement:
                      "$\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}}$.",
                  },
                ],
                steps: [
                  {
                    working: "$\\sin\\theta=\\frac35$.",
                    reasoning:
                      "Substitute the given opposite side and hypotenuse into the sine ratio.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$\\sin\\theta=\\frac35$",
              },
            },
            {
              key: "g10-trig-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A right-angled triangle has hypotenuse 13 cm and one leg 5 cm. Find the other leg.",
              answer: { type: "numeric", value: 12, unit: "cm" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Pythagoras' theorem",
                    statement:
                      "In a right-angled triangle, $a^2+b^2=c^2$, where $c$ is the hypotenuse.",
                  },
                ],
                steps: [
                  {
                    working: "$x^2+5^2=13^2$.",
                    reasoning:
                      "The triangle is right-angled, so Pythagoras' theorem relates its three sides.",
                    marks: "M1",
                  },
                  {
                    working: "$x^2=169-25=144$, hence $x=12$ cm.",
                    reasoning:
                      "Take the positive square root because a side length is positive.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$12\\text{ cm}$",
              },
            },
            {
              key: "g10-trig-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A ramp 5 m long makes an angle of 30° with the horizontal. Find its vertical rise, to 2 decimal places.",
              answer: {
                type: "numeric",
                value: 2.5,
                tolerance: 0.005,
                unit: "m",
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Sine ratio",
                    statement:
                      "$\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}}$.",
                  },
                ],
                steps: [
                  {
                    working: "$\\sin30°=\\frac{h}{5}$.",
                    reasoning:
                      "The rise is opposite the angle and the ramp is the hypotenuse.",
                    marks: "M1",
                  },
                  {
                    working: "$h=5\\sin30°=2.50$ m.",
                    reasoning:
                      "Evaluate using degree mode and round to two decimal places.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$2.50\\text{ m}$",
              },
            },
            {
              key: "g10-trig-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "From a point 24 m from the foot of a vertical flagpole, the angle of elevation to its top is 38°. Find the flagpole's height to 1 decimal place.",
              answer: {
                type: "numeric",
                value: 18.8,
                tolerance: 0.05,
                unit: "m",
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Tangent ratio",
                    statement:
                      "$\\tan\\theta=\\frac{\\text{opposite}}{\\text{adjacent}}$.",
                  },
                ],
                steps: [
                  {
                    working: "$\\tan38°=\\frac{h}{24}$.",
                    reasoning:
                      "The pole height is opposite the elevation angle and the horizontal distance is adjacent.",
                    marks: "M1",
                  },
                  {
                    working: "$h=24\\tan38°$.",
                    reasoning:
                      "Rearrange the tangent ratio to make the height the subject.",
                    marks: "M1",
                  },
                  {
                    working: "$h\\approx18.8$ m.",
                    reasoning:
                      "Evaluate in degree mode and round to one decimal place.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$18.8\\text{ m}$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "area-of-polygons",
      title: "Area of polygons",
      description:
        "Calculate areas of common polygons and compound figures by choosing appropriate formulae and decompositions.",
      concepts: [
        {
          slug: "polygon-area-and-compound-shapes",
          title: "Areas of polygons and compound shapes",
          summary:
            "Apply area formulae for triangles, parallelograms, trapezia and compound shapes, with consistent units.",
          lesson: {
            objectives: [
              "Select the correct area formula for a polygon",
              "Use perpendicular height rather than a sloping side",
              "Find the area of a compound shape by partitioning or subtraction",
            ],
            explanation: [
              "Area measures the surface enclosed by a plane figure. For a triangle, use half the product of its base and perpendicular height. For a parallelogram, multiply base by perpendicular height; a slant side is not generally its height.",
              "A trapezium has one pair of parallel sides. Its area is half the sum of the parallel sides multiplied by their perpendicular separation. Keep all lengths in the same unit before substituting.",
              "For compound shapes, divide the figure into familiar polygons and add their areas, or subtract a missing part from a larger shape. Label dimensions on each part to avoid counting an overlapping region twice.",
            ],
            keyFacts: [
              {
                title: "Triangle",
                statement:
                  "$A=\\frac12 bh$, where $h$ is perpendicular to base $b$.",
              },
              {
                title: "Parallelogram",
                statement: "$A=bh$, using perpendicular height.",
              },
              {
                title: "Trapezium",
                statement:
                  "$A=\\frac12(a+b)h$, where $a$ and $b$ are parallel sides.",
              },
            ],
            workedExample: {
              problem:
                "Find the area of a trapezium with parallel sides 8 cm and 14 cm and perpendicular height 5 cm.",
              steps: [
                "Use $A=\\frac12(a+b)h$",
                "$A=\\frac12(8+14)\\times5$",
                "$A=55\\text{ cm}^2$",
              ],
              answer: "$55\\text{ cm}^2$",
            },
            commonMistakes: [
              "Using a sloping side as the perpendicular height",
              "Forgetting the factor of one half in the triangle or trapezium formula",
              "Adding lengths in different units without converting",
            ],
            realLifeLink:
              "Area calculations help estimate materials for roofing, tiling a classroom floor or preparing a school field for planting.",
          },
          questions: [
            {
              key: "g10-area-poly-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "Find the area of a triangle with base 10 cm and perpendicular height 6 cm.",
              answer: {
                type: "mcq",
                options: [
                  "$30\\text{ cm}^2$",
                  "$60\\text{ cm}^2$",
                  "$16\\text{ cm}^2$",
                  "$80\\text{ cm}^2$",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Triangle area",
                    statement: "$A=\\frac12 bh$.",
                  },
                ],
                steps: [
                  {
                    working: "$A=\\frac12(10)(6)=30$ cm².",
                    reasoning:
                      "Multiply base by perpendicular height and halve the product.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$30\\text{ cm}^2$",
              },
            },
            {
              key: "g10-area-poly-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A parallelogram has base 12 cm and perpendicular height 7 cm. Find its area.",
              answer: { type: "numeric", value: 84, unit: "cm²" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Parallelogram area",
                    statement: "$A=bh$, where $h$ is the perpendicular height.",
                  },
                ],
                steps: [
                  {
                    working: "$A=12\\times7$.",
                    reasoning:
                      "Use the base and perpendicular height, not a sloping side.",
                    marks: "M1",
                  },
                  {
                    working: "$A=84$ cm².",
                    reasoning:
                      "The product is expressed in square centimetres.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$84\\text{ cm}^2$",
              },
            },
            {
              key: "g10-area-poly-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A trapezium has parallel sides 9 cm and 15 cm. The perpendicular distance between them is 8 cm. Find its area.",
              answer: { type: "numeric", value: 96, unit: "cm²" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Trapezium area",
                    statement: "$A=\\frac12(a+b)h$.",
                  },
                ],
                steps: [
                  {
                    working: "$A=\\frac12(9+15)\\times8$.",
                    reasoning:
                      "Add the parallel sides, take half, and multiply by their perpendicular separation.",
                    marks: "M1",
                  },
                  {
                    working: "$A=96$ cm².",
                    reasoning: "The area is expressed in square units.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$96\\text{ cm}^2$",
              },
            },
            {
              key: "g10-area-poly-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school compound is made of a rectangle 18 m by 12 m with a right-angled triangular section attached along one 12 m side. The triangle's perpendicular width is 7 m. Find the total area.",
              answer: { type: "numeric", value: 258, unit: "m²" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Rectangle area",
                    statement: "$A=lw$.",
                  },
                  {
                    kind: "formula",
                    title: "Triangle area",
                    statement: "$A=\\frac12 bh$.",
                  },
                ],
                steps: [
                  {
                    working: "$A_{rect}=18\\times12=216$ m².",
                    reasoning:
                      "Calculate the rectangular portion using length multiplied by width.",
                    marks: "M1",
                  },
                  {
                    working: "$A_{tri}=\\frac12(12)(7)=42$ m².",
                    reasoning:
                      "The attached triangle has base 12 m and perpendicular width 7 m.",
                    marks: "M1",
                  },
                  {
                    working: "$A_{total}=216+42=258$ m².",
                    reasoning:
                      "The two non-overlapping areas together make the whole compound shape.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$258\\text{ m}^2$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "area-of-part-of-a-circle",
      title: "Area of part of a circle",
      description:
        "Find areas of sectors and fractional parts of circles using angle fractions and the area formula for a circle.",
      concepts: [
        {
          slug: "sector-area",
          title: "Areas of sectors",
          summary:
            "Calculate sector areas as the central-angle fraction of the area of the whole circle.",
          lesson: {
            objectives: [
              "Identify the radius and central angle of a sector",
              "Calculate the area of a circle",
              "Find sector areas and areas of composite circle regions",
            ],
            explanation: [
              "A sector is a region bounded by two radii and an arc. The full circle has a central angle of 360°, so a sector with angle $\\theta$ occupies the fraction $\\frac{\\theta}{360°}$ of the circle.",
              "The area of a circle is $\\pi r^2$. Therefore the sector area is $\\frac{\\theta}{360°}\\pi r^2$. Use the radius, not the diameter, and keep the requested form exact or rounded as instructed.",
              "For a semicircle, use half the circle area; for a quadrant, use one quarter. When a question asks for a shaded region, subtract the unshaded part from the relevant whole region if that is simpler.",
            ],
            keyFacts: [
              { title: "Circle area", statement: "$A=\\pi r^2$." },
              {
                title: "Sector area",
                statement: "$A_{sector}=\\frac{\\theta}{360°}\\pi r^2$.",
              },
              {
                title: "Angle fraction",
                statement:
                  "The fraction of the circle in a sector is $\\frac{\\theta}{360°}$.",
              },
            ],
            workedExample: {
              problem:
                "Find the area of a 90° sector in a circle of radius 6 cm, in terms of $\\pi$.",
              steps: [
                "$A=\\frac{90}{360}\\pi(6)^2$",
                "$A=\\frac14(36\\pi)=9\\pi$ cm²",
              ],
              answer: "$9\\pi\\text{ cm}^2$",
            },
            commonMistakes: [
              "Substituting diameter for radius",
              "Using the angle as a percentage without dividing by 360°",
              "Using circumference formula $2\\pi r$ when area is required",
            ],
            realLifeLink:
              "Sector areas can estimate the material needed for a fan-shaped shade, a circular garden bed or a slice of a large circular display.",
          },
          questions: [
            {
              key: "g10-sector-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "What fraction of a circle is a 90° sector?",
              answer: {
                type: "mcq",
                options: [
                  "$\\frac14$",
                  "$\\frac12$",
                  "$\\frac13$",
                  "$\\frac34$",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Sector fraction",
                    statement:
                      "A sector's fraction of a circle is its central angle divided by 360°.",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{90}{360}=\\frac14$.",
                    reasoning:
                      "Compare the sector angle with a full turn of 360°.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$\\frac14$",
              },
            },
            {
              key: "g10-sector-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Find the area of a circle of radius 7 cm in terms of $\\pi$.",
              answer: { type: "numeric", value: 49, unit: "π cm²" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Circle area",
                    statement: "$A=\\pi r^2$.",
                  },
                ],
                steps: [
                  {
                    working: "$A=\\pi(7)^2$.",
                    reasoning:
                      "Substitute the radius, not the diameter, in the circle area formula.",
                    marks: "M1",
                  },
                  {
                    working: "$A=49\\pi$ cm².",
                    reasoning:
                      "The exact answer is retained in terms of $\\pi$.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$49\\pi\\text{ cm}^2$",
              },
            },
            {
              key: "g10-sector-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Find the area of a 120° sector of a circle of radius 6 cm in terms of $\\pi$.",
              answer: { type: "numeric", value: 12, unit: "π cm²" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Sector area",
                    statement: "$A=\\frac{\\theta}{360°}\\pi r^2$.",
                  },
                ],
                steps: [
                  {
                    working: "$A=\\frac{120}{360}\\pi(6)^2$.",
                    reasoning: "The sector is one third of the full circle.",
                    marks: "M1",
                  },
                  {
                    working: "$A=12\\pi$ cm².",
                    reasoning: "One third of $36\\pi$ is $12\\pi$.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$12\\pi\\text{ cm}^2$",
              },
            },
            {
              key: "g10-sector-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A circular flower bed has radius 10 m. A 72° sector is planted with roses and the rest with lavender. Find the lavender area to 1 decimal place.",
              answer: {
                type: "numeric",
                value: 251.3,
                tolerance: 0.05,
                unit: "m²",
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Circle area",
                    statement: "$A=\\pi r^2$.",
                  },
                  {
                    kind: "principle",
                    title: "Complementary sector",
                    statement:
                      "The remaining central angle is the full angle minus the given sector angle.",
                  },
                ],
                steps: [
                  {
                    working: "Lavender angle $=360°-72°=288°$.",
                    reasoning:
                      "The lavender region is the complementary sector.",
                    marks: "M1",
                  },
                  {
                    working: "$A=\\frac{288}{360}\\pi(10)^2=80\\pi$ m².",
                    reasoning:
                      "Apply the sector fraction to the total circle area.",
                    marks: "M1",
                  },
                  {
                    working: "$80\\pi\\approx251.3$ m².",
                    reasoning: "Evaluate and round to one decimal place.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$251.3\\text{ m}^2$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "linear-motion",
      title: "Linear motion",
      description:
        "Interpret distance-time and speed-time relationships and calculate speed, distance, time and acceleration in straight-line motion.",
      concepts: [
        {
          slug: "speed-distance-time-and-graphs",
          title: "Speed, distance, time and motion graphs",
          summary:
            "Use speed and acceleration relationships and interpret motion graphs with consistent SI units.",
          lesson: {
            objectives: [
              "Calculate average speed from distance and time",
              "Rearrange the speed-distance-time relationship to find distance or time",
              "Interpret the gradient of a distance-time graph and use uniform acceleration formulae",
            ],
            explanation: [
              "Average speed is the total distance travelled divided by the total time taken. Make units consistent before calculating; for example, convert minutes to hours when speed is required in kilometres per hour.",
              "Rearrange $v=\\frac{d}{t}$ to obtain $d=vt$ or $t=\\frac{d}{v}$. A distance-time graph's gradient represents speed: a steeper straight line means greater constant speed, and a horizontal section means the object is stationary.",
              "For uniform acceleration, $a=\\frac{v-u}{t}$, where $u$ and $v$ are initial and final velocities. The equation $v=u+at$ applies only when acceleration is constant; include direction or sign consistently if motion is specified as directed.",
            ],
            keyFacts: [
              {
                title: "Average speed",
                statement:
                  "$v=\\frac{d}{t}$; equivalently, $d=vt$ and $t=\\frac{d}{v}$.",
              },
              {
                title: "Acceleration",
                statement:
                  "$a=\\frac{v-u}{t}$ for initial velocity $u$, final velocity $v$ and elapsed time $t$.",
              },
              {
                title: "Distance-time graph",
                statement:
                  "The gradient of a distance-time graph represents speed.",
              },
            ],
            workedExample: {
              problem:
                "A school bus travels 90 km in 1.5 hours at a constant average speed. Find its average speed.",
              steps: ["Use $v=\\frac{d}{t}$", "$v=90\\div1.5$", "$v=60$ km/h"],
              answer: "$60\\text{ km/h}$",
            },
            commonMistakes: [
              "Dividing time by distance instead of distance by time for speed",
              "Mixing minutes and hours without conversion",
              "Assuming the gradient of a distance-time graph represents acceleration",
            ],
            realLifeLink:
              "Speed and travel-time calculations help plan matatu and school-bus journeys between towns and estimate arrival times along a route.",
          },
          questions: [
            {
              key: "g10-motion-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "A cyclist covers 30 km in 2 hours. Find the average speed.",
              answer: {
                type: "mcq",
                options: ["15 km/h", "60 km/h", "28 km/h", "0.067 km/h"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Average speed",
                    statement: "$v=\\frac{d}{t}$.",
                  },
                ],
                steps: [
                  {
                    working: "$30\\div2=15$ km/h.",
                    reasoning:
                      "Divide the distance travelled by the time taken.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$15\\text{ km/h}$",
              },
            },
            {
              key: "g10-motion-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A matatu travels at an average speed of 72 km/h for 25 minutes. Find the distance travelled in kilometres.",
              answer: { type: "numeric", value: 30, unit: "km" },
              markscheme: {
                principles: [
                  { kind: "formula", title: "Distance", statement: "$d=vt$." },
                  {
                    kind: "convention",
                    title: "Time conversion",
                    statement:
                      "Convert minutes to hours by dividing by 60 when speed is in km/h.",
                  },
                ],
                steps: [
                  {
                    working: "$25$ min $=\\frac{25}{60}$ h.",
                    reasoning:
                      "The time must be in hours because the speed is given in kilometres per hour.",
                    marks: "M1",
                  },
                  {
                    working: "$d=72\\times\\frac{25}{60}=30$ km.",
                    reasoning: "Multiply speed by time to obtain distance.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$30\\text{ km}$",
              },
            },
            {
              key: "g10-motion-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A vehicle's velocity increases uniformly from 4 m/s to 16 m/s in 6 seconds. Find its acceleration.",
              answer: { type: "numeric", value: 2, unit: "m/s²" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Uniform acceleration",
                    statement: "$a=\\frac{v-u}{t}$.",
                  },
                ],
                steps: [
                  {
                    working: "$a=\\frac{16-4}{6}$.",
                    reasoning:
                      "Acceleration is change in velocity divided by elapsed time.",
                    marks: "M1",
                  },
                  {
                    working: "$a=2$ m/s².",
                    reasoning: "Evaluate the change of 12 m/s over 6 seconds.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$2\\text{ m/s}^2$",
              },
            },
            {
              key: "g10-motion-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A bus travels 60 km at 40 km/h and then 60 km at 60 km/h. Find its average speed for the whole 120 km journey.",
              answer: { type: "numeric", value: 48, unit: "km/h" },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Average speed",
                    statement:
                      "Average speed is total distance divided by total time; it is not generally the arithmetic mean of segment speeds.",
                  },
                ],
                steps: [
                  {
                    working:
                      "First time $=60\\div40=1.5$ h; second time $=60\\div60=1$ h.",
                    reasoning:
                      "Calculate the time for each segment using $t=d/v$.",
                    marks: "M1",
                  },
                  {
                    working: "Total time $=2.5$ h; total distance $=120$ km.",
                    reasoning: "Add the two segment times and distances.",
                    marks: "M1",
                  },
                  {
                    working: "Average speed $=120\\div2.5=48$ km/h.",
                    reasoning:
                      "Use the total distance divided by total time for the complete journey.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$48\\text{ km/h}$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "surface-area-and-volume-of-solids",
      title: "Surface area and volume of solids",
      description:
        "Calculate surface areas and volumes of common solids, choosing the appropriate formula and units.",
      concepts: [
        {
          slug: "solids-surface-area-and-volume",
          title: "Surface area and volume of solids",
          summary:
            "Find volumes and surface areas of prisms, cylinders and other standard solids using correctly interpreted dimensions.",
          lesson: {
            objectives: [
              "Distinguish surface area from volume",
              "Calculate volumes of prisms and cylinders",
              "Calculate total surface area using the relevant faces or curved surfaces",
            ],
            explanation: [
              "Surface area measures the total area covering a solid and is written in square units. Volume measures the space occupied and is written in cubic units. Check the required quantity before choosing a formula.",
              "The volume of a prism is the area of its constant cross-section multiplied by its length. For a cylinder, the cross-section is a circle, giving $V=\\pi r^2h$. The radius is half the diameter.",
              "A closed cylinder has two circular ends and a curved surface, so its total surface area is $2\\pi r^2+2\\pi rh$. A prism's total surface area is found by adding the areas of all its faces. Convert dimensions to consistent units first.",
            ],
            keyFacts: [
              {
                title: "Prism volume",
                statement:
                  "$V=\\text{cross-sectional area}\\times\\text{length}$.",
              },
              { title: "Cylinder volume", statement: "$V=\\pi r^2h$." },
              {
                title: "Closed cylinder total surface area",
                statement: "$S=2\\pi r^2+2\\pi rh$.",
              },
            ],
            workedExample: {
              problem:
                "Find the volume of a cylinder with radius 3 cm and height 8 cm in terms of $\\pi$.",
              steps: [
                "Use $V=\\pi r^2h$",
                "$V=\\pi(3)^2(8)$",
                "$V=72\\pi$ cm³",
              ],
              answer: "$72\\pi\\text{ cm}^3$",
            },
            commonMistakes: [
              "Giving area in cubic units or volume in square units",
              "Using the diameter as the radius",
              "Forgetting one or both circular ends when finding the total surface area of a closed cylinder",
            ],
            realLifeLink:
              "Volume estimates help determine the capacity of a water tank, while surface area helps estimate the material needed to make or paint it.",
          },
          questions: [
            {
              key: "g10-solid-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "A prism has cross-sectional area 8 cm² and length 5 cm. Find its volume.",
              answer: {
                type: "mcq",
                options: [
                  "$40\\text{ cm}^3$",
                  "$13\\text{ cm}^3$",
                  "$40\\text{ cm}^2$",
                  "$80\\text{ cm}^3$",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Prism volume",
                    statement:
                      "$V=\\text{cross-sectional area}\\times\\text{length}$.",
                  },
                ],
                steps: [
                  {
                    working: "$V=8\\times5=40$ cm³.",
                    reasoning:
                      "Multiply the constant cross-sectional area by the prism length.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$40\\text{ cm}^3$",
              },
            },
            {
              key: "g10-solid-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Find the volume of a cylinder of radius 4 cm and height 10 cm in terms of $\\pi$.",
              answer: { type: "numeric", value: 160, unit: "π cm³" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Cylinder volume",
                    statement: "$V=\\pi r^2h$.",
                  },
                ],
                steps: [
                  {
                    working: "$V=\\pi(4)^2(10)$.",
                    reasoning:
                      "Use the radius and perpendicular height in the cylinder volume formula.",
                    marks: "M1",
                  },
                  {
                    working: "$V=160\\pi$ cm³.",
                    reasoning: "Square the radius and multiply by the height.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$160\\pi\\text{ cm}^3$",
              },
            },
            {
              key: "g10-solid-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A closed cylinder has radius 3 cm and height 5 cm. Find its total surface area in terms of $\\pi$.",
              answer: { type: "numeric", value: 48, unit: "π cm²" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Closed cylinder surface area",
                    statement: "$S=2\\pi r^2+2\\pi rh$.",
                  },
                ],
                steps: [
                  {
                    working: "$S=2\\pi(3)^2+2\\pi(3)(5)$.",
                    reasoning:
                      "Include both circular ends and the curved surface of the closed cylinder.",
                    marks: "M1",
                  },
                  {
                    working: "$S=18\\pi+30\\pi=48\\pi$ cm².",
                    reasoning: "Add the areas of all three surface components.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$48\\pi\\text{ cm}^2$",
              },
            },
            {
              key: "g10-solid-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A cylindrical water tank has diameter 1.4 m and height 2 m. Calculate its capacity in litres, correct to the nearest litre. Use $\\pi=\\frac{22}{7}$.",
              answer: {
                type: "numeric",
                value: 3080,
                tolerance: 0.5,
                unit: "L",
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Cylinder volume",
                    statement: "$V=\\pi r^2h$.",
                  },
                  {
                    kind: "convention",
                    title: "Capacity conversion",
                    statement: "$1\\text{ m}^3=1000$ litres.",
                  },
                ],
                steps: [
                  {
                    working: "$r=1.4\\div2=0.7$ m.",
                    reasoning:
                      "The given width is a diameter, so halve it to obtain the radius.",
                    marks: "M1",
                  },
                  {
                    working: "$V=\\frac{22}{7}(0.7)^2(2)=3.08$ m³.",
                    reasoning:
                      "Calculate the cylinder's volume using the specified value of $\\pi$.",
                    marks: "M1",
                  },
                  {
                    working: "$3.08\\times1000=3080$ L.",
                    reasoning:
                      "Convert cubic metres to litres and round to the nearest litre.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$3080\\text{ L}$",
              },
            },
          ],
        },
      ],
    },
  ],
};
