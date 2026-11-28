import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, table, text } from "../../_bulk.ts";

/* KICD Grade 11 Core Mathematics, expansion strand: Vectors.
 * Covers vectors in two and three dimensions and their applications
 * (resultants, equilibrium of forces, relative motion, work done). */

const vectorOpsTable = table(
  ["Operation", "Column vectors", "Geometrical meaning"],
  [
    ["Addition", "a + b = (a1 + b1, a2 + b2)", "Place tail of b at head of a"],
    [
      "Subtraction",
      "a - b = (a1 - b1, a2 - b2)",
      "Vector from head of b to head of a",
    ],
    ["Scalar product", "a . b = a1 b1 + a2 b2", "a|b|cos(theta)"],
    ["Magnitude", "|a| = sqrt(a1^2 + a2^2)", "Length of the vector"],
    ["Unit vector", "a / |a|", "Same direction, magnitude 1"],
  ],
  "Key operations on 2-D column vectors",
);

const dotProductTable = table(
  ["Quantity", "Formula", "Meaning"],
  [
    ["Scalar product", "a . b = a1 b1 + a2 b2", "a|b|cos(theta)"],
    ["Perpendicular", "a . b = 0", "Vectors at 90 degrees"],
    ["Projection of a on b", "(a . b) / |b|", "Component of a along b"],
    ["Work done", "W = F . d", "Force dotted with displacement"],
    ["Angle between", "cos(theta) = (a . b)/(|a||b|)", "0 to 180 degrees"],
  ],
  "The scalar (dot) product",
);

/* ------------------------------------------------------------------ */
/* Strand: Vectors                                                      */
/* ------------------------------------------------------------------ */

export const maths11ExpandA: StrandSeed = {
  slug: "vectors",
  title: "Vectors",
  subStrands: [
    {
      slug: "vectors-in-two-dimensions",
      title: "Vectors in Two Dimensions",
      description:
        "Represent, add, subtract and take scalar products of vectors in the plane.",
      concepts: [
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "vector-representation",
          title: "Vector representation and components",
          summary:
            "Understand vectors as quantities with magnitude and direction, and work with column-vector components, magnitude, unit vectors and direction.",
          lesson: {
            objectives: [
              "Define a vector and distinguish it from a scalar",
              "Write vectors in column form and in terms of i and j",
              "Calculate magnitude, unit vectors and direction angles",
            ],
            explanation: [
              "A vector is a quantity that has both magnitude (size) and direction, unlike a scalar which has magnitude only. Examples include displacement, velocity and force. A vector from point $A$ to point $B$ is written $\\overrightarrow{AB}$ or $\\vec{AB}$.",
              "In two dimensions a vector is written as a column vector $\\begin{pmatrix} a_1 \\\\ a_2 \\end{pmatrix}$ where $a_1$ is the horizontal component and $a_2$ is the vertical component. We also write $\\vec{a} = a_1 \\mathbf{i} + a_2 \\mathbf{j}$, where $\\mathbf{i} = \\begin{pmatrix}1\\\\0\\end{pmatrix}$ and $\\mathbf{j} = \\begin{pmatrix}0\\\\1\\end{pmatrix}$ are the unit vectors along the axes.",
              "The magnitude (length) of $\\vec{a}$ is $|\\vec{a}| = \\sqrt{a_1^2 + a_2^2}$. The unit vector in the same direction is $\\vec{a}/|\\vec{a}|$ — it has magnitude 1. If $\\vec{a} = r\\cos\\theta\\,\\mathbf{i} + r\\sin\\theta\\,\\mathbf{j}$ then $\\theta$ is the direction angle measured anticlockwise from the positive $x$-axis.",
            ],
            keyFacts: [
              {
                title: "Vector",
                statement: "A quantity with both magnitude and direction.",
              },
              {
                title: "Column vector",
                statement:
                  "$\\begin{pmatrix} a_1 \\\\ a_2 \\end{pmatrix}$: horizontal and vertical components.",
              },
              {
                title: "Magnitude",
                statement: "$|\\vec{a}| = \\sqrt{a_1^2 + a_2^2}$.",
              },
              {
                title: "Unit vector",
                statement: "$\\hat{a} = \\vec{a}/|\\vec{a}|$ has magnitude 1.",
              },
            ],
            workedExample: {
              problem:
                "Find the magnitude and unit vector of $\\vec{a} = \\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$.",
              steps: [
                "$|\\vec{a}| = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$",
                "Unit vector $= \\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix} \\div 10 = \\begin{pmatrix} 0.6 \\\\ 0.8 \\end{pmatrix}$",
              ],
              answer:
                "Magnitude $= 10$; unit vector $= \\begin{pmatrix} 3/5 \\\\ 4/5 \\end{pmatrix}$",
            },
            commonMistakes: [
              "Forgetting to take the square root when finding magnitude",
              "Adding magnitudes instead of squaring components first",
              "Using the magnitude as the unit vector instead of dividing by it",
              "Mixing up horizontal and vertical components in column form",
            ],
            realLifeLink:
              "Displacement on a map is a vector: walking 3 km east then 4 km north gives a resultant displacement of 5 km north-east.",
            diagrams: [vectorOpsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Vector",
              statement: "A quantity with magnitude and direction.",
            },
            {
              kind: "formula",
              title: "Magnitude",
              statement: "$|\\vec{a}| = \\sqrt{a_1^2 + a_2^2}$.",
            },
            {
              kind: "formula",
              title: "Unit vector",
              statement: "$\\hat{a} = \\vec{a}/|\\vec{a}|$.",
            },
            {
              kind: "definition",
              title: "Components",
              statement:
                "$\\vec{a} = a_1\\mathbf{i} + a_2\\mathbf{j} = \\begin{pmatrix}a_1\\\\a_2\\end{pmatrix}$.",
            },
          ],
          questions: [
            q1(
              "m11a-vrep-01",
              "foundation",
              "Which of the following is a vector quantity?",
              mcq(["Mass", "Temperature", "Displacement", "Time"], 2),
              "Displacement",
              [
                "A vector has magnitude and direction",
                "Only displacement among the options has a direction",
              ],
            ),
            q1(
              "m11a-vrep-02",
              "foundation",
              "The column vector $\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ represents a displacement of:",
              mcq(
                [
                  "3 km east and 4 km north",
                  "4 km east and 3 km north",
                  "7 km north-east",
                  "3 km north and 4 km east",
                ],
                0,
              ),
              "3 km east and 4 km north",
              [
                "First entry is the horizontal (east) component",
                "Second entry is the vertical (north) component",
              ],
            ),
            q1(
              "m11a-vrep-03",
              "foundation",
              "Find the magnitude of $\\vec{a} = \\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$.",
              num(10),
              "10",
              ["$|\\vec{a}| = \\sqrt{6^2 + 8^2} = \\sqrt{100}$", "$= 10$"],
            ),
            q1(
              "m11a-vrep-04",
              "foundation",
              "Find the magnitude of $\\vec{b} = \\begin{pmatrix} -9 \\\\ 12 \\end{pmatrix}$.",
              num(15),
              "15",
              ["$|\\vec{b}| = \\sqrt{(-9)^2 + 12^2} = \\sqrt{225}$", "$= 15$"],
            ),
            q1(
              "m11a-vrep-05",
              "foundation",
              "Which of the following is the unit vector along the positive $x$-axis?",
              mcq(
                [
                  "$\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}$",
                ],
                1,
              ),
              "$\\mathbf{i} = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$",
              [
                "The unit vector $\\mathbf{i}$ has one unit along $x$ and zero along $y$",
                "Its magnitude is 1",
              ],
            ),
            q1(
              "m11a-vrep-06",
              "foundation",
              "What is the magnitude of the zero vector $\\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}$?",
              num(0),
              "0",
              ["$\\sqrt{0^2 + 0^2} = 0$", "The zero vector has no magnitude"],
            ),
            q1(
              "m11a-vrep-07",
              "foundation",
              "A displacement has a horizontal component of 5 km and a total magnitude of 13 km. Its vertical component is:",
              mcq(["8 km", "12 km", "13 km", "18 km"], 1),
              "12 km",
              [
                "Vertical$^2$ $= 13^2 - 5^2 = 169 - 25 = 144$",
                "Vertical $= 12$ km",
              ],
            ),
            q1(
              "m11a-vrep-08",
              "foundation",
              "The angle measured anticlockwise from the positive $x$-axis to the vector $\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$ is:",
              num(90, "degrees"),
              "90°",
              [
                "The vector points along the positive $y$-axis",
                "That is 90° from the positive $x$-axis",
              ],
            ),
            q1(
              "m11a-vrep-09",
              "foundation",
              "In $\\vec{a} = 3\\mathbf{i} + 4\\mathbf{j}$, the value of $4$ is the component in the direction of:",
              mcq(
                ["The $x$-axis", "The $y$-axis", "The origin", "Either axis"],
                1,
              ),
              "The $y$-axis",
              [
                "$\\mathbf{j}$ is the unit vector along the $y$-axis",
                "So 4 is the vertical component",
              ],
            ),
            q1(
              "m11a-vrep-10",
              "standard",
              "Point $A$ is $(1, 2)$ and point $B$ is $(4, 6)$. The column vector $\\overrightarrow{AB}$ is:",
              mcq(
                [
                  "$\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 \\\\ 8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -3 \\\\ -4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 4 \\\\ 8 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\overrightarrow{AB} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$",
              ["Subtract coordinates: $(4-1, 6-2)$", "$= (3, 4)$"],
            ),
            q1(
              "m11a-vrep-11",
              "standard",
              "Find the magnitude of $\\vec{v} = \\begin{pmatrix} -5 \\\\ 12 \\end{pmatrix}$.",
              num(13),
              "13",
              ["$\\sqrt{(-5)^2 + 12^2} = \\sqrt{169}$", "$= 13$"],
            ),
            q1(
              "m11a-vrep-12",
              "standard",
              "Find the unit vector in the direction of $\\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0.6 \\\\ 0.8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0.5 \\\\ 0.5 \\end{pmatrix}$",
                ],
                2,
              ),
              "$\\begin{pmatrix} 0.6 \\\\ 0.8 \\end{pmatrix}$",
              [
                "Magnitude is 10, so divide each component by 10",
                "Unit vector $= \\begin{pmatrix} 0.6 \\\\ 0.8 \\end{pmatrix}$",
              ],
            ),
            q1(
              "m11a-vrep-13",
              "standard",
              "A vector has magnitude 10 units and makes an angle of $60°$ with the positive $x$-axis. Its components are:",
              mcq(
                [
                  "$\\begin{pmatrix} 5 \\\\ 5\\sqrt{3} \\end{pmatrix}$",
                  "$\\begin{pmatrix} 10 \\\\ 0 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5\\sqrt{3} \\\\ 5 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0 \\\\ 10 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 5 \\\\ 5\\sqrt{3} \\end{pmatrix}$",
              [
                "Components are $(r\\cos\\theta, r\\sin\\theta) = (10\\cos 60°, 10\\sin 60°)$",
                "$= (5, 5\\sqrt{3})$",
              ],
            ),
            q1(
              "m11a-vrep-14",
              "standard",
              "Given $\\vec{a} = \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$, find $\\vec{a} + \\vec{b}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 1 \\\\ -5 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 6 \\\\ 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 \\\\ -5 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}$",
              ["Add corresponding components: $(2+3, -1+4)$", "$= (5, 3)$"],
            ),
            q1(
              "m11a-vrep-15",
              "standard",
              "Find the magnitude of $\\begin{pmatrix} 7 \\\\ 24 \\end{pmatrix}$.",
              num(25),
              "25",
              ["$\\sqrt{49 + 576} = \\sqrt{625}$", "$= 25$"],
            ),
            q1(
              "m11a-vrep-16",
              "standard",
              "Point $A$ is $(-2, 1)$ and point $B$ is $(3, -4)$. Find $\\overrightarrow{AB}$.",
              mcq(
                [
                  "$\\begin{pmatrix} -5 \\\\ 5 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 \\\\ -5 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 1 \\\\ -3 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 \\\\ 5 \\end{pmatrix}$",
                ],
                1,
              ),
              "$\\overrightarrow{AB} = \\begin{pmatrix} 5 \\\\ -5 \\end{pmatrix}$",
              ["$(3-(-2), -4-1) = (5, -5)$", "Direction is from $A$ to $B$"],
            ),
            q1(
              "m11a-vrep-17",
              "standard",
              "Which pair of vectors are equal?",
              mcq(
                [
                  "$\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$ and $\\begin{pmatrix} 4 \\\\ 6 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$ and $\\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -3 \\\\ 4 \\end{pmatrix}$ and $\\begin{pmatrix} 3 \\\\ -4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 \\\\ 0 \\end{pmatrix}$ and $\\begin{pmatrix} 0 \\\\ 5 \\end{pmatrix}$",
                ],
                1,
              ),
              "The identical vectors $\\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$",
              [
                "Equal vectors have identical components",
                "Only option B matches component by component",
              ],
            ),
            q1(
              "m11a-vrep-18",
              "standard",
              "The vector $\\begin{pmatrix} k \\\\ -4 \\end{pmatrix}$ has magnitude 5. If $k > 0$, find $k$.",
              num(3),
              "3",
              ["$k^2 + 16 = 25$, so $k^2 = 9$", "$k = 3$ since $k > 0$"],
            ),
            bq({
              key: "m11a-vrep-19",
              difficulty: "advanced",
              prompt:
                "Find the unit vector in the direction opposite to $\\vec{a} = \\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$.",
              answer: mcq(
                [
                  "$\\begin{pmatrix} 0.6 \\\\ 0.8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -0.6 \\\\ -0.8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -6 \\\\ -8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0.8 \\\\ -0.6 \\end{pmatrix}$",
                ],
                1,
              ),
              finalAnswer: "$\\begin{pmatrix} -0.6 \\\\ -0.8 \\end{pmatrix}$",
              steps: [
                ["$|\\vec{a}| = 10$", "Find the magnitude first.", "M1"],
                [
                  "Opposite direction: $\\begin{pmatrix} -6 \\\\ -8 \\end{pmatrix} \\div 10 = \\begin{pmatrix} -0.6 \\\\ -0.8 \\end{pmatrix}$",
                  "Negate components, then divide by magnitude.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m11a-vrep-20",
              "advanced",
              "Find the vector which has the same direction as $\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ but magnitude 20.",
              mcq(
                [
                  "$\\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 12 \\\\ 16 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 15 \\\\ 20 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 60 \\\\ 80 \\end{pmatrix}$",
                ],
                1,
              ),
              "$\\begin{pmatrix} 12 \\\\ 16 \\end{pmatrix}$",
              [
                "Unit vector is $\\begin{pmatrix} 0.6 \\\\ 0.8 \\end{pmatrix}$; multiply by 20",
                "Magnitude is $\\sqrt{144+256}=20$",
              ],
            ),
            q1(
              "m11a-vrep-21",
              "advanced",
              "Which vector is perpendicular to $\\begin{pmatrix} 4 \\\\ -3 \\end{pmatrix}$ and has magnitude 10?",
              mcq(
                [
                  "$\\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 8 \\\\ 6 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 \\\\ 5 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$",
              [
                "Check dot product: $4(6)+(-3)(8) = 24-24 = 0$",
                "And magnitude $= \\sqrt{36+64} = 10$",
              ],
            ),
            bq({
              key: "m11a-vrep-22",
              difficulty: "advanced",
              prompt:
                "The vector $\\begin{pmatrix} 3k \\\\ 4k \\end{pmatrix}$ has magnitude 10 units. Find the positive value of $k$.",
              answer: num(2),
              finalAnswer: "$k = 2$",
              steps: [
                [
                  "$\\sqrt{(3k)^2 + (4k)^2} = 10$",
                  "Apply the magnitude formula.",
                  "M1",
                ],
                [
                  "$\\sqrt{25k^2} = 5k = 10$, so $k = 2$",
                  "Take the positive root as stated.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m11a-vrep-23",
              "advanced",
              "A girl walks from $A(-1, 2)$ to $B(2, 5)$. Find the magnitude of her displacement $\\overrightarrow{AB}$.",
              text(["$3\\sqrt{2}$", "3sqrt2", "4.24", "sqrt(18)"]),
              "$3\\sqrt{2}$ units (about 4.24)",
              [
                "$\\overrightarrow{AB} = \\begin{pmatrix} 3 \\\\ 3 \\end{pmatrix}$",
                "$|\\overrightarrow{AB}| = \\sqrt{9+9} = 3\\sqrt{2}$",
              ],
            ),
          ],
        }),
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "vector-addition",
          title: "Vector addition and subtraction",
          summary:
            "Add and subtract vectors algebraically and geometrically, and apply them to resultants of forces and displacements.",
          lesson: {
            objectives: [
              "Add and subtract vectors in column form",
              "Use the triangle law of vector addition",
              "Find resultants of forces and displacements",
            ],
            explanation: [
              "To add vectors algebraically, add corresponding components: if $\\vec{a} = \\begin{pmatrix} a_1 \\\\ a_2 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} b_1 \\\\ b_2 \\end{pmatrix}$, then $\\vec{a} + \\vec{b} = \\begin{pmatrix} a_1 + b_1 \\\\ a_2 + b_2 \\end{pmatrix}$. Subtraction gives $\\vec{a} - \\vec{b} = \\begin{pmatrix} a_1 - b_1 \\\\ a_2 - b_2 \\end{pmatrix}$, which is the vector from the head of $\\vec{b}$ to the head of $\\vec{a}$ when both start at the same point.",
              "Geometrically, the triangle law says place the tail of $\\vec{b}$ at the head of $\\vec{a}$; the resultant $\\vec{a} + \\vec{b}$ runs from the tail of $\\vec{a}$ to the head of $\\vec{b}$. For a closed triangle, $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.",
              "The resultant of two perpendicular forces of magnitudes $F_1$ and $F_2$ is found from Pythagoras: $F = \\sqrt{F_1^2 + F_2^2}$. Forces in equilibrium sum to the zero vector, so if two forces act, the third is their negative.",
              "The resultant of a journey is the sum of the displacement vectors of each leg — successive displacements add tip-to-tail regardless of the path taken.",
            ],
            keyFacts: [
              {
                title: "Addition",
                statement:
                  "$\\begin{pmatrix}a_1\\\\a_2\\end{pmatrix}+\\begin{pmatrix}b_1\\\\b_2\\end{pmatrix}=\\begin{pmatrix}a_1+b_1\\\\a_2+b_2\\end{pmatrix}$.",
              },
              {
                title: "Triangle law",
                statement:
                  "$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$.",
              },
              {
                title: "Resultant of perpendicular forces",
                statement: "$F=\\sqrt{F_1^2+F_2^2}$.",
              },
              {
                title: "Equilibrium",
                statement: "Forces in equilibrium sum to the zero vector.",
              },
              {
                title: "Opposite vectors",
                statement: "$\\vec{a}+(-\\vec{a})=\\vec{0}$.",
              },
            ],
            workedExample: {
              problem:
                "Forces of 3 N east and 4 N north act on a point. Find the magnitude of the resultant force.",
              steps: [
                "The forces are perpendicular, so use Pythagoras",
                "$F = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$ N",
              ],
              answer: "5 N",
            },
            commonMistakes: [
              "Adding magnitudes of perpendicular forces instead of using Pythagoras",
              "Subtracting components in the wrong order for $\\vec{a}-\\vec{b}$",
              "Forgetting that equal and opposite vectors cancel completely",
              "Assuming the resultant direction equals the direction of one force",
            ],
            realLifeLink:
              "Two tugboats pulling a ship at right angles combine their pulls into one resultant force that determines the ship's actual direction.",
            diagrams: [vectorOpsTable],
          },
          principles: [
            {
              kind: "formula",
              title: "Vector addition",
              statement: "Add corresponding components.",
            },
            {
              kind: "law",
              title: "Triangle law",
              statement:
                "$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$.",
            },
            {
              kind: "law",
              title: "Equilibrium",
              statement:
                "A system is in equilibrium when the vector sum of forces is zero.",
            },
          ],
          questions: [
            q1(
              "m11a-vadd-01",
              "foundation",
              "To add $\\vec{b}$ to $\\vec{a}$ geometrically, you should:",
              mcq(
                [
                  "Place the tail of $\\vec{b}$ at the head of $\\vec{a}$",
                  "Place the tails of both vectors together",
                  "Place the head of $\\vec{b}$ at the tail of $\\vec{a}$ only if they are equal",
                  "Reverse the direction of $\\vec{b}$ first",
                ],
                0,
              ),
              "Place the tail of $\\vec{b}$ at the head of $\\vec{a}$",
              [
                "This is the tip-to-tail (triangle) method",
                "The resultant joins tail of a to head of b",
              ],
            ),
            q1(
              "m11a-vadd-02",
              "foundation",
              "If $\\vec{a} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$, find $\\vec{a} + \\vec{b}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 4 \\\\ 6 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 2 \\\\ 2 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 3 \\\\ 8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 4 \\\\ 6 \\end{pmatrix}$",
              ["Add corresponding components: $(1+3, 2+4)$", "$= (4, 6)$"],
            ),
            q1(
              "m11a-vadd-03",
              "foundation",
              "If $\\vec{a} = \\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$, find $\\vec{a} - \\vec{b}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 7 \\\\ 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -3 \\\\ -2 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$",
              ["Subtract corresponding components: $(5-2, 3-1)$", "$= (3, 2)$"],
            ),
            q1(
              "m11a-vadd-04",
              "foundation",
              "Two forces of 3 N and 4 N act at right angles on a point. The magnitude of their resultant is:",
              num(5, "N"),
              "5 N",
              ["$F = \\sqrt{3^2 + 4^2} = \\sqrt{25}$", "$= 5$ N"],
            ),
            q1(
              "m11a-vadd-05",
              "foundation",
              "Forces of 5 N east and 5 N north act together. The magnitude of the resultant is:",
              mcq(["$5\\sqrt{2}$ N", "10 N", "0 N", "$\\sqrt{10}$ N"], 0),
              "$5\\sqrt{2}$ N (about 7.07 N)",
              [
                "Perpendicular forces: $F=\\sqrt{25+25}=\\sqrt{50}$",
                "$=5\\sqrt{2}$ N",
              ],
            ),
            q1(
              "m11a-vadd-06",
              "foundation",
              "If $\\vec{a} + \\vec{b} = \\vec{0}$, then $\\vec{b}$ is:",
              mcq(
                [
                  "Equal to $\\vec{a}$",
                  "The negative of $\\vec{a}$",
                  "Perpendicular to $\\vec{a}$",
                  "Twice $\\vec{a}$",
                ],
                1,
              ),
              "The negative of $\\vec{a}$",
              [
                "$\\vec{b} = -\\vec{a}$ so the vectors are equal and opposite",
                "Their sum is the zero vector",
              ],
            ),
            q1(
              "m11a-vadd-07",
              "foundation",
              "In the triangle law, $\\overrightarrow{AB} + \\overrightarrow{BC}$ equals:",
              mcq(
                [
                  "$\\overrightarrow{CB}$",
                  "$\\overrightarrow{AC}$",
                  "$\\overrightarrow{BA}$",
                  "$\\overrightarrow{CA}$",
                ],
                1,
              ),
              "$\\overrightarrow{AC}$",
              [
                "Tail-to-head addition closes the path from $A$ to $C$",
                "$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$",
              ],
            ),
            q1(
              "m11a-vadd-08",
              "foundation",
              "Find $\\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix} + \\begin{pmatrix} 0 \\\\ 3 \\end{pmatrix}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 \\\\ 5 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 2 \\\\ -3 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$",
              ["Add components: $(2+0, 0+3)$", "$= (2, 3)$"],
            ),
            q1(
              "m11a-vadd-09",
              "foundation",
              "Evaluate $\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix} + \\begin{pmatrix} -3 \\\\ -4 \\end{pmatrix}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -6 \\\\ -8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$",
                ],
                0,
              ),
              "The zero vector $\\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}$",
              ["The vectors are equal and opposite", "Their sum is zero"],
            ),
            q1(
              "m11a-vadd-10",
              "standard",
              "Two forces of 6 N and 8 N act at right angles. Find the magnitude of the resultant.",
              num(10, "N"),
              "10 N",
              ["$F = \\sqrt{6^2 + 8^2} = \\sqrt{100}$", "$= 10$ N"],
            ),
            bq({
              key: "m11a-vadd-11",
              difficulty: "standard",
              prompt:
                "A hiker walks 4 km east and then 3 km north. Find the magnitude of her resultant displacement.",
              answer: num(5, "km"),
              finalAnswer: "5 km",
              steps: [
                [
                  "Displacement vectors $\\begin{pmatrix}4\\\\0\\end{pmatrix}$ and $\\begin{pmatrix}0\\\\3\\end{pmatrix}$ are perpendicular",
                  "Use Pythagoras on the two legs.",
                  "M1",
                ],
                [
                  "$d = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5$ km",
                  "Compute the hypotenuse.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m11a-vadd-12",
              "standard",
              "If $\\vec{a} = \\begin{pmatrix} 4 \\\\ -2 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} -1 \\\\ 5 \\end{pmatrix}$, find $\\vec{a} - \\vec{b}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 5 \\\\ -7 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 3 \\\\ 3 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -5 \\\\ 7 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 3 \\\\ -7 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 5 \\\\ -7 \\end{pmatrix}$",
              ["$(4-(-1), -2-5) = (5, -7)$", "Subtract component by component"],
            ),
            bq({
              key: "m11a-vadd-13",
              difficulty: "standard",
              prompt:
                "Two forces of 10 N each act on a point with an angle of $60°$ between them. Find the magnitude of their resultant.",
              answer: num(17.32, "N", 0.01),
              finalAnswer: "$10\\sqrt{3}$ N (about 17.32 N)",
              steps: [
                [
                  "$|R|^2 = 10^2 + 10^2 + 2(10)(10)\\cos 60° = 200 + 100 = 300$",
                  "Apply the cosine rule for the resultant of two vectors.",
                  "M1",
                ],
                [
                  "$|R| = \\sqrt{300} = 10\\sqrt{3} \\approx 17.32$ N",
                  "Simplify the square root.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m11a-vadd-14",
              "standard",
              "Given $\\vec{p} + \\vec{q} = \\begin{pmatrix} 7 \\\\ 2 \\end{pmatrix}$ and $\\vec{p} = \\begin{pmatrix} 3 \\\\ 5 \\end{pmatrix}$, find $\\vec{q}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 4 \\\\ -3 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -4 \\\\ -3 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 10 \\\\ 7 \\end{pmatrix}$",
                ],
                1,
              ),
              "$\\vec{q} = \\begin{pmatrix} -4 \\\\ -3 \\end{pmatrix}$",
              [
                "$\\vec{q} = \\begin{pmatrix}7\\\\2\\end{pmatrix} - \\begin{pmatrix}3\\\\5\\end{pmatrix} = \\begin{pmatrix}-4\\\\-3\\end{pmatrix}$",
                "Subtract the known vector",
              ],
            ),
            q1(
              "m11a-vadd-15",
              "standard",
              "The resultant of $\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ and $\\begin{pmatrix} 4 \\\\ -3 \\end{pmatrix}$ is:",
              mcq(
                [
                  "$\\begin{pmatrix} 7 \\\\ 1 \\end{pmatrix}$ at about $8.1°$ to the $x$-axis",
                  "$\\begin{pmatrix} 7 \\\\ 1 \\end{pmatrix}$ at about $81.9°$ to the $x$-axis",
                  "$\\begin{pmatrix} 1 \\\\ 7 \\end{pmatrix}$ at about $82°$ to the $x$-axis",
                  "$\\begin{pmatrix} -1 \\\\ 7 \\end{pmatrix}$ at about $98°$ to the $x$-axis",
                ],
                0,
              ),
              "$\\begin{pmatrix} 7 \\\\ 1 \\end{pmatrix}$, angle $= \\tan^{-1}(1/7) \\approx 8.1°$",
              [
                "Sum: $(3+4, 4-3) = (7, 1)$",
                "Direction angle $= \\tan^{-1}(1/7) \\approx 8.1°$",
              ],
            ),
            bq({
              key: "m11a-vadd-16",
              difficulty: "standard",
              prompt:
                "Given $A(1, 1)$, $B(3, 4)$ and $C(0, 0)$, find the coordinates of point $D$ such that $\\overrightarrow{AB} = \\overrightarrow{CD}$.",
              answer: text(["(2, 3)", "2, 3", "D = (2, 3)", "D is (2, 3)"]),
              finalAnswer: "D is $(2, 3)$",
              steps: [
                [
                  "$\\overrightarrow{AB} = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$",
                  "Subtract coordinates of $B$ and $A$.",
                  "M1",
                ],
                [
                  "$\\overrightarrow{CD} = D - C = D = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$",
                  "Since $C$ is the origin, $D$ equals the vector.",
                  "A1",
                ],
              ],
              notes: [
                "Accept the coordinates in any equivalent form, e.g. (2, 3).",
              ],
            }),
            q1(
              "m11a-vadd-17",
              "standard",
              "Two vectors have equal magnitudes but opposite directions. Their resultant is:",
              mcq(
                [
                  "A vector of twice the magnitude",
                  "The zero vector",
                  "A vector at 90° to both",
                  "A vector of the same magnitude",
                ],
                1,
              ),
              "The zero vector",
              [
                "Equal and opposite vectors cancel",
                "$\\vec{a} + (-\\vec{a}) = \\vec{0}$",
              ],
            ),
            q1(
              "m11a-vadd-18",
              "standard",
              "Forces of 2 N east and 3 N east act on a body, balanced by a single force. What is the magnitude of the balancing force?",
              num(5, "N"),
              "5 N",
              [
                "Resultant eastward force $= 2 + 3 = 5$ N",
                "Balancing force must be 5 N west",
              ],
            ),
            bq({
              key: "m11a-vadd-19",
              difficulty: "advanced",
              prompt:
                "Forces $\\vec{F_1} = \\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$ N and $\\vec{F_2} = \\begin{pmatrix} 8 \\\\ -6 \\end{pmatrix}$ N act together. Find the magnitude of the resultant force.",
              answer: num(14.14, "N", 0.01),
              finalAnswer: "$10\\sqrt{2}$ N (about 14.14 N)",
              steps: [
                [
                  "$\\vec{R} = \\begin{pmatrix} 6+8 \\\\ 8-6 \\end{pmatrix} = \\begin{pmatrix} 14 \\\\ 2 \\end{pmatrix}$ N",
                  "Add corresponding components.",
                  "M1",
                ],
                [
                  "$|\\vec{R}| = \\sqrt{14^2 + 2^2} = \\sqrt{200} = 10\\sqrt{2} \\approx 14.14$ N",
                  "Apply the magnitude formula.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m11a-vadd-20",
              "advanced",
              "The resultant of $\\begin{pmatrix} 14 \\\\ 2 \\end{pmatrix}$ makes an angle $\\theta$ with the positive $x$-axis. Which is the best estimate of $\\theta$?",
              mcq(["$8.1°$", "$45°$", "$81.9°$", "$11.4°$"], 0),
              "$\\theta \\approx 8.1°$",
              [
                "$\\theta = \\tan^{-1}(2/14) = \\tan^{-1}(1/7) \\approx 8.1°$",
                "The horizontal component dominates",
              ],
            ),
            bq({
              key: "m11a-vadd-21",
              difficulty: "advanced",
              prompt:
                "Find the magnitude of the resultant of $\\vec{a} = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$, $\\vec{b} = \\begin{pmatrix} 4 \\\\ -1 \\end{pmatrix}$ and $\\vec{c} = \\begin{pmatrix} -1 \\\\ 5 \\end{pmatrix}$.",
              answer: num(8.6, "", 0.01),
              finalAnswer: "$\\sqrt{74}$ (about 8.60)",
              steps: [
                [
                  "$\\vec{R} = \\begin{pmatrix} 2+4-1 \\\\ 3-1+5 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 7 \\end{pmatrix}$",
                  "Add all three vectors component by component.",
                  "M1",
                ],
                [
                  "$|\\vec{R}| = \\sqrt{25 + 49} = \\sqrt{74} \\approx 8.60$",
                  "Apply the magnitude formula.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11a-vadd-22",
              difficulty: "advanced",
              prompt:
                "The resultant of $\\vec{p} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$ and $\\vec{q} = \\begin{pmatrix} 3 \\\\ y \\end{pmatrix}$ is due east. Find $y$ and the magnitude of the resultant.",
              answer: num(4),
              finalAnswer: "$y = -2$; resultant magnitude $= 4$",
              steps: [
                [
                  "Resultant $= \\begin{pmatrix} 4 \\\\ 2 + y \\end{pmatrix}$; for it to be due east, $2 + y = 0$",
                  "A due-east vector has zero vertical component.",
                  "M1",
                ],
                [
                  "$y = -2$; resultant $= \\begin{pmatrix}4\\\\0\\end{pmatrix}$ with magnitude 4",
                  "Substitute and read off the magnitude.",
                  "A1",
                ],
              ],
              notes: [
                "Award M1 for recognising the vertical component must be zero.",
              ],
            }),
            bq({
              key: "m11a-vadd-23",
              difficulty: "advanced",
              prompt:
                "Points $A(0,0)$, $B(2,3)$ and $C(5,1)$ are given. Show that $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.",
              answer: text([
                "$\\begin{pmatrix}5\\\\1\\end{pmatrix}$",
                "verified",
              ]),
              finalAnswer:
                "$\\overrightarrow{AB}+\\overrightarrow{BC}=\\begin{pmatrix}2\\\\3\\end{pmatrix}+\\begin{pmatrix}3\\\\-2\\end{pmatrix}=\\begin{pmatrix}5\\\\1\\end{pmatrix}=\\overrightarrow{AC}$",
              steps: [
                [
                  "$\\overrightarrow{AB} = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$ and $\\overrightarrow{BC} = \\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$",
                  "Subtract coordinates for each displacement vector.",
                  "M1",
                ],
                [
                  "Sum $= \\begin{pmatrix} 5 \\\\ 1 \\end{pmatrix} = \\overrightarrow{AC}$ since $C = (5,1)$",
                  "The triangle law is verified.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "dot-product",
          title: "The scalar (dot) product",
          summary:
            "Use the dot product to find angles between vectors, test for perpendicularity, compute projections and work done.",
          lesson: {
            objectives: [
              "Define the scalar (dot) product of two vectors",
              "Use $\\vec{a}\\cdot\\vec{b}=0$ to test for perpendicular vectors",
              "Find the angle between two vectors and apply the product to work done",
            ],
            explanation: [
              "The scalar product (dot product) of $\\vec{a} = \\begin{pmatrix} a_1 \\\\ a_2 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} b_1 \\\\ b_2 \\end{pmatrix}$ is $\\vec{a}\\cdot\\vec{b} = a_1b_1 + a_2b_2$. It is a scalar (a single number), not a vector.",
              "Geometrically, $\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta$ where $\\theta$ is the angle between the vectors. Rearranging gives $\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$. When the vectors are perpendicular, $\\theta = 90°$ and $\\cos\\theta = 0$, so $\\vec{a}\\cdot\\vec{b} = 0$ — this is the perpendicularity test.",
              "The scalar projection of $\\vec{a}$ on $\\vec{b}$ is $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$, the component of $\\vec{a}$ in the direction of $\\vec{b}$.",
              "Work done by a constant force is $W = \\vec{F}\\cdot\\vec{d} = |F||d|\\cos\\theta$ — only the component of force along the displacement does work. If force and displacement are perpendicular, no work is done.",
            ],
            keyFacts: [
              {
                title: "Dot product",
                statement:
                  "$\\vec{a}\\cdot\\vec{b}=a_1b_1+a_2b_2=|\\vec{a}||\\vec{b}|\\cos\\theta$.",
              },
              {
                title: "Perpendicular test",
                statement:
                  "$\\vec{a}\\perp\\vec{b} \\iff \\vec{a}\\cdot\\vec{b}=0$.",
              },
              {
                title: "Angle between vectors",
                statement:
                  "$\\cos\\theta=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$.",
              },
              {
                title: "Work done",
                statement: "$W=\\vec{F}\\cdot\\vec{d}$.",
              },
              {
                title: "Projection",
                statement:
                  "Scalar projection of $\\vec{a}$ on $\\vec{b}$ is $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$.",
              },
            ],
            workedExample: {
              problem:
                "Find the angle between $\\vec{a} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$.",
              steps: [
                "$\\vec{a}\\cdot\\vec{b} = 3(1) + 4(0) = 3$; $|\\vec{a}| = 5$, $|\\vec{b}| = 1$",
                "$\\cos\\theta = 3/5 = 0.6$, so $\\theta = 53.1°$",
              ],
              answer: "$\\theta \\approx 53.1°$",
            },
            commonMistakes: [
              "Multiplying vectors component-wise instead of summing the products",
              "Forgetting the magnitudes in the denominator when finding the angle",
              "Thinking the dot product of perpendicular vectors is 1 instead of 0",
              "Using $\\sin\\theta$ instead of $\\cos\\theta$ in the angle formula",
            ],
            realLifeLink:
              "Work done is a dot product: a force pushing a box 10 m does more work when it acts along the direction of motion than when it pushes at an angle.",
            diagrams: [dotProductTable],
          },
          principles: [
            {
              kind: "formula",
              title: "Dot product",
              statement: "$\\vec{a}\\cdot\\vec{b}=a_1b_1+a_2b_2$.",
            },
            {
              kind: "formula",
              title: "Angle formula",
              statement:
                "$\\cos\\theta=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$.",
            },
            {
              kind: "property",
              title: "Perpendicular vectors",
              statement:
                "$\\vec{a}\\cdot\\vec{b}=0 \\iff \\vec{a}\\perp\\vec{b}$.",
            },
            {
              kind: "formula",
              title: "Work done",
              statement: "$W=\\vec{F}\\cdot\\vec{d}$.",
            },
          ],
          questions: [
            q1(
              "m11a-vdot-01",
              "foundation",
              "The dot product of $\\vec{a} = \\begin{pmatrix} a_1 \\\\ a_2 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} b_1 \\\\ b_2 \\end{pmatrix}$ is:",
              mcq(
                [
                  "$a_1b_1 + a_2b_2$",
                  "$a_1b_2 + a_2b_1$",
                  "$\\sqrt{a_1^2 + a_2^2}\\sqrt{b_1^2 + b_2^2}$",
                  "$a_1 + b_1 + a_2 + b_2$",
                ],
                0,
              ),
              "$\\vec{a}\\cdot\\vec{b} = a_1b_1 + a_2b_2$",
              [
                "Multiply corresponding components and add",
                "The result is a scalar",
              ],
            ),
            q1(
              "m11a-vdot-02",
              "foundation",
              "Evaluate $\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix} \\cdot \\begin{pmatrix} 4 \\\\ 1 \\end{pmatrix}$.",
              num(11),
              "11",
              ["$2(4) + 3(1) = 8 + 3$", "$= 11$"],
            ),
            q1(
              "m11a-vdot-03",
              "foundation",
              "If two vectors are perpendicular, their dot product is:",
              num(0),
              "0",
              [
                "$\\cos 90° = 0$",
                "So $\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}| \\cdot 0 = 0$",
              ],
            ),
            q1(
              "m11a-vdot-04",
              "foundation",
              "Evaluate $\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix} \\cdot \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$.",
              num(0),
              "0",
              [
                "$1(0) + 0(1) = 0$",
                "The unit vectors $\\mathbf{i}$ and $\\mathbf{j}$ are perpendicular",
              ],
            ),
            q1(
              "m11a-vdot-05",
              "foundation",
              "Evaluate $\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix} \\cdot \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$.",
              num(25),
              "25",
              [
                "$3(3) + 4(4) = 9 + 16$",
                "$= 25$ (which equals $|\\vec{a}|^2$)",
              ],
            ),
            q1(
              "m11a-vdot-06",
              "foundation",
              "The dot product $\\vec{a}\\cdot\\vec{b}$ is always equal to:",
              mcq(
                [
                  "$\\vec{b}\\cdot\\vec{a}$",
                  "$-\\vec{a}\\cdot\\vec{b}$",
                  "$\\vec{a}\\times\\vec{b}$",
                  "$|\\vec{a}||\\vec{b}|\\sin\\theta$",
                ],
                0,
              ),
              "$\\vec{a}\\cdot\\vec{b} = \\vec{b}\\cdot\\vec{a}$",
              [
                "The dot product is commutative",
                "Multiplication of components is commutative",
              ],
            ),
            q1(
              "m11a-vdot-07",
              "foundation",
              "Evaluate $\\begin{pmatrix} 5 \\\\ 0 \\end{pmatrix} \\cdot \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$.",
              num(15),
              "15",
              ["$5(3) + 0(4) = 15$", "The zero component contributes nothing"],
            ),
            q1(
              "m11a-vdot-08",
              "foundation",
              "The dot product of two vectors is:",
              mcq(
                ["A vector", "A scalar", "Always zero", "Always positive"],
                1,
              ),
              "A scalar",
              [
                "Dot product gives a single number",
                "It can be negative if the angle is obtuse",
              ],
            ),
            q1(
              "m11a-vdot-09",
              "foundation",
              "Evaluate $\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} \\cdot \\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix}$.",
              num(5),
              "5",
              ["$2(3) + 1(-1) = 6 - 1$", "$= 5$"],
            ),
            q1(
              "m11a-vdot-10",
              "standard",
              "Find the angle between $\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ and $\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$.",
              num(90, "degrees"),
              "90°",
              [
                "Dot product $= 0$, so vectors are perpendicular",
                "Angle is $90°$",
              ],
            ),
            q1(
              "m11a-vdot-11",
              "standard",
              "Find the angle between $\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ and $\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$.",
              num(90, "degrees"),
              "90°",
              [
                "Dot product $= 1(1) + 1(-1) = 0$",
                "Perpendicular vectors have angle $90°$",
              ],
            ),
            q1(
              "m11a-vdot-12",
              "standard",
              "Find the angle between $\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ and $\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$.",
              mcq(["$36.9°$", "$53.1°$", "$126.9°$", "$45°$"], 1),
              "$\\theta \\approx 53.1°$",
              [
                "Dot $= 3$, $|a|=5$, $|b|=1$; $\\cos\\theta = 3/5 = 0.6$",
                "$\\theta = \\cos^{-1}(0.6) \\approx 53.1°$",
              ],
            ),
            q1(
              "m11a-vdot-13",
              "standard",
              "Are $\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$ and $\\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$ perpendicular?",
              mcq(
                [
                  "Yes — dot product is 0",
                  "No — dot product is 13",
                  "Yes — dot product is 12",
                  "No — they are parallel",
                ],
                0,
              ),
              "Yes — dot product is $2(3)+3(-2)=0$",
              [
                "Dot product $= 6 - 6 = 0$",
                "Zero dot product means perpendicular",
              ],
            ),
            bq({
              key: "m11a-vdot-14",
              difficulty: "standard",
              prompt:
                "Find the value of $k$ for which $\\begin{pmatrix} k \\\\ 3 \\end{pmatrix}$ is perpendicular to $\\begin{pmatrix} 6 \\\\ -4 \\end{pmatrix}$.",
              answer: num(2),
              finalAnswer: "$k = 2$",
              steps: [
                [
                  "Perpendicular: $6k + 3(-4) = 0$",
                  "Set the dot product equal to zero.",
                  "M1",
                ],
                [
                  "$6k - 12 = 0$, so $k = 2$",
                  "Solve the linear equation.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11a-vdot-15",
              difficulty: "standard",
              prompt:
                "Find the scalar projection of $\\vec{a} = \\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$ on $\\vec{b} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$.",
              answer: num(4.8),
              finalAnswer: "4.8",
              steps: [
                [
                  "$\\vec{a}\\cdot\\vec{b} = 4(3)+3(4) = 24$; $|\\vec{b}| = 5$",
                  "Compute the dot product and the magnitude of $\\vec{b}$.",
                  "M1",
                ],
                ["Projection $= 24/5 = 4.8$", "Divide by $|\\vec{b}|$.", "A1"],
              ],
            }),
            q1(
              "m11a-vdot-16",
              "standard",
              "A force $\\vec{F} = \\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$ N moves a body through displacement $\\vec{d} = \\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix}$ m. The work done is:",
              num(12, "J"),
              "12 J",
              ["$W = \\vec{F}\\cdot\\vec{d} = 6(2) + 8(0)$", "$= 12$ J"],
            ),
            q1(
              "m11a-vdot-17",
              "standard",
              "If $\\vec{a} \\perp \\vec{b}$, which statement about $|\\vec{a} + \\vec{b}|$ is correct?",
              mcq(
                [
                  "$|\\vec{a}+\\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2$",
                  "$|\\vec{a}+\\vec{b}| = |\\vec{a}| + |\\vec{b}|$",
                  "$|\\vec{a}+\\vec{b}| = 0$",
                  "$|\\vec{a}+\\vec{b}|^2 = |\\vec{a}|^2 - |\\vec{b}|^2$",
                ],
                0,
              ),
              "$|\\vec{a}+\\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2$ (Pythagoras)",
              [
                "For perpendicular vectors the dot product term vanishes",
                "$|a+b|^2 = |a|^2+|b|^2+2a\\cdot b$ and $a\\cdot b=0$",
              ],
            ),
            q1(
              "m11a-vdot-18",
              "standard",
              "Find the angle between $\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$ and $\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$.",
              mcq(["$36.9°$", "$53.1°$", "$45°$", "$60°$"], 0),
              "$\\theta \\approx 36.9°$",
              [
                "Dot $= 4$; $|a|=|b|=\\sqrt{5}$; $\\cos\\theta = 4/5 = 0.8$",
                "$\\theta = \\cos^{-1}(0.8) \\approx 36.9°$",
              ],
            ),
            q1(
              "m11a-vdot-19",
              "advanced",
              "Find the angle between $\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$ and $\\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix}$.",
              mcq(["$30°$", "$45°$", "$60°$", "$63.4°$"], 1),
              "$\\theta = 45°$",
              [
                "Dot $= 5$; $|a|=\\sqrt{5}$, $|b|=\\sqrt{10}$; $\\cos\\theta = 5/\\sqrt{50} = 1/\\sqrt{2}$",
                "$\\theta = 45°$",
              ],
            ),
            bq({
              key: "m11a-vdot-20",
              difficulty: "advanced",
              prompt:
                "Two forces of 10 N each act on a body with an angle of $60°$ between them. Find the magnitude of the resultant force.",
              answer: num(17.32, "N", 0.01),
              finalAnswer: "$10\\sqrt{3}$ N (about 17.32 N)",
              steps: [
                [
                  "$|R|^2 = 10^2 + 10^2 + 2(10)(10)\\cos 60° = 300$",
                  "Use $|a+b|^2 = |a|^2+|b|^2+2a\\cdot b$ with $a\\cdot b = 100\\cos 60° = 50$.",
                  "M1",
                ],
                [
                  "$|R| = \\sqrt{300} = 10\\sqrt{3} \\approx 17.32$ N",
                  "Simplify.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m11a-vdot-21",
              "advanced",
              "Which unit vector is perpendicular to $\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$?",
              mcq(
                [
                  "$\\begin{pmatrix} 0.6 \\\\ 0.8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -0.8 \\\\ 0.6 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0.8 \\\\ 0.6 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$",
                ],
                1,
              ),
              "$\\begin{pmatrix} -0.8 \\\\ 0.6 \\end{pmatrix}$",
              [
                "Check: $3(-0.8) + 4(0.6) = -2.4 + 2.4 = 0$",
                "And magnitude $= \\sqrt{0.64+0.36} = 1$",
              ],
            ),
            q1(
              "m11a-vdot-22",
              "advanced",
              "If $|\\vec{a}| = 5$, $|\\vec{b}| = 13$ and $\\vec{a}\\cdot\\vec{b} = 63$, find $\\cos\\theta$ where $\\theta$ is the angle between them.",
              num(0.969, "", 0.001),
              "$\\cos\\theta = 63/65 \\approx 0.969$",
              [
                "$\\cos\\theta = \\frac{63}{5 \\times 13} = \\frac{63}{65}$",
                "$\\approx 0.969$",
              ],
            ),
            q1(
              "m11a-vdot-23",
              "advanced",
              "Given $|\\vec{a}| = 5$, $|\\vec{b}| = 3$ and $\\vec{a}\\cdot\\vec{b} = 6$, find the angle between the vectors.",
              mcq(["$53.1°$", "$66.4°$", "$73.7°$", "$33.6°$"], 1),
              "$\\theta \\approx 66.4°$",
              [
                "$\\cos\\theta = 6/(5 \\times 3) = 0.4$",
                "$\\theta = \\cos^{-1}(0.4) \\approx 66.4°$",
              ],
            ),
          ],
        }),
      ],
    },
    /* ---------------------------------------------------------------- */
    {
      slug: "vectors-in-three-dimensions",
      title: "Vectors in Three Dimensions and Applications",
      description:
        "Extend vectors to three dimensions, use position vectors, section formulae and collinearity, and apply vectors to motion, equilibrium and work.",
      concepts: [
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "vectors-3d",
          title: "Vectors in three dimensions and position vectors",
          summary:
            "Work with 3-D column vectors, position vectors, midpoint and section formulae, and test for collinearity.",
          lesson: {
            objectives: [
              "Write and manipulate 3-D column vectors",
              "Use position vectors and the section formula",
              "Test whether three points are collinear",
            ],
            explanation: [
              "A 3-D vector is a column vector $\\begin{pmatrix} a_1 \\\\ a_2 \\\\ a_3 \\end{pmatrix}$ with components along the $x$, $y$ and $z$ axes. We write $\\vec{a} = a_1\\mathbf{i} + a_2\\mathbf{j} + a_3\\mathbf{k}$ where $\\mathbf{k} = \\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}$. All 2-D rules extend naturally: magnitude $|\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$, addition and subtraction component-wise, and the dot product $\\vec{a}\\cdot\\vec{b} = a_1b_1 + a_2b_2 + a_3b_3$.",
              "The position vector of point $P(x, y, z)$ is $\\overrightarrow{OP} = \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}$. The vector from $A$ to $B$ is $\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA}$. The midpoint of $AB$ has position vector $\\frac{1}{2}(\\overrightarrow{OA} + \\overrightarrow{OB})$, and the point dividing $AB$ in ratio $m:n$ is $\\frac{n\\,\\overrightarrow{OA} + m\\,\\overrightarrow{OB}}{m+n}$.",
              "Three points $A$, $B$, $C$ are collinear if $\\overrightarrow{AB}$ and $\\overrightarrow{BC}$ are parallel — that is, one is a scalar multiple of the other, $\\overrightarrow{BC} = k\\,\\overrightarrow{AB}$ for some constant $k$. Equivalently, $\\overrightarrow{AC} = (1+k)\\,\\overrightarrow{AB}$.",
            ],
            keyFacts: [
              {
                title: "3-D magnitude",
                statement: "$|\\vec{a}| = \\sqrt{a_1^2+a_2^2+a_3^2}$.",
              },
              {
                title: "Position vector",
                statement:
                  "$\\overrightarrow{OP} = \\begin{pmatrix}x\\\\y\\\\z\\end{pmatrix}$ for $P(x,y,z)$.",
              },
              {
                title: "Vector between points",
                statement:
                  "$\\overrightarrow{AB} = \\overrightarrow{OB}-\\overrightarrow{OA}$.",
              },
              {
                title: "Midpoint",
                statement:
                  "$\\frac{1}{2}(\\overrightarrow{OA}+\\overrightarrow{OB})$.",
              },
              {
                title: "Collinearity",
                statement:
                  "$A,B,C$ collinear $\\iff \\overrightarrow{BC} = k\\,\\overrightarrow{AB}$.",
              },
            ],
            workedExample: {
              problem:
                "Find the magnitude of the position vector of $P(2, 3, 6)$.",
              steps: [
                "$|\\overrightarrow{OP}| = \\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{49}$",
                "$= 7$",
              ],
              answer: "7 units",
            },
            commonMistakes: [
              "Using only two components when finding a 3-D magnitude",
              "Subtracting position vectors in the wrong order for $\\overrightarrow{AB}$",
              "Forgetting that collinear vectors must have proportional components in all three directions",
              "Dividing by the wrong ratio number in the section formula",
            ],
            realLifeLink:
              "GPS uses 3-D position vectors: your location is a point $(x,y,z)$ and distances between places come from vector subtraction and magnitude.",
            diagrams: [vectorOpsTable],
          },
          principles: [
            {
              kind: "formula",
              title: "3-D magnitude",
              statement: "$|\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$.",
            },
            {
              kind: "formula",
              title: "Midpoint",
              statement:
                "$M = \\frac{1}{2}(\\vec{a}+\\vec{b})$ for endpoints with position vectors $\\vec{a}, \\vec{b}$.",
            },
            {
              kind: "property",
              title: "Collinearity",
              statement:
                "Points are collinear when displacement vectors are scalar multiples.",
            },
          ],
          questions: [
            q1(
              "m11a-v3d-01",
              "foundation",
              "The three components of a 3-D column vector represent directions along:",
              mcq(
                [
                  "$x$, $y$ and $z$ axes",
                  "$x$, $y$ and $w$ axes",
                  "Only the $x$-axis",
                  "The horizontal plane only",
                ],
                0,
              ),
              "The $x$, $y$ and $z$ axes",
              [
                "3-D space needs three perpendicular axes",
                "The third unit vector is $\\mathbf{k}$",
              ],
            ),
            q1(
              "m11a-v3d-02",
              "foundation",
              "Find the magnitude of $\\begin{pmatrix} 3 \\\\ 4 \\\\ 12 \\end{pmatrix}$.",
              num(13),
              "13",
              ["$\\sqrt{9+16+144} = \\sqrt{169}$", "$= 13$"],
            ),
            q1(
              "m11a-v3d-03",
              "foundation",
              "Find the magnitude of $\\begin{pmatrix} 0 \\\\ 0 \\\\ 5 \\end{pmatrix}$.",
              num(5),
              "5",
              ["$\\sqrt{0+0+25} = 5$", "Only the $z$-component contributes"],
            ),
            q1(
              "m11a-v3d-04",
              "foundation",
              "Which column vector is the unit vector $\\mathbf{k}$ in 3-D space?",
              mcq(
                [
                  "$\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}$",
                ],
                2,
              ),
              "$\\mathbf{k} = \\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\end{pmatrix}$",
              [
                "$\\mathbf{k}$ points along the positive $z$-axis",
                "Its magnitude is 1",
              ],
            ),
            q1(
              "m11a-v3d-05",
              "foundation",
              "The position vector of the point $P(2, 3, 4)$ is:",
              mcq(
                [
                  "$\\begin{pmatrix} 2 \\\\ 3 \\\\ 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 4 \\\\ 3 \\\\ 2 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 2 \\\\ 4 \\\\ 3 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\overrightarrow{OP} = \\begin{pmatrix} 2 \\\\ 3 \\\\ 4 \\end{pmatrix}$",
              [
                "Coordinates are listed in the same order $x, y, z$",
                "The position vector is measured from the origin",
              ],
            ),
            q1(
              "m11a-v3d-06",
              "foundation",
              "Find the vector from $A(1, 0, 2)$ to $B(4, 3, 6)$.",
              mcq(
                [
                  "$\\begin{pmatrix} 3 \\\\ 3 \\\\ 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 \\\\ 3 \\\\ 8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -3 \\\\ -3 \\\\ -4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 3 \\\\ 3 \\\\ -4 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\overrightarrow{AB} = \\begin{pmatrix} 3 \\\\ 3 \\\\ 4 \\end{pmatrix}$",
              ["Subtract: $(4-1, 3-0, 6-2)$", "$= (3, 3, 4)$"],
            ),
            q1(
              "m11a-v3d-07",
              "foundation",
              "Evaluate $\\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} + \\begin{pmatrix} 4 \\\\ -1 \\\\ 2 \\end{pmatrix}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 5 \\\\ 1 \\\\ 5 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 \\\\ 3 \\\\ 5 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 3 \\\\ -3 \\\\ 1 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 4 \\\\ 8 \\\\ 6 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 5 \\\\ 1 \\\\ 5 \\end{pmatrix}$",
              ["Add corresponding components", "$(1+4, 2-1, 3+2) = (5,1,5)$"],
            ),
            q1(
              "m11a-v3d-08",
              "foundation",
              "Evaluate $\\begin{pmatrix} 6 \\\\ 5 \\\\ 4 \\end{pmatrix} - \\begin{pmatrix} 2 \\\\ 1 \\\\ -3 \\end{pmatrix}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 4 \\\\ 4 \\\\ 7 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 4 \\\\ 4 \\\\ 1 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 8 \\\\ 6 \\\\ 1 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -4 \\\\ -4 \\\\ -7 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 4 \\\\ 4 \\\\ 7 \\end{pmatrix}$",
              ["Subtract: $(6-2, 5-1, 4-(-3))$", "$= (4, 4, 7)$"],
            ),
            q1(
              "m11a-v3d-09",
              "foundation",
              "If point $P$ has the same coordinates as point $Q$, then $\\overrightarrow{PQ}$ is:",
              mcq(
                [
                  "A unit vector",
                  "The zero vector",
                  "The position vector of $P$",
                  "A vector of magnitude 1",
                ],
                1,
              ),
              "The zero vector",
              [
                "There is no displacement between identical points",
                "All components of the difference are zero",
              ],
            ),
            q1(
              "m11a-v3d-10",
              "standard",
              "Find the unit vector in the direction of $\\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\end{pmatrix}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 1/7 \\\\ 3/7 \\\\ 6/7 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 2/7 \\\\ 3/7 \\\\ 6/7 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0.2 \\\\ 0.3 \\\\ 0.6 \\end{pmatrix}$",
                ],
                2,
              ),
              "$\\begin{pmatrix} 2/7 \\\\ 3/7 \\\\ 6/7 \\end{pmatrix}$",
              [
                "Magnitude $= \\sqrt{4+9+36} = 7$",
                "Divide each component by 7",
              ],
            ),
            q1(
              "m11a-v3d-11",
              "standard",
              "Find the magnitude of $\\begin{pmatrix} 1 \\\\ -2 \\\\ 2 \\end{pmatrix}$.",
              num(3),
              "3",
              ["$\\sqrt{1 + 4 + 4} = \\sqrt{9}$", "$= 3$"],
            ),
            bq({
              key: "m11a-v3d-12",
              difficulty: "standard",
              prompt:
                "Find the coordinates of the midpoint of the line segment joining $A(1, 2, 3)$ and $B(5, 0, -1)$.",
              answer: text(["(3, 1, 1)", "3, 1, 1", "(3,1,1)"]),
              finalAnswer: "Midpoint is $(3, 1, 1)$",
              steps: [
                [
                  "Midpoint $= \\frac{1}{2}\\left[\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}+\\begin{pmatrix}5\\\\0\\\\-1\\end{pmatrix}\\right] = \\frac{1}{2}\\begin{pmatrix}6\\\\2\\\\2\\end{pmatrix}$",
                  "Add position vectors, then halve.",
                  "M1",
                ],
                [
                  "$= \\begin{pmatrix}3\\\\1\\\\1\\end{pmatrix}$, i.e. $(3, 1, 1)$",
                  "Simplify each component.",
                  "A1",
                ],
              ],
              notes: ["Accept the coordinates in any equivalent form."],
            }),
            q1(
              "m11a-v3d-13",
              "standard",
              "Find $\\overrightarrow{AB}$ where $A(2, -1, 3)$ and $B(-1, 4, 0)$.",
              mcq(
                [
                  "$\\begin{pmatrix} -3 \\\\ 5 \\\\ -3 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 3 \\\\ -5 \\\\ 3 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -1 \\\\ 3 \\\\ -3 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 1 \\\\ -5 \\\\ 3 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\overrightarrow{AB} = \\begin{pmatrix} -3 \\\\ 5 \\\\ -3 \\end{pmatrix}$",
              ["$(-1-2, 4-(-1), 0-3) = (-3, 5, -3)$", "Subtract $A$ from $B$"],
            ),
            bq({
              key: "m11a-v3d-14",
              difficulty: "standard",
              prompt:
                "Find the coordinates of the point that divides the line segment from $A(0,0,0)$ to $B(6,6,6)$ internally in the ratio $2:1$.",
              answer: text(["(4, 4, 4)", "4, 4, 4", "(4,4,4)"]),
              finalAnswer: "The point is $(4, 4, 4)$",
              steps: [
                [
                  "Point $= \\frac{1\\cdot\\overrightarrow{OA} + 2\\cdot\\overrightarrow{OB}}{3} = \\frac{2}{3}\\begin{pmatrix}6\\\\6\\\\6\\end{pmatrix}$",
                  "Apply the section formula with $m=2$, $n=1$.",
                  "M1",
                ],
                [
                  "$= \\begin{pmatrix}4\\\\4\\\\4\\end{pmatrix}$, i.e. $(4, 4, 4)$",
                  "Multiply through.",
                  "A1",
                ],
              ],
              notes: ["Accept the coordinates in any equivalent form."],
            }),
            q1(
              "m11a-v3d-15",
              "standard",
              "Are the points $A(0,0,0)$, $B(1,2,3)$ and $C(2,4,6)$ collinear?",
              mcq(
                [
                  "Yes — $\\overrightarrow{BC} = \\overrightarrow{AB}$",
                  "No — the points form a triangle",
                  "Yes — all points are on the $x$-axis",
                  "No — $\\overrightarrow{AB}$ and $\\overrightarrow{BC}$ are perpendicular",
                ],
                0,
              ),
              "Yes — $\\overrightarrow{AB} = \\overrightarrow{BC} = \\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}$",
              [
                "$\\overrightarrow{AB} = (1,2,3)$ and $\\overrightarrow{BC} = (1,2,3)$",
                "They are equal, hence parallel — the points are collinear",
              ],
            ),
            bq({
              key: "m11a-v3d-16",
              difficulty: "standard",
              prompt:
                "Find the value of $k$ for which the points $A(0,0,0)$, $B(2,k,4)$ and $C(4,6,8)$ are collinear.",
              answer: num(3),
              finalAnswer: "$k = 3$",
              steps: [
                [
                  "$\\overrightarrow{AB} = \\begin{pmatrix}2\\\\k\\\\4\\end{pmatrix}$, $\\overrightarrow{BC} = \\begin{pmatrix}2\\\\6-k\\\\4\\end{pmatrix}$",
                  "Find the displacement vectors.",
                  "M1",
                ],
                [
                  "For collinearity $\\overrightarrow{BC} = \\overrightarrow{AB}$, so $6 - k = k$, giving $k = 3$",
                  "Check all three components are consistent.",
                  "A1",
                ],
              ],
              notes: [
                "x and z components already match; the y components give the condition.",
              ],
            }),
            q1(
              "m11a-v3d-17",
              "standard",
              "Find the magnitude of the position vector of $P(-2, 3, -6)$.",
              num(7),
              "7",
              ["$\\sqrt{4 + 9 + 36} = \\sqrt{49}$", "$= 7$"],
            ),
            q1(
              "m11a-v3d-18",
              "standard",
              "Find the distance between $A(1, 1, 1)$ and $B(4, 5, 1)$.",
              num(5),
              "5",
              [
                "$\\overrightarrow{AB} = \\begin{pmatrix}3\\\\4\\\\0\\end{pmatrix}$",
                "$|AB| = \\sqrt{9+16+0} = 5$",
              ],
            ),
            q1(
              "m11a-v3d-19",
              "advanced",
              "Find the vector of magnitude 9 units in the direction of $\\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 3 \\\\ 6 \\\\ 6 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 9 \\\\ 18 \\\\ 18 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0.33 \\\\ 0.67 \\\\ 0.67 \\end{pmatrix}$",
                ],
                1,
              ),
              "$\\begin{pmatrix} 3 \\\\ 6 \\\\ 6 \\end{pmatrix}$",
              [
                "Magnitude of given vector is 3; scale by $9/3 = 3$",
                "Result $= 3 \\times \\begin{pmatrix}1\\\\2\\\\2\\end{pmatrix} = \\begin{pmatrix}3\\\\6\\\\6\\end{pmatrix}$",
              ],
            ),
            bq({
              key: "m11a-v3d-20",
              difficulty: "advanced",
              prompt:
                "The point $R$ lies on $AB$ such that $AR:RB = 1:2$, where $A(2,1,0)$ and $B(8,7,3)$. Find the coordinates of $R$.",
              answer: text(["(4, 3, 1)", "4, 3, 1", "(4,3,1)"]),
              finalAnswer: "R is $(4, 3, 1)$",
              steps: [
                [
                  "$\\overrightarrow{AR} = \\frac{1}{3}\\overrightarrow{AB} = \\frac{1}{3}\\begin{pmatrix}6\\\\6\\\\3\\end{pmatrix} = \\begin{pmatrix}2\\\\2\\\\1\\end{pmatrix}$",
                  "Apply the section ratio to the displacement vector.",
                  "M1",
                ],
                [
                  "$R = A + \\overrightarrow{AR} = (2,1,0) + (2,2,1) = (4,3,1)$",
                  "Add the displacement to $A$.",
                  "A1",
                ],
              ],
              notes: ["Accept the coordinates in any equivalent form."],
            }),
            bq({
              key: "m11a-v3d-21",
              difficulty: "advanced",
              prompt:
                "Show that the points $A(1,0,1)$, $B(3,2,3)$ and $C(5,4,5)$ are collinear.",
              answer: text(["collinear", "verified"]),
              finalAnswer:
                "$\\overrightarrow{AB} = \\begin{pmatrix}2\\\\2\\\\2\\end{pmatrix} = \\overrightarrow{BC}$, so the points are collinear",
              steps: [
                [
                  "$\\overrightarrow{AB} = \\begin{pmatrix}2\\\\2\\\\2\\end{pmatrix}$ and $\\overrightarrow{BC} = \\begin{pmatrix}2\\\\2\\\\2\\end{pmatrix}$",
                  "Compute both displacement vectors.",
                  "M1",
                ],
                [
                  "They are equal, hence parallel — $A$, $B$ and $C$ lie on one straight line",
                  "Equal displacement vectors imply collinearity.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m11a-v3d-22",
              "advanced",
              "If $\\vec{a} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$, find $|\\vec{a} + \\vec{b}|$.",
              text(["$\\sqrt{26}$", "sqrt(26)", "5.1"]),
              "$\\sqrt{26}$ (about 5.10)",
              [
                "$\\vec{a}+\\vec{b} = \\begin{pmatrix}3\\\\1\\\\4\\end{pmatrix}$",
                "$|\\vec{a}+\\vec{b}| = \\sqrt{9+1+16} = \\sqrt{26}$",
              ],
            ),
            bq({
              key: "m11a-v3d-23",
              difficulty: "advanced",
              prompt:
                "Find the value of $k$ for which the points $A(1,k,0)$, $B(3,1,2)$ and $C(5,-1,4)$ are collinear.",
              answer: num(3),
              finalAnswer: "$k = 3$",
              steps: [
                [
                  "$\\overrightarrow{AB} = \\begin{pmatrix}2\\\\1-k\\\\2\\end{pmatrix}$; $\\overrightarrow{AC} = \\begin{pmatrix}4\\\\-1-k\\\\4\\end{pmatrix} = 2\\,\\overrightarrow{AB}$",
                  "For collinearity $C$ must be twice as far as $B$ from $A$.",
                  "M1",
                ],
                [
                  "$-1 - k = 2(1 - k)$ gives $k = 3$; check x and z components match",
                  "Solve the y-component equation and verify.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "vector-applications",
          title: "Applications of vectors",
          summary:
            "Apply vectors to relative motion, equilibrium of forces, resultants in navigation and work done.",
          lesson: {
            objectives: [
              "Combine velocity vectors for relative motion",
              "Use vector sums to solve equilibrium problems",
              "Apply the dot product to work done",
            ],
            explanation: [
              "When two motions combine — a boat crossing a river with a current, or a plane flying in wind — the resultant velocity is the vector sum of the individual velocities: $\\vec{v}_{\\text{resultant}} = \\vec{v}_{\\text{boat}} + \\vec{v}_{\\text{current}}$. The magnitude and direction of the sum give the actual motion.",
              "Forces acting on a body in equilibrium sum to the zero vector. If two forces $\\vec{F_1}$ and $\\vec{F_2}$ act, the balancing force is $\\vec{F_3} = -(\\vec{F_1} + \\vec{F_2})$. In navigation, a journey's displacement is the sum of leg vectors, and bearings convert to components using $x = d\\sin(\\text{bearing})$ and $y = d\\cos(\\text{bearing})$ measured from north.",
              "Work done by a force is $W = \\vec{F}\\cdot\\vec{d} = |F||d|\\cos\\theta$. For several forces, total work is the sum of each $\\vec{F_i}\\cdot\\vec{d}$, or equivalently the resultant force dotted with the displacement.",
              "The relative velocity of $A$ with respect to $B$ is $\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$ — the velocity $A$ appears to have when viewed from $B$.",
            ],
            keyFacts: [
              {
                title: "Resultant velocity",
                statement:
                  "$\\vec{v}_{\\text{resultant}} = \\vec{v}_1 + \\vec{v}_2$.",
              },
              {
                title: "Equilibrium",
                statement: "$\\vec{F_1} + \\vec{F_2} + \\vec{F_3} = \\vec{0}$.",
              },
              {
                title: "Work done",
                statement: "$W = \\vec{F}\\cdot\\vec{d}$.",
              },
              {
                title: "Relative velocity",
                statement: "$\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$.",
              },
            ],
            workedExample: {
              problem:
                "A boat travels at 5 km/h due east in still water while a current flows at 12 km/h due north. Find the resultant velocity of the boat.",
              steps: [
                "$\\vec{v} = \\begin{pmatrix}5\\\\12\\end{pmatrix}$ km/h",
                "$|\\vec{v}| = \\sqrt{25+144} = 13$ km/h",
              ],
              answer: "13 km/h",
            },
            commonMistakes: [
              "Adding speeds as scalars instead of adding velocity vectors",
              "Forgetting that equilibrium requires the vector sum to be zero, not just equal magnitudes",
              "Using distance instead of displacement in the work formula",
              "Subtracting velocities in the wrong order for relative velocity",
            ],
            realLifeLink:
              "Pilots correct for wind by vector addition: the plane's velocity through the air plus the wind's velocity gives the velocity over the ground.",
            diagrams: [vectorOpsTable],
          },
          principles: [
            {
              kind: "law",
              title: "Equilibrium of forces",
              statement:
                "The vector sum of all forces on a body in equilibrium is zero.",
            },
            {
              kind: "formula",
              title: "Resultant velocity",
              statement: "Add velocity vectors component-wise.",
            },
            {
              kind: "formula",
              title: "Work done",
              statement: "$W = \\vec{F}\\cdot\\vec{d}$.",
            },
            {
              kind: "formula",
              title: "Relative velocity",
              statement: "$\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$.",
            },
          ],
          questions: [
            q1(
              "m11a-vapp-01",
              "foundation",
              "When a boat crosses a river, its resultant velocity is found by:",
              mcq(
                [
                  "Adding the boat's velocity vector and the current's velocity vector",
                  "Adding the two speeds as ordinary numbers",
                  "Subtracting the current from the boat's speed",
                  "Multiplying the two speeds",
                ],
                0,
              ),
              "Adding the velocity vectors",
              [
                "Velocities are vectors and combine tip-to-tail",
                "The resultant has magnitude and direction",
              ],
            ),
            bq({
              key: "m11a-vapp-02",
              difficulty: "foundation",
              prompt:
                "A particle moves with constant velocity $\\vec{v} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ m/s for 2 seconds. Find its displacement vector.",
              answer: text(["(6, 8)", "6, 8", "(6,8)"]),
              finalAnswer:
                "$\\vec{s} = \\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$ m",
              steps: [
                [
                  "$\\vec{s} = \\vec{v}t = \\begin{pmatrix}3\\\\4\\end{pmatrix} \\times 2$",
                  "Displacement equals velocity multiplied by time.",
                  "M1",
                ],
                [
                  "$= \\begin{pmatrix}6\\\\8\\end{pmatrix}$ m",
                  "Multiply each component by 2.",
                  "A1",
                ],
              ],
              notes: ["Accept the vector in any equivalent form."],
            }),
            q1(
              "m11a-vapp-03",
              "foundation",
              "A body is in equilibrium when the vector sum of the forces acting on it is:",
              mcq(
                [
                  "Equal to its weight",
                  "The zero vector",
                  "A unit vector",
                  "The resultant force",
                ],
                1,
              ),
              "The zero vector",
              [
                "Equilibrium means no net force",
                "All forces cancel vectorially",
              ],
            ),
            q1(
              "m11a-vapp-04",
              "foundation",
              "Forces of 3 N east and 4 N north produce a resultant of:",
              num(5, "N"),
              "5 N",
              ["Perpendicular forces: $\\sqrt{9+16}=5$ N", "Use Pythagoras"],
            ),
            q1(
              "m11a-vapp-05",
              "foundation",
              "A hiker walks 10 km on a bearing of $090°$. Taking east as $+x$ and north as $+y$, the displacement vector is approximately:",
              mcq(
                [
                  "$\\begin{pmatrix}10\\\\0\\end{pmatrix}$",
                  "$\\begin{pmatrix}0\\\\10\\end{pmatrix}$",
                  "$\\begin{pmatrix}7.07\\\\7.07\\end{pmatrix}$",
                  "$\\begin{pmatrix}-10\\\\0\\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix}10\\\\0\\end{pmatrix}$ km",
              [
                "Bearing $090°$ is due east",
                "All the displacement is in the $x$ direction",
              ],
            ),
            q1(
              "m11a-vapp-06",
              "foundation",
              "A force $\\vec{F} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ N moves a body through $\\vec{d} = \\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix}$ m. Work done is:",
              num(6, "J"),
              "6 J",
              [
                "$W = 3(2) + 4(0) = 6$",
                "Work is the dot product of force and displacement",
              ],
            ),
            q1(
              "m11a-vapp-07",
              "foundation",
              "The velocity of $A$ relative to $B$ is given by:",
              mcq(
                [
                  "$\\vec{v}_A + \\vec{v}_B$",
                  "$\\vec{v}_A - \\vec{v}_B$",
                  "$\\vec{v}_B - \\vec{v}_A$ only",
                  "$\\vec{v}_A \\times \\vec{v}_B$",
                ],
                1,
              ),
              "$\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$",
              [
                "Relative velocity subtracts the observer's velocity",
                "$A$'s velocity as seen from $B$",
              ],
            ),
            q1(
              "m11a-vapp-08",
              "foundation",
              "Forces of 1 N east, 2 N east and 3 N west act together. The magnitude of the resultant is:",
              num(0, "N"),
              "0 N",
              ["East: $1 + 2 = 3$ N; west: $3$ N", "They cancel completely"],
            ),
            q1(
              "m11a-vapp-09",
              "foundation",
              "A particle has velocity $\\begin{pmatrix}5\\\\-12\\end{pmatrix}$ m/s for 3 s. The magnitude of its displacement is:",
              num(39, "m"),
              "39 m",
              [
                "Displacement $= 3\\begin{pmatrix}5\\\\-12\\end{pmatrix} = \\begin{pmatrix}15\\\\-36\\end{pmatrix}$",
                "$|s| = \\sqrt{225+1296} = \\sqrt{1521} = 39$ m",
              ],
            ),
            bq({
              key: "m11a-vapp-10",
              difficulty: "standard",
              prompt:
                "A boat can move at 5 km/h in still water. It heads due east while a current flows at 3 km/h due north. Find the magnitude of the boat's resultant velocity.",
              answer: num(5.83, "km/h", 0.01),
              finalAnswer: "$\\sqrt{34}$ km/h (about 5.83 km/h)",
              steps: [
                [
                  "$\\vec{v} = \\begin{pmatrix}5\\\\3\\end{pmatrix}$ km/h",
                  "Add the perpendicular velocity vectors.",
                  "M1",
                ],
                [
                  "$|\\vec{v}| = \\sqrt{25+9} = \\sqrt{34} \\approx 5.83$ km/h",
                  "Apply the magnitude formula.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11a-vapp-11",
              difficulty: "standard",
              prompt:
                "Three forces $\\vec{F_1} = \\begin{pmatrix}3\\\\4\\end{pmatrix}$ N, $\\vec{F_2} = \\begin{pmatrix}6\\\\-2\\end{pmatrix}$ N and an unknown force $\\vec{F_3}$ act on a body in equilibrium. Find $\\vec{F_3}$.",
              answer: text(["(-9, -2)", "-9, -2", "(-9,-2)"]),
              finalAnswer:
                "$\\vec{F_3} = \\begin{pmatrix} -9 \\\\ -2 \\end{pmatrix}$ N",
              steps: [
                [
                  "$\\vec{F_1}+\\vec{F_2} = \\begin{pmatrix}9\\\\2\\end{pmatrix}$ N",
                  "Add the two known forces.",
                  "M1",
                ],
                [
                  "Equilibrium requires $\\vec{F_3} = -\\begin{pmatrix}9\\\\2\\end{pmatrix} = \\begin{pmatrix}-9\\\\-2\\end{pmatrix}$ N",
                  "The balancing force is the negative of the resultant.",
                  "A1",
                ],
              ],
              notes: ["Accept the vector in any equivalent form."],
            }),
            bq({
              key: "m11a-vapp-12",
              difficulty: "standard",
              prompt:
                "What is the angle between the forces $\\vec{F_1} = \\begin{pmatrix}3\\\\4\\end{pmatrix}$ N and $\\vec{F_2} = \\begin{pmatrix}4\\\\-3\\end{pmatrix}$ N?",
              answer: mcq(["$0°$", "$45°$", "$90°$", "$180°$"], 2),
              finalAnswer: "$90°$",
              steps: [
                [
                  "Dot product $= 3(4)+4(-3) = 12-12 = 0$",
                  "Compute the scalar product.",
                  "M1",
                ],
                [
                  "Zero dot product means perpendicular — angle is $90°$",
                  "Apply the perpendicularity result.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11a-vapp-13",
              difficulty: "standard",
              prompt:
                "Find the magnitude of the resultant of $\\begin{pmatrix}6\\\\8\\end{pmatrix}$ and $\\begin{pmatrix}-2\\\\4\\end{pmatrix}$.",
              answer: num(12.65, "", 0.01),
              finalAnswer: "$4\\sqrt{10}$ (about 12.65)",
              steps: [
                [
                  "Resultant $= \\begin{pmatrix}4\\\\12\\end{pmatrix}$",
                  "Add corresponding components of the two vectors.",
                  "M1",
                ],
                [
                  "$|R| = \\sqrt{16+144} = \\sqrt{160} = 4\\sqrt{10} \\approx 12.65$",
                  "Apply the magnitude formula.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11a-vapp-14",
              difficulty: "standard",
              prompt:
                "A particle moves from the origin with constant velocity $\\begin{pmatrix}2\\\\-1\\end{pmatrix}$ m/s for 4 seconds. Find its displacement vector and its distance from the starting point.",
              answer: num(8.94, "m", 0.01),
              finalAnswer:
                "$\\vec{s} = \\begin{pmatrix}8\\\\-4\\end{pmatrix}$ m; distance $= 4\\sqrt{5} \\approx 8.94$ m",
              steps: [
                [
                  "$\\vec{s} = 4\\begin{pmatrix}2\\\\-1\\end{pmatrix} = \\begin{pmatrix}8\\\\-4\\end{pmatrix}$ m",
                  "Multiply velocity by time.",
                  "M1",
                ],
                [
                  "$|\\vec{s}| = \\sqrt{64+16} = \\sqrt{80} = 4\\sqrt{5} \\approx 8.94$ m",
                  "Apply the magnitude formula.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11a-vapp-15",
              difficulty: "standard",
              prompt:
                "Two tensions $\\vec{T_1} = \\begin{pmatrix}5\\\\0\\end{pmatrix}$ N and $\\vec{T_2} = \\begin{pmatrix}0\\\\12\\end{pmatrix}$ N support a sign in equilibrium. Find the magnitude of the weight of the sign.",
              answer: num(13, "N"),
              finalAnswer: "13 N",
              steps: [
                [
                  "Weight $= -(\\vec{T_1}+\\vec{T_2}) = \\begin{pmatrix}-5\\\\-12\\end{pmatrix}$ N",
                  "The weight balances the vector sum of the tensions.",
                  "M1",
                ],
                [
                  "$|W| = \\sqrt{25+144} = 13$ N",
                  "Apply the magnitude formula.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11a-vapp-16",
              difficulty: "standard",
              prompt:
                "Two tugboats pull with forces $\\begin{pmatrix}3\\\\4\\end{pmatrix}$ kN and $\\begin{pmatrix}4\\\\3\\end{pmatrix}$ kN. The direction of the resultant is approximately:",
              answer: mcq(
                [
                  "Due east",
                  "$45°$ north of east",
                  "Due north",
                  "$30°$ north of east",
                ],
                1,
              ),
              finalAnswer: "$45°$ north of east",
              steps: [
                [
                  "Resultant $= \\begin{pmatrix}7\\\\7\\end{pmatrix}$ kN — equal components",
                  "Add the two force vectors.",
                  "M1",
                ],
                [
                  "Equal $x$ and $y$ components mean the resultant is at $45°$ north of east",
                  "Read off the direction.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11a-vapp-17",
              difficulty: "standard",
              prompt:
                "A force $\\vec{F} = \\begin{pmatrix}2\\\\3\\end{pmatrix}$ N acts through displacement $\\vec{d} = \\begin{pmatrix}4\\\\1\\end{pmatrix}$ m. The work done is:",
              answer: num(11, "J"),
              finalAnswer: "11 J",
              steps: [
                [
                  "$W = \\vec{F}\\cdot\\vec{d} = 2(4) + 3(1) = 8 + 3$",
                  "Work is the dot product of force and displacement.",
                  "M1",
                ],
                ["$= 11$ J", "Simplify.", "A1"],
              ],
            }),
            bq({
              key: "m11a-vapp-18",
              difficulty: "standard",
              prompt:
                "A force of 10 N pushes a box 5 m along the ground at an angle of $60°$ to the horizontal. The work done is approximately:",
              answer: num(25, "J", 0.1),
              finalAnswer: "25 J",
              steps: [
                [
                  "$W = |F||d|\\cos\\theta = 10 \\times 5 \\times \\cos 60°$",
                  "Use the scalar product formula for work.",
                  "M1",
                ],
                [
                  "$= 50 \\times 0.5 = 25$ J",
                  "Evaluate $\\cos 60° = 0.5$.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11a-vapp-19",
              difficulty: "advanced",
              prompt:
                "A ship sails with velocity $\\begin{pmatrix}4\\\\3\\end{pmatrix}$ km/h relative to the water while a current flows at $\\begin{pmatrix}0\\\\-2\\end{pmatrix}$ km/h. Find the magnitude of the ship's resultant velocity over the ground.",
              answer: num(4.12, "km/h", 0.01),
              finalAnswer: "$\\sqrt{17}$ km/h (about 4.12 km/h)",
              steps: [
                [
                  "Resultant $= \\begin{pmatrix}4\\\\1\\end{pmatrix}$ km/h",
                  "Add the water and current velocity vectors.",
                  "M1",
                ],
                [
                  "$|v| = \\sqrt{16+1} = \\sqrt{17} \\approx 4.12$ km/h",
                  "Apply the magnitude formula.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11a-vapp-20",
              difficulty: "advanced",
              prompt:
                "Three forces $\\vec{F_1} = \\begin{pmatrix}2\\\\5\\end{pmatrix}$ N and $\\vec{F_2} = \\begin{pmatrix}6\\\\-1\\end{pmatrix}$ N act with a third force $\\vec{F_3}$ so that the body is in equilibrium. Find the magnitude of $\\vec{F_3}$.",
              answer: num(8.94, "N", 0.01),
              finalAnswer: "$4\\sqrt{5}$ N (about 8.94 N)",
              steps: [
                [
                  "$\\vec{F_1}+\\vec{F_2} = \\begin{pmatrix}8\\\\4\\end{pmatrix}$ N, so $\\vec{F_3} = \\begin{pmatrix}-8\\\\-4\\end{pmatrix}$ N",
                  "Equilibrium: the third force is the negative of the sum.",
                  "M1",
                ],
                [
                  "$|\\vec{F_3}| = \\sqrt{64+16} = \\sqrt{80} = 4\\sqrt{5} \\approx 8.94$ N",
                  "Apply the magnitude formula.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11a-vapp-21",
              difficulty: "advanced",
              prompt:
                "Find the magnitude and direction of the resultant of $\\vec{a} = \\begin{pmatrix}1\\\\2\\end{pmatrix}$, $\\vec{b} = \\begin{pmatrix}3\\\\-1\\end{pmatrix}$, $\\vec{c} = \\begin{pmatrix}-2\\\\4\\end{pmatrix}$ and $\\vec{d} = \\begin{pmatrix}0\\\\-5\\end{pmatrix}$.",
              answer: num(2),
              finalAnswer:
                "Resultant $= \\begin{pmatrix}2\\\\0\\end{pmatrix}$ — magnitude 2, due east",
              steps: [
                [
                  "Sum components: $x$: $1+3-2+0 = 2$; $y$: $2-1+4-5 = 0$",
                  "Add all four vectors component-wise.",
                  "M1",
                ],
                [
                  "Resultant $= \\begin{pmatrix}2\\\\0\\end{pmatrix}$, magnitude 2, direction due east",
                  "Read off magnitude and direction.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11a-vapp-22",
              difficulty: "advanced",
              prompt:
                "Two forces $\\vec{F_1} = \\begin{pmatrix}6\\\\0\\end{pmatrix}$ N and $\\vec{F_2} = \\begin{pmatrix}0\\\\8\\end{pmatrix}$ N act on a body that is displaced by $\\vec{d} = \\begin{pmatrix}2\\\\3\\end{pmatrix}$ m. Find the total work done by the two forces.",
              answer: num(36, "J"),
              finalAnswer: "36 J",
              steps: [
                [
                  "$W_1 = \\vec{F_1}\\cdot\\vec{d} = 6(2)+0(3) = 12$ J; $W_2 = \\vec{F_2}\\cdot\\vec{d} = 0(2)+8(3) = 24$ J",
                  "Work is the dot product of each force with the displacement.",
                  "M1",
                ],
                [
                  "Total work $= 12 + 24 = 36$ J",
                  "Add the two work contributions.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11a-vapp-23",
              difficulty: "advanced",
              prompt:
                "Car $A$ travels at $\\begin{pmatrix}60\\\\0\\end{pmatrix}$ km/h and car $B$ at $\\begin{pmatrix}0\\\\80\\end{pmatrix}$ km/h. The magnitude of the velocity of $A$ relative to $B$ is:",
              answer: num(100, "km/h"),
              finalAnswer: "100 km/h",
              steps: [
                [
                  "$\\vec{v}_{AB} = \\begin{pmatrix}60\\\\0\\end{pmatrix}-\\begin{pmatrix}0\\\\80\\end{pmatrix} = \\begin{pmatrix}60\\\\-80\\end{pmatrix}$ km/h",
                  "Relative velocity subtracts $B$'s velocity from $A$'s.",
                  "M1",
                ],
                [
                  "$|v_{AB}| = \\sqrt{3600+6400} = \\sqrt{10000} = 100$ km/h",
                  "Apply the magnitude formula.",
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
