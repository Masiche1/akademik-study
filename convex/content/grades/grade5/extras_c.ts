import type { GradeExtras } from "../../types.ts";
import { concept } from "./_shared.ts";

/** Grade 5 part c: deepens Lines, 3D objects and Pictographs. */
export const extras: GradeExtras = {
  geometry: {
    concepts: {
      lines: [
        concept({
          slug: "horizontal-vertical-oblique-lines",
          title: "Horizontal, vertical and oblique lines",
          summary:
            "Describe lines by their direction: level (horizontal), upright (vertical) or slanting (oblique).",
          principles: [
            {
              kind: "definition",
              title: "Horizontal line",
              statement:
                "A horizontal line runs level from left to right, like the surface of still water.",
            },
            {
              kind: "definition",
              title: "Vertical line",
              statement:
                "A vertical line runs straight up and down, like a hanging plumb line.",
            },
            {
              kind: "definition",
              title: "Oblique line",
              statement:
                "An oblique line slants; it is neither horizontal nor vertical.",
            },
            {
              kind: "property",
              title: "Horizontal meets vertical",
              statement:
                "A horizontal line and a vertical line meet at a right angle of $90^\\circ$, so they are perpendicular.",
            },
          ],
          lesson: {
            objectives: [
              "Identify horizontal, vertical and oblique lines",
              "Relate horizontal and vertical lines to perpendicular lines",
              "Find these lines in shapes and the environment",
            ],
            explanation: [
              "We can describe a line by its direction on a page or in the world. A horizontal line is level, running from left to right like the top edge of a chalkboard. A vertical line stands upright, like a flagpole or the side of a door.",
              "A line that slants is called oblique. The sloping side of a roof, a ladder leaning on a wall and the diagonal of a rectangle are oblique.",
              "A horizontal line and a vertical line always meet at a square corner, so they are perpendicular. Two horizontal lines are parallel to each other, and two vertical lines are parallel to each other.",
            ],
            keyFacts: [
              { title: "Horizontal", statement: "Level, left to right." },
              { title: "Vertical", statement: "Upright, top to bottom." },
              {
                title: "Oblique",
                statement: "Slanting; neither horizontal nor vertical.",
              },
            ],
            workedExample: {
              problem:
                "A house drawing shows the floor, the walls and the two sloping sides of the roof. Classify each type of line.",
              steps: [
                "The floor is level, so it is horizontal.",
                "The walls stand upright, so they are vertical.",
                "The roof sides slant, so they are oblique.",
              ],
              answer: "Floor: horizontal; walls: vertical; roof sides: oblique",
            },
            commonMistakes: [
              "Calling every slanting line vertical",
              "Thinking a line must be long to be horizontal",
              "Forgetting that a horizontal and a vertical line are perpendicular",
            ],
            realLifeLink:
              "Builders use a spirit level to check that shelves are horizontal and a plumb line to check that walls are vertical.",
          },
          questions: [
            {
              key: "g5xc-hvo-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "A flagpole stands straight up from the ground. What type of line does the flagpole show?",
              answer: {
                type: "mcq",
                options: ["Horizontal", "Vertical", "Oblique", "Curved"],
                correctIndex: 1,
              },
              steps: [
                {
                  working: "The flagpole runs straight up and down.",
                  reasoning: "An upright line is vertical.",
                  marks: "A1",
                },
              ],
              finalAnswer: "Vertical",
            },
            {
              key: "g5xc-hvo-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A ladder leans against a wall. Is the ladder horizontal, vertical or oblique? Give a reason.",
              answer: {
                type: "text",
                accepted: ["oblique", "oblique line", "it is oblique"],
              },
              steps: [
                {
                  working: "The ladder slants between the ground and the wall.",
                  reasoning: "It is not level and not upright.",
                  marks: "M1",
                },
                {
                  working: "The ladder is oblique.",
                  reasoning:
                    "A slanting line that is neither horizontal nor vertical is oblique.",
                  marks: "A1",
                },
              ],
              finalAnswer: "Oblique, because it slants",
            },
            {
              key: "g5xc-hvo-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "The top edge of a table is horizontal and a table leg is vertical. What size is the angle where they meet?",
              answer: { type: "numeric", value: 90, unit: "degrees" },
              steps: [
                {
                  working: "A horizontal line meets a vertical line.",
                  reasoning: "Horizontal and vertical lines are perpendicular.",
                  marks: "M1",
                },
                {
                  working: "The angle is $90^\\circ$.",
                  reasoning: "Perpendicular lines meet at a right angle.",
                  marks: "A1",
                },
              ],
              finalAnswer: "$90^\\circ$",
            },
            {
              key: "g5xc-hvo-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A rectangle stands on its longer side and one diagonal is drawn. How many of its 5 lines (4 sides and 1 diagonal) are horizontal, vertical and oblique?",
              answer: {
                type: "text",
                accepted: [
                  "2 horizontal, 2 vertical, 1 oblique",
                  "2, 2, 1",
                  "2 horizontal 2 vertical 1 oblique",
                ],
              },
              steps: [
                {
                  working: "The top and bottom sides are level: 2 horizontal.",
                  reasoning:
                    "The rectangle rests on its longer side, so those sides are horizontal.",
                  marks: "M1",
                },
                {
                  working: "The left and right sides are upright: 2 vertical.",
                  reasoning: "They meet the horizontal sides at right angles.",
                  marks: "M1",
                },
                {
                  working: "The diagonal slants: 1 oblique.",
                  reasoning:
                    "A diagonal joining opposite corners is neither level nor upright.",
                  marks: "A1",
                },
              ],
              finalAnswer: "2 horizontal, 2 vertical and 1 oblique",
            },
          ],
        }),
        concept({
          slug: "drawing-parallel-perpendicular-lines",
          title: "Drawing parallel and perpendicular lines",
          summary:
            "Use a ruler and a set square to draw lines that are parallel or perpendicular to a given line.",
          principles: [
            {
              kind: "principle",
              title: "Drawing perpendicular lines",
              statement:
                "Place one right-angle edge of a set square along the given line and draw along the other right-angle edge; the new line meets the first at $90^\\circ$.",
            },
            {
              kind: "principle",
              title: "Drawing parallel lines",
              statement:
                "Slide a set square along a fixed ruler; every line drawn along the same edge of the set square is parallel.",
            },
            {
              kind: "property",
              title: "Equal distance",
              statement:
                "Parallel lines are the same perpendicular distance apart at every point.",
            },
          ],
          lesson: {
            objectives: [
              "Draw a line perpendicular to a given line",
              "Draw a line parallel to a given line",
              "Check drawings by measuring distances and angles",
            ],
            explanation: [
              "A set square has a right-angled corner. To draw a perpendicular line, line up one edge of the right angle with the given line, then draw along the other edge. The two lines meet at $90^\\circ$.",
              "To draw a parallel line, hold a ruler firmly and place a set square against it so one edge lies on the given line. Slide the set square along the ruler and draw along the same edge. Because the direction does not change, the lines are parallel.",
              "Check parallel lines by measuring the gap at two different points; the distances should be equal. Check a perpendicular line with the corner of the set square or a protractor.",
            ],
            keyFacts: [
              {
                title: "Set square",
                statement: "Its right-angled corner gives perpendicular lines.",
              },
              {
                title: "Slide method",
                statement:
                  "Sliding a set square along a ruler gives parallel lines.",
              },
              {
                title: "Check",
                statement: "Parallel lines have equal gaps at every point.",
              },
            ],
            workedExample: {
              problem:
                "A line AB is drawn. Describe how to draw a line through point C, 3 cm above AB, that is parallel to AB.",
              steps: [
                "Place a set square edge on AB and a ruler against the set square.",
                "Hold the ruler still and slide the set square until its edge passes through C.",
                "Draw along the edge, then check the gap is 3 cm at two points.",
              ],
              answer:
                "Slide the set square along the ruler to C and draw; the gap stays 3 cm.",
            },
            commonMistakes: [
              "Letting the ruler move while sliding the set square",
              "Measuring the gap at a slant instead of straight across",
              "Using the sloping edge of the set square for a perpendicular line",
            ],
            realLifeLink:
              "Carpenters and tailors draw parallel and perpendicular guide lines before cutting wood or cloth.",
          },
          questions: [
            {
              key: "g5xc-draw-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "Which instrument has a right-angled corner used to draw perpendicular lines?",
              answer: {
                type: "mcq",
                options: ["Compass", "Set square", "Protractor only", "Eraser"],
                correctIndex: 1,
              },
              steps: [
                {
                  working: "A set square has a $90^\\circ$ corner.",
                  reasoning:
                    "Drawing along its two right-angle edges gives perpendicular lines.",
                  marks: "A1",
                },
              ],
              finalAnswer: "Set square",
            },
            {
              key: "g5xc-draw-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Two lines are drawn on a page. The gap between them is 4 cm at the left end and 4 cm at the right end. Are the lines parallel? Explain.",
              answer: {
                type: "text",
                accepted: [
                  "yes",
                  "yes, parallel",
                  "yes they are parallel",
                  "parallel",
                ],
              },
              steps: [
                {
                  working: "The gap is 4 cm at both ends.",
                  reasoning:
                    "Compare the distance between the lines at two points.",
                  marks: "M1",
                },
                {
                  working: "The lines are parallel.",
                  reasoning:
                    "Lines that stay the same distance apart are parallel.",
                  marks: "A1",
                },
              ],
              finalAnswer: "Yes, they are parallel because the gap stays 4 cm.",
            },
            {
              key: "g5xc-draw-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A learner uses a set square to draw line PQ perpendicular to line RS. What angle should a protractor show between PQ and RS?",
              answer: { type: "numeric", value: 90, unit: "degrees" },
              steps: [
                {
                  working: "The set square gives a right angle.",
                  reasoning: "Its two straight edges meet at $90^\\circ$.",
                  marks: "M1",
                },
                {
                  working: "The protractor should show $90^\\circ$.",
                  reasoning: "Perpendicular lines meet at a right angle.",
                  marks: "A1",
                },
              ],
              finalAnswer: "$90^\\circ$",
            },
            {
              key: "g5xc-draw-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A learner draws three lines, each 2 cm apart and parallel to the first line. How far is the third new line from the first line?",
              answer: { type: "numeric", value: 6, unit: "cm" },
              steps: [
                {
                  working: "Each new line is 2 cm from the previous one.",
                  reasoning: "Parallel lines keep the same gap at every point.",
                  marks: "M1",
                },
                {
                  working: "$3 \\times 2$",
                  reasoning:
                    "There are three equal gaps between the first line and the third new line.",
                  marks: "M1",
                },
                {
                  working: "$= 6$ cm",
                  reasoning: "Add the equal gaps.",
                  marks: "A1",
                },
              ],
              finalAnswer: "6 cm",
            },
          ],
        }),
      ],
      "three-dimensional-objects": [
        concept({
          slug: "nets-of-cubes-and-cuboids",
          title: "Nets of cubes and cuboids",
          summary:
            "Recognise flat patterns (nets) that fold to make cubes and cuboids.",
          principles: [
            {
              kind: "definition",
              title: "Net",
              statement:
                "A net is a flat shape that can be folded along its edges to make a 3D object.",
            },
            {
              kind: "property",
              title: "Faces in a net",
              statement:
                "A net shows every face of the object exactly once: a cube or cuboid net has 6 faces.",
            },
            {
              kind: "property",
              title: "Cuboid face pairs",
              statement:
                "A cuboid net has 3 pairs of identical rectangles, because opposite faces are equal.",
            },
          ],
          lesson: {
            objectives: [
              "Explain what a net is",
              "Recognise nets of cubes and cuboids",
              "Use a net to count faces and match opposite faces",
            ],
            explanation: [
              "If you cut open a box and lay it flat, you get its net. Folding the net along the edges rebuilds the box.",
              "A cube has 6 square faces, so its net is made of 6 equal squares joined edge to edge. Not every arrangement of 6 squares folds into a cube: if two squares would land on the same face, the pattern is not a net.",
              "A cuboid net has 6 rectangles in 3 matching pairs: top and bottom, front and back, left and right. When the net is folded, faces that are opposite each other do not touch.",
            ],
            keyFacts: [
              { title: "Cube net", statement: "6 equal squares." },
              {
                title: "Cuboid net",
                statement: "6 rectangles in 3 equal pairs.",
              },
              {
                title: "Test",
                statement:
                  "Imagine folding: each face must cover a different side.",
              },
            ],
            workedExample: {
              problem:
                "A cuboid box is 10 cm long, 5 cm wide and 4 cm high. Describe the faces in its net.",
              steps: [
                "Top and bottom: two 10 cm by 5 cm rectangles.",
                "Front and back: two 10 cm by 4 cm rectangles.",
                "Left and right: two 5 cm by 4 cm rectangles.",
              ],
              answer:
                "6 rectangles in three pairs: 10 × 5, 10 × 4 and 5 × 4 (cm)",
            },
            commonMistakes: [
              "Thinking any 6 joined squares make a cube net",
              "Drawing a cuboid net with all rectangles the same size",
              "Forgetting a face, giving only 5 shapes",
            ],
            realLifeLink:
              "Packaging for milk, juice and tea is printed as a flat net and then folded into a box.",
          },
          questions: [
            {
              key: "g5xc-net-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "How many squares are in the net of a cube?",
              answer: {
                type: "mcq",
                options: ["4", "5", "6", "8"],
                correctIndex: 2,
              },
              steps: [
                {
                  working: "A cube has 6 faces.",
                  reasoning: "A net shows each face exactly once.",
                  marks: "A1",
                },
              ],
              finalAnswer: "6 squares",
            },
            {
              key: "g5xc-net-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A net of a cuboid has 6 rectangles. How many pairs of identical rectangles does it have?",
              answer: { type: "numeric", value: 3, unit: "pairs" },
              steps: [
                {
                  working: "Opposite faces of a cuboid are equal.",
                  reasoning: "Top-bottom, front-back and left-right match.",
                  marks: "M1",
                },
                {
                  working: "$6 \\div 2 = 3$ pairs",
                  reasoning: "Each pair uses two of the six faces.",
                  marks: "A1",
                },
              ],
              finalAnswer: "3 pairs",
            },
            {
              key: "g5xc-net-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Each square in a cube net has sides of 3 cm. What is the total area of the net?",
              answer: { type: "numeric", value: 54, unit: "cm²" },
              steps: [
                {
                  working: "One square: $3 \\times 3 = 9$ cm²",
                  reasoning: "Area of a square is side × side.",
                  marks: "M1",
                },
                {
                  working: "$6 \\times 9 = 54$ cm²",
                  reasoning: "The net has 6 equal squares.",
                  marks: "A1",
                },
              ],
              finalAnswer: "54 cm²",
            },
            {
              key: "g5xc-net-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A cuboid box is 8 cm long, 5 cm wide and 3 cm high. What is the total area of its net?",
              answer: { type: "numeric", value: 158, unit: "cm²" },
              steps: [
                {
                  working: "Top and bottom: $2 \\times (8 \\times 5) = 80$ cm²",
                  reasoning: "Opposite faces are equal rectangles.",
                  marks: "M1",
                },
                {
                  working:
                    "Front and back: $2 \\times (8 \\times 3) = 48$; sides: $2 \\times (5 \\times 3) = 30$",
                  reasoning: "Find the area of each remaining pair.",
                  marks: "M1",
                },
                {
                  working: "$80 + 48 + 30 = 158$ cm²",
                  reasoning: "The net is made of all six faces.",
                  marks: "A1",
                },
              ],
              finalAnswer: "158 cm²",
              examinerNotes: [
                "$8 \\times 5 \\times 3 = 120$ is the volume, not the area of the net.",
              ],
            },
          ],
        }),
        concept({
          slug: "comparing-cylinders-cones-spheres-pyramids",
          title: "Cylinders, cones, spheres and pyramids",
          summary:
            "Compare curved and flat-faced objects by their faces, curved surfaces, edges and vertices.",
          principles: [
            {
              kind: "property",
              title: "Cone",
              statement:
                "A cone has 1 flat circular face, 1 curved surface and 1 vertex (its tip).",
            },
            {
              kind: "property",
              title: "Sphere",
              statement:
                "A sphere has 1 curved surface and no flat faces, edges or vertices.",
            },
            {
              kind: "property",
              title: "Square-based pyramid",
              statement:
                "A square-based pyramid has 5 faces (1 square, 4 triangles), 8 edges and 5 vertices.",
            },
            {
              kind: "property",
              title: "Rolling and stacking",
              statement:
                "Objects with curved surfaces can roll; objects with flat faces can be stacked.",
            },
          ],
          lesson: {
            objectives: [
              "Describe cones, spheres and square-based pyramids",
              "Compare objects with curved and flat surfaces",
              "Predict which objects roll, slide or stack",
            ],
            explanation: [
              "Some 3D objects have only flat faces, like cubes and pyramids. Others have curved surfaces, like cylinders, cones and spheres.",
              "A cone has a circular base, a curved surface and one pointed vertex. A sphere, like a ball, is curved all over, so it has no faces, edges or corners. A square-based pyramid has a square base and four triangular faces that meet at the top vertex.",
              "Shape affects use. A sphere rolls in any direction. A cylinder rolls on its curved surface but stands still on a flat face. Flat-faced objects such as cuboids are easy to stack.",
            ],
            keyFacts: [
              {
                title: "Cone",
                statement: "1 flat face, 1 curved surface, 1 vertex.",
              },
              { title: "Sphere", statement: "No faces, edges or vertices." },
              {
                title: "Square pyramid",
                statement: "5 faces, 8 edges, 5 vertices.",
              },
            ],
            workedExample: {
              problem: "How many edges does a square-based pyramid have?",
              steps: [
                "The square base has 4 edges.",
                "Each of the 4 corners of the base joins the top vertex: 4 more edges.",
                "$4 + 4 = 8$ edges.",
              ],
              answer: "8 edges",
            },
            commonMistakes: [
              "Saying a cone has 2 vertices",
              "Counting the curved surface of a cylinder as an edge",
              "Giving a square-based pyramid 4 faces by forgetting the base",
            ],
            realLifeLink:
              "A football is a sphere, an ice-cream cone is a cone and some tent roofs are pyramids.",
          },
          questions: [
            {
              key: "g5xc-solid-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "Which object has no flat faces, no edges and no vertices?",
              answer: {
                type: "mcq",
                options: ["Cone", "Cylinder", "Sphere", "Pyramid"],
                correctIndex: 2,
              },
              steps: [
                {
                  working: "A sphere is curved all over.",
                  reasoning: "It has only one curved surface.",
                  marks: "A1",
                },
              ],
              finalAnswer: "Sphere",
            },
            {
              key: "g5xc-solid-2",
              difficulty: "standard",
              marks: 2,
              prompt: "How many faces does a square-based pyramid have?",
              answer: { type: "numeric", value: 5, unit: "faces" },
              steps: [
                {
                  working: "1 square base and 4 triangular faces.",
                  reasoning:
                    "Each side of the base has a triangle rising to the top.",
                  marks: "M1",
                },
                {
                  working: "$1 + 4 = 5$ faces",
                  reasoning: "Count every flat face once.",
                  marks: "A1",
                },
              ],
              finalAnswer: "5 faces",
            },
            {
              key: "g5xc-solid-3",
              difficulty: "standard",
              marks: 2,
              prompt: "State the number of flat faces and vertices of a cone.",
              answer: {
                type: "text",
                accepted: [
                  "1 flat face and 1 vertex",
                  "1 face, 1 vertex",
                  "one flat face and one vertex",
                  "1 and 1",
                ],
              },
              steps: [
                {
                  working: "The base is 1 flat circular face.",
                  reasoning: "The rest of a cone is a curved surface.",
                  marks: "M1",
                },
                {
                  working: "The tip is 1 vertex.",
                  reasoning: "The curved surface narrows to a single point.",
                  marks: "A1",
                },
              ],
              finalAnswer: "1 flat face and 1 vertex",
            },
            {
              key: "g5xc-solid-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Find the total number of vertices on a cube, a cone and a square-based pyramid together.",
              answer: { type: "numeric", value: 14, unit: "vertices" },
              steps: [
                {
                  working: "Cube: 8; cone: 1",
                  reasoning: "A cube has 8 corners; a cone has 1 tip.",
                  marks: "M1",
                },
                {
                  working: "Pyramid: 5",
                  reasoning: "4 base corners plus the top vertex.",
                  marks: "M1",
                },
                {
                  working: "$8 + 1 + 5 = 14$",
                  reasoning: "Add the vertices of all three objects.",
                  marks: "A1",
                },
              ],
              finalAnswer: "14 vertices",
            },
          ],
        }),
      ],
    },
  },
  "data-handling": {
    // "pictographs" is a sub-strand added by extras_b, so extras_c must merge after it
    concepts: {
      pictographs: [
        concept({
          slug: "pictographs-half-symbols-and-comparisons",
          title: "Pictographs with half symbols and comparisons",
          summary:
            "Read part-symbols correctly and compare categories using differences and totals.",
          principles: [
            {
              kind: "convention",
              title: "Half symbol",
              statement: "Half a symbol represents half the value in the key.",
            },
            {
              kind: "principle",
              title: "Category value",
              statement:
                "Value = (number of whole symbols × key value) + value of any part symbol.",
            },
            {
              kind: "principle",
              title: "Comparing",
              statement:
                "To find how many more, subtract the smaller category value from the larger one.",
            },
          ],
          lesson: {
            objectives: [
              "Interpret half symbols using the key",
              "Compare two categories by subtraction",
              "Find totals across categories",
            ],
            explanation: [
              "When a value is not a whole multiple of the key, a pictograph uses part of a symbol. If one symbol stands for 10, half a symbol stands for 5.",
              "To read a row, multiply the whole symbols by the key value and then add the value of any half symbol. For example, with a key of 10, three and a half symbols show $3 \\times 10 + 5 = 35$.",
              "To compare rows, first change each row into a number, then subtract. Comparing the number of symbols alone works only if you remember to multiply the difference by the key.",
            ],
            keyFacts: [
              { title: "Half symbol", statement: "Half of the key value." },
              {
                title: "How many more",
                statement: "Larger value − smaller value.",
              },
              { title: "Always", statement: "Read the key first." },
            ],
            workedExample: {
              problem:
                "Key: one cup = 4 litres of milk. Monday shows $2\\frac{1}{2}$ cups. How many litres is that?",
              steps: [
                "Whole cups: $2 \\times 4 = 8$ litres.",
                "Half cup: $4 \\div 2 = 2$ litres.",
                "$8 + 2 = 10$ litres.",
              ],
              answer: "10 litres",
            },
            commonMistakes: [
              "Counting a half symbol as a whole symbol",
              "Counting a half symbol as 1 item",
              "Subtracting symbol counts without multiplying by the key",
            ],
            realLifeLink:
              "A dairy co-operative might display milk collected each day using cup or can symbols.",
          },
          questions: [
            {
              key: "g5xc-halfpic-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "In a pictograph, one symbol represents 10 learners. What does half a symbol represent?",
              answer: {
                type: "mcq",
                options: [
                  "1 learner",
                  "2 learners",
                  "5 learners",
                  "20 learners",
                ],
                correctIndex: 2,
              },
              steps: [
                {
                  working: "$10 \\div 2 = 5$",
                  reasoning: "Half a symbol represents half the key value.",
                  marks: "A1",
                },
              ],
              finalAnswer: "5 learners",
            },
            {
              key: "g5xc-halfpic-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Key: one tree symbol = 6 trees. A school row shows $4\\frac{1}{2}$ symbols. How many trees were planted?",
              answer: { type: "numeric", value: 27, unit: "trees" },
              steps: [
                {
                  working: "$4 \\times 6 = 24$ and half symbol $= 3$",
                  reasoning:
                    "Convert the whole symbols and the half symbol using the key.",
                  marks: "M1",
                },
                {
                  working: "$24 + 3 = 27$",
                  reasoning: "Add the parts of the row.",
                  marks: "A1",
                },
              ],
              finalAnswer: "27 trees",
            },
            {
              key: "g5xc-halfpic-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Key: one egg symbol = 8 eggs. Farm A shows 5 symbols and Farm B shows 3 symbols. How many more eggs did Farm A collect?",
              answer: { type: "numeric", value: 16, unit: "eggs" },
              steps: [
                {
                  working:
                    "Farm A: $5 \\times 8 = 40$; Farm B: $3 \\times 8 = 24$",
                  reasoning: "Change each row into a number of eggs.",
                  marks: "M1",
                },
                {
                  working: "$40 - 24 = 16$",
                  reasoning: "Subtract to find how many more.",
                  marks: "A1",
                },
              ],
              finalAnswer: "16 more eggs",
              examinerNotes: [
                "Answering 2 gives the difference in symbols, not eggs.",
              ],
            },
            {
              key: "g5xc-halfpic-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Key: one bag symbol = 20 kg of maize. Week 1 shows $3\\frac{1}{2}$ bags and Week 2 shows $2\\frac{1}{2}$ bags. Find the total maize for the two weeks.",
              answer: { type: "numeric", value: 120, unit: "kg" },
              steps: [
                {
                  working: "Week 1: $3 \\times 20 + 10 = 70$ kg",
                  reasoning: "Half a bag symbol is $20 \\div 2 = 10$ kg.",
                  marks: "M1",
                },
                {
                  working: "Week 2: $2 \\times 20 + 10 = 50$ kg",
                  reasoning: "Apply the same key to the second row.",
                  marks: "M1",
                },
                {
                  working: "$70 + 50 = 120$ kg",
                  reasoning: "Add the two weekly totals.",
                  marks: "A1",
                },
              ],
              finalAnswer: "120 kg",
            },
          ],
        }),
        concept({
          slug: "choosing-a-pictograph-key",
          title: "Choosing a suitable pictograph key",
          summary:
            "Pick a key that keeps a pictograph neat and accurate, then work out how many symbols each category needs.",
          principles: [
            {
              kind: "principle",
              title: "Suitable key",
              statement:
                "Choose a key value that divides the data values exactly (or into halves) so symbols are whole or half.",
            },
            {
              kind: "principle",
              title: "Number of symbols",
              statement: "Number of symbols = category value ÷ key value.",
            },
            {
              kind: "convention",
              title: "Clear display",
              statement:
                "A good key keeps rows short enough to draw and read easily.",
            },
          ],
          lesson: {
            objectives: [
              "Choose a key that suits the data",
              "Calculate how many symbols each value needs",
              "Explain why some keys are better than others",
            ],
            explanation: [
              "When drawing a pictograph you choose what one symbol stands for. If the data are 40, 25 and 35, a key of 1 would need 100 symbols, which is too many to draw.",
              "Look for a number that divides every value exactly, or leaves exactly half. For 40, 25 and 35, a key of 5 works: 8, 5 and 7 symbols. A key of 10 also works using halves: 4, $2\\frac{1}{2}$ and $3\\frac{1}{2}$ symbols.",
              "Avoid keys that create awkward parts such as a third or a quarter of a symbol, because they are hard to draw and to read accurately.",
            ],
            keyFacts: [
              { title: "Symbols needed", statement: "Value ÷ key value." },
              {
                title: "Good key",
                statement: "Gives whole or half symbols and short rows.",
              },
            ],
            workedExample: {
              problem:
                "Data: 12, 18 and 24 books. Choose a key and find the symbols for each value.",
              steps: [
                "6 divides 12, 18 and 24 exactly.",
                "Key: one symbol = 6 books.",
                "$12 \\div 6 = 2$, $18 \\div 6 = 3$, $24 \\div 6 = 4$ symbols.",
              ],
              answer: "Key 6 books: 2, 3 and 4 symbols",
            },
            commonMistakes: [
              "Choosing a key that does not divide the data, giving odd part-symbols",
              "Multiplying instead of dividing to find the number of symbols",
              "Leaving the key off the pictograph",
            ],
            realLifeLink:
              "A class displaying litres of water used per day might choose one bucket symbol = 10 litres.",
          },
          questions: [
            {
              key: "g5xc-key-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "The data values are 15, 30 and 45. Which key gives whole symbols for every value?",
              answer: {
                type: "mcq",
                options: [
                  "1 symbol = 4",
                  "1 symbol = 7",
                  "1 symbol = 15",
                  "1 symbol = 20",
                ],
                correctIndex: 2,
              },
              steps: [
                {
                  working:
                    "$15 \\div 15 = 1$, $30 \\div 15 = 2$, $45 \\div 15 = 3$",
                  reasoning: "15 divides every value exactly.",
                  marks: "A1",
                },
              ],
              finalAnswer: "1 symbol = 15",
            },
            {
              key: "g5xc-key-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Key: one star = 4 points. A team scored 28 points. How many stars should be drawn?",
              answer: { type: "numeric", value: 7, unit: "stars" },
              steps: [
                {
                  working: "$28 \\div 4$",
                  reasoning: "Number of symbols = value ÷ key value.",
                  marks: "M1",
                },
                {
                  working: "$= 7$ stars",
                  reasoning: "Check: $7 \\times 4 = 28$.",
                  marks: "A1",
                },
              ],
              finalAnswer: "7 stars",
            },
            {
              key: "g5xc-key-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Key: one symbol = 10 learners. A club has 35 learners. How many symbols are needed?",
              answer: {
                type: "text",
                accepted: [
                  "3 1/2",
                  "3.5",
                  "3½",
                  "3 and a half",
                  "three and a half",
                  "3 1/2 symbols",
                  "3.5 symbols",
                ],
              },
              steps: [
                {
                  working: "$35 \\div 10 = 3$ remainder 5",
                  reasoning: "Divide the value by the key value.",
                  marks: "M1",
                },
                {
                  working: "$3\\frac{1}{2}$ symbols",
                  reasoning:
                    "The remainder 5 is half of 10, so draw half a symbol.",
                  marks: "A1",
                },
              ],
              finalAnswer: "$3\\frac{1}{2}$ symbols",
            },
            {
              key: "g5xc-key-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Sales of mandazi were 24, 36 and 48. Using a key of one symbol = 12 mandazi, find the total number of symbols drawn.",
              answer: { type: "numeric", value: 9, unit: "symbols" },
              steps: [
                {
                  working: "$24 \\div 12 = 2$ and $36 \\div 12 = 3$",
                  reasoning: "Find the symbols for each value.",
                  marks: "M1",
                },
                {
                  working: "$48 \\div 12 = 4$",
                  reasoning: "Apply the same key to the last value.",
                  marks: "M1",
                },
                {
                  working: "$2 + 3 + 4 = 9$ symbols",
                  reasoning: "Add the symbols in all rows.",
                  marks: "A1",
                },
              ],
              finalAnswer: "9 symbols",
            },
          ],
        }),
      ],
    },
  },
};
