import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 8 Pre-Technical Studies (Junior School).
 * Strands: Materials for Production; Tools and Equipment. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const materialTable = table(
  ["Material", "Properties", "Uses", "Care"],
  [
    [
      "Wood",
      "Light, warm, workable, burns",
      "Furniture, buildings, tools",
      "Keep dry; avoid rot and termites",
    ],
    [
      "Metal",
      "Strong, hard, conducts heat and electricity",
      "Tools, machines, roofing",
      "Paint or oil to prevent rust",
    ],
    [
      "Plastic",
      "Light, waterproof, flexible or rigid",
      "Containers, pipes, toys",
      "Avoid high heat; recycle where possible",
    ],
    [
      "Glass",
      "Transparent, brittle, hard",
      "Windows, containers, lenses",
      "Handle carefully; avoid drops and knocks",
    ],
    [
      "Ceramics",
      "Hard, brittle, heat resistant",
      "Pots, tiles, tableware",
      "Avoid drops; do not overheat suddenly",
    ],
  ],
  "Common production materials and their properties",
);

const toolTable = table(
  ["Tool", "Use", "Safety rule"],
  [
    [
      "Hammer",
      "Driving nails, shaping metal",
      "Wear eye protection; strike squarely",
    ],
    [
      "Saw",
      "Cutting wood and metal",
      "Cut away from the body; keep blade sharp",
    ],
    [
      "Chisel",
      "Carving and cutting joints",
      "Use a mallet; cut away from the body",
    ],
    ["Drill", "Making holes", "Clamp work; unplug before changing bits"],
    [
      "Screwdriver",
      "Driving and removing screws",
      "Match size; do not use as a chisel",
    ],
    [
      "Measuring tape",
      "Measuring lengths",
      "Keep the tape clean and retract carefully",
    ],
  ],
  "Common tools and their uses",
);

const selectionFlow = flow(
  "Steps for selecting tools and materials",
  [
    ["Understand the task", "Decide what product is needed and its purpose."],
    [
      "Choose the material",
      "Select a material with the right properties for the job.",
    ],
    [
      "Choose the tools",
      "Pick tools that can shape and join the material safely.",
    ],
    ["Check before starting", "Inspect tools and materials for damage."],
  ],
  { caption: "The right material and tool make the job easier and safer." },
);

const processTable = table(
  ["Process", "What it does", "Example"],
  [
    ["Cutting", "Removes material to size", "Sawing wood to length"],
    ["Shaping", "Forms material into a shape", "Planing a table top smooth"],
    ["Joining", "Fixes parts together", "Nailing, gluing, welding, screwing"],
    [
      "Finishing",
      "Improves appearance and protection",
      "Painting, varnishing, polishing",
    ],
    [
      "Marking out",
      "Measuring and drawing lines for cuts",
      "Marking where to saw",
    ],
  ],
  "Common production processes",
);

/* ------------------------------------------------------------------ */
/* Strand: Materials for Production                                     */
/* ------------------------------------------------------------------ */

export const materialsForProduction8: StrandSeed = {
  slug: "materials-for-production",
  title: "Materials for Production",
  subStrands: [
    {
      slug: "properties-and-selection-of-materials",
      title: "Properties and Selection of Materials",
      description:
        "Describe the properties of common materials and select suitable materials for products.",
      concepts: [
        makeConcept({
          slug: "properties-of-common-materials",
          title: "Properties of common materials",
          summary:
            "Describe the properties of wood, metal, plastic, glass and ceramics and their uses.",
          lesson: {
            objectives: [
              "Define material properties",
              "Describe properties of common materials",
              "Match materials to suitable products",
            ],
            explanation: [
              "Material properties are the characteristics that determine how a material behaves: strength, hardness, flexibility, weight, conductivity and appearance. Choosing the right material depends on what the product must do.",
              "Wood is light, warm and easy to work with, making it ideal for furniture and buildings. It burns and rots, so it needs protection. Metal is strong and hard, used for tools and machines, but it rusts and is heavy. Plastic is light, waterproof and can be flexible or rigid, used for containers and pipes.",
              "Glass is transparent and brittle — it breaks easily but is used for windows and lenses. Ceramics are hard and heat-resistant, used for pots and tiles, but they break if dropped. Each material has advantages and disadvantages.",
              "Selection means matching properties to the job. A cooking pot needs heat resistance (ceramic or metal); a raincoat needs waterproofing (plastic); a window needs transparency (glass); a chair needs strength and light weight (wood or metal).",
            ],
            keyFacts: [
              {
                title: "Wood",
                statement:
                  "Light, warm, workable; used for furniture and buildings.",
              },
              {
                title: "Metal",
                statement:
                  "Strong, hard, conducts heat; used for tools and machines.",
              },
              {
                title: "Plastic",
                statement:
                  "Light, waterproof, flexible or rigid; used for containers and pipes.",
              },
              {
                title: "Glass",
                statement:
                  "Transparent but brittle; used for windows and lenses.",
              },
              {
                title: "Ceramics",
                statement:
                  "Hard, brittle, heat resistant; used for pots and tiles.",
              },
            ],
            workedExample: {
              problem:
                "A farmer needs a container to carry water from the river to the farm. Which material is most suitable and why?",
              steps: [
                "The container must be light, waterproof and strong.",
                "Plastic is light, waterproof and durable.",
              ],
              answer: "Plastic — light, waterproof and durable",
            },
            commonMistakes: [
              "Choosing a material only because it is cheap — properties must match the job",
              "Ignoring that some materials break easily (glass, ceramics)",
              "Forgetting that metals rust and wood rots — both need protection",
            ],
            realLifeLink:
              "Kenya's jua kali sector uses recycled metal, plastic and wood to make furniture, tools and household items, choosing materials for their properties.",
            diagrams: [materialTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Material properties",
              statement:
                "Characteristics like strength, hardness, flexibility and conductivity that determine use.",
            },
            {
              kind: "principle",
              title: "Selection",
              statement:
                "Choose materials whose properties match the product's requirements.",
            },
            {
              kind: "property",
              title: "Trade-offs",
              statement: "Every material has advantages and disadvantages.",
            },
          ],
          questions: [
            vq({
              key: "pts8-mat-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Material", "Main property"],
                [
                  ["Wood", "Light and workable"],
                  ["Metal", "Strong and hard"],
                  ["Plastic", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Transparent",
                  "Light and waterproof",
                  "Brittle",
                  "Very heavy",
                ],
                1,
              ),
              finalAnswer: "Light and waterproof",
              steps: [
                s(
                  "Plastic is light and waterproof",
                  "Recall material properties.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts8-mat-2",
              difficulty: "foundation",
              prompt: "Which material is best for making a window?",
              answer: mcq(["Wood", "Metal", "Glass", "Ceramics"], 2),
              finalAnswer: "Glass",
              steps: [
                s(
                  "Glass is transparent, ideal for windows",
                  "Match property to use.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts8-mat-3",
              difficulty: "standard",
              prompt:
                "State two properties of metal that make it suitable for tools.",
              answer: text(
                "strong and hard; also conducts heat and electricity",
                "strong, hard and durable",
              ),
              finalAnswer: "Strong, hard and durable",
              steps: [
                s("Name one property", "Strong or hard.", "B1"),
                s("Name another", "Conductive or durable.", "B1"),
              ],
            }),
            vq({
              key: "pts8-mat-4",
              difficulty: "standard",
              prompt:
                "A student wants to make a raincoat. Which material would be most suitable? Explain why.",
              answer: text(
                "plastic — it is waterproof and can be made flexible",
                "plastic because it is waterproof",
              ),
              finalAnswer: "Plastic, because it is waterproof and flexible",
              steps: [
                s("Identify the requirement", "Waterproof.", "M1"),
                s(
                  "Choose and justify",
                  "Plastic is waterproof and flexible.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "pts8-mat-5",
              difficulty: "advanced",
              prompt:
                "Compare wood and metal for making a school desk. Give one advantage and one disadvantage of each.",
              answer: text(
                "wood: light, warm, easy to work but rots and burns; metal: strong and durable but heavy and can rust",
                "wood light but rots; metal strong but heavy/rusts",
              ),
              finalAnswer:
                "Wood is light and workable but rots; metal is strong but heavy and can rust",
              steps: [
                s(
                  "State wood advantage/disadvantage",
                  "Light/workable but rots.",
                  "M1",
                ),
                s(
                  "State metal advantage/disadvantage",
                  "Strong but heavy/rusts.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "material-processing",
          title: "Material processing",
          summary:
            "Describe common processes used to shape and finish materials for production.",
          lesson: {
            objectives: [
              "Define cutting, shaping, joining and finishing",
              "Describe common production processes",
              "Explain the order of operations",
            ],
            explanation: [
              "Material processing turns raw materials into finished products through a sequence of operations. The order matters: you mark out first, then cut and shape, then join, then finish.",
              "Marking out is measuring and drawing lines on the material to show where cuts and joints go. Cutting removes material to size using saws or shears. Shaping forms the material into the desired shape using planes, files or moulds.",
              "Joining fixes parts together using nails, screws, glue, welds or joints. The type of joint depends on the material and the load it must bear. Finishing improves appearance and protects the material: painting, varnishing, polishing or oiling.",
              "Different materials need different processes. Wood is sawn, planed and nailed; metal is cut, bent and welded; plastic is moulded or cut; ceramics are shaped and fired. Understanding processes helps choose the right methods for each material.",
            ],
            keyFacts: [
              {
                title: "Marking out",
                statement: "Measuring and drawing lines for cuts and joints.",
              },
              { title: "Cutting", statement: "Removing material to size." },
              {
                title: "Joining",
                statement:
                  "Fixing parts together with nails, screws, glue or welds.",
              },
              {
                title: "Finishing",
                statement:
                  "Painting, varnishing or polishing to protect and improve appearance.",
              },
            ],
            workedExample: {
              problem:
                "A carpenter makes a wooden box. Describe the order of operations from start to finish.",
              steps: [
                "Mark out dimensions on the wood.",
                "Cut and shape the pieces.",
                "Join the pieces with nails or glue.",
                "Sand and paint or varnish.",
              ],
              answer: "Mark out, cut/shape, join, finish",
            },
            commonMistakes: [
              "Skipping marking out — cutting without measuring wastes material",
              "Joining before shaping — parts must fit first",
              "Finishing before joining — finish after assembly for best results",
            ],
            realLifeLink:
              "Kenyan carpenters and jua kali workers follow this sequence when making furniture, doors and windows.",
            diagrams: [processTable, selectionFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Processing",
              statement:
                "The sequence of operations that turns raw materials into products.",
            },
            {
              kind: "principle",
              title: "Order of operations",
              statement: "Mark out, cut/shape, join, then finish.",
            },
            {
              kind: "property",
              title: "Material-specific processes",
              statement: "Different materials require different processes.",
            },
          ],
          questions: [
            vq({
              key: "pts8-proc-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Process", "What it does"],
                [
                  ["Cutting", "Removes material"],
                  ["Joining", "Fixes parts together"],
                  ["Finishing", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Measures the material",
                  "Improves appearance and protection",
                  "Cuts the wood",
                  "Melts the metal",
                ],
                1,
              ),
              finalAnswer: "Improves appearance and protection",
              steps: [
                s(
                  "Finishing protects and improves appearance",
                  "Recall process definitions.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts8-proc-2",
              difficulty: "foundation",
              prompt: "Which process comes first when making a wooden product?",
              answer: mcq(
                ["Painting", "Marking out", "Joining", "Finishing"],
                1,
              ),
              finalAnswer: "Marking out",
              steps: [
                s(
                  "Marking out measures before cutting",
                  "Recall the order.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts8-proc-3",
              difficulty: "standard",
              prompt: "Explain why marking out is important before cutting.",
              answer: text(
                "marking out ensures accurate measurements and prevents wasting material or making wrong cuts",
                "ensures accuracy and prevents waste",
              ),
              finalAnswer:
                "It ensures accurate measurements and prevents wasting material",
              steps: [
                s("Identify the purpose", "Accuracy.", "M1"),
                s("Explain the benefit", "Prevents waste and errors.", "A1"),
              ],
            }),
            vq({
              key: "pts8-proc-4",
              difficulty: "standard",
              prompt: "State two ways parts can be joined.",
              answer: text(
                "nails, screws, glue or welds",
                "nails, screws, glue, welding",
              ),
              finalAnswer: "Nails, screws, glue or welds",
              steps: [
                s("Name one method", "Nails or screws.", "B1"),
                s("Name another", "Glue or welding.", "B1"),
              ],
            }),
            vq({
              key: "pts8-proc-5",
              difficulty: "advanced",
              prompt:
                "A student joins wooden parts before shaping them. Explain two problems this causes and suggest the correct order.",
              answer: text(
                "parts may not fit or may be uneven; mark out, cut and shape first, then join, then finish",
                "parts won't fit; shape before joining",
              ),
              finalAnswer:
                "Parts may not fit; correct order is mark out, cut/shape, join, finish",
              steps: [
                s(
                  "Identify the problem",
                  "Parts don't fit if not shaped first.",
                  "M1",
                ),
                s("Give correct order", "Mark out, shape, join, finish.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Strand: Tools and Equipment                                          */
/* ------------------------------------------------------------------ */

export const toolsAndEquipment8: StrandSeed = {
  slug: "tools-and-equipment",
  title: "Tools and Equipment",
  subStrands: [
    {
      slug: "hand-tools-and-equipment",
      title: "Hand Tools and Equipment",
      description:
        "Identify common hand tools, their uses and safety rules for using them.",
      concepts: [
        makeConcept({
          slug: "common-hand-tools-and-their-uses",
          title: "Common hand tools and their uses",
          summary:
            "Identify hand tools for cutting, shaping, measuring and joining and their safe use.",
          lesson: {
            objectives: [
              "Name common hand tools",
              "Describe the use of each tool",
              "State safety rules for tool use",
            ],
            explanation: [
              "Hand tools are tools operated by hand, not powered by electricity or engines. They are essential in workshops, farms and homes. Common tools include hammers, saws, chisels, screwdrivers, measuring tapes, pliers and spanners.",
              "Cutting tools like saws and chisels remove material. Saws cut wood and metal; chisels carve and cut joints. Shaping tools like planes and files smooth surfaces. Measuring tools like tapes and rulers ensure accuracy. Joining tools like hammers and screwdrivers drive nails and screws.",
              "Each tool has a specific purpose. A hammer drives nails and shapes metal; a saw cuts; a chisel carves; a screwdriver drives screws; a measuring tape measures; pliers grip and bend; a spanner tightens nuts and bolts. Using the wrong tool for a job is dangerous and produces poor results.",
              "Safe use means keeping tools sharp and clean, using the right tool for the job, wearing protection (goggles for sawing, gloves for handling sharp materials) and storing tools properly after use. Dull tools are more dangerous than sharp ones because they slip.",
            ],
            keyFacts: [
              {
                title: "Hand tools",
                statement:
                  "Tools operated by hand: hammers, saws, chisels, screwdrivers.",
              },
              {
                title: "Cutting tools",
                statement: "Saws and chisels remove material.",
              },
              {
                title: "Measuring tools",
                statement: "Tapes and rulers ensure accuracy.",
              },
              {
                title: "Safety",
                statement:
                  "Use the right tool, keep tools sharp and wear protection.",
              },
            ],
            workedExample: {
              problem:
                "A student needs to cut a piece of wood to length and then smooth its edge. Which tools should they use?",
              steps: [
                "Use a saw to cut the wood to length.",
                "Use a plane or file to smooth the edge.",
              ],
              answer: "Saw for cutting, plane or file for smoothing",
            },
            commonMistakes: [
              "Using a screwdriver as a chisel — it will bend and break",
              "Using dull tools — they slip and cause accidents",
              "Not wearing eye protection when sawing — flying splinters cause injury",
            ],
            realLifeLink:
              "Kenyan jua kali artisans and carpenters rely on a basic set of hand tools for most repairs and construction.",
            diagrams: [toolTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Hand tools",
              statement: "Tools operated by hand, not powered.",
            },
            {
              kind: "principle",
              title: "Right tool",
              statement: "Use the tool designed for the specific task.",
            },
            {
              kind: "principle",
              title: "Tool maintenance",
              statement: "Keep tools sharp, clean and stored safely.",
            },
          ],
          questions: [
            vq({
              key: "pts8-tools-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Tool", "Use"],
                [
                  ["Hammer", "Driving nails"],
                  ["Saw", "Cutting wood"],
                  ["Screwdriver", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Cutting metal",
                  "Driving and removing screws",
                  "Measuring length",
                  "Gripping pipes",
                ],
                1,
              ),
              finalAnswer: "Driving and removing screws",
              steps: [
                s(
                  "Screwdrivers drive and remove screws",
                  "Recall tool uses.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts8-tools-2",
              difficulty: "foundation",
              prompt: "Which tool is used for measuring lengths?",
              answer: mcq(["Hammer", "Saw", "Measuring tape", "Chisel"], 2),
              finalAnswer: "Measuring tape",
              steps: [
                s(
                  "Measuring tapes measure length",
                  "Identify the measuring tool.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts8-tools-3",
              difficulty: "standard",
              prompt: "State two safety rules when using a saw.",
              answer: text(
                "cut away from the body and keep the blade sharp; also wear eye protection",
                "cut away from body, sharp blade, eye protection",
              ),
              finalAnswer:
                "Cut away from the body, keep the blade sharp and wear eye protection",
              steps: [
                s("Name one rule", "Cut away from body.", "B1"),
                s("Name another", "Sharp blade or eye protection.", "B1"),
              ],
            }),
            vq({
              key: "pts8-tools-4",
              difficulty: "standard",
              prompt:
                "Explain why a dull tool is more dangerous than a sharp one.",
              answer: text(
                "dull tools slip and require more force, increasing the risk of losing control and injury",
                "dull tools slip and need more force",
              ),
              finalAnswer:
                "Dull tools slip and require more force, increasing accident risk",
              steps: [
                s("Identify the risk", "Slipping.", "M1"),
                s("Explain why", "More force needed, less control.", "A1"),
              ],
            }),
            vq({
              key: "pts8-tools-5",
              difficulty: "advanced",
              prompt:
                "A student uses a screwdriver to chisel a piece of wood. Explain two problems with this and suggest the correct tool.",
              answer: text(
                "screwdriver will bend and break and may injure the user; use a chisel with a mallet instead",
                "screwdriver breaks; use a chisel",
              ),
              finalAnswer:
                "Screwdriver bends/breaks and is unsafe; use a chisel with a mallet",
              steps: [
                s("Identify the problem", "Wrong tool, will break.", "M1"),
                s("Suggest correct tool", "Chisel with mallet.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "power-tools-and-equipment",
          title: "Power tools and equipment",
          summary:
            "Describe power tools, their advantages and safety precautions.",
          lesson: {
            objectives: [
              "Define power tools",
              "Describe common power tools",
              "State safety precautions for power tools",
            ],
            explanation: [
              "Power tools are tools powered by electricity, batteries or engines. They are faster and more powerful than hand tools but require more care because they can cause serious injuries.",
              "Common power tools include electric drills, saws, sanders and grinders. A power drill makes holes quickly; a circular saw cuts wood fast; a sander smooths surfaces; a grinder cuts and polishes metal. Each tool has specific uses and dangers.",
              "Power tools offer advantages: speed, precision and less physical effort. A power saw cuts in seconds what a hand saw takes minutes to do. However, they are dangerous if misused — electric shock, flying debris and entanglement are common hazards.",
              "Safety precautions include checking cables and plugs before use, wearing eye and ear protection, keeping hands away from moving parts, unplugging before adjusting or changing bits, and never using damaged tools. Training and supervision are essential, especially for students.",
            ],
            keyFacts: [
              {
                title: "Power tools",
                statement:
                  "Tools powered by electricity, batteries or engines.",
              },
              {
                title: "Electric drill",
                statement: "Makes holes quickly and accurately.",
              },
              {
                title: "Circular saw",
                statement: "Cuts wood quickly; requires careful handling.",
              },
              {
                title: "Safety",
                statement:
                  "Check cables, wear protection, unplug before adjusting.",
              },
            ],
            workedExample: {
              problem:
                "A student wants to drill holes in a metal sheet. Describe safe steps for using a power drill.",
              steps: [
                "Check the drill and cable for damage.",
                "Clamp the sheet securely.",
                "Wear eye protection and drill slowly with steady pressure.",
              ],
              answer:
                "Check equipment, clamp work, wear protection and drill carefully",
            },
            commonMistakes: [
              "Using damaged cables — risk of electric shock",
              "Not clamping work — material can spin and cause injury",
              "Forgetting to unplug before changing bits — drill can start unexpectedly",
            ],
            realLifeLink:
              "Kenyan workshops and construction sites use power tools extensively, but training is essential to prevent accidents.",
            diagrams: [toolTable, selectionFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Power tools",
              statement: "Tools powered by electricity, batteries or engines.",
            },
            {
              kind: "principle",
              title: "Power tool safety",
              statement:
                "Check equipment, clamp work, wear protection and unplug before adjusting.",
            },
            {
              kind: "property",
              title: "Speed advantage",
              statement:
                "Power tools are faster and more precise than hand tools.",
            },
          ],
          questions: [
            vq({
              key: "pts8-power-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Power tool", "Use"],
                [
                  ["Electric drill", "Making holes"],
                  ["Circular saw", "Cutting wood"],
                  ["Sander", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Drilling metal",
                  "Smoothing surfaces",
                  "Tightening bolts",
                  "Measuring length",
                ],
                1,
              ),
              finalAnswer: "Smoothing surfaces",
              steps: [
                s("Sanders smooth surfaces", "Recall power tool uses.", "B1"),
              ],
            }),
            vq({
              key: "pts8-power-2",
              difficulty: "foundation",
              prompt: "Which is a safety precaution when using power tools?",
              answer: mcq(
                [
                  "Use damaged cables",
                  "Unplug before changing bits",
                  "Hold work with hands only",
                  "Skip eye protection",
                ],
                1,
              ),
              finalAnswer: "Unplug before changing bits",
              steps: [
                s(
                  "Unplugging prevents accidental start",
                  "Recall safety rules.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts8-power-3",
              difficulty: "standard",
              prompt: "Explain two advantages of power tools over hand tools.",
              answer: text(
                "power tools are faster and more precise; they also require less physical effort",
                "faster, more precise and less effort",
              ),
              finalAnswer:
                "Faster, more precise and requires less physical effort",
              steps: [
                s("Give one advantage", "Speed or precision.", "M1"),
                s("Give another", "Less effort or the other advantage.", "A1"),
              ],
            }),
            vq({
              key: "pts8-power-4",
              difficulty: "standard",
              prompt: "State two dangers of using power tools.",
              answer: text(
                "electric shock and flying debris; also entanglement of loose clothing or hair",
                "electric shock, flying debris, entanglement",
              ),
              finalAnswer: "Electric shock, flying debris and entanglement",
              steps: [
                s("Name one danger", "Electric shock or debris.", "B1"),
                s("Name another", "Entanglement or the other danger.", "B1"),
              ],
            }),
            vq({
              key: "pts8-power-5",
              difficulty: "advanced",
              prompt:
                "A student wants to use a circular saw without clamping the wood. Explain two risks and suggest safe practice.",
              answer: text(
                "unclamped wood can spin or kick back causing injury; clamp the work securely and use both hands with eye protection",
                "kickback/injury; clamp work and use protection",
              ),
              finalAnswer:
                "Wood can kick back causing injury; clamp securely and wear eye protection",
              steps: [
                s("Identify the risk", "Kickback or spinning.", "M1"),
                s(
                  "Suggest safe practice",
                  "Clamp work, use both hands, eye protection.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
