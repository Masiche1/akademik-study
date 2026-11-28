import type { StrandSeed } from "../../types.ts";
import {
  bq,
  makeConcept,
  mcq,
  num,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* Grade 8 Mathematics expansion strand B.
 * Strand: Geometrical Reasoning — angles in polygons and geometrical
 * transformations. The existing Grade 8 strands already cover angles
 * only inside construction questions, coordinate plotting and scale
 * drawing, so this strand adds the angle-sum rules for polygons and
 * the four basic transformations without repeating those topics.
 * Key prefix: m8b-. */

const angleTypesTable = table(
  ["Angle type", "Measure"],
  [
    ["Acute", "Less than 90 degrees"],
    ["Right", "Exactly 90 degrees"],
    ["Obtuse", "Between 90 and 180 degrees"],
    ["Straight", "Exactly 180 degrees"],
    ["Reflex", "Between 180 and 360 degrees"],
  ],
  "Types of angles",
);

const polygonSumsTable = table(
  ["Polygon", "Number of sides n", "Interior angle sum"],
  [
    ["Triangle", "3", "180 degrees"],
    ["Quadrilateral", "4", "360 degrees"],
    ["Pentagon", "5", "540 degrees"],
    ["Hexagon", "6", "720 degrees"],
  ],
  "Interior angle sums",
);

const transformationTable = table(
  ["Transformation", "What it does", "Is the image congruent?"],
  [
    ["Translation", "Slides every point the same distance and direction", "Yes"],
    ["Reflection", "Flips the shape in a mirror line", "Yes"],
    ["Rotation", "Turns the shape about a fixed point", "Yes"],
    ["Enlargement", "Scales the shape by a scale factor about a centre", "No — size changes"],
  ],
  "Geometrical transformations",
);

export const maths8ExpandB: StrandSeed = {
  slug: "geometrical-reasoning",
  title: "Geometrical Reasoning",
  subStrands: [
    {
      slug: "angles-and-transformations",
      title: "Angles and Transformations",
      description:
        "Classify angles, use angle-sum rules for triangles and polygons, and describe translations, reflections, rotations and enlargements.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "angles-in-polygons",
          title: "Angles in polygons",
          summary:
            "Classify angles, apply the angle-sum rules for triangles and polygons and relate interior and exterior angles.",
          lesson: {
            objectives: [
              "Classify angles as acute, right, obtuse, straight or reflex",
              "Apply the angle-sum rule for triangles and polygons",
              "Find missing angles and the number of sides of a polygon",
              "Relate interior and exterior angles",
            ],
            explanation: [
              "Angles are classified by their measure. An acute angle is less than $90^\\circ$, a right angle is exactly $90^\\circ$, an obtuse angle is between $90^\\circ$ and $180^\\circ$, a straight angle is exactly $180^\\circ$ and a reflex angle is between $180^\\circ$ and $360^\\circ$.",
              "The three angles of any triangle add up to $180^\\circ$. For any polygon with $n$ sides, the sum of the interior angles is $(n-2)\\times180^\\circ$. A quadrilateral therefore has $360^\\circ$, a pentagon $540^\\circ$ and a hexagon $720^\\circ$. For a regular polygon, each interior angle equals the angle sum divided by $n$.",
              "Each vertex of a polygon also has an exterior angle. At any vertex, the interior and exterior angles add up to $180^\\circ$. For a regular polygon, each exterior angle is $\\frac{360^\\circ}{n}$, and the exterior angle equals the sum of the two interior angles opposite it.",
            ],
            keyFacts: [
              {
                title: "Triangle angle sum",
                statement: "The three angles of a triangle add up to $180^\\circ$.",
              },
              {
                title: "Polygon angle sum",
                statement:
                  "The interior angles of an $n$-sided polygon add up to $(n-2)\\times180^\\circ$.",
              },
              {
                title: "Regular polygon angles",
                statement:
                  "Each interior angle is $\\frac{(n-2)\\times180^\\circ}{n}$ and each exterior angle is $\\frac{360^\\circ}{n}$.",
              },
            ],
            workedExample: {
              problem:
                "Find the measure of each interior angle of a regular pentagon.",
              steps: [
                "Angle sum of a pentagon: $(5-2)\\times180^\\circ=540^\\circ$.",
                "A regular pentagon has 5 equal interior angles.",
                "Each angle: $540^\\circ\\div5=108^\\circ$.",
              ],
              answer: "$108^\\circ$",
            },
            commonMistakes: [
              "Using $n\\times180^\\circ$ instead of $(n-2)\\times180^\\circ$ for the polygon angle sum",
              "Forgetting that the angles of a quadrilateral sum to $360^\\circ$, not $180^\\circ$",
              "Confusing interior and exterior angles — at one vertex they add to $180^\\circ$",
              "Dividing the angle sum by the wrong number when finding each angle of a regular polygon",
            ],
            realLifeLink:
              "Roof trusses, window frames and fence panels are built from triangles and polygons whose angles must add up correctly for the structure to close neatly.",
            diagrams: [angleTypesTable, polygonSumsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Angle types",
              statement:
                "Acute is below $90^\\circ$, right is $90^\\circ$, obtuse is between $90^\\circ$ and $180^\\circ$, straight is $180^\\circ$ and reflex is between $180^\\circ$ and $360^\\circ$.",
            },
            {
              kind: "formula",
              title: "Polygon angle sum",
              statement:
                "Interior angle sum $=(n-2)\\times180^\\circ$ for a polygon with $n$ sides.",
            },
            {
              kind: "principle",
              title: "Exterior angles",
              statement:
                "Interior plus exterior angle at a vertex is $180^\\circ$; a regular polygon's exterior angle is $\\frac{360^\\circ}{n}$.",
            },
          ],
          questions: [
            q1(
              "m8b-ang-01",
              "foundation",
              "An angle that measures exactly $90^\\circ$ is called a:",
              mcq(
                [
                  "Acute angle",
                  "Right angle",
                  "Obtuse angle",
                  "Reflex angle",
                ],
                1,
              ),
              "Right angle",
              [
                "Compare the measure with the angle-type ranges",
                "An angle of exactly $90^\\circ$ is a right angle.",
              ],
            ),
            q1(
              "m8b-ang-02",
              "foundation",
              "Two angles of a triangle measure $55^\\circ$ and $65^\\circ$. Find the third angle.",
              num(60, "degrees"),
              "$60^\\circ$",
              [
                "Subtract from $180^\\circ$: $180^\\circ-(55^\\circ+65^\\circ)=60^\\circ$",
                "The three angles of a triangle sum to $180^\\circ$.",
              ],
            ),
            q1(
              "m8b-ang-03",
              "foundation",
              "The sum of the interior angles of a quadrilateral is:",
              mcq(
                ["$180^\\circ$", "$270^\\circ$", "$360^\\circ$", "$540^\\circ$"],
                2,
              ),
              "$360^\\circ$",
              [
                "Apply $(n-2)\\times180^\\circ$ with $n=4$",
                "A quadrilateral's interior angles sum to $360^\\circ$.",
              ],
            ),
            q1(
              "m8b-ang-04",
              "foundation",
              "Which of the following is a reflex angle?",
              mcq(
                ["$80^\\circ$", "$150^\\circ$", "$200^\\circ$", "$30^\\circ$"],
                2,
              ),
              "$200^\\circ$",
              [
                "A reflex angle is between $180^\\circ$ and $360^\\circ$",
                "Only $200^\\circ$ lies in that range.",
              ],
            ),
            bq({
              key: "m8b-ang-05",
              difficulty: "standard",
              prompt:
                "Find the sum of the interior angles of a hexagon.",
              answer: num(720, "degrees"),
              finalAnswer: "$720^\\circ$",
              steps: [
                [
                  "Use the formula $(n-2)\\times180^\\circ$ with $n=6$",
                  "Select the polygon angle-sum formula",
                  "M1",
                ],
                [
                  "$(6-2)\\times180^\\circ=4\\times180^\\circ=720^\\circ$",
                  "Compute the sum",
                  "A1",
                ],
              ],
            }),
            q1(
              "m8b-ang-06",
              "standard",
              "Each interior angle of a regular pentagon measures:",
              num(108, "degrees"),
              "$108^\\circ$",
              [
                "Angle sum $=540^\\circ$; divide by 5 equal angles",
                "Each interior angle of a regular pentagon is $108^\\circ$.",
              ],
            ),
            q1(
              "m8b-ang-07",
              "standard",
              "The exterior angle of a regular octagon measures:",
              num(45, "degrees"),
              "$45^\\circ$",
              [
                "Exterior angle of a regular polygon $=\\frac{360^\\circ}{n}$",
                "$360^\\circ\\div8=45^\\circ$.",
              ],
            ),
            bq({
              key: "m8b-ang-08",
              difficulty: "standard",
              prompt:
                "Three angles of a quadrilateral measure $100^\\circ$, $110^\\circ$ and $95^\\circ$. Find the fourth angle.",
              answer: num(55, "degrees"),
              finalAnswer: "$55^\\circ$",
              steps: [
                [
                  "Quadrilateral angle sum is $360^\\circ$; known angles total $305^\\circ$",
                  "Set up $360^\\circ-(100^\\circ+110^\\circ+95^\\circ)$",
                  "M1",
                ],
                [
                  "The fourth angle is $55^\\circ$",
                  "Subtract to find the missing angle",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m8b-ang-09",
              difficulty: "advanced",
              prompt:
                "The interior angles of a polygon add up to $900^\\circ$. How many sides does the polygon have?",
              answer: num(7, "sides"),
              finalAnswer: "7 sides",
              steps: [
                [
                  "Set $(n-2)\\times180^\\circ=900^\\circ$",
                  "Form the equation from the polygon angle-sum rule",
                  "M1",
                ],
                [
                  "$n-2=5$, so $n=7$",
                  "Divide by $180^\\circ$ and add 2",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m8b-ang-10",
              difficulty: "advanced",
              prompt:
                "In triangle $ABC$, side $BC$ is produced to a point $D$ to form the exterior angle $\\angle ACD$. If $\\angle A=50^\\circ$ and $\\angle B=70^\\circ$, find $\\angle ACD$.",
              answer: num(120, "degrees"),
              finalAnswer: "$120^\\circ$",
              steps: [
                [
                  "An exterior angle of a triangle equals the sum of the two interior opposite angles",
                  "State the exterior-angle theorem",
                  "M1",
                ],
                [
                  "$\\angle ACD=50^\\circ+70^\\circ=120^\\circ$",
                  "Add the two interior opposite angles",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "geometrical-transformations",
          title: "Geometrical transformations",
          summary:
            "Describe and identify translations, reflections, rotations and enlargements and find image coordinates.",
          lesson: {
            objectives: [
              "Define translation, reflection, rotation and enlargement",
              "Identify a transformation from an object and its image",
              "Find image coordinates under translations, reflections in axes and enlargements about the origin",
            ],
            explanation: [
              "A transformation changes the position, orientation or size of a shape. Translation slides every point by the same distance in the same direction. Reflection flips the shape in a mirror line, keeping every point the same distance from the line. Rotation turns the shape about a fixed point through a given angle. Enlargement scales the shape by a scale factor about a fixed centre.",
              "Translation, reflection and rotation all produce images that are congruent to the object — same size and shape. Enlargement changes the size: a scale factor greater than 1 makes the image larger, a scale factor between 0 and 1 makes it smaller, and a negative scale factor combines enlargement with rotation.",
              "On the Cartesian plane, a translation adds the same amounts to every coordinate. Reflection in the $x$-axis changes the sign of the $y$-coordinate; reflection in the $y$-axis changes the sign of the $x$-coordinate. An enlargement about the origin with scale factor $k$ multiplies both coordinates by $k$.",
            ],
            keyFacts: [
              {
                title: "Isometries",
                statement:
                  "Translation, reflection and rotation produce congruent images; enlargement does not.",
              },
              {
                title: "Reflection in axes",
                statement:
                  "Reflecting $(x,y)$ in the $x$-axis gives $(x,-y)$; in the $y$-axis it gives $(-x,y)$.",
              },
              {
                title: "Enlargement about origin",
                statement:
                  "A scale factor $k$ about the origin maps $(x,y)$ to $(kx,ky)$.",
              },
            ],
            workedExample: {
              problem:
                "Point $P(3,2)$ is reflected in the $x$-axis. Write down the coordinates of its image.",
              steps: [
                "Reflection in the $x$-axis keeps the $x$-coordinate and changes the sign of the $y$-coordinate.",
                "Image: $(3,-2)$.",
              ],
              answer: "$(3,-2)$",
            },
            commonMistakes: [
              "Thinking an enlargement keeps the shape congruent — the size changes even though the shape is similar",
              "Swapping the coordinates when reflecting in an axis — the coordinate parallel to the mirror line stays the same",
              "Forgetting that a rotation needs both a centre and an angle",
              "Applying a scale factor to only one coordinate instead of both",
            ],
            realLifeLink:
              "Photocopying at a different size is an enlargement, a mirror image is a reflection, and sliding a shape across a page without turning it is a translation.",
            diagrams: [transformationTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Translation",
              statement:
                "Every point moves the same distance in the same direction; the image is congruent.",
            },
            {
              kind: "definition",
              title: "Reflection and rotation",
              statement:
                "Reflection flips in a mirror line; rotation turns about a fixed point — both keep size and shape.",
            },
            {
              kind: "formula",
              title: "Coordinate rules",
              statement:
                "Translate: add the shift to each coordinate. Reflect in $x$-axis: $(x,y)\\to(x,-y)$. Reflect in $y$-axis: $(x,y)\\to(-x,y)$. Enlarge about origin by $k$: $(x,y)\\to(kx,ky)$.",
            },
          ],
          questions: [
            q1(
              "m8b-trf-01",
              "foundation",
              "A transformation that slides every point of a shape by the same distance in the same direction is called:",
              mcq(
                ["Reflection", "Rotation", "Translation", "Enlargement"],
                2,
              ),
              "Translation",
              [
                "Match the description to the transformation name",
                "Sliding without turning is a translation.",
              ],
            ),
            q1(
              "m8b-trf-02",
              "foundation",
              "Which transformation always produces an image that is congruent to the object?",
              mcq(
                [
                  "Enlargement only",
                  "Translation only",
                  "Reflection, rotation and translation",
                  "None of them",
                ],
                2,
              ),
              "Reflection, rotation and translation",
              [
                "Recall which transformations preserve size and shape",
                "Only enlargement changes size; the other three are isometries.",
              ],
            ),
            q1(
              "m8b-trf-03",
              "foundation",
              "Reflecting a shape in a mirror line keeps its:",
              mcq(
                [
                  "Shape but changes its size",
                  "Size and shape",
                  "Size but changes its shape",
                  "Position only, nothing else",
                ],
                1,
              ),
              "Size and shape",
              [
                "Reflection is an isometry",
                "A reflected image is congruent to the object.",
              ],
            ),
            q1(
              "m8b-trf-04",
              "foundation",
              "An enlargement changes the size of a shape but not its:",
              mcq(
                ["Shape", "Position", "Colour", "Orientation"],
                0,
              ),
              "Shape",
              [
                "Enlarged and original shapes are similar",
                "Similarity preserves shape while size changes.",
              ],
            ),
            q1(
              "m8b-trf-05",
              "standard",
              "Point $P(2,3)$ is translated 4 units to the right and 1 unit up. The image is:",
              mcq(
                ["$(6,4)$", "$(5,4)$", "$(6,3)$", "$(3,6)$"],
                0,
              ),
              "$(6,4)$",
              [
                "Add the shift to each coordinate: $(2+4,\\ 3+1)$",
                "The image is $(6,4)$.",
              ],
            ),
            q1(
              "m8b-trf-06",
              "standard",
              "The point $(3,-2)$ is reflected in the $x$-axis. Its image is:",
              mcq(
                ["$(-3,2)$", "$(3,2)$", "$(-3,-2)$", "$(2,-3)$"],
                1,
              ),
              "$(3,2)$",
              [
                "Reflection in the $x$-axis keeps $x$ and changes the sign of $y$",
                "The image is $(3,2)$.",
              ],
            ),
            q1(
              "m8b-trf-07",
              "standard",
              "Point $(4,1)$ is rotated $90^\\circ$ clockwise about the origin. Its image is:",
              mcq(
                ["$(1,-4)$", "$(-4,1)$", "$(-1,4)$", "$(4,-1)$"],
                0,
              ),
              "$(1,-4)$",
              [
                "A $90^\\circ$ clockwise rotation maps $(x,y)$ to $(y,-x)$",
                "The image of $(4,1)$ is $(1,-4)$.",
              ],
            ),
            bq({
              key: "m8b-trf-08",
              difficulty: "standard",
              prompt:
                "Triangle $ABC$ has vertices $A(1,1)$, $B(3,1)$ and $C(1,2)$. It is enlarged by scale factor 2 about the origin. Write down the coordinates of $A'$, $B'$ and $C'$.",
              answer: text([
                "$(2,2)$, $(6,2)$ and $(2,4)$",
                "A'(2,2), B'(6,2), C'(2,4)",
              ]),
              finalAnswer: "$A'(2,2)$, $B'(6,2)$, $C'(2,4)$",
              steps: [
                [
                  "Multiply each coordinate by the scale factor 2",
                  "Apply $(x,y)\\to(2x,2y)$ to every vertex",
                  "M1",
                ],
                [
                  "$A'(2,2)$, $B'(6,2)$, $C'(2,4)$",
                  "State all three image coordinates",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m8b-trf-09",
              difficulty: "advanced",
              prompt:
                "Point $A(2,5)$ is mapped to $A'(2,-5)$. Name the single transformation that maps $A$ to $A'$.",
              answer: text([
                "reflection in the x-axis",
                "reflected in the x-axis",
                "a reflection in the x-axis",
              ]),
              finalAnswer: "Reflection in the $x$-axis",
              steps: [
                [
                  "The $x$-coordinate is unchanged and the $y$-coordinate changes sign",
                  "Compare $A(2,5)$ with $A'(2,-5)$",
                  "M1",
                ],
                [
                  "This is a reflection in the $x$-axis",
                  "Name the transformation from the coordinate change",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m8b-trf-10",
              difficulty: "advanced",
              prompt:
                "Point $B(3,4)$ is mapped to $B'(-3,-4)$ by a transformation about the origin. Name the transformation and give its angle.",
              answer: text([
                "rotation of 180 degrees about the origin",
                "a rotation through 180 degrees",
                "rotation 180 degrees",
              ]),
              finalAnswer: "A rotation of $180^\\circ$ about the origin",
              steps: [
                [
                  "Both coordinates change sign: $(x,y)\\to(-x,-y)$",
                  "Compare $B(3,4)$ with $B'(-3,-4)$",
                  "M1",
                ],
                [
                  "A rotation of $180^\\circ$ about the origin negates both coordinates",
                  "Identify the transformation and its angle",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
