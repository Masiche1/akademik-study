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

export const geometryExtras: GradeExtras = {
  geometry: {
    concepts: {
      "geometrical-constructions": [
        {
          slug: "constructing-regular-hexagons",
          title: "Constructing a regular hexagon",
          summary:
            "Use a compass and ruler to construct a regular hexagon from its side length or circumcircle.",
          lesson: {
            objectives: [
              "Use equal compass steps to mark six vertices",
              "Construct a regular hexagon inside a circle",
              "Check that the hexagon has six equal sides",
            ],
            explanation: [
              "A regular hexagon has six equal sides and six equal interior angles. A useful property is that the side length of a regular hexagon inscribed in a circle equals the circle's radius. This lets a compass set to the radius step exactly around the circumference to locate its six vertices.",
              "Draw a circle, mark one point on it, and keep the compass opening fixed at the radius. Step this length around the circumference to mark the other five points, then join consecutive points with a ruler. Keeping the compass width unchanged is what makes the six sides equal; estimate neither the divisions nor the angles by eye.",
            ],
            keyFacts: [
              {
                title: "Hexagon angles",
                statement:
                  "Each interior angle of a regular hexagon is $120^\\circ$.",
              },
              {
                title: "Inscribed hexagon",
                statement:
                  "For a regular hexagon inscribed in a circle, each side equals the circle's radius.",
              },
            ],
            workedExample: {
              problem:
                "Describe how to construct a regular hexagon inscribed in a circle of radius 3 cm.",
              steps: [
                "Draw a circle of radius 3 cm and choose a point on its circumference",
                "Set the compass to 3 cm and step off six consecutive points around the circumference",
                "Join adjacent points using a ruler",
              ],
              answer: "A regular hexagon with six equal 3 cm sides",
            },
            commonMistakes: [
              "Changing the compass width while marking vertices",
              "Placing a vertex off the circle",
              "Joining non-adjacent points instead of consecutive points",
            ],
            realLifeLink:
              "Regular hexagon construction supports accurate patterns for tiles, nuts and decorative designs.",
          },
          questions: [
            q(
              "g8xb-hex-1",
              "foundation",
              2,
              "A regular hexagon is inscribed in a circle of radius 5 cm. What is the length of each side?",
              {
                type: "mcq",
                options: ["$2.5$ cm", "$5$ cm", "$10$ cm", "$30$ cm"],
                correctIndex: 1,
              },
              {
                kind: "property",
                title: "Inscribed regular hexagon",
                statement:
                  "The side of a regular hexagon inscribed in a circle equals the circle's radius.",
              },
              [
                {
                  working: "Side length $=$ radius",
                  reasoning:
                    "Each side forms an equilateral triangle with two radii.",
                  marks: "B1",
                },
                {
                  working: "$5$ cm",
                  reasoning: "The given radius is 5 cm, so each side is 5 cm.",
                  marks: "B1",
                },
              ],
              "$5$ cm",
            ),
            q(
              "g8xb-hex-2",
              "standard",
              2,
              "A circle has radius 4 cm. How many compass steps of length 4 cm are needed to mark all the vertices of an inscribed regular hexagon?",
              { type: "numeric", value: 6, unit: "steps" },
              {
                kind: "property",
                title: "Hexagon vertices",
                statement:
                  "A regular hexagon has six vertices, and its side length equals the radius of its circumcircle.",
              },
              [
                {
                  working: "Step off the radius once for each side",
                  reasoning:
                    "Each compass step marks the next adjacent vertex.",
                  marks: "M1",
                },
                {
                  working: "Six steps",
                  reasoning: "Six equal sides close the regular hexagon.",
                  marks: "A1",
                },
              ],
              "6 steps",
            ),
            q(
              "g8xb-hex-3",
              "standard",
              2,
              "A regular hexagon has perimeter 48 cm. Find the length of one side.",
              { type: "numeric", value: 8, unit: "cm" },
              {
                kind: "property",
                title: "Equal sides",
                statement:
                  "A regular hexagon has six equal sides, so its perimeter is six times one side.",
              },
              [
                {
                  working: "$48\\div6$",
                  reasoning: "Share the perimeter equally among six sides.",
                  marks: "M1",
                },
                {
                  working: "$8$ cm",
                  reasoning: "Each side has length 8 cm.",
                  marks: "A1",
                },
              ],
              "$8$ cm",
            ),
            q(
              "g8xb-hex-4",
              "advanced",
              3,
              "A learner draws a circle of radius 6 cm and uses the compass set to 6 cm to mark six consecutive points on its circumference. Explain why joining adjacent points gives a regular hexagon, and state its side length.",
              {
                type: "text",
                accepted: [
                  "six equal compass steps mark six equal chords; adjacent points make six equal sides of 6 cm",
                  "the radius equals each chord; six equal sides, each 6 cm",
                ],
              },
              {
                kind: "property",
                title: "Equal chords from the radius",
                statement:
                  "Stepping the radius around a circle marks equal chords; six such chords form the six sides of an inscribed regular hexagon.",
              },
              [
                {
                  working:
                    "Each compass step has length 6 cm and forms one chord",
                  reasoning:
                    "The compass width remains fixed, so all six adjacent chords are equal.",
                  marks: "M1",
                },
                {
                  working: "Six chords close around the circumference",
                  reasoning: "There are six consecutive sides and vertices.",
                  marks: "M1",
                },
                {
                  working: "Each side is 6 cm",
                  reasoning:
                    "In an inscribed regular hexagon each side equals the circle radius.",
                  marks: "A1",
                },
              ],
              "A regular hexagon with six equal sides of 6 cm",
            ),
          ],
        },
      ],
      "coordinates-and-graphs": [
        {
          slug: "plotting-linear-equations-and-intersections",
          title: "Plotting linear equations and finding intersections",
          summary:
            "Complete value tables to draw straight-line graphs, then identify coordinates where two graphs meet.",
          lesson: {
            objectives: [
              "Generate coordinates from a linear rule",
              "Plot a straight-line graph using a table of values",
              "Read the intersection of two straight-line graphs",
            ],
            explanation: [
              "For an equation such as $y=2x+1$, choose several values of $x$ and substitute them to calculate the matching values of $y$. Each result is an ordered pair $(x,y)$. Plot the points carefully using equal axis intervals and join them with a straight line because the relationship is linear.",
              "The intersection of two graphs is the point that lies on both lines, so its coordinates satisfy both relationships. Read the horizontal and vertical coordinates from the axes. If a graph is drawn from a table, use the same scale and label each axis before interpreting points.",
            ],
            keyFacts: [
              {
                title: "Value table",
                statement:
                  "Substitute each chosen $x$ into the rule to obtain its corresponding $y$.",
              },
              {
                title: "Intersection",
                statement:
                  "At an intersection, both graph relationships have the same $(x,y)$ coordinates.",
              },
            ],
            workedExample: {
              problem: "For $y=2x+1$, find the coordinates when $x=0,1,2$.",
              steps: [
                "At $x=0$, $y=2(0)+1=1$, giving $(0,1)$",
                "At $x=1$, $y=2(1)+1=3$, giving $(1,3)$",
                "At $x=2$, $y=2(2)+1=5$, giving $(2,5)$",
              ],
              answer: "$(0,1)$, $(1,3)$ and $(2,5)$",
            },
            commonMistakes: [
              "Writing coordinates in $(y,x)$ order",
              "Using inconsistent intervals on graph axes",
              "Assuming the intersection's coordinate is only its $x$-value",
            ],
            realLifeLink:
              "Straight-line graphs can compare a matatu fare with distance or show how savings change over time.",
          },
          questions: [
            q(
              "g8xb-line-1",
              "foundation",
              2,
              "For $y=3x+2$, find $y$ when $x=2$.",
              {
                type: "mcq",
                options: ["$6$", "$8$", "$7$", "$5$"],
                correctIndex: 1,
              },
              {
                kind: "principle",
                title: "Substitution",
                statement:
                  "Replace the variable by its given value and evaluate the expression.",
              },
              [
                {
                  working: "$y=3(2)+2$",
                  reasoning: "Substitute $x=2$ into the given rule.",
                  marks: "M1",
                },
                {
                  working: "$y=8$",
                  reasoning: "Multiply before adding 2.",
                  marks: "A1",
                },
              ],
              "$y=8$",
            ),
            q(
              "g8xb-line-2",
              "standard",
              2,
              "Complete the value of $y$ for $x=0,1,2$ using $y=2x+1$. What is the coordinate when $x=2$?",
              { type: "text", accepted: ["(2,5)", "x=2, y=5", "(2, 5)"] },
              {
                kind: "convention",
                title: "Ordered pair",
                statement:
                  "Coordinates are written $(x,y)$, with the horizontal value first.",
              },
              [
                {
                  working: "$y=2(2)+1=5$",
                  reasoning:
                    "Substitute the selected $x$-value in the equation.",
                  marks: "M1",
                },
                {
                  working: "$(2,5)$",
                  reasoning:
                    "Pair the chosen $x$ value with its calculated $y$ value.",
                  marks: "A1",
                },
              ],
              "$(2,5)$",
            ),
            q(
              "g8xb-line-3",
              "standard",
              2,
              "Two straight lines meet at the point where $y=x+2$ and $y=6-x$. Find the $x$-coordinate of their intersection.",
              { type: "numeric", value: 2 },
              {
                kind: "principle",
                title: "Intersection",
                statement:
                  "At an intersection the two expressions for $y$ are equal.",
              },
              [
                {
                  working: "$x+2=6-x$",
                  reasoning:
                    "Set the two $y$-values equal because both lines pass through the same point.",
                  marks: "M1",
                },
                {
                  working: "$2x=4$, so $x=2$",
                  reasoning: "Collect the $x$ terms and divide by 2.",
                  marks: "A1",
                },
              ],
              "$x=2$",
            ),
            q(
              "g8xb-line-4",
              "advanced",
              3,
              "A learner plots the lines $y=2x+1$ and $y=-x+7$. Find the coordinates of their intersection.",
              { type: "text", accepted: ["(2,5)", "x=2, y=5", "(2, 5)"] },
              {
                kind: "principle",
                title: "Intersection coordinates",
                statement:
                  "At an intersection, the two line equations give the same $y$ for the same $x$.",
              },
              [
                {
                  working: "$2x+1=-x+7$",
                  reasoning:
                    "Equate the two expressions for $y$ at their common point.",
                  marks: "M1",
                },
                {
                  working: "$3x=6$, so $x=2$; then $y=2(2)+1=5$",
                  reasoning:
                    "Solve for $x$, then substitute it into either line equation.",
                  marks: "M1",
                },
                {
                  working: "Intersection $(2,5)$",
                  reasoning:
                    "Write the common horizontal and vertical coordinates as an ordered pair.",
                  marks: "A1",
                },
              ],
              "$(2,5)$",
            ),
          ],
        },
      ],
      "scale-drawing": [
        {
          slug: "scale-and-area-on-maps",
          title: "Scale and area on maps",
          summary:
            "Use a map scale to convert ground lengths and find the real area represented by a scaled plan.",
          lesson: {
            objectives: [
              "Interpret a ratio scale with matching units",
              "Convert map lengths to actual lengths",
              "Use converted lengths to calculate actual area",
            ],
            explanation: [
              "A ratio scale such as $1:20{,}000$ means one unit on the map represents 20,000 of the same units on the ground. If the map length is in centimetres, the actual length first comes out in centimetres; convert to metres or kilometres only after scaling.",
              "For a rectangular map region, convert both perpendicular dimensions using the scale and then multiply them for actual area. Alternatively, area scales by the square of the length scale, but converting each side separately is often easier to check. A length scale factor must not be applied to area just once.",
            ],
            keyFacts: [
              {
                title: "Ratio scale",
                statement:
                  "$1:n$ means each map unit corresponds to $n$ ground units of the same kind.",
              },
              {
                title: "Area",
                statement:
                  "Find actual area by converting both actual lengths, then multiply; area grows by the square of the length scale factor.",
              },
            ],
            workedExample: {
              problem:
                "A rectangular field is 4 cm by 3 cm on a map at scale $1:10{,}000$. Find its actual area in hectares. Use $10{,}000$ m$^2=1$ ha.",
              steps: [
                "Actual sides: $4\\times10{,}000=40{,}000$ cm $=400$ m; $3\\times10{,}000=30{,}000$ cm $=300$ m",
                "Actual area $=400\\times300=120{,}000$ m$^2$",
                "$120{,}000\\div10{,}000=12$ ha",
              ],
              answer: "$12$ ha",
            },
            commonMistakes: [
              "Combining centimetres with metres before converting",
              "Multiplying map area by the length scale only once",
              "Forgetting to convert square metres to hectares when asked",
            ],
            realLifeLink:
              "Map area calculations support land planning for farms, school compounds and community facilities.",
          },
          questions: [
            q(
              "g8xb-maparea-1",
              "foundation",
              2,
              "A map uses scale $1:10{,}000$. What ground distance does 2 cm represent?",
              {
                type: "mcq",
                options: ["$20$ m", "$200$ m", "$2$ km", "$20$ km"],
                correctIndex: 1,
              },
              {
                kind: "definition",
                title: "Ratio scale",
                statement:
                  "$1:10{,}000$ means 1 cm on the map represents 10,000 cm on the ground.",
              },
              [
                {
                  working: "$2\\times10{,}000=20{,}000$ cm",
                  reasoning: "Multiply map length by the scale ratio.",
                  marks: "M1",
                },
                {
                  working: "$20{,}000$ cm $=200$ m",
                  reasoning:
                    "Convert centimetres to metres by dividing by 100.",
                  marks: "A1",
                },
              ],
              "$200$ m",
            ),
            q(
              "g8xb-maparea-2",
              "standard",
              2,
              "A rectangular school plot measures 5 cm by 4 cm on a plan at scale $1:2{,}000$. Find its actual area in square metres.",
              { type: "numeric", value: 8000, unit: "m^2" },
              {
                kind: "principle",
                title: "Scaled area",
                statement:
                  "Convert both map dimensions to actual lengths before finding rectangular area.",
              },
              [
                {
                  working:
                    "$5$ cm $\\to 10{,}000$ cm $=100$ m; $4$ cm $\\to 8{,}000$ cm $=80$ m",
                  reasoning:
                    "Apply the scale to each dimension and convert to metres.",
                  marks: "M1",
                },
                {
                  working: "$100\\times80=8{,}000$ m$^2$",
                  reasoning:
                    "Multiply the actual perpendicular sides to obtain the real area.",
                  marks: "A1",
                },
              ],
              "$8{,}000$ m$^2$",
            ),
            q(
              "g8xb-maparea-3",
              "standard",
              2,
              "On a map with scale $1:50{,}000$, a road is 6 cm long. Find its actual length in kilometres.",
              { type: "numeric", value: 3, unit: "km" },
              {
                kind: "principle",
                title: "Ratio scale",
                statement:
                  "Multiply map distance by the ratio and then convert the same-unit ground distance.",
              },
              [
                {
                  working: "$6\\times50{,}000=300{,}000$ cm",
                  reasoning: "The scale gives ground distance in centimetres.",
                  marks: "M1",
                },
                {
                  working: "$300{,}000$ cm $=3$ km",
                  reasoning: "There are 100,000 cm in one kilometre.",
                  marks: "A1",
                },
              ],
              "$3$ km",
            ),
            q(
              "g8xb-maparea-4",
              "advanced",
              3,
              "A rectangular shamba measures 6 cm by 4 cm on a map at scale $1:5{,}000$. Find its actual area in hectares. Use $10{,}000$ m$^2=1$ ha.",
              { type: "numeric", value: 6, unit: "ha" },
              {
                kind: "principle",
                title: "Scale and area",
                statement:
                  "Scale both lengths to actual dimensions, find area, then convert square metres to hectares.",
              },
              [
                {
                  working: "$6$ cm $\\to 300$ m; $4$ cm $\\to 200$ m",
                  reasoning:
                    "Multiply map centimetres by 5,000, then convert centimetres to metres.",
                  marks: "M1",
                },
                {
                  working: "$300\\times200=60{,}000$ m$^2$",
                  reasoning: "Multiply the actual rectangular dimensions.",
                  marks: "M1",
                },
                {
                  working: "$60{,}000\\div10{,}000=6$ ha",
                  reasoning:
                    "Convert square metres to hectares using the stated equivalence.",
                  marks: "A1",
                },
              ],
              "$6$ ha",
            ),
          ],
        },
      ],
      "common-solids": [
        {
          slug: "nets-of-prisms-and-pyramids",
          title: "Nets of prisms and pyramids",
          summary:
            "Recognise how two-dimensional faces join in a net to form a prism or pyramid.",
          lesson: {
            objectives: [
              "Identify the faces in prism and pyramid nets",
              "Relate prism cross-sections to rectangular side faces",
              "Check that faces meet along matching edges",
            ],
            explanation: [
              "A net is a flat arrangement of the faces of a solid that can be folded along its edges. A triangular prism net has two congruent triangular ends and three rectangular side faces. A square-based pyramid net has one square base and four triangles, one attached to each side of the base.",
              "When choosing a net, count the required faces and check that neighbouring edges have compatible lengths. In a prism, the rectangles wrap around the cross-section and the two matching ends close it. In a pyramid, the triangular faces meet at a common apex when folded.",
            ],
            keyFacts: [
              {
                title: "Prism net",
                statement:
                  "A prism has two congruent ends and one rectangle for each side of its end cross-section.",
              },
              {
                title: "Pyramid net",
                statement:
                  "A pyramid net has one base and triangular faces meeting at an apex.",
              },
            ],
            workedExample: {
              problem:
                "How many rectangles and triangles are in a net of a triangular prism?",
              steps: [
                "A triangular prism has two triangular ends",
                "Its triangular cross-section has three sides, so it has three rectangular side faces",
                "Net: two triangles and three rectangles",
              ],
              answer: "3 rectangles and 2 triangles",
            },
            commonMistakes: [
              "Using one triangular end instead of two for a prism",
              "Giving a square-based pyramid three triangular side faces",
              "Assuming any arrangement of the right number of faces will fold correctly",
            ],
            realLifeLink:
              "Nets help learners plan and assemble cartons and folded paper models before cutting materials.",
          },
          questions: [
            q(
              "g8xb-net-1",
              "foundation",
              2,
              "Which faces make up a net of a triangular prism?",
              {
                type: "mcq",
                options: [
                  "Two triangles and three rectangles",
                  "One triangle and three rectangles",
                  "Two squares and four triangles",
                  "One square and four rectangles",
                ],
                correctIndex: 0,
              },
              {
                kind: "property",
                title: "Triangular prism",
                statement:
                  "A triangular prism has two triangular ends and one rectangular face for each of the triangle's three sides.",
              },
              [
                {
                  working: "Two triangular ends",
                  reasoning: "Every prism has two congruent ends.",
                  marks: "B1",
                },
                {
                  working: "Three rectangular side faces",
                  reasoning:
                    "The triangular end has three sides, so the prism has three side faces.",
                  marks: "B1",
                },
              ],
              "Two triangles and three rectangles",
            ),
            q(
              "g8xb-net-2",
              "standard",
              2,
              "How many triangular faces are in the net of a square-based pyramid?",
              { type: "numeric", value: 4, unit: "triangles" },
              {
                kind: "property",
                title: "Square-based pyramid",
                statement:
                  "A square-based pyramid has one triangular face attached to each of its four base edges.",
              },
              [
                {
                  working: "A square has four edges",
                  reasoning:
                    "Each base edge supports one sloping triangular face.",
                  marks: "M1",
                },
                {
                  working: "Four triangles",
                  reasoning: "There are four edges on the square base.",
                  marks: "A1",
                },
              ],
              "4 triangles",
            ),
            q(
              "g8xb-net-3",
              "standard",
              2,
              "A pentagonal prism has a pentagonal cross-section. How many rectangular side faces are in its net?",
              { type: "numeric", value: 5, unit: "rectangles" },
              {
                kind: "property",
                title: "Prism side faces",
                statement:
                  "A prism has one rectangular side face for every side of its polygonal cross-section.",
              },
              [
                {
                  working: "A pentagon has 5 sides",
                  reasoning:
                    "Count the sides around the prism's end cross-section.",
                  marks: "M1",
                },
                {
                  working: "5 rectangles",
                  reasoning:
                    "Each side corresponds to one rectangle in the net.",
                  marks: "A1",
                },
              ],
              "5 rectangles",
            ),
            q(
              "g8xb-net-4",
              "advanced",
              3,
              "A net consists of one square and four congruent triangles, each attached to a different side of the square. Name the solid formed and state its total number of faces.",
              {
                type: "text",
                accepted: [
                  "square-based pyramid; 5 faces",
                  "square pyramid; five faces",
                  "square based pyramid with five faces",
                ],
              },
              {
                kind: "property",
                title: "Pyramid net",
                statement:
                  "A square base with four triangular side faces folds into a square-based pyramid.",
              },
              [
                {
                  working:
                    "Identify one square base and four triangular side faces",
                  reasoning:
                    "The face types and arrangement match a pyramid with a square base.",
                  marks: "B1",
                },
                {
                  working: "Solid is a square-based pyramid",
                  reasoning: "Its triangular faces fold to meet at one apex.",
                  marks: "B1",
                },
                {
                  working: "Total faces $=1+4=5$",
                  reasoning: "Count the base and all four triangles.",
                  marks: "A1",
                },
              ],
              "A square-based pyramid with 5 faces",
            ),
          ],
        },
        {
          slug: "eulers-formula-for-polyhedra",
          title: "Euler's formula for polyhedra",
          summary:
            "Use the relationship between faces, vertices and edges to check or find a missing count for a polyhedron.",
          lesson: {
            objectives: [
              "State Euler's formula for a convex polyhedron",
              "Find a missing number of faces, vertices or edges",
              "Check familiar solids using the relationship",
            ],
            explanation: [
              "For a convex polyhedron, the number of faces $F$, vertices $V$ and edges $E$ are linked by Euler's formula $F+V-E=2$. A face is a flat surface, a vertex is a corner, and an edge is where two faces meet.",
              "Substitute the two known counts and solve for the missing one. For example, if faces and vertices are known, rearrange to $E=F+V-2$. The formula can check counts for familiar solids, but it applies to convex polyhedra rather than curved solids such as cylinders or spheres.",
            ],
            keyFacts: [
              {
                title: "Euler's formula",
                statement: "$F+V-E=2$ for a convex polyhedron.",
              },
              {
                title: "Rearranged",
                statement: "$E=F+V-2$; $V=E-F+2$; $F=E-V+2$.",
              },
            ],
            workedExample: {
              problem:
                "A cube has 6 faces and 8 vertices. Use Euler's formula to find its number of edges.",
              steps: ["$F+V-E=2$", "$6+8-E=2$", "$E=12$"],
              answer: "12 edges",
            },
            commonMistakes: [
              "Adding edges instead of subtracting them in $F+V-E=2$",
              "Mixing up vertices and faces",
              "Applying the formula to a curved solid as though it were a polyhedron",
            ],
            realLifeLink:
              "Euler's formula is a quick way to check counts when studying boxes, building frames and polyhedral models.",
          },
          questions: [
            q(
              "g8xb-euler-1",
              "foundation",
              2,
              "A cube has 6 faces and 8 vertices. Use $F+V-E=2$ to find the number of edges.",
              {
                type: "mcq",
                options: ["$12$", "$14$", "$16$", "$24$"],
                correctIndex: 0,
              },
              {
                kind: "law",
                title: "Euler's formula",
                statement: "$F+V-E=2$ for a convex polyhedron.",
              },
              [
                {
                  working: "$6+8-E=2$",
                  reasoning: "Substitute the known faces and vertices.",
                  marks: "M1",
                },
                {
                  working: "$E=12$",
                  reasoning: "Rearrange the equation to find the edge count.",
                  marks: "A1",
                },
              ],
              "12 edges",
            ),
            q(
              "g8xb-euler-2",
              "standard",
              2,
              "A convex polyhedron has 5 faces and 9 edges. How many vertices does it have?",
              { type: "numeric", value: 6, unit: "vertices" },
              {
                kind: "law",
                title: "Euler's formula",
                statement: "$F+V-E=2$.",
              },
              [
                {
                  working: "$5+V-9=2$",
                  reasoning:
                    "Substitute the known numbers into Euler's formula.",
                  marks: "M1",
                },
                {
                  working: "$V=6$",
                  reasoning: "Solve the equation for the number of vertices.",
                  marks: "A1",
                },
              ],
              "6 vertices",
            ),
            q(
              "g8xb-euler-3",
              "standard",
              2,
              "A convex polyhedron has 8 vertices and 12 edges. How many faces does it have?",
              { type: "numeric", value: 6, unit: "faces" },
              {
                kind: "law",
                title: "Euler's formula",
                statement: "$F+V-E=2$.",
              },
              [
                {
                  working: "$F+8-12=2$",
                  reasoning: "Substitute the vertex and edge counts.",
                  marks: "M1",
                },
                {
                  working: "$F=6$",
                  reasoning: "Rearrange to obtain the number of faces.",
                  marks: "A1",
                },
              ],
              "6 faces",
            ),
            q(
              "g8xb-euler-4",
              "advanced",
              3,
              "A convex polyhedron has 7 faces and 15 edges. Use Euler's formula to find the number of vertices, then state whether a proposed count of 9 vertices is correct.",
              {
                type: "text",
                accepted: [
                  "V=10; no, 9 is incorrect",
                  "10 vertices; 9 is not correct",
                  "10; no",
                ],
              },
              {
                kind: "law",
                title: "Euler's formula",
                statement: "$F+V-E=2$ for a convex polyhedron.",
              },
              [
                {
                  working: "$7+V-15=2$",
                  reasoning:
                    "Substitute the given faces and edges into Euler's formula.",
                  marks: "M1",
                },
                {
                  working: "$V=10$",
                  reasoning: "Solve $V-8=2$ to find the required vertex count.",
                  marks: "M1",
                },
                {
                  working: "9 is not correct",
                  reasoning:
                    "The formula requires 10 vertices, so 9 does not satisfy the relationship.",
                  marks: "A1",
                },
              ],
              "10 vertices; a count of 9 vertices is incorrect.",
            ),
          ],
        },
      ],
    },
  },
};
