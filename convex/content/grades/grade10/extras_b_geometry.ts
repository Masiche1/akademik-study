import type {
  Answer,
  Difficulty,
  Markscheme,
} from "../../../schema/content.ts";
import type { GradeExtras, QuestionSeed } from "../../types.ts";

type PrincipleTuple = [
  Markscheme["principles"][number]["kind"],
  string,
  string,
];
type StepTuple = [string, string, string];

/** Compact builder for a question seed (shared with the statistics file). */
export function q(
  key: string,
  difficulty: Difficulty,
  marks: number,
  prompt: string,
  answer: Answer,
  principles: PrincipleTuple[],
  steps: StepTuple[],
  finalAnswer: string,
  examinerNotes: string[],
): QuestionSeed {
  return {
    key,
    difficulty,
    marks,
    prompt,
    answer,
    markscheme: {
      principles: principles.map(([kind, title, statement]) => ({
        kind,
        title,
        statement,
      })),
      steps: steps.map(([working, reasoning, m]) => ({
        working,
        reasoning,
        marks: m,
      })),
      finalAnswer,
      examinerNotes,
    },
  };
}

export const geometryExtras: GradeExtras = {
  "measurements-and-geometry": {
    concepts: {
      "similarity-and-enlargement": [
        {
          slug: "area-and-volume-scale-factors",
          title: "Area and volume scale factors",
          summary:
            "Use the linear scale factor $k$ to find how areas change by $k^2$ and volumes by $k^3$.",
          lesson: {
            objectives: [
              "State how area and volume scale factors relate to the linear scale factor",
              "Find unknown areas and volumes of similar figures",
              "Work backwards from an area or volume ratio to a linear ratio",
            ],
            explanation: [
              "When a figure is enlarged by a linear scale factor $k$, every length is multiplied by $k$. Area is a product of two lengths, so it is multiplied by $k\\times k=k^2$. Volume is a product of three lengths, so it is multiplied by $k^3$.",
              "If you are given an area ratio, take the square root to recover the linear ratio; for a volume ratio, take the cube root. For example, areas in the ratio $4:9$ come from lengths in the ratio $2:3$, and then the volumes are in the ratio $8:27$.",
              "Always decide first whether the quantity you are scaling is a length, an area or a volume, and only then choose $k$, $k^2$ or $k^3$.",
            ],
            keyFacts: [
              { title: "Area factor", statement: "Area scale factor $=k^2$." },
              {
                title: "Volume factor",
                statement: "Volume scale factor $=k^3$.",
              },
              {
                title: "Reverse",
                statement:
                  "Linear ratio $=\\sqrt{\\text{area ratio}}=\\sqrt[3]{\\text{volume ratio}}$.",
              },
            ],
            workedExample: {
              problem:
                "Two similar jerrycans have heights 20 cm and 30 cm. The small one holds 8 litres. How much does the large one hold?",
              steps: [
                "Linear scale factor $k=\\frac{30}{20}=1.5$",
                "Volume factor $=1.5^3=3.375$",
                "Capacity $=8\\times3.375=27$ litres",
              ],
              answer: "27 litres",
            },
            commonMistakes: [
              "Multiplying volume by $k$ or $k^2$ instead of $k^3$",
              "Forgetting to take a square root when given an area ratio",
              "Squaring the ratio in the wrong direction",
            ],
            realLifeLink:
              "Packaging designers in Nairobi know that doubling the height of a similar milk carton multiplies the milk it holds by 8, not 2.",
          },
          questions: [
            q(
              "g10xb-asf-1",
              "foundation",
              1,
              "Two similar shapes have a linear scale factor of 3. What is the area scale factor?",
              {
                type: "mcq",
                options: ["$3$", "$6$", "$9$", "$27$"],
                correctIndex: 2,
              },
              [
                [
                  "property",
                  "Area scale factor",
                  "Area scales by the square of the linear scale factor.",
                ],
              ],
              [
                [
                  "$3^2=9$.",
                  "Area involves two lengths, so $k$ is squared.",
                  "B1",
                ],
              ],
              "$9$",
              ["The distractor $27$ is the volume factor."],
            ),
            q(
              "g10xb-asf-2",
              "standard",
              2,
              "Two similar triangles have corresponding sides in the ratio $2:5$. The smaller has area 20 cm². Find the area of the larger triangle.",
              { type: "numeric", value: 125, unit: "cm²" },
              [
                [
                  "property",
                  "Area scale factor",
                  "Area ratio $=k^2$ for linear ratio $k$.",
                ],
              ],
              [
                [
                  "$k=\\frac52$, so area factor $=\\frac{25}{4}$.",
                  "Area scales by $k^2$.",
                  "M1",
                ],
                [
                  "$20\\times\\frac{25}{4}=125$ cm².",
                  "Multiply the original area by the area factor.",
                  "A1",
                ],
              ],
              "$125\\text{ cm}^2$",
              ["Do not multiply by $2.5$ only."],
            ),
            q(
              "g10xb-asf-3",
              "standard",
              2,
              "A model water tank is similar to a real tank, with a length ratio model:real $=1:5$. The model holds 2 litres. What volume does the real tank hold, in litres?",
              { type: "numeric", value: 250, unit: "litres" },
              [["property", "Volume scale factor", "Volume scales by $k^3$."]],
              [
                [
                  "Volume factor $=5^3=125$.",
                  "Volume is three-dimensional so cube the linear factor.",
                  "M1",
                ],
                [
                  "$2\\times125=250$ litres.",
                  "Multiply the model volume by the volume factor.",
                  "A1",
                ],
              ],
              "$250\\text{ litres}$",
              ["Cubing, not squaring, is required."],
            ),
            q(
              "g10xb-asf-4",
              "advanced",
              3,
              "Two similar bottles have label areas of 36 cm² and 81 cm². The smaller bottle holds 400 ml. Find the capacity of the larger bottle in ml.",
              { type: "numeric", value: 1350, unit: "ml" },
              [
                [
                  "property",
                  "Reverse scaling",
                  "Linear ratio is the square root of the area ratio; volume ratio is its cube.",
                ],
              ],
              [
                [
                  "Linear ratio $=\\sqrt{36}:\\sqrt{81}=6:9=2:3$.",
                  "Square root of the area ratio gives lengths.",
                  "M1",
                ],
                [
                  "Volume factor $=\\left(\\frac32\\right)^3=\\frac{27}{8}$.",
                  "Cube the linear factor for volume.",
                  "M1",
                ],
                [
                  "$400\\times\\frac{27}{8}=1350$ ml.",
                  "Apply the volume factor.",
                  "A1",
                ],
              ],
              "$1350\\text{ ml}$",
              ["Many candidates cube the area ratio directly."],
            ),
          ],
        },
      ],
      "reflection-and-congruence": [
        {
          slug: "congruence-tests",
          title: "Tests for congruent triangles",
          summary:
            "Use SSS, SAS, ASA and RHS to prove that two triangles are congruent and deduce missing measures.",
          lesson: {
            objectives: [
              "State the four congruence tests",
              "Choose the correct test for given information",
              "Use congruence to deduce equal sides and angles",
            ],
            explanation: [
              "Two triangles are congruent when one fits exactly on the other. You do not need all six measurements to prove it; certain minimum sets are enough. These are SSS (three sides), SAS (two sides and the included angle), ASA (two angles and a corresponding side) and RHS (right angle, hypotenuse and one other side).",
              "In SAS the angle must lie between the two given sides. Two sides and a non-included angle does not guarantee congruence, because two different triangles can be built. Three equal angles (AAA) give similar triangles, not necessarily congruent ones, since size may differ.",
              "Once triangles are proved congruent, all remaining corresponding sides and angles are equal. Name the vertices in matching order so the correspondence is clear.",
            ],
            keyFacts: [
              {
                title: "Tests",
                statement: "SSS, SAS, ASA and RHS prove congruence.",
              },
              {
                title: "Included angle",
                statement:
                  "In SAS the equal angle lies between the two equal sides.",
              },
              {
                title: "AAA",
                statement: "AAA proves similarity only, not congruence.",
              },
            ],
            workedExample: {
              problem:
                "Triangle ABC has AB = 6 cm, BC = 8 cm, angle B = 50°. Triangle PQR has PQ = 6 cm, QR = 8 cm, angle Q = 50°. Are they congruent?",
              steps: [
                "AB = PQ and BC = QR",
                "Angle B = angle Q and lies between the equal sides",
                "Two sides and the included angle: SAS",
              ],
              answer: "Congruent (SAS)",
            },
            commonMistakes: [
              "Using SAS with a non-included angle",
              "Treating AAA as a congruence test",
              "Matching vertices in the wrong order",
            ],
            realLifeLink:
              "Carpenters cutting identical roof trusses rely on equal sides and angles so every truss fits exactly.",
          },
          questions: [
            q(
              "g10xb-ct-1",
              "foundation",
              1,
              "Two triangles have all three pairs of corresponding sides equal. Which congruence test applies?",
              {
                type: "mcq",
                options: ["RHS", "SSS", "ASA", "AAA"],
                correctIndex: 1,
              },
              [
                [
                  "definition",
                  "SSS",
                  "If three sides of one triangle equal three sides of another, the triangles are congruent.",
                ],
              ],
              [
                [
                  "Three pairs of equal sides is SSS.",
                  "The test is named by the equal parts given.",
                  "B1",
                ],
              ],
              "SSS",
              ["AAA is never a congruence test."],
            ),
            q(
              "g10xb-ct-2",
              "standard",
              2,
              "In triangles ABC and PQR, AB = PQ = 5 cm, BC = QR = 7 cm and angle B = angle Q = 40°. State the congruence test.",
              {
                type: "text",
                accepted: ["SAS", "sas", "side angle side", "side-angle-side"],
              },
              [
                [
                  "property",
                  "SAS",
                  "Two sides and the included angle equal gives congruence.",
                ],
              ],
              [
                [
                  "The angles at B and Q lie between the equal sides.",
                  "The equal angle is included, so SAS is valid.",
                  "M1",
                ],
                ["Test: SAS.", "Conclusion from the named test.", "A1"],
              ],
              "SAS",
              ["Check the angle is between the sides."],
            ),
            q(
              "g10xb-ct-3",
              "standard",
              2,
              "Two right-angled triangles each have hypotenuse 13 cm and one other side 5 cm. Which test proves they are congruent?",
              {
                type: "mcq",
                options: ["AAA", "SAS", "ASA", "RHS"],
                correctIndex: 3,
              },
              [
                [
                  "property",
                  "RHS",
                  "Right angle, equal hypotenuses and one equal side give congruence.",
                ],
              ],
              [
                [
                  "Both have a right angle and equal hypotenuses.",
                  "These are the R and H of RHS.",
                  "M1",
                ],
                [
                  "The extra equal side completes RHS.",
                  "Third condition satisfied.",
                  "A1",
                ],
              ],
              "RHS",
              ["The right angle is not between the two sides."],
            ),
            q(
              "g10xb-ct-4",
              "advanced",
              3,
              "Triangles ABC and PQR have angle A = angle P = 50°, angle B = angle Q = 60° and AB = PQ = 8 cm. Find angle R in degrees.",
              { type: "numeric", value: 70, unit: "degrees" },
              [
                [
                  "property",
                  "Angle sum",
                  "Angles in a triangle add to $180^\\circ$.",
                ],
                [
                  "property",
                  "ASA",
                  "Two angles and the included side equal gives congruence.",
                ],
              ],
              [
                [
                  "Angle C $=180^\\circ-50^\\circ-60^\\circ=70^\\circ$.",
                  "Angle sum of triangle ABC.",
                  "M1",
                ],
                [
                  "Triangles are congruent by ASA (AB = PQ lies between the equal angles).",
                  "Justifies corresponding parts being equal.",
                  "M1",
                ],
                [
                  "Angle R = angle C $=70^\\circ$.",
                  "Corresponding angles of congruent triangles are equal.",
                  "A1",
                ],
              ],
              "$70^\\circ$",
              ["Give the reason for congruence, not only the number."],
            ),
          ],
        },
      ],
      rotation: [
        {
          slug: "centre-and-angle-of-rotation",
          title: "Finding the centre and angle of rotation",
          summary:
            "Determine the angle, direction and centre of a rotation from coordinates of points and images.",
          lesson: {
            objectives: [
              "Identify the angle and direction from a point and its image about the origin",
              "Find the centre of a half turn using midpoints",
              "Reverse a rotation to find an object point",
            ],
            explanation: [
              "For rotation about the origin, key mappings are: $90^\\circ$ anticlockwise $(x,y)\\to(-y,x)$, $90^\\circ$ clockwise $(x,y)\\to(y,-x)$ and $180^\\circ$ $(x,y)\\to(-x,-y)$. Compare a point with its image to see which mapping fits.",
              "In a half turn, the centre is the midpoint of any point and its image, because the point travels along a semicircle to the opposite side of the centre. Use $\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$.",
              "To find the object from an image, apply the same rule as an equation, or rotate the image back through the same angle in the opposite direction.",
            ],
            keyFacts: [
              {
                title: "90° anticlockwise",
                statement: "$(x,y)\\to(-y,x)$ about the origin.",
              },
              {
                title: "90° clockwise",
                statement: "$(x,y)\\to(y,-x)$ about the origin.",
              },
              {
                title: "Half turn centre",
                statement:
                  "The centre is the midpoint of a point and its image.",
              },
            ],
            workedExample: {
              problem:
                "A rotation of $90^\\circ$ anticlockwise about the origin maps $A(2,5)$. Find $A'$.",
              steps: ["Use $(x,y)\\to(-y,x)$", "$(2,5)\\to(-5,2)$"],
              answer: "$A'(-5,2)$",
            },
            commonMistakes: [
              "Mixing up clockwise and anticlockwise mappings",
              "Using the midpoint for quarter turns",
              "Changing only one coordinate sign for a half turn",
            ],
            realLifeLink:
              "Windmills and wheel spokes rotate about a fixed centre; describing the turn needs the centre, angle and direction.",
          },
          questions: [
            q(
              "g10xb-car-1",
              "foundation",
              1,
              "Point $P(2,0)$ is mapped to $P'(0,2)$ by a rotation about the origin. Describe the rotation.",
              {
                type: "mcq",
                options: [
                  "$90^\\circ$ anticlockwise",
                  "$90^\\circ$ clockwise",
                  "$180^\\circ$",
                  "$270^\\circ$ anticlockwise",
                ],
                correctIndex: 0,
              },
              [
                [
                  "convention",
                  "Anticlockwise mapping",
                  "$90^\\circ$ anticlockwise: $(x,y)\\to(-y,x)$.",
                ],
              ],
              [
                [
                  "$(2,0)\\to(0,2)$ matches $(-y,x)$.",
                  "Compare coordinates with the rule.",
                  "B1",
                ],
              ],
              "$90^\\circ$ anticlockwise",
              ["Plot the points if unsure."],
            ),
            q(
              "g10xb-car-2",
              "standard",
              2,
              "A rotation about the origin maps $A(3,1)$ to $A'(-3,-1)$. Find the angle of rotation in degrees.",
              {
                type: "text",
                accepted: [
                  "180",
                  "180°",
                  "180 degrees",
                  "half turn",
                  "half-turn",
                ],
              },
              [
                [
                  "convention",
                  "Half turn",
                  "$180^\\circ$ about the origin: $(x,y)\\to(-x,-y)$.",
                ],
              ],
              [
                [
                  "Both coordinates change sign.",
                  "This is the pattern of a half turn.",
                  "M1",
                ],
                ["Angle $=180^\\circ$.", "Conclusion.", "A1"],
              ],
              "$180^\\circ$",
              ["Direction is not needed for a half turn."],
            ),
            q(
              "g10xb-car-3",
              "standard",
              2,
              "A half turn maps $(1,2)$ onto $(5,6)$. Find the coordinates of the centre of rotation.",
              { type: "text", accepted: ["(3,4)", "3,4", "(3, 4)"] },
              [
                [
                  "property",
                  "Half turn centre",
                  "The centre lies at the midpoint of a point and its image.",
                ],
              ],
              [
                [
                  "$\\left(\\frac{1+5}{2},\\frac{2+6}{2}\\right)$.",
                  "Midpoint formula.",
                  "M1",
                ],
                ["$(3,4)$.", "Evaluate.", "A1"],
              ],
              "$(3,4)$",
              ["Only works for $180^\\circ$."],
            ),
            q(
              "g10xb-car-4",
              "advanced",
              3,
              "A rotation of $90^\\circ$ clockwise about the origin maps $P(a,b)$ to $P'(4,-3)$. Find the coordinates of $P$.",
              { type: "text", accepted: ["(3,4)", "3,4", "(3, 4)"] },
              [
                [
                  "convention",
                  "Clockwise mapping",
                  "$90^\\circ$ clockwise: $(x,y)\\to(y,-x)$.",
                ],
              ],
              [
                [
                  "$(a,b)\\to(b,-a)$.",
                  "Apply the clockwise rule to the unknown point.",
                  "M1",
                ],
                [
                  "$b=4$ and $-a=-3$.",
                  "Equate coordinates of the image.",
                  "M1",
                ],
                ["$P=(3,4)$.", "Solve.", "A1"],
              ],
              "$(3,4)$",
              ["Check: $(3,4)\\to(4,-3)$."],
            ),
          ],
        },
      ],
      "angle-properties-of-a-circle": [
        {
          slug: "cyclic-quadrilaterals-and-tangents",
          title: "Cyclic quadrilaterals and tangents",
          summary:
            "Apply opposite-angle and tangent properties to find angles and lengths.",
          lesson: {
            objectives: [
              "State the opposite-angle property of cyclic quadrilaterals",
              "Use the radius-tangent right angle",
              "Find tangent lengths using Pythagoras",
            ],
            explanation: [
              "A cyclic quadrilateral has all four vertices on a circle. Its opposite angles add up to $180^\\circ$, and its exterior angle equals the interior opposite angle. These follow from the angle at the centre being twice the angle at the circumference.",
              "A tangent touches the circle at one point and is perpendicular to the radius at that point. Two tangents drawn from an external point are equal in length.",
              "To find a tangent length from a point at distance $d$ from the centre, form a right-angled triangle with radius $r$ and tangent $t$: $t^2=d^2-r^2$.",
            ],
            keyFacts: [
              {
                title: "Cyclic quadrilateral",
                statement: "Opposite angles sum to $180^\\circ$.",
              },
              {
                title: "Tangent-radius",
                statement:
                  "A tangent is perpendicular to the radius at the point of contact.",
              },
              {
                title: "Equal tangents",
                statement: "Tangents from one external point are equal.",
              },
            ],
            workedExample: {
              problem:
                "In cyclic quadrilateral ABCD, angle B = 98°. Find angle D.",
              steps: [
                "B and D are opposite angles",
                "$D=180^\\circ-98^\\circ=82^\\circ$",
              ],
              answer: "$82^\\circ$",
            },
            commonMistakes: [
              "Adding adjacent angles to $180^\\circ$",
              "Forgetting the right angle at the point of contact",
              "Using $t=d-r$ instead of Pythagoras",
            ],
            realLifeLink:
              "A belt over a pulley leaves the wheel along tangents, so engineers use tangent lengths to size the belt.",
          },
          questions: [
            q(
              "g10xb-cqt-1",
              "foundation",
              1,
              "What is the sum of opposite angles of a cyclic quadrilateral?",
              {
                type: "mcq",
                options: [
                  "$90^\\circ$",
                  "$360^\\circ$",
                  "$180^\\circ$",
                  "$270^\\circ$",
                ],
                correctIndex: 2,
              },
              [
                [
                  "property",
                  "Cyclic quadrilateral",
                  "Opposite angles are supplementary.",
                ],
              ],
              [
                [
                  "Opposite angles sum to $180^\\circ$.",
                  "Standard circle theorem.",
                  "B1",
                ],
              ],
              "$180^\\circ$",
              ["$360^\\circ$ is the sum of all four angles."],
            ),
            q(
              "g10xb-cqt-2",
              "standard",
              2,
              "ABCD is a cyclic quadrilateral with angle A $=105^\\circ$. Find angle C in degrees.",
              { type: "numeric", value: 75, unit: "degrees" },
              [
                [
                  "property",
                  "Cyclic quadrilateral",
                  "Opposite angles sum to $180^\\circ$.",
                ],
              ],
              [
                ["A and C are opposite.", "Identify the pair.", "M1"],
                [
                  "$C=180^\\circ-105^\\circ=75^\\circ$.",
                  "Supplementary angles.",
                  "A1",
                ],
              ],
              "$75^\\circ$",
              ["State the theorem as a reason."],
            ),
            q(
              "g10xb-cqt-3",
              "standard",
              2,
              "A point T is 13 cm from the centre of a circle of radius 5 cm. Find the length of the tangent from T to the circle.",
              { type: "numeric", value: 12, unit: "cm" },
              [
                [
                  "property",
                  "Tangent-radius",
                  "The radius meets the tangent at $90^\\circ$.",
                ],
                [
                  "law",
                  "Pythagoras",
                  "$t^2=d^2-r^2$ in a right-angled triangle.",
                ],
              ],
              [
                [
                  "$t^2=13^2-5^2=144$.",
                  "Right angle at the point of contact allows Pythagoras.",
                  "M1",
                ],
                ["$t=12$ cm.", "Square root.", "A1"],
              ],
              "$12\\text{ cm}$",
              ["13 is the hypotenuse."],
            ),
            q(
              "g10xb-cqt-4",
              "advanced",
              3,
              "In cyclic quadrilateral ABCD, angle BAD $=(3x+10)^\\circ$ and angle BCD $=(2x+20)^\\circ$. Find angle BAD in degrees.",
              { type: "numeric", value: 100, unit: "degrees" },
              [
                [
                  "property",
                  "Cyclic quadrilateral",
                  "Opposite angles sum to $180^\\circ$.",
                ],
              ],
              [
                ["$3x+10+2x+20=180$.", "A and C are opposite angles.", "M1"],
                ["$5x=150$, so $x=30$.", "Solve the equation.", "M1"],
                ["$BAD=3(30)+10=100^\\circ$.", "Substitute back.", "A1"],
              ],
              "$100^\\circ$",
              ["Check: $BCD=80^\\circ$ and $100+80=180$."],
            ),
          ],
        },
      ],
      trigonometry: [
        {
          slug: "exact-ratios-and-elevation-depression",
          title: "Exact ratios and angles of elevation and depression",
          summary:
            "Use exact trigonometric values for $30^\\circ$, $45^\\circ$, $60^\\circ$ in height and distance problems.",
          lesson: {
            objectives: [
              "Recall exact sine, cosine and tangent of $30^\\circ$, $45^\\circ$ and $60^\\circ$",
              "Interpret angles of elevation and depression",
              "Solve height and distance problems",
            ],
            explanation: [
              "Exact values come from an equilateral triangle of side 2 (giving $30^\\circ$ and $60^\\circ$) and a right isosceles triangle (giving $45^\\circ$). $\\sin30^\\circ=\\frac12$, $\\cos30^\\circ=\\frac{\\sqrt3}{2}$, $\\tan30^\\circ=\\frac{1}{\\sqrt3}$; $\\sin45^\\circ=\\cos45^\\circ=\\frac{\\sqrt2}{2}$, $\\tan45^\\circ=1$; $\\sin60^\\circ=\\frac{\\sqrt3}{2}$, $\\cos60^\\circ=\\frac12$, $\\tan60^\\circ=\\sqrt3$.",
              "An angle of elevation is measured upwards from the horizontal to a line of sight. An angle of depression is measured downwards from the horizontal. The angle of depression from a high point equals the angle of elevation from the low point, since they are alternate angles.",
              "Draw a right-angled triangle, label the horizontal and vertical sides, then choose sine, cosine or tangent to match the known and unknown sides.",
            ],
            keyFacts: [
              {
                title: "30° and 60°",
                statement:
                  "$\\sin30^\\circ=\\cos60^\\circ=\\frac12$ and $\\sin60^\\circ=\\cos30^\\circ=\\frac{\\sqrt3}{2}$.",
              },
              { title: "45°", statement: "$\\tan45^\\circ=1$." },
              {
                title: "Depression",
                statement:
                  "Angle of depression is measured below the horizontal.",
              },
            ],
            workedExample: {
              problem:
                "From a point 30 m from the base of a tower the angle of elevation of the top is $60^\\circ$. Leave the height in surd form.",
              steps: ["$\\tan60^\\circ=\\frac{h}{30}$", "$h=30\\sqrt3$"],
              answer: "$30\\sqrt3$ m",
            },
            commonMistakes: [
              "Measuring depression from the vertical",
              "Mixing up $\\sin30^\\circ$ and $\\cos30^\\circ$",
              "Using a calculator in degree/radian error",
            ],
            realLifeLink:
              "Surveyors and Kenya Wildlife Service rangers estimate cliff and tree heights from a measured angle and distance.",
          },
          questions: [
            q(
              "g10xb-eed-1",
              "foundation",
              1,
              "What is the exact value of $\\sin30^\\circ$?",
              {
                type: "mcq",
                options: [
                  "$\\frac{\\sqrt3}{2}$",
                  "$\\frac{\\sqrt2}{2}$",
                  "$1$",
                  "$\\frac12$",
                ],
                correctIndex: 3,
              },
              [["property", "Exact value", "$\\sin30^\\circ=\\frac12$."]],
              [
                [
                  "$\\sin30^\\circ=\\frac12$.",
                  "Recall from the equilateral triangle.",
                  "B1",
                ],
              ],
              "$\\frac12$",
              ["$\\frac{\\sqrt3}{2}$ is $\\sin60^\\circ$."],
            ),
            q(
              "g10xb-eed-2",
              "standard",
              2,
              "Evaluate $\\sin60^\\circ\\times\\cos30^\\circ$ and give the answer as a decimal.",
              { type: "numeric", value: 0.75, tolerance: 0.001 },
              [
                [
                  "property",
                  "Exact values",
                  "$\\sin60^\\circ=\\cos30^\\circ=\\frac{\\sqrt3}{2}$.",
                ],
              ],
              [
                [
                  "$\\frac{\\sqrt3}{2}\\times\\frac{\\sqrt3}{2}$.",
                  "Substitute exact values.",
                  "M1",
                ],
                ["$\\frac34=0.75$.", "$\\sqrt3\\times\\sqrt3=3$.", "A1"],
              ],
              "$0.75$",
              ["Do not round $\\sqrt3$ early."],
            ),
            q(
              "g10xb-eed-3",
              "standard",
              2,
              "From a point 20 m from the foot of a tree on level ground, the angle of elevation of the top is $45^\\circ$. Find the height of the tree.",
              { type: "numeric", value: 20, unit: "m" },
              [
                [
                  "formula",
                  "Tangent ratio",
                  "$\\tan\\theta=\\frac{\\text{opposite}}{\\text{adjacent}}$.",
                ],
              ],
              [
                [
                  "$\\tan45^\\circ=\\frac{h}{20}$.",
                  "Height is opposite, distance adjacent.",
                  "M1",
                ],
                ["$h=20\\times1=20$ m.", "$\\tan45^\\circ=1$.", "A1"],
              ],
              "$20\\text{ m}$",
              ["Ignore eye height unless stated."],
            ),
            q(
              "g10xb-eed-4",
              "advanced",
              3,
              "From the top of a 60 m cliff, the angle of depression of a boat is $30^\\circ$. Find the horizontal distance of the boat from the foot of the cliff, to 2 decimal places.",
              { type: "numeric", value: 103.92, tolerance: 0.05, unit: "m" },
              [
                [
                  "property",
                  "Alternate angles",
                  "Angle of depression equals the angle of elevation from the boat.",
                ],
                [
                  "formula",
                  "Tangent ratio",
                  "$\\tan\\theta=\\frac{\\text{opposite}}{\\text{adjacent}}$.",
                ],
              ],
              [
                [
                  "Angle at the boat $=30^\\circ$.",
                  "Alternate angles with the horizontal.",
                  "M1",
                ],
                [
                  "$\\tan30^\\circ=\\frac{60}{d}$, so $d=\\frac{60}{\\tan30^\\circ}=60\\sqrt3$.",
                  "Cliff height is opposite, distance adjacent.",
                  "M1",
                ],
                ["$d\\approx103.92$ m.", "Evaluate $60\\times1.7321$.", "A1"],
              ],
              "$103.92\\text{ m}$",
              [
                "Multiplying by $\\tan30^\\circ$ instead of dividing is common.",
              ],
            ),
          ],
        },
      ],
      "area-of-polygons": [
        {
          slug: "area-of-triangle-sine-rule",
          title: "Area of a triangle using sine",
          summary:
            "Find the area of a triangle from two sides and the included angle using $\\frac12ab\\sin C$.",
          lesson: {
            objectives: [
              "State and derive the formula $\\frac12ab\\sin C$",
              "Find areas when no perpendicular height is given",
              "Find an unknown angle from a given area",
            ],
            explanation: [
              "The usual area is $\\frac12\\times\\text{base}\\times\\text{height}$. If two sides $a$ and $b$ and the angle $C$ between them are known, the height on side $a$ is $b\\sin C$. Substituting gives area $=\\frac12ab\\sin C$.",
              "The angle must be the one included between the two sides used. For a parallelogram, two congruent triangles share the diagonal, so area is $ab\\sin C$.",
              "When the area is given, rearrange to $\\sin C=\\frac{2\\times\\text{Area}}{ab}$ and use inverse sine, noting the acute angle for now.",
            ],
            keyFacts: [
              { title: "Triangle", statement: "Area $=\\frac12ab\\sin C$." },
              { title: "Parallelogram", statement: "Area $=ab\\sin C$." },
              {
                title: "Included angle",
                statement: "$C$ lies between sides $a$ and $b$.",
              },
            ],
            workedExample: {
              problem:
                "Find the area of a triangle with sides 6 cm and 10 cm enclosing $30^\\circ$.",
              steps: [
                "Area $=\\frac12\\times6\\times10\\times\\sin30^\\circ$",
                "$=30\\times0.5=15$",
              ],
              answer: "$15\\text{ cm}^2$",
            },
            commonMistakes: [
              "Using a non-included angle",
              "Forgetting the $\\frac12$",
              "Calculator in the wrong angle mode",
            ],
            realLifeLink:
              "Land surveyors in Kenya find the area of triangular plots from two measured boundaries and the angle between them.",
          },
          questions: [
            q(
              "g10xb-ats-1",
              "foundation",
              1,
              "Which formula gives the area of a triangle with sides $a$, $b$ and included angle $C$?",
              {
                type: "mcq",
                options: [
                  "$ab\\sin C$",
                  "$\\frac12ab\\cos C$",
                  "$\\frac12ab\\sin C$",
                  "$\\frac12a\\sin C$",
                ],
                correctIndex: 2,
              },
              [["formula", "Sine area formula", "Area $=\\frac12ab\\sin C$."]],
              [
                [
                  "Area $=\\frac12ab\\sin C$.",
                  "Height $=b\\sin C$ in $\\frac12\\times a\\times h$.",
                  "B1",
                ],
              ],
              "$\\frac12ab\\sin C$",
              ["$ab\\sin C$ is a parallelogram."],
            ),
            q(
              "g10xb-ats-2",
              "standard",
              2,
              "Find the area of a triangle with sides 8 cm and 10 cm enclosing an angle of $30^\\circ$.",
              { type: "numeric", value: 20, unit: "cm²" },
              [["formula", "Sine area formula", "Area $=\\frac12ab\\sin C$."]],
              [
                [
                  "$\\frac12\\times8\\times10\\times\\sin30^\\circ$.",
                  "Substitute.",
                  "M1",
                ],
                ["$40\\times0.5=20$ cm².", "Evaluate.", "A1"],
              ],
              "$20\\text{ cm}^2$",
              ["Give units squared."],
            ),
            q(
              "g10xb-ats-3",
              "standard",
              2,
              "A triangle has sides 12 cm and 9 cm with an acute included angle, and area 27 cm². Find the angle in degrees.",
              { type: "numeric", value: 30, unit: "degrees", tolerance: 0.1 },
              [["formula", "Sine area formula", "Area $=\\frac12ab\\sin C$."]],
              [
                [
                  "$27=\\frac12\\times12\\times9\\sin C$, so $\\sin C=0.5$.",
                  "Rearrange the formula.",
                  "M1",
                ],
                ["$C=30^\\circ$.", "Inverse sine.", "A1"],
              ],
              "$30^\\circ$",
              ["$\\frac12\\times12\\times9=54$."],
            ),
            q(
              "g10xb-ats-4",
              "advanced",
              3,
              "A parallelogram has adjacent sides 9 cm and 6 cm with an angle of $60^\\circ$ between them. Find its area to 2 decimal places.",
              { type: "numeric", value: 46.77, tolerance: 0.05, unit: "cm²" },
              [
                [
                  "property",
                  "Diagonal",
                  "A diagonal splits a parallelogram into two congruent triangles.",
                ],
                [
                  "formula",
                  "Sine area formula",
                  "Triangle area $=\\frac12ab\\sin C$.",
                ],
              ],
              [
                [
                  "Triangle area $=\\frac12\\times9\\times6\\times\\sin60^\\circ$.",
                  "Use one half of the parallelogram.",
                  "M1",
                ],
                [
                  "Parallelogram $=9\\times6\\times\\sin60^\\circ=54\\times\\frac{\\sqrt3}{2}$.",
                  "Double the triangle.",
                  "M1",
                ],
                ["$=46.77$ cm².", "Evaluate.", "A1"],
              ],
              "$46.77\\text{ cm}^2$",
              ["Leaving out the doubling gives half."],
            ),
          ],
        },
      ],
      "area-of-part-of-a-circle": [
        {
          slug: "arc-length-and-segment-area",
          title: "Arc length and area of a segment",
          summary:
            "Calculate arc length and the area of a circle segment as sector minus triangle.",
          lesson: {
            objectives: [
              "Calculate arc length from the central angle",
              "Find the area of a segment",
              "Find the perimeter of a segment",
            ],
            explanation: [
              "An arc is a fraction $\\frac{\\theta}{360}$ of the circumference, so arc length $=\\frac{\\theta}{360}\\times2\\pi r$. The same fraction of the area gives the sector area $\\frac{\\theta}{360}\\pi r^2$.",
              "A segment is the region between a chord and its arc. Its area is the sector area minus the area of the triangle formed by the two radii and the chord, where the triangle area is $\\frac12r^2\\sin\\theta$.",
              "The perimeter of a segment is the arc length plus the chord length. For $\\theta=60^\\circ$ the triangle is equilateral, so the chord equals the radius.",
            ],
            keyFacts: [
              {
                title: "Arc",
                statement: "Arc length $=\\frac{\\theta}{360}\\times2\\pi r$.",
              },
              {
                title: "Segment",
                statement:
                  "Area $=$ sector $-$ triangle $=\\frac{\\theta}{360}\\pi r^2-\\frac12r^2\\sin\\theta$.",
              },
              {
                title: "Segment perimeter",
                statement: "Arc length $+$ chord.",
              },
            ],
            workedExample: {
              problem:
                "Find the arc length for $r=6$ cm and $\\theta=120^\\circ$ (leave in terms of $\\pi$).",
              steps: [
                "$\\frac{120}{360}\\times2\\pi\\times6$",
                "$=\\frac13\\times12\\pi=4\\pi$",
              ],
              answer: "$4\\pi$ cm",
            },
            commonMistakes: [
              "Using $\\pi r^2$ for arc length",
              "Forgetting to subtract the triangle",
              "Omitting the chord in perimeter",
            ],
            realLifeLink:
              "Designers of arched windows and curved flower beds use segment areas to cut glass and estimate soil.",
          },
          questions: [
            q(
              "g10xb-asa-1",
              "foundation",
              1,
              "Find the arc length of a sector with radius 7 cm and angle $90^\\circ$. Use $\\pi=\\frac{22}{7}$.",
              { type: "numeric", value: 11, unit: "cm" },
              [
                [
                  "formula",
                  "Arc length",
                  "$\\frac{\\theta}{360}\\times2\\pi r$.",
                ],
              ],
              [
                [
                  "$\\frac{90}{360}\\times2\\times\\frac{22}{7}\\times7=11$ cm.",
                  "A quarter of the circumference $44$.",
                  "B1",
                ],
              ],
              "$11\\text{ cm}$",
              ["Quarter circle."],
            ),
            q(
              "g10xb-asa-2",
              "standard",
              2,
              "Find the arc length of a sector of radius 21 cm and angle $60^\\circ$. Use $\\pi=\\frac{22}{7}$.",
              { type: "numeric", value: 22, unit: "cm" },
              [
                [
                  "formula",
                  "Arc length",
                  "$\\frac{\\theta}{360}\\times2\\pi r$.",
                ],
              ],
              [
                [
                  "$\\frac{60}{360}\\times2\\times\\frac{22}{7}\\times21$.",
                  "Substitute.",
                  "M1",
                ],
                ["$=\\frac16\\times132=22$ cm.", "Evaluate.", "A1"],
              ],
              "$22\\text{ cm}$",
              ["Circumference is 132 cm."],
            ),
            q(
              "g10xb-asa-3",
              "standard",
              2,
              "A chord subtends $60^\\circ$ at the centre of a circle of radius 10 cm. Find the area of the minor segment to 2 decimal places.",
              { type: "numeric", value: 9.06, tolerance: 0.05, unit: "cm²" },
              [["formula", "Segment area", "Sector area minus triangle area."]],
              [
                [
                  "Sector $=\\frac{60}{360}\\pi(10)^2=52.36$; triangle $=\\frac12(10)^2\\sin60^\\circ=43.30$.",
                  "Both parts of the formula.",
                  "M1",
                ],
                ["$52.36-43.30=9.06$ cm².", "Subtract.", "A1"],
              ],
              "$9.06\\text{ cm}^2$",
              ["Avoid early rounding."],
            ),
            q(
              "g10xb-asa-4",
              "advanced",
              3,
              "A chord subtends $60^\\circ$ at the centre of a circle of radius 10 cm. Find the perimeter of the minor segment to 2 decimal places.",
              { type: "numeric", value: 20.47, tolerance: 0.02, unit: "cm" },
              [
                [
                  "formula",
                  "Arc length",
                  "$\\frac{\\theta}{360}\\times2\\pi r$.",
                ],
                [
                  "property",
                  "Equilateral triangle",
                  "Two radii with $60^\\circ$ between them form an equilateral triangle.",
                ],
              ],
              [
                [
                  "Arc $=\\frac{60}{360}\\times2\\pi\\times10=10.47$ cm.",
                  "Fraction of the circumference.",
                  "M1",
                ],
                [
                  "Chord $=10$ cm.",
                  "Triangle is isosceles with a $60^\\circ$ apex, so equilateral.",
                  "M1",
                ],
                ["Perimeter $=10.47+10=20.47$ cm.", "Arc plus chord.", "A1"],
              ],
              "$20.47\\text{ cm}$",
              ["Candidates often omit the chord."],
            ),
          ],
        },
      ],
      "linear-motion": [
        {
          slug: "velocity-time-graphs-and-acceleration",
          title: "Velocity-time graphs and acceleration",
          summary:
            "Find acceleration from gradient and distance from area under a velocity-time graph.",
          lesson: {
            objectives: [
              "Define acceleration and retardation",
              "Find acceleration as the gradient of a velocity-time graph",
              "Find distance as the area under the graph",
            ],
            explanation: [
              "Acceleration is the rate of change of velocity: $a=\\frac{v-u}{t}$. On a velocity-time graph this is the gradient. A positive gradient means speeding up; a negative gradient means slowing down (retardation); a horizontal line means constant velocity.",
              "Distance travelled is the area between the graph and the time axis. Split the region into triangles, rectangles and trapeziums, and add their areas.",
              "Check units: velocity in m/s and time in s give acceleration in m/s² and distance in m.",
            ],
            keyFacts: [
              {
                title: "Acceleration",
                statement:
                  "$a=\\frac{\\text{change in velocity}}{\\text{time}}$ = gradient.",
              },
              {
                title: "Distance",
                statement: "Distance = area under the velocity-time graph.",
              },
              {
                title: "Horizontal line",
                statement: "Constant velocity, zero acceleration.",
              },
            ],
            workedExample: {
              problem:
                "A bus speeds up from rest to 15 m/s in 5 s. Find its acceleration.",
              steps: ["$a=\\frac{15-0}{5}$", "$=3$"],
              answer: "$3\\text{ m/s}^2$",
            },
            commonMistakes: [
              "Using the height of the graph as acceleration",
              "Forgetting the $\\frac12$ for triangles",
              "Mixing km/h and m/s",
            ],
            realLifeLink:
              "Matatu and train speed records are analysed with velocity-time graphs to study braking and acceleration.",
          },
          questions: [
            q(
              "g10xb-vtg-1",
              "foundation",
              1,
              "On a velocity-time graph, the gradient represents:",
              {
                type: "mcq",
                options: ["Distance", "Acceleration", "Speed", "Time"],
                correctIndex: 1,
              },
              [
                [
                  "definition",
                  "Acceleration",
                  "Rate of change of velocity is the gradient of the graph.",
                ],
              ],
              [
                [
                  "Gradient $=\\frac{\\Delta v}{\\Delta t}$.",
                  "This is acceleration.",
                  "B1",
                ],
              ],
              "Acceleration",
              ["Area is distance."],
            ),
            q(
              "g10xb-vtg-2",
              "standard",
              2,
              "A cyclist's velocity increases uniformly from 4 m/s to 16 m/s in 6 s. Find the acceleration.",
              { type: "numeric", value: 2, unit: "m/s²" },
              [["formula", "Acceleration", "$a=\\frac{v-u}{t}$."]],
              [
                ["$a=\\frac{16-4}{6}$.", "Substitute.", "M1"],
                ["$a=2$ m/s².", "Evaluate.", "A1"],
              ],
              "$2\\text{ m/s}^2$",
              ["Use change in velocity."],
            ),
            q(
              "g10xb-vtg-3",
              "standard",
              2,
              "A car accelerates uniformly from rest to 20 m/s in 10 s. Find the distance covered in this time.",
              { type: "numeric", value: 100, unit: "m" },
              [
                [
                  "principle",
                  "Area under graph",
                  "Distance equals the area under the velocity-time graph.",
                ],
              ],
              [
                [
                  "Area of triangle $=\\frac12\\times10\\times20$.",
                  "The graph is a straight line from the origin.",
                  "M1",
                ],
                ["$=100$ m.", "Evaluate.", "A1"],
              ],
              "$100\\text{ m}$",
              ["Do not use $20\\times10$."],
            ),
            q(
              "g10xb-vtg-4",
              "advanced",
              3,
              "A train's velocity rises uniformly from 0 to 12 m/s in 4 s, stays at 12 m/s for 6 s, then falls uniformly to rest in 2 s. Find the total distance travelled.",
              { type: "numeric", value: 108, unit: "m" },
              [
                [
                  "principle",
                  "Area under graph",
                  "Distance equals the area under the velocity-time graph.",
                ],
              ],
              [
                [
                  "Triangles: $\\frac12\\times4\\times12=24$ and $\\frac12\\times2\\times12=12$.",
                  "Acceleration and slowing phases.",
                  "M1",
                ],
                [
                  "Rectangle: $6\\times12=72$.",
                  "Constant velocity phase.",
                  "M1",
                ],
                ["Total $=24+72+12=108$ m.", "Add the areas.", "A1"],
              ],
              "$108\\text{ m}$",
              ["Check with the trapezium: $\\frac12(12+6)\\times12$."],
            ),
          ],
        },
      ],
      "surface-area-and-volume-of-solids": [
        {
          slug: "frustums-and-composite-solids",
          title: "Frustums and composite solids",
          summary:
            "Find volumes of composite solids and frustums by adding and subtracting standard solids.",
          lesson: {
            objectives: [
              "Break composite solids into standard solids",
              "Find the volume of a frustum of a cone",
              "Use similar triangles to find the missing cone height",
            ],
            explanation: [
              "A composite solid is built from simple solids such as cylinders, cones and hemispheres. Find each volume separately and add them, or subtract a removed part.",
              "A frustum is a cone with its top cut off by a plane parallel to the base. Its volume is the volume of the large cone minus the volume of the small cone removed. The cones are similar, so heights and radii are in the same ratio, which lets you find the missing height.",
              "Useful formulas: cylinder $\\pi r^2h$, cone $\\frac13\\pi r^2h$, sphere $\\frac43\\pi r^3$, hemisphere $\\frac23\\pi r^3$. Convert $1000\\text{ cm}^3=1$ litre when needed.",
            ],
            keyFacts: [
              { title: "Cone", statement: "$V=\\frac13\\pi r^2h$." },
              {
                title: "Frustum",
                statement: "$V=$ large cone $-$ small cone.",
              },
              { title: "Litres", statement: "$1000\\text{ cm}^3=1$ litre." },
            ],
            workedExample: {
              problem:
                "A cone of height 9 cm and radius 3 cm has a small cone of height 3 cm and radius 1 cm removed from its top. Leave in terms of $\\pi$.",
              steps: [
                "Large: $\\frac13\\pi(9)(9)=27\\pi$",
                "Small: $\\frac13\\pi(1)(3)=\\pi$",
                "Frustum $=26\\pi$",
              ],
              answer: "$26\\pi\\text{ cm}^3$",
            },
            commonMistakes: [
              "Using the frustum height as the large cone height",
              "Forgetting the $\\frac13$ in cone volume",
              "Adding rather than subtracting the small cone",
            ],
            realLifeLink:
              "Buckets, flower pots and traditional baskets are frustum shaped, and makers calculate capacity from their radii and height.",
          },
          questions: [
            q(
              "g10xb-fcs-1",
              "foundation",
              1,
              "Which is the volume formula of a cone with radius $r$ and height $h$?",
              {
                type: "mcq",
                options: [
                  "$\\pi r^2h$",
                  "$\\frac23\\pi r^3$",
                  "$\\frac12\\pi r^2h$",
                  "$\\frac13\\pi r^2h$",
                ],
                correctIndex: 3,
              },
              [["formula", "Cone volume", "$V=\\frac13\\pi r^2h$."]],
              [
                [
                  "$V=\\frac13\\pi r^2h$.",
                  "A cone is one third of the matching cylinder.",
                  "B1",
                ],
              ],
              "$\\frac13\\pi r^2h$",
              ["$\\pi r^2h$ is a cylinder."],
            ),
            q(
              "g10xb-fcs-2",
              "standard",
              2,
              "A solid is a cylinder of radius 7 cm and height 10 cm with a hemisphere of radius 7 cm on top. Find its volume using $\\pi=\\frac{22}{7}$, to 2 decimal places.",
              { type: "numeric", value: 2258.67, tolerance: 0.05, unit: "cm³" },
              [
                ["formula", "Cylinder", "$V=\\pi r^2h$."],
                ["formula", "Hemisphere", "$V=\\frac23\\pi r^3$."],
              ],
              [
                [
                  "Cylinder $=\\frac{22}{7}\\times49\\times10=1540$; hemisphere $=\\frac23\\times\\frac{22}{7}\\times343=718.67$.",
                  "Add separate volumes.",
                  "M1",
                ],
                ["Total $=2258.67$ cm³.", "Sum.", "A1"],
              ],
              "$2258.67\\text{ cm}^3$",
              ["Hemisphere is half a sphere."],
            ),
            q(
              "g10xb-fcs-3",
              "standard",
              2,
              "A cone of height 12 cm and base radius 6 cm has a small cone of height 4 cm and radius 2 cm removed from its top. Find the volume of the frustum to 2 decimal places.",
              { type: "numeric", value: 435.63, tolerance: 0.05, unit: "cm³" },
              [["formula", "Cone volume", "$V=\\frac13\\pi r^2h$."]],
              [
                [
                  "Large $=\\frac13\\pi(36)(12)=144\\pi$; small $=\\frac13\\pi(4)(4)=\\frac{16\\pi}{3}$.",
                  "Volume of each cone.",
                  "M1",
                ],
                [
                  "Frustum $=144\\pi-\\frac{16\\pi}{3}=\\frac{416\\pi}{3}=435.63$ cm³.",
                  "Subtract.",
                  "A1",
                ],
              ],
              "$435.63\\text{ cm}^3$",
              ["Small cone must be included."],
            ),
            q(
              "g10xb-fcs-4",
              "advanced",
              3,
              "A bucket is a frustum with base radius 10 cm, top radius 20 cm and height 30 cm. Find its capacity in litres to 2 decimal places.",
              {
                type: "numeric",
                value: 21.99,
                tolerance: 0.02,
                unit: "litres",
              },
              [
                [
                  "property",
                  "Similar cones",
                  "The small and large cones are similar, so radii and heights share a ratio.",
                ],
                ["formula", "Cone volume", "$V=\\frac13\\pi r^2h$."],
              ],
              [
                [
                  "Small cone height $x$: $\\frac{x}{x+30}=\\frac{10}{20}$, so $x=30$.",
                  "Similar triangles.",
                  "M1",
                ],
                [
                  "Large $=\\frac13\\pi(400)(60)=8000\\pi$; small $=\\frac13\\pi(100)(30)=1000\\pi$; difference $7000\\pi=21991$ cm³.",
                  "Large minus small.",
                  "M1",
                ],
                ["$21991\\div1000=21.99$ litres.", "Convert to litres.", "A1"],
              ],
              "$21.99\\text{ litres}$",
              ["Missing height is the key step."],
            ),
          ],
        },
      ],
    },
  },
};
