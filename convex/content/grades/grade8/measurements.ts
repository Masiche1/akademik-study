import type { StrandSeed } from "../../types.ts";

export const measurements: StrandSeed = {
  slug: "measurements",
  title: "Measurements",
  subStrands: [
    {
      slug: "circles",
      title: "Circles: circumference and area",
      description:
        "Calculate circumference and area of circles using the stated value of pi.",
      concepts: [
        {
          slug: "circle-circumference-and-area",
          title: "Circumference and area of a circle",
          summary:
            "Use radius or diameter to calculate the distance around a circle and the space it encloses.",
          lesson: {
            objectives: [
              "Identify radius and diameter",
              "Calculate circumference using radius or diameter",
              "Calculate circle area and include suitable units",
            ],
            explanation: [
              "The radius is the distance from the centre to the circumference; the diameter passes through the centre and joins two points on the circumference. The diameter is twice the radius. Circumference measures the distance around a circle, while area measures the region inside it.",
              "Use $C=2\\pi r$ or $C=\\pi d$ for circumference and $A=\\pi r^2$ for area. Identify whether the given length is a radius or diameter before substituting. Area is measured in square units, while circumference is measured in linear units.",
            ],
            keyFacts: [
              { title: "Diameter", statement: "$d=2r$" },
              {
                title: "Circle measures",
                statement: "$C=2\\pi r=\\pi d$ and $A=\\pi r^2$",
              },
            ],
            workedExample: {
              problem:
                "Find the circumference of a circle of radius 7 cm. Use $\\pi=\\frac{22}{7}$.",
              steps: [
                "$C=2\\pi r$",
                "$C=2 \\times \\frac{22}{7} \\times 7$",
                "$C=44$ cm",
              ],
              answer: "$44$ cm",
            },
            commonMistakes: [
              "Using the diameter as if it were the radius in the area formula",
              "Using square units for circumference",
              "Forgetting to square the radius in the area formula",
            ],
            realLifeLink:
              "Circumference helps estimate the distance a wheel travels in one complete rotation; area helps estimate materials needed to cover a circular table.",
          },
          questions: [
            {
              key: "g8-cir-1",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "A circle has radius 7 cm. Find its circumference using $\\pi=\\frac{22}{7}$.",
              answer: {
                type: "mcq",
                options: ["$22$ cm", "$44$ cm", "$154$ cm$^2$", "$49$ cm"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Circumference",
                    statement: "$C=2\\pi r$",
                  },
                ],
                steps: [
                  {
                    working: "$C=2 \\times \\frac{22}{7} \\times 7$",
                    reasoning:
                      "Substitute the radius and the stated value of pi.",
                    marks: "M1",
                  },
                  {
                    working: "$C=44$ cm",
                    reasoning:
                      "Circumference is a length, so the answer is in centimetres.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$44$ cm",
              },
            },
            {
              key: "g8-cir-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Find the area of a circle of radius 5 cm. Use $\\pi=3.142$ and give your answer to 3 decimal places.",
              answer: {
                type: "numeric",
                value: 78.55,
                tolerance: 0.0005,
                unit: "cm^2",
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Area of a circle",
                    statement: "$A=\\pi r^2$",
                  },
                ],
                steps: [
                  {
                    working: "$A=3.142 \\times 5^2$",
                    reasoning:
                      "Square the radius before multiplying by the stated value of pi.",
                    marks: "M1",
                  },
                  {
                    working: "$A=3.142 \\times 25=78.55$ cm$^2$",
                    reasoning:
                      "Area is expressed in square centimetres; to 3 decimal places it is 78.550 cm$^2$.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$78.550$ cm$^2$",
                examinerNotes: [
                  "Accept 78.55 or 78.550 within the stated rounding tolerance.",
                ],
              },
            },
            {
              key: "g8-cir-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A circular pond has diameter 14 m. Find its circumference using $\\pi=\\frac{22}{7}$.",
              answer: { type: "numeric", value: 44, unit: "m" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Circumference using diameter",
                    statement: "$C=\\pi d$",
                  },
                ],
                steps: [
                  {
                    working: "$C=\\frac{22}{7} \\times 14$",
                    reasoning:
                      "The given 14 m is the diameter, so use $C=\\pi d$ directly.",
                    marks: "M1",
                  },
                  {
                    working: "$C=44$ m",
                    reasoning: "The circumference is a length.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$44$ m",
              },
            },
            {
              key: "g8-cir-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A circular flower bed has radius 3.5 m. Find the area to one decimal place using $\\pi=3.142$.",
              answer: {
                type: "numeric",
                value: 38.5,
                tolerance: 0.05,
                unit: "m^2",
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Area of a circle",
                    statement: "$A=\\pi r^2$",
                  },
                  {
                    kind: "convention",
                    title: "Rounding",
                    statement:
                      "Round to one decimal place by inspecting the hundredths digit.",
                  },
                ],
                steps: [
                  {
                    working: "$A=3.142 \\times 3.5^2$",
                    reasoning:
                      "Use the radius, not the diameter, and square it.",
                    marks: "M1",
                  },
                  {
                    working: "$A=3.142 \\times 12.25=38.4895$ m$^2$",
                    reasoning: "Multiply by the stated approximation to pi.",
                    marks: "M1",
                  },
                  {
                    working: "$A \\approx 38.5$ m$^2$",
                    reasoning:
                      "The hundredths digit is 8, so round the tenths digit up.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$38.5$ m$^2$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "areas-of-triangles-and-quadrilaterals",
      title: "Area of triangles and quadrilaterals",
      description:
        "Find areas of triangles and common quadrilaterals from suitable dimensions.",
      concepts: [
        {
          slug: "areas-of-plane-shapes",
          title: "Areas of triangles and quadrilaterals",
          summary:
            "Select and apply area formulae for triangles, rectangles, parallelograms and trapezia.",
          lesson: {
            objectives: [
              "Calculate area of triangles from base and perpendicular height",
              "Calculate area of rectangles and parallelograms",
              "Calculate area of trapezia using parallel sides and perpendicular height",
            ],
            explanation: [
              "Area measures the surface enclosed by a plane shape and is reported in square units. For a triangle, use half the product of the base and the perpendicular height. The height must meet the chosen base at a right angle.",
              "A rectangle's area is length multiplied by width; a parallelogram's area is base multiplied by perpendicular height. A trapezium has one pair of parallel sides, and its area is half the sum of those parallel sides multiplied by the perpendicular distance between them.",
            ],
            keyFacts: [
              { title: "Triangle", statement: "$A=\\frac{1}{2}bh$" },
              {
                title: "Parallelogram and trapezium",
                statement:
                  "$A_{\\text{parallelogram}}=bh$; $A_{\\text{trapezium}}=\\frac{1}{2}(a+b)h$ for parallel sides $a,b$.",
              },
            ],
            workedExample: {
              problem:
                "Find the area of a triangle with base 12 cm and perpendicular height 5 cm.",
              steps: [
                "$A=\\frac{1}{2}bh$",
                "$A=\\frac{1}{2} \\times 12 \\times 5$",
                "$A=30$ cm$^2$",
              ],
              answer: "$30$ cm$^2$",
            },
            commonMistakes: [
              "Using a sloping side instead of the perpendicular height",
              "Forgetting the factor one half for triangle and trapezium area",
              "Reporting area in linear units",
            ],
            realLifeLink:
              "Area calculations help estimate paint, roofing sheets or floor tiles for building projects.",
          },
          questions: [
            {
              key: "g8-area-1",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "Find the area of a triangle with base 10 cm and perpendicular height 6 cm.",
              answer: {
                type: "mcq",
                options: [
                  "$60$ cm$^2$",
                  "$30$ cm$^2$",
                  "$16$ cm$^2$",
                  "$32$ cm$^2$",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Triangle area",
                    statement: "$A=\\frac{1}{2}bh$",
                  },
                ],
                steps: [
                  {
                    working: "$A=\\frac{1}{2} \\times 10 \\times 6$",
                    reasoning:
                      "Use half the product of the base and perpendicular height.",
                    marks: "M1",
                  },
                  {
                    working: "$A=30$ cm$^2$",
                    reasoning: "The area is in square centimetres.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$30$ cm$^2$",
              },
            },
            {
              key: "g8-area-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A parallelogram has base 13 cm and perpendicular height 8 cm. Find its area.",
              answer: { type: "numeric", value: 104, unit: "cm^2" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Parallelogram area",
                    statement: "$A=bh$ using perpendicular height.",
                  },
                ],
                steps: [
                  {
                    working: "$A=13 \\times 8$",
                    reasoning: "Multiply the base by its perpendicular height.",
                    marks: "M1",
                  },
                  {
                    working: "$A=104$ cm$^2$",
                    reasoning: "Area is measured in square centimetres.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$104$ cm$^2$",
              },
            },
            {
              key: "g8-area-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A trapezium has parallel sides 9 cm and 15 cm, with perpendicular height 7 cm. Find its area.",
              answer: { type: "numeric", value: 84, unit: "cm^2" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Trapezium area",
                    statement:
                      "$A=\\frac{1}{2}(a+b)h$, where $a$ and $b$ are parallel sides.",
                  },
                ],
                steps: [
                  {
                    working: "$A=\\frac{1}{2}(9+15) \\times 7$",
                    reasoning:
                      "Add the parallel sides, take half, and multiply by the perpendicular height.",
                    marks: "M1",
                  },
                  {
                    working: "$A=\\frac{1}{2} \\times 24 \\times 7=84$ cm$^2$",
                    reasoning: "Evaluate and state the square unit.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$84$ cm$^2$",
              },
            },
            {
              key: "g8-area-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A rectangular plot measures 24 m by 15 m. A triangular flower bed with base 8 m and perpendicular height 6 m is inside it. Find the remaining area of the plot.",
              answer: { type: "numeric", value: 336, unit: "m^2" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Rectangle area",
                    statement: "$A=lw$",
                  },
                  {
                    kind: "formula",
                    title: "Triangle area",
                    statement: "$A=\\frac{1}{2}bh$",
                  },
                ],
                steps: [
                  {
                    working: "$24 \\times 15=360$ m$^2$",
                    reasoning: "Find the area of the full rectangular plot.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{1}{2} \\times 8 \\times 6=24$ m$^2$",
                    reasoning:
                      "Find the flower-bed area using its perpendicular height.",
                    marks: "M1",
                  },
                  {
                    working: "$360-24=336$ m$^2$",
                    reasoning:
                      "Subtract the flower bed area from the total plot area.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$336$ m$^2$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "surface-area",
      title: "Surface area",
      description:
        "Find the total area covering the faces of common three-dimensional solids.",
      concepts: [
        {
          slug: "surface-area-prisms-and-cylinders",
          title: "Surface area of prisms and cylinders",
          summary:
            "Calculate the area of all outside faces using nets and the appropriate face formulae.",
          lesson: {
            objectives: [
              "Interpret a net as the faces of a solid",
              "Find the surface area of a cuboid",
              "Calculate the total surface area of a closed cylinder",
            ],
            explanation: [
              "Surface area is the total area of the outer faces of a solid. A net unfolds a solid into flat faces; calculate each face area and add without missing or double-counting faces. A cuboid has three pairs of equal rectangular faces.",
              "A closed cylinder has two equal circular ends and one curved surface. Its curved surface unwraps to a rectangle with length equal to the base circumference and width equal to the cylinder height. Thus its total surface area is $2\\pi r^2+2\\pi rh$.",
            ],
            keyFacts: [
              { title: "Cuboid", statement: "$SA=2(lw+lh+wh)$" },
              {
                title: "Closed cylinder",
                statement: "$SA=2\\pi r^2+2\\pi rh$",
              },
            ],
            workedExample: {
              problem:
                "Find the surface area of a cuboid measuring 4 cm by 3 cm by 2 cm.",
              steps: [
                "$SA=2(lw+lh+wh)$",
                "$SA=2(4 \\times 3+4 \\times 2+3 \\times 2)$",
                "$SA=2(12+8+6)=52$ cm$^2$",
              ],
              answer: "$52$ cm$^2$",
            },
            commonMistakes: [
              "Finding volume instead of surface area",
              "Counting only one of each pair of cuboid faces",
              "Forgetting one circular end of a closed cylinder",
            ],
            realLifeLink:
              "Surface area estimates the material required to wrap a box, paint a container or cover a tank.",
          },
          questions: [
            {
              key: "g8-sa-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "Find the surface area of a cube with edge 4 cm.",
              answer: {
                type: "mcq",
                options: [
                  "$64$ cm$^2$",
                  "$96$ cm$^2$",
                  "$16$ cm$^2$",
                  "$24$ cm$^2$",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Cube surface area",
                    statement:
                      "A cube has six equal square faces, so $SA=6a^2$.",
                  },
                ],
                steps: [
                  {
                    working: "$SA=6 \\times 4^2$",
                    reasoning:
                      "Find one square face area and multiply by six faces.",
                    marks: "M1",
                  },
                  {
                    working: "$SA=96$ cm$^2$",
                    reasoning:
                      "The total surface area is in square centimetres.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$96$ cm$^2$",
              },
            },
            {
              key: "g8-sa-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Find the total surface area of a cuboid measuring 8 cm by 5 cm by 3 cm.",
              answer: { type: "numeric", value: 158, unit: "cm^2" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Cuboid surface area",
                    statement: "$SA=2(lw+lh+wh)$",
                  },
                ],
                steps: [
                  {
                    working: "$SA=2(8 \\times 5+8 \\times 3+5 \\times 3)$",
                    reasoning:
                      "Add the areas of three different face pairs and double the sum.",
                    marks: "M1",
                  },
                  {
                    working: "$SA=2(40+24+15)=158$ cm$^2$",
                    reasoning: "Evaluate the total area of all six faces.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$158$ cm$^2$",
              },
            },
            {
              key: "g8-sa-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A closed cylinder has radius 3 cm and height 5 cm. Find its total surface area using $\\pi=3.142$.",
              answer: {
                type: "numeric",
                value: 150.816,
                tolerance: 0.001,
                unit: "cm^2",
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Closed cylinder surface area",
                    statement: "$SA=2\\pi r^2+2\\pi rh$",
                  },
                ],
                steps: [
                  {
                    working: "$SA=2(3.142)(3^2)+2(3.142)(3)(5)$",
                    reasoning:
                      "Include two circular ends and the curved surface.",
                    marks: "M1",
                  },
                  {
                    working: "$SA=56.556+94.26=150.816$ cm$^2$",
                    reasoning:
                      "Add all three surface components and use square units.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$150.816$ cm$^2$",
              },
            },
            {
              key: "g8-sa-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A closed cylindrical water tank has radius 7 cm and height 10 cm. Find its total surface area using $\\pi=\\frac{22}{7}$.",
              answer: { type: "numeric", value: 748, unit: "cm^2" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Closed cylinder surface area",
                    statement: "$SA=2\\pi r^2+2\\pi rh$",
                  },
                ],
                steps: [
                  {
                    working:
                      "$2\\pi r^2=2 \\times \\frac{22}{7} \\times 7^2=308$ cm$^2$",
                    reasoning:
                      "Find the area of the two circular ends together.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$2\\pi rh=2 \\times \\frac{22}{7} \\times 7 \\times 10=440$ cm$^2$",
                    reasoning:
                      "The curved surface unwraps to a rectangle with dimensions circumference and height.",
                    marks: "M1",
                  },
                  {
                    working: "$308+440=748$ cm$^2$",
                    reasoning:
                      "Add the ends and curved surface for the closed tank.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$748$ cm$^2$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "volume",
      title: "Volume",
      description:
        "Calculate volumes of cuboids, prisms and cylinders using consistent units.",
      concepts: [
        {
          slug: "volume-of-prisms-and-cylinders",
          title: "Volume of prisms and cylinders",
          summary:
            "Find the capacity of common solids using cross-sectional area multiplied by length or height.",
          lesson: {
            objectives: [
              "Calculate the volume of a cuboid",
              "Use cross-sectional area and length for a prism",
              "Calculate the volume of a cylinder",
            ],
            explanation: [
              "Volume measures the space occupied by a solid. It is measured in cubic units. A cuboid's volume is length times width times height; for a prism, volume is the area of its constant cross-section multiplied by its length.",
              "A cylinder has a circular cross-section, so its volume is the area of the circular base multiplied by its perpendicular height: $V=\\pi r^2h$. Ensure every length is in the same unit before calculating.",
            ],
            keyFacts: [
              { title: "Cuboid", statement: "$V=lwh$" },
              {
                title: "Prism and cylinder",
                statement:
                  "$V=\\text{cross-sectional area} \\times \\text{length}$; cylinder: $V=\\pi r^2h$.",
              },
            ],
            workedExample: {
              problem:
                "Find the volume of a cuboid measuring 6 cm by 4 cm by 3 cm.",
              steps: ["$V=lwh$", "$V=6 \\times 4 \\times 3$", "$V=72$ cm$^3$"],
              answer: "$72$ cm$^3$",
            },
            commonMistakes: [
              "Using square units instead of cubic units",
              "Using diameter rather than radius in a cylinder formula",
              "Mixing centimetres and metres within one calculation",
            ],
            realLifeLink:
              "Volume calculations help determine how much water a tank can hold or how much soil fills a planter.",
          },
          questions: [
            {
              key: "g8-vol-1",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "Find the volume of a cuboid with length 5 cm, width 4 cm and height 3 cm.",
              answer: {
                type: "mcq",
                options: [
                  "$12$ cm$^3$",
                  "$60$ cm$^3$",
                  "$47$ cm$^3$",
                  "$60$ cm$^2$",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Cuboid volume",
                    statement: "$V=lwh$",
                  },
                ],
                steps: [
                  {
                    working: "$V=5 \\times 4 \\times 3$",
                    reasoning: "Multiply the three perpendicular dimensions.",
                    marks: "M1",
                  },
                  {
                    working: "$V=60$ cm$^3$",
                    reasoning: "Volume is expressed in cubic centimetres.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$60$ cm$^3$",
              },
            },
            {
              key: "g8-vol-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A triangular prism has triangular cross-section base 8 cm and perpendicular height 5 cm. The prism is 12 cm long. Find its volume.",
              answer: { type: "numeric", value: 240, unit: "cm^3" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Prism volume",
                    statement:
                      "$V=\\text{cross-sectional area} \\times \\text{length}$",
                  },
                  {
                    kind: "formula",
                    title: "Triangle area",
                    statement: "$A=\\frac{1}{2}bh$",
                  },
                ],
                steps: [
                  {
                    working: "$A=\\frac{1}{2} \\times 8 \\times 5=20$ cm$^2$",
                    reasoning: "Find the area of the triangular cross-section.",
                    marks: "M1",
                  },
                  {
                    working: "$V=20 \\times 12=240$ cm$^3$",
                    reasoning: "Multiply cross-sectional area by prism length.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$240$ cm$^3$",
              },
            },
            {
              key: "g8-vol-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Find the volume of a cylinder of radius 7 cm and height 10 cm. Use $\\pi=\\frac{22}{7}$.",
              answer: { type: "numeric", value: 1540, unit: "cm^3" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Cylinder volume",
                    statement: "$V=\\pi r^2h$",
                  },
                ],
                steps: [
                  {
                    working: "$V=\\frac{22}{7} \\times 7^2 \\times 10$",
                    reasoning:
                      "Substitute the radius and perpendicular height.",
                    marks: "M1",
                  },
                  {
                    working: "$V=1540$ cm$^3$",
                    reasoning: "Use cubic units because this is volume.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$1540$ cm$^3$",
              },
            },
            {
              key: "g8-vol-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A cylindrical tank has radius 0.7 m and height 2 m. Find its volume in cubic metres using $\\pi=\\frac{22}{7}$.",
              answer: {
                type: "numeric",
                value: 3.08,
                tolerance: 0.001,
                unit: "m^3",
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Cylinder volume",
                    statement: "$V=\\pi r^2h$",
                  },
                  {
                    kind: "convention",
                    title: "Consistent units",
                    statement:
                      "All linear dimensions must use the same unit before calculating volume.",
                  },
                ],
                steps: [
                  {
                    working: "$V=\\frac{22}{7} \\times (0.7)^2 \\times 2$",
                    reasoning:
                      "The radius and height are already expressed in metres.",
                    marks: "M1",
                  },
                  {
                    working: "$V=\\frac{22}{7} \\times 0.49 \\times 2$",
                    reasoning:
                      "Square the radius before multiplying by the height.",
                    marks: "M1",
                  },
                  {
                    working: "$V=3.08$ m$^3$",
                    reasoning: "The resulting cubic unit is cubic metres.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$3.08$ m$^3$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "money",
      title: "Money: commission, discount and interest",
      description:
        "Solve monetary problems involving commission, discounts and simple interest.",
      concepts: [
        {
          slug: "commission-discount-interest",
          title: "Commission, discount and simple interest",
          summary:
            "Calculate commission earned, sale prices after discount and simple interest on principal.",
          lesson: {
            objectives: [
              "Find commission as a percentage of sales",
              "Calculate a discount and sale price",
              "Calculate simple interest and total amount",
            ],
            explanation: [
              "Commission is payment calculated as a percentage of the value of sales. First find the sales amount, then multiply by the commission rate expressed as a fraction or decimal.",
              "A discount reduces the marked price. Simple interest is calculated only on the original principal for the stated time: $I=Prt$, with rate $r$ expressed as a decimal and time in years. Add interest to principal to find the total amount due.",
            ],
            keyFacts: [
              {
                title: "Commission",
                statement:
                  "$\\text{commission}=\\frac{\\text{rate}}{100} \\times \\text{sales}$",
              },
              {
                title: "Simple interest",
                statement:
                  "$I=Prt$ and $A=P+I$, where $r$ is a decimal rate and $t$ is in years.",
              },
            ],
            workedExample: {
              problem:
                "Find the simple interest on KSh 5,000 at 8% per annum for 2 years.",
              steps: [
                "Write $r=0.08$ and $t=2$",
                "$I=5000 \\times 0.08 \\times 2$",
                "$I=800$",
              ],
              answer: "KSh 800",
            },
            commonMistakes: [
              "Calculating commission on a cost rather than the stated sales value",
              "Subtracting the discount from 100 rather than from the marked price in money",
              "Using percentage rate as a whole number in the simple-interest formula",
              "Applying compound interest when simple interest is specified",
            ],
            realLifeLink:
              "These calculations help traders understand sales earnings, shoppers compare offers and savers estimate interest.",
          },
          questions: [
            {
              key: "g8-money-1",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "A salesperson earns 5% commission on sales of KSh 20,000. How much commission is earned?",
              answer: {
                type: "mcq",
                options: ["KSh 100", "KSh 1,000", "KSh 4,000", "KSh 19,000"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Commission",
                    statement:
                      "$\\text{commission}=\\frac{\\text{rate}}{100} \\times \\text{sales}$",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{5}{100} \\times 20000$",
                    reasoning: "Apply the commission rate to the sales value.",
                    marks: "M1",
                  },
                  {
                    working: "KSh 1,000",
                    reasoning: "Calculate five hundredths of KSh 20,000.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "KSh 1,000",
              },
            },
            {
              key: "g8-money-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A jacket marked KSh 4,800 is discounted by 15%. Find the amount of the discount.",
              answer: { type: "numeric", value: 720, unit: "KSh" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Discount amount",
                    statement:
                      "$\\text{discount}=\\frac{\\text{discount rate}}{100} \\times \\text{marked price}$",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{15}{100} \\times 4800$",
                    reasoning: "Calculate 15% of the marked price.",
                    marks: "M1",
                  },
                  {
                    working: "KSh 720",
                    reasoning:
                      "The requested amount is the discount, not the sale price.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "KSh 720",
              },
            },
            {
              key: "g8-money-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Find the simple interest on KSh 12,000 invested at 5% per annum for 3 years.",
              answer: { type: "numeric", value: 1800, unit: "KSh" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Simple interest",
                    statement:
                      "$I=Prt$, where the rate $r$ is written as a decimal.",
                  },
                ],
                steps: [
                  {
                    working: "$r=0.05$, so $I=12000 \\times 0.05 \\times 3$",
                    reasoning:
                      "Convert 5% to a decimal and substitute principal, rate and time in years.",
                    marks: "M1",
                  },
                  {
                    working: "$I=1800$",
                    reasoning:
                      "Simple interest is KSh 1,800 for the full three years.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "KSh 1,800",
              },
            },
            {
              key: "g8-money-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A trader sells goods worth KSh 48,000 and earns 7.5% commission. The trader also invests KSh 10,000 at 6% simple interest per annum for 2 years. Find the total commission and interest earned.",
              answer: { type: "numeric", value: 4800, unit: "KSh" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Commission",
                    statement: "$C=\\frac{p}{100} \\times \\text{sales}$",
                  },
                  {
                    kind: "formula",
                    title: "Simple interest",
                    statement: "$I=Prt$",
                  },
                ],
                steps: [
                  {
                    working: "$C=0.075 \\times 48000=3600$",
                    reasoning: "Calculate commission from sales value at 7.5%.",
                    marks: "M1",
                  },
                  {
                    working: "$I=10000 \\times 0.06 \\times 2=1200$",
                    reasoning:
                      "Calculate simple interest on the principal for two years.",
                    marks: "M1",
                  },
                  {
                    working: "$3600+1200=4800$",
                    reasoning:
                      "Add the two distinct earnings to find total commission and interest.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "KSh 4,800",
              },
            },
          ],
        },
      ],
    },
  ],
};
