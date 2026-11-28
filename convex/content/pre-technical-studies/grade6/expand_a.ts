import { bq, flow, makeConcept, mcq, num, q1, table } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";

/* Free-text answer helper (same shape as the bulk `text`, variadic). */
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* KICD Grade 6 Pre-Technical Studies (Upper Primary) — expansion strand.
 * New strand: Graphic Communication and Technology in Practice —
 * technical drawing basics, scales and dimensions, food preservation,
 * construction basics and an introduction to simple electric circuits.
 * Question keys are prefixed "pts6a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const drawingToolsTable = table(
  ["Drawing tool", "What it is used for"],
  [
    ["Pencil", "Making lines of different darkness (HB, 2H, 2B)"],
    ["Ruler / scale rule", "Measuring and drawing straight lines"],
    ["Set square", "Drawing perpendicular and 45-degree lines"],
    ["Compass / divider", "Drawing circles and stepping off equal lengths"],
    ["Protractor", "Measuring and drawing angles"],
    ["Drawing board and T-square", "Giving a flat, square base for drawing"],
    ["Tracing paper", "Copying or transferring a drawing"],
  ],
  "Common drawing tools and their uses",
);

const paperTable = table(
  ["Paper", "Where it is used"],
  [
    ["Drawing paper", "Final finished drawings"],
    ["Cartridge paper", "General drawing and writing"],
    ["Tracing paper", "Copying designs for transfer"],
    ["Graph paper", "Drawings that need a grid, like graphs"],
  ],
  "Common drawing papers",
);

const lineTypesTable = table(
  ["Line type", "How it looks", "What it shows"],
  [
    ["Outline", "Thick, continuous", "The visible outer edge of an object"],
    ["Dimension", "Thin, continuous with arrows", "A measurement of size"],
    ["Centre line", "Thin chain of long and short dashes", "Centre of a circle or symmetry"],
    ["Hidden", "Thin dashed", "An edge you cannot see"],
  ],
  "Basic types of lines in technical drawings",
);

const viewsFlow = flow(
  "Three views of one object",
  [
    ["Front view", "What you see looking at the front."],
    ["Top view", "What you see looking down from above."],
    ["Side view", "What you see looking from the side."],
  ],
  { caption: "Orthographic views show one direction at a time." },
);

const scaleTable = table(
  ["Drawing scale", "Meaning", "Example"],
  [
    ["1:1 (full size)", "Drawing size equals real size", "A 10 cm block drawn 10 cm"],
    ["1:10 (reduced)", "Drawing is 10 times smaller", "A 100 cm table drawn 10 cm"],
    ["1:50 (reduced)", "Drawing is 50 times smaller", "A 5 m room drawn 10 cm"],
    ["2:1 (enlarged)", "Drawing is twice the real size", "A 5 mm insect drawn 10 mm"],
  ],
  "Drawing scales",
);

const preserveTable = table(
  ["Preservation method", "How it works", "Kenyan example"],
  [
    ["Drying", "Removes water so microbes cannot grow", "Dried fish (omena) and dried maize"],
    ["Salting", "Salt draws water out of food", "Salted fish and meat"],
    ["Canning", "Sealed and heated to kill microbes", "Tinned beans and sardines"],
    ["Refrigeration / freezing", "Low temperature slows microbes", "Milk, meat and vegetables"],
    ["Fermentation", "Good microbes change the food safely", "Yoghurt and fermented milk"],
    ["Smoking", "Smoke and heat dry and flavour food", "Smoked fish and meat"],
  ],
  "Food preservation methods",
);

const spoilTable = table(
  ["Cause of spoilage", "Example"],
  [
    ["Microbes", "Bacteria and moulds growing on food"],
    ["Moisture", "Wet food rots faster than dry food"],
    ["Heat", "Warm conditions speed up decay"],
    ["Air", "Oxygen lets moulds and bacteria grow"],
  ],
  "Why food spoils",
);

const buildTable = table(
  ["Stage", "What happens"],
  [
    ["Site selection", "Choose dry, firm ground away from hazards"],
    ["Foundation", "Concrete trench that spreads the building's load"],
    ["Damp-proof course", "A waterproof layer that stops rising damp"],
    ["Walls", "Bricks or blocks built on the foundation"],
    ["Openings", "Doors and windows left in the walls"],
    ["Roof", "Timber frame covered with iron sheets"],
    ["Finishing", "Plastering, painting, floor and fittings"],
  ],
  "Stages of building a simple house",
);

const materialsTable = table(
  ["Building material", "Main use"],
  [
    ["Stones", "Strong foundation walls and footing"],
    ["Bricks / blocks", "Walls above the foundation"],
    ["Cement, sand and hardcore", "Making concrete for the foundation"],
    ["Timber", "Roof frame, doors and windows"],
    ["Iron sheets (mabati)", "Roof covering"],
    ["Nails and wire", "Joining timber and reinforcing"],
  ],
  "Common building materials",
);

const circuitDiagram = flow(
  "Parts of a simple circuit",
  [
    ["Battery / cell", "Supplies the electrical push (voltage)."],
    ["Wires", "Carry the current around the circuit."],
    ["Bulb / lamp", "Converts electrical energy to light."],
    ["Switch", "Opens or closes the circuit on purpose."],
  ],
  { caption: "Current flows only in a closed circuit." },
);

const circuitTable = table(
  ["Component", "Role in the circuit"],
  [
    ["Battery / cell", "Supplies energy (the push)"],
    ["Wire", "Carries current between parts"],
    ["Bulb", "Lights up when current flows"],
    ["Switch", "Breaks or completes the circuit"],
    ["Buzzer", "Makes sound when current flows"],
    ["Motor", "Moves when current flows"],
  ],
  "Parts of a simple circuit",
);

const conductorTable = table(
  ["Material", "Conducts electricity?", "Use"],
  [
    ["Copper wire", "Yes", "Making electrical connections"],
    ["Iron nail", "Yes", "Test conductor; not used for wiring"],
    ["Rubber", "No", "Covering wires for safety"],
    ["Plastic", "No", "Switch and plug cases"],
    ["Wood (dry)", "No", "Handles and structures"],
    ["Glass", "No", "Insulators and screens"],
  ],
  "Conductors and insulators",
);

/* ------------------------------------------------------------------ */
/* Strand: Graphic Communication and Technology in Practice             */
/* ------------------------------------------------------------------ */

export const preTechnicalStudies6ExpandA: StrandSeed = {
  slug: "graphic-communication-and-technology",
  title: "Graphic Communication and Technology in Practice",
  subStrands: [
    {
      slug: "drawing-and-graphic-communication",
      title: "Drawing and Graphic Communication",
      description:
        "Use basic drawing tools, papers and line types, and read scales, dimensions and simple views.",
      concepts: [
        makeConcept({
          slug: "technical-drawing-basics",
          title: "Technical drawing basics",
          summary:
            "Identify drawing tools, papers and the main views and line types used in technical drawings.",
          lesson: {
            objectives: [
              "Explain what graphic communication is",
              "Name common drawing tools and their uses",
              "Describe papers used for drawing and the main types of lines",
            ],
            explanation: [
              "Graphic communication means communicating ideas using drawings, pictures, symbols and words. In technology, a drawing tells a maker exactly what to build — its size, shape and materials — better than words alone.",
              "Common tools include the pencil (HB for light lines, 2B for dark lines, 2H for very light construction lines), the ruler or scale rule for straight measured lines, the set square for right angles and 45-degree lines, the compass for circles, the protractor for angles, and the T-square on a drawing board for square, parallel lines. Tracing paper copies or transfers a design.",
              "Papers include drawing paper for finished work, cartridge paper for general drawing, tracing paper for copying and graph paper for grid drawings. Drawings are usually done on A4 or larger sheets.",
              "A technical drawing uses standard line types: thick outline lines show visible edges, thin dimension lines show measurements with arrowheads, centre lines (thin chains of dashes) show centres, and thin dashed lines show hidden edges. Orthographic views — front, top and side — show an object from different directions, one view at a time.",
            ],
            keyFacts: [
              {
                title: "Graphic communication",
                statement:
                  "Communicating ideas with drawings, symbols and words.",
              },
              {
                title: "Drawing tools",
                statement:
                  "Pencil, ruler, set square, compass, protractor, T-square.",
              },
              {
                title: "Line types",
                statement:
                  "Outline (thick), dimension (thin with arrows), centre and hidden (dashed).",
              },
              {
                title: "Views",
                statement:
                  "Front, top and side views show an object from different directions.",
              },
            ],
            workedExample: {
              problem:
                "Kamau wants to draw a rectangular wooden block for a class project. Which tools does he need for straight edges and a measured outline?",
              steps: [
                "Straight lines need a ruler or scale rule.",
                "Right angles need a set square; light construction lines use an HB pencil.",
              ],
              answer: "A pencil, ruler and set square",
            },
            commonMistakes: [
              "Using a ruler to measure angles — use a protractor",
              "Drawing all lines the same thickness — outline lines are thicker",
              "Confusing hidden lines (dashed) with dimension lines",
            ],
            realLifeLink:
              "Carpenters, tailors, builders and engineers all read or make drawings before building anything.",
            diagrams: [drawingToolsTable, lineTypesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Graphic communication",
              statement:
                "The use of drawings, pictures, symbols and words to pass on information.",
            },
            {
              kind: "principle",
              title: "Standard lines",
              statement:
                "Technical drawings use standard line types so every reader understands them.",
            },
            {
              kind: "principle",
              title: "One view at a time",
              statement:
                "Orthographic views show the object from one direction each: front, top, side.",
            },
          ],
          questions: [
            q1(
              "pts6a-gc-01",
              "foundation",
              "What is graphic communication?",
              mcq(
                [
                  "Communicating ideas using drawings, symbols and words",
                  "Only drawing pictures of animals",
                  "Writing long letters",
                  "Using only spoken words",
                ],
                0,
              ),
              "Communicating ideas using drawings, symbols and words",
              [
                "Graphic communication uses drawings and symbols to pass on ideas.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts6a-gc-02",
              "foundation",
              "Which tool is used to measure and draw angles?",
              mcq(["Ruler", "Protractor", "Set square", "Compass"], 1),
              "Protractor",
              [
                "A protractor measures and draws angles.",
                "Match tool to function.",
              ],
            ),
            q1(
              "pts6a-gc-03",
              "foundation",
              "Which tool draws circles and arcs?",
              mcq(["T-square", "Compass", "Eraser", "French curve"], 1),
              "Compass",
              [
                "A compass has two legs and draws circles.",
                "Identify the circle-drawing tool.",
              ],
            ),
            q1(
              "pts6a-gc-04",
              "foundation",
              "A set square is mainly used to draw —",
              mcq(
                [
                  "circles",
                  "right angles and 45-degree lines",
                  "curved lines",
                  "letters",
                ],
                1,
              ),
              "right angles and 45-degree lines",
              [
                "Set squares have fixed angles of 90 and 45 degrees.",
                "Recall the set square's angles.",
              ],
            ),
            q1(
              "pts6a-gc-05",
              "foundation",
              "Which pencil grade gives the darkest lines?",
              mcq(["9H", "HB", "2B", "2H"], 2),
              "2B",
              [
                "The higher the B number, the softer and darker the pencil.",
                "B means blackness.",
              ],
            ),
            q1(
              "pts6a-gc-06",
              "foundation",
              "Which paper is best for copying or transferring a design?",
              mcq(
                ["Drawing paper", "Cartridge paper", "Tracing paper", "Graph paper"],
                2,
              ),
              "Tracing paper",
              [
                "Tracing paper is thin and transparent for copying.",
                "Match paper to use.",
              ],
            ),
            q1(
              "pts6a-gc-07",
              "foundation",
              "In a technical drawing, which line type is the thickest?",
              mcq(
                ["Dimension line", "Hidden line", "Centre line", "Outline line"],
                3,
              ),
              "Outline line",
              [
                "Outline lines show visible edges and are drawn thick.",
                "Check the line types table.",
              ],
              lineTypesTable,
            ),
            q1(
              "pts6a-gc-08",
              "foundation",
              "Edges you cannot see on an object are shown with —",
              mcq(
                ["thick solid lines",
                  "thin dashed lines",
                  "arrow lines",
                  "wavy lines"],
                1,
              ),
              "thin dashed lines",
              [
                "Hidden edges are drawn as thin dashed lines.",
                "Recall the hidden line type.",
              ],
            ),
            q1(
              "pts6a-gc-09",
              "foundation",
              "The centre of a circle in a drawing is marked with a —",
              mcq(
                ["solid thick line",
                  "thin chain of long and short dashes",
                  "wavy line",
                  "double arrow line"],
                1,
              ),
              "thin chain of long and short dashes",
              [
                "Centre lines are thin chains of long and short dashes.",
                "Recall the centre line style.",
              ],
            ),
            q1(
              "pts6a-gc-10",
              "foundation",
              "A drawing that shows what an object looks like from above is the —",
              mcq(["front view", "top view", "side view", "back view"], 1),
              "top view",
              [
                "The top view is what you see looking down from above.",
                "Match view to direction.",
              ],
              viewsFlow,
            ),
            q1(
              "pts6a-gc-11",
              "standard",
              "State two uses of a compass in technical drawing.",
              text(
                "drawing circles and arcs; stepping off equal lengths along a line",
                "drawing circles and dividing lines into equal parts",
              ),
              "Drawing circles and stepping off equal lengths",
              [
                "Compass draws circles and can mark equal distances.",
                "Give any two correct uses.",
              ],
            ),
            q1(
              "pts6a-gc-12",
              "standard",
              "Explain why an HB pencil is used for light construction lines before finishing a drawing.",
              text(
                "HB makes light lines that can be erased or drawn over without dark marks showing through",
                "construction lines are light so they can be erased easily",
              ),
              "HB makes light lines that can be erased easily",
              [
                "Light lines can be erased without leaving marks.",
                "Link pencil grade to purpose.",
              ],
            ),
            q1(
              "pts6a-gc-13",
              "advanced",
              "Describe the difference between a dimension line and an outline line.",
              text(
                "an outline line is thick and shows the visible edge; a dimension line is thin with arrows and shows a measurement",
                "outline is thick solid; dimension is thin with arrowheads for measurements",
              ),
              "Outline is thick and shows edges; dimension is thin with arrows and shows sizes",
              [
                "Compare thickness and purpose of the two line types.",
                "Use the line types table.",
              ],
            ),
            q1(
              "pts6a-gc-14",
              "standard",
              "A tailor wants to copy a dress pattern onto tracing paper before cutting cloth. Why is tracing paper suitable?",
              text(
                "it is thin and transparent so the pattern can be seen and copied exactly",
                "because it lets you see through it to copy the design",
              ),
              "Tracing paper is transparent so the design can be copied exactly",
              [
                "Transparency allows exact copying.",
                "Reason from the paper's property.",
              ],
            ),
            q1(
              "pts6a-gc-15",
              "standard",
              "Name the three orthographic views of an object and what each shows.",
              text(
                "front view — what you see from the front; top view — from above; side view — from the side",
                "front, top and side views",
              ),
              "Front, top and side views",
              [
                "Each view shows one direction of the object.",
                "List all three views with descriptions.",
              ],
            ),
            q1(
              "pts6a-gc-16",
              "standard",
              "Why is it important that technical drawings use standard line types?",
              text(
                "so that every reader understands the drawing the same way without confusion",
                "standard lines give one agreed meaning to every reader",
              ),
              "So every reader understands the drawing the same way",
              [
                "Standards remove confusion between readers.",
                "Explain the purpose of conventions.",
              ],
            ),
            q1(
              "pts6a-gc-17",
              "standard",
              "A student uses a T-square and drawing board to start a drawing. What does the T-square help produce?",
              text(
                "horizontal lines parallel to the board edge and vertical lines with the set square",
                "straight horizontal lines that are square to the board",
              ),
              "Straight horizontal lines square to the board edge",
              [
                "T-square slides along the board edge for level lines.",
                "Recall the T-square's job.",
              ],
            ),
            q1(
              "pts6a-gc-18",
              "standard",
              "Study the table. Which tool would you use to draw a circle of a given radius?",
              mcq(["Ruler", "Protractor", "Compass", "Set square"], 2),
              "Compass",
              [
                "The compass sets a radius and draws the circle.",
                "Read the tools table.",
              ],
              drawingToolsTable,
            ),
            q1(
              "pts6a-gc-19",
              "advanced",
              "What is the main purpose of a technical drawing compared with a freehand sketch?",
              text(
                "it communicates exact size, shape and detail so someone can make the object correctly",
                "it gives accurate measurements and details for making the object",
              ),
              "It communicates exact size, shape and detail for making the object",
              [
                "Technical drawings are accurate and standardised.",
                "Contrast with a rough sketch.",
              ],
            ),
            q1(
              "pts6a-gc-20",
              "standard",
              "A bricklayer marks the centre line of a circular pillar on the drawing. Which line type is used and how is it drawn?",
              text(
                "a centre line — a thin chain of long and short dashes through the middle",
                "centre line of long and short dashes",
              ),
              "A centre line of thin long-and-short dashes",
              [
                "Centre lines show symmetry or the middle of features.",
                "Identify the line type and its appearance.",
              ],
            ),
            bq({
              key: "pts6a-gc-21",
              difficulty: "standard",
              prompt:
                "Ana is learning to draw. List three drawing tools she needs and state what each is used for.",
              answer: text(
                "ruler — straight measured lines; pencil — making lines; set square — right angles; compass — circles",
                "any three tools with correct uses",
              ),
              finalAnswer: "Any three tools with correct uses",
              steps: [
                [
                  "Name three drawing tools",
                  "Ruler, pencil, set square, compass, protractor or T-square.",
                  "M1",
                ],
                [
                  "State a correct use for each",
                  "Match each tool to its function.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for three tools and 1 mark for correct uses.",
              ],
            }),
            q1(
              "pts6a-gc-22",
              "advanced",
              "A cabinet maker's drawing shows a door with two hidden hinges. Explain why hidden edges are drawn dashed and what would happen if they were left out.",
              text(
                "dashed lines show edges the viewer cannot see so the drawing is complete; leaving them out would make the drawing unclear or wrong",
                "hidden lines show unseen edges; without them the drawing would be misleading",
              ),
              "Hidden edges are drawn dashed to show unseen parts; omitting them would mislead the maker",
              [
                "Explain the purpose of hidden lines.",
                "Reason about the effect of omitting them.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "scales-dimensions-and-symbols",
          title: "Scales, dimensions and symbols",
          summary:
            "Read drawing scales, interpret dimensions and recognise common symbols and abbreviations.",
          lesson: {
            objectives: [
              "Define a drawing scale and calculate drawing or real sizes",
              "Read dimensions on a drawing",
              "Recognise common drawing symbols and abbreviations",
            ],
            explanation: [
              "A scale tells how drawing measurements compare with real measurements. It is written as drawing size : real size. A scale of 1:10 means every 1 cm on the drawing stands for 10 cm in real life. A scale of 1:1 is full size, 1:50 is a reduced scale for large objects like buildings, and 2:1 enlarges small objects like insects or machine parts.",
              "To use a scale, multiply the drawing measurement by the second number of the ratio. If a drawing is 1:10 and a line measures 3 cm, the real object is 3 × 10 = 30 cm. To find the drawing size from a real measurement, divide by the second number.",
              "Dimensions on a drawing give the exact size of features — length, width, height, diameter and radius. They are written with the unit, such as 25 mm or 3.5 m, and placed on dimension lines with arrowheads pointing to the edges being measured.",
              "Drawings also use symbols and abbreviations to save space: mm for millimetres, cm for centimetres, m for metres, dia. for diameter, R for radius, NTS for not to scale, and conventional symbols for materials or fittings. A title block at the bottom usually gives the drawing name, scale, date and drafter.",
            ],
            keyFacts: [
              {
                title: "Scale",
                statement:
                  "Drawing size : real size, e.g. 1:10 means 1 cm on paper = 10 cm real.",
              },
              {
                title: "Full and reduced scales",
                statement:
                  "1:1 is full size; 1:10, 1:50 reduce large objects; 2:1 enlarges small ones.",
              },
              {
                title: "Dimensions",
                statement:
                  "Exact measurements with units and arrowheads on dimension lines.",
              },
              {
                title: "Symbols",
                statement:
                  "mm, cm, m, dia., R and NTS are common drawing abbreviations.",
              },
            ],
            workedExample: {
              problem:
                "A garden plan is drawn at 1:100. A path measures 2 cm on the plan. How long is the real path?",
              steps: [
                "1:100 means 1 cm on the plan = 100 cm (1 m) in real life.",
                "2 cm × 100 cm = 200 cm = 2 m.",
              ],
              answer: "2 metres",
            },
            commonMistakes: [
              "Reversing the scale — reading 10:1 as 1:10",
              "Forgetting to convert cm to m in the answer",
              "Confusing radius (R) with diameter (dia.)",
            ],
            realLifeLink:
              "Architects draw house plans at scales like 1:50 or 1:100 so a whole building fits on paper.",
            diagrams: [scaleTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Scale",
              statement:
                "The ratio of a measurement on a drawing to the same measurement on the real object.",
            },
            {
              kind: "principle",
              title: "Scale calculation",
              statement:
                "Real size = drawing size × second number of the ratio; drawing size = real size ÷ second number.",
            },
            {
              kind: "definition",
              title: "Dimension",
              statement:
                "A stated measurement of size on a drawing, with unit and arrows.",
              },
          ],
          questions: [
            q1(
              "pts6a-sc-01",
              "foundation",
              "A drawing has a scale of 1:1. What does this mean?",
              mcq(
                [
                  "The drawing is full size",
                  "The drawing is ten times smaller",
                  "The drawing is twice the real size",
                  "The drawing has no measurements",
                ],
                0,
              ),
              "The drawing is full size",
              [
                "1:1 means drawing size equals real size.",
                "Recall the meaning of scale.",
              ],
            ),
            q1(
              "pts6a-sc-02",
              "foundation",
              "A scale of 1:10 means that 1 cm on the drawing represents —",
              mcq(["1 cm", "10 cm", "100 cm", "0.1 cm"], 1),
              "10 cm",
              [
                "The second number gives real centimetres per drawing centimetre.",
                "Apply the ratio.",
              ],
            ),
            q1(
              "pts6a-sc-03",
              "foundation",
              "Which scale would be best for drawing a whole school field on one sheet?",
              mcq(["1:1", "2:1", "1:500", "10:1"], 2),
              "1:500",
              [
                "Large objects need a strongly reduced scale.",
                "Match scale to object size.",
              ],
            ),
            q1(
              "pts6a-sc-04",
              "foundation",
              "A scale of 2:1 is used when —",
              mcq(
                [
                  "the object is too big for the paper",
                  "the object is very small and needs enlarging",
                  "the drawing is full size",
                  "the object cannot be measured",
                ],
                1,
              ),
              "the object is very small and needs enlarging",
              [
                "First number bigger than second means enlargement.",
                "Reason about the ratio.",
              ],
            ),
            q1(
              "pts6a-sc-05",
              "foundation",
              "On a drawing, a measurement of length written with units and arrowheads is called a —",
              mcq(["scale", "dimension", "symbol", "view"], 1),
              "dimension",
              [
                "Dimensions state exact sizes of features.",
                "Match term to meaning.",
              ],
            ),
            q1(
              "pts6a-sc-06",
              "foundation",
              "What does the abbreviation 'mm' stand for on a drawing?",
              mcq(["metres", "millimetres", "millilitres", "minutes"], 1),
              "millimetres",
              [
                "mm is the symbol for millimetres.",
                "Recall standard units.",
              ],
            ),
            q1(
              "pts6a-sc-07",
              "foundation",
              "'NTS' written on a drawing means —",
              mcq(
                [
                  "not to scale",
                  "new technical sheet",
                  "nominal thickness size",
                  "no title shown",
                ],
                0,
              ),
              "not to scale",
              [
                "NTS tells the reader the drawing is not to scale.",
                "Recall the abbreviation.",
              ],
            ),
            q1(
              "pts6a-sc-08",
              "foundation",
              "In a drawing, 'dia.' written next to a number means the measurement is a —",
              mcq(["radius", "diameter", "depth", "height"], 1),
              "diameter",
              [
                "Dia. is short for diameter — the full width across.",
                "Recall drawing abbreviations.",
              ],
            ),
            q1(
              "pts6a-sc-09",
              "foundation",
              "The small box at the bottom corner of a technical drawing giving its name, scale and drafter is called the —",
              mcq(["legend", "title block", "scale rule", "border line"], 1),
              "title block",
              [
                "The title block carries drawing information.",
                "Name the drawing feature.",
              ],
            ),
            q1(
              "pts6a-sc-10",
              "foundation",
              "A dimension line is drawn with —",
              mcq(
                ["thick solid lines",
                  "thin lines with arrowheads at both ends",
                  "dashed lines only",
                  "wavy lines"],
                1,
              ),
              "thin lines with arrowheads at both ends",
              [
                "Dimension lines are thin and end in arrowheads.",
                "Recall the dimension line style.",
              ],
              lineTypesTable,
            ),
            q1(
              "pts6a-sc-11",
              "standard",
              "A machine part is drawn at 1:5. On the drawing it measures 4 cm long. What is the real length?",
              num(20, "cm"),
              "20 cm",
              [
                "Real size = 4 cm × 5 = 20 cm.",
                "Multiply drawing size by the ratio's second number.",
              ],
            ),
            q1(
              "pts6a-sc-12",
              "standard",
              "A real table is 150 cm long. On a plan drawn at 1:50, how long is it on the drawing?",
              num(3, "cm"),
              "3 cm",
              [
                "Drawing size = 150 ÷ 50 = 3 cm.",
                "Divide real size by the ratio's second number.",
              ],
            ),
            q1(
              "pts6a-sc-13",
              "standard",
              "A drawing at 1:100 shows a building 8 cm wide. How wide is the real building in metres?",
              num(8, "m"),
              "8 m",
              [
                "8 cm × 100 = 800 cm = 8 m.",
                "Multiply then convert cm to m.",
              ],
            ),
            q1(
              "pts6a-sc-14",
              "standard",
              "A small gear is drawn enlarged at 3:1 and measures 6 cm on the drawing. What is the real size of the gear?",
              num(2, "cm"),
              "2 cm",
              [
                "Real size = 6 ÷ 3 = 2 cm.",
                "For enlarged scales, divide by the first number.",
              ],
            ),
            q1(
              "pts6a-sc-15",
              "standard",
              "Explain the difference between a radius and a diameter measurement on a drawing.",
              text(
                "radius (R) is the distance from centre to edge; diameter (dia.) is the full width across the circle",
                "R is centre to edge; dia. is across the whole circle",
              ),
              "Radius is centre to edge; diameter is the full width",
              [
                "Diameter is twice the radius.",
                "Compare the two measurements.",
              ],
            ),
            q1(
              "pts6a-sc-16",
              "advanced",
              "A student measures a wall as '4.5 m' on a drawing but writes '4.5 mm'. Why is this wrong?",
              text(
                "mm and m are different units — 4.5 m is 4500 mm; walls are measured in metres not millimetres",
                "the unit is wrong; 4.5 m = 4500 mm",
              ),
              "The unit is wrong — 4.5 m equals 4500 mm",
              [
                "Check that the unit matches the object's size.",
                "Spot the unit error.",
              ],
            ),
            q1(
              "pts6a-sc-17",
              "standard",
              "Which scale is most appropriate for a drawing of a handkerchief that is 30 cm square and must show stitching detail?",
              mcq(
                ["1:100", "1:1 or 2:1", "1:1000", "1:50"],
                1,
              ),
              "1:1 or 2:1",
              [
                "Small objects needing detail are drawn full size or enlarged.",
                "Match scale to object and detail needed.",
              ],
            ),
            q1(
              "pts6a-sc-18",
              "standard",
              "On a plan at 1:200, two classrooms are 6 cm apart on the drawing. What is the real distance?",
              num(12, "m"),
              "12 m",
              [
                "6 cm × 200 = 1200 cm = 12 m.",
                "Multiply then convert to metres.",
              ],
            ),
            q1(
              "pts6a-sc-19",
              "standard",
              "Why do drawings include a title block?",
              text(
                "it gives the drawing's name, scale, date and who made it so it can be identified and understood",
                "to identify the drawing and record its scale and drafter",
              ),
              "To identify the drawing and record its scale, date and drafter",
              [
                "Title blocks carry essential drawing information.",
                "Explain the purpose of the title block.",
              ],
            ),
            q1(
              "pts6a-sc-20",
              "standard",
              "A drawing says 'R25' next to a circular feature. Explain what this tells the maker.",
              text(
                "the circle has a radius of 25 mm from its centre to the edge",
                "radius is 25 units from centre to edge",
              ),
              "The radius is 25 mm — centre to edge",
              [
                "R marks the radius measurement.",
                "Interpret the symbol and value.",
              ],
            ),
            bq({
              key: "pts6a-sc-21",
              difficulty: "standard",
              prompt:
                "A bookshelf is 80 cm tall in real life. On a drawing it is shown 16 cm tall. Write the scale of the drawing and show your working.",
              answer: text(
                "1:5 — because 16 cm × 5 = 80 cm",
                "scale 1:5",
              ),
              finalAnswer: "Scale 1:5",
              steps: [
                [
                  "Find the ratio",
                  "80 ÷ 16 = 5, so the drawing is 1:5.",
                  "M1",
                ],
                [
                  "Write the scale",
                  "Scale = 1:5.",
                  "A1",
                ],
              ],
              notes: [
                "Accept correct working with the scale written as 1:5.",
              ],
            }),
            q1(
              "pts6a-sc-22",
              "advanced",
              "An engineer must draw both a whole market building (40 m long) and a small door handle (8 cm) for the same project. Explain why two different scales are needed and suggest a scale for each.",
              text(
                "different scales fit object size to the paper — building at 1:100 or 1:200, handle at 1:1 or 2:1",
                "large objects need reduction, small objects need full size or enlargement",
              ),
              "Building at about 1:100–1:200 and handle at 1:1 or 2:1",
              [
                "Choose a reducing scale for the building.",
                "Choose full-size or enlarging scale for the handle.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "technology-in-daily-life",
      title: "Technology in Daily Life",
      description:
        "Apply technology through food preservation, basic construction and simple electric circuits.",
      concepts: [
        makeConcept({
          slug: "food-preservation-technology",
          title: "Food preservation technology",
          summary:
            "Explain why food spoils and describe methods such as drying, salting, canning, refrigeration and fermentation.",
          lesson: {
            objectives: [
              "Explain why food spoils",
              "Describe common food preservation methods",
              "Choose a suitable preservation method for a given food",
            ],
            explanation: [
              "Food spoils because microbes such as bacteria and moulds grow on it, especially when it is wet, warm and exposed to air. These microbes break food down, causing rot, bad smells and illness. Enzymes in the food itself can also cause changes.",
              "Preservation methods work by stopping or slowing microbes. Drying removes water — as with dried fish (omena) from Lake Victoria and dried maize. Salting draws water out of food by osmosis — used for fish and meat. Smoking dries and flavours food with smoke and heat. Canning seals food in a tin and heats it to kill microbes. Refrigeration and freezing keep food cold so microbes grow very slowly. Fermentation uses helpful microbes to change food safely, as in yoghurt and fermented milk.",
              "Each method suits different foods. Fish and meat dry or salt well because they are firm. Milk and vegetables keep best refrigerated. Grains like maize dry easily. Fermentation suits milk. Canning suits foods like beans and sardines that are cooked and sealed.",
              "Preservation matters in Kenya: fishers dry omena to sell far from the lake, farmers dry maize after harvest, families refrigerate milk and vegetables, and many homes make yoghurt or fermented milk (mursik, lactose-free products). Good preservation reduces waste and keeps food safe.",
            ],
            keyFacts: [
              {
                title: "Food spoilage",
                statement:
                  "Microbes, moisture, warmth and air cause food to rot.",
              },
              {
                title: "Drying and salting",
                statement:
                  "Remove water so microbes cannot grow — omena, dried maize.",
              },
              {
                title: "Canning and refrigeration",
                statement:
                  "Heat and sealing, or low temperature, stop microbes.",
              },
              {
                title: "Fermentation",
                statement:
                  "Helpful microbes change food safely — yoghurt, mursik.",
              },
            ],
            workedExample: {
              problem:
                "A fish trader at Lake Victoria wants to keep fish fresh for a long journey inland. Suggest a suitable preservation method and explain why it works.",
              steps: [
                "Long journeys need a method that removes water or microbes.",
                "Drying or salting fish removes water so microbes cannot grow.",
              ],
              answer: "Drying or salting the fish",
            },
            commonMistakes: [
              "Thinking refrigeration kills microbes — it only slows them",
              "Believing salt preserves by making food taste nice only — it removes water",
              "Preserving food without cleaning it first",
            ],
            realLifeLink:
              "Omena (dried Lake Victoria fish) is a major Kenyan export, and most homes refrigerate milk and keep maize dried for storage.",
            diagrams: [preserveTable, spoilTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Preservation",
              statement:
                "A method of stopping or slowing microbes so food stays safe longer.",
            },
            {
              kind: "principle",
              title: "Remove or control what microbes need",
              statement:
                "Drying removes water; cold slows growth; heat and sealing kill microbes.",
            },
            {
              kind: "principle",
              title: "Match method to food",
              statement:
                "Each food spoils differently, so the best method depends on the food and storage.",
            },
          ],
          questions: [
            q1(
              "pts6a-fp-01",
              "foundation",
              "What mainly causes food to spoil?",
              mcq(
                [
                  "Microbes such as bacteria and moulds growing on it",
                  "The colour of the food",
                  "The size of the plate",
                  "The name of the cook",
                ],
                0,
              ),
              "Microbes such as bacteria and moulds growing on it",
              [
                "Microbes break food down causing spoilage.",
                "Recall the cause of spoilage.",
              ],
              spoilTable,
            ),
            q1(
              "pts6a-fp-02",
              "foundation",
              "Which condition makes food spoil faster?",
              mcq(
                ["Cold, dry storage", "Warm, wet and airy conditions", "Sealed tins", "Salted food"],
                1,
              ),
              "Warm, wet and airy conditions",
              [
                "Heat, moisture and air help microbes grow.",
                "Identify the spoiling condition.",
              ],
            ),
            q1(
              "pts6a-fp-03",
              "foundation",
              "Dried fish (omena) is preserved mainly by —",
              mcq(["canning", "drying", "freezing", "fermentation"], 1),
              "drying",
              [
                "Omena is dried in the sun to remove water.",
                "Match food to method.",
              ],
            ),
            q1(
              "pts6a-fp-04",
              "foundation",
              "Salted fish is preserved by —",
              mcq(
                ["adding salt which draws water out of the fish",
                  "boiling the fish twice",
                  "painting it with oil",
                  "wrapping it in paper"],
                0,
              ),
              "adding salt which draws water out of the fish",
              [
                "Salt removes water by osmosis so microbes cannot grow.",
                "Recall how salting works.",
              ],
            ),
            q1(
              "pts6a-fp-05",
              "foundation",
              "Tinned beans are preserved by —",
              mcq(
                [
                  "being sealed in a tin and heated to kill microbes",
                  "being dried in the sun",
                  "being kept in a fridge",
                  "being soaked in salt water only",
                ],
                0,
              ),
              "being sealed in a tin and heated to kill microbes",
              [
                "Canning heats and seals food to kill microbes.",
                "Recall the canning process.",
              ],
            ),
            q1(
              "pts6a-fp-06",
              "foundation",
              "Refrigeration keeps food safe mainly because —",
              mcq(
                [
                  "the cold slows down the growth of microbes",
                  "it adds salt to the food",
                  "it removes all water",
                  "it heats the food",
                ],
                0,
              ),
              "the cold slows down the growth of microbes",
              [
                "Low temperature slows microbes; it does not kill all of them.",
                "Recall how refrigeration works.",
              ],
            ),
            q1(
              "pts6a-fp-07",
              "foundation",
              "Yoghurt is made by —",
              mcq(
                [
                  "adding helpful microbes that ferment the milk",
                  "boiling milk and adding sugar only",
                  "drying milk in the sun",
                  "freezing milk solid",
                ],
                0,
              ),
              "adding helpful microbes that ferment the milk",
              [
                "Fermentation uses good bacteria to change milk into yoghurt.",
                "Recall fermentation.",
              ],
            ),
            q1(
              "pts6a-fp-08",
              "foundation",
              "Which of these is a preserved food?",
              mcq(
                ["Freshly picked tomatoes on a vine", "Canned sardines", "Boiled rice on a plate", "Fresh salad"],
                1,
              ),
              "Canned sardines",
              [
                "Canned sardines have been preserved by canning.",
                "Spot the preserved food.",
              ],
            ),
            q1(
              "pts6a-fp-09",
              "foundation",
              "Maize is usually dried after harvest mainly to —",
              mcq(
                ["make it taste sweeter", "stop moulds and weevils growing on it", "make it heavier", "change its colour"],
                1,
              ),
              "stop moulds and weevils growing on it",
              [
                "Dry maize has little water, so pests and microbes struggle.",
                "Reason about drying.",
              ],
            ),
            q1(
              "pts6a-fp-10",
              "foundation",
              "Smoking fish preserves it because —",
              mcq(
                ["smoke and heat dry the fish and add chemicals that slow microbes",
                  "smoke makes fish taste better only",
                  "smoke adds water to the fish",
                  "smoke freezes the fish"],
                0,
              ),
              "smoke and heat dry the fish and slow microbes",
              [
                "Smoking dries food and smoke contains preservative compounds.",
                "Recall how smoking preserves.",
              ],
            ),
            q1(
              "pts6a-fp-11",
              "standard",
              "Explain how drying preserves food.",
              text(
                "drying removes water, and microbes need water to grow and multiply",
                "it removes moisture so bacteria and moulds cannot grow",
              ),
              "Drying removes water which microbes need to grow",
              [
                "Microbes need moisture; drying denies it.",
                "Explain the mechanism.",
              ],
            ),
            q1(
              "pts6a-fp-12",
              "standard",
              "State two ways food can be kept safely at home in Kenya.",
              text(
                "refrigeration and drying; salting and canning also acceptable",
                "fridge, drying, salting or canning",
              ),
              "Refrigeration and drying (or salting/canning)",
              [
                "Give any two correct methods.",
                "Recall common home methods.",
              ],
            ),
            q1(
              "pts6a-fp-13",
              "standard",
              "Why should food be cleaned before preserving it?",
              text(
                "to remove dirt and microbes already on it so they do not spoil the preserved food",
                "cleaning removes dirt and germs that would cause spoilage",
              ),
              "To remove dirt and microbes before preserving",
              [
                "Dirty food spoils faster even if preserved.",
                "Reason about hygiene first.",
              ],
            ),
            q1(
              "pts6a-fp-14",
              "standard",
              "Compare drying and refrigeration as preservation methods. Give one advantage of each.",
              text(
                "drying needs no electricity and keeps food for months; refrigeration keeps food fresh-tasting but needs power",
                "drying is cheap and long-lasting; refrigeration keeps food fresh but needs electricity",
              ),
              "Drying needs no power and lasts long; refrigeration keeps food fresh but needs electricity",
              [
                "Compare cost, shelf life and freshness.",
                "Give one correct advantage for each.",
              ],
            ),
            q1(
              "pts6a-fp-15",
              "standard",
              "A family wants to store fresh milk for two weeks without a fridge. Suggest a suitable method and explain.",
              text(
                "turn it into yoghurt or ferment it — fermentation uses good microbes and keeps milk safe longer",
                "ferment it into yoghurt or cultured milk",
              ),
              "Ferment it into yoghurt",
              [
                "Fermentation preserves milk without refrigeration.",
                "Choose a method that needs no power.",
              ],
            ),
            q1(
              "pts6a-fp-16",
              "standard",
              "Why is canning suitable for foods like beans and sardines?",
              text(
                "the food is cooked, sealed in an airtight tin and heated, which kills microbes so it keeps for a long time",
                "canning heats and seals food killing microbes for long storage",
              ),
              "Because it is sealed and heated, killing microbes for long storage",
              [
                "Sealing plus heat gives long shelf life.",
                "Link method to food type.",
              ],
            ),
            q1(
              "pts6a-fp-17",
              "standard",
              "Study the table. Which method removes water from food to preserve it?",
              mcq(
                ["Canning", "Drying and salting", "Refrigeration", "Freezing"],
                1,
              ),
              "Drying and salting",
              [
                "Drying and salting both remove water.",
                "Read the methods table.",
              ],
              preserveTable,
            ),
            q1(
              "pts6a-fp-18",
              "advanced",
              "A trader finds mould growing on stored maize. Suggest two mistakes that may have caused it.",
              text(
                "the maize was not dried enough and was stored in a warm, damp, airtight place",
                "too much moisture and poor storage conditions",
              ),
              "Not dried enough and stored warm and damp",
              [
                "Mould needs moisture and warmth.",
                "Diagnose from spoilage causes.",
              ],
            ),
            q1(
              "pts6a-fp-19",
              "standard",
              "Why is preserved food important for a country like Kenya?",
              text(
                "it reduces food waste, keeps food safe to eat and allows food to be stored and sold over long distances",
                "reduces waste and lets food reach markets far away",
              ),
              "It reduces waste and lets food be stored and sold over long distances",
              [
                "Preservation connects farms, markets and consumers.",
                "Explain the wider importance.",
              ],
            ),
            q1(
              "pts6a-fp-20",
              "advanced",
              "Is refrigeration a method that kills all microbes in food? Explain.",
              text(
                "no — it only slows their growth; food must still be eaten or cooked soon",
                "no, it slows microbes but does not kill them all",
              ),
              "No — it only slows microbe growth",
              [
                "Cold slows but does not sterilise food.",
                "Correct the misconception.",
              ],
            ),
            bq({
              key: "pts6a-fp-21",
              difficulty: "standard",
              prompt:
                "Name three food preservation methods used in Kenya and give one example of each.",
              answer: text(
                "drying — omena or dried maize; salting — salted fish; canning — tinned beans; refrigeration — milk; fermentation — yoghurt",
                "any three methods with examples",
              ),
              finalAnswer: "Any three methods with correct examples",
              steps: [
                [
                  "Name three preservation methods",
                  "Drying, salting, canning, refrigeration, fermentation or smoking.",
                  "M1",
                ],
                [
                  "Give a Kenyan example for each",
                  "Omena, salted fish, tinned beans, milk, yoghurt.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for three methods and 1 mark for examples.",
              ],
            }),
            q1(
              "pts6a-fp-22",
              "advanced",
              "A fish trader has no electricity or fridge. Design a preservation plan for fresh fish that will keep it edible for a month, explaining the science behind each step.",
              text(
                "clean the fish, salt or dry it in the sun to remove water, then store it in a dry, airy place — microbes cannot grow without water",
                "clean, salt/dry in the sun, store dry — removing water stops microbes",
              ),
              "Clean, then salt or sun-dry the fish and store it dry",
              [
                "Remove water by salting or drying.",
                "Store in dry conditions so microbes cannot regrow.",
              ],
            ),
            q1(
              "pts6a-fp-23",
              "advanced",
              "Compare smoking and canning as preservation methods. State one advantage and one disadvantage of each.",
              text(
                "smoking needs no electricity and adds flavour but may contain harmful chemicals; canning is very safe and long-lasting but needs equipment and heat",
                "smoking is cheap but adds chemicals; canning is safe but needs equipment",
              ),
              "Smoking is cheap but adds chemicals; canning is safe but needs equipment",
              [
                "Give one correct advantage and disadvantage for each method.",
                "Evaluate both methods fairly.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "construction-basics",
          title: "Construction basics",
          summary:
            "Describe building materials and the stages of putting up a simple structure safely.",
          lesson: {
            objectives: [
              "Name common building materials and their uses",
              "Describe the stages of building a simple house",
              "Explain the role of the foundation and damp-proof course",
              "State basic safety practices on a construction site",
            ],
            explanation: [
              "Building a house or simple structure needs the right materials in the right order. Stones and hardcore form a strong base. Cement mixed with sand makes concrete for foundations. Bricks or blocks build the walls. Timber forms the roof frame, doors and windows. Iron sheets (mabati) cover the roof. Nails and wire join timber.",
              "Construction follows stages: first choose a dry, firm site; then excavate and pour the foundation — a concrete trench wider than the walls that spreads the building's weight into the ground. A damp-proof course (DPC), often a layer of polythene or bitumen, is laid on top to stop ground moisture rising into the walls. Then walls are built, openings for doors and windows are left, the timber roof frame is fixed and covered with iron sheets, and finally plastering, painting and fittings are done.",
              "The foundation is the most important part — a weak foundation causes cracks and collapse. It must be wider than the wall, deep enough to sit on firm soil, and made of strong concrete or stone. Walls must be plumb (vertical) and level. Roofs must be strong enough to carry iron sheets and wind.",
              "Safety matters on site: wear boots, helmets and gloves; keep the site clear of loose stones and nails; do not climb unsafe scaffolding; handle cement carefully as wet cement burns skin; and never enter an unfinished building without checking it is safe. Children should stay away from construction sites.",
            ],
            keyFacts: [
              {
                title: "Foundation",
                statement:
                  "Concrete base wider than the wall that spreads the load into the ground.",
              },
              {
                title: "Damp-proof course",
                statement:
                  "Waterproof layer stopping ground moisture rising into walls.",
              },
              {
                title: "Stages",
                statement:
                  "Site, foundation, DPC, walls, openings, roof, finishing.",
              },
              {
                title: "Materials",
                statement:
                  "Stones, bricks/blocks, cement, sand, timber, iron sheets, nails.",
              },
            ],
            workedExample: {
              problem:
                "A builder notices damp patches rising up the walls of a new house in the rainy season. What is missing and where should it go?",
              steps: [
                "Damp rising from the ground means no damp-proof course was laid.",
                "A DPC of polythene or bitumen should be laid between foundation and walls.",
              ],
              answer: "A damp-proof course between the foundation and the walls",
            },
            commonMistakes: [
              "Thinking the foundation only needs to be deep — it must also be wide and strong",
              "Leaving out the DPC and wondering why walls stay damp",
              "Using weak or wet materials that reduce strength",
            ],
            realLifeLink:
              "Most Kenyan homes are built of stones or bricks, cement foundation, timber roof frame and mabati iron-sheet roofing.",
            diagrams: [buildTable, materialsTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Strong base first",
              statement:
                "The foundation carries the whole load, so it must be wide, deep and strong.",
            },
            {
              kind: "principle",
              title: "Keep moisture out",
              statement:
                "A damp-proof course stops ground water rising into the walls.",
            },
            {
              kind: "definition",
              title: "Stage order",
              statement:
                "Each stage depends on the one before: foundation before walls, walls before roof.",
            },
          ],
          questions: [
            q1(
              "pts6a-cb-01",
              "foundation",
              "The first stage in building a house is —",
              mcq(
                ["putting on the roof", "selecting a suitable site", "painting walls", "fixing doors"],
                1,
              ),
              "selecting a suitable site",
              [
                "The site must be chosen before any building work.",
                "Recall the stage order.",
              ],
              buildTable,
            ),
            q1(
              "pts6a-cb-02",
              "foundation",
              "The foundation of a building is made mainly of —",
              mcq(["timber", "concrete or stone", "iron sheets", "glass"], 1),
              "concrete or stone",
              [
                "Concrete and stone give the foundation strength.",
                "Match material to part.",
              ],
            ),
            q1(
              "pts6a-cb-03",
              "foundation",
              "Why must the foundation be wider than the wall it supports?",
              mcq(
                [
                  "to look attractive",
                  "to spread the building's weight over more ground",
                  "to save cement",
                  "to make digging easier",
                ],
                1,
              ),
              "to spread the building's weight over more ground",
              [
                "A wider base spreads the load so the ground does not sink.",
                "Reason about load spreading.",
              ],
            ),
            q1(
              "pts6a-cb-04",
              "foundation",
              "A damp-proof course (DPC) is used to —",
              mcq(
                [
                  "make the house warmer",
                  "stop ground moisture rising into the walls",
                  "hold up the roof",
                  "make the walls stronger",
                ],
                1,
              ),
              "stop ground moisture rising into the walls",
              [
                "The DPC is a waterproof layer between foundation and walls.",
                "Recall the DPC's purpose.",
              ],
            ),
            q1(
              "pts6a-cb-05",
              "foundation",
              "Bricks or blocks are mainly used to build —",
              mcq(["the roof", "the walls", "the floor tiles", "the gate"], 1),
              "the walls",
              [
                "Walls are built from bricks or blocks on the foundation.",
                "Match material to stage.",
              ],
            ),
            q1(
              "pts6a-cb-06",
              "foundation",
              "Iron sheets (mabati) are used to —",
              mcq(
                ["make the foundation", "cover the roof", "plaster the walls", "fix the doors"],
                1,
              ),
              "cover the roof",
              [
                "Mabati iron sheets are the common Kenyan roof covering.",
                "Match material to use.",
              ],
            ),
            q1(
              "pts6a-cb-07",
              "foundation",
              "The timber in a building is used mainly for —",
              mcq(
                [
                  "the foundation concrete",
                  "the roof frame, doors and windows",
                  "the brick walls",
                  "the floor cement",
                ],
                1,
              ),
              "the roof frame, doors and windows",
              [
                "Timber frames the roof and forms doors and windows.",
                "Recall timber's role.",
              ],
            ),
            q1(
              "pts6a-cb-08",
              "foundation",
              "After the walls are built and roofed, the finishing stage includes —",
              mcq(
                ["excavation", "plastering, painting and fitting doors", "mixing concrete", "laying hardcore"],
                1,
              ),
              "plastering, painting and fitting doors",
              [
                "Finishing makes the building complete and attractive.",
                "Recall the final stage.",
              ],
            ),
            q1(
              "pts6a-cb-09",
              "foundation",
              "Which site is best for building a house?",
              mcq(
                [
                  "a steep, rocky slope",
                  "a flat, dry area with firm ground",
                  "a waterlogged swamp",
                  "under a big tree with roots",
                ],
                1,
              ),
              "a flat, dry area with firm ground",
              [
                "Firm, dry, level ground gives a stable base.",
                "Choose the suitable site.",
              ],
            ),
            q1(
              "pts6a-cb-10",
              "foundation",
              "Openings in walls during construction are left for —",
              mcq(["windows only", "doors and windows", "the chimney only", "storage"], 1),
              "doors and windows",
              [
                "Openings are planned for doors and windows.",
                "Recall what openings are for.",
              ],
            ),
            q1(
              "pts6a-cb-11",
              "standard",
              "List the stages of building a simple house in the correct order.",
              text(
                "site selection, foundation, damp-proof course, walls, openings, roof, finishing",
                "site, foundation, DPC, walls, roof, finishing",
              ),
              "Site, foundation, DPC, walls, openings/roof, finishing",
              [
                "Order matters — each stage depends on the previous one.",
                "List all stages in order.",
              ],
            ),
            q1(
              "pts6a-cb-12",
              "standard",
              "Explain why a foundation must be deep enough to reach firm soil.",
              text(
                "firm soil carries the load without sinking; weak topsoil would let the building settle or crack",
                "so the building sits on firm ground that will not sink",
              ),
              "So the building rests on firm soil that will not sink",
              [
                "Weak soil compresses under load.",
                "Reason about soil strength.",
              ],
            ),
            q1(
              "pts6a-cb-13",
              "standard",
              "Cement is mixed with sand and water to make —",
              mcq(
                ["mortar for plastering only", "concrete for foundations and floors", "paint", "timber"],
                1,
              ),
              "concrete for foundations and floors",
              [
                "Cement, sand and water (with hardcore) make concrete.",
                "Match mixture to product.",
              ],
            ),
            q1(
              "pts6a-cb-14",
              "standard",
              "Why is a damp-proof course important in a house built on clay soil?",
              text(
                "clay soil holds water which rises into walls causing damp; the DPC blocks this moisture",
                "clay holds water and the DPC stops it rising into the walls",
              ),
              "It stops ground moisture from clay rising into the walls",
              [
                "Clay soils are damp and need a barrier.",
                "Link soil type to DPC need.",
              ],
            ),
            q1(
              "pts6a-cb-15",
              "standard",
              "State two safety rules a worker should follow on a construction site.",
              text(
                "wear protective gear like boots and helmet; keep the site clear and away from children; handle cement carefully",
                "wear PPE and keep the site safe and clear",
              ),
              "Wear protective gear and keep the site clear",
              [
                "Give any two correct safety rules.",
                "Recall site safety.",
              ],
            ),
            q1(
              "pts6a-cb-16",
              "standard",
              "Why should walls be built plumb (vertical) and level?",
              text(
                "so the building is stable, doors and windows fit properly, and the roof sits evenly",
                "for stability and so everything fits and looks right",
              ),
              "For stability and proper fitting of doors, windows and roof",
              [
                "Crooked walls weaken the building and spoil fittings.",
                "Explain the reason for plumb walls.",
              ],
            ),
            q1(
              "pts6a-cb-17",
              "standard",
              "Study the table. Which material is used for the roof covering?",
              mcq(["Bricks", "Iron sheets (mabati)", "Cement", "Nails"], 1),
              "Iron sheets (mabati)",
              [
                "Mabati iron sheets cover the roof.",
                "Read the materials table.",
              ],
              materialsTable,
            ),
            q1(
              "pts6a-cb-18",
              "advanced",
              "A builder skips the DPC to save money. Predict two problems the house may have later.",
              text(
                "damp patches rising up the walls and mould growing on the walls",
                "damp walls and mould",
              ),
              "Damp walls and mould growth",
              [
                "Ground moisture rises into walls without a barrier.",
                "Predict consequences of skipping the DPC.",
              ],
            ),
            q1(
              "pts6a-cb-19",
              "standard",
              "Why is it dangerous for children to play on a construction site?",
              text(
                "there are loose stones, nails, deep holes and unstable structures that can cause injury",
                "hazards like holes, loose materials and unstable walls can injure them",
              ),
              "Loose materials, holes and unstable structures can injure them",
              [
                "Construction sites have many physical hazards.",
                "Give correct hazards.",
              ],
            ),
            q1(
              "pts6a-cb-20",
              "standard",
              "Compare stones and bricks as building materials. Give one advantage of each.",
              text(
                "stones are strong and cheap for foundations; bricks are uniform and easy to lay for neat walls",
                "stones are strong for foundations; bricks are uniform for walls",
              ),
              "Stones are strong for foundations; bricks are uniform for walls",
              [
                "Compare strength, cost and ease of use.",
                "Give one correct advantage for each.",
              ],
            ),
            bq({
              key: "pts6a-cb-21",
              difficulty: "standard",
              prompt:
                "A school is building a new classroom block. Name three building materials needed and state what each is used for.",
              answer: text(
                "cement and sand — concrete for foundation; bricks/blocks — walls; timber — roof frame; iron sheets — roof covering; nails — joining",
                "any three materials with correct uses",
              ),
              finalAnswer: "Any three materials with correct uses",
              steps: [
                [
                  "Name three building materials",
                  "Cement, sand, bricks, timber, iron sheets, stones, nails.",
                  "M1",
                ],
                [
                  "State a correct use for each",
                  "Foundation, walls, roof frame or covering, joining.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for three materials and 1 mark for correct uses.",
              ],
            }),
            q1(
              "pts6a-cb-22",
              "advanced",
              "A house built without a proper foundation develops cracks within a year. Explain the likely cause and what should have been done differently.",
              text(
                "the foundation was too weak or narrow to spread the load, so the soil compressed; a wider, deeper concrete foundation on firm soil was needed",
                "weak foundation let the building settle; needed a wider deep foundation on firm soil",
              ),
              "A weak foundation let the load sink; a wider, deeper foundation on firm soil was needed",
              [
                "Link cracks to foundation failure.",
                "State the correct foundation design.",
              ],
            ),
            q1(
              "pts6a-cb-23",
              "advanced",
              "A builder wants to construct a strong foundation for a house on sandy soil that washes away in heavy rain. Suggest two design features to make the foundation safe.",
              text(
                "make the foundation wider and deeper to reach firm soil, and use strong concrete with hardcore; drainage should keep water away from the foundation",
                "wider deeper foundation on firm soil with strong concrete and good drainage",
              ),
              "A wider, deeper foundation on firm soil with strong concrete and drainage",
              [
                "Reach stable soil below the washed layer.",
                "Add drainage to protect the foundation from water.",
              ],
            ),
            q1(
              "pts6a-cb-24",
              "advanced",
              "Compare building a house from stones and building one from bricks. Which is more suitable for a family with limited money, and why? Justify your answer.",
              text(
                "stones are usually cheaper and strong for foundations but harder to build neatly; bricks cost more but give neater walls — choice depends on budget and skill",
                "stones are cheaper and strong but harder to use; bricks are neater but cost more",
              ),
              "Stones are cheaper and strong; bricks give neater walls at higher cost",
              [
                "Weigh cost against ease and finish.",
                "Give a justified choice.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "electronics-intro",
          title: "Introduction to electronics",
          summary:
            "Identify the parts of a simple circuit and explain conductors, insulators and circuit safety.",
          lesson: {
            objectives: [
              "Name the parts of a simple electric circuit",
              "Distinguish conductors from insulators",
              "Explain open and closed circuits",
              "State basic electrical safety rules",
            ],
            explanation: [
              "Electronics is the study of using electricity to do useful work — lighting lamps, ringing buzzers, moving motors and running machines. A simple circuit needs four parts: an energy source such as a battery or cell, wires that carry the current, a component that uses the energy such as a bulb, buzzer or motor, and a switch to control the circuit.",
              "For current to flow, the circuit must be closed — a complete loop from the battery, through the wires and component, and back to the battery. An open circuit has a gap (like a switch that is off) and current cannot flow, so the bulb stays off. A closed circuit has no gaps and current flows.",
              "Some materials let electricity pass easily — conductors such as copper wire, iron and aluminium. Others block electricity — insulators such as rubber, plastic, glass and dry wood. That is why wires are copper inside with plastic or rubber covering: the copper carries current safely while the plastic protects us.",
              "Electrical safety is vital. Never touch bare wires or sockets with wet hands; keep electrical appliances away from water; switch off appliances before cleaning or repairing them; never overload sockets; and tell an adult about damaged wires. Batteries have a positive (+) and negative (−) end — connect them correctly or the circuit will not work properly.",
            ],
            keyFacts: [
              {
                title: "Circuit parts",
                statement: "Battery, wires, component (bulb/buzzer/motor), switch.",
              },
              {
                title: "Closed vs open",
                statement:
                  "Current flows only in a closed circuit; an open circuit has a gap.",
              },
              {
                title: "Conductors",
                statement:
                  "Materials that carry current: copper, iron, aluminium.",
              },
              {
                title: "Insulators",
                statement:
                  "Materials that block current: rubber, plastic, glass, dry wood.",
              },
              {
                title: "Safety",
                statement:
                  "Keep electricity away from water; never touch bare wires; switch off before repairs.",
              },
            ],
            workedExample: {
              problem:
                "Wanjiru connects a battery, wires and a bulb but the bulb does not light. The switch is off. What should she check first?",
              steps: [
                "An off switch leaves an open circuit — no current flows.",
                "Switch it on to close the circuit; also check wire connections and battery polarity.",
              ],
              answer: "Switch the circuit on so it is closed",
            },
            commonMistakes: [
              "Thinking electricity flows even with a gap in the circuit",
              "Connecting batteries the wrong way round",
              "Touching electrical parts with wet hands",
            ],
            realLifeLink:
              "Every torch, phone charger, radio and electric iron at home works on these simple circuit principles.",
            diagrams: [circuitDiagram, circuitTable, conductorTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Electric circuit",
              statement:
                "A closed loop of battery, wires and components that lets current flow.",
            },
            {
              kind: "definition",
              title: "Conductor",
              statement:
                "A material that allows electric current to pass through it.",
            },
            {
              kind: "definition",
              title: "Insulator",
              statement:
                "A material that does not allow current to pass through it.",
              },
          ],
          questions: [
            q1(
              "pts6a-el-01",
              "foundation",
              "What supplies energy in a simple electric circuit?",
              mcq(["A bulb", "A battery or cell", "A switch", "A wire"], 1),
              "A battery or cell",
              [
                "The battery or cell pushes the current around the circuit.",
                "Identify the energy source.",
              ],
              circuitTable,
            ),
            q1(
              "pts6a-el-02",
              "foundation",
              "Which part of the circuit lights up when current flows?",
              mcq(["The battery", "The bulb", "The wire", "The switch"], 1),
              "The bulb",
              [
                "The bulb converts electrical energy to light.",
                "Match component to function.",
              ],
            ),
            q1(
              "pts6a-el-03",
              "foundation",
              "Wires in a circuit are used to —",
              mcq(
                ["block the current",
                  "carry the current between parts",
                  "store the energy",
                  "make light"],
                1,
              ),
              "carry the current between parts",
              [
                "Wires form the path for current.",
                "Recall the wire's role.",
              ],
            ),
            q1(
              "pts6a-el-04",
              "foundation",
              "A switch in a circuit is used to —",
              mcq(
                ["store electricity",
                  "open or close the circuit",
                  "measure voltage",
                  "make the bulb brighter"],
                1,
              ),
              "open or close the circuit",
              [
                "A switch completes or breaks the circuit on purpose.",
                "Recall the switch's function.",
              ],
            ),
            q1(
              "pts6a-el-05",
              "foundation",
              "Current flows in a circuit only when it is —",
              mcq(["open", "closed", "broken", "empty"], 1),
              "closed",
              [
                "A closed circuit has no gaps so current flows.",
                "Recall closed vs open.",
              ],
            ),
            q1(
              "pts6a-el-06",
              "foundation",
              "Which material is a good conductor of electricity?",
              mcq(["Rubber", "Copper", "Plastic", "Dry wood"], 1),
              "Copper",
              [
                "Copper lets current pass easily — it is a conductor.",
                "Identify the conductor.",
              ],
              conductorTable,
            ),
            q1(
              "pts6a-el-07",
              "foundation",
              "Which material is an insulator?",
              mcq(["Iron", "Aluminium", "Rubber", "Copper"], 2),
              "Rubber",
              [
                "Rubber blocks current — it is an insulator used on wire covers.",
                "Identify the insulator.",
              ],
            ),
            q1(
              "pts6a-el-08",
              "foundation",
              "A torch that is switched on has a —",
              mcq(["open circuit", "closed circuit", "broken wire", "no battery"], 1),
              "closed circuit",
              [
                "Switched on means the circuit is complete.",
                "Match switch state to circuit.",
              ],
            ),
            q1(
              "pts6a-el-09",
              "foundation",
              "Why are electrical wires covered with plastic or rubber?",
              mcq(
                [
                  "to make them colourful",
                  "to insulate and protect us from the current",
                  "to make them heavier",
                  "to make them stretch more"],
                1,
              ),
              "to insulate and protect us from the current",
              [
                "The plastic cover is an insulator for safety.",
                "Reason about wire covering.",
              ],
            ),
            q1(
              "pts6a-el-10",
              "foundation",
              "A buzzer in a circuit is used to make —",
              mcq(["light", "sound", "heat", "movement"], 1),
              "sound",
              [
                "A buzzer converts electrical energy to sound.",
                "Match component to output.",
              ],
            ),
            q1(
              "pts6a-el-11",
              "standard",
              "Draw or describe a simple circuit with a battery, wires, bulb and switch, showing how current flows.",
              text(
                "battery connects by wires to a bulb and switch forming a complete loop; closing the switch lets current flow through the bulb",
                "battery — wires — bulb — switch in a closed loop",
              ),
              "Battery, wires, bulb and switch forming a closed loop",
              [
                "Describe the loop and the switch's role.",
                "Name all parts and their arrangement.",
              ],
            ),
            q1(
              "pts6a-el-12",
              "standard",
              "Explain why a bulb does not light when the switch is open.",
              text(
                "an open switch leaves a gap in the circuit so current cannot flow and reach the bulb",
                "the gap means no complete path for current",
              ),
              "The open switch leaves a gap so current cannot flow",
              [
                "Current needs a complete path.",
                "Explain open circuit behaviour.",
              ],
            ),
            q1(
              "pts6a-el-13",
              "standard",
              "Classify these as conductors or insulators: copper, rubber, iron, plastic.",
              text(
                "conductors: copper and iron; insulators: rubber and plastic",
                "copper, iron conduct; rubber, plastic insulate",
              ),
              "Copper and iron conduct; rubber and plastic insulate",
              [
                "Metals conduct; rubber and plastic block.",
                "Sort each material correctly.",
              ],
            ),
            q1(
              "pts6a-el-14",
              "standard",
              "Why is it dangerous to use electrical appliances near water?",
              text(
                "water conducts electricity, so a fault could send current through a person's body causing shock",
                "water conducts electricity and can cause electric shock",
              ),
              "Water conducts electricity and can cause shock",
              [
                "Water is a conductor — danger of shock.",
                "Explain the hazard.",
              ],
            ),
            q1(
              "pts6a-el-15",
              "standard",
              "What should you do before repairing an electric appliance?",
              text(
                "switch it off and unplug it, and ask an adult to help",
                "switch off and unplug it first",
              ),
              "Switch it off and unplug it first",
              [
                "Live circuits can shock you during repair.",
                "Recall safe repair practice.",
              ],
            ),
            q1(
              "pts6a-el-16",
              "standard",
              "A battery has a '+' and a '−' end. What happens if it is connected the wrong way round in a simple circuit?",
              text(
                "the circuit may not work properly or the component may be damaged — always match + to + and − to −",
                "it may not work or may damage the component; connect correctly",
              ),
              "It may not work or damage the component",
              [
                "Polarity matters in DC circuits.",
                "Reason about wrong connection.",
              ],
            ),
            q1(
              "pts6a-el-17",
              "standard",
              "Study the table. Which material would be best for the outside covering of a wire?",
              mcq(
                ["Copper", "Iron", "Rubber", "Aluminium"],
                2,
              ),
              "Rubber",
              [
                "Wire covering must be an insulator — rubber or plastic.",
                "Read the conductor table.",
              ],
              conductorTable,
            ),
            q1(
              "pts6a-el-18",
              "standard",
              "State two electrical safety rules for using appliances at home.",
              text(
                "keep appliances away from water and never touch them with wet hands; switch off before cleaning",
                "keep away from water; switch off before cleaning or repairs",
              ),
              "Keep away from water and switch off before cleaning",
              [
                "Give any two correct safety rules.",
                "Recall home electrical safety.",
              ],
            ),
            q1(
              "pts6a-el-19",
              "advanced",
              "A student wants to test which of three objects conducts electricity. Describe how she could use a simple circuit to test them.",
              text(
                "put each object in place of a wire in the circuit; if the bulb lights, the object is a conductor",
                "replace a wire with the object — bulb lights means conductor",
              ),
              "Replace a wire with the object; a lit bulb means conductor",
              [
                "The bulb shows whether current flows through the object.",
                "Describe the testing method.",
              ],
            ),
            q1(
              "pts6a-el-20",
              "standard",
              "Why do we say electricity 'flows' in a circuit?",
              text(
                "the current moves around the closed loop like water in a pipe, delivering energy to each component",
                "current moves around the closed loop delivering energy",
              ),
              "Current moves around the closed loop delivering energy",
              [
                "Flow describes the continuous movement of charge.",
                "Explain the flow model.",
              ],
            ),
            bq({
              key: "pts6a-el-21",
              difficulty: "standard",
              prompt:
                "Name the four parts of a simple circuit and state the job of each.",
              answer: text(
                "battery — supplies energy; wires — carry current; bulb/buzzer/motor — uses energy; switch — opens or closes circuit",
                "battery, wires, component, switch with roles",
              ),
              finalAnswer: "Battery, wires, component and switch",
              steps: [
                [
                  "Name the four parts",
                  "Battery, wires, component (bulb etc.), switch.",
                  "M1",
                ],
                [
                  "State each part's job",
                  "Energy source, path, energy user, control.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for four parts and 1 mark for correct roles.",
              ],
            }),
            q1(
              "pts6a-el-22",
              "advanced",
              "A simple torch has a switch, two batteries, a bulb and wires. The bulb is very dim. Suggest two possible causes and how to fix each.",
              text(
                "batteries may be weak or low — replace them; or a loose wire connection — tighten the contacts",
                "weak batteries or loose wire connections",
              ),
              "Weak batteries or loose connections",
              [
                "Dim light suggests low energy or poor contact.",
                "Give two plausible causes with fixes.",
              ],
            ),
            q1(
              "pts6a-el-23",
              "advanced",
              "Explain why a metal spoon must not be used to fish a fallen plug out of a socket, using what you know about conductors.",
              text(
                "metal is a conductor; touching live parts with metal can send current through the body causing serious shock — use a wooden or plastic stick instead",
                "metal conducts and can shock you; use a wooden stick",
              ),
              "Metal conducts electricity and can cause shock; use wood or plastic",
              [
                "Apply conductor knowledge to the hazard.",
                "Suggest a safe alternative.",
              ],
            ),
            q1(
              "pts6a-el-24",
              "advanced",
              "In a circuit, a bulb and a buzzer are connected one after another in a single path. When the switch is closed both work. If the buzzer is removed and the wires joined directly, what happens to the bulb? Explain your reasoning about the closed circuit.",
              text(
                "the bulb still lights — joining the wires keeps the circuit closed, so current keeps flowing through the bulb",
                "the bulb still works because the circuit remains closed",
              ),
              "The bulb still lights because the circuit stays closed",
              [
                "A continuous closed loop is all that is needed.",
                "Reason about circuit completeness.",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
