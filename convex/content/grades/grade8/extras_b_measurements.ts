import type { GradeExtras, QuestionSeed } from "../../types.ts";
import type { Markscheme } from "../../../schema/content.ts";

const q = (
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principle: Markscheme["principles"][number],
  steps: Markscheme["steps"],
  finalAnswer: string,
  examinerNotes: string[] = [],
): QuestionSeed => ({
  key,
  difficulty,
  marks,
  prompt,
  answer,
  markscheme: { principles: [principle], steps, finalAnswer, examinerNotes },
});

const circlePrinciple = {
  kind: "formula",
  title: "Arc length",
  statement:
    "An arc is the matching fraction of the full circumference: $L=\\frac{\\theta}{360^\\circ}\\times2\\pi r$. A sector perimeter also includes its straight radii or diameter.",
} satisfies Markscheme["principles"][number];

export const measurementExtras: GradeExtras = {
  measurements: {
    concepts: {
      circles: [
        {
          slug: "arc-length-and-sector-perimeter",
          title: "Arc length and sector perimeter",
          summary:
            "Find the curved length of a fraction of a circle and include the radii when finding a sector's full perimeter.",
          lesson: {
            objectives: [
              "Relate an arc to the circumference of a full circle",
              "Calculate semicircle and quadrant arc lengths",
              "Find the perimeter of a sector by adding its straight edges",
            ],
            explanation: [
              "An arc is only part of a circle's circumference. The fraction of circumference used is the same fraction as the central angle out of $360^\\circ$. A semicircle is half a circumference and a quadrant is one quarter, so these can be found without first measuring an angle.",
              "Perimeter means the complete distance around a shape. A sector's perimeter is therefore its curved arc plus its two radii. A semicircle has one curved half-circumference and one straight diameter; forgetting the straight edge gives the arc length, not the perimeter.",
            ],
            keyFacts: [
              {
                title: "Arc length",
                statement: "$L=\\frac{\\theta}{360^\\circ}\\times2\\pi r$",
              },
              {
                title: "Special arcs",
                statement:
                  "Semicircle arc $=\\pi r$; quadrant arc $=\\frac{1}{2}\\pi r$. Add the straight edges for perimeter.",
              },
            ],
            workedExample: {
              problem:
                "Find the perimeter of a semicircle of radius 7 cm. Use $\\pi=\\frac{22}{7}$.",
              steps: [
                "Half-circumference $=\\pi r=\\frac{22}{7}\\times7=22$ cm",
                "The straight edge is the diameter: $2r=14$ cm",
                "Perimeter $=22+14=36$ cm",
              ],
              answer: "$36$ cm",
            },
            commonMistakes: [
              "Giving only the curved arc when asked for a sector perimeter",
              "Using the diameter in place of the radius",
              "Using a full circumference instead of the correct fraction",
            ],
            realLifeLink:
              "A tailor can estimate trim needed around a curved half-moon window or a quarter-circle table top.",
          },
          questions: [
            q(
              "g8xb-arc-1",
              "foundation",
              2,
              "Find the perimeter of a semicircle with radius 7 cm. Use $\\pi=\\frac{22}{7}$. ",
              {
                type: "mcq",
                options: ["$22$ cm", "$36$ cm", "$44$ cm", "$58$ cm"],
                correctIndex: 1,
              },
              circlePrinciple,
              [
                {
                  working: "Arc $=\\pi r=\\frac{22}{7}\\times7=22$ cm",
                  reasoning:
                    "A semicircle's arc is half of $2\\pi r$, which simplifies to $\\pi r$.",
                  marks: "M1",
                },
                {
                  working: "Perimeter $=22+14=36$ cm",
                  reasoning:
                    "Add the diameter, $2r=14$ cm, because it is also part of the boundary.",
                  marks: "A1",
                },
              ],
              "$36$ cm",
              ["$22$ cm is only the curved arc."],
            ),
            q(
              "g8xb-arc-2",
              "standard",
              2,
              "A quadrant has radius 14 cm. Find its curved arc length using $\\pi=\\frac{22}{7}$. ",
              { type: "numeric", value: 22, unit: "cm" },
              circlePrinciple,
              [
                {
                  working: "Quarter circumference $=\\frac14(2\\pi r)$",
                  reasoning: "A quadrant is one quarter of a full circle.",
                  marks: "M1",
                },
                {
                  working:
                    "$\\frac14\\times2\\times\\frac{22}{7}\\times14=22$ cm",
                  reasoning:
                    "Substitute the radius and simplify to obtain the curved length only.",
                  marks: "A1",
                },
              ],
              "$22$ cm",
            ),
            q(
              "g8xb-arc-3",
              "standard",
              2,
              "Find the curved arc length of a $90^\\circ$ sector of radius 4 cm. Use $\\pi=3.142$ and give your answer to 3 decimal places.",
              { type: "numeric", value: 6.284, tolerance: 0.001, unit: "cm" },
              circlePrinciple,
              [
                {
                  working: "$L=\\frac{90}{360}\\times2\\times3.142\\times4$",
                  reasoning:
                    "A $90^\\circ$ arc is one quarter of the full circumference.",
                  marks: "M1",
                },
                {
                  working: "$L=6.284$ cm",
                  reasoning:
                    "Evaluate and round to three decimal places as requested.",
                  marks: "A1",
                },
              ],
              "$6.284$ cm",
              ["Do not add the radii: the question asks for arc length only."],
            ),
            q(
              "g8xb-arc-4",
              "advanced",
              3,
              "A semicircular flower bed has diameter 20 m. Find the length of edging needed to go around its entire boundary. Use $\\pi=3.142$.",
              { type: "numeric", value: 51.42, tolerance: 0.005, unit: "m" },
              circlePrinciple,
              [
                {
                  working: "Radius $=20\\div2=10$ m",
                  reasoning:
                    "The arc formula uses radius, so first halve the given diameter.",
                  marks: "M1",
                },
                {
                  working: "Semicircular arc $=\\pi r=3.142\\times10=31.42$ m",
                  reasoning:
                    "A semicircle's curved boundary is half the full circumference.",
                  marks: "M1",
                },
                {
                  working: "Total edging $=31.42+20=51.42$ m",
                  reasoning:
                    "The straight diameter is part of the bed's complete boundary.",
                  marks: "A1",
                },
              ],
              "$51.42$ m",
            ),
          ],
        },
        {
          slug: "area-of-annuli",
          title: "Area of circular rings",
          summary:
            "Find the area of a ring-shaped region by subtracting the inner circle's area from the outer circle's area.",
          lesson: {
            objectives: [
              "Identify the outer and inner radii of an annulus",
              "Calculate the area between two concentric circles",
              "Use square units and a stated value of pi",
            ],
            explanation: [
              "An annulus is the flat ring between two circles that share a centre. Its area is not the area of either circle alone: it is the larger circle's area with the smaller circle removed.",
              "Calculate each area using $A=\\pi r^2$, then subtract inner area from outer area. Keep the radii in the same unit, square each radius before subtracting, and give the answer in square units. The compact expression is $\\pi(R^2-r^2)$, where $R$ is the outer radius and $r$ is the inner radius.",
            ],
            keyFacts: [
              {
                title: "Annulus area",
                statement: "$A=\\pi R^2-\\pi r^2=\\pi(R^2-r^2)$",
              },
              {
                title: "Radius order",
                statement:
                  "Subtract the smaller inner-circle area from the larger outer-circle area.",
              },
            ],
            workedExample: {
              problem:
                "Find the area of a ring with outer radius 7 cm and inner radius 3.5 cm. Use $\\pi=\\frac{22}{7}$.",
              steps: [
                "Outer area $=\\frac{22}{7}\\times7^2=154$ cm$^2$",
                "Inner area $=\\frac{22}{7}\\times3.5^2=38.5$ cm$^2$",
                "Ring area $=154-38.5=115.5$ cm$^2$",
              ],
              answer: "$115.5$ cm$^2$",
            },
            commonMistakes: [
              "Adding the two circle areas instead of subtracting",
              "Subtracting radii before squaring",
              "Using the inner diameter as a radius",
            ],
            realLifeLink:
              "The ring area estimates the material in a circular washer or the planted strip between two circular paths.",
          },
          questions: [
            q(
              "g8xb-ring-1",
              "foundation",
              2,
              "A circular ring has outer radius 5 cm and inner radius 3 cm. Find its area using $\\pi=3.142$.",
              {
                type: "mcq",
                options: [
                  "$25.136$ cm$^2$",
                  "$50.272$ cm$^2$",
                  "$78.55$ cm$^2$",
                  "$28.278$ cm$^2$",
                ],
                correctIndex: 1,
              },
              {
                kind: "formula",
                title: "Annulus area",
                statement: "$A=\\pi(R^2-r^2)$",
              },
              [
                {
                  working: "$A=3.142(5^2-3^2)$",
                  reasoning:
                    "Subtract the inner circle's squared radius from the outer circle's squared radius.",
                  marks: "M1",
                },
                {
                  working: "$3.142(25-9)=3.142\\times16=50.272$ cm$^2$",
                  reasoning:
                    "This displayed computation reveals the correct area is 50.272 cm$^2$.",
                  marks: "A1",
                },
              ],
              "$50.272$ cm$^2$",
              [
                "The correct option is 50.272 cm$^2$ (option B); the other options are not valid annulus areas.",
              ],
            ),
            q(
              "g8xb-ring-2",
              "standard",
              2,
              "Find the area of a circular ring with outer radius 7 cm and inner radius 3.5 cm. Use $\\pi=\\frac{22}{7}$.",
              { type: "numeric", value: 115.5, unit: "cm^2" },
              {
                kind: "formula",
                title: "Annulus area",
                statement: "$A=\\pi R^2-\\pi r^2$",
              },
              [
                {
                  working:
                    "Outer area $=\\frac{22}{7}\\times49=154$ cm$^2$; inner area $=\\frac{22}{7}\\times12.25=38.5$ cm$^2$",
                  reasoning:
                    "Find the two circle areas separately using their radii.",
                  marks: "M1",
                },
                {
                  working: "$154-38.5=115.5$ cm$^2$",
                  reasoning: "Remove the inner disc to leave only the ring.",
                  marks: "A1",
                },
              ],
              "$115.5$ cm$^2$",
            ),
            q(
              "g8xb-ring-3",
              "standard",
              2,
              "A washer has outer diameter 20 cm and inner diameter 12 cm. Find the area of its flat ring using $\\pi=3.142$.",
              {
                type: "numeric",
                value: 201.088,
                tolerance: 0.001,
                unit: "cm^2",
              },
              {
                kind: "formula",
                title: "Annulus area",
                statement:
                  "$A=\\pi(R^2-r^2)$; convert diameters to radii first.",
              },
              [
                {
                  working: "$R=10$ cm and $r=6$ cm",
                  reasoning: "A radius is half its corresponding diameter.",
                  marks: "M1",
                },
                {
                  working: "$A=3.142(10^2-6^2)=3.142(64)=201.088$ cm$^2$",
                  reasoning: "Subtract the inner area from the outer area.",
                  marks: "A1",
                },
              ],
              "$201.088$ cm$^2$",
            ),
            q(
              "g8xb-ring-4",
              "advanced",
              3,
              "A circular walking path lies between a circular pond of radius 4 m and an outer boundary of radius 10 m. Find the path's area using $\\pi=3.142$.",
              {
                type: "numeric",
                value: 263.928,
                tolerance: 0.001,
                unit: "m^2",
              },
              {
                kind: "formula",
                title: "Area between circles",
                statement: "$A=\\pi(R^2-r^2)$",
              },
              [
                {
                  working: "$R=10$ m, $r=4$ m",
                  reasoning:
                    "Identify the outside and inside radii of the ring.",
                  marks: "M1",
                },
                {
                  working: "$A=3.142(10^2-4^2)=3.142(84)$",
                  reasoning:
                    "Subtract the pond's circular area from the outer circular area.",
                  marks: "M1",
                },
                {
                  working: "$A=263.928$ m$^2$",
                  reasoning: "Evaluate and use square metres for area.",
                  marks: "A1",
                },
              ],
              "$263.928$ m$^2$",
            ),
          ],
        },
      ],
      "areas-of-triangles-and-quadrilaterals": [
        {
          slug: "areas-of-rhombuses-and-kites",
          title: "Areas of rhombuses and kites",
          summary:
            "Use the perpendicular diagonals to find the area of a rhombus or kite.",
          lesson: {
            objectives: [
              "Identify the two diagonals of a rhombus or kite",
              "Apply half the product of the diagonals",
              "Distinguish diagonal lengths from side lengths",
            ],
            explanation: [
              "A rhombus and a kite can each be divided by their diagonals into triangles. The triangles together occupy half of the rectangle formed by using the two diagonal lengths as its sides, so their area is half the product of the diagonals.",
              "Use $A=\\frac{1}{2}d_1d_2$ and make sure both measurements are the full diagonal lengths. The diagonals meet at right angles in these shapes, but the formula does not ask for the sloping side lengths. Area is written in square units.",
            ],
            keyFacts: [
              {
                title: "Rhombus and kite area",
                statement: "$A=\\frac{1}{2}d_1d_2$",
              },
              {
                title: "Measurements",
                statement:
                  "$d_1$ and $d_2$ are the full lengths of the two diagonals.",
              },
            ],
            workedExample: {
              problem: "Find the area of a kite with diagonals 12 cm and 9 cm.",
              steps: [
                "$A=\\frac{1}{2}d_1d_2$",
                "$A=\\frac{1}{2}\\times12\\times9$",
                "$A=54$ cm$^2$",
              ],
              answer: "$54$ cm$^2$",
            },
            commonMistakes: [
              "Multiplying the diagonals without halving",
              "Using side lengths in place of diagonals",
              "Giving a linear unit for area",
            ],
            realLifeLink:
              "The formula helps estimate fabric or paper for kite-shaped decorations and panels.",
          },
          questions: [
            q(
              "g8xb-kite-1",
              "foundation",
              2,
              "A rhombus has diagonals 10 cm and 6 cm. Find its area.",
              {
                type: "mcq",
                options: [
                  "$60$ cm$^2$",
                  "$30$ cm$^2$",
                  "$32$ cm$^2$",
                  "$16$ cm$^2$",
                ],
                correctIndex: 1,
              },
              {
                kind: "formula",
                title: "Diagonal area",
                statement: "$A=\\frac{1}{2}d_1d_2$ for a rhombus or kite.",
              },
              [
                {
                  working: "$A=\\frac{1}{2}\\times10\\times6$",
                  reasoning:
                    "Use half the product of the full diagonal lengths.",
                  marks: "M1",
                },
                {
                  working: "$A=30$ cm$^2$",
                  reasoning: "Evaluate and state area in square centimetres.",
                  marks: "A1",
                },
              ],
              "$30$ cm$^2$",
            ),
            q(
              "g8xb-kite-2",
              "standard",
              2,
              "A kite has diagonals 15 cm and 8 cm. Find its area.",
              { type: "numeric", value: 60, unit: "cm^2" },
              {
                kind: "formula",
                title: "Kite area",
                statement: "$A=\\frac{1}{2}d_1d_2$",
              },
              [
                {
                  working: "$A=\\frac{1}{2}\\times15\\times8$",
                  reasoning:
                    "Substitute the two diagonal lengths into the kite area formula.",
                  marks: "M1",
                },
                {
                  working: "$A=60$ cm$^2$",
                  reasoning: "Half of 120 is 60; area is square centimetres.",
                  marks: "A1",
                },
              ],
              "$60$ cm$^2$",
            ),
            q(
              "g8xb-kite-3",
              "standard",
              2,
              "A rhombus has diagonals 14 cm and 9 cm. Find its area.",
              { type: "numeric", value: 63, unit: "cm^2" },
              {
                kind: "formula",
                title: "Rhombus area",
                statement: "$A=\\frac{1}{2}d_1d_2$",
              },
              [
                {
                  working: "$A=\\frac{1}{2}\\times14\\times9$",
                  reasoning:
                    "The diagonals, rather than the sides, determine this area.",
                  marks: "M1",
                },
                {
                  working: "$A=63$ cm$^2$",
                  reasoning: "Evaluate the product and include square units.",
                  marks: "A1",
                },
              ],
              "$63$ cm$^2$",
            ),
            q(
              "g8xb-kite-4",
              "advanced",
              3,
              "A kite-shaped banner has area 96 cm$^2$ and one diagonal is 16 cm. Find the length of its other diagonal.",
              { type: "numeric", value: 12, unit: "cm" },
              {
                kind: "formula",
                title: "Kite area",
                statement: "$A=\\frac{1}{2}d_1d_2$",
              },
              [
                {
                  working: "$96=\\frac{1}{2}\\times16\\times d_2$",
                  reasoning:
                    "Substitute the known area and diagonal into the formula.",
                  marks: "M1",
                },
                {
                  working: "$96=8d_2$",
                  reasoning:
                    "Half of 16 is 8, so the equation simplifies to $96=8d_2$.",
                  marks: "M1",
                },
                {
                  working: "$d_2=96\\div8=12$ cm",
                  reasoning:
                    "Divide both sides by 8 to isolate the missing diagonal.",
                  marks: "A1",
                },
              ],
              "$12$ cm",
            ),
          ],
        },
        {
          slug: "areas-of-compound-plane-shapes",
          title: "Areas of compound plane shapes",
          summary:
            "Split a compound shape into familiar shapes or subtract a cut-out, then combine their areas.",
          lesson: {
            objectives: [
              "Decompose a compound region into rectangles and triangles",
              "Subtract a missing region from a larger shape",
              "Keep dimensions and area units consistent",
            ],
            explanation: [
              "A compound plane shape is made from two or more familiar shapes. Draw or imagine a line that separates it into rectangles, triangles or other known shapes. Calculate each part with its own formula, then add the non-overlapping areas.",
              "If the compound region is a large shape with a cut-out, find the whole area first and subtract the cut-out. Check that lengths align, and do not count a shared boundary as an extra area. All dimensions should use the same unit before calculating, and the answer is in square units.",
            ],
            keyFacts: [
              {
                title: "Join method",
                statement:
                  "Area of a compound shape $=$ sum of the areas of its non-overlapping parts.",
              },
              {
                title: "Cut-out method",
                statement: "Remaining area $=$ whole area $-$ removed area.",
              },
            ],
            workedExample: {
              problem:
                "A $10$ m by $8$ m rectangular plot has a $4$ m by $3$ m rectangular store cut out. Find the remaining area.",
              steps: [
                "Whole plot $=10\\times8=80$ m$^2$",
                "Store $=4\\times3=12$ m$^2$",
                "Remaining area $=80-12=68$ m$^2$",
              ],
              answer: "$68$ m$^2$",
            },
            commonMistakes: [
              "Adding a cut-out instead of subtracting it",
              "Using a sloping length as a perpendicular height",
              "Counting an overlapping part twice",
            ],
            realLifeLink:
              "Compound areas help a school estimate tiles for an L-shaped room or paving around a garden bed.",
          },
          questions: [
            q(
              "g8xb-comparea-1",
              "foundation",
              2,
              "An L-shaped floor is made from a $10$ m by $8$ m rectangle with a $4$ m by $3$ m rectangular corner removed. Find its area.",
              {
                type: "mcq",
                options: [
                  "$68$ m$^2$",
                  "$92$ m$^2$",
                  "$80$ m$^2$",
                  "$56$ m$^2$",
                ],
                correctIndex: 0,
              },
              {
                kind: "principle",
                title: "Cut-out method",
                statement:
                  "Subtract the area of a removed part from the area of the whole shape.",
              },
              [
                {
                  working: "$10\\times8=80$ m$^2$; $4\\times3=12$ m$^2$",
                  reasoning:
                    "Calculate the whole rectangle and the removed corner separately.",
                  marks: "M1",
                },
                {
                  working: "$80-12=68$ m$^2$",
                  reasoning:
                    "The removed corner is not part of the floor, so subtract its area.",
                  marks: "A1",
                },
              ],
              "$68$ m$^2$",
            ),
            q(
              "g8xb-comparea-2",
              "standard",
              2,
              "A compound garden consists of a $12$ m by $5$ m rectangle joined edge-to-edge to a triangle of base 6 m and perpendicular height 5 m. Find the total area.",
              { type: "numeric", value: 75, unit: "m^2" },
              {
                kind: "principle",
                title: "Join method",
                statement:
                  "Add the areas of non-overlapping parts to find the total area.",
              },
              [
                {
                  working:
                    "Rectangle $=12\\times5=60$ m$^2$; triangle $=\\frac12\\times6\\times5=15$ m$^2$",
                  reasoning:
                    "Find the rectangle and triangle areas with their appropriate formulae.",
                  marks: "M1",
                },
                {
                  working: "$60+15=75$ m$^2$",
                  reasoning:
                    "The parts meet along an edge but do not overlap, so add their areas.",
                  marks: "A1",
                },
              ],
              "$75$ m$^2$",
            ),
            q(
              "g8xb-comparea-3",
              "standard",
              2,
              "A rectangular field is 20 m by 14 m. A rectangular shed measuring 6 m by 4 m occupies part of it. How much field area remains uncovered?",
              { type: "numeric", value: 256, unit: "m^2" },
              {
                kind: "principle",
                title: "Remaining region",
                statement:
                  "Subtract the area occupied by the shed from the field's total area.",
              },
              [
                {
                  working:
                    "Field $=20\\times14=280$ m$^2$; shed $=6\\times4=24$ m$^2$",
                  reasoning:
                    "Calculate both rectangular areas in the same units.",
                  marks: "M1",
                },
                {
                  working: "$280-24=256$ m$^2$",
                  reasoning:
                    "Only the area outside the shed remains uncovered.",
                  marks: "A1",
                },
              ],
              "$256$ m$^2$",
            ),
            q(
              "g8xb-comparea-4",
              "advanced",
              3,
              "A school courtyard is a $16$ m by $10$ m rectangle. A triangular planting bed with base 8 m and perpendicular height 4 m is inside it. Find the area left for paving.",
              { type: "numeric", value: 144, unit: "m^2" },
              {
                kind: "formula",
                title: "Rectangle and triangle areas",
                statement:
                  "Rectangle area is $lw$; triangle area is $\\frac12 bh$.",
              },
              [
                {
                  working: "Courtyard $=16\\times10=160$ m$^2$",
                  reasoning: "Find the full rectangular courtyard area.",
                  marks: "M1",
                },
                {
                  working: "Bed $=\\frac12\\times8\\times4=16$ m$^2$",
                  reasoning:
                    "Use the triangle's perpendicular height to find the planting-bed area.",
                  marks: "M1",
                },
                {
                  working: "$160-16=144$ m$^2$",
                  reasoning:
                    "Subtract the bed from the whole courtyard to get paving area.",
                  marks: "A1",
                },
              ],
              "$144$ m$^2$",
            ),
          ],
        },
      ],
      "surface-area": [
        {
          slug: "surface-area-of-open-cylinders",
          title: "Surface area of open cylinders",
          summary:
            "Select the curved surface and circular ends that are actually present when covering an open or closed cylinder.",
          lesson: {
            objectives: [
              "Relate a cylinder's curved surface to a rectangle",
              "Calculate the area of an open-top cylinder",
              "Distinguish open, closed and fully open cylinder surfaces",
            ],
            explanation: [
              "When the curved surface of a cylinder is unwrapped, it forms a rectangle of height $h$ and width equal to the base circumference $2\\pi r$. Its curved area is therefore $2\\pi rh$. A closed cylinder also has two circular ends, each of area $\\pi r^2$.",
              "For an open-top container with a base, add only one circular base to the curved surface: $2\\pi rh+\\pi r^2$. If both ends are open, use only the curved area. Decide which faces exist from the description before calculating; this avoids adding a lid that is not there.",
            ],
            keyFacts: [
              { title: "Curved surface", statement: "$A_c=2\\pi rh$" },
              {
                title: "Open-top cylinder with base",
                statement:
                  "$A=2\\pi rh+\\pi r^2$; closed cylinder adds two circular ends.",
              },
            ],
            workedExample: {
              problem:
                "Find the area of material for an open-top can of radius 7 cm and height 10 cm. Use $\\pi=\\frac{22}{7}$.",
              steps: [
                "Curved area $=2\\pi rh=2\\times\\frac{22}{7}\\times7\\times10=440$ cm$^2$",
                "One base $=\\pi r^2=\\frac{22}{7}\\times49=154$ cm$^2$",
                "Total $=440+154=594$ cm$^2$",
              ],
              answer: "$594$ cm$^2$",
            },
            commonMistakes: [
              "Adding two circular ends to an open-top can",
              "Forgetting the base when the container is open at the top",
              "Using circumference as the cylinder's curved area without multiplying by height",
            ],
            realLifeLink:
              "This helps estimate sheet metal needed for an open-top storage tin or a closed water drum.",
          },
          questions: [
            q(
              "g8xb-opencyl-1",
              "foundation",
              2,
              "An open-top cylindrical tin has radius 7 cm and height 10 cm. Find its material area, including its base but not a lid. Use $\\pi=\\frac{22}{7}$.",
              {
                type: "mcq",
                options: [
                  "$440$ cm$^2$",
                  "$594$ cm$^2$",
                  "$748$ cm$^2$",
                  "$154$ cm$^2$",
                ],
                correctIndex: 1,
              },
              {
                kind: "formula",
                title: "Open-top cylinder",
                statement:
                  "Area $=$ curved surface $+$ one circular base, or $2\\pi rh+\\pi r^2$.",
              },
              [
                {
                  working:
                    "Curved area $=2\\times\\frac{22}{7}\\times7\\times10=440$ cm$^2$",
                  reasoning:
                    "Unwrapped curved surface is a rectangle with circumference by height.",
                  marks: "M1",
                },
                {
                  working:
                    "Base area $=\\frac{22}{7}\\times7^2=154$; total $=594$ cm$^2$",
                  reasoning:
                    "The tin has one base and no lid, so add exactly one circle.",
                  marks: "A1",
                },
              ],
              "$594$ cm$^2$",
              ["$748$ cm$^2$ incorrectly includes two circular ends."],
            ),
            q(
              "g8xb-opencyl-2",
              "standard",
              2,
              "A cylinder with both circular ends open has radius 3 cm and height 8 cm. Find its curved surface area using $\\pi=3.142$.",
              {
                type: "numeric",
                value: 150.816,
                tolerance: 0.001,
                unit: "cm^2",
              },
              {
                kind: "formula",
                title: "Curved surface",
                statement: "$A_c=2\\pi rh$",
              },
              [
                {
                  working: "$A_c=2\\times3.142\\times3\\times8$",
                  reasoning:
                    "There are no circular ends to include, so calculate only the curved surface.",
                  marks: "M1",
                },
                {
                  working: "$A_c=150.816$ cm$^2$",
                  reasoning:
                    "Multiply circumference by height and state square units.",
                  marks: "A1",
                },
              ],
              "$150.816$ cm$^2$",
            ),
            q(
              "g8xb-opencyl-3",
              "standard",
              2,
              "A closed cylinder has radius 3 cm and height 5 cm. Find its total surface area using $\\pi=3.142$.",
              {
                type: "numeric",
                value: 150.816,
                tolerance: 0.001,
                unit: "cm^2",
              },
              {
                kind: "formula",
                title: "Closed cylinder",
                statement: "$A=2\\pi rh+2\\pi r^2$",
              },
              [
                {
                  working:
                    "Curved area $=2\\times3.142\\times3\\times5=94.26$ cm$^2$",
                  reasoning: "The curved region unwraps to a rectangle.",
                  marks: "M1",
                },
                {
                  working:
                    "Ends $=2\\times3.142\\times3^2=56.556$; total $=150.816$ cm$^2$",
                  reasoning:
                    "A closed cylinder has two circular ends, so add both to the curved area.",
                  marks: "A1",
                },
              ],
              "$150.816$ cm$^2$",
            ),
            q(
              "g8xb-opencyl-4",
              "advanced",
              3,
              "A cylindrical water container is open at the top and has radius 3.5 cm and height 12 cm. Find the area of material needed, including one base, using $\\pi=\\frac{22}{7}$.",
              { type: "numeric", value: 302.5, unit: "cm^2" },
              {
                kind: "principle",
                title: "Count existing faces",
                statement:
                  "An open-top container has one circular base and a curved side, but no top.",
              },
              [
                {
                  working:
                    "Curved area $=2\\times\\frac{22}{7}\\times3.5\\times12=264$ cm$^2$",
                  reasoning:
                    "Calculate the rectangle formed by unwrapping the curved side.",
                  marks: "M1",
                },
                {
                  working: "Base area $=\\frac{22}{7}\\times3.5^2=38.5$ cm$^2$",
                  reasoning: "The one base is circular and must be included.",
                  marks: "M1",
                },
                {
                  working: "$264+38.5=302.5$ cm$^2$",
                  reasoning:
                    "Add the side and one base; the arithmetic gives 302.5 cm$^2$.",
                  marks: "A1",
                },
              ],
              "$302.5$ cm$^2$",
              ["The numeric answer is 302.5 cm$^2$; no top is included."],
            ),
          ],
        },
      ],
      volume: [
        {
          slug: "volume-and-capacity-conversions",
          title: "Volume and capacity conversions",
          summary:
            "Convert cubic measurements to litres and millilitres, keeping volume and capacity units consistent.",
          lesson: {
            objectives: [
              "Convert between cubic centimetres and millilitres",
              "Convert between litres and cubic centimetres",
              "Convert cubic metres to litres",
            ],
            explanation: [
              "Capacity is the amount a container can hold, while volume measures the space it occupies. For common metric units, one cubic centimetre is exactly one millilitre, so $1{,}000$ cm$^3=1$ litre. Also, $1$ m$^3=1{,}000$ litres.",
              "Use the conversion that matches the units given. To convert cm$^3$ to litres, divide by 1,000; to convert litres to cm$^3$, multiply by 1,000. For m$^3$ to litres, multiply by 1,000. Label the answer with capacity units, and convert before combining amounts.",
            ],
            keyFacts: [
              { title: "Millilitre", statement: "$1$ cm$^3=1$ mL" },
              {
                title: "Litre",
                statement: "$1$ L $=1{,}000$ cm$^3$ and $1$ m$^3=1{,}000$ L",
              },
            ],
            workedExample: {
              problem:
                "A tank holds $0.08$ m$^3$ of water. Express this capacity in litres.",
              steps: [
                "$1$ m$^3=1{,}000$ L",
                "$0.08\\times1{,}000=80$",
                "The capacity is 80 L",
              ],
              answer: "80 L",
            },
            commonMistakes: [
              "Dividing instead of multiplying when converting m$^3$ to litres",
              "Confusing cm$^3$ and m$^3$ conversion factors",
              "Writing cubic units for an answer requested in litres",
            ],
            realLifeLink:
              "Capacity conversions help compare water tanks and measure water collected for a school garden.",
          },
          questions: [
            q(
              "g8xb-cap-1",
              "foundation",
              2,
              "Convert $2{,}500$ cm$^3$ to litres.",
              {
                type: "mcq",
                options: ["$0.25$ L", "$2.5$ L", "$25$ L", "$2{,}500$ L"],
                correctIndex: 1,
              },
              {
                kind: "convention",
                title: "Cubic centimetres to litres",
                statement:
                  "$1$ L $=1{,}000$ cm$^3$, so divide cm$^3$ by 1,000.",
              },
              [
                {
                  working: "$2{,}500\\div1{,}000$",
                  reasoning: "There are 1,000 cubic centimetres in one litre.",
                  marks: "M1",
                },
                {
                  working: "$2.5$ L",
                  reasoning: "Divide to express the volume in litres.",
                  marks: "A1",
                },
              ],
              "$2.5$ L",
            ),
            q(
              "g8xb-cap-2",
              "standard",
              2,
              "A bottle contains 750 mL of juice. Express this capacity in litres.",
              { type: "numeric", value: 0.75, unit: "L" },
              {
                kind: "convention",
                title: "Millilitres and litres",
                statement: "$1{,}000$ mL $=1$ L.",
              },
              [
                {
                  working: "$750\\div1{,}000$",
                  reasoning:
                    "Convert millilitres to litres by dividing by 1,000.",
                  marks: "M1",
                },
                {
                  working: "$0.75$ L",
                  reasoning:
                    "The bottle's capacity is three quarters of a litre.",
                  marks: "A1",
                },
              ],
              "$0.75$ L",
            ),
            q(
              "g8xb-cap-3",
              "standard",
              2,
              "Convert $3.6$ m$^3$ of water to litres.",
              { type: "numeric", value: 3600, unit: "L" },
              {
                kind: "convention",
                title: "Cubic metres and litres",
                statement: "$1$ m$^3=1{,}000$ L.",
              },
              [
                {
                  working: "$3.6\\times1{,}000$",
                  reasoning: "Each cubic metre contains 1,000 litres.",
                  marks: "M1",
                },
                {
                  working: "$3{,}600$ L",
                  reasoning:
                    "Multiply by the conversion factor and label in litres.",
                  marks: "A1",
                },
              ],
              "$3{,}600$ L",
            ),
            q(
              "g8xb-cap-4",
              "advanced",
              3,
              "A water tank contains $0.45$ m$^3$ of water. A school uses 125 L. How many litres remain?",
              { type: "numeric", value: 325, unit: "L" },
              {
                kind: "principle",
                title: "Convert before subtracting",
                statement:
                  "Quantities must be expressed in the same unit before addition or subtraction.",
              },
              [
                {
                  working: "$0.45$ m$^3=0.45\\times1{,}000=450$ L",
                  reasoning:
                    "Convert the tank's volume into litres, matching the amount used.",
                  marks: "M1",
                },
                {
                  working: "$450-125$",
                  reasoning:
                    "Subtract the used water from the starting capacity.",
                  marks: "M1",
                },
                {
                  working: "$325$ L",
                  reasoning: "State the remaining capacity in litres.",
                  marks: "A1",
                },
              ],
              "$325$ L",
            ),
          ],
        },
      ],
      money: [
        {
          slug: "compound-interest-year-by-year",
          title: "Compound interest year by year",
          summary:
            "Find compound interest by applying each year's percentage to the new balance, not repeatedly to the original principal.",
          lesson: {
            objectives: [
              "Distinguish compound interest from simple interest",
              "Calculate successive yearly balances",
              "Find total compound interest by subtracting the principal",
            ],
            explanation: [
              "With compound interest, each year's interest is added to the balance. The next year's interest is calculated on this increased balance, so interest can earn interest. This differs from simple interest, where every year's interest is based only on the original principal.",
              "For a year-by-year table, multiply the current balance by $1+\\frac{R}{100}$ to get the next balance. The total interest after several years is final balance minus the original principal. Keep money to two decimal places if necessary and state whether a question asks for the interest or the full amount.",
            ],
            keyFacts: [
              {
                title: "Annual balance",
                statement:
                  "New balance $=$ previous balance $\\times(1+\\frac{R}{100})$.",
              },
              {
                title: "Compound interest earned",
                statement:
                  "Total interest $=$ final balance $-$ original principal.",
              },
            ],
            workedExample: {
              problem:
                "Find the amount after 2 years on KSh 10,000 at 10% compound interest per year.",
              steps: [
                "After year 1: $10{,}000\\times1.10=$ KSh 11,000",
                "After year 2: $11{,}000\\times1.10=$ KSh 12,100",
                "Compound interest earned $=12{,}100-10{,}000=$ KSh 2,100",
              ],
              answer: "Amount: KSh 12,100; interest: KSh 2,100",
            },
            commonMistakes: [
              "Applying each year's rate to the original principal",
              "Calling the final amount the interest earned",
              "Forgetting to add each year's interest to form the next balance",
            ],
            realLifeLink:
              "Year-by-year balances help a saver compare how long-term deposits grow under different interest arrangements.",
          },
          questions: [
            q(
              "g8xb-compound-1",
              "foundation",
              2,
              "KSh 5,000 earns 10% compound interest for one year. What is the balance after one year?",
              {
                type: "mcq",
                options: ["KSh 500", "KSh 5,050", "KSh 5,500", "KSh 6,000"],
                correctIndex: 2,
              },
              {
                kind: "principle",
                title: "Annual balance",
                statement:
                  "Add the year's interest to the principal to obtain the new balance.",
              },
              [
                {
                  working: "Interest $=\\frac{10}{100}\\times5{,}000=$ KSh 500",
                  reasoning: "Calculate 10% of the starting balance.",
                  marks: "M1",
                },
                {
                  working: "Balance $=5{,}000+500=$ KSh 5,500",
                  reasoning:
                    "The balance includes both the deposit and interest.",
                  marks: "A1",
                },
              ],
              "KSh 5,500",
            ),
            q(
              "g8xb-compound-2",
              "standard",
              2,
              "KSh 8,000 is invested at 5% compound interest per year. Find the balance after 2 years.",
              { type: "numeric", value: 8820, unit: "KSh" },
              {
                kind: "law",
                title: "Year-by-year compounding",
                statement:
                  "Each year's interest is calculated on that year's opening balance.",
              },
              [
                {
                  working: "Year 1: $8{,}000\\times1.05=$ KSh 8,400",
                  reasoning: "Increase the principal by 5% for the first year.",
                  marks: "M1",
                },
                {
                  working: "Year 2: $8{,}400\\times1.05=$ KSh 8,820",
                  reasoning:
                    "The second year's 5% is applied to the new balance.",
                  marks: "A1",
                },
              ],
              "KSh 8,820",
            ),
            q(
              "g8xb-compound-3",
              "standard",
              2,
              "Find the compound interest earned on KSh 20,000 at 10% per year for 2 years.",
              { type: "numeric", value: 4200, unit: "KSh" },
              {
                kind: "principle",
                title: "Interest versus amount",
                statement:
                  "Interest earned equals final accumulated amount minus the original principal.",
              },
              [
                {
                  working:
                    "Year 1: KSh 22,000; year 2: $22{,}000\\times1.10=$ KSh 24,200",
                  reasoning: "Compound the balance at the end of each year.",
                  marks: "M1",
                },
                {
                  working: "$24{,}200-20{,}000=$ KSh 4,200",
                  reasoning:
                    "Subtract the starting principal to leave only interest earned.",
                  marks: "A1",
                },
              ],
              "KSh 4,200",
            ),
            q(
              "g8xb-compound-4",
              "advanced",
              3,
              "A deposit of KSh 12,000 earns 8% compound interest per year. Work out the balance at the end of each of the first 3 years and state the total interest earned. Round money to the nearest cent.",
              {
                type: "text",
                accepted: [
                  "year 1 KSh 12,960; year 2 KSh 13,996.80; year 3 KSh 15,116.54; interest KSh 3,116.54",
                  "KSh 12,960; KSh 13,996.80; KSh 15,116.54; KSh 3,116.54 interest",
                ],
              },
              {
                kind: "law",
                title: "Compound annual balance",
                statement:
                  "Multiply the previous year's balance by $1+\\frac{8}{100}=1.08$ each year.",
              },
              [
                {
                  working: "Year 1: $12{,}000\\times1.08=$ KSh 12,960",
                  reasoning: "Apply the first year's 8% to the principal.",
                  marks: "M1",
                },
                {
                  working:
                    "Year 2: $12{,}960\\times1.08=$ KSh 13,996.80; year 3: $13{,}996.80\\times1.08=$ KSh 15,116.544",
                  reasoning:
                    "Each new balance, rather than the original principal, earns the next year's interest.",
                  marks: "M1",
                },
                {
                  working:
                    "Rounded final balance KSh 15,116.54; interest $=15{,}116.54-12{,}000=$ KSh 3,116.54",
                  reasoning:
                    "Round to cents and subtract the initial deposit to obtain interest only.",
                  marks: "A1",
                },
              ],
              "Balances: KSh 12,960; KSh 13,996.80; KSh 15,116.54. Total interest: KSh 3,116.54.",
            ),
          ],
        },
        {
          slug: "hire-purchase-costs",
          title: "Hire-purchase costs",
          summary:
            "Calculate a hire-purchase total from its deposit and instalments, then compare it with the cash price.",
          lesson: {
            objectives: [
              "Identify the deposit and instalment parts of a hire-purchase agreement",
              "Find the total hire-purchase cost",
              "Compare hire-purchase and cash prices",
            ],
            explanation: [
              "A hire-purchase buyer pays a deposit first and then pays regular instalments. The total amount paid is the deposit plus all the instalments. If the instalments are equal, multiply one instalment by the number of instalments before adding the deposit.",
              "To compare with a cash price, subtract the cash price from the total hire-purchase cost. This difference is the extra cost of paying by hire purchase. Read whether the stated instalment is weekly, monthly or another period and use the number of payments given.",
            ],
            keyFacts: [
              {
                title: "Total hire-purchase cost",
                statement:
                  "Total $=$ deposit $+$ (number of instalments $\\times$ amount of each instalment).",
              },
              {
                title: "Extra cost",
                statement: "Extra paid $=$ hire-purchase total $-$ cash price.",
              },
            ],
            workedExample: {
              problem:
                "A bicycle has a deposit of KSh 2,000 and 10 monthly instalments of KSh 900. Find its hire-purchase total.",
              steps: [
                "Instalments total $=10\\times900=$ KSh 9,000",
                "Hire-purchase total $=2{,}000+9{,}000$",
                "Total $=$ KSh 11,000",
              ],
              answer: "KSh 11,000",
            },
            commonMistakes: [
              "Leaving out the deposit",
              "Adding only one instalment instead of all instalments",
              "Subtracting the cash price when asked for the hire-purchase total",
            ],
            realLifeLink:
              "Comparing payment plans helps families budget for a bicycle, household item or school equipment.",
          },
          questions: [
            q(
              "g8xb-hire-1",
              "foundation",
              2,
              "A radio costs a deposit of KSh 1,500 followed by 8 instalments of KSh 500. Find the total hire-purchase price.",
              {
                type: "mcq",
                options: ["KSh 4,000", "KSh 5,500", "KSh 4,500", "KSh 8,000"],
                correctIndex: 1,
              },
              {
                kind: "principle",
                title: "Hire-purchase total",
                statement: "Add the deposit to the sum of all instalments.",
              },
              [
                {
                  working: "$8\\times500=$ KSh 4,000",
                  reasoning: "Find the cost of all eight instalments.",
                  marks: "M1",
                },
                {
                  working: "$1{,}500+4{,}000=$ KSh 5,500",
                  reasoning: "The deposit is also part of the amount paid.",
                  marks: "A1",
                },
              ],
              "KSh 5,500",
            ),
            q(
              "g8xb-hire-2",
              "standard",
              2,
              "A phone requires a deposit of KSh 3,000 and 12 monthly instalments of KSh 1,250. Find the total hire-purchase price.",
              { type: "numeric", value: 18000, unit: "KSh" },
              {
                kind: "principle",
                title: "Hire-purchase total",
                statement: "Total $=$ deposit $+$ instalments paid.",
              },
              [
                {
                  working: "$12\\times1{,}250=$ KSh 15,000",
                  reasoning:
                    "Multiply each instalment by the number of months.",
                  marks: "M1",
                },
                {
                  working: "$15{,}000+3{,}000=$ KSh 18,000",
                  reasoning: "Add the deposit to the instalment total.",
                  marks: "A1",
                },
              ],
              "KSh 18,000",
            ),
            q(
              "g8xb-hire-3",
              "standard",
              2,
              "A cooker costs KSh 24,000 for cash. On hire purchase the deposit is KSh 4,000 followed by 10 instalments of KSh 2,300. How much more is paid by hire purchase?",
              { type: "numeric", value: 3000, unit: "KSh" },
              {
                kind: "principle",
                title: "Price comparison",
                statement:
                  "Extra paid by hire purchase equals its total price minus the cash price.",
              },
              [
                {
                  working:
                    "Hire-purchase total $=4{,}000+10\\times2{,}300=$ KSh 27,000",
                  reasoning: "Add the deposit and all ten instalments.",
                  marks: "M1",
                },
                {
                  working: "$27{,}000-24{,}000=$ KSh 3,000",
                  reasoning: "Subtract the cash price to find the extra cost.",
                  marks: "A1",
                },
              ],
              "KSh 3,000 more",
            ),
            q(
              "g8xb-hire-4",
              "advanced",
              3,
              "A school buys a photocopier for KSh 80,000 cash or pays KSh 15,000 deposit and 24 monthly instalments of KSh 3,200. Find the total hire-purchase cost and the extra amount compared with cash.",
              {
                type: "text",
                accepted: [
                  "KSh 91,800 total; KSh 11,800 extra",
                  "91,800 shillings total; 11,800 shillings more",
                ],
              },
              {
                kind: "principle",
                title: "Hire-purchase comparison",
                statement:
                  "Total is deposit plus all instalments; extra is the total minus the cash price.",
              },
              [
                {
                  working: "$24\\times3{,}200=$ KSh 76,800",
                  reasoning: "Calculate the cost of all monthly instalments.",
                  marks: "M1",
                },
                {
                  working: "$76{,}800+15{,}000=$ KSh 91,800",
                  reasoning:
                    "Add the deposit to obtain the complete hire-purchase cost.",
                  marks: "M1",
                },
                {
                  working: "$91{,}800-80{,}000=$ KSh 11,800 extra",
                  reasoning:
                    "Compare like total prices by subtracting the cash price.",
                  marks: "A1",
                },
              ],
              "Hire-purchase cost: KSh 91,800; extra paid: KSh 11,800.",
            ),
          ],
        },
        {
          slug: "profit-and-loss-percentages",
          title: "Profit and loss percentages",
          summary:
            "Calculate profit or loss as a percentage of cost price and distinguish it from the selling price.",
          lesson: {
            objectives: [
              "Find profit or loss from cost and selling prices",
              "Calculate profit or loss percentage using cost price as the base",
              "Find a selling price from a stated percentage",
            ],
            explanation: [
              "Profit occurs when selling price is greater than cost price; loss occurs when selling price is lower. The amount is the positive difference between those prices. The percentage is measured against the original cost price, because it describes the gain or loss relative to what the trader paid.",
              "Use $\\text{profit percent}=\\frac{\\text{profit}}{\\text{cost price}}\\times100\\%$ and the same denominator for loss percent. To find a selling price after a profit of $p\\%$, multiply cost by $1+\\frac{p}{100}$; for a loss, multiply by $1-\\frac{p}{100}$.",
            ],
            keyFacts: [
              {
                title: "Profit or loss",
                statement:
                  "Profit $=$ selling price $-$ cost price; loss $=$ cost price $-$ selling price.",
              },
              {
                title: "Percentage base",
                statement:
                  "$\\text{profit or loss percent}=\\frac{\\text{profit or loss}}{\\text{cost price}}\\times100\\%$.",
              },
            ],
            workedExample: {
              problem:
                "A trader buys a bag for KSh 800 and sells it for KSh 1,000. Find the profit percentage.",
              steps: [
                "Profit $=1{,}000-800=$ KSh 200",
                "Profit percentage $=\\frac{200}{800}\\times100\\%$",
                "Percentage $=25\\%$",
              ],
              answer: "$25\\%$ profit",
            },
            commonMistakes: [
              "Using selling price as the percentage base",
              "Calling the full selling price the profit",
              "Using the profit factor for a loss",
            ],
            realLifeLink:
              "Profit and loss percentages help a market trader set prices and check whether a sale covers the cost of stock.",
          },
          questions: [
            q(
              "g8xb-profit-1",
              "foundation",
              2,
              "A trader buys a basket for KSh 600 and sells it for KSh 750. Find the profit.",
              {
                type: "mcq",
                options: ["KSh 150", "KSh 600", "KSh 750", "KSh 1,350"],
                correctIndex: 0,
              },
              {
                kind: "definition",
                title: "Profit",
                statement:
                  "Profit is the amount by which selling price exceeds cost price.",
              },
              [
                {
                  working: "Profit $=750-600$",
                  reasoning:
                    "Subtract the amount paid from the amount received.",
                  marks: "M1",
                },
                {
                  working: "Profit $=$ KSh 150",
                  reasoning:
                    "The selling price is higher, so the difference is a profit.",
                  marks: "A1",
                },
              ],
              "KSh 150 profit",
            ),
            q(
              "g8xb-profit-2",
              "standard",
              2,
              "A trader buys a sack of maize for KSh 2,400 and sells it for KSh 3,000. Find the profit percentage.",
              { type: "numeric", value: 25, unit: "%" },
              {
                kind: "formula",
                title: "Profit percentage",
                statement:
                  "$\\text{profit percent}=\\frac{\\text{profit}}{\\text{cost price}}\\times100\\%$.",
              },
              [
                {
                  working: "Profit $=3{,}000-2{,}400=$ KSh 600",
                  reasoning:
                    "Find the gain by subtracting cost from selling price.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{600}{2{,}400}\\times100\\%=25\\%$",
                  reasoning: "Use cost price as the percentage base.",
                  marks: "A1",
                },
              ],
              "$25\\%$ profit",
            ),
            q(
              "g8xb-profit-3",
              "standard",
              2,
              "A shop buys a kettle for KSh 1,500 and sells it for KSh 1,350. Find the loss percentage.",
              { type: "numeric", value: 10, unit: "%" },
              {
                kind: "formula",
                title: "Loss percentage",
                statement:
                  "$\\text{loss percent}=\\frac{\\text{loss}}{\\text{cost price}}\\times100\\%$.",
              },
              [
                {
                  working: "Loss $=1{,}500-1{,}350=$ KSh 150",
                  reasoning:
                    "Cost exceeds selling price, so subtract selling price from cost.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{150}{1{,}500}\\times100\\%=10\\%$",
                  reasoning: "Compare the loss with the original cost price.",
                  marks: "A1",
                },
              ],
              "$10\\%$ loss",
            ),
            q(
              "g8xb-profit-4",
              "advanced",
              3,
              "A trader buys a school bag for KSh 1,600 and marks it to earn a 15% profit on cost. Find the selling price.",
              { type: "numeric", value: 1840, unit: "KSh" },
              {
                kind: "formula",
                title: "Selling price after profit",
                statement:
                  "Selling price $=$ cost price $+$ profit; profit $=\\frac{p}{100}$ of cost price.",
              },
              [
                {
                  working: "Profit $=\\frac{15}{100}\\times1{,}600=$ KSh 240",
                  reasoning:
                    "Calculate the stated profit percentage of the cost price.",
                  marks: "M1",
                },
                {
                  working: "Selling price $=1{,}600+240$",
                  reasoning: "A profit is added to the trader's cost.",
                  marks: "M1",
                },
                {
                  working: "Selling price $=$ KSh 1,840",
                  reasoning: "Evaluate the sum to obtain the amount charged.",
                  marks: "A1",
                },
              ],
              "KSh 1,840",
            ),
          ],
        },
      ],
    },
  },
};
