import type { GradeExtras } from "../../types.ts";
import { concept } from "./_shared.ts";

/** Additional Grade 5 concepts and sub-strands (part b). */
export const extras: GradeExtras = {
  measurement: {
    concepts: {
      length: [
        concept({
          slug: "perimeter-squares-rectangles-composite-shapes",
          title: "Perimeter of rectangles, squares and combined shapes",
          summary:
            "Find the distance around rectangles, squares and simple joined shapes by adding boundary lengths once.",
          principles: [
            {
              kind: "definition",
              title: "Perimeter",
              statement:
                "Perimeter is the total distance around the outside boundary of a flat shape.",
            },
            {
              kind: "formula",
              title: "Rectangle and square perimeter",
              statement:
                "$P = 2(l + w)$ for a rectangle and $P = 4s$ for a square.",
            },
            {
              kind: "principle",
              title: "Combined shapes",
              statement:
                "Add only lengths on the outside boundary; do not count shared inside edges.",
            },
          ],
          lesson: {
            objectives: [
              "Find the perimeter of a square or rectangle",
              "Add labelled outside sides of a combined shape",
              "Distinguish perimeter from area",
            ],
            explanation: [
              "Perimeter measures the length of the boundary, so it uses ordinary units such as centimetres or metres. For a rectangle, opposite sides are equal: add length, width, length and width, or use $2(l+w)$. A square has four equal sides, so its perimeter is four times one side.",
              "For a shape made by joining rectangles, trace the outside edge all the way around and add those lengths. A shared edge inside the shape is not part of the outside boundary and must not be counted. If a side is not labelled, use the given dimensions to find it before adding.",
              "Perimeter answers 'how far around?' while area answers 'how much surface inside?'. A fence uses perimeter; paving uses area. Keep the units as length units, not square units.",
            ],
            keyFacts: [
              { title: "Rectangle", statement: "$P = 2(l+w)$" },
              { title: "Square", statement: "$P = 4s$" },
              {
                title: "Boundary",
                statement:
                  "Count outside edges only; perimeter is measured in units such as cm or m.",
              },
            ],
            workedExample: {
              problem:
                "A rectangular pen is 9 m long and 4 m wide. Find the length of fencing needed around it.",
              steps: [
                "Opposite sides are equal, so the sides are 9 m, 4 m, 9 m and 4 m.",
                "Add the boundary: 9 + 4 + 9 + 4 = 26 m.",
              ],
              answer: "26 m of fencing",
            },
            commonMistakes: [
              "Multiplying length by width, which finds area rather than perimeter",
              "Counting a shared internal edge of a joined shape",
              "Giving an answer in square units",
            ],
            realLifeLink:
              "A family can calculate how much wire is needed to fence a rectangular kitchen garden.",
          },
          questions: [
            {
              key: "g5xb-perimeter-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "A square garden has sides of 7 m. What is its perimeter?",
              answer: {
                type: "mcq",
                options: ["14 m", "28 m", "49 m", "21 m"],
                correctIndex: 1,
              },
              steps: [
                {
                  working: "4 × 7 = 28 m.",
                  reasoning:
                    "A square has four equal boundary sides, so multiply one side by four.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The perimeter is 28 m.",
              examinerNotes: ["49 is the area, not the perimeter."],
            },
            {
              key: "g5xb-perimeter-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A rectangular classroom is 12 m long and 8 m wide. Find its perimeter.",
              answer: { type: "numeric", value: 40, unit: "m" },
              steps: [
                {
                  working: "$P = 2(12 + 8)$.",
                  reasoning: "A rectangle has two lengths and two widths.",
                  marks: "M1",
                },
                {
                  working: "$2 × 20 = 40$ m.",
                  reasoning:
                    "Adding both pairs gives the complete outside boundary.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The classroom perimeter is 40 m.",
              examinerNotes: [
                "Multiplying 12 by 8 gives area in square metres, not perimeter.",
              ],
            },
            {
              key: "g5xb-perimeter-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A rectangular shamba is 18 m long and 11 m wide. How many metres of fencing are needed to go once around it?",
              answer: { type: "numeric", value: 58, unit: "m" },
              steps: [
                {
                  working: "Add the sides: 18 + 11 + 18 + 11.",
                  reasoning:
                    "Opposite sides of a rectangle have equal lengths.",
                  marks: "M1",
                },
                {
                  working: "36 + 22 = 58 m.",
                  reasoning:
                    "The total of all four outside sides is the fence length.",
                  marks: "A1",
                },
              ],
              finalAnswer: "58 m of fencing is needed.",
              examinerNotes: ["The answer is a length, not an area."],
            },
            {
              key: "g5xb-perimeter-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "An L-shaped path has six outside sides of lengths 10 m, 3 m, 4 m, 5 m, 6 m and 8 m, listed in order around the boundary. Find its perimeter.",
              answer: { type: "numeric", value: 36, unit: "m" },
              steps: [
                {
                  working: "Perimeter = 10 + 3 + 4 + 5 + 6 + 8.",
                  reasoning:
                    "For an irregular joined shape, add each outside boundary side once.",
                  marks: "M1",
                },
                {
                  working: "10 + 3 + 4 + 5 + 6 + 8 = 36.",
                  reasoning: "The sum is the complete walk around the outside.",
                  marks: "A1",
                },
                {
                  working: "State 36 m.",
                  reasoning:
                    "All given sides are in metres, so the perimeter is in metres.",
                  marks: "B1",
                },
              ],
              finalAnswer: "The L-shaped path has a perimeter of 36 m.",
              examinerNotes: [
                "There is no extra inside edge to add; only the six listed outside edges are counted.",
              ],
            },
          ],
        }),
      ],
      area: [
        concept({
          slug: "area-composite-rectangles",
          title: "Area of combined rectangles",
          summary:
            "Find the area of a simple L-shaped region by splitting it into rectangles or subtracting a rectangular cut-out.",
          principles: [
            {
              kind: "formula",
              title: "Rectangle area",
              statement: "$A = l × w$; area is expressed in square units.",
            },
            {
              kind: "principle",
              title: "Composite area",
              statement:
                "Split a combined region into non-overlapping rectangles and add their areas, or subtract a cut-out from a containing rectangle.",
            },
          ],
          lesson: {
            objectives: [
              "Split an L-shaped region into rectangles",
              "Add or subtract rectangle areas without overlap",
              "Label the answer in square units",
            ],
            explanation: [
              "A combined shape may not be a rectangle, but it can often be split into two or more rectangles. Find each rectangle's area using length times width, then add the non-overlapping parts. The split is useful because every part is a shape whose area rule is known.",
              "Alternatively, imagine the smallest complete rectangle that contains the shape. Find its area and subtract any rectangular part that is missing. Use dimensions that match the sides, and check that the parts cover the wanted region exactly once.",
              "If the lengths are in metres, the area is in square metres; if they are in centimetres, use square centimetres. Perimeter is the outside distance and is not found by adding rectangle areas.",
            ],
            keyFacts: [
              { title: "Rectangle area", statement: "$A = l × w$" },
              {
                title: "Joined regions",
                statement:
                  "Add non-overlapping parts; subtract any cut-out not in the region.",
              },
              {
                title: "Units",
                statement:
                  "Area is written in square units, such as cm$^2$ or m$^2$.",
              },
            ],
            workedExample: {
              problem:
                "An L-shaped garden consists of a 10 m by 3 m rectangle and a non-overlapping 4 m by 2 m rectangle joined to it. Find its area.",
              steps: [
                "First area: 10 × 3 = 30 m$^2$.",
                "Second area: 4 × 2 = 8 m$^2$.",
                "Add the non-overlapping regions: 30 + 8 = 38 m$^2$.",
              ],
              answer: "38 m$^2$",
            },
            commonMistakes: [
              "Adding the side lengths instead of finding area",
              "Counting an overlapping part twice",
              "Writing square metres as metres",
            ],
            realLifeLink:
              "A learner can work out how much grass seed is needed for an L-shaped school garden by dividing it into rectangles.",
          },
          questions: [
            {
              key: "g5xb-comparea-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "An L-shaped plot is made from two rectangles that do not overlap. Their areas are 12 m$^2$ and 7 m$^2$. What is the total area?",
              answer: {
                type: "mcq",
                options: ["5 m$^2$", "19 m$^2$", "84 m$^2$", "19 m"],
                correctIndex: 1,
              },
              steps: [
                {
                  working: "12 + 7 = 19 m$^2$.",
                  reasoning:
                    "The two non-overlapping regions together make the whole plot, so add their areas.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The total area is 19 m$^2$.",
              examinerNotes: [
                "84 results from multiplying areas; 19 m confuses area units with length units.",
              ],
            },
            {
              key: "g5xb-comparea-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A courtyard is formed by joining a 9 m by 4 m rectangle and a 3 m by 2 m rectangle along an edge. The regions do not overlap. Find the total area.",
              answer: { type: "numeric", value: 42, unit: "m^2" },
              steps: [
                {
                  working: "Areas are 9 × 4 = 36 m$^2$ and 3 × 2 = 6 m$^2$.",
                  reasoning:
                    "Find each rectangular part using length times width.",
                  marks: "M1",
                },
                {
                  working: "36 + 6 = 42 m$^2$.",
                  reasoning:
                    "Add the areas because the joined parts do not overlap.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The courtyard area is 42 m$^2$.",
              examinerNotes: ["Adding the dimensions does not give area."],
            },
            {
              key: "g5xb-comparea-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A rectangular school garden is 12 m by 8 m. A 4 m by 3 m rectangle is used for a store and is not planted. How much area remains for planting?",
              answer: { type: "numeric", value: 84, unit: "m^2" },
              steps: [
                {
                  working:
                    "Whole garden: 12 × 8 = 96 m$^2$; store: 4 × 3 = 12 m$^2$.",
                  reasoning:
                    "Find the containing rectangle and the cut-out separately.",
                  marks: "M1",
                },
                {
                  working: "96 − 12 = 84 m$^2$.",
                  reasoning:
                    "Subtract the store area because it is not part of the planted region.",
                  marks: "A1",
                },
              ],
              finalAnswer: "84 m$^2$ remains for planting.",
              examinerNotes: [
                "Add the store area only if asked for the whole garden including the store.",
              ],
            },
            {
              key: "g5xb-comparea-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A compound shamba is split into two rectangles: one is 15 m by 6 m and the other is 5 m by 4 m. They share only an edge. Maize is planted on 3/5 of the total area. Find the area planted with maize.",
              answer: { type: "numeric", value: 66, unit: "m^2" },
              steps: [
                {
                  working:
                    "Areas: 15 × 6 = 90 m$^2$ and 5 × 4 = 20 m$^2$; total = 110 m$^2$.",
                  reasoning:
                    "Add the non-overlapping rectangle areas to get the whole shamba.",
                  marks: "M1",
                },
                {
                  working: "$3/5 × 110 = 66$ m$^2$.",
                  reasoning:
                    "Divide the total into five equal parts and take three of them.",
                  marks: "M1",
                },
                {
                  working: "Maize area = 66 m$^2$.",
                  reasoning:
                    "The calculated fraction is the requested planted part and retains square units.",
                  marks: "A1",
                },
              ],
              finalAnswer: "66 m$^2$ is planted with maize.",
              examinerNotes: [
                "Do not find 3/5 of just one rectangle; the fraction refers to the total area.",
              ],
            },
          ],
        }),
      ],
      volume: [
        concept({
          slug: "volume-cubes-and-stacked-cubes",
          title: "Volume of cubes and stacks of cubes",
          summary:
            "Find the volume of a cube and count unit cubes in regular or simple stacked arrangements.",
          principles: [
            {
              kind: "formula",
              title: "Cube volume",
              statement:
                "A cube with side $s$ has volume $s × s × s$, in cubic units.",
            },
            {
              kind: "principle",
              title: "Unit-cube layers",
              statement:
                "Count cubes in one layer, then multiply by the number of equal layers.",
            },
          ],
          lesson: {
            objectives: [
              "Calculate the volume of a cube",
              "Count cubes in equal layers",
              "Find total volume in cubic units",
            ],
            explanation: [
              "A cube has equal length, width and height. If its side is 4 cm, each of the three dimensions is 4 cm, so its volume is 4 × 4 × 4 = 64 cm$^3$. Cubic units show that three dimensions are being measured.",
              "For a solid built from identical unit cubes, count how many cubes fit in the bottom layer. If each layer is the same, multiply that count by the number of layers. This is the same reasoning as length times width times height for a cuboid.",
              "For a stepped stack, count each stated layer separately and add the cubes. Do not count a visible top face as a full cube if the prompt gives the number of cubes; count actual unit cubes.",
            ],
            keyFacts: [
              { title: "Cube", statement: "$V = s × s × s$" },
              {
                title: "Equal layers",
                statement: "$V = cubes in one layer × number of layers$",
              },
              {
                title: "Units",
                statement: "Volume is measured in cubic units, such as cm$^3$.",
              },
            ],
            workedExample: {
              problem: "A cube has sides 3 cm long. Find its volume.",
              steps: [
                "Multiply the three equal dimensions: 3 × 3 × 3.",
                "3 × 3 = 9, and 9 × 3 = 27 cm$^3$.",
              ],
              answer: "27 cm$^3$",
            },
            commonMistakes: [
              "Squaring the side instead of multiplying three dimensions",
              "Using square units for volume",
              "Multiplying a layer count by the height when the number of cubes per layer is needed",
            ],
            realLifeLink:
              "Counting small blocks helps learners estimate how many cubes or cartons can fit in a storage box.",
          },
          questions: [
            {
              key: "g5xb-cubevol-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "A cube has side length 2 cm. What is its volume?",
              answer: {
                type: "mcq",
                options: ["6 cm$^3$", "8 cm$^3$", "4 cm$^2$", "12 cm$^3$"],
                correctIndex: 1,
              },
              steps: [
                {
                  working: "2 × 2 × 2 = 8 cm$^3$.",
                  reasoning:
                    "A cube has three equal dimensions, so multiply the side three times.",
                  marks: "A1",
                },
              ],
              finalAnswer: "8 cm$^3$",
              examinerNotes: [
                "4 cm$^2$ is the area of one face, not the volume.",
              ],
            },
            {
              key: "g5xb-cubevol-2",
              difficulty: "standard",
              marks: 2,
              prompt: "A cube-shaped box has sides 5 cm long. Find its volume.",
              answer: { type: "numeric", value: 125, unit: "cm^3" },
              steps: [
                {
                  working: "Volume = 5 × 5 × 5.",
                  reasoning:
                    "All three dimensions of a cube equal its side length.",
                  marks: "M1",
                },
                {
                  working: "25 × 5 = 125 cm$^3$.",
                  reasoning:
                    "The three centimetre dimensions give cubic centimetres.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The volume is 125 cm$^3$.",
              examinerNotes: ["25 is only the area of one square face."],
            },
            {
              key: "g5xb-cubevol-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A stack has 8 unit cubes in each layer and 4 equal layers. How many unit cubes are in the stack?",
              answer: { type: "numeric", value: 32, unit: "cubes" },
              steps: [
                {
                  working: "8 cubes per layer × 4 layers.",
                  reasoning:
                    "Equal layers can be counted by multiplying one layer by the number of layers.",
                  marks: "M1",
                },
                {
                  working: "8 × 4 = 32 cubes.",
                  reasoning:
                    "The product counts every cube in all four layers.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The stack contains 32 unit cubes.",
              examinerNotes: [
                "Adding 8 and 4 mixes a layer count with a cube count.",
              ],
            },
            {
              key: "g5xb-cubevol-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A block is made from a 4 by 3 by 2 cuboid of unit cubes. Three more unit cubes are placed on top. How many unit cubes are in the whole block?",
              answer: { type: "numeric", value: 27, unit: "cubes" },
              steps: [
                {
                  working: "Cuboid cubes = 4 × 3 × 2 = 24.",
                  reasoning:
                    "Length times width gives cubes in a layer, and multiplying by height gives all layers.",
                  marks: "M1",
                },
                {
                  working: "24 + 3 = 27 cubes.",
                  reasoning:
                    "Add the three extra cubes that are outside the original cuboid.",
                  marks: "M1",
                },
                {
                  working: "Whole block = 27 unit cubes.",
                  reasoning:
                    "The count includes both the cuboid and the added cubes.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The whole block contains 27 unit cubes.",
              examinerNotes: [
                "The three added cubes must not be included in the original 24-cube cuboid.",
              ],
            },
          ],
        }),
      ],
      capacity: [
        concept({
          slug: "cubic-centimetres-and-litres",
          title: "Relating cubic centimetres, millilitres and litres",
          summary:
            "Use the equivalence between cubic centimetres and millilitres to convert volumes to liquid capacities.",
          principles: [
            {
              kind: "convention",
              title: "Cubic centimetre and millilitre",
              statement: "$1$ cm$^3 = 1$ mL.",
            },
            {
              kind: "convention",
              title: "Litre equivalence",
              statement: "$1,000$ cm$^3 = 1$ L, because $1,000$ mL $= 1$ L.",
            },
            {
              kind: "principle",
              title: "Conversion",
              statement:
                "There are 1,000 cubic centimetres in one litre; group or divide by 1,000 as appropriate.",
            },
          ],
          lesson: {
            objectives: [
              "Relate cm$^3$ to mL",
              "Convert cm$^3$ into litres and millilitres",
              "Use the equivalence in simple container problems",
            ],
            explanation: [
              "A cubic centimetre is the volume of a cube measuring 1 cm along each edge. One millilitre of liquid occupies one cubic centimetre, so 1 cm$^3$ equals 1 mL. This connects the volume of a container with the amount of liquid it can hold.",
              "Since 1,000 mL make 1 L, 1,000 cm$^3$ also make 1 L. To convert a number of cubic centimetres into litres and millilitres, take groups of 1,000 as litres and keep the remainder as millilitres.",
              "Use these equivalences for capacity only when the container is filled to the stated volume. Keep the notation clear: cm$^3$ and mL are equal measures, while L is a larger capacity unit.",
            ],
            keyFacts: [
              { title: "Small units", statement: "$1$ cm$^3 = 1$ mL" },
              { title: "Larger unit", statement: "$1,000$ cm$^3 = 1$ L" },
              {
                title: "Mixed units",
                statement: "$2,450$ cm$^3 = 2$ L $450$ mL",
              },
            ],
            workedExample: {
              problem: "Express 3,250 cm$^3$ as litres and millilitres.",
              steps: [
                "1,000 cm$^3$ make 1 L, so 3,000 cm$^3$ make 3 L.",
                "The remaining 250 cm$^3$ equal 250 mL.",
              ],
              answer: "3 L 250 mL",
            },
            commonMistakes: [
              "Using 100 instead of 1,000 cubic centimetres for a litre",
              "Forgetting that 1 cm$^3$ equals 1 mL",
              "Writing cubic centimetres as square centimetres",
            ],
            realLifeLink:
              "The volume of a small measuring cup can be compared with the liquid capacity marked in millilitres.",
          },
          questions: [
            {
              key: "g5xb-capvol-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "How many millilitres are equal to 15 cm$^3$?",
              answer: {
                type: "mcq",
                options: ["1.5 mL", "15 mL", "150 mL", "15 L"],
                correctIndex: 1,
              },
              steps: [
                {
                  working: "15 cm$^3$ = 15 mL.",
                  reasoning:
                    "Each cubic centimetre is equal to one millilitre.",
                  marks: "A1",
                },
              ],
              finalAnswer: "15 mL",
              examinerNotes: [
                "The numerical value stays the same when converting cm$^3$ to mL.",
              ],
            },
            {
              key: "g5xb-capvol-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Convert 2,600 cm$^3$ to litres and millilitres.",
              answer: {
                type: "text",
                accepted: ["2 L 600 mL", "2 litres 600 millilitres", "2600 mL"],
              },
              steps: [
                {
                  working: "2,000 cm$^3$ = 2 L.",
                  reasoning: "Each group of 1,000 cm$^3$ is one litre.",
                  marks: "M1",
                },
                {
                  working: "600 cm$^3$ = 600 mL; total = 2 L 600 mL.",
                  reasoning:
                    "The remainder converts one-for-one into millilitres.",
                  marks: "A1",
                },
              ],
              finalAnswer: "2 L 600 mL (or 2,600 mL).",
              examinerNotes: [
                "The remainder is 600, not 60, because 2,000 was removed from 2,600.",
              ],
            },
            {
              key: "g5xb-capvol-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A container holds 4 L of water. What volume is this in cm$^3$?",
              answer: { type: "numeric", value: 4000, unit: "cm^3" },
              steps: [
                {
                  working: "1 L = 1,000 cm$^3$.",
                  reasoning: "Use the litre-to-cubic-centimetre equivalence.",
                  marks: "M1",
                },
                {
                  working: "4 × 1,000 = 4,000 cm$^3$.",
                  reasoning:
                    "Four litres contain four groups of 1,000 cubic centimetres.",
                  marks: "A1",
                },
              ],
              finalAnswer: "4 L has a volume of 4,000 cm$^3$.",
              examinerNotes: [
                "Multiply by 1,000 when converting litres to cubic centimetres.",
              ],
            },
            {
              key: "g5xb-capvol-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A jug contains 1,750 cm$^3$ of juice. A family pours out 650 mL. How much remains in litres and millilitres?",
              answer: {
                type: "text",
                accepted: ["1 L 100 mL", "1100 mL", "1.1 L"],
              },
              steps: [
                {
                  working: "1,750 cm$^3$ = 1,750 mL.",
                  reasoning:
                    "Convert volume into millilitres using the one-to-one equivalence.",
                  marks: "M1",
                },
                {
                  working: "1,750 − 650 = 1,100 mL.",
                  reasoning:
                    "Subtract the amount poured out from the starting amount.",
                  marks: "M1",
                },
                {
                  working: "1,100 mL = 1 L 100 mL.",
                  reasoning: "One group of 1,000 mL is 1 L, leaving 100 mL.",
                  marks: "A1",
                },
              ],
              finalAnswer: "1 L 100 mL remains.",
              examinerNotes: [
                "Convert both amounts to the same unit before subtracting.",
              ],
            },
          ],
        }),
      ],
      mass: [
        concept({
          slug: "tonnes-and-kilograms",
          title: "Converting tonnes and kilograms",
          summary:
            "Convert between tonnes and kilograms and solve simple problems involving heavy loads.",
          principles: [
            {
              kind: "convention",
              title: "Tonne equivalence",
              statement: "$1$ tonne ($t$) $= 1,000$ kilograms ($kg$).",
            },
            {
              kind: "principle",
              title: "Mass conversion",
              statement:
                "Multiply tonnes by 1,000 to obtain kilograms; divide kilograms by 1,000 to obtain tonnes.",
            },
          ],
          lesson: {
            objectives: [
              "State the relationship between tonnes and kilograms",
              "Convert whole tonnes to kilograms",
              "Add or compare masses after converting to a common unit",
            ],
            explanation: [
              "The tonne is used for very heavy loads, such as a lorry's cargo, while kilograms are used for smaller masses. One tonne is equal to 1,000 kilograms.",
              "To convert tonnes to kilograms, multiply by 1,000. To convert kilograms to tonnes, divide by 1,000. For a mixed amount such as 2 t 350 kg, convert the tonnes first and add the remaining kilograms.",
              "Before adding or subtracting masses, express them in the same unit. Mass units measure how heavy an object is; do not confuse tonnes with metres or litres.",
            ],
            keyFacts: [
              { title: "Equivalence", statement: "$1$ t $= 1,000$ kg" },
              {
                title: "Mixed amount",
                statement: "$3$ t $250$ kg $= 3,250$ kg",
              },
            ],
            workedExample: {
              problem: "Convert 4 t 600 kg to kilograms.",
              steps: [
                "4 t = 4 × 1,000 = 4,000 kg.",
                "Add the remaining 600 kg: 4,000 + 600 = 4,600 kg.",
              ],
              answer: "4,600 kg",
            },
            commonMistakes: [
              "Using 100 instead of 1,000",
              "Adding tonnes and kilograms before converting",
              "Dividing when changing tonnes to kilograms",
            ],
            realLifeLink:
              "A grain depot can compare a lorry's load in tonnes with smaller deliveries weighed in kilograms.",
          },
          questions: [
            {
              key: "g5xb-tonne-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "How many kilograms are in 2 tonnes?",
              answer: {
                type: "mcq",
                options: ["200 kg", "2,000 kg", "20,000 kg", "1,002 kg"],
                correctIndex: 1,
              },
              steps: [
                {
                  working: "2 × 1,000 = 2,000 kg.",
                  reasoning: "Each tonne contains 1,000 kilograms.",
                  marks: "A1",
                },
              ],
              finalAnswer: "2 tonnes = 2,000 kg.",
              examinerNotes: ["The conversion factor is 1,000, not 100."],
            },
            {
              key: "g5xb-tonne-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Convert 5,350 kg to tonnes and kilograms.",
              answer: {
                type: "text",
                accepted: ["5 t 350 kg", "5 tonnes 350 kilograms"],
              },
              steps: [
                {
                  working: "5,000 kg = 5 t.",
                  reasoning: "Five groups of 1,000 kg make five tonnes.",
                  marks: "M1",
                },
                {
                  working: "5,350 kg = 5 t 350 kg.",
                  reasoning: "350 kg remains after taking out 5,000 kg.",
                  marks: "A1",
                },
              ],
              finalAnswer: "5 t 350 kg.",
              examinerNotes: ["The remainder is expressed in kilograms."],
            },
            {
              key: "g5xb-tonne-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A lorry carries 3 t 250 kg of maize. Express the load in kilograms.",
              answer: { type: "numeric", value: 3250, unit: "kg" },
              steps: [
                {
                  working: "3 t = 3,000 kg.",
                  reasoning: "Multiply the number of tonnes by 1,000.",
                  marks: "M1",
                },
                {
                  working: "3,000 + 250 = 3,250 kg.",
                  reasoning:
                    "Add the remaining kilograms to the converted tonnes.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The lorry carries 3,250 kg.",
              examinerNotes: [
                "Do not write 3,250 tonnes; the converted unit is kilograms.",
              ],
            },
            {
              key: "g5xb-tonne-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A store receives 2 t 450 kg of beans and then sells 1,275 kg. How many kilograms remain?",
              answer: { type: "numeric", value: 1175, unit: "kg" },
              steps: [
                {
                  working: "2 t 450 kg = 2,450 kg.",
                  reasoning:
                    "Convert the whole mass to kilograms before subtracting.",
                  marks: "M1",
                },
                {
                  working: "2,450 − 1,275 = 1,175 kg.",
                  reasoning:
                    "Subtract the amount sold from the amount received.",
                  marks: "M1",
                },
                {
                  working: "Remaining mass = 1,175 kg.",
                  reasoning:
                    "Both the calculation and answer are in kilograms.",
                  marks: "A1",
                },
              ],
              finalAnswer: "1,175 kg of beans remain.",
              examinerNotes: [
                "Subtracting directly from 2 tonnes ignores the extra 450 kg.",
              ],
            },
          ],
        }),
      ],
      time: [
        concept({
          slug: "converting-12-hour-and-24-hour-time",
          title: "Converting between 12-hour and 24-hour time",
          summary:
            "Convert morning and afternoon times correctly between a.m./p.m. and 24-hour clock notation.",
          principles: [
            {
              kind: "convention",
              title: "Morning times",
              statement:
                "For 1:00 a.m. to 11:59 a.m., the 24-hour hour is unchanged; 12:xx a.m. is 00:xx.",
            },
            {
              kind: "convention",
              title: "Afternoon and midnight",
              statement:
                "For 1:00 p.m. to 11:59 p.m., add 12 to the hour; 12:xx p.m. stays 12:xx.",
            },
          ],
          lesson: {
            objectives: [
              "Write a.m. times in 24-hour notation",
              "Convert p.m. times without changing noon",
              "Interpret midnight and noon correctly",
            ],
            explanation: [
              "The 12-hour clock repeats its hour labels, so a.m. or p.m. tells which half of the day is meant. The 24-hour clock numbers the day from 00:00 at midnight to 23:59 just before the next midnight.",
              "For morning hours from 1 to 11, keep the hour and minutes when writing 24-hour time, adding a leading zero when needed. 12:xx a.m. is after midnight and becomes 00:xx. For afternoon hours from 1 to 11, add 12 to the hour; 12:xx p.m. is noon and remains 12:xx.",
              "To change 24-hour time back, 00:xx is 12:xx a.m.; 01:00 to 11:59 are morning; 12:00 to 12:59 are p.m.; and for 13:00 onward subtract 12 and use p.m. Keep minutes unchanged.",
            ],
            keyFacts: [
              { title: "Midnight", statement: "12:15 a.m. = 00:15" },
              { title: "Noon", statement: "12:15 p.m. = 12:15" },
              { title: "Afternoon", statement: "4:30 p.m. = 16:30" },
            ],
            workedExample: {
              problem: "Write 7:08 p.m. in 24-hour time.",
              steps: [
                "It is an afternoon time from 1 p.m. to 11:59 p.m., so add 12 to 7.",
                "7 + 12 = 19; keep the minutes 08.",
              ],
              answer: "19:08",
            },
            commonMistakes: [
              "Adding 12 to 12 p.m., which incorrectly gives 24:xx",
              "Writing 12:xx a.m. as 12:xx instead of 00:xx",
              "Changing the minutes as well as the hour",
            ],
            realLifeLink:
              "A 24-hour timetable helps travellers distinguish an early departure from a late-evening journey.",
          },
          questions: [
            {
              key: "g5xb-clock-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Write 6:20 p.m. in 24-hour time.",
              answer: {
                type: "mcq",
                options: ["06:20", "18:20", "16:20", "12:20"],
                correctIndex: 1,
              },
              steps: [
                {
                  working: "6 + 12 = 18; keep 20 minutes.",
                  reasoning:
                    "For a p.m. time after noon and before midnight, add 12 to the hour.",
                  marks: "A1",
                },
              ],
              finalAnswer: "18:20.",
              examinerNotes: ["06:20 is a morning time."],
            },
            {
              key: "g5xb-clock-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Write 12:35 a.m. in 24-hour time.",
              answer: { type: "text", accepted: ["00:35", "0035"] },
              steps: [
                {
                  working: "12:35 a.m. is 35 minutes after midnight.",
                  reasoning: "Midnight is the start of the 24-hour day.",
                  marks: "M1",
                },
                {
                  working: "The hour is written 00; time = 00:35.",
                  reasoning:
                    "12:xx a.m. converts to 00:xx, with minutes unchanged.",
                  marks: "A1",
                },
              ],
              finalAnswer: "00:35.",
              examinerNotes: ["12:35 a.m. is not 12:35 in 24-hour notation."],
            },
            {
              key: "g5xb-clock-3",
              difficulty: "standard",
              marks: 2,
              prompt: "Convert 14:10 to 12-hour time.",
              answer: {
                type: "text",
                accepted: ["2:10 p.m.", "2:10 pm", "02:10 p.m."],
              },
              steps: [
                {
                  working: "14 − 12 = 2.",
                  reasoning:
                    "For 24-hour times from 13:00 to 23:59, subtract 12 to find the 12-hour label.",
                  marks: "M1",
                },
                {
                  working: "14:10 = 2:10 p.m.",
                  reasoning:
                    "The original hour is after 12:00 noon, so the time is p.m.",
                  marks: "A1",
                },
              ],
              finalAnswer: "2:10 p.m.",
              examinerNotes: [
                "The time is p.m., not a.m., because it is after noon.",
              ],
            },
            {
              key: "g5xb-clock-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school assembly begins at 11:45 a.m. and ends at 1:20 p.m. Write both times in 24-hour notation and find the duration.",
              answer: {
                type: "text",
                accepted: [
                  "11:45 and 13:20; 1 hour 35 minutes",
                  "11:45, 13:20; 95 minutes",
                  "11:45 a.m. and 13:20; 1 h 35 min",
                ],
              },
              steps: [
                {
                  working: "11:45 a.m. = 11:45; 1:20 p.m. = 13:20.",
                  reasoning:
                    "Morning 11 stays unchanged; for 1 p.m. add 12 to the hour.",
                  marks: "M1",
                },
                {
                  working:
                    "11:45 to 12:45 is 1 hour; 12:45 to 13:20 is 35 minutes.",
                  reasoning:
                    "Count forward across noon to calculate elapsed time.",
                  marks: "M1",
                },
                {
                  working: "Duration = 1 h 35 min.",
                  reasoning: "Combine the two consecutive intervals.",
                  marks: "A1",
                },
              ],
              finalAnswer:
                "The times are 11:45 and 13:20; the assembly lasts 1 hour 35 minutes.",
              examinerNotes: ["At 1:20 p.m., the 24-hour hour is 13, not 12."],
            },
          ],
        }),
        concept({
          slug: "reading-travel-timetables",
          title: "Reading travel timetables",
          summary:
            "Use a journey timetable to identify departures, calculate arrival times and compare journey durations.",
          principles: [
            {
              kind: "convention",
              title: "Timetable entries",
              statement:
                "Read the row or column heading first to match each time with the correct place or journey.",
            },
            {
              kind: "principle",
              title: "Journey duration",
              statement:
                "Journey duration is the elapsed time from departure to arrival; count across hours or midnight as needed.",
            },
          ],
          lesson: {
            objectives: [
              "Locate a departure or arrival time in a timetable",
              "Calculate journey duration from departure and arrival",
              "Compare two listed journeys",
            ],
            explanation: [
              "A timetable organises times by route, stop or trip. First read its title and headings, then follow one row or column so that a time is matched to the correct town and service.",
              "To find how long a trip takes, count forward from departure to arrival. It can help to reach the next whole hour first, then count the remaining minutes. For times after midnight, count to 24:00 and continue from 00:00 on the next day.",
              "When comparing journeys, find each duration using the same method and compare hours first, then minutes. A timetable gives scheduled times; it does not mean every trip has the same duration.",
            ],
            keyFacts: [
              {
                title: "Read the headings",
                statement:
                  "Match each time to its route, place and departure/arrival label.",
              },
              {
                title: "Duration",
                statement:
                  "Elapsed time = arrival time − departure time, counting forward when crossing midnight.",
              },
            ],
            workedExample: {
              problem:
                "A matatu leaves Kisumu at 09:25 and reaches Kakamega at 10:40. Find the journey time.",
              steps: [
                "09:25 to 10:25 is 1 hour.",
                "10:25 to 10:40 is 15 minutes.",
                "Total duration is 1 hour 15 minutes.",
              ],
              answer: "1 h 15 min",
            },
            commonMistakes: [
              "Reading the time from the wrong route row",
              "Treating 60 minutes as 100 minutes",
              "Ignoring the change of day when a journey crosses midnight",
            ],
            realLifeLink:
              "Learners can use a matatu or school-trip timetable to plan when to leave and when they will arrive.",
          },
          questions: [
            {
              key: "g5xb-timetable-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "A timetable lists a bus leaving Eldoret at 08:15. What is its departure time?",
              answer: {
                type: "mcq",
                options: [
                  "8:15 a.m.",
                  "8:15 p.m.",
                  "15:08",
                  "8 hours 15 minutes",
                ],
                correctIndex: 0,
              },
              steps: [
                {
                  working: "The departure entry is 08:15.",
                  reasoning:
                    "In 24-hour time, 08:15 is in the morning because the hour is less than 12.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The bus departs at 08:15 (8:15 a.m.).",
              examinerNotes: ["08:15 is a clock time, not a duration."],
            },
            {
              key: "g5xb-timetable-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A school bus leaves at 07:40 and arrives at 09:05. How long is the journey?",
              answer: {
                type: "text",
                accepted: ["1 hour 25 minutes", "1 h 25 min", "85 minutes"],
              },
              steps: [
                {
                  working: "07:40 to 08:40 is 1 hour.",
                  reasoning:
                    "Count to the same minutes in the next hour first.",
                  marks: "M1",
                },
                {
                  working: "08:40 to 09:05 is 25 minutes; total = 1 h 25 min.",
                  reasoning: "Add the remaining interval to the first hour.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The journey takes 1 hour 25 minutes.",
              examinerNotes: [
                "Do not subtract 40 from 05 as if an hour had 100 minutes.",
              ],
            },
            {
              key: "g5xb-timetable-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A matatu leaves Thika at 13:25 and reaches Nairobi at 14:10. Find the journey duration.",
              answer: { type: "numeric", value: 45, unit: "minutes" },
              steps: [
                {
                  working: "13:25 to 14:00 is 35 minutes.",
                  reasoning: "Count forward to the next hour.",
                  marks: "M1",
                },
                {
                  working:
                    "14:00 to 14:10 is 10 minutes; 35 + 10 = 45 minutes.",
                  reasoning:
                    "Add the remaining minutes to find elapsed journey time.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The journey takes 45 minutes.",
              examinerNotes: [
                "Both times are afternoon times in 24-hour notation.",
              ],
            },
            {
              key: "g5xb-timetable-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A night bus leaves Nairobi at 22:50 and arrives in Mombasa at 04:15 the next day. Find the journey duration.",
              answer: {
                type: "text",
                accepted: ["5 hours 25 minutes", "5 h 25 min", "325 minutes"],
              },
              steps: [
                {
                  working: "22:50 to 24:00 = 1 h 10 min.",
                  reasoning:
                    "Count to midnight because the arrival is on the next day.",
                  marks: "M1",
                },
                {
                  working: "00:00 to 04:15 = 4 h 15 min.",
                  reasoning: "Count the time after midnight separately.",
                  marks: "M1",
                },
                {
                  working: "1 h 10 min + 4 h 15 min = 5 h 25 min.",
                  reasoning:
                    "Add the two consecutive intervals to get the total duration.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The journey takes 5 hours 25 minutes.",
              examinerNotes: [
                "Do not subtract 22:50 directly from 04:15 without accounting for midnight.",
              ],
            },
          ],
        }),
      ],
      money: [
        concept({
          slug: "profit-and-loss",
          title: "Profit and loss in simple transactions",
          summary:
            "Compare the cost price and selling price to decide whether a trader makes a profit or a loss and calculate the amount.",
          principles: [
            {
              kind: "definition",
              title: "Profit",
              statement:
                "Profit is made when selling price is greater than cost price; profit = selling price − cost price.",
            },
            {
              kind: "definition",
              title: "Loss",
              statement:
                "A loss occurs when cost price is greater than selling price; loss = cost price − selling price.",
            },
          ],
          lesson: {
            objectives: [
              "Identify cost price and selling price",
              "Decide whether a transaction gives profit or loss",
              "Calculate the profit or loss in Kenyan shillings",
            ],
            explanation: [
              "Cost price is what a trader pays to obtain an item. Selling price is the amount received when the item is sold. Compare the two amounts before subtracting: selling for more than the cost gives a profit; selling for less gives a loss.",
              "For a profit, subtract cost price from selling price. For a loss, subtract selling price from cost price so the answer is a positive amount. This difference tells how much the trader gained or lost on the item.",
              "Keep both prices in Kenyan shillings and use the same unit before comparing. A profit or loss is an amount of money, not the selling price itself.",
            ],
            keyFacts: [
              {
                title: "Profit",
                statement:
                  "$Profit = selling price − cost price$ when selling price is greater.",
              },
              {
                title: "Loss",
                statement:
                  "$Loss = cost price − selling price$ when cost price is greater.",
              },
            ],
            workedExample: {
              problem:
                "A trader buys a basket for KSh 350 and sells it for KSh 420. Find the profit.",
              steps: [
                "Selling price is greater than cost price, so there is a profit.",
                "420 − 350 = 70.",
              ],
              answer: "KSh 70 profit",
            },
            commonMistakes: [
              "Subtracting in the wrong order and reporting a negative loss",
              "Calling the selling price the profit",
              "Adding the cost and selling prices",
            ],
            realLifeLink:
              "A market trader can compare the price paid for produce with the money received from selling it.",
          },
          questions: [
            {
              key: "g5xb-profit-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "A trader buys a basket for KSh 500 and sells it for KSh 560. Is there a profit or a loss?",
              answer: {
                type: "mcq",
                options: [
                  "KSh 60 loss",
                  "KSh 60 profit",
                  "KSh 1,060 profit",
                  "No profit or loss",
                ],
                correctIndex: 1,
              },
              steps: [
                {
                  working: "KSh 560 > KSh 500, and 560 − 500 = KSh 60.",
                  reasoning:
                    "Selling for more than the cost gives a profit equal to the difference.",
                  marks: "A1",
                },
              ],
              finalAnswer: "There is a KSh 60 profit.",
              examinerNotes: [
                "The amount received exceeds the cost, so it is not a loss.",
              ],
            },
            {
              key: "g5xb-profit-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A chicken costs a trader KSh 800. It is sold for KSh 735. Find the loss.",
              answer: { type: "numeric", value: 65, unit: "KSh" },
              steps: [
                {
                  working: "Cost price 800 is greater than selling price 735.",
                  reasoning: "A sale below cost gives a loss.",
                  marks: "M1",
                },
                {
                  working: "800 − 735 = KSh 65.",
                  reasoning:
                    "Subtract selling price from cost price to find the loss amount.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The loss is KSh 65.",
              examinerNotes: [
                "Subtract 735 from 800, not the other way around.",
              ],
            },
            {
              key: "g5xb-profit-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A shop buys a school bag for KSh 1,250 and sells it for KSh 1,475. Find the profit.",
              answer: { type: "numeric", value: 225, unit: "KSh" },
              steps: [
                {
                  working:
                    "Selling price exceeds cost price, so profit = 1,475 − 1,250.",
                  reasoning:
                    "The profit rule is selling price minus cost price.",
                  marks: "M1",
                },
                {
                  working: "1,475 − 1,250 = KSh 225.",
                  reasoning: "The difference is the trader's gain on this bag.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The profit is KSh 225.",
              examinerNotes: [
                "KSh 1,475 is the selling price, not the profit.",
              ],
            },
            {
              key: "g5xb-profit-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A trader buys 6 sacks of potatoes for KSh 900 each and sells all 6 for KSh 5,700 altogether. Find the total profit or loss.",
              answer: {
                type: "text",
                accepted: ["KSh 300 profit", "300 profit", "profit of KSh 300"],
              },
              steps: [
                {
                  working: "Total cost = 6 × 900 = KSh 5,400.",
                  reasoning: "Multiply cost per sack by the number of sacks.",
                  marks: "M1",
                },
                {
                  working: "KSh 5,700 − KSh 5,400 = KSh 300.",
                  reasoning:
                    "Compare the total selling amount with total cost.",
                  marks: "M1",
                },
                {
                  working:
                    "Selling amount is greater, so this is KSh 300 profit.",
                  reasoning:
                    "A positive difference in favour of the selling price is profit.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The trader makes a total profit of KSh 300.",
              examinerNotes: [
                "Compare the total selling amount with the cost of all six sacks, not one sack.",
              ],
            },
          ],
        }),
        concept({
          slug: "price-lists-and-budgets",
          title: "Using price lists and keeping to a budget",
          summary:
            "Use item prices and quantities to plan a purchase, calculate the total cost and find money remaining from a budget.",
          principles: [
            {
              kind: "principle",
              title: "Cost of several items",
              statement:
                "Cost = number of items × price per item; add item costs for the total.",
            },
            {
              kind: "principle",
              title: "Budget balance",
              statement:
                "Money remaining = budget − total spending, provided spending does not exceed the budget.",
            },
          ],
          lesson: {
            objectives: [
              "Read prices from a simple price list",
              "Find total cost for given quantities",
              "Check a purchase against a budget and find the balance",
            ],
            explanation: [
              "A price list gives the cost of one item or one unit. When buying several identical items, multiply the quantity by the price per item. Add the costs of different items to find the full amount spent.",
              "A budget is the amount of money available for a purpose. Compare the total cost with the budget before buying. If the cost is smaller, subtract it from the budget to find what remains; if it is larger, the purchase is over budget by the difference.",
              "Estimate first to check that the result is reasonable. Include KSh in the final answer and distinguish money left over from the original budget.",
            ],
            keyFacts: [
              {
                title: "Item total",
                statement:
                  "$quantity × price per item$ gives the item's total cost.",
              },
              {
                title: "Budget balance",
                statement:
                  "$balance = budget − total cost$ when the budget covers the spending.",
              },
            ],
            workedExample: {
              problem:
                "A price list shows a notebook at KSh 45 and a ruler at KSh 30. A learner has KSh 150 and buys two notebooks and one ruler. How much remains?",
              steps: [
                "Notebooks cost 2 × 45 = KSh 90.",
                "Total cost = 90 + 30 = KSh 120.",
                "Balance = 150 − 120 = KSh 30.",
              ],
              answer: "KSh 30 remains",
            },
            commonMistakes: [
              "Using the price of one item without multiplying by quantity",
              "Adding the budget to the cost",
              "Forgetting to check if spending is within the budget",
            ],
            realLifeLink:
              "Learners can plan purchases for school supplies or a class trip using a fixed amount of money.",
          },
          questions: [
            {
              key: "g5xb-budget-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "A price list shows a pencil costs KSh 20. What do 3 pencils cost?",
              answer: {
                type: "mcq",
                options: ["KSh 23", "KSh 60", "KSh 17", "KSh 200"],
                correctIndex: 1,
              },
              steps: [
                {
                  working: "3 × 20 = KSh 60.",
                  reasoning:
                    "Multiply the number of pencils by the price for one pencil.",
                  marks: "A1",
                },
              ],
              finalAnswer: "Three pencils cost KSh 60.",
              examinerNotes: ["KSh 20 is the price of one pencil only."],
            },
            {
              key: "g5xb-budget-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A learner has KSh 500. She buys a book for KSh 280 and a pen for KSh 65. How much money remains?",
              answer: { type: "numeric", value: 155, unit: "KSh" },
              steps: [
                {
                  working: "Total cost = 280 + 65 = KSh 345.",
                  reasoning: "Add the two prices to find all spending.",
                  marks: "M1",
                },
                {
                  working: "500 − 345 = KSh 155.",
                  reasoning:
                    "Subtract spending from the available budget to find the balance.",
                  marks: "A1",
                },
              ],
              finalAnswer: "KSh 155 remains.",
              examinerNotes: ["KSh 345 is spent, not the remaining balance."],
            },
            {
              key: "g5xb-budget-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A class price list shows a packet of exercise books costs KSh 120. The teacher buys 4 packets and has a budget of KSh 600. How much remains?",
              answer: { type: "numeric", value: 120, unit: "KSh" },
              steps: [
                {
                  working: "4 × 120 = KSh 480.",
                  reasoning:
                    "Multiply the number of packets by the price per packet.",
                  marks: "M1",
                },
                {
                  working: "600 − 480 = KSh 120.",
                  reasoning: "Subtract the total cost from the budget.",
                  marks: "A1",
                },
              ],
              finalAnswer: "KSh 120 remains in the budget.",
              examinerNotes: ["Use the packet price four times, not once."],
            },
            {
              key: "g5xb-budget-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school trip fund is KSh 2,000. The price list is: bus seat KSh 350 per learner, lunch KSh 120 per learner. The fund pays for 4 learners' bus seats and lunches. How much is left?",
              answer: { type: "numeric", value: 120, unit: "KSh" },
              steps: [
                {
                  working: "Per learner: 350 + 120 = KSh 470.",
                  reasoning: "Add the bus and lunch prices for one learner.",
                  marks: "M1",
                },
                {
                  working: "Four learners: 4 × 470 = KSh 1,880.",
                  reasoning: "Multiply the per-learner total by four.",
                  marks: "M1",
                },
                {
                  working: "2,000 − 1,880 = KSh 120.",
                  reasoning:
                    "Subtract the planned spending from the fund to find the balance.",
                  marks: "A1",
                },
              ],
              finalAnswer: "KSh 120 is left in the trip fund.",
              examinerNotes: [
                "The price for both bus and lunch must be included for each learner.",
              ],
            },
          ],
        }),
      ],
    },
  },
  geometry: {
    concepts: {
      angles: [
        concept({
          slug: "angles-on-a-straight-line",
          title: "Angles on a straight line",
          summary:
            "Use the fact that adjacent angles on a straight line add to 180 degrees to find an unknown angle.",
          principles: [
            {
              kind: "property",
              title: "Straight-line angles",
              statement:
                "Angles that meet on one side of a straight line sum to $180^\\circ$.",
            },
            {
              kind: "principle",
              title: "Finding an unknown",
              statement:
                "Subtract the known angle or angles from $180^\\circ$ to find the missing angle.",
            },
          ],
          lesson: {
            objectives: [
              "Recognise adjacent angles on a straight line",
              "Use a total of 180 degrees",
              "Calculate an unknown angle and check the total",
            ],
            explanation: [
              "A straight angle measures $180^\\circ$. When two or more adjacent angles sit together on one side of a straight line, they fill that straight angle exactly, so their measures add to $180^\\circ$.",
              "If one angle is known, subtract it from 180 degrees to find the other. If several are shown, add the known angles first, then subtract their total from 180 degrees. This works because the parts together make one complete straight angle.",
              "Check by adding all the angles on the line. Their total must be 180 degrees. Write the degree symbol because an angle is not a length.",
            ],
            keyFacts: [
              { title: "Straight angle", statement: "$180^\\circ$" },
              {
                title: "Adjacent angles",
                statement:
                  "$a + b = 180^\\circ$ when $a$ and $b$ form a straight line.",
              },
            ],
            workedExample: {
              problem:
                "Two adjacent angles form a straight line. One is $65^\\circ$. Find the other.",
              steps: [
                "Angles on a straight line total $180^\\circ$.",
                "$180^\\circ - 65^\\circ = 115^\\circ$.",
              ],
              answer: "$115^\\circ$",
            },
            commonMistakes: [
              "Using 360 degrees instead of 180 degrees for a straight line",
              "Adding the known angle to 180 degrees",
              "Forgetting that the unknown angle must complete the straight angle",
            ],
            realLifeLink:
              "Learners can use a straight edge and adjoining corners to see how adjacent turns make a half-turn.",
          },
          questions: [
            {
              key: "g5xb-lineangle-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "Two adjacent angles form a straight line. One is $40^\\circ$. What is the other angle?",
              answer: {
                type: "mcq",
                options: [
                  "$40^\\circ$",
                  "$140^\\circ$",
                  "$220^\\circ$",
                  "$90^\\circ$",
                ],
                correctIndex: 1,
              },
              steps: [
                {
                  working: "$180^\\circ − 40^\\circ = 140^\\circ$.",
                  reasoning: "Angles on a straight line add to $180^\\circ$.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The other angle is $140^\\circ$.",
              examinerNotes: [
                "$220^\\circ$ is greater than a straight angle and cannot be the missing part.",
              ],
            },
            {
              key: "g5xb-lineangle-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "An angle of $73^\\circ$ and angle $x$ are adjacent on a straight line. Find $x$.",
              answer: { type: "numeric", value: 107, unit: "degrees" },
              steps: [
                {
                  working: "$x + 73^\\circ = 180^\\circ$.",
                  reasoning:
                    "The two adjacent angles together make a straight angle.",
                  marks: "M1",
                },
                {
                  working: "$x = 180^\\circ − 73^\\circ = 107^\\circ$.",
                  reasoning:
                    "Subtract the known angle from the total to find the remaining angle.",
                  marks: "A1",
                },
              ],
              finalAnswer: "$x = 107^\\circ$.",
              examinerNotes: [
                "Do not subtract from 90 degrees; the angles form a straight line.",
              ],
            },
            {
              key: "g5xb-lineangle-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Three adjacent angles on a straight line are $35^\\circ$, $82^\\circ$ and $x$. Find $x$.",
              answer: { type: "numeric", value: 63, unit: "degrees" },
              steps: [
                {
                  working: "$35 + 82 = 117^\\circ$.",
                  reasoning: "Add the two known adjacent angles first.",
                  marks: "M1",
                },
                {
                  working: "$180 − 117 = 63^\\circ$.",
                  reasoning: "The unknown completes the total of $180^\\circ$.",
                  marks: "A1",
                },
              ],
              finalAnswer: "$x = 63^\\circ$.",
              examinerNotes: [
                "Adding all three known numbers without using the straight angle does not find the missing part.",
              ],
            },
            {
              key: "g5xb-lineangle-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Two adjacent angles on a straight line are in the ratio 2:3. Find both angles.",
              answer: {
                type: "text",
                accepted: [
                  "72 degrees and 108 degrees",
                  "72° and 108°",
                  "72, 108",
                ],
              },
              steps: [
                {
                  working:
                    "There are 2 + 3 = 5 equal parts; each part is $180^\\circ ÷ 5 = 36^\\circ$.",
                  reasoning:
                    "The two angles together total $180^\\circ$, shared in five ratio parts.",
                  marks: "M1",
                },
                {
                  working: "First angle = 2 × 36 = 72 degrees.",
                  reasoning: "The first angle has two equal parts.",
                  marks: "M1",
                },
                {
                  working:
                    "Second angle = 3 × 36 = 108 degrees; 72 + 108 = 180.",
                  reasoning:
                    "The second has three parts and the check confirms a straight angle.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The angles are $72^\\circ$ and $108^\\circ$.",
              examinerNotes: [
                "The ratio numbers are parts, not the angle sizes themselves.",
              ],
            },
          ],
        }),
      ],
    },
    subStrands: [
      {
        slug: "two-dimensional-shapes",
        title: "Two-dimensional shapes",
        description:
          "Describe circles and quadrilaterals using their defining parts and side properties.",
        concepts: [
          concept({
            slug: "circles-centre-radius-diameter",
            title: "Parts of a circle: centre, radius and diameter",
            summary:
              "Identify the centre, radius and diameter of a circle and use the relationship between radius and diameter.",
            principles: [
              {
                kind: "definition",
                title: "Radius",
                statement:
                  "A radius is a straight line from the centre of a circle to its boundary.",
              },
              {
                kind: "definition",
                title: "Diameter",
                statement:
                  "A diameter is a straight line across a circle through its centre; it is twice the radius.",
              },
            ],
            lesson: {
              objectives: [
                "Identify a circle's centre",
                "Distinguish a radius from a diameter",
                "Find a diameter from a radius or a radius from a diameter",
              ],
              explanation: [
                "A circle is the set of points the same distance from one fixed point. That fixed point is the centre. A radius joins the centre to the circle's curved boundary.",
                "A diameter also has endpoints on the boundary, but it must pass through the centre. It is made of two radii placed end to end, so its length is twice the radius. A chord joins two boundary points but does not always pass through the centre.",
                "Use $d = 2r$ to find the diameter from the radius and $r = d ÷ 2$ to find the radius from the diameter. These rules apply to lengths, so use units such as centimetres.",
              ],
              keyFacts: [
                { title: "Radius", statement: "Centre to boundary: $r$" },
                { title: "Diameter", statement: "$d = 2r$ and $r = d ÷ 2$" },
              ],
              workedExample: {
                problem:
                  "A circular lid has a radius of 6 cm. Find its diameter.",
                steps: [
                  "The diameter is twice the radius.",
                  "$d = 2 × 6 = 12$ cm.",
                ],
                answer: "12 cm",
              },
              commonMistakes: [
                "Calling every line across a circle a diameter even if it misses the centre",
                "Using $d = r ÷ 2$",
                "Confusing a radius with the full distance across the circle",
              ],
              realLifeLink:
                "A learner can identify the centre and diameter across a round plate or bicycle wheel.",
            },
            questions: [
              {
                key: "g5xb-circle-1",
                difficulty: "foundation",
                marks: 1,
                prompt:
                  "Which line segment goes from the centre of a circle to its boundary?",
                answer: {
                  type: "mcq",
                  options: ["Diameter", "Radius", "Side", "Vertex"],
                  correctIndex: 1,
                },
                steps: [
                  {
                    working: "The centre-to-boundary segment is the radius.",
                    reasoning: "That is the definition of a radius.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "Radius.",
                examinerNotes: [
                  "A diameter crosses the whole circle through the centre.",
                ],
              },
              {
                key: "g5xb-circle-2",
                difficulty: "standard",
                marks: 2,
                prompt: "A circle has a radius of 4 cm. Find its diameter.",
                answer: { type: "numeric", value: 8, unit: "cm" },
                steps: [
                  {
                    working: "$d = 2r$.",
                    reasoning:
                      "A diameter is two radii end to end through the centre.",
                    marks: "M1",
                  },
                  {
                    working: "$2 × 4 = 8$ cm.",
                    reasoning: "Twice the 4 cm radius gives the full diameter.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "The diameter is 8 cm.",
                examinerNotes: [
                  "4 cm is the radius, not the full width across the circle.",
                ],
              },
              {
                key: "g5xb-circle-3",
                difficulty: "standard",
                marks: 2,
                prompt:
                  "A round table has a diameter of 18 cm in a model drawing. What is the radius represented in the drawing?",
                answer: { type: "numeric", value: 9, unit: "cm" },
                steps: [
                  {
                    working: "$r = d ÷ 2$.",
                    reasoning:
                      "The radius is half of the diameter through the centre.",
                    marks: "M1",
                  },
                  {
                    working: "$18 ÷ 2 = 9$ cm.",
                    reasoning: "Half of 18 cm is the centre-to-edge distance.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "The radius is 9 cm.",
                examinerNotes: [
                  "Do not double the diameter when the radius is required.",
                ],
              },
              {
                key: "g5xb-circle-4",
                difficulty: "advanced",
                marks: 3,
                prompt:
                  "A circular flower bed has a diameter of 26 m. A learner says its radius is 13 m. Is the learner correct? State the radius and explain.",
                answer: {
                  type: "text",
                  accepted: [
                    "yes; 13 m; radius is half the diameter",
                    "correct, radius 13 m",
                    "yes, because 26 ÷ 2 = 13 m",
                  ],
                },
                steps: [
                  {
                    working: "$r = 26 ÷ 2$.",
                    reasoning:
                      "A diameter is made of two equal radii through the centre.",
                    marks: "M1",
                  },
                  {
                    working: "$26 ÷ 2 = 13$ m.",
                    reasoning:
                      "Dividing the diameter equally gives one centre-to-boundary radius.",
                    marks: "A1",
                  },
                  {
                    working: "The learner is correct: radius = 13 m.",
                    reasoning: "The value and unit match the required radius.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "Yes. The radius is 13 m, half the 26 m diameter.",
                examinerNotes: [
                  "A diameter and radius are different lengths; the diameter is twice as long.",
                ],
              },
            ],
          }),
          concept({
            slug: "quadrilaterals-sides-and-properties",
            title: "Classifying quadrilaterals by their sides",
            summary:
              "Recognise and describe squares, rectangles and parallelograms by counting sides and identifying parallel or equal sides.",
            principles: [
              {
                kind: "definition",
                title: "Quadrilateral",
                statement:
                  "A quadrilateral is a closed flat shape with four straight sides and four vertices.",
              },
              {
                kind: "property",
                title: "Common quadrilaterals",
                statement:
                  "A rectangle has two pairs of equal parallel opposite sides and four right angles; a square has four equal sides and four right angles; a parallelogram has two pairs of parallel opposite sides.",
              },
            ],
            lesson: {
              objectives: [
                "Recognise a quadrilateral from its sides and vertices",
                "Describe squares, rectangles and parallelograms",
                "Use side and angle properties to identify a shape",
              ],
              explanation: [
                "The word quadrilateral means a flat, closed shape with four straight sides. It has four corners, called vertices. A shape with a curved edge or an open gap is not a quadrilateral.",
                "A square has four equal sides and four right angles. A rectangle has four right angles and opposite sides equal, while a parallelogram has both pairs of opposite sides parallel. These properties help identify a shape even when it is turned or drawn at a slant.",
                "A square is also a rectangle because it has four right angles and opposite sides equal; it has the extra property that all four sides are equal. Name a shape using properties, not simply how it looks in a picture.",
              ],
              keyFacts: [
                {
                  title: "Quadrilateral",
                  statement: "4 straight sides, 4 vertices, closed shape.",
                },
                {
                  title: "Square",
                  statement: "4 equal sides and 4 right angles.",
                },
                {
                  title: "Rectangle",
                  statement:
                    "Opposite sides equal and parallel; 4 right angles.",
                },
              ],
              workedExample: {
                problem:
                  "A four-sided shape has four right angles and all four sides equal. Name it.",
                steps: [
                  "It has four straight sides, so it is a quadrilateral.",
                  "Four equal sides and four right angles are the properties of a square.",
                ],
                answer: "A square",
              },
              commonMistakes: [
                "Calling a turned square a different shape because it looks like a diamond",
                "Assuming a rectangle must have all four sides equal",
                "Calling an open four-line drawing a quadrilateral",
              ],
              realLifeLink:
                "Learners can classify tiles, windows and classroom signs by counting their sides and checking their corners.",
            },
            questions: [
              {
                key: "g5xb-quad-1",
                difficulty: "foundation",
                marks: 1,
                prompt:
                  "A closed flat shape has four straight sides. What is it called?",
                answer: {
                  type: "mcq",
                  options: ["Triangle", "Quadrilateral", "Circle", "Pentagon"],
                  correctIndex: 1,
                },
                steps: [
                  {
                    working: "The shape has four straight sides and is closed.",
                    reasoning: "A closed four-sided shape is a quadrilateral.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "A quadrilateral.",
                examinerNotes: ["A triangle has three straight sides."],
              },
              {
                key: "g5xb-quad-2",
                difficulty: "standard",
                marks: 2,
                prompt:
                  "A shape has four right angles and four equal sides. Name the most specific common quadrilateral it is.",
                answer: { type: "text", accepted: ["square", "a square"] },
                steps: [
                  {
                    working: "Four right angles and four equal sides.",
                    reasoning:
                      "A rectangle has right angles; the equal-side property narrows it to a square.",
                    marks: "M1",
                  },
                  {
                    working: "The shape is a square.",
                    reasoning:
                      "A square has four equal sides and four right angles.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "It is a square.",
                examinerNotes: [
                  "Rectangle is a broader description, but square is the most specific answer.",
                ],
              },
              {
                key: "g5xb-quad-3",
                difficulty: "standard",
                marks: 2,
                prompt:
                  "A quadrilateral has two pairs of opposite sides that are parallel. What is the general name for this type of shape?",
                answer: {
                  type: "text",
                  accepted: ["parallelogram", "a parallelogram"],
                },
                steps: [
                  {
                    working: "Both pairs of opposite sides are parallel.",
                    reasoning:
                      "This is the defining side property of a parallelogram.",
                    marks: "M1",
                  },
                  {
                    working: "The shape is a parallelogram.",
                    reasoning:
                      "A rectangle and a square are special parallelograms, but the general name is parallelogram.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "A parallelogram.",
                examinerNotes: [
                  "The shape need not have right angles to be a parallelogram.",
                ],
              },
              {
                key: "g5xb-quad-4",
                difficulty: "advanced",
                marks: 3,
                prompt:
                  "A school window is rectangular. State how many sides it has, how many pairs of opposite sides are equal, and how many right angles it has.",
                answer: {
                  type: "text",
                  accepted: [
                    "4 sides; 2 pairs; 4 right angles",
                    "four sides, two pairs of opposite equal sides, four right angles",
                  ],
                },
                steps: [
                  {
                    working: "A rectangle has 4 sides.",
                    reasoning: "A quadrilateral has four straight sides.",
                    marks: "M1",
                  },
                  {
                    working: "Its opposite sides make 2 equal pairs.",
                    reasoning:
                      "The two lengths are equal to each other, and the two widths are equal to each other.",
                    marks: "M1",
                  },
                  {
                    working: "It has 4 right angles.",
                    reasoning:
                      "Each of the four rectangle corners is a right angle.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "It has 4 sides, 2 pairs of equal opposite sides and 4 right angles.",
                examinerNotes: [
                  "Adjacent sides are not necessarily equal in a rectangle.",
                ],
              },
            ],
          }),
        ],
      },
    ],
  },
  "data-handling": {
    concepts: {
      tables: [
        concept({
          slug: "constructing-frequency-tables-from-data",
          title: "Constructing a frequency table from data",
          summary:
            "Sort a short set of observations into categories, count each category and check the total frequency.",
          principles: [
            {
              kind: "definition",
              title: "Frequency",
              statement:
                "Frequency is the number of times a category or value appears in the data.",
            },
            {
              kind: "principle",
              title: "Frequency total",
              statement:
                "The sum of all category frequencies equals the number of observations recorded.",
            },
          ],
          lesson: {
            objectives: [
              "Identify categories in a small data set",
              "Count and record the frequency of each category",
              "Check the table by adding the frequencies",
            ],
            explanation: [
              "A frequency table organises a list of observations into categories and counts how often each category occurs. Write each category once, then go through the data carefully and record one tally or count each time it appears.",
              "After counting, write the frequency beside each category. Add the frequencies to find the total. If the total does not equal the number of observations in the original list, a value may have been missed or counted twice.",
              "Keep category names clear and use the same categories throughout. A frequency is a count, not a price or a measurement unless the table heading specifically says so.",
            ],
            keyFacts: [
              {
                title: "Frequency",
                statement:
                  "Count how many observations belong to each category.",
              },
              {
                title: "Check",
                statement: "Sum of frequencies = number of data observations.",
              },
            ],
            workedExample: {
              problem:
                "A class records favourite fruit: mango, banana, mango, orange, banana, mango. Find each frequency.",
              steps: [
                "Mango appears 3 times.",
                "Banana appears 2 times; orange appears 1 time.",
                "Check: 3 + 2 + 1 = 6 observations.",
              ],
              answer: "Mango 3, banana 2, orange 1",
            },
            commonMistakes: [
              "Forgetting an observation while counting",
              "Writing the category total in the wrong row",
              "Failing to check the frequency sum against the data list",
            ],
            realLifeLink:
              "A class can turn a quick survey of favourite games or ways of travelling to school into a frequency table.",
          },
          questions: [
            {
              key: "g5xb-tablemake-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "The data are: red, blue, red, green, red. What is the frequency of red?",
              answer: {
                type: "mcq",
                options: ["1", "2", "3", "5"],
                correctIndex: 2,
              },
              steps: [
                {
                  working: "Red appears in positions 1, 3 and 5: count = 3.",
                  reasoning:
                    "Frequency is the number of times the category occurs.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The frequency of red is 3.",
              examinerNotes: [
                "5 is the total number of observations, not the red frequency.",
              ],
            },
            {
              key: "g5xb-tablemake-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A class survey gives the data: walk, matatu, walk, bus, matatu, walk. Give the frequency of each category and the total number of learners.",
              answer: {
                type: "text",
                accepted: [
                  "walk 3, matatu 2, bus 1; total 6",
                  "walk: 3; matatu: 2; bus: 1; 6 learners",
                ],
              },
              steps: [
                {
                  working: "Count walk 3, matatu 2 and bus 1.",
                  reasoning:
                    "Count each category in the list to fill the frequency table.",
                  marks: "M1",
                },
                {
                  working: "3 + 2 + 1 = 6 learners.",
                  reasoning:
                    "Adding frequencies checks and gives the total observations.",
                  marks: "A1",
                },
              ],
              finalAnswer: "Walk 3, matatu 2, bus 1; total 6 learners.",
              examinerNotes: ["Each entry in the list represents one learner."],
            },
            {
              key: "g5xb-tablemake-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A market survey has frequencies: tomatoes 14, onions 9, potatoes 12. What is the total number of customers recorded?",
              answer: { type: "numeric", value: 35, unit: "customers" },
              steps: [
                {
                  working: "Add the frequencies: 14 + 9 + 12.",
                  reasoning:
                    "The total is found by combining all category counts.",
                  marks: "M1",
                },
                {
                  working: "14 + 9 + 12 = 35 customers.",
                  reasoning:
                    "The sum counts every customer recorded in one of the categories.",
                  marks: "A1",
                },
              ],
              finalAnswer: "35 customers were recorded.",
              examinerNotes: ["The largest category alone is not the total."],
            },
            {
              key: "g5xb-tablemake-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "In a class of 30 learners, a frequency table records walk 11, matatu 8, bicycle 4 and school bus 5. Check the total and state whether the table accounts for everyone.",
              answer: {
                type: "text",
                accepted: [
                  "28; no, 2 learners are missing",
                  "No; total is 28, so 2 missing",
                  "28 learners; it does not account for everyone",
                ],
              },
              steps: [
                {
                  working: "11 + 8 + 4 + 5 = 28.",
                  reasoning:
                    "Add all category frequencies to check the table total.",
                  marks: "M1",
                },
                {
                  working: "30 − 28 = 2 learners.",
                  reasoning:
                    "Compare the frequency total with the known class size.",
                  marks: "M1",
                },
                {
                  working:
                    "The table is short by 2, so it does not account for everyone.",
                  reasoning:
                    "A complete table's frequencies must sum to the number surveyed.",
                  marks: "A1",
                },
              ],
              finalAnswer:
                "The frequencies total 28, so 2 learners are unaccounted for.",
              examinerNotes: [
                "Do not assume the table is complete when its total differs from 30.",
              ],
            },
          ],
        }),
      ],
      "bar-graphs": [
        concept({
          slug: "constructing-bar-graphs-from-tables",
          title: "Constructing a bar graph from a frequency table",
          summary:
            "Plan labelled axes and a suitable scale, then draw separate bars whose heights match a table's category frequencies.",
          principles: [
            {
              kind: "convention",
              title: "Bar graph layout",
              statement:
                "Use a title, labelled axes, an even numerical scale and separate bars for distinct categories.",
            },
            {
              kind: "property",
              title: "Bar height",
              statement:
                "Each bar's height represents that category's frequency using the chosen scale.",
            },
          ],
          lesson: {
            objectives: [
              "Choose which axis will show categories and which will show frequencies",
              "Select and label a regular scale",
              "Describe the bars needed to represent a frequency table",
            ],
            explanation: [
              "A bar graph makes category counts easy to compare. Put the categories along one axis and the frequency numbers along the other. Write a title that tells what the data show and label both axes.",
              "Choose a scale that reaches at least the greatest frequency and uses equal steps. For example, if the greatest count is 24, a scale counting by 2s, 3s or 4s may fit. Every interval must represent the same number.",
              "Draw bars of equal width with gaps between them because categories are separate. Make each bar reach the value for its category. When describing a graph in words, state the scale and the heights clearly so another learner could draw it.",
            ],
            keyFacts: [
              {
                title: "Axes",
                statement:
                  "Categories on one axis; values or frequency on the other.",
              },
              {
                title: "Scale",
                statement: "Use equal intervals and label their values.",
              },
              {
                title: "Bars",
                statement:
                  "Bars are equal width and separated by gaps; height shows frequency.",
              },
            ],
            workedExample: {
              problem:
                "A table shows mango 8, banana 12 and orange 4. Describe the bar heights on a graph with a scale of 1 division = 2 learners.",
              steps: [
                "Mango: 8 ÷ 2 = 4 divisions.",
                "Banana: 12 ÷ 2 = 6 divisions; orange: 4 ÷ 2 = 2 divisions.",
                "Label categories and learners, and draw separate bars of these heights.",
              ],
              answer:
                "Mango 4 divisions, banana 6 divisions, orange 2 divisions",
            },
            commonMistakes: [
              "Using unequal intervals on the value axis",
              "Drawing touching bars when categories are separate",
              "Forgetting labels or reading a bar height as divisions rather than the value represented",
            ],
            realLifeLink:
              "Learners can show class survey results as a bar graph to compare choices quickly.",
          },
          questions: [
            {
              key: "g5xb-barcreate-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "When constructing a bar graph of favourite fruits, what should the bars represent?",
              answer: {
                type: "mcq",
                options: [
                  "The frequency for each fruit",
                  "The names of the learners",
                  "The page number",
                  "The number of graph axes",
                ],
                correctIndex: 0,
              },
              steps: [
                {
                  working:
                    "Each fruit category receives a bar whose height shows its count.",
                  reasoning: "Bar height represents the category's frequency.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The bars represent the frequency for each fruit.",
              examinerNotes: [
                "Category labels identify bars; the height shows the number of responses.",
              ],
            },
            {
              key: "g5xb-barcreate-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A frequency table has values 6, 12 and 18. If one graph division represents 3 learners, how many divisions high should each bar be?",
              answer: {
                type: "text",
                accepted: [
                  "2, 4 and 6 divisions",
                  "6: 2 divisions; 12: 4; 18: 6",
                ],
              },
              steps: [
                {
                  working:
                    "Divide each frequency by 3: 6 ÷ 3 = 2 and 12 ÷ 3 = 4.",
                  reasoning:
                    "The scale tells how many learners each division represents.",
                  marks: "M1",
                },
                {
                  working: "18 ÷ 3 = 6 divisions; heights are 2, 4, 6.",
                  reasoning:
                    "Each bar height is its frequency divided by the scale value.",
                  marks: "A1",
                },
              ],
              finalAnswer: "The bars should be 2, 4 and 6 divisions high.",
              examinerNotes: [
                "Do not draw heights 6, 12 and 18 divisions when each division represents 3 learners.",
              ],
            },
            {
              key: "g5xb-barcreate-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A class records maize 15 bags, beans 10 bags and potatoes 5 bags. Give one suitable equal-step scale for a bar graph and state the divisions needed for each bar.",
              answer: {
                type: "text",
                accepted: [
                  "1 division = 5 bags; maize 3, beans 2, potatoes 1",
                  "scale of 5; 3, 2, 1 divisions",
                ],
              },
              steps: [
                {
                  working: "Choose a scale of 1 division = 5 bags.",
                  reasoning:
                    "Five divides each value and reaches the largest frequency of 15.",
                  marks: "M1",
                },
                {
                  working: "15 ÷ 5 = 3; 10 ÷ 5 = 2; 5 ÷ 5 = 1 division.",
                  reasoning:
                    "Divide each value by the number represented by one division.",
                  marks: "A1",
                },
              ],
              finalAnswer:
                "Use 1 division = 5 bags; bar heights are maize 3, beans 2 and potatoes 1 division.",
              examinerNotes: [
                "Other regular scales are acceptable if the heights are adjusted correctly.",
              ],
            },
            {
              key: "g5xb-barcreate-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school survey gives walk 14 learners, matatu 21, bicycle 7 and school bus 28. Describe a suitable scale and the height of each bar in divisions.",
              answer: {
                type: "text",
                accepted: [
                  "1 division = 7 learners; walk 2, matatu 3, bicycle 1, school bus 4",
                  "scale 7; heights 2, 3, 1, 4 divisions",
                ],
              },
              steps: [
                {
                  working: "Choose 1 division = 7 learners.",
                  reasoning:
                    "Seven divides all category values and reaches 28 learners in four divisions.",
                  marks: "M1",
                },
                {
                  working: "14 ÷ 7 = 2; 21 ÷ 7 = 3; 7 ÷ 7 = 1; 28 ÷ 7 = 4.",
                  reasoning:
                    "Divide every frequency by the scale amount to determine each bar height.",
                  marks: "M1",
                },
                {
                  working:
                    "Draw four separate bars at heights 2, 3, 1 and 4 divisions, with labelled axes and a title.",
                  reasoning:
                    "A complete graph description includes scaled bars, categories, values and a title.",
                  marks: "A1",
                },
              ],
              finalAnswer:
                "Use a scale of 1 division = 7 learners; bar heights are 2, 3, 1 and 4 divisions respectively, with a title and labelled axes.",
              examinerNotes: [
                "Scale steps must be equal; bars for categories have gaps.",
              ],
            },
          ],
        }),
      ],
    },
    subStrands: [
      {
        slug: "pictographs",
        title: "Pictographs",
        description:
          "Represent and interpret category data using pictures or symbols with a stated key.",
        concepts: [
          concept({
            slug: "reading-and-constructing-pictographs",
            title: "Reading and constructing pictographs",
            summary:
              "Use a pictograph key to interpret category totals and represent data with correctly scaled symbols.",
            principles: [
              {
                kind: "convention",
                title: "Pictograph key",
                statement:
                  "A key states the number represented by one whole symbol; a half-symbol represents half that number when shown.",
              },
              {
                kind: "principle",
                title: "Total from symbols",
                statement:
                  "Multiply the number of symbols by the value of each symbol, then add category totals when needed.",
              },
            ],
            lesson: {
              objectives: [
                "Read a pictograph key",
                "Find category values from symbols",
                "Choose symbols to represent a small set of data",
              ],
              explanation: [
                "A pictograph uses pictures or symbols to represent counts. The key is essential because one symbol may stand for one item or several items. Read the key before interpreting any row.",
                "To find a category total, multiply the number of whole symbols by the value of one symbol. If a half-symbol appears, it represents half the key value. Add category totals to find a combined total and compare them to find which is greatest.",
                "To construct a pictograph, write a title, list the categories, choose a clear key and draw the number of symbols each value requires. Check that the symbol counts match the data; use a half-symbol only when needed and explain it with the key.",
              ],
              keyFacts: [
                {
                  title: "Read the key",
                  statement: "Value = number of symbols × value of one symbol.",
                },
                {
                  title: "Half symbol",
                  statement:
                    "A half-symbol represents half of the quantity shown by one whole symbol.",
                },
                {
                  title: "Labels",
                  statement:
                    "A pictograph needs a title, category labels and a key.",
                },
              ],
              workedExample: {
                problem:
                  "A pictograph key says one mango symbol represents 4 baskets. The maize row has 3 symbols. How many baskets are shown?",
                steps: [
                  "Each symbol represents 4 baskets.",
                  "3 × 4 = 12 baskets.",
                ],
                answer: "12 baskets",
              },
              commonMistakes: [
                "Counting symbols as one item without reading the key",
                "Forgetting to multiply symbols by the key value",
                "Leaving out the key or category names when constructing a pictograph",
              ],
              realLifeLink:
                "A class can use pictographs to display the number of seedlings grown by different school groups.",
            },
            questions: [
              {
                key: "g5xb-picto-1",
                difficulty: "foundation",
                marks: 1,
                prompt:
                  "A pictograph key says one book symbol represents 5 books. A row has 4 symbols. How many books does it represent?",
                answer: {
                  type: "mcq",
                  options: ["4 books", "9 books", "20 books", "25 books"],
                  correctIndex: 2,
                },
                steps: [
                  {
                    working: "4 × 5 = 20 books.",
                    reasoning:
                      "Multiply the symbol count by the number represented by each symbol.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "20 books.",
                examinerNotes: [
                  "Four symbols do not mean four books when the key represents five per symbol.",
                ],
              },
              {
                key: "g5xb-picto-2",
                difficulty: "standard",
                marks: 2,
                prompt:
                  "A pictograph uses one fish symbol for 2 fish. A tilapia row shows 5 symbols and an omena row shows 3 symbols. How many fish are represented altogether?",
                answer: { type: "numeric", value: 16, unit: "fish" },
                steps: [
                  {
                    working: "Tilapia: 5 × 2 = 10; omena: 3 × 2 = 6.",
                    reasoning:
                      "Convert each symbol count to fish using the key.",
                    marks: "M1",
                  },
                  {
                    working: "10 + 6 = 16 fish.",
                    reasoning:
                      "Add the two category totals for the overall number represented.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "16 fish altogether.",
                examinerNotes: [
                  "Add the fish values, not just the number of symbols.",
                ],
              },
              {
                key: "g5xb-picto-3",
                difficulty: "standard",
                marks: 2,
                prompt:
                  "A pictograph key is one plant symbol = 4 seedlings. A group has 20 seedlings. How many symbols should be drawn for the group?",
                answer: { type: "numeric", value: 5, unit: "symbols" },
                steps: [
                  {
                    working: "20 ÷ 4.",
                    reasoning:
                      "Divide the data total by the value of one symbol to find the number of symbols.",
                    marks: "M1",
                  },
                  {
                    working: "20 ÷ 4 = 5 symbols.",
                    reasoning: "Five symbols represent 5 × 4 = 20 seedlings.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "Draw 5 plant symbols.",
                examinerNotes: [
                  "Multiply when finding a data total from symbols; divide when finding symbols from a total.",
                ],
              },
              {
                key: "g5xb-picto-4",
                difficulty: "advanced",
                marks: 3,
                prompt:
                  "A pictograph key says one sun symbol represents 6 learners. The walk row has 4 symbols, the matatu row has 3 symbols and the bicycle row has 2 symbols. How many learners are represented, and which travel method is most common?",
                answer: {
                  type: "text",
                  accepted: [
                    "54 learners; walking",
                    "54; walk",
                    "54 learners; walk is most common",
                  ],
                },
                steps: [
                  {
                    working:
                      "Walk: 4 × 6 = 24; matatu: 3 × 6 = 18; bicycle: 2 × 6 = 12.",
                    reasoning:
                      "Apply the same key to each category to find its number of learners.",
                    marks: "M1",
                  },
                  {
                    working: "24 + 18 + 12 = 54 learners.",
                    reasoning:
                      "Add all category values to find the overall total.",
                    marks: "M1",
                  },
                  {
                    working: "24 is greatest, so walking is most common.",
                    reasoning:
                      "The category with the most learners has the greatest number of symbols and value.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "54 learners are represented; walking is the most common method.",
                examinerNotes: [
                  "The category with the most symbols is walk; the key scales all categories equally.",
                ],
              },
            ],
          }),
        ],
      },
    ],
  },
};
