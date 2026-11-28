import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 9 Pre-Technical Studies (Junior School).
 * Strands: Simple Machines; Graphic Communication. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const machineTable = table(
  ["Simple machine", "How it works", "Example in daily life"],
  [
    [
      "Lever",
      "A rigid bar pivots on a fulcrum to lift loads",
      "Seesaw, bottle opener, wheelbarrow",
    ],
    [
      "Pulley",
      "A wheel with a rope or belt changes the direction of force",
      "Flag pole, well pulley, elevator",
    ],
    [
      "Inclined plane",
      "A sloping surface reduces the force needed to raise a load",
      "Ramp, stairs, screw thread",
    ],
    [
      "Wheel and axle",
      "A wheel rotates on an axle to move loads",
      "Wheelbarrow wheel, steering wheel, door handle",
    ],
    [
      "Wedge",
      "A tapered object splits or holds materials apart",
      "Knife, axe, doorstop",
    ],
    [
      "Screw",
      "An inclined plane wrapped around a cylinder",
      "Screws, bolts, jar lids, drill bits",
    ],
  ],
  "The six simple machines",
);

const leverTable = table(
  ["Class", "Fulcrum position", "Examples", "Mechanical advantage"],
  [
    [
      "First class",
      "Between effort and load",
      "Seesaw, scissors, pliers",
      "Can be >1, =1 or <1",
    ],
    [
      "Second class",
      "Load between effort and fulcrum",
      "Wheelbarrow, nutcracker",
      "Always >1",
    ],
    [
      "Third class",
      "Effort between fulcrum and load",
      "Tweezers, fishing rod, tongs",
      "Always <1",
    ],
  ],
  "Classes of levers",
);

const drawingTypesTable = table(
  ["Type", "Shows", "Used for"],
  [
    [
      "Freehand sketch",
      "Rough idea of an object",
      "Quick ideas, brainstorming",
    ],
    [
      "Pictorial drawing",
      "3D appearance of an object",
      "Showing what a product looks like",
    ],
    [
      "Orthographic drawing",
      "Front, side and top views",
      "Technical detail for making products",
    ],
    [
      "Isometric drawing",
      "3D view on one plane",
      "Showing overall shape clearly",
    ],
    ["Block diagram", "Flow of a system", "Explaining processes and circuits"],
  ],
  "Types of technical drawings",
);

const drawingFlow = flow(
  "Steps for making a technical drawing",
  [
    ["Visualise", "Picture the object clearly in your mind."],
    ["Sketch freehand", "Draw a rough sketch to capture the idea."],
    ["Choose projection", "Decide on orthographic or isometric views."],
    ["Draw views", "Draw front, side and top views to scale."],
    ["Add dimensions", "Mark all measurements and notes."],
  ],
  { caption: "Good drawings communicate ideas clearly to others." },
);

/* ------------------------------------------------------------------ */
/* Strand: Simple Machines                                              */
/* ------------------------------------------------------------------ */

export const simpleMachines9: StrandSeed = {
  slug: "simple-machines",
  title: "Simple Machines",
  subStrands: [
    {
      slug: "types-and-uses-of-simple-machines",
      title: "Types and Uses of Simple Machines",
      description:
        "Identify the six simple machines and explain how they make work easier.",
      concepts: [
        makeConcept({
          slug: "six-simple-machines",
          title: "The six simple machines",
          summary:
            "Describe levers, pulleys, inclined planes, wheel and axle, wedges and screws.",
          lesson: {
            objectives: [
              "Define a simple machine",
              "Name and describe the six simple machines",
              "Give examples of each in daily life",
            ],
            explanation: [
              "A simple machine is a device that makes work easier by changing the direction, magnitude or speed of a force. There are six basic simple machines: lever, pulley, inclined plane, wheel and axle, wedge and screw.",
              "A lever is a rigid bar that pivots on a fulcrum — a seesaw, bottle opener or wheelbarrow. A pulley is a wheel with a rope or belt — used in flag poles, wells and elevators. An inclined plane is a sloping surface — ramps, stairs and screw threads.",
              "A wheel and axle is a wheel rotating on an axle — wheelbarrow wheels, steering wheels, door handles. A wedge is a tapered object that splits or holds materials — knives, axes, doorstops. A screw is an inclined plane wrapped around a cylinder — screws, bolts, jar lids.",
              "Simple machines are often combined in complex machines. A car uses levers (pedals), wheel and axle (wheels), screws (fasteners) and inclined planes (ramps). Understanding simple machines helps explain how tools and machines work.",
            ],
            keyFacts: [
              {
                title: "Simple machine",
                statement: "A device that makes work easier by changing force.",
              },
              { title: "Lever", statement: "Rigid bar pivoting on a fulcrum." },
              {
                title: "Pulley",
                statement: "Wheel with rope changing force direction.",
              },
              {
                title: "Inclined plane",
                statement: "Sloping surface reducing force needed.",
              },
              {
                title: "Screw",
                statement: "Inclined plane wrapped around a cylinder.",
              },
            ],
            workedExample: {
              problem:
                "A worker uses a ramp to load a heavy box onto a truck. Which simple machine is this and why does it help?",
              steps: [
                "A ramp is an inclined plane.",
                "It reduces the force needed to lift the box compared to lifting vertically.",
              ],
              answer:
                "Inclined plane — reduces the force needed to raise the load",
            },
            commonMistakes: [
              "Thinking a screw is only for fastening — it is also an inclined plane",
              "Confusing a wedge with a lever — a wedge splits, a lever pivots",
              "Believing simple machines eliminate work — they make work easier but do not remove it",
            ],
            realLifeLink:
              "Kenyan construction sites use ramps for loading, wheelbarrows for carrying, and screwdrivers and drills for assembly — all simple machines.",
            diagrams: [machineTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Simple machine",
              statement: "A device that makes work easier by changing force.",
            },
            {
              kind: "property",
              title: "Six types",
              statement:
                "Lever, pulley, inclined plane, wheel and axle, wedge and screw.",
            },
            {
              kind: "principle",
              title: "Force transformation",
              statement:
                "Simple machines change direction, magnitude or speed of force.",
            },
          ],
          questions: [
            vq({
              key: "pts9-mach-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Simple machine", "Example"],
                [
                  ["Lever", "Seesaw"],
                  ["Pulley", "Flag pole"],
                  ["Inclined plane", "?"],
                ],
              ),
              answer: mcq(
                ["Screwdriver", "Ramp or stairs", "Knife", "Wheelbarrow"],
                1,
              ),
              finalAnswer: "Ramp or stairs",
              steps: [
                s(
                  "Inclined planes include ramps and stairs",
                  "Recall examples.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts9-mach-2",
              difficulty: "foundation",
              prompt: "How many simple machines are there?",
              answer: mcq(["Four", "Five", "Six", "Seven"], 2),
              finalAnswer: "Six",
              steps: [
                s("There are six simple machines", "Recall the count.", "B1"),
              ],
            }),
            vq({
              key: "pts9-mach-3",
              difficulty: "standard",
              prompt:
                "A bottle opener is an example of which simple machine? Explain why.",
              answer: text(
                "a lever — it pivots on a fulcrum to lift the bottle cap",
                "lever; pivots on fulcrum to lift cap",
              ),
              finalAnswer: "Lever — it pivots on a fulcrum to lift the cap",
              steps: [
                s("Identify the machine", "Lever.", "M1"),
                s("Explain why", "Pivots on fulcrum to lift.", "A1"),
              ],
            }),
            vq({
              key: "pts9-mach-4",
              difficulty: "standard",
              prompt: "State two examples of the wheel and axle in daily life.",
              answer: text(
                "wheelbarrow wheel and steering wheel; also door handle",
                "wheelbarrow, steering wheel, door handle",
              ),
              finalAnswer: "Wheelbarrow wheel, steering wheel and door handle",
              steps: [
                s("Name one example", "Wheelbarrow.", "B1"),
                s("Name another", "Steering wheel or door handle.", "B1"),
              ],
            }),
            vq({
              key: "pts9-mach-5",
              difficulty: "advanced",
              prompt:
                "Explain why a screw is considered both a fastening device and a simple machine.",
              answer: text(
                "a screw fastens parts together and is also an inclined plane wrapped around a cylinder, which helps drive or lift loads",
                "fastener and inclined plane wrapped around cylinder",
              ),
              finalAnswer:
                "A screw fastens parts and is an inclined plane wrapped around a cylinder",
              steps: [
                s("State fastening role", "Holds parts together.", "M1"),
                s(
                  "State machine role",
                  "Inclined plane for lifting/driving.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "levers-and-their-classes",
          title: "Levers and their classes",
          summary:
            "Describe the three classes of levers and their mechanical advantages.",
          lesson: {
            objectives: [
              "Define lever, effort, load and fulcrum",
              "Describe first, second and third class levers",
              "Explain mechanical advantage",
            ],
            explanation: [
              "A lever consists of a rigid bar, a fulcrum (pivot point), an effort (force applied) and a load (object moved). Levers are classified by the position of the fulcrum relative to the effort and load.",
              "In a first-class lever, the fulcrum is between the effort and the load — like a seesaw or scissors. In a second-class lever, the load is between the effort and the fulcrum — like a wheelbarrow or nutcracker. In a third-class lever, the effort is between the fulcrum and the load — like tweezers or a fishing rod.",
              "Mechanical advantage (MA) is how much a machine multiplies force. First-class levers can have MA greater than, equal to or less than 1 depending on distances. Second-class levers always have MA greater than 1 (force is multiplied). Third-class levers always have MA less than 1 (force is reduced but speed/distance increased).",
              "The position of the fulcrum determines how a lever works. Moving the fulcrum closer to the load makes lifting easier but requires moving the effort through a greater distance. Understanding lever classes helps design tools and machines.",
            ],
            keyFacts: [
              {
                title: "Lever parts",
                statement: "Bar, fulcrum, effort and load.",
              },
              {
                title: "First class",
                statement:
                  "Fulcrum between effort and load; e.g. seesaw, scissors.",
              },
              {
                title: "Second class",
                statement:
                  "Load between effort and fulcrum; MA always >1; e.g. wheelbarrow.",
              },
              {
                title: "Third class",
                statement:
                  "Effort between fulcrum and load; MA always <1; e.g. tweezers.",
              },
            ],
            workedExample: {
              problem:
                "A wheelbarrow lifts a 100 N load with an effort of 50 N. Is its mechanical advantage greater or less than 1?",
              steps: [
                "Wheelbarrow is a second-class lever.",
                "Second-class levers always have MA > 1.",
              ],
              answer: "Greater than 1 (MA = 2)",
            },
            commonMistakes: [
              "Confusing lever classes — check where the fulcrum is relative to effort and load",
              "Thinking all levers multiply force — third-class levers reduce force",
              "Forgetting that MA depends on distances, not just class",
            ],
            realLifeLink:
              "Kenyan farmers use wheelbarrows (second-class) to carry heavy loads and bottle openers (first-class) to open bottles — both levers in action.",
            diagrams: [leverTable, machineTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Lever",
              statement: "A rigid bar that pivots on a fulcrum to move a load.",
            },
            {
              kind: "definition",
              title: "Mechanical advantage",
              statement:
                "The ratio of load to effort — how much force is multiplied.",
            },
            {
              kind: "property",
              title: "Lever classes",
              statement:
                "First, second and third class determined by fulcrum position.",
            },
          ],
          questions: [
            vq({
              key: "pts9-lever-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Class", "Example"],
                [
                  ["First", "Seesaw"],
                  ["Second", "Wheelbarrow"],
                  ["Third", "?"],
                ],
              ),
              answer: mcq(
                ["Scissors", "Tweezers", "Nutcracker", "Bottle opener"],
                1,
              ),
              finalAnswer: "Tweezers",
              steps: [
                s(
                  "Tweezers are third-class levers",
                  "Recall lever classes.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts9-lever-2",
              difficulty: "foundation",
              prompt:
                "In a wheelbarrow, where is the fulcrum relative to the effort and load?",
              answer: mcq(
                [
                  "Between effort and load",
                  "At one end with load between effort and fulcrum",
                  "At one end with effort between fulcrum and load",
                  "There is no fulcrum",
                ],
                1,
              ),
              finalAnswer: "Load is between effort and fulcrum (second class)",
              steps: [
                s(
                  "Wheelbarrow is second-class: load between effort and fulcrum",
                  "Identify the class.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts9-lever-3",
              difficulty: "standard",
              prompt: "A lever has MA = 3. Explain what this means.",
              answer: text(
                "the effort needed is one-third of the load; the machine multiplies force by 3",
                "force is multiplied by 3",
              ),
              finalAnswer: "The machine multiplies the effort force by 3",
              steps: [
                s("Define MA", "Ratio of load to effort.", "M1"),
                s("Interpret MA=3", "Force multiplied by 3.", "A1"),
              ],
            }),
            vq({
              key: "pts9-lever-4",
              difficulty: "standard",
              prompt: "Classify scissors as a lever and state its class.",
              answer: text(
                "first-class lever — the fulcrum (pivot screw) is between the effort (handles) and the load (material being cut)",
                "first class; fulcrum between effort and load",
              ),
              finalAnswer: "First-class lever; fulcrum between effort and load",
              steps: [
                s("Identify class", "First class.", "M1"),
                s("Explain fulcrum position", "Between effort and load.", "A1"),
              ],
            }),
            vq({
              key: "pts9-lever-5",
              difficulty: "advanced",
              prompt:
                "A third-class lever has MA < 1. Why would anyone use it? Give an example.",
              answer: text(
                "third-class levers reduce force but increase speed and distance; useful when speed matters more than force, like a fishing rod or tweezers",
                "increases speed/distance though reduces force; e.g. fishing rod",
              ),
              finalAnswer:
                "Third-class levers trade force for speed/distance; useful when speed is needed",
              steps: [
                s(
                  "Explain the trade-off",
                  "Less force, more speed/distance.",
                  "M1",
                ),
                s("Give an example", "Fishing rod or tweezers.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Strand: Graphic Communication                                         */
/* ------------------------------------------------------------------ */

export const graphicCommunication9: StrandSeed = {
  slug: "graphic-communication",
  title: "Graphic Communication",
  subStrands: [
    {
      slug: "technical-drawings",
      title: "Technical Drawings",
      description:
        "Describe types of technical drawings used to communicate product ideas.",
      concepts: [
        makeConcept({
          slug: "types-of-technical-drawings",
          title: "Types of technical drawings",
          summary:
            "Describe freehand sketches, pictorial, orthographic and isometric drawings.",
          lesson: {
            objectives: [
              "Define graphic communication",
              "Describe types of technical drawings",
              "Explain when to use each type",
            ],
            explanation: [
              "Graphic communication uses drawings to convey ideas, instructions and information. In technical fields, drawings must be clear, accurate and to scale so that others can understand and reproduce the product.",
              "A freehand sketch is a rough, quick drawing that captures an idea. A pictorial drawing shows the object in 3D as it appears. An orthographic drawing shows front, side and top views separately — used for detailed manufacturing. An isometric drawing shows a 3D view on one plane.",
              "Block diagrams show the flow of a system or process, like steps in a production line or an electrical circuit. They use simple shapes and arrows to show relationships.",
              "Different drawings serve different purposes: sketches for brainstorming, pictorial for presentations, orthographic for manufacturing, isometric for overall understanding, and block diagrams for processes. Good drawings include dimensions, labels and notes.",
            ],
            keyFacts: [
              {
                title: "Freehand sketch",
                statement: "Rough quick drawing of an idea.",
              },
              {
                title: "Orthographic drawing",
                statement: "Front, side and top views; used for manufacturing.",
              },
              {
                title: "Isometric drawing",
                statement: "3D view on one plane.",
              },
              {
                title: "Block diagram",
                statement: "Shows flow of a system or process.",
              },
            ],
            workedExample: {
              problem:
                "A carpenter wants to make a table. Which drawing type would be most useful for showing exact dimensions to another carpenter?",
              steps: [
                "Orthographic drawings show exact front, side and top views with dimensions.",
                "This allows another person to reproduce the table accurately.",
              ],
              answer: "Orthographic drawing",
            },
            commonMistakes: [
              "Thinking a sketch is enough for manufacturing — production needs dimensioned drawings",
              "Confusing pictorial and orthographic — pictorial is 3D, orthographic shows separate views",
              "Forgetting to add dimensions and notes",
            ],
            realLifeLink:
              "Kenyan architects and engineers use orthographic and isometric drawings to design buildings and machines.",
            diagrams: [drawingTypesTable, drawingFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Graphic communication",
              statement: "Using drawings to convey ideas and instructions.",
            },
            {
              kind: "property",
              title: "Drawing types",
              statement:
                "Sketch, pictorial, orthographic, isometric and block diagrams serve different purposes.",
            },
            {
              kind: "principle",
              title: "Clarity",
              statement:
                "Good drawings are clear, accurate, scaled and dimensioned.",
            },
          ],
          questions: [
            vq({
              key: "pts9-gc-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Drawing type", "Purpose"],
                [
                  ["Freehand sketch", "Quick ideas"],
                  ["Orthographic", "Manufacturing detail"],
                  ["Block diagram", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Showing 3D appearance",
                  "Showing flow of a system",
                  "Measuring length",
                  "Drawing animals",
                ],
                1,
              ),
              finalAnswer: "Showing flow of a system",
              steps: [
                s(
                  "Block diagrams show process flow",
                  "Recall drawing types.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts9-gc-2",
              difficulty: "foundation",
              prompt:
                "Which drawing shows front, side and top views separately?",
              answer: mcq(
                [
                  "Freehand sketch",
                  "Pictorial drawing",
                  "Orthographic drawing",
                  "Block diagram",
                ],
                2,
              ),
              finalAnswer: "Orthographic drawing",
              steps: [
                s(
                  "Orthographic shows separate views",
                  "Recall drawing types.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts9-gc-3",
              difficulty: "standard",
              prompt:
                "Explain the difference between a pictorial and an orthographic drawing.",
              answer: text(
                "pictorial shows the object in 3D as it appears; orthographic shows front, side and top views separately for manufacturing",
                "pictorial is 3D; orthographic shows separate views",
              ),
              finalAnswer:
                "Pictorial shows 3D appearance; orthographic shows separate views for manufacturing",
              steps: [
                s("Describe pictorial", "3D appearance.", "M1"),
                s("Describe orthographic", "Separate views for detail.", "A1"),
              ],
            }),
            vq({
              key: "pts9-gc-4",
              difficulty: "standard",
              prompt: "State two things a good technical drawing must include.",
              answer: text(
                "accurate dimensions and labels/notes; also correct scale and clear views",
                "dimensions, labels, scale, clear views",
              ),
              finalAnswer: "Dimensions, labels, correct scale and clear views",
              steps: [
                s("Name one requirement", "Dimensions or labels.", "B1"),
                s("Name another", "Scale or clear views.", "B1"),
              ],
            }),
            vq({
              key: "pts9-gc-5",
              difficulty: "advanced",
              prompt:
                "An engineer needs to explain how a water pump system works to a technician. Which drawing type is most suitable and why?",
              answer: text(
                "a block diagram — it shows the flow of components and processes clearly without unnecessary detail",
                "block diagram; shows system flow clearly",
              ),
              finalAnswer:
                "Block diagram — it shows the flow of the system clearly",
              steps: [
                s("Identify the need", "Show process flow.", "M1"),
                s(
                  "Choose and justify",
                  "Block diagram shows flow clearly.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "making-technical-drawings",
          title: "Making technical drawings",
          summary:
            "Describe the steps for creating accurate technical drawings.",
          lesson: {
            objectives: [
              "List steps for making a technical drawing",
              "Explain the role of measuring tools",
              "Describe how to add dimensions and notes",
            ],
            explanation: [
              "Making a technical drawing starts with visualising the object clearly. A freehand sketch captures the basic idea, then the drawing is refined into proper views with accurate measurements.",
              "Measuring tools like rulers, tapes and protractors ensure accuracy. Every dimension must be measured carefully and recorded. Mistakes in measurement lead to products that do not fit or function correctly.",
              "The drawing must include all necessary views — front, side and top for orthographic, or a single 3D view for isometric. Hidden lines show edges not visible from the viewing direction. Centre lines show axes of symmetry.",
              "Dimensions are added with arrows and numbers showing lengths, widths and heights. Notes provide additional information like material, finish or tolerances. A title block identifies the drawing, date and drafter. Good drawings are neat, accurate and complete.",
            ],
            keyFacts: [
              {
                title: "Visualise",
                statement: "Picture the object clearly before drawing.",
              },
              {
                title: "Measure accurately",
                statement: "Use rulers and tapes for precise dimensions.",
              },
              {
                title: "Views",
                statement:
                  "Orthographic shows front/side/top; isometric shows 3D.",
              },
              {
                title: "Dimensions and notes",
                statement: "Add measurements, labels and a title block.",
              },
            ],
            workedExample: {
              problem:
                "Describe how to make an orthographic drawing of a simple wooden box.",
              steps: [
                "Measure the box's length, width and height.",
                "Draw front, side and top views to scale.",
                "Add dimensions and a title block.",
              ],
              answer:
                "Measure, draw three views, add dimensions and title block",
            },
            commonMistakes: [
              "Drawing without measuring — dimensions must be accurate",
              "Forgetting hidden lines — edges not visible must be shown dashed",
              "Omitting the title block — drawings must be identified",
            ],
            realLifeLink:
              "Kenyan technical colleges teach orthographic drawing as a foundation for engineering and construction careers.",
            diagrams: [drawingTypesTable, drawingFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Accuracy",
              statement:
                "All dimensions must be measured and drawn accurately.",
            },
            {
              kind: "principle",
              title: "Completeness",
              statement:
                "Include all views, dimensions, notes and a title block.",
            },
            {
              kind: "property",
              title: "Conventions",
              statement: "Hidden lines are dashed; centre lines show symmetry.",
            },
          ],
          questions: [
            vq({
              key: "pts9-make-1",
              difficulty: "foundation",
              prompt:
                "Study the flow. Which of the following completes the cell marked ?",
              diagram: drawingFlow,
              answer: mcq(
                [
                  "Colour the drawing",
                  "Add dimensions",
                  "Throw it away",
                  "Copy from memory",
                ],
                1,
              ),
              finalAnswer: "Add dimensions",
              steps: [
                s(
                  "After drawing views, dimensions are added",
                  "Recall drawing steps.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts9-make-2",
              difficulty: "foundation",
              prompt:
                "What should be added to a technical drawing after the views are drawn?",
              answer: mcq(
                [
                  "Only colour",
                  "Dimensions, notes and a title block",
                  "Nothing more",
                  "Only the date",
                ],
                1,
              ),
              finalAnswer: "Dimensions, notes and a title block",
              steps: [
                s(
                  "Drawings need dimensions and identification",
                  "Recall requirements.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts9-make-3",
              difficulty: "standard",
              prompt:
                "Explain why measuring tools are important in technical drawing.",
              answer: text(
                "accurate measurements ensure the drawing represents the object correctly; errors lead to products that don't fit or function",
                "accuracy ensures correct reproduction; errors cause problems",
              ),
              finalAnswer:
                "Accurate measurements ensure the drawing is correct and products fit and function",
              steps: [
                s("Identify the purpose", "Accuracy.", "M1"),
                s(
                  "Explain consequences",
                  "Errors cause fit/function problems.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "pts9-make-4",
              difficulty: "standard",
              prompt:
                "State two features that hidden lines and centre lines represent in orthographic drawings.",
              answer: text(
                "hidden lines show edges not visible from the viewing direction; centre lines show axes of symmetry",
                "hidden edges and axes of symmetry",
              ),
              finalAnswer:
                "Hidden lines show hidden edges; centre lines show axes of symmetry",
              steps: [
                s("Describe hidden lines", "Hidden edges.", "B1"),
                s("Describe centre lines", "Axes of symmetry.", "B1"),
              ],
            }),
            vq({
              key: "pts9-make-5",
              difficulty: "advanced",
              prompt:
                "A drawing shows a rectangular block but has no dimensions or title block. Explain two problems with this drawing.",
              answer: text(
                "without dimensions the object cannot be reproduced accurately; without a title block the drawing cannot be identified or traced",
                "no dimensions means can't reproduce; no title means can't identify",
              ),
              finalAnswer:
                "No dimensions prevents accurate reproduction; no title block prevents identification",
              steps: [
                s(
                  "Identify dimension problem",
                  "Cannot reproduce accurately.",
                  "M1",
                ),
                s("Identify title problem", "Cannot identify or trace.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
