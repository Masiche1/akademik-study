import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 7 Pre-Technical Studies.
 * Strand: Wood and Metal Technology — joints, processing, fasteners,
 * finishing and quality control. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const jointsTable = table(
  ["Joint", "How it joins", "Best used for"],
  [
    [
      "Butt joint",
      "Two ends butted together with nails or glue",
      "Simple frames and boxes",
    ],
    [
      "Mortise and tenon",
      "A projecting tenon fits into a mortise hole",
      "Strong corners on furniture",
    ],
    [
      "Halving joint",
      "Two pieces each cut half-way, interlocked",
      "Frames and cabinets",
    ],
    [
      "Dovetail joint",
      "Wedge-shaped tails lock into pins",
      "Drawers that must resist pulling apart",
    ],
    [
      "Mitre joint",
      "Two pieces cut at 45 degrees",
      "Picture frames and decorative corners",
    ],
    [
      "Scarf joint",
      "Two long pieces joined end to end",
      "Extending length without a thick lump",
    ],
  ],
  "Common woodworking joints",
);

const woodProcessFlow = flow(
  "Processing wood for production",
  [
    [
      "Marking out",
      "Measure and draw cutting lines and joint positions on the wood.",
    ],
    [
      "Cutting",
      "Saw rough shapes, cutting away from the body and following the grain where possible.",
    ],
    [
      "Planing and shaping",
      "Plane surfaces flat and smooth; shape edges and joints with chisels.",
    ],
    [
      "Drilling and assembling",
      "Drill holes, fit joints, then glue and clamp or nail the pieces.",
    ],
    [
      "Sanding and finishing",
      "Sand smooth, then apply oil, varnish or paint for protection.",
    ],
  ],
  {
    caption:
      "Wood is worked from rough timber to a finished product in stages.",
  },
);

const metalSheetTable = table(
  ["Item", "Meaning", "Example use"],
  [
    [
      "Gauge",
      "Sheet thickness number — lower number means thicker sheet",
      "26 gauge roofing is thinner than 22 gauge",
    ],
    [
      "Rivet",
      "A permanent pin hammered through two sheets",
      "Joining aircraft and guttering",
    ],
    [
      "Bolt and nut",
      "Removable threaded fastener tightened with a spanner",
      "Machine covers that must open",
    ],
    [
      "Screw",
      "Threaded fastener turned with a screwdriver",
      "Fixing light metal parts",
    ],
    [
      "Weld",
      "Metal fused together with heat",
      "Permanent strong joins on frames",
    ],
  ],
  "Sheet metal and fasteners",
);

const metalOpsTable = table(
  ["Operation", "Tool", "Result"],
  [
    [
      "Marking out",
      "Scribers, centre punch, try square",
      "Cut and bend lines on the metal",
    ],
    ["Cutting", "Hacksaw, tin snips", "Separate pieces along the line"],
    ["Filing", "Flat and round files", "Smooth edges and remove sharp burrs"],
    [
      "Drilling",
      "Brace and bit or hand drill",
      "Holes for bolts, rivets and screws",
    ],
    [
      "Bending and forming",
      "Vices, bending bars, hammers",
      "Angles, curves and shapes in sheet metal",
    ],
  ],
  "Basic metalworking operations",
);

const drawingViewsTable = table(
  ["Drawing element", "What it shows", "Example"],
  [
    [
      "Front view",
      "The most important face of the object",
      "Front of a stool or box",
    ],
    [
      "Side view",
      "What the object looks like from the side",
      "Profile of a shelf",
    ],
    ["Top view", "Looking down on the object", "Plan of a table top"],
    [
      "Dimension lines",
      "Measurements with arrows and numbers",
      "Length, width and height in mm",
    ],
    [
      "Centre lines",
      "Long-short dashed lines marking symmetry or hole centres",
      "Centre of a drilled hole",
    ],
  ],
  "Reading a technical drawing",
);

const finishTable = table(
  ["Surface finish", "What it gives", "Common products"],
  [
    [
      "Oil",
      "Protects wood and brings out grain; easy to renew",
      "Chairs, tables, carving",
    ],
    [
      "Varnish",
      "Hard clear coat that resists water and wear",
      "Kitchen furniture, doors",
    ],
    ["Paint", "Colour and protection in one", "Doors, cabinets, metalwork"],
    ["Polish", "Shiny protective surface on metal", "Brassware, bicycle parts"],
    ["Wax", "Soft sheen and light protection", "Floors, leather goods"],
  ],
  "Common surface finishes",
);

const qualityCycle = ring(
  "Make, check, improve",
  [
    ["Make", "Produce the part or product to the plan."],
    ["Measure", "Check dimensions against the drawing or plan."],
    ["Inspect", "Look for defects: rough edges, gaps, wrong sizes."],
    ["Improve", "Correct faults and improve the finish."],
    ["Repeat", "Check again until the product meets the standard."],
  ],
  {
    caption: "Quality work is a cycle of making, checking and improving.",
    centre: "Quality",
  },
);

const designFlow = flow(
  "The design and making process",
  [
    ["Identify the need", "What problem will the product solve?"],
    ["Research and plan", "Look at examples; decide size, material and cost."],
    [
      "Draw the design",
      "Make a sketch or technical drawing with measurements.",
    ],
    ["Make a prototype", "Build a first version to test the idea."],
    ["Test and improve", "Try the prototype; correct problems."],
    [
      "Produce the final item",
      "Make the finished product to the agreed standard.",
    ],
  ],
  {
    caption:
      "Every product starts as a need and ends as a tested, finished item.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Wood and Metal Technology                                    */
/* ------------------------------------------------------------------ */

export const preTechnicalStudies7ExpandB: StrandSeed = {
  slug: "wood-and-metal-technology",
  title: "Wood and Metal Technology",
  subStrands: [
    /* ================= SUB-STRAND 1 ================= */
    {
      slug: "woodworking",
      title: "Woodworking Processes",
      description:
        "Join, cut and shape wood using common joints and processing stages.",
      concepts: [
        makeConcept({
          slug: "woodworking-joints",
          title: "Woodworking joints and their uses",
          summary:
            "Identify common joints such as butt, mortise and tenon, dovetail and mitre, and choose the right joint for a job.",
          lesson: {
            objectives: [
              "Name common woodworking joints",
              "Describe how each joint is made",
              "Choose a suitable joint for a given product",
            ],
            explanation: [
              "A joint is where two pieces of wood are joined. The best joint depends on the job: how much load it must carry, whether it must resist pulling apart, and how it will look.",
              "The butt joint is the simplest — two ends butted together and fixed with nails, screws or glue. It is quick but weak, so it suits light frames and boxes. The mortise and tenon joint is much stronger: a projecting tenon on one piece fits into a square hole (mortise) cut in the other, often reinforced with glue or a wedge. It is used for strong furniture corners.",
              "The halving joint is made by cutting each piece half-way through so they interlock in the same thickness — good for frames and cabinets. The dovetail joint has wedge-shaped tails on one piece fitting into matching pins on the other; the angled faces lock tightly, so drawers almost never pull apart. The mitre joint joins two pieces cut at 45 degrees and is used for picture frames and decorative corners. The scarf joint joins two long pieces end to end for extra length without a thick lump.",
              "Joints can be reinforced with glue, nails, screws or dowels — small wooden pegs that align and strengthen the joint. Glue alone can be strong if the surfaces are clean and clamped while it dries.",
            ],
            keyFacts: [
              {
                title: "Butt joint",
                statement: "Two ends joined directly; simple but weak.",
              },
              {
                title: "Mortise and tenon",
                statement:
                  "Tenon fits into a mortise hole; very strong for furniture.",
              },
              {
                title: "Dovetail",
                statement:
                  "Wedge-shaped interlock; resists pulling apart, used for drawers.",
              },
              {
                title: "Mitre joint",
                statement: "Two 45 degree cuts; used for frames and corners.",
              },
              {
                title: "Reinforcement",
                statement: "Glue, nails, screws or dowels strengthen joints.",
              },
            ],
            workedExample: {
              problem:
                "A learner is building a wooden drawer. Which joint is best for the drawer sides, and why?",
              steps: [
                "A drawer must resist being pulled out along its length.",
                "The dovetail joint locks with angled faces so it resists pulling apart.",
              ],
              answer:
                "Dovetail joint — its interlocking wedge shape holds the drawer sides together and resists being pulled apart",
            },
            commonMistakes: [
              "Using a weak butt joint for furniture that must carry loads",
              "Cutting mitre joints at the wrong angle — they must be exactly 45 degrees",
              "Forgetting glue needs clamping while it dries",
            ],
            realLifeLink:
              "Carpenters in Kenya use mortise and tenon and dovetail joints in furniture making; quality joints make furniture last decades.",
            diagrams: [jointsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Joint",
              statement:
                "The place where two pieces of wood are joined together.",
            },
            {
              kind: "principle",
              title: "Strength for the job",
              statement:
                "Choose a joint that carries the load and resists the forces it will face.",
            },
            {
              kind: "principle",
              title: "Reinforce joints",
              statement:
                "Use glue, nails, screws or dowels to strengthen most joints.",
            },
          ],
          questions: [
            q1(
              "pts7b-wtj-01",
              "foundation",
              "Which joint is made by fitting a projecting tenon into a square hole called a mortise?",
              mcq(
                [
                  "Butt joint",
                  "Mortise and tenon joint",
                  "Mitre joint",
                  "Scarf joint",
                ],
                1,
              ),
              "Mortise and tenon joint",
              ["Recall: a tenon fits into a mortise hole."],
            ),
            q1(
              "pts7b-wtj-02",
              "foundation",
              "Which joint is best for a picture frame corner?",
              mcq(
                [
                  "Halving joint",
                  "Butt joint",
                  "Mitre joint",
                  "Dovetail joint",
                ],
                2,
              ),
              "Mitre joint",
              ["Mitre joints use two 45 degree cuts for neat corners."],
            ),
            q1(
              "pts7b-wtj-03",
              "foundation",
              "What is a dovetail joint used for?",
              mcq(
                [
                  "Joining picture frames",
                  "Extending the length of a board",
                  "Drawer sides that must not pull apart",
                  "Light boxes and crates",
                ],
                2,
              ),
              "Drawer sides that must not pull apart",
              ["Dovetail's interlocking wedges resist pulling forces."],
            ),
            q1(
              "pts7b-wtj-04",
              "foundation",
              "In a halving joint, how much of each piece is cut away?",
              mcq(
                [
                  "One quarter",
                  "Half way through",
                  "All the way through",
                  "Only the corners",
                ],
                1,
              ),
              "Half way through",
              ["Each piece is cut half-way so they interlock."],
            ),
            q1(
              "pts7b-wtj-05",
              "foundation",
              "Which fastener is a small wooden peg used to align and strengthen a joint?",
              mcq(["Rivet", "Dowel", "Nail", "Washer"], 1),
              "Dowel",
              ["A dowel is a small wooden peg."],
            ),
            q1(
              "pts7b-wtj-06",
              "foundation",
              "Which joint joins two long pieces end to end to make a longer board?",
              mcq(
                ["Mitre joint", "Scarf joint", "Halving joint", "Butt joint"],
                1,
              ),
              "Scarf joint",
              ["A scarf joint extends length without a thick lump."],
            ),
            q1(
              "pts7b-wtj-07",
              "standard",
              "Why is a butt joint weaker than a mortise and tenon joint?",
              text([
                "the butt joint relies only on glue or nails at the end grain, while the mortise and tenon interlocks the pieces for much greater strength",
                "butt joint has little surface contact and no mechanical interlock, so it is weaker",
              ]),
              "The butt joint has little interlocking surface and relies on glue or nails; the mortise and tenon mechanically locks the pieces together",
              [
                "Compare the two joints' interlocking surfaces.",
                "State which is stronger and why.",
              ],
            ),
            q1(
              "pts7b-wtj-08",
              "standard",
              "A learner wants to build a strong table. Explain why she should avoid butt joints for the legs.",
              text([
                "butt joints are weak and the legs would loosen or break under load; mortise and tenon or halving joints are stronger for table legs",
                "legs carry heavy loads so strong interlocking joints are needed, not weak butt joints",
              ]),
              "Table legs carry heavy loads; strong joints such as mortise and tenon are needed instead of weak butt joints",
              [
                "Identify the load on table legs.",
                "Match a suitable stronger joint.",
              ],
            ),
            q1(
              "pts7b-wtj-09",
              "foundation",
              "Describe how a mitre joint is cut.",
              text([
                "each piece is cut at a 45 degree angle so the two angled faces meet to form a 90 degree corner",
                "cut both ends at 45 degrees and join them",
              ]),
              "Both pieces are cut at 45 degrees so the angled faces form a right-angle corner",
              ["State the angle of each cut.", "Explain the resulting corner."],
            ),
            q1(
              "pts7b-wtj-10",
              "standard",
              "What is the advantage of a dovetail joint over a butt joint for a drawer?",
              text([
                "the wedge-shaped tails and pins interlock so the drawer sides cannot pull apart, unlike a butt joint which relies only on glue or nails",
                "dovetails mechanically lock the sides together and resist pulling forces",
              ]),
              "Dovetails interlock mechanically and resist the pulling force that opens drawers",
              [
                "Describe the dovetail interlock.",
                "Compare with the butt joint's weakness.",
              ],
            ),
            q1(
              "pts7b-wtj-11",
              "standard",
              "Why should glue be clamped while it dries?",
              text([
                "clamping holds the joint tight so the glue spreads evenly and bonds properly; without pressure the joint can open or fail",
                "pressure during drying gives a strong, gap-free bond",
              ]),
              "Clamping presses the joint tight so the glue bonds evenly and strongly",
              [
                "State what clamping does during drying.",
                "Explain the result if it is not clamped.",
              ],
            ),
            q1(
              "pts7b-wtj-12",
              "foundation",
              "Name two ways a woodworking joint can be reinforced besides glue.",
              text([
                "nails, screws, dowels, wedges or brackets",
                "nails or screws or dowels",
              ]),
              "Nails, screws, dowels or wedges",
              ["Accept any two correct reinforcements."],
            ),
            q1(
              "pts7b-wtj-13",
              "standard",
              "A cabinet frame needs strong corners. Suggest a suitable joint and give one reason.",
              text([
                "mortise and tenon or halving joint because it interlocks the pieces and carries loads strongly",
                "mortise and tenon for its strength at corners",
              ]),
              "Mortise and tenon (or halving) joint — strong interlocking for cabinet corners",
              ["Name a strong joint.", "Give a matching reason."],
            ),
            q1(
              "pts7b-wtj-14",
              "advanced",
              "Compare a halving joint and a dovetail joint. State one job each is best suited for.",
              text([
                "halving joint: two pieces each cut half-way to interlock, good for frames and cabinets; dovetail: wedge-shaped interlock that resists pulling apart, best for drawers",
                "halving for frames and cabinets, dovetail for drawers",
              ]),
              "Halving suits frames and cabinets; dovetail suits drawers because it resists pulling apart",
              [
                "Describe how each joint is made.",
                "Match each to its best job.",
              ],
            ),
            q1(
              "pts7b-wtj-15",
              "advanced",
              "A learner is making a long shelf and has only short boards. Which joint lets him join boards end to end, and what problem must he watch for?",
              text([
                "scarf joint joins boards end to end; he must cut matching angled faces so the joint is flat and strong, avoiding a lump or weak spot",
                "scarf joint; needs well-fitting angled cuts to stay strong and flat",
              ]),
              "Scarf joint — matching angled cuts keep the join flat and strong",
              [
                "Name the joint for lengthening boards.",
                "State the key fitting problem.",
              ],
            ),
            q1(
              "pts7b-wtj-16",
              "advanced",
              "Explain why a dowel strengthens a butt joint even though it does not change the joint type.",
              text([
                "the dowel adds a mechanical pin through both pieces, increasing glue surface contact and stopping the pieces from sliding apart",
                "it adds mechanical strength and alignment to the glued butt joint",
              ]),
              "The dowel adds a mechanical pin that increases strength and alignment beyond glue alone",
              [
                "Describe what the dowel does physically.",
                "Link to joint strength.",
              ],
            ),
            q1(
              "pts7b-wtj-17",
              "advanced",
              "Design decision: a toy box lid must open and close many times. Would you choose nails or dovetail joints for its corners? Justify your choice.",
              text([
                "dovetail or mortise and tenon joints, because repeated opening stresses the corners and interlocking joints resist loosening better than nailed butt joints",
                "strong interlocking joints (dovetail or mortise and tenon) resist repeated stress better than nails",
              ]),
              "Interlocking joints such as dovetail or mortise and tenon resist repeated opening better than nailed joints",
              [
                "Identify the stress from repeated use.",
                "Choose and justify a joint type.",
              ],
            ),
            bq({
              key: "pts7b-wtj-18",
              difficulty: "standard",
              prompt:
                "List three woodworking joints and state one job each is suitable for.",
              answer: text([
                "mortise and tenon for strong furniture corners, dovetail for drawers, mitre for picture frames (also accept butt for light boxes or halving for frames)",
                "any three joints with correct matching uses",
              ]),
              finalAnswer:
                "Any three correct joints with matching uses, e.g. mortise and tenon for furniture, dovetail for drawers, mitre for frames",
              steps: [
                [
                  "Name three joints correctly.",
                  "Each correct joint earns a mark.",
                  "M1",
                ],
                [
                  "Give a correct use for each.",
                  "Award 1 mark per correct use, max 2.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any three joints from the lesson with sensible uses.",
              ],
            }),
            bq({
              key: "pts7b-wtj-19",
              difficulty: "advanced",
              prompt:
                "A carpenter must join two pieces of wood at a right angle for a strong, lasting corner. Compare a butt joint and a mortise and tenon joint and recommend one with reasons.",
              answer: text([
                "mortise and tenon recommended: the tenon fitting into the mortise gives mechanical interlocking and large glue surface, making a strong durable corner; a butt joint relies on end-grain glue or nails and is weaker",
                "mortise and tenon for its interlocking strength over the weaker butt joint",
              ]),
              finalAnswer:
                "Mortise and tenon joint — mechanically interlocks and is far stronger than a butt joint",
              steps: [
                [
                  "Describe both joints' construction.",
                  "Compare how each joins the pieces.",
                  "M1",
                ],
                [
                  "Recommend one with reasons about strength and durability.",
                  "Justify the choice.",
                  "A1",
                ],
              ],
            }),
            q1(
              "pts7b-wtj-20",
              "foundation",
              "True or false: a mitre joint is cut at 90 degrees on each piece.",
              mcq(
                [
                  "True — each piece is cut at 90 degrees",
                  "False — each piece is cut at 45 degrees",
                  "True — only the outer edges are angled",
                  "False — mitre joints are never used on frames",
                ],
                1,
              ),
              "False — each piece is cut at 45 degrees",
              [
                "Each piece is cut at 45 degrees so together they make 90 degrees.",
              ],
            ),
            q1(
              "pts7b-wtj-21",
              "standard",
              "Why is the dovetail joint still used in quality furniture today?",
              text([
                "its angled interlock mechanically resists pulling forces and glue failure, so joints last for generations",
                "it is very strong and resists being pulled apart",
              ]),
              "The mechanical interlock keeps drawers and corners tight for a very long time",
              [
                "State the mechanical advantage.",
                "Link to long-term durability.",
              ],
            ),
            q1(
              "pts7b-wtj-22",
              "advanced",
              "A student claims 'any joint is fine if you use enough glue.' Evaluate this claim with two arguments.",
              text([
                "the claim is partly wrong: glue strengthens joints but cannot replace mechanical interlocking for heavy loads or repeated stress; joint choice must match the forces the product faces",
                "glue alone is not enough for strong joints; the joint type must suit the load",
              ]),
              "Joint choice still matters: glue cannot replace mechanical strength where loads or repeated stress are high",
              [
                "Acknowledge glue's role.",
                "Give counter-arguments about load and stress.",
              ],
            ),
            q1(
              "pts7b-wtj-23",
              "foundation",
              "Which joint has wedge-shaped tails fitting into pins?",
              mcq(
                ["Butt joint", "Dovetail joint", "Mitre joint", "Scarf joint"],
                1,
              ),
              "Dovetail joint",
              ["Dovetail tails and pins interlock like wedges."],
            ),
          ],
        }),
        makeConcept({
          slug: "wood-processing-stages",
          title: "Processing wood for production",
          summary:
            "Follow the stages of turning rough timber into a finished product: marking out, cutting, planing, assembling and finishing.",
          lesson: {
            objectives: [
              "List the main stages of processing wood",
              "Explain why grain direction matters when cutting",
              "Describe safe and accurate cutting and finishing",
            ],
            explanation: [
              "Wood arrives at the workshop as rough timber or boards. Processing turns it into a finished product in stages: marking out, cutting, planing and shaping, drilling and assembling, then sanding and finishing.",
              "Marking out is the planning stage — measure carefully and draw cutting lines and joint positions on the wood with a pencil and try square. Errors here ruin the product, so the workshop rule is 'measure twice, cut once'.",
              "When cutting, saw along the marked lines and keep the blade moving steadily. Cut with the grain where possible — wood is much easier to cut with the grain and less likely to split. Planing smooths surfaces flat; chisels shape joints and clean corners. Drilling makes holes for screws, dowels and fittings.",
              "Assembly joins the pieces with glue, nails or screws. Clamps hold joints tight while glue dries. Finally, sanding smooths the surface with progressively finer paper, and finishing — oil, varnish or paint — protects the wood from moisture and wear.",
            ],
            keyFacts: [
              {
                title: "Measure twice, cut once",
                statement: "Check measurements before cutting to avoid waste.",
              },
              {
                title: "Grain direction",
                statement:
                  "Cut and plane with the grain; across the grain wood splits easily.",
              },
              {
                title: "Planing",
                statement:
                  "Removes high spots and makes surfaces flat and smooth.",
              },
              {
                title: "Sanding and finishing",
                statement:
                  "Sanding smooths; oil, varnish or paint protects the wood.",
              },
            ],
            workedExample: {
              problem:
                "Put these wood-processing steps in the correct order: assembling, marking out, sanding, cutting.",
              steps: [
                "Marking out must come first so cutting lines are known.",
                "Cutting follows marking out.",
                "Assembling joins the cut pieces.",
                "Sanding and finishing are done last.",
              ],
              answer: "Marking out → cutting → assembling → sanding",
            },
            commonMistakes: [
              "Cutting before measuring carefully, wasting good timber",
              "Planing or cutting across the grain, causing tear-out and splits",
              "Skipping sanding, leaving a rough surface that catches dirt",
            ],
            realLifeLink:
              "Furniture factories in Kenya follow the same sequence — machine cutting, assembly lines and finishing sprays — that learners practise by hand.",
            diagrams: [woodProcessFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Plan before you cut",
              statement:
                "Measure and mark all lines accurately before cutting.",
            },
            {
              kind: "principle",
              title: "Work with the grain",
              statement:
                "Cut and plane along the grain for cleaner, safer work.",
            },
            {
              kind: "principle",
              title: "Finish last",
              statement:
                "Sanding and finishing come after assembly and shaping.",
            },
          ],
          questions: [
            q1(
              "pts7b-wps-01",
              "foundation",
              "Which is the FIRST stage in processing rough wood into a product?",
              mcq(
                [
                  "Sanding",
                  "Marking out",
                  "Assembling",
                  "Finishing with paint",
                ],
                1,
              ),
              "Marking out",
              ["Measurements and cutting lines are marked before any cutting."],
            ),
            q1(
              "pts7b-wps-02",
              "foundation",
              "What does 'measure twice, cut once' mean?",
              text([
                "check all measurements carefully before making a single cut to avoid wasting wood",
                "verify measurements twice before cutting",
              ]),
              "Check measurements carefully before cutting so you do not waste wood",
              ["Explain the meaning of the rule."],
            ),
            q1(
              "pts7b-wps-03",
              "foundation",
              "Which tool is used to smooth a wooden surface flat?",
              mcq(["Hacksaw", "Plane", "Try square", "Centre punch"], 1),
              "Plane",
              ["A plane removes high spots and smooths surfaces."],
            ),
            q1(
              "pts7b-wps-04",
              "foundation",
              "When cutting wood with a saw, which direction is safer and cleaner?",
              mcq(
                [
                  "Across the grain",
                  "With the grain",
                  "At any angle",
                  "Against the grain only",
                ],
                1,
              ),
              "With the grain",
              ["Cutting with the grain is easier and less likely to split."],
            ),
            q1(
              "pts7b-wps-05",
              "foundation",
              "What is the purpose of sanding wood?",
              mcq(
                [
                  "To make the wood heavier",
                  "To smooth the surface before finishing",
                  "To join two pieces",
                  "To make the wood waterproof",
                ],
                1,
              ),
              "To smooth the surface before finishing",
              ["Sanding removes roughness and prepares for finish."],
            ),
            q1(
              "pts7b-wps-06",
              "foundation",
              "Which finish protects wood from moisture and wear?",
              mcq(
                ["Water", "Oil, varnish or paint", "Dust", "Rough sawing"],
                1,
              ),
              "Oil, varnish or paint",
              ["Finishes seal and protect the wood surface."],
            ),
            q1(
              "pts7b-wps-07",
              "standard",
              "Put these steps in order: drilling holes, marking out, planing, cutting.",
              text([
                "marking out, cutting, planing, drilling",
                "mark out, cut, plane, then drill",
              ]),
              "Marking out → cutting → planing → drilling",
              [
                "Marking out comes first; drilling is part of shaping/assembly.",
              ],
            ),
            q1(
              "pts7b-wps-08",
              "standard",
              "Why is it better to cut wood with the grain rather than across it?",
              text([
                "cutting across the grain tears and splits the wood and is harder to control; with the grain the saw cuts cleanly and safely",
                "the grain direction makes cutting easier and prevents splintering",
              ]),
              "Cutting with the grain is cleaner, easier and less likely to split the wood",
              [
                "State what happens across the grain.",
                "State the advantage of cutting with the grain.",
              ],
            ),
            q1(
              "pts7b-wps-09",
              "standard",
              "Explain why clamping is used when glue dries during assembly.",
              text([
                "clamps press the joint tight so the glue spreads evenly and bonds strongly; without them the joint can open or fail",
                "clamping keeps pieces tight while glue sets",
              ]),
              "Clamping holds the joint tight for a strong, gap-free glue bond",
              ["Describe the clamping action.", "State the result."],
            ),
            q1(
              "pts7b-wps-10",
              "standard",
              "A learner marks out a piece of wood, cuts it, but the pieces do not fit. What likely went wrong?",
              text([
                "measurements or marking were inaccurate, or the wrong joint was chosen; checking and marking carefully before cutting prevents this",
                "marking out or measuring was inaccurate",
              ]),
              "Inaccurate measuring or marking out caused the pieces not to fit",
              [
                "Identify the stage that controls fit.",
                "State the prevention.",
              ],
            ),
            q1(
              "pts7b-wps-11",
              "standard",
              "Why is sanding done before applying oil or paint?",
              text([
                "sanding smooths the surface so the finish spreads evenly and sticks well; finishing over rough wood looks poor and fails early",
                "a smooth sanded surface takes finish better",
              ]),
              "Sanding gives a smooth surface so the finish applies evenly and lasts",
              [
                "State the purpose of sanding.",
                "Link to quality of the finish.",
              ],
            ),
            q1(
              "pts7b-wps-12",
              "standard",
              "Describe the role of a try square during marking out.",
              text([
                "a try square checks that marked lines are square (90 degrees) so joints and cuts fit correctly",
                "it ensures marking lines are at right angles",
              ]),
              "A try square checks that marked lines are square for accurate joints",
              ["State what the tool checks.", "Link to accurate joints."],
            ),
            q1(
              "pts7b-wps-13",
              "foundation",
              "Name two safety rules for using a handsaw in the workshop.",
              text([
                "cut away from the body and hands, keep the blade sharp, and clamp the wood so it cannot move",
                "cut away from the body and clamp the workpiece",
              ]),
              "Cut away from the body and clamp the wood so it cannot move",
              ["Accept any two correct saw safety rules."],
            ),
            q1(
              "pts7b-wps-14",
              "advanced",
              "A batch of wooden stools comes out with rough, splintered surfaces. Trace the likely cause back through the processing stages.",
              text([
                "the surfaces were probably not planed or sanded properly — planing flattens and sanding smooths before finishing; skipping or rushing these stages leaves splinters",
                "insufficient planing or sanding caused the rough surface",
              ]),
              "Missing or rushed planing/sanding stages left the surfaces rough",
              [
                "Identify which stages smooth the surface.",
                "Explain the consequence of skipping them.",
              ],
            ),
            q1(
              "pts7b-wps-15",
              "advanced",
              "Explain the difference between planing and sanding in wood processing.",
              text([
                "planing removes thicker material to flatten and shape the wood; sanding uses abrasive paper to smooth the surface fine before finishing",
                "planing shapes and flattens; sanding smooths the surface",
              ]),
              "Planing removes material to flatten and shape; sanding smooths the surface for finishing",
              ["State what each process does.", "Compare their roles."],
            ),
            q1(
              "pts7b-wps-16",
              "advanced",
              "A furniture maker wants the grain to show on a tabletop. Which finishing method suits this and why?",
              text([
                "oil or clear varnish, because they are transparent and let the natural wood grain show while protecting the surface; paint would hide the grain",
                "oil or clear varnish shows the grain; paint hides it",
              ]),
              "Oil or clear varnish — transparent finishes show the grain while protecting the wood",
              [
                "Identify finishes that show grain.",
                "Explain why paint would not suit.",
              ],
            ),
            q1(
              "pts7b-wps-17",
              "advanced",
              "Evaluate this plan for making a wooden box: 'cut the wood, glue it together, then measure the pieces.'",
              text([
                "the plan is wrong: measuring and marking out must come BEFORE cutting and assembly; measuring after cutting is pointless and pieces will not fit",
                "measure and mark before cutting; the plan reverses the correct order",
              ]),
              "The plan is wrong — measuring and marking out must happen before cutting and assembly",
              [
                "Identify the correct stage order.",
                "Explain why the plan fails.",
              ],
            ),
            bq({
              key: "pts7b-wps-18",
              difficulty: "standard",
              prompt:
                "Arrange these wood-processing stages in the correct order and give the reason for that order.",
              answer: text([
                "marking out, cutting, planing/shaping, assembling, sanding and finishing; each stage prepares the wood for the next so errors do not compound",
                "mark out, cut, plane, assemble, sand, finish",
              ]),
              finalAnswer:
                "Marking out → cutting → planing/shaping → assembling → sanding → finishing",
              steps: [
                [
                  "List the stages in the correct sequence.",
                  "Order must start with marking out and end with finishing.",
                  "M1",
                ],
                [
                  "Give one reason for the order.",
                  "Each stage prepares for the next.",
                  "A1",
                ],
              ],
            }),
            q1(
              "pts7b-wps-19",
              "foundation",
              "What is a mortise?",
              text([
                "a square or rectangular hole cut into a piece of wood to receive a tenon",
                "the hole that receives a tenon",
              ]),
              "A square hole in wood that receives a tenon",
              ["Define mortise."],
            ),
            q1(
              "pts7b-wps-20",
              "standard",
              "Why should cutting lines be marked clearly before sawing?",
              text([
                "clear lines guide the saw so cuts are straight and accurate; unclear lines cause crooked cuts and wasted wood",
                "accurate marked lines produce straight, correct cuts",
              ]),
              "Clear marked lines guide the saw for straight, accurate cuts",
              [
                "State the function of marking lines.",
                "State the consequence of poor marking.",
              ],
            ),
            q1(
              "pts7b-wps-21",
              "advanced",
              "Two learners make the same stool. One sands with coarse then fine paper; the other only coarse paper. Predict the difference in the finished products.",
              text([
                "the learner who used coarse then fine paper gets a smoother finish that takes paint or varnish well; coarse-only sanding leaves scratches that show under the finish",
                "fine sanding gives a smooth surface; coarse-only leaves visible scratches",
              ]),
              "Coarse-then-fine sanding gives a smooth finish; coarse-only leaves scratches under the finish",
              [
                "Compare the two sanding sequences.",
                "Predict the surface quality difference.",
              ],
            ),
            q1(
              "pts7b-wps-22",
              "foundation",
              "Which tool marks a line at a right angle on wood?",
              mcq(["Saw", "Try square", "Chisel", "File"], 1),
              "Try square",
              ["A try square checks and marks right angles."],
            ),
            q1(
              "pts7b-wps-23",
              "standard",
              "Explain why wood is clamped during gluing of a joint.",
              text([
                "the clamp holds the pieces in position and presses them together so the glue bond is strong and the joint does not shift as it dries",
                "clamping keeps the joint aligned and tight while glue sets",
              ]),
              "Clamping keeps pieces aligned and pressed together for a strong glue bond",
              ["State alignment role.", "State pressure role during drying."],
            ),
          ],
        }),
      ],
    },

    /* ================= SUB-STRAND 2 ================= */
    {
      slug: "metalworking",
      title: "Metalworking Processes",
      description:
        "Work with sheet metal and fasteners; mark, cut, file, drill and shape metal parts.",
      concepts: [
        makeConcept({
          slug: "metal-sheets-and-fasteners",
          title: "Metal sheets, gauges and fasteners",
          summary:
            "Describe sheet metal gauges and choose fasteners — rivets, bolts and nuts, screws or welds — for metalwork.",
          lesson: {
            objectives: [
              "Explain what gauge means for sheet metal",
              "Distinguish rivets, bolts and nuts, screws and welds",
              "Choose a suitable fastener for a metal joining job",
            ],
            explanation: [
              "Sheet metal is metal rolled thin. Its thickness is described by a gauge number — the rule is that a lower gauge number means a THICKER sheet. So 22 gauge metal is thicker and stronger than 26 gauge. Thicker gauges resist bending and denting but are harder to cut and shape.",
              "Fasteners join metal parts. A rivet is a permanent pin hammered through two sheets — once set, it cannot be removed easily, which suits permanent joins like guttering or aircraft skins. A bolt and nut is a removable threaded fastener tightened with a spanner; it suits parts that must be opened for repair, like machine covers. A screw is turned with a screwdriver and suits light metal parts. A weld fuses the metals together with heat for the strongest permanent join.",
              "Choosing a fastener depends on whether the joint must be permanent or removable, and how much load it carries. Permanent, high-strength jobs use rivets or welds; removable maintenance joints use bolts and nuts; light fixing uses screws.",
            ],
            keyFacts: [
              {
                title: "Gauge",
                statement: "Lower gauge number = thicker sheet metal.",
              },
              {
                title: "Rivet",
                statement: "Permanent pin hammered through sheets.",
              },
              {
                title: "Bolt and nut",
                statement:
                  "Removable threaded fastener tightened with a spanner.",
              },
              {
                title: "Weld",
                statement: "Metals fused with heat; strongest permanent join.",
              },
            ],
            workedExample: {
              problem:
                "A workshop must join two sheets of roofing metal permanently. Suggest a fastener and explain why.",
              steps: [
                "Roofing must resist wind and weather for years — the join should be permanent.",
                "Rivets or welds give permanent joins; bolts would work loose and screws may pull out.",
              ],
              answer:
                "Rivets (or welds) — they make a permanent, weather-resistant join",
            },
            commonMistakes: [
              "Thinking a higher gauge number means thicker metal — it is the opposite",
              "Using bolts where a permanent join is needed, or rivets where parts must be removed",
              "Drilling holes too large for the fastener, weakening the joint",
            ],
            realLifeLink:
              "Kenyan jua kali metalworkers join roofing sheets with rivets and weld gate frames — the same fasteners learners handle in school.",
            diagrams: [metalSheetTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Gauge",
              statement:
                "A number describing sheet metal thickness; lower numbers are thicker.",
            },
            {
              kind: "principle",
              title: "Permanent or removable",
              statement:
                "Choose rivets or welds for permanent joins; bolts and nuts for removable ones.",
            },
          ],
          questions: [
            q1(
              "pts7b-mjf-01",
              "foundation",
              "In sheet metal, does a lower gauge number mean thicker or thinner metal?",
              mcq(
                ["Thinner", "Thicker", "Same thickness", "Depends on colour"],
                1,
              ),
              "Thicker",
              ["Lower gauge number = thicker sheet."],
            ),
            q1(
              "pts7b-mjf-02",
              "foundation",
              "Which fastener is hammered through two sheets to make a permanent join?",
              mcq(["Bolt and nut", "Rivet", "Screw", "Nail"], 1),
              "Rivet",
              ["A rivet is set permanently by hammering."],
            ),
            q1(
              "pts7b-mjf-03",
              "foundation",
              "Which fastener can be removed easily with a spanner?",
              mcq(["Rivet", "Weld", "Bolt and nut", "Pop rivet"], 2),
              "Bolt and nut",
              ["Bolts undo for maintenance access."],
            ),
            q1(
              "pts7b-mjf-04",
              "foundation",
              "A weld joins metal by…",
              mcq(
                [
                  "gluing the surfaces",
                  "fusing the metals together with heat",
                  "nailing the edges",
                  "clamping and waiting",
                ],
                1,
              ),
              "Fusing the metals together with heat",
              ["Welding melts and fuses the metal."],
            ),
            q1(
              "pts7b-mjf-05",
              "foundation",
              "Which gauge of sheet metal is thicker: 20 gauge or 30 gauge?",
              mcq(["20 gauge", "30 gauge", "They are equal", "Cannot tell"], 0),
              "20 gauge",
              ["Lower gauge number means thicker sheet."],
            ),
            q1(
              "pts7b-mjf-06",
              "foundation",
              "What tool tightens a bolt and nut?",
              mcq(["Hammer", "Spanner", "File", "Try square"], 1),
              "Spanner",
              ["A spanner grips and turns nuts and bolt heads."],
            ),
            q1(
              "pts7b-mjf-07",
              "standard",
              "Explain why bolts and nuts are chosen for a machine cover that must be removed for repairs.",
              text([
                "bolts and nuts are removable, so the cover can be opened for maintenance and refastened; rivets or welds would make removal impossible",
                "they allow the cover to be opened and closed again",
              ]),
              "Bolts and nuts are removable, allowing the cover to be opened for repairs",
              [
                "Identify the need for removability.",
                "Match the fastener property.",
              ],
            ),
            q1(
              "pts7b-mjf-08",
              "standard",
              "Why is thicker gauge metal preferred for roofing sheets?",
              text([
                "thicker sheets resist wind loads, denting and corrosion damage better than thin sheets; gauge numbers below about 24 are common for roofing",
                "thicker metal is stronger and more durable for roofing",
              ]),
              "Thicker sheets are stronger and resist wind, denting and rust better",
              [
                "State the mechanical advantage.",
                "Link to roofing conditions.",
              ],
            ),
            q1(
              "pts7b-mjf-09",
              "standard",
              "Compare a rivet and a weld for joining two metal sheets permanently.",
              text([
                "both give permanent joins; a weld fuses the metal into one piece and is very strong, while a rivet is a mechanical pin — quicker to make but slightly weaker at the joint",
                "weld fuses metal for maximum strength; rivet is a permanent mechanical pin",
              ]),
              "Weld fuses the metal for maximum strength; rivet is a permanent mechanical pin",
              [
                "Describe each joining method.",
                "Compare strength and permanence.",
              ],
            ),
            q1(
              "pts7b-mjf-10",
              "standard",
              "A gate frame will be welded at the corners but needs hinges that can be replaced. Suggest fasteners for each part.",
              text([
                "weld the frame corners permanently; use bolts and nuts for the hinges so they can be removed and replaced",
                "weld for permanent corners, bolts and nuts for removable hinges",
              ]),
              "Weld frame corners; bolts and nuts for the hinges",
              [
                "Assign weld to permanent joints.",
                "Assign bolts to removable parts.",
              ],
            ),
            q1(
              "pts7b-mjf-11",
              "standard",
              "Why might a sheet metal worker choose a lower gauge number for a fuel tank?",
              text([
                "lower gauge means thicker metal which is stronger and safer for containing fuel under pressure or stress",
                "thicker metal gives the strength a fuel tank needs",
              ]),
              "Thicker (lower gauge) metal provides the strength a fuel tank requires",
              ["Relate gauge to thickness.", "Link strength to the job."],
            ),
            q1(
              "pts7b-mjf-12",
              "standard",
              "What happens if a rivet hole is drilled too large for the rivet?",
              text([
                "the rivet will be loose and the joint weak; holes must match the fastener size for a tight, strong joint",
                "the joint will be loose and weak because the rivet does not fit tightly",
              ]),
              "An oversized hole leaves the rivet loose and the joint weak",
              ["State the fit problem.", "State the strength consequence."],
            ),
            q1(
              "pts7b-mjf-13",
              "standard",
              "Name one advantage and one disadvantage of welding over using bolts.",
              text([
                "welding is stronger and permanent but cannot be taken apart; bolts are removable but weaker at the joint",
                "weld is stronger but permanent; bolts allow removal",
              ]),
              "Welding is stronger and permanent but not removable; bolts allow removal but are weaker",
              ["State one advantage.", "State one disadvantage."],
            ),
            q1(
              "pts7b-mjf-14",
              "advanced",
              "A bicycle mudguard must be fixed to the frame but removed for cleaning. Choose and justify a fastener.",
              text([
                "bolts and nuts or screws, because the mudguard must be removable for cleaning; rivets or welds would make removal impossible",
                "bolts or screws — removable for cleaning",
              ]),
              "Bolts and nuts or screws — they allow the mudguard to be removed for cleaning",
              [
                "Identify the removability requirement.",
                "Choose and justify a fastener.",
              ],
            ),
            q1(
              "pts7b-mjf-15",
              "advanced",
              "Explain why sheet metal thickness (gauge) matters when choosing between bending and cutting operations.",
              text([
                "thicker (lower gauge) metal needs more force to bend and may crack if bent sharply; thin (high gauge) metal bends easily but dents and tears more easily",
                "gauge affects how easily the metal bends or cuts without damage",
              ]),
              "Gauge controls how easily metal bends or cuts — thick bends hard, thin tears easily",
              [
                "Relate gauge to thickness.",
                "Compare bending behaviour of thick vs thin.",
              ],
            ),
            q1(
              "pts7b-mjf-16",
              "advanced",
              "A water tank leaks at a welded seam. Evaluate whether rivets would have been a better choice.",
              text([
                "not necessarily: rivets also leak if poorly set and are weaker than welds for water pressure; the weld probably failed due to poor technique or corrosion — inspect the seam and reweld properly",
                "rivets are not clearly better; the weld likely failed from poor technique — a proper weld is stronger",
              ]),
              "Rivets are not clearly better; a properly made weld is stronger — the failure was likely technique or corrosion",
              [
                "Evaluate rivets vs welds for water tanks.",
                "Suggest the real cause and fix.",
              ],
            ),
            bq({
              key: "pts7b-mjf-17",
              difficulty: "standard",
              prompt:
                "Complete the table: for each job, choose a suitable fastener (rivet, bolt and nut, screw or weld) and give one reason.",
              answer: text([
                "permanent roof joint — rivet or weld (permanent, weather resistant); removable machine cover — bolt and nut (removable for repairs); light bracket — screw (simple fixing)",
                "any correct fastener-job matches with reasons",
              ]),
              finalAnswer:
                "Permanent joints use rivets or welds; removable parts use bolts and nuts; light parts use screws",
              steps: [
                [
                  "Match each job to a fastener type.",
                  "Permanent vs removable decides the choice.",
                  "M1",
                ],
                [
                  "Give one correct reason per match.",
                  "Award 1 mark per correct reason, max 2.",
                  "A1",
                ],
              ],
              notes: [
                "Accept sensible fastener choices with matching reasons.",
              ],
            }),
            q1(
              "pts7b-mjf-18",
              "foundation",
              "What does 'setting' a rivet mean?",
              text([
                "hammering or pressing the rivet so its end flattens and locks the sheets together permanently",
                "deforming the rivet end to lock the joint",
              ]),
              "Deforming the rivet's end so it locks the sheets permanently",
              ["Define setting a rivet."],
            ),
            q1(
              "pts7b-mjf-19",
              "standard",
              "Why is a weld considered stronger than a riveted joint?",
              text([
                "the weld fuses the metals into a continuous joint with no hole or gap; rivets join through holes which concentrate stress and can loosen",
                "welding fuses metal into one piece; rivets rely on pins through holes",
              ]),
              "Welding fuses the metal into one continuous piece; rivets join through holes that can concentrate stress",
              ["Describe the weld joint.", "Compare with rivet mechanics."],
            ),
            q1(
              "pts7b-mjf-20",
              "advanced",
              "Design a hinged lid for a metal tool box. Justify your choice of fastener for the hinge.",
              text([
                "bolts and nuts (or screws), because the lid must open and close repeatedly and may need removal; rivets or welds would lock it permanently",
                "bolts or screws for a removable hinge",
              ]),
              "Bolts and nuts or screws — the hinge must be removable for repeated opening",
              [
                "Identify the requirement (removable, repeated use).",
                "Choose and justify.",
              ],
            ),
            q1(
              "pts7b-mjf-21",
              "foundation",
              "Which is NOT a type of metal fastener?",
              mcq(
                ["Rivet", "Bolt", "Hinge pin", "Washer alone is a fastener"],
                3,
              ),
              "Washer alone is a fastener",
              ["A washer is a spacer, not a fastener by itself."],
            ),
            q1(
              "pts7b-mjf-22",
              "standard",
              "Why are holes for bolts usually drilled slightly larger than the bolt shank?",
              text([
                "a clearance hole lets the bolt pass freely so the nut can clamp the parts tight; if the hole matched the thread it could not assemble properly",
                "clearance holes allow the bolt to pass so parts can be clamped",
              ]),
              "Clearance holes let the bolt pass freely so the nut clamps the parts",
              [
                "Explain the clearance hole purpose.",
                "Link to assembly and clamping.",
              ],
            ),
            q1(
              "pts7b-mjf-23",
              "advanced",
              "A jua kali worker uses 26 gauge sheet for a water tank. Predict two problems and suggest a fix.",
              text([
                "thin metal dents easily and may not withstand water pressure or rusting through; use a lower gauge (thicker) sheet or add reinforcement ribs",
                "denting and weakness under pressure; use thicker gauge or reinforce",
              ]),
              "Thin gauge dents and may fail under pressure; use thicker sheet or add ribs",
              [
                "Identify two consequences of thin gauge.",
                "Suggest practical fixes.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "metalworking-operations",
          title: "Basic metalworking operations",
          summary:
            "Mark out, cut, file, drill, bend and form metal safely and accurately.",
          lesson: {
            objectives: [
              "Name the basic operations in working sheet metal",
              "Match each operation to its tool",
              "Explain safe handling of sheet metal edges",
            ],
            explanation: [
              "Metalworking follows a sequence similar to woodworking but with different tools: marking out, cutting, filing, drilling, then bending and forming.",
              "Marking out uses scribers and a centre punch — a sharp punch makes a small dent that guides the drill bit so holes start accurately. A try square ensures lines are square. Cutting thin sheet is done with tin snips; thicker bar or sheet is cut with a hacksaw. After cutting, edges are sharp and jagged — filing smooths them and removes dangerous burrs.",
              "Drilling makes holes for bolts, rivets and screws. The work is clamped in a vice so it cannot spin or move — a spinning drill can grab and injure. Bending and forming shapes the metal: sheet is clamped in a vice and bent over a former or hammer block to make angles, curves and channels.",
              "Safety is critical: sheet metal edges are razor sharp and cause severe cuts. Wear gloves and eye protection, file every cut edge, and never run a finger along a cut edge to test sharpness.",
            ],
            keyFacts: [
              {
                title: "Scriber and centre punch",
                statement: "Mark lines and start holes accurately.",
              },
              {
                title: "Tin snips / hacksaw",
                statement: "Cut thin sheet and thicker bar respectively.",
              },
              {
                title: "Filing",
                statement: "Smooths cut edges and removes burrs.",
              },
              {
                title: "Vice",
                statement:
                  "Clamps work so it cannot move or spin during drilling and bending.",
              },
            ],
            workedExample: {
              problem:
                "List the operations needed to make a simple metal bracket with two holes, in order.",
              steps: [
                "Mark out the shape and hole positions with scriber and try square.",
                "Cut the bracket shape with tin snips or hacksaw.",
                "File the edges smooth.",
                "Drill the two holes in a clamped vice.",
                "Bend to shape if needed.",
              ],
              answer: "Marking out → cutting → filing → drilling → bending",
            },
            commonMistakes: [
              "Touching freshly cut metal edges — they are extremely sharp",
              "Drilling without clamping, letting the work spin and grab the bit",
              "Skipping filing, leaving burrs that cut hands and weaken fits",
            ],
            realLifeLink:
              "Boda boda repair shops and metal fabricators in Kenya use the same hand operations — marking, snipping, filing, drilling — that learners practise safely in school.",
            diagrams: [metalOpsTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Mark before you cut",
              statement: "Mark all lines and hole centres accurately first.",
            },
            {
              kind: "principle",
              title: "Clamp before drilling or bending",
              statement:
                "Secure the work in a vice to prevent movement and injury.",
            },
            {
              kind: "principle",
              title: "File every edge",
              statement: "Smooth cut edges to remove sharp burrs.",
            },
          ],
          questions: [
            q1(
              "pts7b-mwo-01",
              "foundation",
              "Which tool makes a small dent to guide a drill bit to the right spot?",
              mcq(["Scriber", "Centre punch", "File", "Try square"], 1),
              "Centre punch",
              ["The centre punch marks the exact drilling point."],
            ),
            q1(
              "pts7b-mwo-02",
              "foundation",
              "Which tool cuts thin sheet metal?",
              mcq(["Hacksaw", "Tin snips", "Plane", "Wood chisel"], 1),
              "Tin snips",
              ["Tin snips shear thin sheet metal."],
            ),
            q1(
              "pts7b-mwo-03",
              "foundation",
              "What is the purpose of filing after cutting metal?",
              mcq(
                [
                  "To make the metal thinner",
                  "To smooth edges and remove sharp burrs",
                  "To bend the metal",
                  "To join two pieces",
                ],
                1,
              ),
              "To smooth edges and remove sharp burrs",
              ["Filing removes sharp, jagged edges."],
            ),
            q1(
              "pts7b-mwo-04",
              "foundation",
              "Why is the work clamped in a vice before drilling?",
              mcq(
                [
                  "To make drilling faster",
                  "To stop the work moving or spinning and injuring the user",
                  "To make the hole bigger",
                  "To sharpen the drill bit",
                ],
                1,
              ),
              "To stop the work moving or spinning and injuring the user",
              ["Clamping prevents movement during drilling."],
            ),
            q1(
              "pts7b-mwo-05",
              "foundation",
              "Which tool is used to mark a straight line on sheet metal?",
              mcq(["Scriber", "Plane", "Nail", "Clamp"], 0),
              "Scriber",
              ["A scriber scratches a fine accurate line."],
            ),
            q1(
              "pts7b-mwo-06",
              "foundation",
              "What safety item should be worn when handling freshly cut sheet metal?",
              mcq(
                [
                  "Sandals",
                  "Gloves and eye protection",
                  "A raincoat",
                  "Nothing special",
                ],
                1,
              ),
              "Gloves and eye protection",
              ["Cut edges are razor sharp; PPE protects hands and eyes."],
            ),
            q1(
              "pts7b-mwo-07",
              "standard",
              "Describe the correct order of operations for making a metal bracket with holes.",
              text([
                "mark out with scriber and try square, cut the shape, file the edges, then drill the holes clamped in a vice",
                "mark, cut, file, drill",
              ]),
              "Mark out → cut → file → drill (clamped in a vice)",
              ["State the sequence in order."],
            ),
            q1(
              "pts7b-mwo-08",
              "standard",
              "Why does a centre punch improve hole accuracy?",
              text([
                "it makes a small dent that stops the drill bit from wandering, so the hole starts exactly on the marked centre",
                "the dent guides the drill bit to the exact spot",
              ]),
              "The dent stops the drill bit wandering so the hole starts exactly on centre",
              [
                "Explain how the punch guides the bit.",
                "State the accuracy benefit.",
              ],
            ),
            q1(
              "pts7b-mwo-09",
              "standard",
              "Explain why tin snips are used for sheet metal but a hacksaw for bar or thick sheet.",
              text([
                "tin snips shear thin sheet cleanly by hand; thicker material needs the saw's teeth to cut through, so a hacksaw is used",
                "snips for thin sheet, hacksaw for thicker metal",
              ]),
              "Tin snips shear thin sheet; thicker metal needs a hacksaw",
              [
                "Match tool to thickness.",
                "Explain why each suits its material.",
              ],
            ),
            q1(
              "pts7b-mwo-10",
              "standard",
              "What can go wrong if you drill sheet metal without clamping it?",
              text([
                "the sheet can spin or vibrate, making the hole inaccurate, damaging the bit, or grabbing the drill and injuring the user",
                "the work can spin, ruin the hole or injure the user",
              ]),
              "The sheet can spin or vibrate, ruining the hole or injuring the user",
              ["List at least two consequences.", "Link to clamping need."],
            ),
            q1(
              "pts7b-mwo-11",
              "standard",
              "Why must every cut edge of sheet metal be filed?",
              text([
                "cut edges are razor sharp and cause severe cuts; filing smooths them and removes burrs that also weaken bolt and rivet fits",
                "filing removes sharp burrs that cut hands and weaken joints",
              ]),
              "Filing removes razor-sharp burrs that injure hands and weaken fastener fits",
              ["State the safety reason.", "State the fit/quality reason."],
            ),
            q1(
              "pts7b-mwo-12",
              "standard",
              "How is sheet metal bent into an angle or curve?",
              text([
                "the sheet is clamped in a vice and bent over a former or hammer block so it takes the desired angle or shape",
                "clamp it and bend over a former or block",
              ]),
              "Clamped in a vice and bent over a former or hammer block",
              ["Describe the clamping.", "Describe the forming tool."],
            ),
            q1(
              "pts7b-mwo-13",
              "standard",
              "A learner marks a hole centre with only a pencil line. Suggest a better marking method and explain why.",
              text([
                "use a scriber for a fine accurate line and a centre punch to dent the exact point; pencil lines wipe off and drills wander without the punch mark",
                "scriber plus centre punch for accuracy",
              ]),
              "Scriber for the line and centre punch for the hole centre — they are precise and durable",
              ["Name better marking tools.", "Explain why pencil alone fails."],
            ),
            q1(
              "pts7b-mwo-14",
              "advanced",
              "Explain why metal is marked out before any cutting, just like wood, and give one metal-specific marking tool advantage.",
              text([
                "marking out defines where to cut and drill so pieces fit and holes align; scribers and centre punches give much finer, more durable marks than pencil on shiny metal",
                "accurate marks ensure fit; scriber and punch give precise durable marks",
              ]),
              "Marking out ensures accurate cuts and holes; scribers and punches mark precisely on metal",
              [
                "State why marking comes first.",
                "Name a metal-specific marking advantage.",
              ],
            ),
            q1(
              "pts7b-mwo-15",
              "advanced",
              "A student bends thin sheet metal sharply and it cracks at the bend. Explain the cause and how to prevent it.",
              text([
                "thin (high gauge) metal cracks when bent too sharply or across the grain-like direction; bend gradually, use a thicker gauge, or anneal/heat the metal if allowed",
                "sharp bends crack thin metal; bend gradually or use thicker sheet",
              ]),
              "Sharp bends crack thin sheet; bend gradually or use thicker gauge metal",
              [
                "Identify the cause (sharp bend in thin metal).",
                "Suggest prevention.",
              ],
            ),
            q1(
              "pts7b-mwo-16",
              "advanced",
              "Compare filing and grinding as ways to finish a cut metal edge.",
              text([
                "filing removes material slowly and precisely with hand control — good for fitting and small jobs; grinding is faster for heavy stock removal but less precise and can overheat thin metal",
                "filing is precise but slow; grinding is fast but less controlled",
              ]),
              "Filing is precise and controlled but slow; grinding is fast but less precise",
              ["Describe each method.", "Compare precision and speed."],
            ),
            q1(
              "pts7b-mwo-17",
              "advanced",
              "A hole drilled in sheet metal is slightly oversized and the bolt wobbles. Diagnose and fix the problem.",
              text([
                "the drill bit was too large or the hole wandered; fix by drilling a new accurate hole with a centre punch mark in a vice, or use a correctly sized fastener",
                "hole too big or off-centre; re-drill accurately with punch mark in a vice",
              ]),
              "Hole was oversized or off-centre; re-drill accurately using a centre punch and clamped vice",
              ["Diagnose the cause.", "Give the corrective steps."],
            ),
            bq({
              key: "pts7b-mwo-18",
              difficulty: "standard",
              prompt:
                "Match each metalworking operation to its tool: marking a line, cutting thin sheet, smoothing edges, making a hole.",
              answer: text([
                "scribing/try square marks lines; tin snips cut thin sheet; file smooths edges; drill (with centre punch and vice) makes holes",
                "mark — scriber/try square; cut — tin snips; file — file; drill — drill bit",
              ]),
              finalAnswer:
                "Marking — scriber/try square; cutting — tin snips; smoothing — file; drilling — drill bit",
              steps: [
                [
                  "Match each operation to its correct tool.",
                  "Four correct matches.",
                  "M1",
                ],
                [
                  "State one reason the correct tool suits the operation.",
                  "Award for justified matching.",
                  "A1",
                ],
              ],
            }),
            q1(
              "pts7b-mwo-19",
              "foundation",
              "True or false: sheet metal edges are safe to touch right after cutting.",
              mcq(
                [
                  "True — cut edges are smooth and safe",
                  "False — they are razor sharp and must be filed",
                  "True — filing is only needed for wood",
                  "False — only aluminium edges are sharp",
                ],
                1,
              ),
              "False — they are razor sharp and must be filed",
              ["Fresh cut edges are extremely sharp."],
            ),
            q1(
              "pts7b-mwo-20",
              "standard",
              "Why is a try square used when marking out metal parts?",
              text([
                "it ensures marking lines are at right angles so bent parts and holes align correctly in assembly",
                "it keeps lines square for accurate parts",
              ]),
              "A try square keeps marking lines square so parts fit correctly",
              ["State what it checks.", "Link to assembly accuracy."],
            ),
            q1(
              "pts7b-mwo-21",
              "advanced",
              "Evaluate the claim 'a drill bit does not need a centre punch if you are careful.'",
              text([
                "the claim is risky: without a punch mark the bit wanders on smooth metal, making off-centre holes; a centre punch is cheap insurance for accuracy",
                "centre punch still needed — smooth metal makes bits wander",
              ]),
              "The centre punch is still needed — drill bits wander on smooth metal without the dent",
              ["Evaluate the claim.", "Give the technical reason."],
            ),
            q1(
              "pts7b-mwo-22",
              "foundation",
              "Which metalworking tool removes material to make a surface smooth?",
              mcq(["Scriber", "File", "Centre punch", "Tin snips"], 1),
              "File",
              ["A file abrades the surface smooth."],
            ),
            q1(
              "pts7b-mwo-23",
              "standard",
              "Explain why metal is filed before bolts or rivets are fitted.",
              text([
                "filing removes burrs so the hole and edge sit flat against the fastener; rough edges cause gaps, leaks and loose joints",
                "smooth edges let fasteners seat properly",
              ]),
              "Filing removes burrs so fasteners seat flat and joints are tight",
              [
                "State the fit problem of burrs.",
                "State the result of filing first.",
              ],
            ),
          ],
        }),
      ],
    },

    /* ================= SUB-STRAND 3 ================= */
    {
      slug: "design-measurement-and-quality",
      title: "Design, Measurement and Quality",
      description:
        "Read technical drawings, measure accurately and check finished work against a standard.",
      concepts: [
        makeConcept({
          slug: "measurement-and-technical-drawings",
          title: "Measurement and technical drawings",
          summary:
            "Use accurate measurements and read simple technical drawings: views, dimensions and centre lines.",
          lesson: {
            objectives: [
              "Measure accurately with rulers and tapes",
              "Identify front, side and top views on a drawing",
              "Read dimensions and centre lines",
            ],
            explanation: [
              "Every product starts with a plan. Technical drawings show what to make and how big it must be. Accurate measurement is the foundation — a 2 mm error repeated across ten parts becomes 20 mm of misalignment.",
              "Measurements are written in millimetres (mm). Dimension lines have arrows at each end and the number between them; extension lines connect the dimension to the part. Centre lines are long-short dashed lines marking symmetry or the centre of holes. Always measure at eye level when using a ruler or tape to avoid parallax error.",
              "A drawing shows the object from different views: the front view shows the most important face, the side view shows the profile, and the top view (plan) shows looking down. Together the views let a maker understand the full 3D shape from a flat page.",
              "The design process moves from need to finished product: identify the need, research and plan, draw the design, make a prototype, test and improve, then produce the final item. Good drawings make building easier and mistakes cheaper.",
            ],
            keyFacts: [
              {
                title: "Units",
                statement: "Drawings use millimetres (mm) unless stated.",
              },
              {
                title: "Dimension lines",
                statement:
                  "Arrows and numbers showing the measurement between two points.",
              },
              {
                title: "Centre lines",
                statement:
                  "Long-short dashes marking hole centres or symmetry.",
              },
              {
                title: "Three views",
                statement:
                  "Front, side and top views describe the whole object.",
              },
            ],
            workedExample: {
              problem:
                "A drawing shows a rectangular box 300 mm long, 200 mm wide and 150 mm high. State its three dimensions with correct units.",
              steps: [
                "Length = 300 mm.",
                "Width = 200 mm.",
                "Height = 150 mm.",
              ],
              answer: "Length 300 mm, width 200 mm, height 150 mm",
            },
            commonMistakes: [
              "Measuring from an angle (parallax) instead of eye level",
              "Confusing width and height when reading views",
              "Ignoring centre lines and drilling holes off-centre",
            ],
            realLifeLink:
              "Jua kali fabricators and furniture makers work from drawings and measurements — inaccurate drawings produce wasted materials and rejected products.",
            diagrams: [drawingViewsTable, designFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Measure at eye level",
              statement:
                "Read rulers and tapes straight on to avoid parallax error.",
            },
            {
              kind: "principle",
              title: "Views show the whole",
              statement:
                "Front, side and top views together describe a 3D object.",
            },
            {
              kind: "principle",
              title: "Design before you make",
              statement:
                "Plan, draw and prototype before producing the final item.",
            },
          ],
          questions: [
            q1(
              "pts7b-dmq-01",
              "foundation",
              "What unit is normally used for measurements on technical drawings?",
              mcq(["Centimetres", "Millimetres", "Metres only", "Inches"], 1),
              "Millimetres",
              ["Drawings use mm."],
            ),
            q1(
              "pts7b-dmq-02",
              "foundation",
              "Which view shows what an object looks like from the side?",
              mcq(["Front view", "Top view", "Side view", "Plan view"], 2),
              "Side view",
              ["The side view shows the profile."],
            ),
            q1(
              "pts7b-dmq-03",
              "foundation",
              "What do long-short dashed lines on a drawing usually mark?",
              mcq(
                [
                  "Hidden edges only",
                  "Centre lines for holes or symmetry",
                  "Cutting lines",
                  "Dimension arrows",
                ],
                1,
              ),
              "Centre lines for holes or symmetry",
              ["Centre lines mark centres and symmetry."],
            ),
            q1(
              "pts7b-dmq-04",
              "foundation",
              "Why should a ruler be read at eye level?",
              mcq(
                [
                  "It is faster",
                  "To avoid parallax error from viewing at an angle",
                  "The numbers are bigger",
                  "It saves paper",
                ],
                1,
              ),
              "To avoid parallax error from viewing at an angle",
              ["Angle viewing causes parallax error."],
            ),
            q1(
              "pts7b-dmq-05",
              "foundation",
              "What does the top view of a drawing show?",
              mcq(
                [
                  "The front of the object",
                  "Looking down on the object",
                  "The underside only",
                  "The inside structure",
                ],
                1,
              ),
              "Looking down on the object",
              ["Top view is the plan looking down."],
            ),
            q1(
              "pts7b-dmq-06",
              "foundation",
              "A dimension line shows '250' between two arrows. What does it tell the maker?",
              mcq(
                [
                  "The weight is 250 grams",
                  "The distance between the two points is 250 mm",
                  "The object has 250 parts",
                  "The drawing is 250 mm wide on paper",
                ],
                1,
              ),
              "The distance between the two points is 250 mm",
              ["Dimension numbers give the measurement in mm."],
            ),
            q1(
              "pts7b-dmq-07",
              "standard",
              "Explain the difference between a dimension line and an extension line.",
              text([
                "a dimension line carries the measurement number and arrows between two points; extension lines run from the part's edge to the dimension line to show what is being measured",
                "dimension line holds the number; extension lines connect to the part",
              ]),
              "Dimension line holds the measurement; extension lines connect it to the part's edges",
              ["Describe each line's role.", "Contrast them clearly."],
            ),
            q1(
              "pts7b-dmq-08",
              "standard",
              "Why are three views (front, side, top) needed to describe an object?",
              text([
                "one view cannot show depth and hidden features; three views together give the maker the full 3D shape and all measurements",
                "each view shows different faces; together they describe the whole object",
              ]),
              "Three views together describe the full 3D shape and features",
              [
                "State the limitation of one view.",
                "State the benefit of three views.",
              ],
            ),
            q1(
              "pts7b-dmq-09",
              "standard",
              "A drawing shows a hole whose centre is marked by a long-short dashed line. Why is this important?",
              text([
                "the centre line shows exactly where the hole must be drilled; missing it puts the hole off-centre and the part will not fit",
                "it marks the exact drilling point",
              ]),
              "The centre line marks the exact position for drilling the hole",
              [
                "State what the line indicates.",
                "State the consequence of ignoring it.",
              ],
            ),
            q1(
              "pts7b-dmq-10",
              "standard",
              "Explain parallax error when measuring.",
              text([
                "looking at a ruler or tape from an angle makes the mark appear in a different place; reading at eye level aligns the eye with the scale for an accurate reading",
                "angle viewing shifts the apparent position; eye level fixes it",
              ]),
              "Viewing from an angle shifts the apparent reading; eye level gives accuracy",
              [
                "Describe what parallax error is.",
                "State the correct technique.",
              ],
            ),
            q1(
              "pts7b-dmq-11",
              "standard",
              "List the stages of the design and making process in order.",
              text([
                "identify the need, research and plan, draw the design, make a prototype, test and improve, produce the final item",
                "need, plan, draw, prototype, test, produce",
              ]),
              "Identify need → research/plan → draw → prototype → test/improve → produce",
              ["State the sequence in order."],
            ),
            q1(
              "pts7b-dmq-12",
              "standard",
              "Why is a prototype made before producing the final product?",
              text([
                "a prototype is a trial version that reveals design or fit problems cheaply; correcting it avoids wasting materials on a flawed final product",
                "testing a prototype catches problems before full production",
              ]),
              "A prototype tests the design cheaply so faults are fixed before final production",
              [
                "State the purpose of a prototype.",
                "Link to saving materials/time.",
              ],
            ),
            q1(
              "pts7b-dmq-13",
              "foundation",
              "What information must a good technical drawing include?",
              text([
                "the views (front, side, top), dimensions with units, materials, and any special notes such as hole sizes or finishes",
                "views, dimensions, materials and notes",
              ]),
              "Views, dimensions with units, materials and notes",
              ["Accept a correct list of drawing contents."],
            ),
            q1(
              "pts7b-dmq-14",
              "advanced",
              "A maker reads '150' on a drawing but the part must fit a 140 mm gap. Explain the problem and what to check.",
              text([
                "150 mm does not fit a 140 mm gap; check whether the dimension includes allowances, confirm units (mm vs cm), or whether the drawing is for a different revision",
                "the part is 10 mm too big; check units, allowances or drawing revision",
              ]),
              "The 150 mm part cannot fit a 140 mm gap; check units, allowances or drawing version",
              ["Identify the size mismatch.", "Suggest checks before making."],
            ),
            q1(
              "pts7b-dmq-15",
              "advanced",
              "Explain why drawings should show dimensions rather than relying on the maker to measure the picture.",
              text([
                "drawings are not to scale reliably; only written dimensions give exact sizes, so measuring the picture produces wrong parts",
                "pictures are not accurate; written dimensions give exact size",
              ]),
              "Drawings are not reliably to scale; written dimensions give exact sizes",
              [
                "State why scaling a picture fails.",
                "State the role of written dimensions.",
              ],
            ),
            q1(
              "pts7b-dmq-16",
              "advanced",
              "Two learners measure the same board: one uses a worn tape with a broken end hook, the other a steel ruler. Predict whose measurement is more reliable and why.",
              text([
                "the steel ruler is more reliable; a damaged tape end adds error and tapes stretch, while a rigid steel ruler keeps its length",
                "steel ruler — damaged/stretchy tape gives wrong readings",
              ]),
              "The steel ruler is more reliable — damaged or stretchy tapes add error",
              ["Identify tool problems.", "Predict the more accurate result."],
            ),
            q1(
              "pts7b-dmq-17",
              "advanced",
              "Evaluate the shortcut 'I will draw it roughly and cut to fit on the spot.'",
              text([
                "risky: cutting to fit wastes material and produces inaccurate joints; proper marking out and drawings ensure pieces fit first time",
                "cutting to fit wastes material; measure and mark first",
              ]),
              "Cutting to fit wastes material; accurate drawings and marking out are better",
              ["Identify the shortcut's risk.", "Give the correct approach."],
            ),
            bq({
              key: "pts7b-dmq-18",
              difficulty: "standard",
              prompt:
                "A drawing of a stool shows front, side and top views with dimensions 400 mm, 350 mm and 450 mm. Explain what each view lets the maker check.",
              answer: text([
                "front view shows height and width of the seat and legs; side view shows depth and profile; top view shows the seat plan and leg positions",
                "each view checks a different face so the whole stool can be built accurately",
              ]),
              finalAnswer:
                "Front, side and top views together show the stool's full shape and let the maker verify all dimensions",
              steps: [
                [
                  "Describe what front and side views show.",
                  "Height/width and depth/profile.",
                  "M1",
                ],
                [
                  "Explain why all three views are needed.",
                  "Together they describe the whole object.",
                  "A1",
                ],
              ],
            }),
            q1(
              "pts7b-dmq-19",
              "foundation",
              "What is a prototype?",
              text([
                "a first trial version of a product made to test the design before full production",
                "a trial model to test the design",
              ]),
              "A trial version built to test the design before production",
              ["Define prototype."],
            ),
            q1(
              "pts7b-dmq-20",
              "standard",
              "Why is 'identify the need' the first stage of design?",
              text([
                "the design must solve a real problem; without a clear need the product has no purpose and wastes effort",
                "design starts from a real need or problem to solve",
              ]),
              "Design starts from a real need — without it the product has no purpose",
              [
                "State the role of the need.",
                "Explain the consequence of skipping it.",
              ],
            ),
            q1(
              "pts7b-dmq-21",
              "advanced",
              "A carpenter must make ten identical chair legs. Explain why an accurate drawing and template matter more here than for a single chair.",
              text([
                "errors multiply across ten pieces — a 2 mm mistake becomes 20 mm of mismatch; a template or drawing ensures every leg is identical",
                "errors repeat across many parts; a template ensures identical pieces",
              ]),
              "Errors multiply in quantity production; drawings and templates keep all ten legs identical",
              [
                "Explain error multiplication.",
                "State the role of template/drawing.",
              ],
            ),
            q1(
              "pts7b-dmq-22",
              "foundation",
              "Which line type on a drawing carries the measurement number?",
              mcq(
                [
                  "Centre line",
                  "Dimension line",
                  "Extension line only",
                  "Border line",
                ],
                1,
              ),
              "Dimension line",
              ["Dimension lines carry arrows and the number."],
            ),
            q1(
              "pts7b-dmq-23",
              "standard",
              "Why is 'test and improve' placed after making a prototype rather than before?",
              text([
                "you cannot test a design that does not exist yet; the prototype is tested, problems found and corrections made before final production",
                "testing needs a physical prototype to try",
              ]),
              "Testing requires a physical prototype; improvements follow testing",
              ["Explain the sequence logic.", "State what testing reveals."],
            ),
          ],
        }),
        makeConcept({
          slug: "finishing-and-quality-control",
          title: "Finishing and quality control",
          summary:
            "Apply surface finishes and inspect finished work against a standard using a make-check-improve cycle.",
          lesson: {
            objectives: [
              "Choose a suitable surface finish for a product",
              "Inspect finished work for defects",
              "Apply the make-measure-inspect-improve cycle",
            ],
            explanation: [
              "Finishing protects and improves a product. Common finishes are oil (penetrates wood, shows grain, easy to renew), varnish (hard clear coat resisting water and wear), paint (colour plus protection), polish (shiny metal surfaces) and wax (soft sheen). The right finish depends on the material and use — outdoor products need weather-resistant finishes, food-contact items need food-safe finishes.",
              "Quality control means checking work against a standard before delivery. Inspection looks for defects: rough or splintered surfaces, gaps in joints, wrong dimensions, loose fasteners, uneven finishes and sharp edges. Measuring confirms dimensions match the drawing.",
              "Quality is a cycle, not a single check: make the product, measure it against the plan, inspect for defects, improve faults, then repeat until it meets the standard. This 'make-check-improve' cycle is used in every industry from jua kali workshops to factories.",
              "A finished product that passes inspection is fit for use. Recording what was checked helps others repeat the quality — this is why work reports matter in real workshops.",
            ],
            keyFacts: [
              {
                title: "Oil",
                statement: "Penetrates wood, shows grain, easy to renew.",
              },
              {
                title: "Varnish",
                statement: "Hard clear coat resisting water and wear.",
              },
              { title: "Paint", statement: "Colour and protection together." },
              {
                title: "Quality cycle",
                statement:
                  "Make, measure, inspect, improve — repeat until standard met.",
              },
            ],
            workedExample: {
              problem:
                "A wooden stool has been assembled. List three checks before it is sold.",
              steps: [
                "Check all joints are tight and glued properly.",
                "Check dimensions and stability — does it wobble?",
                "Check the finish is smooth and the surface is clean.",
              ],
              answer:
                "Check joint tightness, stability/dimensions and surface finish quality",
            },
            commonMistakes: [
              "Finishing over dust or rough surfaces, trapping dirt under the coat",
              "Delivering work without measuring or inspecting first",
              "Using indoor finishes on outdoor products, which fail in weather",
            ],
            realLifeLink:
              "Kenya Bureau of Standards (KEBS) inspection and jua kali quality checks both follow make-check-improve thinking — products must meet a standard before sale.",
            diagrams: [finishTable, qualityCycle],
          },
          principles: [
            {
              kind: "principle",
              title: "Match finish to use",
              statement:
                "Choose a finish suited to the material and where the product will live.",
            },
            {
              kind: "principle",
              title: "Inspect before delivery",
              statement:
                "Check dimensions and defects before the product leaves the workshop.",
            },
            {
              kind: "principle",
              title: "Quality is a cycle",
              statement:
                "Make, measure, inspect and improve until the standard is met.",
            },
          ],
          questions: [
            q1(
              "pts7b-fqc-01",
              "foundation",
              "Which finish shows the natural grain of wood while protecting it?",
              mcq(["Paint", "Oil or clear varnish", "Mud", "Grease"], 1),
              "Oil or clear varnish",
              ["Transparent finishes show grain."],
            ),
            q1(
              "pts7b-fqc-02",
              "foundation",
              "What is quality control?",
              mcq(
                [
                  "Making products quickly",
                  "Checking work against a standard before delivery",
                  "Selling products cheaply",
                  "Using expensive materials",
                ],
                1,
              ),
              "Checking work against a standard before delivery",
              ["QC verifies products meet the required standard."],
            ),
            q1(
              "pts7b-fqc-03",
              "foundation",
              "Which finish is best for a wooden kitchen table that must resist water spills?",
              mcq(["Oil only", "Varnish or paint", "Wax only", "No finish"], 1),
              "Varnish or paint",
              ["Hard coats resist water and wear."],
            ),
            q1(
              "pts7b-fqc-04",
              "foundation",
              "In the make-check-improve cycle, what comes after 'make'?",
              mcq(["Sell", "Measure", "Paint", "Throw away"], 1),
              "Measure",
              ["Measure checks dimensions against the plan."],
            ),
            q1(
              "pts7b-fqc-05",
              "foundation",
              "Which is a defect to look for during inspection?",
              mcq(
                [
                  "A smooth even finish",
                  "Loose joints or rough splintered surfaces",
                  "Accurate dimensions",
                  "Tight screws",
                ],
                1,
              ),
              "Loose joints or rough splintered surfaces",
              ["Defects are faults like loose joints and rough surfaces."],
            ),
            q1(
              "pts7b-fqc-06",
              "foundation",
              "What should be done to a wooden surface before applying varnish?",
              mcq(
                [
                  "Wet it",
                  "Sand it smooth",
                  "Paint it first",
                  "Leave dust on it",
                ],
                1,
              ),
              "Sand it smooth",
              ["Sanding prepares the surface for finish."],
            ),
            q1(
              "pts7b-fqc-07",
              "standard",
              "Explain why an outdoor bench should not be finished with plain oil alone.",
              text([
                "outdoor products face rain and sun; oil alone wears off and does not resist weather — a varnish, paint or weatherproof finish is needed",
                "oil alone is not weather-resistant for outdoor use",
              ]),
              "Plain oil is not weather-resistant; outdoor products need varnish, paint or a weatherproof finish",
              ["State outdoor conditions.", "Match a suitable finish."],
            ),
            q1(
              "pts7b-fqc-08",
              "foundation",
              "List three defects an inspector should check for on a wooden chair.",
              text([
                "loose joints, wobbly or uneven legs, rough or splintered surfaces, gaps, wrong dimensions, damaged finish",
                "loose joints, rough surfaces, wobbly legs (any three valid defects)",
              ]),
              "Any three: loose joints, rough surfaces, wobble, gaps, wrong size, damaged finish",
              ["Accept any three correct defects."],
            ),
            q1(
              "pts7b-fqc-09",
              "standard",
              "Why is measuring part of quality control?",
              text([
                "measurements confirm the product matches the drawing; a product can look fine but be the wrong size and useless",
                "measuring verifies dimensions match the standard",
              ]),
              "Measuring confirms dimensions match the required standard",
              [
                "State what measuring verifies.",
                "Give an example of a size fault.",
              ],
            ),
            q1(
              "pts7b-fqc-10",
              "standard",
              "Compare oil and paint as wood finishes.",
              text([
                "oil penetrates wood, shows grain and is easy to renew but offers less protection; paint gives colour and a tougher protective coat but hides the grain",
                "oil shows grain and is renewable; paint colours and protects but hides grain",
              ]),
              "Oil shows grain and renews easily but protects less; paint colours and protects better but hides grain",
              [
                "Describe each finish's properties.",
                "Compare protection and appearance.",
              ],
            ),
            q1(
              "pts7b-fqc-11",
              "standard",
              "A metal gate has sharp burrs on its edges after welding. Is it ready for sale? Explain.",
              text([
                "no — sharp burrs cut users and indicate unfinished work; file or grind the edges smooth and inspect the welds before delivery",
                "not ready; burrs must be filed off and welds checked",
              ]),
              "Not ready — burrs must be filed and welds inspected first",
              ["Identify the defects.", "State required improvements."],
            ),
            q1(
              "pts7b-fqc-12",
              "standard",
              "Why does the quality cycle repeat instead of checking only once?",
              text([
                "fixing one fault can reveal another; repeating make-measure-inspect-improve until the standard is met ensures all defects are found and corrected",
                "corrections may introduce new faults; repeat until standard met",
              ]),
              "Repeating catches faults introduced by earlier fixes until the standard is met",
              [
                "Explain why one check may not be enough.",
                "State the stopping condition.",
              ],
            ),
            q1(
              "pts7b-fqc-13",
              "standard",
              "What is the correct order of finishing a wooden product?",
              text([
                "sand the surface smooth, clean off dust, then apply the chosen finish (oil, varnish or paint), then inspect",
                "sand, clean, finish, inspect",
              ]),
              "Sand → clean → apply finish → inspect",
              ["State the sequence in order."],
            ),
            q1(
              "pts7b-fqc-14",
              "advanced",
              "A batch of painted chairs shows bubbles and peeling after one month. Diagnose possible causes.",
              text([
                "likely causes: the wood was not sanded or was damp, dust was not cleaned off before painting, or the wrong paint was used; fix by sanding, drying and repainting properly",
                "poor preparation — damp wood, dust or wrong paint caused the failure",
              ]),
              "Poor preparation (damp wood, dust, wrong paint) caused the peeling",
              ["List at least two possible causes.", "Suggest the remedy."],
            ),
            q1(
              "pts7b-fqc-15",
              "advanced",
              "Explain why food-contact products such as chopping boards need special finishes.",
              text([
                "ordinary paints and varnishes can be toxic or flake into food; food-safe finishes like mineral oil are used so nothing harmful transfers to food",
                "food-safe finishes avoid toxic transfer into food",
              ]),
              "Food-safe finishes like mineral oil prevent toxic transfer into food",
              [
                "State the risk of ordinary finishes.",
                "Name a suitable alternative.",
              ],
            ),
            q1(
              "pts7b-fqc-16",
              "advanced",
              "Evaluate 'if it looks good, it is good quality.'",
              text([
                "appearance alone is not enough: a product can look fine but have wrong dimensions, loose joints or weak construction; quality requires measuring and inspection against the standard",
                "looks can deceive; measure and inspect to confirm quality",
              ]),
              "Appearance alone is insufficient — measuring and inspection against the standard are needed",
              [
                "Give a counter-example.",
                "State what true quality checking involves.",
              ],
            ),
            q1(
              "pts7b-fqc-17",
              "advanced",
              "Design a simple inspection checklist for a finished wooden stool (at least four items).",
              text([
                "check all joints tight and glued, check legs level so it stands without wobbling, check dimensions match the drawing, check surface is smooth and finish even, check for splinters or sharp edges",
                "any four correct inspection items for a stool",
              ]),
              "Any four: joints tight, stable/no wobble, correct dimensions, smooth surface, even finish, no splinters",
              ["Award for each correct checklist item."],
            ),
            bq({
              key: "pts7b-fqc-18",
              difficulty: "standard",
              prompt:
                "Match each product to a suitable finish and give one reason: outdoor bench, kitchen table, bicycle chain, decorative carving.",
              answer: text([
                "outdoor bench — paint or varnish (weather resistance); kitchen table — varnish (water resistant, shows grain); bicycle chain — oil or grease (lubrication and rust protection); carving — oil or wax (shows detail, easy to maintain)",
                "any correct finish-use matches with reasons",
              ]),
              finalAnswer:
                "Match each product to a finish suited to its material and use",
              steps: [
                [
                  "Match each product to a finish.",
                  "Correct match per product.",
                  "M1",
                ],
                [
                  "Give a reason for each match.",
                  "Award 1 mark per correct reason, max 2.",
                  "A1",
                ],
              ],
              notes: ["Accept sensible finishes with matching reasons."],
            }),
            q1(
              "pts7b-fqc-19",
              "foundation",
              "Which finish gives a hard, clear, water-resistant coat on wood?",
              mcq(["Oil", "Varnish", "Wax", "Water"], 1),
              "Varnish",
              ["Varnish is a hard clear protective coat."],
            ),
            q1(
              "pts7b-fqc-20",
              "standard",
              "Why should dust be cleaned off a surface before painting or varnishing?",
              text([
                "dust under the finish causes bumps, weak spots and an uneven coat; a clean surface lets the finish bond properly",
                "dust ruins the finish coat and prevents proper bonding",
              ]),
              "Dust causes bumps and weak spots; cleaning lets the finish bond evenly",
              [
                "State what dust does to the finish.",
                "State the correct preparation.",
              ],
            ),
            q1(
              "pts7b-fqc-21",
              "advanced",
              "A student finishes a product, inspects it once, finds one fault, fixes it and sells it. Critique this against the quality cycle.",
              text([
                "the fix may have introduced new faults; the cycle requires re-measuring and re-inspecting after every improvement until the standard is fully met",
                "must re-check after fixing; one inspection is not enough",
              ]),
              "The product must be re-measured and re-inspected after fixing until it fully meets the standard",
              ["Identify the missing step.", "State the correct cycle rule."],
            ),
            q1(
              "pts7b-fqc-22",
              "foundation",
              "What does 'fit for use' mean for a finished product?",
              mcq(
                [
                  "It looks expensive",
                  "It meets the standard and works safely for its purpose",
                  "It was made quickly",
                  "It uses the best materials",
                ],
                1,
              ),
              "It meets the standard and works safely for its purpose",
              ["Fit for use means it meets the standard safely."],
            ),
            q1(
              "pts7b-fqc-23",
              "standard",
              "Why keep a record of what was checked during inspection?",
              text([
                "records help others repeat the quality checks, track recurring faults and prove the product met the standard",
                "records allow consistent checking and trace faults",
              ]),
              "Records help repeat quality checks and track faults over time",
              [
                "State one benefit of recording.",
                "Link to consistency or fault tracking.",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
