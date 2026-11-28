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

/* Grade 9 Mathematics expansion strand B.
 * Strand: Pythagoras' Theorem — the existing Grade 9 strands use the
 * theorem only as a step inside cone surface area and 3D-solid
 * questions, so this strand teaches it properly: identifying the
 * hypotenuse, finding missing sides and applying it in practical
 * and composite-figure problems. Key prefix: m9b-. */

const triplesTable = table(
  ["Shorter side a", "Shorter side b", "Hypotenuse c"],
  [
    ["3", "4", "5"],
    ["5", "12", "13"],
    ["8", "15", "17"],
    ["7", "24", "25"],
  ],
  "Common Pythagorean triples",
);

const contextTable = table(
  ["Situation", "Right-angled triangle formed", "What is found"],
  [
    ["Ladder against a wall", "Wall height, ground distance, ladder", "Height or distance"],
    ["Diagonal of a rectangle", "Length, width and diagonal", "The diagonal"],
    ["Isosceles triangle", "Half the base, height and equal side", "The height"],
    ["Rhombus", "Half of each diagonal and one side", "The side length"],
  ],
  "Applying Pythagoras in contexts",
);

export const maths9ExpandB: StrandSeed = {
  slug: "pythagoras",
  title: "Pythagoras' Theorem",
  subStrands: [
    {
      slug: "right-angled-triangles",
      title: "Right-Angled Triangles",
      description:
        "Use Pythagoras' theorem to find missing sides of right-angled triangles and apply it to practical and composite-figure problems.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "pythagoras-finding-sides",
          title: "Finding sides with Pythagoras' theorem",
          summary:
            "State Pythagoras' theorem, identify the hypotenuse and find the hypotenuse or a shorter side of a right-angled triangle.",
          lesson: {
            objectives: [
              "State Pythagoras' theorem and identify the hypotenuse",
              "Find the hypotenuse when the two shorter sides are known",
              "Find a shorter side when the hypotenuse and one shorter side are known",
              "Recognise common Pythagorean triples",
            ],
            explanation: [
              "In a right-angled triangle the side opposite the right angle is the hypotenuse; it is always the longest side. Pythagoras' theorem states $c^2=a^2+b^2$, where $c$ is the hypotenuse and $a$ and $b$ are the other two sides. All lengths must be in the same unit before the squares are added or subtracted.",
              "To find the hypotenuse, square the two shorter sides, add the results and take the square root. To find a shorter side, square the hypotenuse, subtract the square of the known shorter side and take the square root. For example, shorter sides of $6$ cm and $8$ cm give $c^2=36+64=100$, so $c=10$ cm.",
              "Some whole-number triples always satisfy the theorem, called Pythagorean triples: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$ and $(7,24,25)$. Their multiples, such as $(6,8,10)$ and $(9,12,15)$, are also right-angled triples. Knowing these triples gives quick exact answers.",
            ],
            keyFacts: [
              {
                title: "Pythagoras' theorem",
                statement: "$c^2=a^2+b^2$, where $c$ is the hypotenuse.",
              },
              {
                title: "Missing hypotenuse",
                statement: "$c=\\sqrt{a^2+b^2}$.",
              },
              {
                title: "Missing shorter side",
                statement: "$a=\\sqrt{c^2-b^2}$.",
              },
            ],
            workedExample: {
              problem:
                "A right-angled triangle has shorter sides $9$ cm and $12$ cm. Find the hypotenuse.",
              steps: [
                "$c^2=9^2+12^2=81+144=225$.",
                "$c=\\sqrt{225}=15$.",
              ],
              answer: "$15$ cm",
            },
            commonMistakes: [
              "Subtracting the squares when the hypotenuse is required — addition is used for the hypotenuse",
              "Adding the squares when a shorter side is required",
              "Forgetting to take the square root at the end",
              "Mixing units, such as centimetres and metres, in one calculation",
            ],
            realLifeLink:
              "Carpenters use the 3-4-5 triangle to check that a corner is square, and surveyors use Pythagoras to find distances that cannot be measured directly, such as across a river.",
            diagrams: [triplesTable],
          },
          principles: [
            {
              kind: "law",
              title: "Pythagoras' theorem",
              statement:
                "In a right-angled triangle, $c^2=a^2+b^2$ where $c$ is the hypotenuse.",
            },
            {
              kind: "definition",
              title: "Hypotenuse",
              statement:
                "The hypotenuse is the longest side, opposite the right angle.",
            },
            {
              kind: "convention",
              title: "Pythagorean triples",
              statement:
                "$(3,4,5)$, $(5,12,13)$, $(8,15,17)$ and $(7,24,25)$ are common integer triples.",
            },
          ],
          questions: [
            q1(
              "m9b-pyt-01",
              "foundation",
              "In a right-angled triangle, the hypotenuse is the side that is:",
              mcq(
                [
                  "opposite the right angle",
                  "adjacent to the right angle",
                  "the shortest side",
                  "equal to the sum of the other two sides",
                ],
                0,
              ),
              "The side opposite the right angle",
              [
                "Compare each option with the definition of the hypotenuse",
                "The hypotenuse is opposite the right angle and is the longest side.",
              ],
            ),
            q1(
              "m9b-pyt-02",
              "foundation",
              "A right-angled triangle has shorter sides $6$ cm and $8$ cm. Find the length of the hypotenuse.",
              num(10, "cm"),
              "$10$ cm",
              [
                "$c^2=6^2+8^2=36+64=100$, so $c=10$ cm.",
                "Add the squares of the two shorter sides, then take the square root.",
              ],
            ),
            q1(
              "m9b-pyt-03",
              "foundation",
              "Which set of side lengths forms a right-angled triangle?",
              mcq(
                [
                  "$3$ cm, $4$ cm, $5$ cm",
                  "$2$ cm, $3$ cm, $4$ cm",
                  "$5$ cm, $6$ cm, $7$ cm",
                  "$4$ cm, $7$ cm, $8$ cm",
                ],
                0,
              ),
              "$3$ cm, $4$ cm, $5$ cm",
              [
                "$3^2+4^2=9+16=25=5^2$.",
                "Check whether the squares of the two smaller sides add to the square of the largest.",
              ],
            ),
            q1(
              "m9b-pyt-04",
              "foundation",
              "Which of the following is a Pythagorean triple?",
              mcq(
                ["$8$, $15$, $17$", "$7$, $8$, $9$", "$10$, $12$, $14$", "$6$, $8$, $11$"],
                0,
              ),
              "$8$, $15$, $17$",
              [
                "$8^2+15^2=64+225=289=17^2$.",
                "In a Pythagorean triple, $a^2+b^2=c^2$ for the two smaller numbers and the largest.",
              ],
            ),
            bq({
              key: "m9b-pyt-05",
              difficulty: "standard",
              prompt:
                "A right-angled triangle has shorter sides $9$ cm and $12$ cm. Find the hypotenuse.",
              answer: num(15, "cm"),
              finalAnswer: "$15$ cm",
              steps: [
                [
                  "$c^2=9^2+12^2=81+144=225$",
                  "Square the two shorter sides and add the results",
                  "M1",
                ],
                [
                  "$c=\\sqrt{225}=15$ cm",
                  "Take the square root of the sum",
                  "A1",
                ],
              ],
            }),
            q1(
              "m9b-pyt-06",
              "standard",
              "The hypotenuse of a right-angled triangle is $10$ cm and one shorter side is $6$ cm. Find the other shorter side.",
              num(8, "cm"),
              "$8$ cm",
              [
                "$a^2=10^2-6^2=100-36=64$, so $a=8$ cm.",
                "Subtract the known shorter side's square from the hypotenuse square, then take the square root.",
              ],
            ),
            q1(
              "m9b-pyt-07",
              "standard",
              "A triangle has sides $6$ cm, $8$ cm and $11$ cm. Is it right-angled?",
              mcq(
                [
                  "Yes, because $6^2+8^2=11^2$",
                  "No, because $6^2+8^2\\neq11^2$",
                  "Yes, because $6+8>11$",
                  "No, because $11$ is the longest side",
                ],
                1,
              ),
              "No, because $6^2+8^2 \\ne 11^2$",
              [
                "$6^2+8^2=36+64=100$, but $11^2=121$.",
                "A triangle is right-angled only when the squares of the two smaller sides add to the square of the largest.",
              ],
            ),
            bq({
              key: "m9b-pyt-08",
              difficulty: "standard",
              prompt:
                "The hypotenuse of a right-angled triangle is $25$ cm and one shorter side is $7$ cm. Find the other shorter side.",
              answer: num(24, "cm"),
              finalAnswer: "$24$ cm",
              steps: [
                [
                  "$a^2=25^2-7^2=625-49=576$",
                  "Subtract the known side's square from the hypotenuse square",
                  "M1",
                ],
                [
                  "$a=\\sqrt{576}=24$ cm",
                  "Take the square root",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m9b-pyt-09",
              difficulty: "advanced",
              prompt:
                "A right-angled triangle has hypotenuse $17$ cm and one shorter side $8$ cm. Find the area of the triangle.",
              answer: num(60, "cm^2"),
              finalAnswer: "$60$ cm$^2$",
              steps: [
                [
                  "Other side $=\\sqrt{17^2-8^2}=\\sqrt{289-64}=\\sqrt{225}=15$ cm",
                  "Find the missing shorter side first",
                  "M1",
                ],
                [
                  "Area $=\\frac12\\times8\\times15=60$ cm$^2$",
                  "Use $A=\\frac12bh$ with the two shorter sides as base and height",
                  "M1",
                ],
                [
                  "$60$ cm$^2$",
                  "State the final area",
                  "A1",
                ],
              ],
            }),
            q1(
              "m9b-pyt-10",
              "advanced",
              "A right-angled triangle has shorter sides $7$ cm and $24$ cm. Find its perimeter.",
              num(56, "cm"),
              "$56$ cm",
              [
                "Hypotenuse $=\\sqrt{7^2+24^2}=\\sqrt{625}=25$ cm; perimeter $=7+24+25=56$ cm.",
                "Find the hypotenuse first, then add all three sides.",
              ],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "pythagoras-in-contexts",
          title: "Pythagoras in practical problems",
          summary:
            "Apply Pythagoras' theorem to ladders, diagonals, displacements, isosceles triangles and rhombi, and use the converse to test for right angles.",
          lesson: {
            objectives: [
              "Use Pythagoras to find a missing side in practical situations",
              "Find the height of an isosceles triangle by splitting it into right-angled triangles",
              "Use the converse of Pythagoras' theorem to test whether a triangle is right-angled",
              "Find side lengths of rectangles and rhombi from their diagonals",
            ],
            explanation: [
              "Many real problems hide a right-angled triangle inside the situation. A ladder against a wall, the diagonal of a rectangle, the two legs of a journey and the height of an isosceles triangle all reduce to $c^2=a^2+b^2$ once the right angle is identified.",
              "An isosceles triangle can be split down its axis of symmetry into two congruent right-angled triangles. If the equal sides are $s$ and half the base is $h$, the height is $\\sqrt{s^2-h^2}$. The diagonals of a rectangle or rhombus bisect each other at right angles, so each side of a rhombus is the hypotenuse of a triangle whose legs are half the diagonals.",
              "The converse of Pythagoras' theorem states that if $a^2+b^2=c^2$ for the three sides of a triangle, then the triangle is right-angled with hypotenuse $c$. This is used to check whether a corner, frame or set of measurements forms a right angle.",
            ],
            keyFacts: [
              {
                title: "Isosceles triangle height",
                statement:
                  "Height $=\\sqrt{s^2-\\left(\\frac{\\text{base}}{2}\\right)^2}$, where $s$ is an equal side.",
              },
              {
                title: "Rhombus side",
                statement:
                  "Side $=\\sqrt{\\left(\\frac{d_1}{2}\\right)^2+\\left(\\frac{d_2}{2}\\right)^2}$ for diagonals $d_1$ and $d_2$.",
              },
              {
                title: "Converse of Pythagoras",
                statement:
                  "If $a^2+b^2=c^2$ for the three sides, the triangle is right-angled.",
              },
            ],
            workedExample: {
              problem:
                "A ladder 13 m long leans against a wall with its foot 5 m from the wall. How high up the wall does it reach?",
              steps: [
                "The wall, ground and ladder form a right-angled triangle with hypotenuse 13 m.",
                "Height $=\\sqrt{13^2-5^2}=\\sqrt{169-25}=\\sqrt{144}=12$ m.",
              ],
              answer: "$12$ m",
            },
            commonMistakes: [
              "Choosing the wrong side as the hypotenuse — the hypotenuse is always opposite the right angle",
              "Using the full base of an isosceles triangle instead of half of it",
              "Forgetting that the diagonals of a rhombus meet at right angles and must be halved",
              "Adding perpendicular distances — perpendicular distances combine by Pythagoras, not by addition",
            ],
            realLifeLink:
              "Builders check square corners with the converse, electricians route cables along the diagonals of rooms, and hikers estimate straight-line distances across fields.",
            diagrams: [contextTable],
          },
          principles: [
            {
              kind: "formula",
              title: "Height of an isosceles triangle",
              statement:
                "$h=\\sqrt{s^2-(b/2)^2}$ where $s$ is an equal side and $b$ is the base.",
            },
            {
              kind: "formula",
              title: "Rhombus side",
              statement:
                "Side $=\\sqrt{(d_1/2)^2+(d_2/2)^2}$ for diagonals $d_1$ and $d_2$.",
            },
            {
              kind: "law",
              title: "Converse of Pythagoras",
              statement: "If $a^2+b^2=c^2$, the triangle is right-angled.",
            },
          ],
          questions: [
            q1(
              "m9b-pxc-01",
              "foundation",
              "A ladder 5 m long has its foot 3 m from a wall. How high up the wall does it reach?",
              num(4, "m"),
              "$4$ m",
              [
                "$h=\\sqrt{5^2-3^2}=\\sqrt{25-9}=\\sqrt{16}=4$ m.",
                "The ladder is the hypotenuse; subtract the ground distance's square, then take the square root.",
              ],
            ),
            q1(
              "m9b-pxc-02",
              "foundation",
              "The diagonal of a rectangle $6$ cm by $8$ cm is:",
              num(10, "cm"),
              "$10$ cm",
              [
                "$d=\\sqrt{6^2+8^2}=\\sqrt{36+64}=\\sqrt{100}=10$ cm.",
                "The diagonal is the hypotenuse of the right-angled triangle formed by the length and width.",
              ],
            ),
            q1(
              "m9b-pxc-03",
              "foundation",
              "A right-angled triangle has shorter sides $7$ cm and $24$ cm. Its hypotenuse is:",
              num(25, "cm"),
              "$25$ cm",
              [
                "$c=\\sqrt{7^2+24^2}=\\sqrt{49+576}=\\sqrt{625}=25$ cm.",
                "Add the squares of the two shorter sides and take the square root.",
              ],
            ),
            q1(
              "m9b-pxc-04",
              "foundation",
              "The hypotenuse of a right-angled triangle is always:",
              mcq(
                [
                  "the longest side",
                  "the shortest side",
                  "the side next to the right angle",
                  "equal to the sum of the other two sides",
                ],
                0,
              ),
              "The longest side",
              [
                "Compare each option with the position of the right angle",
                "The hypotenuse is opposite the right angle and is always the longest side.",
              ],
            ),
            bq({
              key: "m9b-pxc-05",
              difficulty: "standard",
              prompt:
                "A rectangular card has a diagonal of $17$ cm and a width of $8$ cm. Find its length.",
              answer: num(15, "cm"),
              finalAnswer: "$15$ cm",
              steps: [
                [
                  "$\\text{length}^2=17^2-8^2=289-64=225$",
                  "The diagonal is the hypotenuse; subtract the width's square",
                  "M1",
                ],
                [
                  "$\\text{length}=\\sqrt{225}=15$ cm",
                  "Take the square root",
                  "A1",
                ],
              ],
            }),
            q1(
              "m9b-pxc-06",
              "standard",
              "The hypotenuse of a right-angled triangle is $15$ cm and one shorter side is $9$ cm. Find the other shorter side.",
              num(12, "cm"),
              "$12$ cm",
              [
                "$a=\\sqrt{15^2-9^2}=\\sqrt{225-81}=\\sqrt{144}=12$ cm.",
                "Subtract the known side's square from the hypotenuse square, then take the square root.",
              ],
            ),
            bq({
              key: "m9b-pxc-07",
              difficulty: "standard",
              prompt:
                "A triangle has sides $9$ cm, $40$ cm and $41$ cm. Show that it is right-angled.",
              answer: text([
                "right-angled",
                "yes, it is right-angled",
                "9^2+40^2=41^2",
              ]),
              finalAnswer: "Right-angled, since $9^2+40^2=41^2$",
              steps: [
                [
                  "$9^2+40^2=81+1600=1681$ and $41^2=1681$",
                  "Square all three sides and compare",
                  "M1",
                ],
                [
                  "$9^2+40^2=41^2$, so by the converse the triangle is right-angled",
                  "Apply the converse of Pythagoras' theorem",
                  "A1",
                ],
              ],
              notes: [
                "Accept any statement that the two smaller squares sum to the largest square.",
              ],
            }),
            q1(
              "m9b-pxc-08",
              "standard",
              "A hiker walks $6$ km due east and then $8$ km due north. Find her straight-line distance from the starting point.",
              num(10, "km"),
              "$10$ km",
              [
                "East and north are perpendicular, so distance $=\\sqrt{6^2+8^2}=10$ km.",
                "The two legs of the journey form a right-angled triangle.",
              ],
            ),
            bq({
              key: "m9b-pxc-09",
              difficulty: "advanced",
              prompt:
                "The diagonals of a rhombus are $16$ cm and $30$ cm. Find the length of one side of the rhombus.",
              answer: num(17, "cm"),
              finalAnswer: "$17$ cm",
              steps: [
                [
                  "Half-diagonals are $8$ cm and $15$ cm and meet at right angles",
                  "Halve each diagonal and use the right angle at the centre",
                  "M1",
                ],
                [
                  "Side $=\\sqrt{8^2+15^2}=\\sqrt{64+225}=\\sqrt{289}=17$ cm",
                  "Apply Pythagoras' theorem to the two half-diagonals",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m9b-pxc-10",
              difficulty: "advanced",
              prompt:
                "An isosceles triangle has equal sides of $17$ cm and a base of $16$ cm. Find its area.",
              answer: num(120, "cm^2"),
              finalAnswer: "$120$ cm$^2$",
              steps: [
                [
                  "Split the triangle down its axis of symmetry; each half has hypotenuse 17 cm and one leg $8$ cm",
                  "Use the axis of symmetry to halve the base",
                  "M1",
                ],
                [
                  "Height $=\\sqrt{17^2-8^2}=\\sqrt{289-64}=\\sqrt{225}=15$ cm",
                  "Apply Pythagoras' theorem to the half-triangle",
                  "M1",
                ],
                [
                  "Area $=\\frac12\\times16\\times15=120$ cm$^2$",
                  "Use $A=\\frac12bh$ with the full base and the height",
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
