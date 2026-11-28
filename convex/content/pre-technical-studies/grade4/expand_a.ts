import {
  bq,
  makeConcept,
  mcq,
  num,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 4 Pre-Technical Studies (Upper Primary) — expansion strand.
 * New strand: Measuring, Drawing and Building — measuring tools,
 * drawing instruments and lines, building materials, and building and
 * testing simple structures. Avoids strands already covered in Grades 5
 * and 6 (materials, energy, simple machines).
 * Question keys are prefixed "pts4a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const measureTable = table(
  ["What we measure", "Tool we use", "Unit"],
  [
    ["Length", "Ruler or tape measure", "Centimetre (cm), metre (m)"],
    ["Weight", "Weighing scale", "Kilogram (kg), gram (g)"],
    ["Capacity", "Measuring jug", "Litre (l), millilitre (ml)"],
    ["Time", "Clock or watch", "Hour, minute, second"],
    ["Temperature", "Thermometer", "Degree Celsius (C)"],
  ],
  "Measuring tools and what they measure",
);

const instrumentTable = table(
  ["Instrument", "What it does"],
  [
    ["Pencil", "Draws lines, circles and pictures"],
    ["Pencil sharpener", "Keeps the pencil point sharp"],
    ["Ruler", "Draws straight lines and measures lengths"],
    ["Set square", "Draws and checks right angles"],
    ["Protractor", "Measures and draws angles"],
    ["Compass", "Draws circles and arcs"],
  ],
  "Drawing instruments and their uses",
);

const buildTable = table(
  ["Part of a house", "Material often used", "Its job"],
  [
    ["Foundation", "Stone or concrete", "Carries the weight of the building"],
    ["Walls", "Bricks with mortar or soil blocks", "Enclose the rooms"],
    ["Roof", "Iron sheets (mabati), makuti or tiles", "Covers and protects the house"],
    ["Windows and doors", "Timber or metal frames", "Let in light and air"],
    ["Floor", "Concrete or timber", "Gives a level surface to walk on"],
  ],
  "Parts of a simple house and their materials",
);

const shapeTable = table(
  ["Shape", "Why it is strong", "Where we see it"],
  [
    ["Triangle", "Sides support each other", "Roof trusses, gate frames"],
    ["Arch", "Weight pushes down the curve into the sides", "Bridges, doorways, wells"],
    ["Beam", "A straight piece carries loads along its length", "Floor joists, roof beams"],
    ["Square or cube", "Corners and flat faces give stability", "Rooms, blocks, boxes"],
  ],
  "Strong shapes used in building",
);

/* ------------------------------------------------------------------ */
/* Strand: Measuring, Drawing and Building                              */
/* ------------------------------------------------------------------ */

export const measuringDrawingBuilding4: StrandSeed = {
  slug: "measuring-drawing-building",
  title: "Measuring, Drawing and Building",
  subStrands: [
    {
      slug: "measuring-and-drawing-tools",
      title: "Measuring and Drawing Tools",
      description:
        "Use measuring tools to find length, weight, capacity, time and temperature, and use drawing instruments to draw straight, curved and angled lines.",
      concepts: [
        makeConcept({
          slug: "measuring-tools",
          title: "Measuring tools",
          summary:
            "Identify measuring tools such as rulers, tape measures, scales and jugs, and use units like centimetres, kilograms and litres.",
          lesson: {
            objectives: [
              "Name common measuring tools",
              "Match each tool to the quantity it measures",
              "Read simple measurements in cm, kg, litres and degrees",
            ],
            explanation: [
              "We measure many things every day: how long something is, how heavy it is, how much it can hold, what time it is and how hot or cold it is. Each measurement needs the right tool.",
              "A ruler or tape measure measures length in centimetres (cm) or metres (m). Ten millimetres make one centimetre, and one hundred centimetres make one metre. A weighing scale measures weight in kilograms (kg) or grams (g). A measuring jug measures capacity — how much liquid something holds — in litres (l) or millilitres (ml).",
              "A clock or watch tells time. A thermometer measures temperature in degrees Celsius. In Kenya, people also use market scales to weigh maize, sugar and meat, tape measures in building and carpentry, and jugs to measure milk and water.",
              "Choosing the right tool matters. A ruler is fine for a pencil, but a long wall needs a tape measure. A bathroom scale tells your weight, while a kitchen scale weighs small amounts like flour.",
            ],
            keyFacts: [
              { title: "Measurement", statement: "Finding how big, heavy, full or hot something is." },
              { title: "Length", statement: "Measured with a ruler or tape measure in cm or m." },
              { title: "Weight", statement: "Measured with a scale in kg or g." },
              { title: "Capacity", statement: "How much liquid something holds, in litres or ml." },
              { title: "Temperature", statement: "How hot or cold something is, measured in degrees C." },
            ],
            workedExample: {
              problem:
                "Wanjiru wants to find out how heavy a bag of maize is. Which tool should she use and in what unit?",
              steps: [
                "Weight is measured with a weighing scale.",
                "A bag of maize is heavy, so kilograms are the sensible unit.",
              ],
              answer: "A weighing scale, reading in kilograms",
            },
            commonMistakes: [
              "Using a ruler to measure weight or capacity",
              "Mixing up units — millilitres for length or centimetres for weight",
              "Reading a scale at the wrong end or with a tilted tool",
            ],
            realLifeLink:
              "At the market, traders use weighing scales, measuring jugs and tape measures every day to weigh and measure goods fairly.",
            diagrams: [measureTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Measurement",
              statement: "Finding how big, heavy, full or hot something is using a number and a unit.",
            },
            {
              kind: "principle",
              title: "Right tool for each quantity",
              statement: "Length uses rulers, weight uses scales, capacity uses jugs, time uses clocks, temperature uses thermometers.",
            },
            {
              kind: "principle",
              title: "Units matter",
              statement: "A measurement is meaningless without its unit: cm, kg, litre or degree.",
            },
          ],
          questions: [
            q1(
              "pts4a-meas-01",
              "foundation",
              "What is a ruler mainly used for?",
              mcq(
                [
                  "To measure length",
                  "To weigh objects",
                  "To tell the time",
                  "To measure temperature",
                ],
                0,
              ),
              "To measure length",
              ["Rulers measure length in centimetres.", "Recall the use of a ruler."],
            ),
            q1(
              "pts4a-meas-02",
              "foundation",
              "Which tool do we use to measure weight?",
              mcq(
                [
                  "Measuring jug",
                  "Weighing scale",
                  "Ruler",
                  "Thermometer",
                ],
                1,
              ),
              "Weighing scale",
              ["Weight is measured with a scale.", "Match tool to quantity."],
            ),
            q1(
              "pts4a-meas-03",
              "foundation",
              "A measuring jug is used to measure what?",
              mcq(
                [
                  "Length of a rope",
                  "How much water a container holds",
                  "The time it takes to cook",
                  "How hot the sun is",
                ],
                1,
              ),
              "Capacity — how much liquid a container holds",
              ["Jugs measure capacity in litres or millilitres.", "Recall the use of a jug."],
            ),
            q1(
              "pts4a-meas-04",
              "foundation",
              "How many centimetres are there in 10 millimetres?",
              num(1, "cm"),
              "1 cm",
              ["10 mm = 1 cm", "Convert millimetres to centimetres."],
            ),
            q1(
              "pts4a-meas-05",
              "foundation",
              "Which instrument tells us the time?",
              mcq(
                ["Scale", "Clock", "Ruler", "Jug"],
                1,
              ),
              "Clock",
              ["Clocks and watches measure time.", "Recall the tool for time."],
            ),
            q1(
              "pts4a-meas-06",
              "foundation",
              "You need to measure the length of a very long wall, from one end to the other. Which tool is best?",
              mcq(
                [
                  "A short ruler",
                  "A tape measure",
                  "A weighing scale",
                  "A thermometer",
                ],
                1,
              ),
              "A tape measure",
              ["Tape measures are long enough for walls.", "Choose the right tool."],
            ),
            q1(
              "pts4a-meas-07",
              "foundation",
              "What does the unit 'cm' stand for?",
              mcq(
                [
                  "Cubic metre",
                  "Centimetre",
                  "Celsius metre",
                  "Centigram",
                ],
                1,
              ),
              "Centimetre",
              ["cm is short for centimetre.", "Recall the unit name."],
            ),
            q1(
              "pts4a-meas-08",
              "foundation",
              "Which tool measures temperature?",
              mcq(
                ["Ruler", "Scale", "Thermometer", "Clock"],
                2,
              ),
              "Thermometer",
              ["Thermometers measure how hot or cold something is.", "Recall the tool for temperature."],
            ),
            q1(
              "pts4a-meas-09",
              "foundation",
              "What does a thermometer measure?",
              mcq(
                [
                  "Weight",
                  "Length",
                  "Temperature",
                  "Capacity",
                ],
                2,
              ),
              "Temperature",
              ["Temperature is measured in degrees Celsius.", "Match tool to quantity."],
            ),
            q1(
              "pts4a-meas-10",
              "foundation",
              "Which tool measures capacity?",
              mcq(
                ["Tape measure", "Weighing scale", "Measuring jug", "Clock"],
                2,
              ),
              "Measuring jug",
              ["Jugs measure how much liquid something holds.", "Recall the tool for capacity."],
            ),
            q1(
              "pts4a-meas-11",
              "foundation",
              "Which is the smallest unit of length listed?",
              mcq(
                ["Metre", "Kilometre", "Centimetre", "Millimetre"],
                3,
              ),
              "Millimetre",
              ["10 mm make 1 cm, so mm is smaller than cm.", "Compare the units."],
            ),
            q1(
              "pts4a-meas-12",
              "foundation",
              "Which unit is used to measure weight?",
              mcq(
                ["Litres", "Kilograms", "Centimetres", "Degrees"],
                1,
              ),
              "Kilograms",
              ["Weight is measured in kilograms or grams.", "Recall the unit for weight."],
            ),
            q1(
              "pts4a-meas-13",
              "foundation",
              "At the market, a trader uses a scale to weigh a bag of maize. What is she measuring?",
              mcq(
                ["The length of the bag", "The weight of the maize", "The time of day", "The temperature"],
                1,
              ),
              "The weight of the maize",
              ["Scales measure weight.", "Match the tool to what it measures."],
            ),
            q1(
              "pts4a-meas-14",
              "standard",
              "A pencil is 18 cm long. How many millimetres is that?",
              num(180, "mm"),
              "180 mm",
              ["1 cm = 10 mm, so 18 x 10 = 180 mm", "Convert cm to mm."],
            ),
            q1(
              "pts4a-meas-15",
              "standard",
              "A ribbon is 50 cm long. How many millimetres is that?",
              num(500, "mm"),
              "500 mm",
              ["50 x 10 = 500 mm", "Multiply cm by 10."],
            ),
            q1(
              "pts4a-meas-16",
              "standard",
              "Which tool is best for measuring a piece of wood before it is sawn?",
              mcq(
                [
                  "Weighing scale",
                  "Measuring jug",
                  "Ruler or tape measure",
                  "Thermometer",
                ],
                2,
              ),
              "Ruler or tape measure",
              ["Length is measured with rulers or tape measures.", "Choose the tool for length."],
            ),
            q1(
              "pts4a-meas-17",
              "standard",
              "Why is a tape measure better than a short ruler for measuring a classroom wall?",
              mcq(
                [
                  "It is heavier",
                  "It is long enough to reach across the wall",
                  "It measures weight",
                  "It tells the time",
                ],
                1,
              ),
              "It is long enough to reach across the wall",
              ["A tape measure is long; a short ruler cannot span a wall.", "Reason about tool choice."],
            ),
            q1(
              "pts4a-meas-18",
              "standard",
              "A jerrycan holds 5 litres of water. How many millilitres is that?",
              num(5000, "ml"),
              "5000 ml",
              ["1 litre = 1000 ml, so 5 x 1000 = 5000 ml", "Convert litres to millilitres."],
            ),
            bq({
              key: "pts4a-meas-19",
              difficulty: "standard",
              prompt: "Study the table. Which tool measures weight?",
              diagram: table(
                ["Tool", "What it measures"],
                [
                  ["Ruler", "Length"],
                  ["?", "Weight"],
                  ["Clock", "Time"],
                ],
              ),
              answer: mcq(
                ["Measuring jug", "Weighing scale", "Thermometer", "Tape measure"],
                1,
              ),
              finalAnswer: "Weighing scale",
              steps: [
                ["Weight is measured with a scale", "Match tool to quantity.", "B1"],
              ],
            }),
            q1(
              "pts4a-meas-20",
              "standard",
              "Otieno measured his height and wrote 1.3 m. What does the 'm' tell us?",
              mcq(
                [
                  "The measurement is in metres",
                  "The measurement is in millimetres",
                  "He is 1.3 kilograms",
                  "The tool was broken",
                ],
                0,
              ),
              "The measurement is in metres",
              ["m is the unit for metres.", "Read the unit correctly."],
            ),
            q1(
              "pts4a-meas-21",
              "standard",
              "A ruler marked in millimetres and one marked in centimetres are both used to measure the same pencil. Which ruler gives a more precise reading?",
              mcq(
                [
                  "The centimetre ruler, because it is bigger",
                  "The millimetre ruler, because its marks are closer together",
                  "Both give exactly the same reading",
                  "Neither can measure a pencil",
                ],
                1,
              ),
              "The millimetre ruler, because its marks are closer together",
              ["Smaller divisions give more precise readings.", "Reason about precision."],
            ),
            q1(
              "pts4a-meas-22",
              "standard",
              "A baby bottle holds 250 ml of milk. How many millilitres are in 2 litres of milk?",
              num(2000, "ml"),
              "2000 ml",
              ["1 litre = 1000 ml, so 2 x 1000 = 2000 ml", "Convert litres to ml."],
            ),
            bq({
              key: "pts4a-meas-23",
              difficulty: "standard",
              prompt: "State two measuring tools and what each one measures.",
              answer: {
                type: "text",
                accepted: [
                  "ruler measures length; scale weighs; jug measures capacity; clock measures time; thermometer measures temperature",
                ],
              },
              finalAnswer: "Any two tools with correct quantities",
              steps: [
                ["Name the first tool and what it measures", "E.g. ruler measures length.", "B1"],
                ["Name the second tool and what it measures", "E.g. scale measures weight.", "B1"],
              ],
              notes: ["Accept any two correct tool–quantity pairs."],
            }),
            bq({
              key: "pts4a-meas-24",
              difficulty: "standard",
              prompt: "A piece of cloth is 25 cm long. Convert this length to millimetres.",
              answer: num(250, "mm"),
              finalAnswer: "250 mm",
              steps: [
                ["1 cm = 10 mm", "State the conversion.", "M1"],
                ["25 x 10 = 250 mm", "Multiply by 10.", "A1"],
              ],
            }),
            q1(
              "pts4a-meas-25",
              "standard",
              "The water in a baby bath feels too hot. Which tool would tell you the exact temperature?",
              mcq(
                ["Weighing scale", "Ruler", "Thermometer", "Measuring jug"],
                2,
              ),
              "Thermometer",
              ["Temperature is measured with a thermometer.", "Choose the right tool."],
            ),
            q1(
              "pts4a-meas-26",
              "advanced",
              "A table is 120 cm long and 90 cm wide. What is the total distance around its edge (perimeter)?",
              num(420, "cm"),
              "420 cm",
              [
                "Perimeter = 2 x (length + width) = 2 x (120 + 90) = 2 x 210 = 420 cm",
                "Add all four sides.",
              ],
            ),
            q1(
              "pts4a-meas-27",
              "advanced",
              "A water jug holds 2 litres. Each cup holds 250 ml. How many full cups can be filled from the jug?",
              num(8),
              "8 cups",
              ["2000 ml / 250 ml = 8", "Divide capacity by cup size."],
            ),
            bq({
              key: "pts4a-meas-28",
              difficulty: "advanced",
              prompt:
                "Kamau wants to measure his desk for a new cover. Name the tools he needs and what each will measure.",
              answer: {
                type: "text",
                accepted: [
                  "tape measure or ruler for length and width; scale for weight",
                  "tape measure for length, weighing scale for weight",
                ],
              },
              finalAnswer:
                "A tape measure or ruler for length and width, and a scale for weight",
              steps: [
                ["Identify what to measure: length, width, weight", "List the quantities needed.", "M1"],
                ["Match each to a tool: tape measure for length, scale for weight", "Choose correct tools.", "A1"],
              ],
              notes: ["Accept ruler or tape measure for length; scale for weight."],
            }),
            bq({
              key: "pts4a-meas-29",
              difficulty: "advanced",
              prompt:
                "Compare using a ruler and a tape measure. Give one situation where each is the better choice.",
              answer: {
                type: "text",
                accepted: [
                  "ruler for small objects like a pencil; tape measure for long things like a wall or cloth",
                  "ruler measures small lengths precisely; tape measure reaches long distances",
                ],
              },
              finalAnswer:
                "Use a ruler for small objects and a tape measure for long distances",
              steps: [
                ["Give a situation for the ruler", "Small objects like pencils or books.", "M1"],
                ["Give a situation for the tape measure", "Long things like walls, fields or cloth.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "drawing-instruments-and-lines",
          title: "Drawing instruments and lines",
          summary:
            "Use pencils, rulers, set squares, protractors and compasses to draw and name straight, curved, vertical, horizontal and slanting lines.",
          lesson: {
            objectives: [
              "Name drawing instruments and their uses",
              "Identify vertical, horizontal, slanting and curved lines",
              "Draw lines of given lengths using a ruler",
            ],
            explanation: [
              "Drawing instruments help us make neat, accurate drawings. A pencil draws the lines and a pencil sharpener keeps the point sharp. A ruler draws straight lines and measures lengths.",
              "A set square is a triangular ruler used to draw and check right angles — the corners of a book or a window frame are right angles. A protractor measures and draws angles in degrees. A compass has two legs joined by a hinge and draws perfect circles and arcs.",
              "Lines can be straight or curved. Straight lines can be vertical (going up and down, like a standing person), horizontal (going left and right, like the horizon), or slanting (diagonal — neither vertical nor horizontal). Parallel lines run side by side and never meet, like railway tracks.",
              "To draw a line of a given length, mark the start point, place the ruler's zero mark on it, and draw carefully along the ruler to the right length. Hold the ruler firmly so it does not move.",
            ],
            keyFacts: [
              { title: "Drawing instrument", statement: "A tool used to draw neat, accurate shapes and lines." },
              { title: "Vertical line", statement: "A straight line going up and down." },
              { title: "Horizontal line", statement: "A straight line going left and right." },
              { title: "Parallel lines", statement: "Lines that run side by side and never meet." },
              { title: "Right angle", statement: "The corner angle of 90 degrees, like the corner of a book." },
            ],
            workedExample: {
              problem:
                "You must draw a line 8 cm long on a sheet of paper. Describe how you do it.",
              steps: [
                "Make a small dot at the start point.",
                "Place the ruler's 0 mark on the dot and hold it firmly.",
                "Draw a straight line along the ruler edge up to the 8 cm mark.",
              ],
              answer: "Mark the start, align the ruler at 0, draw to the 8 cm mark",
            },
            commonMistakes: [
              "Letting the ruler move while drawing, so the line wobbles",
              "Confusing vertical and horizontal lines",
              "Using a freehand line where a ruler is needed for accuracy",
            ],
            realLifeLink:
              "Architects and technicians use these same instruments to draw plans of buildings, bridges and machines before they are built.",
            diagrams: [instrumentTable, shapeTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Vertical line",
              statement: "A straight line that goes up and down.",
            },
            {
              kind: "definition",
              title: "Horizontal line",
              statement: "A straight line that goes left and right.",
            },
            {
              kind: "principle",
              title: "Accuracy in drawing",
              statement: "Use the right instrument and hold it firmly for neat, accurate lines.",
            },
          ],
          questions: [
            q1(
              "pts4a-draw-01",
              "foundation",
              "Which instrument is used to draw a perfectly straight line?",
              mcq(
                [
                  "A ruler together with a pencil",
                  "A pencil alone",
                  "A rubber",
                  "A piece of string",
                ],
                0,
              ),
              "A ruler together with a pencil",
              ["Rulers guide pencils to draw straight lines.", "Recall drawing tools."],
            ),
            q1(
              "pts4a-draw-02",
              "foundation",
              "What do we use a pencil sharpener for?",
              mcq(
                [
                  "To measure lines",
                  "To keep the pencil point sharp",
                  "To draw circles",
                  "To erase mistakes",
                ],
                1,
              ),
              "To keep the pencil point sharp",
              ["Sharpeners sharpen pencil points.", "Recall the use of a sharpener."],
            ),
            q1(
              "pts4a-draw-03",
              "foundation",
              "Which instrument draws a perfect circle?",
              mcq(
                ["Set square", "Compass", "Protractor", "Pencil sharpener"],
                1,
              ),
              "Compass",
              ["A compass draws circles and arcs.", "Match instrument to job."],
            ),
            q1(
              "pts4a-draw-04",
              "foundation",
              "A set square is used to draw what kind of angle?",
              mcq(
                ["Any angle", "A right angle of 90 degrees", "A straight line", "A curve"],
                1,
              ),
              "A right angle of 90 degrees",
              ["Set squares make right angles.", "Recall the use of a set square."],
            ),
            q1(
              "pts4a-draw-05",
              "foundation",
              "A line that goes straight up and down, like a standing person, is called a ______ line.",
              mcq(["Horizontal", "Vertical", "Curved", "Slanting"], 1),
              "Vertical",
              ["Vertical lines go up and down.", "Recall the name."],
            ),
            q1(
              "pts4a-draw-06",
              "foundation",
              "A line that goes straight left and right, like the horizon, is called a ______ line.",
              mcq(["Vertical", "Diagonal", "Horizontal", "Curved"], 2),
              "Horizontal",
              ["Horizontal lines go left and right.", "Recall the name."],
            ),
            q1(
              "pts4a-draw-07",
              "foundation",
              "Which instrument measures angles in degrees?",
              mcq(
                ["Ruler", "Protractor", "Set square", "Compass"],
                1,
              ),
              "Protractor",
              ["Protractors measure and draw angles.", "Match instrument to job."],
            ),
            q1(
              "pts4a-draw-08",
              "foundation",
              "Which of these lines is slanting (diagonal)?",
              mcq(
                [
                  "A line going straight up",
                  "A line going straight left to right",
                  "A line leaning from bottom-left to top-right",
                  "A perfectly round curve",
                ],
                2,
              ),
              "A line leaning from bottom-left to top-right",
              ["A diagonal leans; it is neither vertical nor horizontal.", "Identify line type."],
            ),
            q1(
              "pts4a-draw-09",
              "foundation",
              "What are parallel lines?",
              mcq(
                [
                  "Lines that cross each other",
                  "Lines that run side by side and never meet",
                  "Lines that are always vertical",
                  "Lines that are curved",
                ],
                1,
              ),
              "Lines that run side by side and never meet",
              ["Parallel lines never meet, like railway tracks.", "Recall the definition."],
            ),
            q1(
              "pts4a-draw-10",
              "foundation",
              "Which instrument is shaped like a triangle and used for right angles?",
              mcq(
                ["Compass", "Set square", "Protractor", "Ruler"],
                1,
              ),
              "Set square",
              ["Set squares are triangular rulers for right angles.", "Match shape to instrument."],
            ),
            q1(
              "pts4a-draw-11",
              "foundation",
              "A curved line is one that",
              mcq(
                [
                  "Goes straight across the page",
                  "Bends smoothly instead of going straight",
                  "Always crosses another line",
                  "Is always vertical",
                ],
                1,
              ),
              "Bends smoothly instead of going straight",
              ["Curved lines bend; straight lines do not.", "Recall the definition."],
            ),
            q1(
              "pts4a-draw-12",
              "foundation",
              "Which instrument would you use to draw the edge of a circular plate?",
              mcq(
                ["Set square", "Protractor", "Compass", "Pencil sharpener"],
                2,
              ),
              "Compass",
              ["Compasses draw circles.", "Match instrument to job."],
            ),
            q1(
              "pts4a-draw-13",
              "standard",
              "How many right angles does a rectangle have?",
              num(4),
              "4",
              ["A rectangle has 4 corners, each a right angle.", "Count the corners."],
            ),
            q1(
              "pts4a-draw-14",
              "standard",
              "Why should you hold a ruler firmly while drawing a line along it?",
              mcq(
                [
                  "So the line stays straight and does not wobble",
                  "So the ruler does not get warm",
                  "So the pencil becomes sharp",
                  "So the line becomes curved",
                ],
                0,
              ),
              "So the line stays straight and does not wobble",
              ["A moving ruler makes a wavy line.", "Reason about technique."],
            ),
            q1(
              "pts4a-draw-15",
              "standard",
              "Which pair of lines are parallel?",
              mcq(
                [
                  "The two diagonals of a letter X",
                  "Two railway tracks",
                  "The two sides of an open pair of scissors",
                  "A vertical line and a horizontal line meeting at a corner",
                ],
                1,
              ),
              "Two railway tracks",
              ["Railway tracks run side by side and never meet.", "Identify parallel lines in real life."],
            ),
            bq({
              key: "pts4a-draw-16",
              difficulty: "standard",
              prompt: "Name two drawing instruments and state what each one is used for.",
              answer: {
                type: "text",
                accepted: [
                  "ruler draws straight lines and measures; set square draws right angles; protractor measures angles; compass draws circles",
                ],
              },
              finalAnswer: "Any two instruments with correct uses",
              steps: [
                ["Name the first instrument and its use", "E.g. ruler draws straight lines.", "B1"],
                ["Name the second instrument and its use", "E.g. compass draws circles.", "B1"],
              ],
              notes: ["Accept any two correct instrument–use pairs."],
            }),
            bq({
              key: "pts4a-draw-17",
              difficulty: "standard",
              prompt:
                "Describe the steps to draw a straight line 7 cm long on a sheet of paper.",
              answer: {
                type: "text",
                accepted: [
                  "mark a dot for the start; place the ruler at 0 on the dot and hold it firmly; draw along the ruler to the 7 cm mark",
                  "dot at start, ruler aligned at zero, draw to 7 cm",
                ],
              },
              finalAnswer:
                "Mark the start point, align the ruler at 0, draw to the 7 cm mark",
              steps: [
                ["Mark the start point and align the ruler", "Dot for start; ruler at 0, held firmly.", "M1"],
                ["Draw along the ruler to 7 cm", "Correct length and straight line.", "A1"],
              ],
            }),
            q1(
              "pts4a-draw-18",
              "standard",
              "Which instrument would you use to draw a circle with a radius of 3 cm?",
              mcq(
                ["Ruler", "Set square", "Protractor", "Compass"],
                3,
              ),
              "Compass",
              ["Compasses draw circles of any radius.", "Match instrument to job."],
            ),
            q1(
              "pts4a-draw-19",
              "standard",
              "On a map drawing, 1 cm represents 10 m on the ground. A road is drawn 5 cm long. How long is the road in reality?",
              num(50, "m"),
              "50 m",
              ["5 cm x 10 m = 50 m", "Multiply drawing length by scale."],
            ),
            bq({
              key: "pts4a-draw-20",
              difficulty: "standard",
              prompt: "Study the table. Which instrument draws perfect circles?",
              diagram: table(
                ["Instrument", "Job"],
                [
                  ["Ruler", "Straight lines"],
                  ["?", "Circles"],
                  ["Set square", "Right angles"],
                ],
              ),
              answer: mcq(
                ["Pencil sharpener", "Compass", "Protractor", "Ruler"],
                1,
              ),
              finalAnswer: "Compass",
              steps: [
                ["Compasses draw circles", "Match instrument to job.", "B1"],
              ],
            }),
            q1(
              "pts4a-draw-21",
              "standard",
              "A student drew a line that leans from bottom-left to top-right. What type of line is it?",
              mcq(
                ["Vertical", "Horizontal", "Slanting (diagonal)", "Curved"],
                2,
              ),
              "Slanting (diagonal)",
              ["It is neither vertical nor horizontal.", "Classify the line."],
            ),
            q1(
              "pts4a-draw-22",
              "advanced",
              "A rectangular field is 20 m by 10 m. It is drawn on paper at a scale of 1 cm to 5 m. What are the field's dimensions on the drawing?",
              text([
                "4 cm by 2 cm",
                "4 cm x 2 cm",
                "length 4 cm, width 2 cm",
              ]),
              "4 cm by 2 cm",
              [
                "Length: 20 / 5 = 4 cm; width: 10 / 5 = 2 cm",
                "Divide each real length by the scale.",
              ],
            ),
            bq({
              key: "pts4a-draw-23",
              difficulty: "advanced",
              prompt:
                "A door frame corner is a perfect square corner. Which instrument can check whether an angle is exactly a right angle, and what is that angle called?",
              answer: {
                type: "text",
                accepted: [
                  "set square or protractor; the angle is a right angle of 90 degrees",
                  "set square; right angle",
                ],
              },
              finalAnswer: "A set square (or protractor); it is a right angle of 90 degrees",
              steps: [
                ["Name the checking instrument", "Set square or protractor.", "M1"],
                ["Name the angle", "A right angle of 90 degrees.", "A1"],
              ],
            }),
            bq({
              key: "pts4a-draw-24",
              difficulty: "advanced",
              prompt:
                "Compare a compass and a protractor. What job does each do that the other cannot?",
              answer: {
                type: "text",
                accepted: [
                  "compass draws circles; protractor measures and draws angles",
                  "compass makes round shapes, protractor measures angles",
                ],
              },
              finalAnswer:
                "A compass draws circles; a protractor measures and draws angles",
              steps: [
                ["State the compass job", "Draws circles and arcs.", "M1"],
                ["State the protractor job", "Measures and draws angles.", "A1"],
              ],
            }),
            bq({
              key: "pts4a-draw-25",
              difficulty: "advanced",
              prompt:
                "Plan a simple drawing of your classroom floor. Which kinds of lines will you use and which instruments help?",
              answer: {
                type: "text",
                accepted: [
                  "horizontal and vertical lines for walls; ruler for straight lines; set square for right-angle corners",
                  "straight lines with a ruler; right angles with a set square",
                ],
              },
              finalAnswer:
                "Use horizontal and vertical straight lines drawn with a ruler, with set squares for right angles",
              steps: [
                ["Identify the lines needed", "Horizontal and vertical lines for walls.", "M1"],
                ["Choose instruments", "Ruler for straight lines, set square for right angles.", "A1"],
              ],
              notes: ["Accept mention of ruler and set square with correct line types."],
            }),
            bq({
              key: "pts4a-draw-26",
              difficulty: "advanced",
              prompt:
                "A line goes from the top of a page straight down to the bottom without leaning. Name the line type and explain how you could prove it is that type.",
              answer: {
                type: "text",
                accepted: [
                  "vertical line; it goes straight up and down and does not lean",
                  "vertical; up-down direction",
                ],
              },
              finalAnswer:
                "It is a vertical line — it runs straight up and down",
              steps: [
                ["Name the line type", "Vertical.", "M1"],
                ["Explain the test", "It goes up and down without leaning sideways.", "A1"],
              ],
            }),
            q1(
              "pts4a-draw-27",
              "standard",
              "Two lines run side by side across a football pitch and never meet. What are they called?",
              mcq(
                ["Intersecting lines", "Parallel lines", "Perpendicular lines", "Curved lines"],
                1,
              ),
              "Parallel lines",
              ["Lines that never meet are parallel.", "Apply the definition."],
            ),
            q1(
              "pts4a-draw-28",
              "standard",
              "You need to draw an angle of exactly 45 degrees between two lines. Which instrument is most suitable?",
              mcq(
                ["Compass", "Protractor", "Pencil sharpener", "Blank paper"],
                1,
              ),
              "Protractor",
              ["Protractors measure and draw angles in degrees.", "Match instrument to job."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "building-simple-structures",
      title: "Building Simple Structures",
      description:
        "Choose building materials with the right properties and understand how foundations, walls and roofs work together in a strong structure.",
      concepts: [
        makeConcept({
          slug: "materials-for-building",
          title: "Materials for building",
          summary:
            "Identify common building materials such as bricks, mortar, timber, iron sheets and soil blocks, and choose materials by their properties.",
          lesson: {
            objectives: [
              "Name common building materials and their uses",
              "Describe properties a good building material needs",
              "Choose suitable materials for walls, roofs and fences",
            ],
            explanation: [
              "A building material must do its job well. Good materials are strong, durable (last a long time), resist water and are affordable. Bricks are hard, strong blocks made from clay that is shaped and fired in a kiln. Mortar is the paste of cement, sand and water that holds bricks together.",
              "Timber (wood) is used for doors, windows, roof frames and furniture. Iron sheets — called mabati in Kenya — are used for roofs because they are strong and shed rain. Makuti, dried palm leaves, is a traditional Kenyan roofing material. Stone and concrete make strong foundations and walls.",
              "Stabilized soil blocks are made from soil mixed with a little cement. They are cheap because the soil is local, and they keep buildings cool. Bamboo is strong, flexible and grows quickly, so it is used for fences, scaffolding and simple shelters.",
              "Choosing the right material matters. A roof must be waterproof, so mabati or tiles are chosen over plain cloth. Walls in wet areas need materials that resist water, like bricks or concrete, not mud that washes away in rain.",
            ],
            keyFacts: [
              { title: "Building material", statement: "A substance used to make parts of a building or structure." },
              { title: "Brick", statement: "A hard block of fired clay used for walls." },
              { title: "Mortar", statement: "Cement, sand and water paste that joins bricks." },
              { title: "Mabati", statement: "Corrugated iron sheets used for roofs in Kenya." },
              { title: "Soil block", statement: "A building block made from soil mixed with cement." },
            ],
            workedExample: {
              problem:
                "A family wants a cheap, strong wall for a small house in a dry area. Which material could they choose and why?",
              steps: [
                "Stabilized soil blocks are cheap because soil is local.",
                "They are strong when mixed with cement and suit a dry area.",
              ],
              answer: "Stabilized soil blocks — cheap and strong for a dry area",
            },
            commonMistakes: [
              "Choosing a material without thinking about the job it must do",
              "Using weak materials like plain mud where rain will wash them away",
              "Thinking expensive materials are always better than suitable ones",
            ],
            realLifeLink:
              "From stone churches in the highlands to mabati roofs in the Rift Valley, Kenyans choose building materials to suit their climate, budget and culture.",
            diagrams: [buildTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Building material",
              statement: "A substance used to make buildings, walls, roofs and other structures.",
            },
            {
              kind: "principle",
              title: "Match material to job",
              statement: "Choose a material whose properties suit the job, the weather and the budget.",
            },
            {
              kind: "property",
              title: "Good material properties",
              statement: "Strong, durable, water-resistant and affordable.",
            },
          ],
          questions: [
            q1(
              "pts4a-bmat-01",
              "foundation",
              "Which material is most commonly used to build walls of houses in towns?",
              mcq(
                ["Paper", "Bricks", "Cloth", "Grass alone"],
                1,
              ),
              "Bricks",
              ["Bricks are hard blocks used for walls.", "Recall common wall material."],
            ),
            q1(
              "pts4a-bmat-02",
              "foundation",
              "What holds bricks together when building a wall?",
              mcq(
                ["Glue", "Mortar", "Paint", "Water alone"],
                1,
              ),
              "Mortar",
              ["Mortar joins bricks.", "Recall the joining material."],
            ),
            q1(
              "pts4a-bmat-03",
              "foundation",
              "What is mortar made from?",
              mcq(
                [
                  "Just water",
                  "Cement, sand and water",
                  "Only sand",
                  "Clay and grass",
                ],
                1,
              ),
              "Cement, sand and water",
              ["Mortar is a paste of cement, sand and water.", "Recall the ingredients."],
            ),
            q1(
              "pts4a-bmat-04",
              "foundation",
              "What are 'mabati' in Kenya?",
              mcq(
                [
                  "A type of fish",
                  "Corrugated iron sheets used for roofs",
                  "A kind of maize",
                  "Traditional drums",
                ],
                1,
              ),
              "Corrugated iron sheets used for roofs",
              ["Mabati are iron roofing sheets.", "Recall the Kenyan term."],
            ),
            q1(
              "pts4a-bmat-05",
              "foundation",
              "Timber comes from which source?",
              mcq(
                ["Metal mines", "Trees", "Clay pits", "Rivers"],
                1,
              ),
              "Trees",
              ["Timber is wood from trees.", "Recall the source."],
            ),
            q1(
              "pts4a-bmat-06",
              "foundation",
              "Which material is strong, flexible and grows quickly, making it useful for fences?",
              mcq(
                ["Glass", "Bamboo", "Paper", "Ice"],
                1,
              ),
              "Bamboo",
              ["Bamboo is strong and flexible.", "Recall the material property."],
            ),
            q1(
              "pts4a-bmat-07",
              "foundation",
              "Stabilized soil blocks are made mainly from",
              mcq(
                ["Plastic", "Soil mixed with a little cement", "Iron", "Paper"],
                1,
              ),
              "Soil mixed with a little cement",
              ["Soil blocks are soil plus cement.", "Recall how they are made."],
            ),
            q1(
              "pts4a-bmat-08",
              "foundation",
              "Why are bricks fired in a kiln?",
              mcq(
                [
                  "To make them colourful",
                  "To make them hard and strong",
                  "To make them lighter",
                  "To make them soft",
                ],
                1,
              ),
              "To make them hard and strong",
              ["Firing hardens clay bricks.", "Recall why bricks are fired."],
            ),
            q1(
              "pts4a-bmat-09",
              "foundation",
              "Which material is best for a roof that must keep out rain?",
              mcq(
                ["Paper", "Mabati (iron sheets)", "Dry grass alone", "Cloth"],
                1,
              ),
              "Mabati (iron sheets)",
              ["Iron sheets are waterproof.", "Match property to job."],
            ),
            q1(
              "pts4a-bmat-10",
              "foundation",
              "Stone and concrete are commonly used for",
              mcq(
                [
                  "Roofs only",
                  "Foundations and strong walls",
                  "Windows only",
                  "Paint",
                ],
                1,
              ),
              "Foundations and strong walls",
              ["Stone and concrete are very strong.", "Recall their use."],
            ),
            q1(
              "pts4a-bmat-11",
              "foundation",
              "Makuti is a traditional Kenyan roofing material made from",
              mcq(
                ["Iron", "Dried palm leaves", "Paper", "Plastic"],
                1,
              ),
              "Dried palm leaves",
              ["Makuti is thatched palm roofing.", "Recall the material."],
            ),
            q1(
              "pts4a-bmat-12",
              "foundation",
              "Which of these is a property a good building material should have?",
              mcq(
                [
                  "It should melt in the sun",
                  "It should be strong and durable",
                  "It should be very soft",
                  "It should dissolve in water",
                ],
                1,
              ),
              "It should be strong and durable",
              ["Strong, lasting materials are needed.", "Recall good properties."],
            ),
            bq({
              key: "pts4a-bmat-13",
              difficulty: "standard",
              prompt: "Name two building materials and state what each is used for.",
              answer: {
                type: "text",
                accepted: [
                  "bricks for walls; mabati for roofs; timber for doors and windows; mortar joins bricks; soil blocks for walls",
                ],
              },
              finalAnswer: "Any two materials with correct uses",
              steps: [
                ["Name the first material and its use", "E.g. bricks for walls.", "B1"],
                ["Name the second material and its use", "E.g. mabati for roofs.", "B1"],
              ],
              notes: ["Accept any two correct material–use pairs."],
            }),
            q1(
              "pts4a-bmat-14",
              "standard",
              "Why is mortar used between bricks in a wall?",
              mcq(
                [
                  "To make the wall colourful",
                  "To hold the bricks together",
                  "To make the wall lighter",
                  "To stop people climbing the wall",
                ],
                1,
              ),
              "To hold the bricks together",
              ["Mortar bonds bricks into a solid wall.", "Recall the function of mortar."],
            ),
            q1(
              "pts4a-bmat-15",
              "standard",
              "Which property is most important for a roofing material?",
              mcq(
                ["Being soft and bendy", "Being waterproof", "Being edible", "Being transparent"],
                1,
              ),
              "Being waterproof",
              ["A roof must keep rain out.", "Match property to job."],
            ),
            bq({
              key: "pts4a-bmat-16",
              difficulty: "standard",
              prompt:
                "Compare mabati and makuti as roofing materials. Give one advantage of each.",
              answer: {
                type: "text",
                accepted: [
                  "mabati is strong and lasts long; makuti is cheap, traditional and keeps a house cool",
                  "mabati durable and waterproof; makuti cheap and natural",
                ],
              },
              finalAnswer:
                "Mabati is durable and waterproof; makuti is cheap, traditional and natural",
              steps: [
                ["Give an advantage of mabati", "Strong, waterproof, long-lasting.", "M1"],
                ["Give an advantage of makuti", "Cheap, traditional, natural and cool.", "A1"],
              ],
            }),
            q1(
              "pts4a-bmat-17",
              "standard",
              "Why are stabilized soil blocks cheaper than fired bricks?",
              mcq(
                [
                  "They are made from local soil that costs little",
                  "They are made of gold",
                  "They are imported from far away",
                  "They cannot be used for building",
                ],
                0,
              ),
              "They are made from local soil that costs little",
              ["Soil is cheap and available locally.", "Reason about cost."],
            ),
            q1(
              "pts4a-bmat-18",
              "standard",
              "Which wall material would resist rain best in a wet climate?",
              mcq(
                [
                  "Packed mud alone",
                  "Paper",
                  "Bricks or concrete",
                  "Dry grass",
                ],
                2,
              ),
              "Bricks or concrete",
              ["Bricks and concrete resist water; mud washes away.", "Match material to weather."],
            ),
            bq({
              key: "pts4a-bmat-19",
              difficulty: "standard",
              prompt: "Study the table. Which material is used for windows and doors?",
              diagram: table(
                ["Material", "Typical use"],
                [
                  ["Bricks", "Walls"],
                  ["?", "Doors and windows"],
                  ["Mabati", "Roofs"],
                ],
              ),
              answer: mcq(
                ["Soil blocks", "Timber or metal frames", "Mortar", "Makuti"],
                1,
              ),
              finalAnswer: "Timber or metal frames",
              steps: [
                ["Doors and windows use timber or metal frames", "Match material to use.", "B1"],
              ],
            }),
            q1(
              "pts4a-bmat-20",
              "standard",
              "Why is a building's foundation made from very strong material like stone or concrete?",
              mcq(
                [
                  "To make the building look pretty",
                  "Because it carries the whole weight of the building",
                  "To make the building taller",
                  "To stop rain from falling",
                ],
                1,
              ),
              "Because it carries the whole weight of the building",
              ["Foundations bear the load.", "Reason about the foundation's job."],
            ),
            bq({
              key: "pts4a-bmat-21",
              difficulty: "standard",
              prompt:
                "A farmer needs a strong, cheap fence around a shamba. Suggest one material and justify your choice.",
              answer: {
                type: "text",
                accepted: [
                  "bamboo — strong, flexible, grows quickly and is cheap",
                  "timber posts and wire — strong and durable",
                ],
              },
              finalAnswer: "e.g. Bamboo — strong, flexible, cheap and fast-growing",
              steps: [
                ["Choose a suitable material", "Bamboo, timber or wire.", "M1"],
                ["Give a correct reason", "Strong, cheap, flexible or durable.", "A1"],
              ],
              notes: ["Accept any reasonable material with a valid property."],
            }),
            q1(
              "pts4a-bmat-22",
              "standard",
              "Why should walls in a very wet area not be built from plain mud?",
              mcq(
                [
                  "Mud is too expensive",
                  "Rain will wash the mud away",
                  "Mud is too heavy to lift",
                  "Mud cannot be shaped",
                ],
                1,
              ),
              "Rain will wash the mud away",
              ["Unfired mud is not water-resistant.", "Reason about durability."],
            ),
            q1(
              "pts4a-bmat-23",
              "advanced",
              "Which material would you choose for a water tank that must not rust, and why?",
              mcq(
                [
                  "Plain iron, because it is strong",
                  "Plastic or aluminium, because they do not rust",
                  "Paper, because it is cheap",
                  "Mud, because it is natural",
                ],
                1,
              ),
              "Plastic or aluminium, because they do not rust",
              ["Water tanks need rust-proof materials.", "Match material to job."],
            ),
            bq({
              key: "pts4a-bmat-24",
              difficulty: "advanced",
              prompt:
                "List three properties that make a good building material and explain why each one matters.",
              answer: {
                type: "text",
                accepted: [
                  "strong so it carries loads; durable so it lasts; water-resistant so rain does not damage it",
                  "any three of: strong, durable, water-resistant, affordable, easy to work with",
                ],
              },
              finalAnswer:
                "e.g. Strong to carry loads, durable to last, water-resistant to survive rain",
              steps: [
                ["Name a property", "Strong, durable or water-resistant.", "B1"],
                ["Explain why it matters", "Carries loads, lasts long or resists rain.", "B1"],
                ["Name a third property with reason", "Any other property with correct reason.", "A1"],
              ],
              notes: ["Award 1 mark per property and 1 for a correct reason; max 3."],
            }),
            bq({
              key: "pts4a-bmat-25",
              difficulty: "advanced",
              prompt:
                "Compare building a wall with bricks and with plain mud in a rainy area. Which is better and why?",
              answer: {
                type: "text",
                accepted: [
                  "bricks are better because they resist rain and last long; mud washes away",
                  "bricks with mortar, because they are strong and water-resistant",
                ],
              },
              finalAnswer:
                "Bricks are better — they are strong and resist rain, while mud washes away",
              steps: [
                ["Compare the two materials in rain", "Bricks resist water; mud washes away.", "M1"],
                ["Conclude which is better", "Bricks for a rainy area.", "A1"],
              ],
            }),
            bq({
              key: "pts4a-bmat-26",
              difficulty: "advanced",
              prompt:
                "Why are stabilized soil blocks becoming popular for affordable housing in Kenya? Give two reasons.",
              answer: {
                type: "text",
                accepted: [
                  "they are cheap because soil is local; they keep buildings cool; they are strong when mixed with cement",
                ],
              },
              finalAnswer:
                "They are cheap (local soil) and keep buildings cool",
              steps: [
                ["Give the cost reason", "Soil is cheap and available locally.", "M1"],
                ["Give another reason", "Strong when stabilized; buildings stay cool.", "A1"],
              ],
            }),
            bq({
              key: "pts4a-bmat-27",
              difficulty: "advanced",
              prompt:
                "Design a small shelter for a school garden. Choose materials for the frame and the roof and justify each choice.",
              answer: {
                type: "text",
                accepted: [
                  "bamboo or timber frame — strong and cheap; mabati or polythene roof — waterproof and durable",
                  "timber posts for frame; iron sheets for roof",
                ],
              },
              finalAnswer:
                "e.g. Bamboo or timber frame (strong, cheap) with a mabati roof (waterproof)",
              steps: [
                ["Choose frame material with reason", "Bamboo or timber — strong and affordable.", "M1"],
                ["Choose roof material with reason", "Mabati — waterproof and durable.", "A1"],
              ],
              notes: ["Accept polythene or makuti for the roof if justified."],
            }),
            q1(
              "pts4a-bmat-28",
              "standard",
              "Bamboo is used for scaffolding on building sites mainly because it is",
              mcq(
                [
                  "Heavy and hard to lift",
                  "Strong, light and grows quickly so it is cheap",
                  "Soft and bends easily",
                  "Only available in cities",
                ],
                1,
              ),
              "Strong, light and grows quickly so it is cheap",
              ["Bamboo is light, strong and renewable.", "Recall bamboo's properties."],
            ),
          ],
        }),
        makeConcept({
          slug: "building-and-testing-structures",
          title: "Building and testing structures",
          summary:
            "Describe the parts of a building — foundation, walls and roof — recognise strong shapes, and plan and test simple structures.",
          lesson: {
            objectives: [
              "Name the main parts of a building and their jobs",
              "Explain why triangles, arches and beams are strong",
              "Plan and test a simple structure for strength",
            ],
            explanation: [
              "Every building has parts that work together. The foundation sits at the bottom and spreads the building's weight into the ground. The walls enclose the rooms and carry part of the weight. The roof covers the building and protects it from rain and sun.",
              "Columns and beams add support. A column is a vertical post that holds weight from above; a beam is a horizontal piece that carries loads along its length. Together they form a frame, like the skeleton of the building.",
              "Some shapes are naturally strong. A triangle is the strongest shape because its sides support each other — this is why roof trusses use triangles. An arch carries weight down through its curve into the supports at each side, which is why arches appear over doors and bridges. A beam carries loads along its length.",
              "Builders test structures before trusting them. They may push, pull or load a model with weights to see if it stands. A wide base and triangular bracing make structures stronger. Good builders also plan first, choose strong materials and follow safety rules — never standing under something being built or lifted.",
            ],
            keyFacts: [
              { title: "Foundation", statement: "The base that spreads a building's weight into the ground." },
              { title: "Column", statement: "A vertical post that carries weight from above." },
              { title: "Beam", statement: "A horizontal piece that carries loads along its length." },
              { title: "Triangle", statement: "The strongest basic shape; used in roofs and frames." },
              { title: "Arch", statement: "A curved shape that carries weight down to its supports." },
            ],
            workedExample: {
              problem:
                "Why do roof frames use triangles instead of plain squares?",
              steps: [
                "A triangle's sides support each other, so it resists being pushed out of shape.",
                "A square can collapse into a rhombus unless it is braced.",
              ],
              answer: "Triangles are stronger because their sides support each other",
            },
            commonMistakes: [
              "Thinking tall, thin structures are as strong as wide ones",
              "Forgetting that foundations must spread weight into the ground",
              "Testing a structure unsafely, such as standing under it",
            ],
            realLifeLink:
              "From the triangular trusses of school roofs to the arches of Lamu's old buildings, strong shapes are all around us in Kenya.",
            diagrams: [buildTable, shapeTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Foundation",
              statement: "The base of a building that spreads its weight into the ground.",
            },
            {
              kind: "definition",
              title: "Column and beam",
              statement: "A column carries weight downward; a beam carries loads along its length.",
            },
            {
              kind: "principle",
              title: "Shape gives strength",
              statement: "Triangles, arches and beams are strong shapes used in building.",
            },
            {
              kind: "principle",
              title: "Test before trusting",
              statement: "Check a structure's strength with loads and pushes before relying on it.",
            },
          ],
          questions: [
            q1(
              "pts4a-bstr-01",
              "foundation",
              "What is the bottom part of a building called that spreads its weight into the ground?",
              mcq(
                ["Roof", "Foundation", "Window", "Door"],
                1,
              ),
              "Foundation",
              ["Foundations carry the building's weight.", "Recall the part of a building."],
            ),
            q1(
              "pts4a-bstr-02",
              "foundation",
              "What is the job of a foundation?",
              mcq(
                [
                  "To make the building colourful",
                  "To spread the building's weight into the ground",
                  "To keep the rain out only",
                  "To let in light",
                ],
                1,
              ),
              "To spread the building's weight into the ground",
              ["Foundations distribute the load.", "Recall the foundation's job."],
            ),
            q1(
              "pts4a-bstr-03",
              "foundation",
              "What do walls of a house mainly do?",
              mcq(
                [
                  "They cook food",
                  "They enclose rooms and carry part of the weight",
                  "They make the roof rain",
                  "They store water",
                ],
                1,
              ),
              "They enclose rooms and carry part of the weight",
              ["Walls enclose space and support loads.", "Recall the wall's job."],
            ),
            q1(
              "pts4a-bstr-04",
              "foundation",
              "What covers the top of a building and protects it from rain?",
              mcq(
                ["Foundation", "Roof", "Floor", "Fence"],
                1,
              ),
              "Roof",
              ["Roofs cover and protect buildings.", "Recall the part."],
            ),
            q1(
              "pts4a-bstr-05",
              "foundation",
              "Which shape is the strongest basic shape used in building?",
              mcq(
                ["Circle", "Triangle", "Square", "Spiral"],
                1,
              ),
              "Triangle",
              ["Triangles resist being pushed out of shape.", "Recall the strong shape."],
            ),
            q1(
              "pts4a-bstr-06",
              "foundation",
              "Why do many roofs have triangular frames?",
              mcq(
                [
                  "To look like mountains only",
                  "Because triangles are strong and shed water well",
                  "Because triangles are cheap to paint",
                  "Because triangles use no timber",
                ],
                1,
              ),
              "Because triangles are strong and shed water well",
              ["Triangles are strong and a sloping roof sheds rain.", "Reason about roof design."],
            ),
            q1(
              "pts4a-bstr-07",
              "foundation",
              "What is a column in a building?",
              mcq(
                [
                  "A horizontal beam",
                  "A vertical post that carries weight from above",
                  "A type of window",
                  "A layer of paint",
                ],
                1,
              ),
              "A vertical post that carries weight from above",
              ["Columns are vertical supports.", "Recall the definition."],
            ),
            q1(
              "pts4a-bstr-08",
              "foundation",
              "What is a beam?",
              mcq(
                [
                  "A vertical post",
                  "A horizontal piece that carries loads along its length",
                  "A type of nail",
                  "A curved roof tile",
                ],
                1,
              ),
              "A horizontal piece that carries loads along its length",
              ["Beams carry loads horizontally.", "Recall the definition."],
            ),
            q1(
              "pts4a-bstr-09",
              "foundation",
              "An arch is",
              mcq(
                [
                  "A straight vertical post",
                  "A curved structure that carries weight down to its supports",
                  "A flat piece of glass",
                  "A type of door",
                ],
                1,
              ),
              "A curved structure that carries weight down to its supports",
              ["Arches channel weight into their supports.", "Recall the definition."],
            ),
            q1(
              "pts4a-bstr-10",
              "foundation",
              "Why is it safer to build on a level piece of ground?",
              mcq(
                [
                  "It looks nicer only",
                  "A level site keeps the building stable and balanced",
                  "It uses less cement",
                  "It makes walls taller",
                ],
                1,
              ),
              "A level site keeps the building stable and balanced",
              ["Uneven ground makes buildings lean and weak.", "Reason about site choice."],
            ),
            q1(
              "pts4a-bstr-11",
              "foundation",
              "Which Kenyan roofing material is made from dried palm leaves?",
              mcq(
                ["Mabati", "Makuti", "Tiles", "Paper"],
                1,
              ),
              "Makuti",
              ["Makuti is dried palm thatching.", "Recall the material."],
            ),
            q1(
              "pts4a-bstr-12",
              "foundation",
              "What holds up a roof in a simple house?",
              mcq(
                [
                  "The windows",
                  "Walls, columns and beams or trusses",
                  "The floor only",
                  "The paint",
                ],
                1,
              ),
              "Walls, columns and beams or trusses",
              ["Walls and frames support the roof.", "Recall the supports."],
            ),
            q1(
              "pts4a-bstr-13",
              "foundation",
              "A wall that can be knocked over easily is missing what important feature?",
              mcq(
                ["A bright colour", "A strong, wide foundation", "A curved roof", "Windows"],
                1,
              ),
              "A strong, wide foundation",
              ["Foundations keep walls stable.", "Recall the foundation's role."],
            ),
            q1(
              "pts4a-bstr-14",
              "standard",
              "Put these building steps in order from first to last: walls, foundation, roof.",
              mcq(
                [
                  "Walls, foundation, roof",
                  "Foundation, walls, roof",
                  "Roof, walls, foundation",
                  "Foundation, roof, walls",
                ],
                1,
              ),
              "Foundation, walls, roof",
              ["Build from the bottom up: foundation, then walls, then roof.", "Order the steps."],
            ),
            bq({
              key: "pts4a-bstr-15",
              difficulty: "standard",
              prompt:
                "Name three main parts of a simple house and state the job of each.",
              answer: {
                type: "text",
                accepted: [
                  "foundation spreads weight; walls enclose rooms; roof covers and protects",
                  "foundation supports; walls enclose; roof protects from rain",
                ],
              },
              finalAnswer:
                "Foundation spreads weight, walls enclose rooms, roof covers and protects",
              steps: [
                ["Name the foundation and its job", "Spreads the building's weight.", "B1"],
                ["Name the walls and their job", "Enclose rooms and carry weight.", "B1"],
                ["Name the roof and its job", "Covers and protects from weather.", "B1"],
              ],
              notes: ["Award 1 mark per correct part with correct job, max 3."],
            }),
            q1(
              "pts4a-bstr-16",
              "standard",
              "Why is a triangle stronger than a square made of the same sticks?",
              mcq(
                [
                  "Because it has more sticks",
                  "Because its sides support each other and cannot easily be pushed out of shape",
                  "Because it is always bigger",
                  "Because it uses less wood",
                ],
                1,
              ),
              "Because its sides support each other and cannot easily be pushed out of shape",
              ["Triangles are rigid shapes.", "Explain triangle strength."],
            ),
            bq({
              key: "pts4a-bstr-17",
              difficulty: "standard",
              prompt:
                "You build a tower of cards and it falls over when you push it. Suggest two changes that would make it stronger.",
              answer: {
                type: "text",
                accepted: [
                  "widen the base; add triangular bracing; make it shorter; use stronger materials",
                  "wider base and triangular supports",
                ],
              },
              finalAnswer: "e.g. Widen the base and add triangular bracing",
              steps: [
                ["Suggest a change", "Wider base, triangles or shorter height.", "M1"],
                ["Suggest another change", "Any second valid strengthening change.", "A1"],
              ],
            }),
            q1(
              "pts4a-bstr-18",
              "standard",
              "Why is a wide foundation better than a narrow one?",
              mcq(
                [
                  "It uses less cement",
                  "It spreads the weight over more ground, making the building more stable",
                  "It makes the walls taller",
                  "It stops the roof leaking",
                ],
                1,
              ),
              "It spreads the weight over more ground, making the building more stable",
              ["A wider base distributes load better.", "Reason about foundations."],
            ),
            bq({
              key: "pts4a-bstr-19",
              difficulty: "standard",
              prompt:
                "Study the table. Which part carries weight from above down to the ground?",
              diagram: table(
                ["Part", "Job"],
                [
                  ["Wall", "Encloses rooms"],
                  ["?", "Carries weight down to the foundation"],
                  ["Window", "Lets in light"],
                ],
              ),
              answer: {
                type: "text",
                accepted: [
                  "column",
                  "a column or post",
                ],
              },
              finalAnswer: "A column",
              steps: [
                ["Identify the vertical support", "A column carries weight downward.", "B1"],
              ],
            }),
            bq({
              key: "pts4a-bstr-20",
              difficulty: "standard",
              prompt:
                "List the main steps for building a simple model house, in order.",
              answer: {
                type: "text",
                accepted: [
                  "plan and gather materials; build the foundation; build the walls; add the roof; check it is stable",
                  "foundation, walls, roof",
                ],
              },
              finalAnswer:
                "Plan, foundation, walls, roof, then check stability",
              steps: [
                ["Give the first steps", "Plan and prepare a foundation.", "M1"],
                ["Give the later steps in order", "Walls, then roof, then check.", "A1"],
              ],
            }),
            q1(
              "pts4a-bstr-21",
              "standard",
              "Why do builders use scaffolding when building tall walls?",
              mcq(
                [
                  "To make the walls stronger",
                  "So workers can reach high places safely",
                  "To hold the roof up",
                  "To measure the walls",
                ],
                1,
              ),
              "So workers can reach high places safely",
              ["Scaffolding gives safe access to heights.", "Recall scaffolding's purpose."],
            ),
            q1(
              "pts4a-bstr-22",
              "standard",
              "In a brick wall, what does the mortar do?",
              mcq(
                [
                  "It paints the wall",
                  "It holds the bricks together",
                  "It makes windows",
                  "It stops the wind",
                ],
                1,
              ),
              "It holds the bricks together",
              ["Mortar bonds the bricks.", "Recall mortar's job."],
            ),
            q1(
              "pts4a-bstr-23",
              "standard",
              "Which material would you choose for a quick temporary shelter after heavy rain?",
              mcq(
                [
                  "Glass",
                  "Tarpaulin or bamboo frame with a polythene sheet",
                  "Concrete blocks",
                  "Marble",
                ],
                1,
              ),
              "Tarpaulin or bamboo frame with a polythene sheet",
              ["Temporary shelters need quick, waterproof, cheap materials.", "Choose for the job."],
            ),
            bq({
              key: "pts4a-bstr-24",
              difficulty: "advanced",
              prompt:
                "An arch over a doorway carries the weight of the wall above it. Explain how an arch is strong.",
              answer: {
                type: "text",
                accepted: [
                  "the curve pushes weight down and out into the supports at each side",
                  "weight travels along the curve into the supports",
                ],
              },
              finalAnswer:
                "The arch's curve carries weight down into the supports at each side",
              steps: [
                ["Describe how weight moves in an arch", "Down the curve into the side supports.", "M1"],
                ["Explain why that makes it strong", "The supports take the load instead of the middle.", "A1"],
              ],
            }),
            q1(
              "pts4a-bstr-25",
              "standard",
              "Why do tall buildings need deeper, stronger foundations than small houses?",
              mcq(
                [
                  "They look more impressive",
                  "They carry much more weight and must resist wind",
                  "They have more windows",
                  "Foundations are only for decoration",
                ],
                1,
              ),
              "They carry much more weight and must resist wind",
              ["Greater load and wind need stronger bases.", "Reason about scale."],
            ),
            bq({
              key: "pts4a-bstr-26",
              difficulty: "advanced",
              prompt:
                "Design a fair test to find out which of two paper bridges holds the most weight. What will you change and what will you keep the same?",
              answer: {
                type: "text",
                accepted: [
                  "change the bridge design; keep the paper, span length and weights the same",
                  "same span and paper; vary the design; add weights until collapse",
                ],
              },
              finalAnswer:
                "Keep the span and paper the same, change only the design, and add weights until it fails",
              steps: [
                ["Identify what stays the same", "Span, paper type, supports.", "M1"],
                ["Identify what changes and the test", "Bridge design; load weights until collapse.", "A1"],
              ],
              notes: ["Accept any fair-test description controlling variables."],
            }),
            bq({
              key: "pts4a-bstr-27",
              difficulty: "advanced",
              prompt:
                "Compare a flat roof and a pitched (sloping) roof for a house in a rainy area. Which is better and why?",
              answer: {
                type: "text",
                accepted: [
                  "pitched roof is better because rain runs off quickly; flat roofs let water pool and leak",
                  "sloping roof sheds rain; flat roof collects water",
                ],
              },
              finalAnswer:
                "A pitched roof is better — rain runs off it instead of pooling",
              steps: [
                ["Describe each roof in rain", "Pitched sheds water; flat pools it.", "M1"],
                ["Conclude which is better", "Pitched for rainy areas.", "A1"],
              ],
            }),
            bq({
              key: "pts4a-bstr-28",
              difficulty: "advanced",
              prompt:
                "Plan a simple structure (like a model tower or shelter) using local materials. List the materials, the strong shapes you will use, and two safety rules.",
              answer: {
                type: "text",
                accepted: [
                  "sticks or bamboo frame with triangular bracing; wide base; do not stand under it while testing; ask an adult for help",
                  "bamboo sticks, triangular supports, wide base; safety: adult help, no standing under loads",
                ],
              },
              finalAnswer:
                "e.g. Bamboo frame with triangles and a wide base; safety: adult help and never stand under loads",
              steps: [
                ["List materials and shapes", "Bamboo or sticks; triangles; wide base.", "M1"],
                ["Give two safety rules", "Adult help; do not stand under loads.", "A1"],
              ],
              notes: ["Accept other safe, sensible plans with materials, shapes and safety rules."],
            }),
          ],
        }),
      ],
    },
  ],
};
