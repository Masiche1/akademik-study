import type { StrandSeed } from "../../types.ts";

export const geometry: StrandSeed = {
  slug: "geometry",
  title: "Geometry",
  subStrands: [
    {
      slug: "geometrical-constructions",
      title: "Geometrical constructions",
      description:
        "Use a ruler, compass and protractor accurately to construct and bisect geometric figures.",
      concepts: [
        {
          slug: "bisectors-and-triangle-construction",
          title: "Bisectors and triangle construction",
          summary:
            "Construct perpendicular and angle bisectors and use given measurements to construct triangles.",
          lesson: {
            objectives: [
              "Construct a perpendicular bisector using compass arcs",
              "Bisect an angle accurately",
              "Construct a triangle from specified side and angle information",
            ],
            explanation: [
              "A geometrical construction uses accurate instrument work rather than estimation. A compass keeps a fixed radius while drawing arcs; a ruler joins marked points. The perpendicular bisector of a line segment passes through its midpoint at a right angle.",
              "To bisect an angle, draw an arc from its vertex to cut both arms, then use equal-radius arcs from those two points to locate a point inside the angle. Joining this point to the vertex divides the angle into two equal parts. Keep construction arcs visible where appropriate in an assessment.",
            ],
            keyFacts: [
              {
                title: "Perpendicular bisector",
                statement:
                  "It meets a segment at 90 degrees and passes through its midpoint.",
              },
              {
                title: "Angle bisector",
                statement:
                  "An angle bisector divides an angle into two equal angles.",
              },
            ],
            workedExample: {
              problem:
                "Construct the perpendicular bisector of a 6 cm line segment.",
              steps: [
                "Draw segment $AB=6$ cm",
                "Set compass radius greater than 3 cm and draw arcs from A above and below the segment",
                "With the same radius, draw arcs from B to cross the first pair",
                "Join the two arc intersections; the line bisects $AB$ at 90 degrees",
              ],
              answer: "A perpendicular bisector through the midpoint of $AB$",
            },
            commonMistakes: [
              "Changing the compass width between paired arcs",
              "Using a radius smaller than half the segment for a perpendicular bisector",
              "Drawing only an approximate angle bisector by eye",
            ],
            realLifeLink:
              "Accurate construction supports technical drawing, setting out a building and dividing land boundaries.",
          },
          questions: [
            {
              key: "g8-geo-con-1",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "Which description defines the perpendicular bisector of a line segment?",
              answer: {
                type: "mcq",
                options: [
                  "A line through one endpoint parallel to the segment",
                  "A line through the midpoint at 90 degrees",
                  "A line that divides the segment into three equal parts",
                  "A line joining the segment's endpoints",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Perpendicular bisector",
                    statement:
                      "A perpendicular bisector passes through a segment's midpoint and meets it at a right angle.",
                  },
                ],
                steps: [
                  {
                    working: "Identify the midpoint condition",
                    reasoning:
                      "A bisector divides a segment into two equal lengths.",
                    marks: "B1",
                  },
                  {
                    working: "Identify the right angle condition",
                    reasoning: "Perpendicular lines meet at 90 degrees.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "A line through the midpoint at $90^\\circ$",
              },
            },
            {
              key: "g8-geo-con-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "An angle measures $74^\\circ$. What is the measure of each angle after it is bisected?",
              answer: { type: "numeric", value: 37, unit: "degrees" },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Angle bisector",
                    statement:
                      "An angle bisector divides an angle into two equal angles.",
                  },
                ],
                steps: [
                  {
                    working: "$74^\\circ \\div 2$",
                    reasoning: "Split the whole angle equally into two parts.",
                    marks: "M1",
                  },
                  {
                    working: "$37^\\circ$",
                    reasoning: "Each half has half the original measure.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$37^\\circ$",
              },
            },
            {
              key: "g8-geo-con-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A line segment is 10 cm long. How far is its midpoint from either endpoint?",
              answer: { type: "numeric", value: 5, unit: "cm" },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Midpoint",
                    statement:
                      "The midpoint divides a line segment into two equal lengths.",
                  },
                ],
                steps: [
                  {
                    working: "$10 \\div 2$",
                    reasoning: "Divide the full length into two equal parts.",
                    marks: "M1",
                  },
                  {
                    working: "$5$ cm",
                    reasoning:
                      "Each half is the distance from the midpoint to an endpoint.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$5$ cm",
              },
            },
            {
              key: "g8-geo-con-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A triangle has two sides of 6 cm and 8 cm with an included angle of $60^\\circ$. State the construction steps needed to construct the triangle accurately.",
              answer: {
                type: "text",
                accepted: [
                  "draw a 6 cm line; construct a 60 degree angle at one endpoint; mark 8 cm on the angle arm; join the endpoints",
                  "draw 6 cm, construct 60 degrees, mark 8 cm on the ray, join the final points",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Ruler and protractor construction",
                    statement:
                      "Draw given lengths to scale and measure the included angle at the shared endpoint.",
                  },
                  {
                    kind: "definition",
                    title: "Included angle",
                    statement:
                      "The included angle lies between the two given sides.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Draw a 6 cm base and construct a $60^\\circ$ angle at one endpoint",
                    reasoning:
                      "The given angle is between the two specified sides.",
                    marks: "M1",
                  },
                  {
                    working: "Measure 8 cm along the angle arm",
                    reasoning:
                      "This fixes the second given side from the same vertex.",
                    marks: "M1",
                  },
                  {
                    working: "Join the free endpoints",
                    reasoning:
                      "The third side completes the required triangle.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "Construct a 6 cm base, a $60^\\circ$ included angle, mark the 8 cm side, then join the endpoints.",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "coordinates-and-graphs",
      title: "Coordinates and graphs",
      description:
        "Plot coordinates, identify points and interpret straight-line graphs on the Cartesian plane.",
      concepts: [
        {
          slug: "coordinate-plane-and-linear-graphs",
          title: "Coordinates and linear graphs",
          summary:
            "Read ordered pairs and plot or interpret simple straight-line relationships on a grid.",
          lesson: {
            objectives: [
              "Identify the horizontal and vertical axes",
              "Plot and read ordered pairs",
              "Complete a table and plot a simple linear graph",
            ],
            explanation: [
              "A point is described by an ordered pair $(x,y)$. Move horizontally from the origin according to $x$ first, then vertically according to $y$. The horizontal axis is the $x$-axis and the vertical axis is the $y$-axis.",
              "A relationship such as $y=2x+1$ can be shown in a table, as plotted points and as a straight-line graph. Use a consistent scale, label axes with quantities and units, and join points with a ruler when the relationship is linear.",
            ],
            keyFacts: [
              {
                title: "Ordered pair",
                statement:
                  "Coordinates are written $(x,y)$: horizontal coordinate first, vertical coordinate second.",
              },
              {
                title: "Origin",
                statement: "The origin is $(0,0)$, where the two axes cross.",
              },
            ],
            workedExample: {
              problem:
                "For $y=2x+1$, find $y$ when $x=3$ and state the coordinate.",
              steps: [
                "Substitute $x=3$: $y=2(3)+1$",
                "Calculate $y=7$",
                "Write the ordered pair as $(3,7)$",
              ],
              answer: "$(3,7)$",
            },
            commonMistakes: [
              "Reversing $x$ and $y$ coordinates",
              "Starting the plot away from the origin",
              "Using inconsistent intervals on an axis",
            ],
            realLifeLink:
              "Coordinate grids help locate positions on maps and compare quantities such as time and distance.",
          },
          questions: [
            {
              key: "g8-geo-coord-1",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "In the coordinate pair $(4,-2)$, what is the $x$-coordinate?",
              answer: {
                type: "mcq",
                options: ["$4$", "$-2$", "$2$", "$-4$"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Coordinate order",
                    statement:
                      "An ordered pair is written $(x,y)$, with the horizontal coordinate first.",
                  },
                ],
                steps: [
                  {
                    working: "Read the first coordinate",
                    reasoning:
                      "The first value in an ordered pair is the $x$-coordinate.",
                    marks: "B1",
                  },
                  {
                    working: "$x=4$",
                    reasoning: "The coordinate pair is $(4,-2)$.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$4$",
              },
            },
            {
              key: "g8-geo-coord-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "For the point $(-3,5)$, state its horizontal and vertical coordinates.",
              answer: {
                type: "text",
                accepted: ["horizontal -3, vertical 5", "x=-3, y=5", "(-3,5)"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Coordinate order",
                    statement:
                      "Coordinates are written $(x,y)$; $x$ is horizontal and $y$ is vertical.",
                  },
                ],
                steps: [
                  {
                    working: "First coordinate is $-3$",
                    reasoning:
                      "Move horizontally according to the first value.",
                    marks: "B1",
                  },
                  {
                    working: "Second coordinate is $5$",
                    reasoning: "Move vertically according to the second value.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "Horizontal $-3$, vertical $5$",
              },
            },
            {
              key: "g8-geo-coord-3",
              difficulty: "standard",
              marks: 2,
              prompt: "If $y=3x-2$, find $y$ when $x=4$.",
              answer: { type: "numeric", value: 10 },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Substitution",
                    statement:
                      "Replace the variable by its given value and evaluate the expression.",
                  },
                ],
                steps: [
                  {
                    working: "$y=3(4)-2$",
                    reasoning: "Substitute $x=4$ into the relationship.",
                    marks: "M1",
                  },
                  {
                    working: "$y=12-2=10$",
                    reasoning: "Multiply before subtracting.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$y=10$",
              },
            },
            {
              key: "g8-geo-coord-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "The straight-line relationship between hours $x$ and distance $y$ in kilometres is $y=60x$. Find the coordinates for 0, 1 and 2 hours, and state what the gradient represents.",
              answer: {
                type: "text",
                accepted: [
                  "(0,0), (1,60), (2,120); speed 60 km/h",
                  "(0,0) (1,60) (2,120), 60 km per hour",
                  "distance increases by 60 km each hour",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Linear relationship",
                    statement:
                      "Substitution of each $x$-value gives its corresponding $y$-value.",
                  },
                  {
                    kind: "definition",
                    title: "Gradient in context",
                    statement:
                      "For distance against time, the gradient represents speed.",
                  },
                ],
                steps: [
                  {
                    working: "$x=0,1,2$ gives $y=0,60,120$",
                    reasoning:
                      "Substitute each time into $y=60x$ to obtain the plotted coordinates.",
                    marks: "M1",
                  },
                  {
                    working: "Coordinates $(0,0),(1,60),(2,120)$",
                    reasoning:
                      "Write each time and distance as an ordered pair.",
                    marks: "M1",
                  },
                  {
                    working: "$60$ km/h",
                    reasoning:
                      "The distance changes by 60 km for every one-hour increase in time.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "$(0,0)$, $(1,60)$, $(2,120)$; gradient represents $60$ km/h.",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "scale-drawing",
      title: "Scale drawing",
      description:
        "Interpret and apply scales to represent real distances on a drawing or map.",
      concepts: [
        {
          slug: "map-and-plan-scales",
          title: "Using scales in drawings and maps",
          summary:
            "Convert between drawing lengths and actual lengths using a stated scale and consistent units.",
          lesson: {
            objectives: [
              "Interpret a scale statement or ratio",
              "Convert lengths to common units",
              "Find actual distance or drawing length using scale",
            ],
            explanation: [
              "A scale drawing represents a real object or distance at a fixed ratio. For a scale of 1 cm represents 5 km, each centimetre measured on the map corresponds to five kilometres on the ground.",
              "Before calculating, keep the drawing and actual measurements in the units specified by the scale. Multiply to find actual distance from a drawing length; divide to find drawing length from an actual distance. A scale is a ratio of drawing length to actual length.",
            ],
            keyFacts: [
              {
                title: "Scale ratio",
                statement:
                  "$\\text{scale}=\\frac{\\text{drawing length}}{\\text{actual length}}$ when both lengths use the same unit.",
              },
              { title: "Unit conversion", statement: "$1$ km $=100,000$ cm" },
            ],
            workedExample: {
              problem:
                "On a map, 1 cm represents 4 km. What actual distance is represented by 3.5 cm?",
              steps: [
                "Multiply map distance by the kilometre value per centimetre",
                "$3.5 \\times 4=14$",
                "Attach the actual-distance unit",
              ],
              answer: "$14$ km",
            },
            commonMistakes: [
              "Multiplying when the required operation is division",
              "Mixing centimetres and kilometres in a scale ratio",
              "Forgetting to include a unit on the actual distance",
            ],
            realLifeLink:
              "Scale drawings help plan routes and represent land, buildings or roads on paper.",
          },
          questions: [
            {
              key: "g8-geo-scale-1",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "On a map, 1 cm represents 5 km. What actual distance is represented by 4 cm?",
              answer: {
                type: "mcq",
                options: ["$1.25$ km", "$9$ km", "$20$ km", "$25$ km"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Scale factor",
                    statement:
                      "Actual distance equals map distance multiplied by the distance represented per centimetre.",
                  },
                ],
                steps: [
                  {
                    working: "$4 \\times 5$",
                    reasoning: "Four map centimetres each represent 5 km.",
                    marks: "M1",
                  },
                  {
                    working: "$20$ km",
                    reasoning:
                      "Multiply the number of centimetres by the scale value.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$20$ km",
              },
            },
            {
              key: "g8-geo-scale-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A plan uses the scale 1:100. A wall is 6 cm long on the plan. Find its actual length in metres.",
              answer: { type: "numeric", value: 6, unit: "m" },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Scale ratio",
                    statement:
                      "A scale of 1:100 means 1 unit on the plan corresponds to 100 of the same units in reality.",
                  },
                ],
                steps: [
                  {
                    working: "$6 \\times 100=600$ cm",
                    reasoning: "Multiply the plan length by the scale factor.",
                    marks: "M1",
                  },
                  {
                    working: "$600$ cm $=6$ m",
                    reasoning:
                      "Convert centimetres to metres by dividing by 100.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$6$ m",
              },
            },
            {
              key: "g8-geo-scale-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A road is 15 km long. On a map, 1 cm represents 3 km. How long is the road on the map?",
              answer: { type: "numeric", value: 5, unit: "cm" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Inverse scale calculation",
                    statement:
                      "Map length equals actual distance divided by the distance represented per map unit.",
                  },
                ],
                steps: [
                  {
                    working: "$15 \\div 3$",
                    reasoning: "Find the number of 3 km map units in 15 km.",
                    marks: "M1",
                  },
                  {
                    working: "$5$ cm",
                    reasoning: "The map length is 5 units of one centimetre.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$5$ cm",
              },
            },
            {
              key: "g8-geo-scale-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A rectangular school compound measures 8 cm by 5 cm on a plan drawn at scale 1:2,500. Find its actual area in square metres.",
              answer: { type: "numeric", value: 25000, unit: "m^2" },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Scale ratio",
                    statement:
                      "Each plan length is multiplied by 2,500 to obtain the actual length in the same units.",
                  },
                  {
                    kind: "formula",
                    title: "Rectangle area",
                    statement: "$A=lw$",
                  },
                ],
                steps: [
                  {
                    working: "$8 \\times 2500=20,000$ cm $=200$ m",
                    reasoning:
                      "Convert the plan length to actual metres using the scale, then convert centimetres to metres.",
                    marks: "M1",
                  },
                  {
                    working: "$5 \\times 2500=12,500$ cm $=125$ m",
                    reasoning: "Apply the same scale to the other dimension.",
                    marks: "M1",
                  },
                  {
                    working: "$A=200 \\times 125=25,000$ m$^2$",
                    reasoning:
                      "Multiply actual perpendicular dimensions to find compound area.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$25,000$ m$^2$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "common-solids",
      title: "Common solids",
      description:
        "Recognise common three-dimensional solids and describe their faces, edges and vertices.",
      concepts: [
        {
          slug: "properties-of-common-solids",
          title: "Properties of common solids",
          summary:
            "Identify prisms, pyramids and curved solids by their faces and cross-sections.",
          lesson: {
            objectives: [
              "Name common three-dimensional solids",
              "Count faces, edges and vertices of familiar solids",
              "Distinguish prisms, pyramids and curved solids",
            ],
            explanation: [
              "A three-dimensional solid has length, width and height. A polyhedron has flat polygonal faces, straight edges and vertices. A prism has two congruent, parallel end faces and a constant cross-section along its length.",
              "A pyramid has one polygonal base and triangular faces meeting at one apex. A cylinder has two parallel circular ends and one curved surface; a cone has one circular base and one vertex; a sphere has one continuous curved surface. Identify the solid from all its defining features.",
            ],
            keyFacts: [
              {
                title: "Prism",
                statement:
                  "A prism has two congruent parallel ends and the same cross-section throughout its length.",
              },
              {
                title: "Cube",
                statement: "A cube has 6 faces, 12 edges and 8 vertices.",
              },
            ],
            workedExample: {
              problem:
                "State the number of faces, edges and vertices of a cube.",
              steps: [
                "Count its six square faces",
                "Count four edges on each face, noting each edge is shared by two faces: $24 \\div 2=12$",
                "A cube has eight corner points",
              ],
              answer: "6 faces, 12 edges and 8 vertices",
            },
            commonMistakes: [
              "Counting a shared edge twice",
              "Calling a curved surface a flat face without clarifying the convention",
              "Confusing a prism with a pyramid",
            ],
            realLifeLink:
              "Recognising solids helps describe packaging, water containers, buildings and everyday objects.",
          },
          questions: [
            {
              key: "g8-geo-solid-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "How many faces does a cube have?",
              answer: {
                type: "mcq",
                options: ["$4$", "$6$", "$8$", "$12$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Cube",
                    statement: "A cube has six congruent square faces.",
                  },
                ],
                steps: [
                  {
                    working: "Count the top, bottom and four side faces",
                    reasoning:
                      "A cube has a square face in each of these six positions.",
                    marks: "B1",
                  },
                  {
                    working: "$6$ faces",
                    reasoning: "There are six faces in total.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "6 faces",
              },
            },
            {
              key: "g8-geo-solid-2",
              difficulty: "standard",
              marks: 2,
              prompt: "How many vertices does a triangular prism have?",
              answer: { type: "numeric", value: 6, unit: "vertices" },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Triangular prism",
                    statement:
                      "A triangular prism has two congruent triangular ends.",
                  },
                ],
                steps: [
                  {
                    working: "$3$ vertices on each triangular end",
                    reasoning: "Each triangular end has three corners.",
                    marks: "M1",
                  },
                  {
                    working: "$3+3=6$ vertices",
                    reasoning:
                      "The two ends are separate and give six vertices altogether.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "6 vertices",
              },
            },
            {
              key: "g8-geo-solid-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Name the solid that has two parallel circular ends and one curved surface.",
              answer: { type: "text", accepted: ["cylinder", "a cylinder"] },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Cylinder",
                    statement:
                      "A cylinder has two parallel congruent circular ends joined by a curved surface.",
                  },
                ],
                steps: [
                  {
                    working: "Two parallel circular ends",
                    reasoning:
                      "This rules out a cone, which has one circular base.",
                    marks: "B1",
                  },
                  {
                    working: "One curved surface: cylinder",
                    reasoning: "These features together define a cylinder.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "Cylinder",
              },
            },
            {
              key: "g8-geo-solid-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A solid has one square base and four triangular faces that meet at one vertex. Name the solid and state its number of faces, edges and vertices.",
              answer: {
                type: "text",
                accepted: [
                  "square-based pyramid; 5 faces, 8 edges, 5 vertices",
                  "square pyramid; 5 faces, 8 edges, 5 vertices",
                  "square based pyramid: 5 faces, 8 edges, 5 vertices",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Square-based pyramid",
                    statement:
                      "A square-based pyramid has one square base and four triangular faces meeting at one apex.",
                  },
                  {
                    kind: "property",
                    title: "Pyramid counts",
                    statement:
                      "The square base has 4 edges and 4 vertices; the four sloping edges meet at one apex.",
                  },
                ],
                steps: [
                  {
                    working: "Identify a square-based pyramid",
                    reasoning:
                      "One square base and four triangles meeting at an apex define the solid.",
                    marks: "B1",
                  },
                  {
                    working: "Faces $=1+4=5$; edges $=4+4=8$",
                    reasoning:
                      "Count the base and triangular faces, then the base and sloping edges.",
                    marks: "M1",
                  },
                  {
                    working: "Vertices $=4+1=5$",
                    reasoning:
                      "The four base corners and the apex give five vertices.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "Square-based pyramid: 5 faces, 8 edges and 5 vertices",
              },
            },
          ],
        },
      ],
    },
  ],
};
