import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 7 Pre-Technical Studies.
 * Strand: Materials for Production — types of materials and hand tools. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const materialsTable = table(
  ["Material", "Examples", "Common uses"],
  [
    [
      "Wood",
      "Pine, mahogany, plywood, MDF",
      "Furniture, models, construction, carving",
    ],
    [
      "Metal",
      "Iron, aluminium, copper, steel",
      "Tools, machines, wire, roofing sheets",
    ],
    [
      "Plastic",
      "PVC, acrylic, polythene",
      "Pipes, containers, model parts, electrical insulation",
    ],
    ["Glass", "Sheet glass, bottles", "Windows, mirrors, containers"],
    [
      "Textiles",
      "Cotton, wool, synthetic fabrics",
      "Clothing, bags, upholstery",
    ],
    [
      "Paper and board",
      "Cardboard, manila, craft paper",
      "Packaging, models, drawings",
    ],
  ],
  "Common materials for production",
);

const propertiesTable = table(
  ["Property", "Question it answers", "Example"],
  [
    [
      "Strength",
      "How much force can it carry?",
      "Steel is strong; paper is weak",
    ],
    [
      "Hardness",
      "Does it scratch or dent easily?",
      "Glass is hard; wood dents",
    ],
    [
      "Flexibility",
      "Can it bend without breaking?",
      "Polythene bends; glass snaps",
    ],
    [
      "Conductivity",
      "Does it carry heat or electricity?",
      "Copper conducts electricity; plastic does not",
    ],
    ["Durability", "How long does it last?", "Teak lasts outdoors; paper rots"],
  ],
  "Properties used to choose materials",
);

const toolsTable = table(
  ["Tool", "Used for", "Safety note"],
  [
    [
      "Hammer",
      "Driving nails and shaping metal",
      "Wear eye protection; check the head is tight",
    ],
    [
      "Saw",
      "Cutting wood, plastic and metal",
      "Cut away from the body; use the right saw for the material",
    ],
    ["Chisel", "Cutting and shaping wood", "Keep sharp; cut away from hands"],
    [
      "Screwdriver",
      "Driving and removing screws",
      "Match the tip to the screw head",
    ],
    ["Pliers", "Gripping, bending and cutting wire", "Do not use as a hammer"],
    [
      "Measuring tape / ruler",
      "Measuring lengths accurately",
      "Read at eye level to avoid parallax error",
    ],
  ],
  "Common hand tools",
);

const chooseFlow = flow(
  "Choosing the right material",
  [
    ["Know the job", "What is the product and where will it be used?"],
    ["List the needs", "Must it be strong, flexible, waterproof, cheap?"],
    ["Match properties", "Pick a material whose properties fit the needs."],
    [
      "Check cost and availability",
      "The best material is useless if you cannot get or afford it.",
    ],
    ["Test a sample", "Try a small piece before committing to the full job."],
  ],
  { caption: "Good makers choose materials by property, not by habit." },
);

/* ------------------------------------------------------------------ */
/* Strand: Materials for Production                                     */
/* ------------------------------------------------------------------ */

export const materialsForProduction: StrandSeed = {
  slug: "materials-for-production",
  title: "Materials for Production",
  subStrands: [
    {
      slug: "types-of-materials-and-their-properties",
      title: "Types of Materials and Their Properties",
      description:
        "Identify common materials, their properties and how to choose the right one for a product.",
      concepts: [
        makeConcept({
          slug: "common-materials-and-their-properties",
          title: "Common materials and their properties",
          summary:
            "Describe wood, metal, plastic, glass and textiles, and match materials to products using their properties.",
          lesson: {
            objectives: [
              "Name the main types of materials used in production",
              "Describe key properties: strength, hardness, flexibility, conductivity and durability",
              "Choose a suitable material for a given product",
            ],
            explanation: [
              "Every product is made from materials. The main groups are wood (timber, plywood, MDF), metals (iron, steel, aluminium, copper), plastics (PVC, acrylic, polythene), glass, textiles (cotton, wool, synthetics), and paper and board. Each group has uses that suit its natural properties.",
              "Strength is how much force a material can carry — steel carries heavy loads, paper cannot. Hardness is resistance to scratching and denting — glass is hard, wood dents easily. Flexibility is the ability to bend without breaking — polythene bends, glass snaps. Conductivity is the ability to carry heat or electricity — copper is an excellent conductor, plastic is an insulator. Durability is how long a material lasts — teak survives outdoors, paper rots.",
              "Choosing a material means matching properties to the job. A boat needs waterproof, flexible material, so plastic or treated wood fits, not plain cardboard. An electrical wire needs a conductor inside (copper) and an insulator outside (plastic). A kitchen table needs a hard, durable material like hardwood or metal.",
              "Cost and availability matter too. The 'best' material on paper may be too expensive or unavailable locally. Good makers balance properties, cost and where the product will be used — indoor or outdoor, wet or dry, heavy or light loads.",
            ],
            keyFacts: [
              {
                title: "Strength",
                statement: "How much force a material can carry.",
              },
              {
                title: "Flexibility",
                statement: "Ability to bend without breaking.",
              },
              {
                title: "Conductivity",
                statement: "Ability to carry heat or electricity.",
              },
              {
                title: "Durability",
                statement: "How long a material lasts in use.",
              },
            ],
            workedExample: {
              problem:
                "Choose a material for a rainwater gutter and explain your choice.",
              steps: [
                "The gutter is used outdoors in rain — it must be waterproof.",
                "It carries water, so it must not rot or rust easily.",
                "PVC plastic or galvanised metal both fit; PVC is cheap and flexible.",
              ],
              answer:
                "PVC plastic — waterproof, durable and affordable for outdoor use",
            },
            commonMistakes: [
              "Choosing a material because it is cheap, ignoring whether its properties suit the job",
              "Confusing strength with hardness — a material can be hard but brittle",
              "Forgetting where the product will be used — indoor materials fail outdoors",
            ],
            realLifeLink:
              "Kenyan manufacturers choose materials carefully: corrugated iron roofs use galvanised steel for rust resistance, while water tanks use food-grade plastic for safety.",
            diagrams: [materialsTable, propertiesTable, chooseFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Material property",
              statement:
                "A characteristic such as strength, hardness, flexibility, conductivity or durability that determines how a material behaves.",
            },
            {
              kind: "principle",
              title: "Match properties to the job",
              statement:
                "Choose a material whose properties fit the product's needs and environment.",
            },
            {
              kind: "principle",
              title: "Cost and availability",
              statement:
                "Balance performance with cost and local availability.",
            },
          ],
          questions: [
            vq({
              key: "ss7-pts-mat-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Property", "Example"],
                [
                  ["Strength", "Steel carries heavy loads"],
                  ["Flexibility", "Polythene bends without breaking"],
                  ["Conductivity", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Paper is hard to tear",
                  "Copper carries electricity",
                  "Glass is waterproof",
                  "Wood floats on water",
                ],
                1,
              ),
              finalAnswer: "Copper carries electricity",
              steps: [
                s(
                  "Conductivity is the ability to carry heat or electricity",
                  "Recall the property.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-mat-2",
              difficulty: "foundation",
              prompt: "Which material is best for making a flexible raincoat?",
              answer: mcq(
                ["Glass", "Polythene or PVC plastic", "Cardboard", "Dry twigs"],
                1,
              ),
              finalAnswer: "Polythene or PVC plastic",
              steps: [
                s(
                  "A raincoat needs waterproof, flexible material",
                  "Match properties to the job.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-mat-3",
              difficulty: "standard",
              prompt:
                "Explain why copper is used for electrical wires and plastic for their covering.",
              answer: text(
                "copper conducts electricity well so current flows; plastic insulates so the current stays inside the wire and does not shock people",
                "copper conducts; plastic insulates",
              ),
              finalAnswer:
                "Copper conducts electricity; plastic insulates so the current is contained safely",
              steps: [
                s(
                  "State copper's conductivity",
                  "Identify the conductor.",
                  "M1",
                ),
                s(
                  "State plastic's insulating role",
                  "Identify the insulator.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-mat-4",
              difficulty: "standard",
              prompt:
                "A learner wants to make a fish pond liner. Suggest a suitable material and give two properties that make it suitable.",
              answer: text(
                "heavy-duty polythene or PVC — waterproof so water does not leak, and flexible so it can be laid over the pond shape",
                "polythene/PVC because waterproof and flexible",
              ),
              finalAnswer:
                "Heavy-duty polythene or PVC — waterproof and flexible",
              steps: [
                s(
                  "Name a waterproof material",
                  "Choose polythene or PVC.",
                  "M1",
                ),
                s(
                  "Give two fitting properties",
                  "Waterproof and flexible.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-mat-5",
              difficulty: "advanced",
              prompt:
                "A school wants to build outdoor notice boards that last many years in the rain. Compare three materials (wood, metal, plastic) and recommend one with reasons.",
              answer: text(
                "metal such as aluminium or treated steel is best: durable, weather-resistant and strong; wood rots unless treated, plastic can become brittle in sunlight; metal costs more initially but lasts longest",
                "treated metal recommended for durability and weather resistance despite higher cost",
              ),
              finalAnswer:
                "Metal (e.g. aluminium or treated steel) — durable and weather-resistant for long outdoor use",
              steps: [
                s(
                  "Compare durability and weather resistance of the three",
                  "Weigh properties.",
                  "M1",
                ),
                s(
                  "Recommend one with reasons including cost vs lifespan",
                  "Justify the choice.",
                  "A1",
                ),
              ],
              notes: [
                "Accept a well-argued choice of any material with matching reasons.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "tools-and-equipment-for-production",
      title: "Tools and Equipment for Production",
      description:
        "Name common hand tools, their uses and how to handle them safely.",
      concepts: [
        makeConcept({
          slug: "hand-tools-and-their-uses",
          title: "Hand tools and their uses",
          summary:
            "Identify common hand tools, state what each is used for and handle them safely.",
          lesson: {
            objectives: [
              "Name common hand tools found in a workshop",
              "Match each tool to its correct use",
              "Describe safe handling and storage of hand tools",
            ],
            explanation: [
              "Tools are the instruments makers use to shape materials. Hand tools are operated by hand and include the hammer, saw, chisel, screwdriver, pliers, measuring tape and marking tools such as pencils and gauges.",
              "Each tool has a specific job. A hammer drives nails and shapes metal. A saw cuts wood, plastic and some metals — always use the saw designed for the material. A chisel cuts and shapes wood with controlled blows. A screwdriver drives and removes screws; its tip must match the screw head. Pliers grip, bend and cut wire. A measuring tape or ruler measures lengths accurately, and a marking gauge or pencil marks cutting lines.",
              "Safe handling has three parts: inspect, use correctly and store. Inspect tools before use — a loose hammer head or cracked handle is dangerous. Use each tool only for its purpose; using pliers as a hammer damages both tool and work. After use, clean and return tools to their place so others can find them and so edges stay sharp.",
              "Measuring correctly matters as much as cutting. Read a ruler at eye level to avoid parallax error — looking from the side makes a line appear in the wrong place. Mark clearly before cutting; 'measure twice, cut once' is the workshop rule.",
            ],
            keyFacts: [
              { title: "Hammer", statement: "Drives nails and shapes metal." },
              {
                title: "Saw",
                statement:
                  "Cuts wood, plastic and some metals; use the right saw.",
              },
              { title: "Chisel", statement: "Cuts and shapes wood." },
              { title: "Pliers", statement: "Grips, bends and cuts wire." },
              {
                title: "Measure twice",
                statement: "Check measurements before cutting to avoid waste.",
              },
            ],
            workedExample: {
              problem:
                "A learner needs to join two pieces of wood and then cut a third piece to length. Name the tools needed and one safety rule for each.",
              steps: [
                "Hammer and nails join the pieces; check the hammer head is tight.",
                "Saw cuts the third piece; cut away from the body.",
                "Measuring tape checks the length before cutting.",
              ],
              answer:
                "Hammer for joining, saw for cutting, measuring tape for checking; inspect tools and cut away from the body",
            },
            commonMistakes: [
              "Using a tool for a job it was not designed for, e.g. pliers as a hammer",
              "Using a dull or damaged tool — it slips and breaks",
              "Measuring from an angle instead of eye level, causing inaccurate cuts",
            ],
            realLifeLink:
              "Carpenters in Kenya keep a basic toolkit — hammer, saw, chisel, tape and square — the same tools learners practise with in school workshops.",
            diagrams: [toolsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Hand tool",
              statement:
                "A tool operated by hand for shaping, cutting, joining or measuring materials.",
            },
            {
              kind: "principle",
              title: "Right tool, right job",
              statement:
                "Each tool has a specific purpose; using it otherwise is unsafe and damages work.",
            },
            {
              kind: "principle",
              title: "Inspect, use, store",
              statement:
                "Check tools before use, handle correctly and return them clean.",
            },
          ],
          questions: [
            vq({
              key: "ss7-pts-tool-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Tool", "Used for"],
                [
                  ["Hammer", "Driving nails"],
                  ["Chisel", "Cutting and shaping wood"],
                  ["Pliers", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Measuring lengths",
                  "Gripping, bending and cutting wire",
                  "Driving screws",
                  "Sanding surfaces",
                ],
                1,
              ),
              finalAnswer: "Gripping, bending and cutting wire",
              steps: [
                s(
                  "Pliers grip, bend and cut wire",
                  "Recall the tool's use.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-tool-2",
              difficulty: "foundation",
              prompt: "Which tool should be used to drive a nail into wood?",
              answer: mcq(["Saw", "Hammer", "Pliers", "Screwdriver"], 1),
              finalAnswer: "Hammer",
              steps: [s("A hammer drives nails", "Match tool to task.", "B1")],
            }),
            vq({
              key: "ss7-pts-tool-3",
              difficulty: "standard",
              prompt:
                "Explain why a measuring tape should be read at eye level.",
              answer: text(
                "looking from the side causes parallax error, making the mark appear in the wrong place; eye level gives an accurate reading",
                "side viewing causes parallax error",
              ),
              finalAnswer:
                "Reading at eye level avoids parallax error and gives accurate measurements",
              steps: [
                s("Name parallax error", "Identify the problem.", "M1"),
                s(
                  "Explain eye-level reading gives accuracy",
                  "State the reason.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-tool-4",
              difficulty: "standard",
              prompt:
                "A learner uses pliers to hammer a nail and damages both the pliers and the work. What two mistakes were made?",
              answer: text(
                "pliers were used for a job they were not designed for, and the wrong tool damaged both tool and workpiece",
                "wrong tool for the job — pliers are for gripping, not hammering",
              ),
              finalAnswer:
                "Using the wrong tool for the job; pliers are for gripping, not hammering, which damaged both",
              steps: [
                s(
                  "Identify the wrong-tool mistake",
                  "Pliers are not hammers.",
                  "B1",
                ),
                s(
                  "Explain the damage caused",
                  "Tool and workpiece both suffer.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-tool-5",
              difficulty: "advanced",
              prompt:
                "A student must cut a piece of wood 45 cm long for a model. Describe the correct sequence of tool use from measuring to finishing, including one safety rule.",
              answer: text(
                "measure and mark 45 cm with a tape at eye level, check the mark, cut with a saw away from the body, then smooth the edge; safety: cut away from hands and body",
                "measure at eye level, mark, saw away from body, smooth edge",
              ),
              finalAnswer:
                "Measure at eye level, mark, cut with a saw away from the body, then smooth the edge",
              steps: [
                s(
                  "Give the correct sequence measure-mark-cut-finish",
                  "Order the steps.",
                  "M1",
                ),
                s("Include a valid safety rule", "Cut away from body.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
