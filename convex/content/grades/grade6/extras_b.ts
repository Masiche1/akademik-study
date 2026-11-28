import type { GradeExtras, QuestionSeed } from "../../types.ts";

type Principle = QuestionSeed["markscheme"]["principles"][number];
type Step = QuestionSeed["markscheme"]["steps"][number];

function question(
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

const areaPrinciple: Principle = {
  kind: "formula",
  title: "Rectangle area",
  statement:
    "The area of a rectangle is length × width; areas of non-overlapping parts can be added or removed.",
};

const volumePrinciples: Principle[] = [
  {
    kind: "formula",
    title: "Cuboid volume",
    statement:
      "Volume of a cuboid = length × width × height, measured in cubic units.",
  },
  {
    kind: "convention",
    title: "Cubic capacity",
    statement: "1,000 cm³ = 1 L and 1 m³ = 1,000 L.",
  },
];

const quadrilateralPrinciples: Principle[] = [
  {
    kind: "definition",
    title: "Quadrilateral",
    statement:
      "A quadrilateral is a polygon with four straight sides and four interior angles.",
  },
  {
    kind: "property",
    title: "Interior angle sum",
    statement: "The interior angles of any quadrilateral add to 360°.",
  },
];

const netPrinciples: Principle[] = [
  {
    kind: "definition",
    title: "Net",
    statement:
      "A net is a flat arrangement of faces that can be folded to make a three-dimensional object.",
  },
  {
    kind: "property",
    title: "Cube faces",
    statement:
      "A cube has six equal square faces; when folded, each face meets its neighbours along a full edge.",
  },
];

const pictographPrinciples: Principle[] = [
  {
    kind: "convention",
    title: "Pictograph key",
    statement:
      "A pictograph key tells how many items each drawn symbol represents; multiply the symbol count by that value.",
  },
  {
    kind: "principle",
    title: "Comparing categories",
    statement:
      "Add category totals for a combined total, or subtract the smaller from the larger to find a difference.",
  },
];

export const extras: GradeExtras = {
  measurement: {
    concepts: {
      area: [
        {
          slug: "area-of-compound-rectangles",
          title: "Area of compound rectangles",
          summary:
            "Find the area of a joined or L-shaped rectilinear figure by splitting it into rectangles or subtracting a rectangular cut-out.",
          lesson: {
            objectives: [
              "Split a compound rectilinear shape into non-overlapping rectangles",
              "Find a missing section by subtracting a rectangular cut-out",
              "Add or subtract rectangle areas using square units",
            ],
            explanation: [
              "Some floor plans, patios and plots are made from two or more rectangles joined together. Their boundaries may form an L shape, but the total area can still be found from familiar rectangle areas.",
              "One method is to divide the shape into non-overlapping rectangles, calculate each area as length × width, and add the results. Another method is to imagine a larger rectangle around the shape and subtract any missing rectangular part.",
              "Check that the dimensions used for each rectangle match the described sides and that no region has been counted twice. Areas are written in square units such as cm² or m², not ordinary length units.",
            ],
            keyFacts: [
              {
                title: "Split and add",
                statement:
                  "Area of a compound shape = sum of the areas of its non-overlapping parts.",
              },
              {
                title: "Enclose and subtract",
                statement:
                  "Area of an L shape = area of the enclosing rectangle − area of the missing rectangle.",
              },
            ],
            workedExample: {
              problem:
                "An L-shaped paving area is a 10 m by 8 m rectangle with a 4 m by 3 m rectangular corner missing. Find its area.",
              steps: [
                "Area of the full rectangle = 10 × 8 = 80 m².",
                "Area of the missing corner = 4 × 3 = 12 m².",
                "Subtract the missing area: 80 − 12 = 68 m².",
              ],
              answer: "68 m²",
            },
            commonMistakes: [
              "Adding side lengths instead of calculating area",
              "Forgetting to subtract the missing corner or subtracting it twice",
              "Writing m instead of m² for an area",
            ],
            realLifeLink:
              "A family can use compound-area calculations to estimate the tiles needed for an L-shaped veranda or the ground covered by a shamba plot.",
          },
          questions: [
            question(
              "g6xb-area-compound-1",
              "foundation",
              1,
              "A paved school corner consists of two rectangles that do not overlap: 5 m by 4 m and 2 m by 4 m. What is the total paved area?",
              { type: "numeric", value: 28, unit: "m²" },
              [areaPrinciple],
              [
                {
                  working: "5 × 4 + 2 × 4 = 20 + 8 = 28 m²",
                  reasoning:
                    "Find both non-overlapping rectangle areas and add them to get the whole paved area.",
                  marks: "B1",
                },
              ],
              "The total paved area is 28 m².",
              [
                "The side lengths are not added; the rectangles' areas are added.",
              ],
            ),
            question(
              "g6xb-area-compound-2",
              "standard",
              2,
              "An L-shaped shamba plot fits inside a 10 m by 8 m rectangle. A 4 m by 3 m rectangular corner is not part of the plot. Find the plot's area.",
              { type: "numeric", value: 68, unit: "m²" },
              [areaPrinciple],
              [
                {
                  working: "10 × 8 = 80 m²; 4 × 3 = 12 m²",
                  reasoning:
                    "Calculate the enclosing rectangle and the missing corner separately.",
                  marks: "M1",
                },
                {
                  working: "80 − 12 = 68 m²",
                  reasoning:
                    "The missing corner is not part of the plot, so subtract its area.",
                  marks: "A1",
                },
              ],
              "The plot's area is 68 m².",
            ),
            question(
              "g6xb-area-compound-3",
              "standard",
              2,
              "A school garden is made from a 9 m by 4 m rectangle and a 3 m by 2 m rectangle joined along an edge, with no overlap. Find the combined area.",
              { type: "numeric", value: 42, unit: "m²" },
              [areaPrinciple],
              [
                {
                  working: "9 × 4 = 36 m² and 3 × 2 = 6 m²",
                  reasoning: "Calculate the area of each rectangular part.",
                  marks: "M1",
                },
                {
                  working: "36 + 6 = 42 m²",
                  reasoning:
                    "Joined parts with no overlap have areas that add to the combined area.",
                  marks: "A1",
                },
              ],
              "The combined garden area is 42 m².",
            ),
            question(
              "g6xb-area-compound-4",
              "advanced",
              3,
              "A classroom floor is a 12 m by 9 m rectangle with a 4 m by 3 m rectangular alcove excluded. Floor tiles cover 6 m² each. How many tiles are needed to cover the remaining floor exactly?",
              { type: "numeric", value: 16, unit: "tiles" },
              [
                areaPrinciple,
                {
                  kind: "principle",
                  title: "Equal-area groups",
                  statement:
                    "The number of equal-area tiles needed is the floor area divided by the area covered by one tile.",
                },
              ],
              [
                {
                  working: "12 × 9 = 108 m²; 4 × 3 = 12 m²",
                  reasoning:
                    "Calculate the whole rectangle and the excluded alcove.",
                  marks: "M1",
                },
                {
                  working: "108 − 12 = 96 m²",
                  reasoning: "Subtract the alcove because it is not tiled.",
                  marks: "M1",
                },
                {
                  working: "96 ÷ 6 = 16",
                  reasoning:
                    "Divide the tiled area by the area covered by one tile.",
                  marks: "A1",
                },
              ],
              "16 tiles are needed.",
            ),
          ],
        },
      ],
    },
    subStrands: [
      {
        slug: "volume",
        title: "Volume",
        description:
          "Calculate the volume of cubes and cuboids in cubic units and relate cubic centimetres and metres to capacity.",
        concepts: [
          {
            slug: "volume-of-cubes-and-cuboids",
            title: "Volume of cubes and cuboids",
            summary:
              "Calculate the space inside a cube or cuboid by multiplying its length, width and height, then express the result in cubic units or capacity units.",
            lesson: {
              objectives: [
                "Explain volume as the space occupied by a three-dimensional object",
                "Calculate the volume of a cube or cuboid using three dimensions",
                "Relate cubic centimetres and cubic metres to litres",
              ],
              explanation: [
                "Volume measures the space inside a three-dimensional object or container. It can be thought of as the number of unit cubes that fill the object without gaps or overlaps.",
                "A cuboid has length, width and height. Multiplying length by width gives the number of square units in one layer; multiplying by the height counts how many such layers fit. Therefore, volume = length × width × height. A cube uses the same side length for all three dimensions.",
                "Use the same linear unit for all three dimensions before multiplying. Three lengths in centimetres give cubic centimetres (cm³), while dimensions in metres give cubic metres (m³). For capacity, 1,000 cm³ equals 1 L and 1 m³ equals 1,000 L.",
              ],
              keyFacts: [
                {
                  title: "Cuboid formula",
                  statement: "Volume = length × width × height.",
                },
                {
                  title: "Cube formula",
                  statement: "Volume = side × side × side.",
                },
                {
                  title: "Volume and capacity",
                  statement: "1,000 cm³ = 1 L; 1 m³ = 1,000 L.",
                },
              ],
              workedExample: {
                problem:
                  "A rectangular water tank measures 80 cm by 50 cm by 40 cm inside. Find its volume in cm³ and its capacity in litres.",
                steps: [
                  "Volume = 80 × 50 × 40 = 160,000 cm³.",
                  "Since 1,000 cm³ = 1 L, divide by 1,000.",
                  "160,000 ÷ 1,000 = 160 L.",
                ],
                answer: "160,000 cm³, or 160 L",
              },
              commonMistakes: [
                "Multiplying only length and width, which finds the area of one layer rather than the volume",
                "Using mixed units for the three dimensions",
                "Writing cm² instead of cm³ for volume",
              ],
              realLifeLink:
                "Volume helps a family estimate how much water a tank can hold or how much space a box of school supplies occupies.",
            },
            questions: [
              question(
                "g6xb-volume-1",
                "foundation",
                1,
                "A cuboid is 3 cm long, 2 cm wide and 2 cm high. What is its volume?",
                { type: "numeric", value: 12, unit: "cm³" },
                [volumePrinciples[0]],
                [
                  {
                    working: "3 × 2 × 2 = 12 cm³",
                    reasoning:
                      "Multiply all three dimensions to count cubic centimetres in the cuboid.",
                    marks: "B1",
                  },
                ],
                "The volume is 12 cm³.",
              ),
              question(
                "g6xb-volume-2",
                "standard",
                2,
                "A rectangular box for exercise books measures 8 cm by 5 cm by 3 cm. Find its volume.",
                { type: "numeric", value: 120, unit: "cm³" },
                [volumePrinciples[0]],
                [
                  {
                    working: "8 × 5 = 40 cm²",
                    reasoning:
                      "Length times width gives the area of one rectangular layer.",
                    marks: "M1",
                  },
                  {
                    working: "40 × 3 = 120 cm³",
                    reasoning:
                      "Three centimetre-high layers fill the cuboid, giving cubic centimetres.",
                    marks: "A1",
                  },
                ],
                "The box's volume is 120 cm³.",
              ),
              question(
                "g6xb-volume-3",
                "standard",
                2,
                "A cuboid-shaped water tank measures 2 m long, 1 m wide and 1 m high. What is its capacity in litres?",
                { type: "numeric", value: 2000, unit: "L" },
                volumePrinciples,
                [
                  {
                    working: "2 × 1 × 1 = 2 m³",
                    reasoning:
                      "Multiply the three dimensions to find the tank's volume.",
                    marks: "M1",
                  },
                  {
                    working: "2 × 1,000 = 2,000 L",
                    reasoning:
                      "Each cubic metre holds 1,000 litres, so convert the volume to capacity.",
                    marks: "A1",
                  },
                ],
                "The tank's capacity is 2,000 L.",
                [
                  "The 1,000 L conversion applies to each cubic metre, not to each metre of length.",
                ],
              ),
              question(
                "g6xb-volume-4",
                "advanced",
                3,
                "A rectangular tank measures 80 cm by 50 cm by 40 cm inside. How many litres of water can it hold when full?",
                { type: "numeric", value: 160, unit: "L" },
                volumePrinciples,
                [
                  {
                    working: "80 × 50 × 40 = 160,000 cm³",
                    reasoning:
                      "Use all three inside dimensions to find the volume in cubic centimetres.",
                    marks: "M1",
                  },
                  {
                    working: "160,000 ÷ 1,000 = 160",
                    reasoning:
                      "Convert cubic centimetres to litres using 1,000 cm³ = 1 L.",
                    marks: "M1",
                  },
                  {
                    working: "Capacity = 160 L",
                    reasoning:
                      "State the converted volume as the tank's capacity.",
                    marks: "A1",
                  },
                ],
                "The tank can hold 160 L.",
              ),
            ],
          },
        ],
      },
    ],
  },
  geometry: {
    concepts: {
      "three-dimensional-objects": [
        {
          slug: "nets-of-cubes-and-cuboids",
          title: "Nets of cubes and cuboids",
          summary:
            "Recognise and reason about flat nets that fold to make cubes and cuboids by checking the number, shape and arrangement of faces.",
          lesson: {
            objectives: [
              "Describe a net as a flat arrangement of faces that folds into a solid",
              "Recognise the six square faces in a cube net",
              "Check whether a described net can fold without gaps or overlapping faces",
            ],
            explanation: [
              "A net shows the faces of a solid opened out flat. Folding along the edges brings neighbouring faces together to make the three-dimensional object.",
              "A cube net must have exactly six equal squares. When folded, the squares must form the six different faces of the cube; two faces must not try to occupy the same place. A cuboid net has six rectangular faces arranged so matching dimensions meet along corresponding edges.",
              "To reason about a net, check its face count and shapes first. Then imagine folding neighbouring squares up from the flat layout and confirm that all six faces close the solid with no gap or overlap.",
            ],
            keyFacts: [
              {
                title: "Cube net",
                statement:
                  "A cube net has six equal squares and folds to six faces.",
              },
              {
                title: "Cuboid net",
                statement:
                  "A cuboid net has six rectangular faces; opposite faces have matching dimensions.",
              },
            ],
            workedExample: {
              problem:
                "A layout has four equal squares in a row, with one square attached above the second square and one below it. Can it form a cube net?",
              steps: [
                "Count the faces: four in the row, one above and one below make six squares.",
                "The squares are equal, as required for a cube.",
                "When folded, the row makes four side faces and the two attached squares close the top and bottom.",
              ],
              answer: "Yes. The layout can fold to make a cube.",
            },
            commonMistakes: [
              "Accepting a layout with fewer or more than six faces as a cube net",
              "Assuming every arrangement of six squares must fold to a cube",
              "Confusing a flat net with the solid after it is folded",
            ],
            realLifeLink:
              "Packaging designers use nets to plan cartons for books, tea boxes and other goods sold in Kenyan shops.",
          },
          questions: [
            question(
              "g6xb-net-1",
              "foundation",
              1,
              "How many square faces are needed in a net that folds to make a cube?",
              { type: "numeric", value: 6, unit: "faces" },
              [netPrinciples[0], netPrinciples[1]],
              [
                {
                  working: "A cube has 6 faces.",
                  reasoning: "A net lays out every face of the solid once.",
                  marks: "B1",
                },
              ],
              "Six square faces are needed.",
            ),
            question(
              "g6xb-net-2",
              "standard",
              2,
              "A box is a cuboid measuring 8 cm by 5 cm by 3 cm. What are the dimensions of its two largest opposite faces?",
              {
                type: "text",
                accepted: [
                  "8 cm by 5 cm",
                  "5 cm by 8 cm",
                  "8 by 5 cm",
                  "5 by 8 cm",
                ],
              },
              [
                netPrinciples[0],
                {
                  kind: "property",
                  title: "Opposite cuboid faces",
                  statement:
                    "Opposite faces of a cuboid are equal rectangles with the same pair of dimensions.",
                },
              ],
              [
                {
                  working:
                    "The face areas are 8 × 5 = 40 cm², 8 × 3 = 24 cm² and 5 × 3 = 15 cm².",
                  reasoning:
                    "Each face uses a pair of the cuboid's dimensions; compare the three possible face areas.",
                  marks: "M1",
                },
                {
                  working: "The largest faces measure 8 cm by 5 cm.",
                  reasoning:
                    "The 8 cm by 5 cm rectangle has the greatest area and occurs on two opposite faces.",
                  marks: "A1",
                },
              ],
              "The two largest opposite faces each measure 8 cm by 5 cm.",
            ),
            question(
              "g6xb-net-3",
              "standard",
              2,
              "A net has four equal squares in a row, with one equal square attached above the second square and one below it. How many square faces will the folded cube have?",
              { type: "numeric", value: 6, unit: "faces" },
              [netPrinciples[0], netPrinciples[1]],
              [
                {
                  working:
                    "There are four squares in the row and two attached squares: 4 + 2 = 6.",
                  reasoning: "Count each square in the flat net once.",
                  marks: "M1",
                },
                {
                  working: "The folded cube has 6 square faces.",
                  reasoning:
                    "Folding changes the arrangement, not the number of faces represented by the net.",
                  marks: "A1",
                },
              ],
              "The folded cube has 6 square faces.",
            ),
            question(
              "g6xb-net-4",
              "advanced",
              3,
              "A pupil draws a proposed cube net with five equal squares in a row and one square attached above the middle square. Is it a valid cube net? Explain using its faces.",
              {
                type: "text",
                accepted: [
                  "no; it has six squares but five in a row cannot fold to the four side faces of a cube",
                  "no, the five squares in a row would overlap when folded",
                  "not valid; a cube has four side faces, not five in one row",
                ],
              },
              [netPrinciples[0], netPrinciples[1]],
              [
                {
                  working: "The layout contains 5 + 1 = 6 squares.",
                  reasoning:
                    "A cube net must contain six faces, so counting alone is a necessary check.",
                  marks: "B1",
                },
                {
                  working:
                    "Five squares in one row cannot wrap around a cube as its side faces.",
                  reasoning:
                    "A cube has four side faces around its middle; folding a fifth consecutive side square would overlap an already occupied face.",
                  marks: "M1",
                },
                {
                  working: "The proposed layout is not a valid cube net.",
                  reasoning:
                    "Its folded faces would overlap, so it cannot make the six distinct faces of a cube.",
                  marks: "A1",
                },
              ],
              "No. Although it has six squares, the five-square row would overlap when folded, so it is not a cube net.",
              [
                "Six faces are necessary but not sufficient; their arrangement must also fold without overlap.",
              ],
            ),
          ],
        },
      ],
    },
    subStrands: [
      {
        slug: "two-dimensional-shapes",
        title: "Two-dimensional shapes",
        description:
          "Classify quadrilaterals using their side and angle properties and apply the interior-angle sum of a quadrilateral.",
        concepts: [
          {
            slug: "classify-quadrilaterals",
            title: "Classify quadrilaterals",
            summary:
              "Identify common quadrilaterals from their side and angle properties and use the four-angle sum to find a missing angle.",
            lesson: {
              objectives: [
                "Identify a quadrilateral by counting its four straight sides",
                "Distinguish squares, rectangles and parallelograms by side and angle properties",
                "Find an unknown interior angle using the quadrilateral angle sum",
              ],
              explanation: [
                "A quadrilateral is a closed two-dimensional shape with four straight sides. Particular quadrilaterals have extra properties that help identify them.",
                "A square has four equal sides and four right angles. A rectangle has four right angles and equal opposite sides. A parallelogram has two pairs of opposite parallel sides; its angles need not be right angles. A square is also a rectangle, but not every rectangle is a square.",
                "The interior angles of every quadrilateral add to 360°. If three angles are known, add them and subtract their total from 360° to find the fourth angle. The answer should fit the shape's angle properties.",
              ],
              keyFacts: [
                {
                  title: "Square",
                  statement:
                    "A square has four equal sides and four right angles.",
                },
                {
                  title: "Rectangle",
                  statement:
                    "A rectangle has four right angles and two pairs of equal opposite sides.",
                },
                {
                  title: "Quadrilateral angles",
                  statement:
                    "The four interior angles of a quadrilateral add to 360°.",
                },
              ],
              workedExample: {
                problem:
                  "Three angles of a quadrilateral are 90°, 90° and 110°. Find the fourth angle.",
                steps: [
                  "The angles in a quadrilateral add to 360°.",
                  "Known angles total 90° + 90° + 110° = 290°.",
                  "Fourth angle = 360° − 290° = 70°.",
                ],
                answer: "70°",
              },
              commonMistakes: [
                "Assuming every rectangle has four equal sides",
                "Calling a parallelogram a rectangle when it has no right angles",
                "Using 180° as the total for a quadrilateral's four interior angles",
              ],
              realLifeLink:
                "Recognising quadrilaterals helps pupils describe classroom windows, floor tiles, noticeboards and the shapes of garden plots.",
            },
            questions: [
              question(
                "g6xb-quad-1",
                "foundation",
                1,
                "Which quadrilateral has four equal sides and four right angles?",
                {
                  type: "mcq",
                  options: ["Rectangle", "Parallelogram", "Square", "Triangle"],
                  correctIndex: 2,
                },
                [
                  quadrilateralPrinciples[0],
                  {
                    kind: "property",
                    title: "Square properties",
                    statement:
                      "A square has four equal sides and four right angles.",
                  },
                ],
                [
                  {
                    working:
                      "Four equal sides and four right angles are the defining properties of a square.",
                    reasoning:
                      "A rectangle need not have four equal sides, and a parallelogram need not have right angles.",
                    marks: "B1",
                  },
                ],
                "A square.",
              ),
              question(
                "g6xb-quad-2",
                "standard",
                2,
                "A quadrilateral has two pairs of opposite parallel sides, but none of its angles is 90°. What is the most specific name for it from these choices?",
                {
                  type: "mcq",
                  options: ["Square", "Rectangle", "Parallelogram", "Triangle"],
                  correctIndex: 2,
                },
                [
                  quadrilateralPrinciples[0],
                  {
                    kind: "definition",
                    title: "Parallelogram",
                    statement:
                      "A parallelogram has two pairs of opposite parallel sides; its angles need not be right angles.",
                  },
                ],
                [
                  {
                    working:
                      "The shape has two pairs of opposite parallel sides.",
                    reasoning:
                      "This property identifies the parallelogram family.",
                    marks: "M1",
                  },
                  {
                    working:
                      "It is a parallelogram, not a rectangle or square because it has no right angles.",
                    reasoning:
                      "Rectangles and squares require four right angles.",
                    marks: "A1",
                  },
                ],
                "It is a parallelogram.",
                [
                  "A square is a special rectangle, and a rectangle is a special parallelogram; the no-right-angle condition rules them out here.",
                ],
              ),
              question(
                "g6xb-quad-3",
                "standard",
                2,
                "A rectangular school noticeboard is 90 cm long and 50 cm wide. State one pair of equal opposite sides and explain why they are equal.",
                {
                  type: "text",
                  accepted: [
                    "the two 90 cm sides are equal",
                    "the opposite 90 cm sides",
                    "the two 50 cm sides are equal",
                    "the opposite 50 cm sides",
                  ],
                },
                [
                  {
                    kind: "property",
                    title: "Rectangle sides",
                    statement:
                      "Opposite sides of a rectangle are equal in length.",
                  },
                ],
                [
                  {
                    working:
                      "The opposite long sides are each 90 cm; the opposite short sides are each 50 cm.",
                    reasoning: "A rectangle has two pairs of opposite sides.",
                    marks: "M1",
                  },
                  {
                    working: "Either opposite pair is equal in length.",
                    reasoning:
                      "Equality of opposite sides is a property of every rectangle.",
                    marks: "A1",
                  },
                ],
                "The two opposite 90 cm sides are equal (or the two opposite 50 cm sides are equal).",
              ),
              question(
                "g6xb-quad-4",
                "advanced",
                3,
                "Three interior angles of a quadrilateral are 85°, 95° and 110°. Find the fourth angle and show how you know.",
                { type: "numeric", value: 70, unit: "degrees" },
                [quadrilateralPrinciples[1]],
                [
                  {
                    working: "85° + 95° + 110° = 290°",
                    reasoning: "Add the three known interior angles first.",
                    marks: "M1",
                  },
                  {
                    working: "360° − 290°",
                    reasoning:
                      "The full interior-angle total for a quadrilateral is 360°.",
                    marks: "M1",
                  },
                  {
                    working: "The fourth angle is 70°.",
                    reasoning:
                      "Subtract the known total from 360° to complete the quadrilateral angle sum.",
                    marks: "A1",
                  },
                ],
                "The fourth angle is 70°.",
              ),
            ],
          },
        ],
      },
    ],
  },
  "data-handling": {
    subStrands: [
      {
        slug: "pictographs",
        title: "Pictographs",
        description:
          "Read and interpret pictographs using their keys to compare categories and calculate totals.",
        concepts: [
          {
            slug: "read-and-interpret-pictographs",
            title: "Read and interpret pictographs",
            summary:
              "Use a pictograph key to translate symbols into quantities, compare categories and find totals or differences.",
            lesson: {
              objectives: [
                "Use a pictograph key to find the value represented by a symbol",
                "Calculate totals and differences from pictograph data",
                "Check that each category and its symbol count are interpreted correctly",
              ],
              explanation: [
                "A pictograph uses pictures or symbols to represent data in categories. Its title tells what the data is about, and the category labels show what each row or column represents.",
                "The key is essential: it tells how many items one drawn symbol represents. For example, if one drawn book represents 5 books borrowed, then 4 drawn books represent 4 × 5 = 20 books.",
                "After translating each symbol count into an actual quantity, add category values for a total or subtract to compare them. If a key uses part of a symbol, count that fraction of its stated value; always check the key before calculating.",
              ],
              keyFacts: [
                {
                  title: "Pictograph key",
                  statement:
                    "Actual quantity = number of symbols × quantity represented by one symbol.",
                },
                {
                  title: "Totals and differences",
                  statement:
                    "Add translated category quantities for a total; subtract to find how many more or fewer.",
                },
              ],
              workedExample: {
                problem:
                  "A pictograph uses one drawn maize sack to represent 4 sacks. The rows for Amina and Baraka show 5 and 3 sacks symbols. How many sacks do they represent altogether?",
                steps: [
                  "Amina: 5 × 4 = 20 sacks.",
                  "Baraka: 3 × 4 = 12 sacks.",
                  "Total = 20 + 12 = 32 sacks.",
                ],
                answer: "32 sacks",
              },
              commonMistakes: [
                "Counting symbols without multiplying by the key value",
                "Using a key from a different pictograph",
                "Adding symbol counts when the question asks for a difference in actual quantities",
              ],
              realLifeLink:
                "A class can use pictographs to show fruit harvested from a school garden, books borrowed or pupils' preferred games.",
            },
            questions: [
              question(
                "g6xb-picto-1",
                "foundation",
                1,
                "In a pictograph, one drawn maize-sack symbol represents 5 sacks. A farmer's row has 4 symbols. How many sacks does it represent?",
                { type: "numeric", value: 20, unit: "sacks" },
                [pictographPrinciples[0]],
                [
                  {
                    working: "4 × 5 = 20",
                    reasoning:
                      "Each of the four symbols represents five sacks, so multiply the count by the key value.",
                    marks: "B1",
                  },
                ],
                "The row represents 20 sacks.",
              ),
              question(
                "g6xb-picto-2",
                "standard",
                2,
                "A pictograph key says one drawn book represents 4 books borrowed. Class 6A has 6 symbols and Class 6B has 3 symbols. How many more books did Class 6A borrow?",
                { type: "numeric", value: 12, unit: "books" },
                pictographPrinciples,
                [
                  {
                    working:
                      "Class 6A: 6 × 4 = 24 books; Class 6B: 3 × 4 = 12 books.",
                    reasoning:
                      "Translate both symbol counts using the same key before comparing.",
                    marks: "M1",
                  },
                  {
                    working: "24 − 12 = 12 books",
                    reasoning:
                      "Subtract the smaller number of books from the larger to find how many more.",
                    marks: "A1",
                  },
                ],
                "Class 6A borrowed 12 more books.",
              ),
              question(
                "g6xb-picto-3",
                "standard",
                2,
                "A pictograph for a school garden uses one drawn basket to represent 6 kg of vegetables. The sukuma wiki row has 5 symbols and the spinach row has 4 symbols. Find the combined mass.",
                { type: "numeric", value: 54, unit: "kg" },
                pictographPrinciples,
                [
                  {
                    working:
                      "Sukuma wiki: 5 × 6 = 30 kg; spinach: 4 × 6 = 24 kg.",
                    reasoning:
                      "Use the basket key to convert each category's symbols into kilograms.",
                    marks: "M1",
                  },
                  {
                    working: "30 + 24 = 54 kg",
                    reasoning:
                      "Add the two category masses to find the combined mass.",
                    marks: "A1",
                  },
                ],
                "The combined mass is 54 kg.",
              ),
              question(
                "g6xb-picto-4",
                "advanced",
                3,
                "A pictograph key states that one full drawn jerrycan represents 8 L. Wanjiru's row has 7 full jerrycan symbols and Kamau's row has 4 full symbols. How many litres do they represent altogether, and how many more litres does Wanjiru represent?",
                {
                  type: "text",
                  accepted: [
                    "88 L altogether and 24 L more",
                    "88 litres altogether and 24 litres more",
                    "Wanjiru 56 L, Kamau 32 L; total 88 L, difference 24 L",
                  ],
                },
                pictographPrinciples,
                [
                  {
                    working: "Wanjiru: 7 × 8 = 56 L; Kamau: 4 × 8 = 32 L.",
                    reasoning:
                      "Translate each row using the stated value of one full symbol.",
                    marks: "M1",
                  },
                  {
                    working: "Total = 56 + 32 = 88 L.",
                    reasoning:
                      "Add the two amounts to find how many litres they represent altogether.",
                    marks: "M1",
                  },
                  {
                    working: "Difference = 56 − 32 = 24 L.",
                    reasoning:
                      "Subtract the smaller amount from the larger to find how many more Wanjiru represents.",
                    marks: "A1",
                  },
                ],
                "Together they represent 88 L; Wanjiru represents 24 L more.",
                [
                  "The key value applies to each symbol, so compare actual litres rather than symbol counts alone.",
                ],
              ),
            ],
          },
        ],
      },
    ],
  },
};
