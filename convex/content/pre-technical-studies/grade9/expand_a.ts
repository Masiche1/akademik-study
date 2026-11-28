import { bq, flow, makeConcept, mcq, num, q1, ring, table } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";

/* Free-text answer helper (variadic form used by the other expand files). */
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* KICD Grade 9 Pre-Technical Studies (Junior School) — expansion strand.
 * New strand: Materials Processing and Production Technology —
 * metalworking and joining, wood and plastic processing, power tools and
 * safe use, the production process, energy in machines, and quality control.
 * Question keys are prefixed "pts9a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const metalTable = table(
  ["Process", "What it does", "Tool or method"],
  [
    ["Marking out", "Lines and shapes are marked on the metal", "Scribers, punches, squares"],
    ["Cutting", "Metal is separated into pieces", "Hacksaw, tin snips, cutting torch"],
    ["Filing and grinding", "Edges are smoothed and shaped", "Files, emery cloth, grinders"],
    ["Bending and forming", "Metal is shaped without breaking it", "Vices, bending jigs, presses"],
    ["Joining", "Pieces are fastened together", "Rivets, soldering, welding, bolts"],
    ["Finishing", "Surface is cleaned and protected", "Painting, polishing, galvanising"],
  ],
  "Common metalworking processes",
);

const metalFlow = flow(
  "Steps in making a metal product",
  [
    ["Select material", "Choose the right metal sheet or bar."],
    ["Mark out", "Measure and mark cutting lines and holes."],
    ["Cut and shape", "Cut pieces and bend or form them."],
    ["Join parts", "Rivet, solder, weld or bolt the pieces."],
    ["Finish", "Grind, polish, paint or coat the surface."],
  ],
  { caption: "Each stage must be done accurately for a good product." },
);

const woodTable = table(
  ["Wood processing stage", "What happens"],
  [
    ["Felling", "Trees are cut and logs are taken to the sawmill"],
    ["Sawing", "Logs are cut into boards and planks"],
    ["Seasoning", "Moisture is dried out so wood does not warp or rot"],
    ["Preservation", "Chemicals protect wood from insects and decay"],
    ["Machining", "Planing, sanding and shaping to size"],
    ["Finishing", "Varnish, paint or polish is applied"],
  ],
  "Processing timber into usable wood",
);

const plasticTable = table(
  ["Plastic joining / forming method", "How it works", "Use"],
  [
    ["Adhesive bonding", "Glue joins two plastic parts", "Repairing toys and containers"],
    ["Heat welding", "Hot plastic melts and fuses the joint", "Pipes, tanks and sheets"],
    ["Injection moulding", "Molten plastic is forced into a mould", "Mass-producing small parts"],
    ["Blow moulding", "Air inflates molten plastic inside a mould", "Bottles and containers"],
    ["Thermoforming", "Heated plastic sheet is shaped over a mould", "Trays, cups and packaging"],
  ],
  "Plastic joining and forming methods",
);

const powerToolsTable = table(
  ["Power tool", "What it does", "Main safety rule"],
  [
    ["Power drill", "Drills holes and drives screws", "Clamp the work and wear eye protection"],
    ["Jigsaw / circular saw", "Cuts wood, metal or plastic", "Keep hands clear of the blade"],
    ["Angle grinder", "Cuts and grinds metal", "Use a guard and face shield"],
    ["Belt sander", "Smooths surfaces quickly", "Move with the grain and secure the work"],
    ["Heat gun", "Softens paint or plastic", "Keep away from flammable materials"],
  ],
  "Common power tools and safety",
);

const safetyFlow = flow(
  "Safe use of a power tool",
  [
    ["Inspect", "Check the tool, cable and guard before starting."],
    ["Prepare", "Clamp the work, wear PPE and clear the area."],
    ["Operate", "Start slowly and keep hands away from moving parts."],
    ["Switch off", "Turn off and unplug the tool after use."],
    ["Store", "Clean the tool and return it to its place."],
  ],
  { caption: "Most workshop accidents happen when safety steps are skipped." },
);

const prodFlow = flow(
  "Stages of a production process",
  [
    ["Material selection", "Choose materials that suit the product."],
    ["Marking out", "Measure and mark the material to size."],
    ["Cutting and shaping", "Cut, bend, drill or form the parts."],
    ["Joining", "Fix parts together by nails, glue, rivets or welds."],
    ["Finishing", "Sand, paint, polish or coat the product."],
    ["Inspection", "Check the product against the drawing or plan."],
  ],
  { caption: "A production process turns raw material into a finished product." },
);

const finishTable = table(
  ["Finishing method", "What it does", "Example product"],
  [
    ["Sanding / filing", "Smooths rough edges", "Wooden spoon, metal bracket"],
    ["Painting", "Protects and colours the surface", "School desk, gate"],
    ["Polishing", "Gives a shiny smooth surface", "Metal handle, jewellery"],
    ["Varnishing", "Seals and protects wood", "Door, chair, table"],
    ["Galvanising", "Zinc coating stops rust", "Roofing sheets, nails"],
  ],
  "Common finishing methods",
);

const energyTable = table(
  ["Energy source", "Energy supplied to the machine", "Example machine"],
  [
    ["Electricity (mains)", "Electrical energy", "Electric drill, sander, grinder"],
    ["Battery", "Chemical energy", "Cordless drill, torch"],
    ["Fuel (petrol, diesel)", "Chemical energy", "Generator, water pump, tractor"],
    ["Muscle power", "Mechanical energy", "Hand drill, manual lathe"],
    ["Solar panel", "Light energy converted to electrical", "Solar lamp, solar pump"],
  ],
  "Energy sources for machines",
);

const energyFlow = flow(
  "How energy runs a machine",
  [
    ["Energy source", "Mains, battery, fuel or muscle supplies energy."],
    ["Conversion", "The machine converts it to the needed form."],
    ["Useful work", "The machine does work — cutting, drilling, lifting."],
    ["Waste heat and noise", "Some energy is lost as heat and sound."],
  ],
  { caption: "No machine uses all the energy it receives." },
);

const qcTable = table(
  ["Check", "What is inspected", "Tool used"],
  [
    ["Dimension check", "Length, width and hole sizes match the drawing", "Ruler, calipers, gauge"],
    ["Visual check", "Surface finish, colour and defects", "Eyes, magnifying glass"],
    ["Fit check", "Parts assemble correctly", "Trial assembly"],
    ["Function check", "The product works as intended", "Testing run"],
    ["Safety check", "No sharp edges, loose parts or hazards", "Inspection checklist"],
  ],
  "Quality control checks",
);

const qcRing = ring(
  "Quality control cycle",
  [
    ["Inspect", "Check the product against the standard."],
    ["Accept", "Good products pass to the next stage."],
    ["Reject", "Defective products are set aside."],
    ["Correct", "Defects are fixed or the process is adjusted."],
  ],
  { caption: "Inspection feeds back into correction until quality is met.", centre: "Quality" },
);

/* ------------------------------------------------------------------ */
/* Strand: Materials Processing and Production Technology              */
/* ------------------------------------------------------------------ */

export const preTechnicalStudies9ExpandA: StrandSeed = {
  slug: "production-and-materials-technology",
  title: "Production Technology and Materials Processing",
  subStrands: [
    {
      slug: "materials-processing",
      title: "Materials Processing",
      description:
        "Describe how metals, timber and plastics are processed and joined into useful products.",
      concepts: [
        makeConcept({
          slug: "metalworking-and-joining",
          title: "Metalworking and joining processes",
          summary:
            "Describe cutting, bending, joining and finishing processes used on metals.",
          lesson: {
            objectives: [
              "Name common metals used in production",
              "Describe the main metalworking processes",
              "Explain common methods of joining metal",
            ],
            explanation: [
              "Metalworking turns metal sheets and bars into useful products. Common metals are mild steel, aluminium, copper and galvanized iron. Before working, metal is marked out with scribers, punches and squares so measurements are accurate.",
              "Cutting separates metal using hacksaws, tin snips or cutting torches. Filing and grinding smooth rough edges and shape the metal. Bending and forming shape metal without breaking it using vices, jigs and presses. Joining fastens pieces together — by rivets, soldering, welding or bolts and nuts.",
              "Finishing protects and improves the surface: painting, polishing or galvanising stops rust. Each process must be done in order — marking out first, then cutting and shaping, then joining, then finishing. Mistakes early in the process are hard to correct later.",
            ],
            keyFacts: [
              {
                title: "Marking out",
                statement: "Measuring and marking lines before cutting metal.",
              },
              {
                title: "Joining methods",
                statement: "Rivets, soldering, welding, bolts and nuts.",
              },
              {
                title: "Finishing",
                statement: "Painting, polishing or galvanising protects metal from rust.",
              },
              {
                title: "Order of work",
                statement: "Mark out, cut and shape, join, then finish.",
              },
            ],
            workedExample: {
              problem:
                "A technician is making a metal gate. In what order should the processes be done?",
              steps: [
                "Mark out the frame and bars on the metal sheets.",
                "Cut and bend the pieces, join them with welds, then paint the gate.",
              ],
              answer: "Mark out → cut and shape → join → finish",
            },
            commonMistakes: [
              "Joining parts before checking measurements — errors become permanent",
              "Forgetting to finish metal — unprotected steel rusts quickly",
              "Using the wrong cutting tool for thick metal",
            ],
            realLifeLink:
              "Kenyan jua kali workshops use hacksaws, welders and angle grinders to make gates, burglar bars, sufurias and school furniture frames.",
            diagrams: [metalTable, metalFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Metalworking",
              statement:
                "The processes of cutting, shaping, joining and finishing metal into products.",
            },
            {
              kind: "principle",
              title: "Order of processes",
              statement:
                "Mark out first, then cut and shape, join and finally finish.",
            },
            {
              kind: "property",
              title: "Joining",
              statement:
                "Permanent joints use rivets, solder or welds; temporary joints use bolts.",
            },
          ],
          questions: [
            q1(
              "pts9a-metal-01",
              "foundation",
              "Which metal is most commonly used for gates and burglar bars in Kenya?",
              mcq(
                ["Copper", "Mild steel", "Lead", "Zinc alone"],
                1,
              ),
              "Mild steel",
              [
                "Mild steel is strong, cheap and easy to weld and shape.",
                "Recall common production metals.",
              ],
            ),
            q1(
              "pts9a-metal-02",
              "foundation",
              "What is the first step in making a metal product?",
              mcq(
                ["Painting it", "Marking out measurements", "Welding parts", "Selling it"],
                1,
              ),
              "Marking out measurements",
              [
                "Lines and holes are marked before any cutting.",
                "Check the metalworking table.",
              ],
            ),
            q1(
              "pts9a-metal-03",
              "foundation",
              "Which tool is used to cut a metal bar by hand?",
              mcq(["Hacksaw", "Paint brush", "Sewing needle", "Garden trowel"], 0),
              "Hacksaw",
              [
                "A hacksaw cuts metal with a toothed blade.",
                "Match tool to material.",
              ],
            ),
            q1(
              "pts9a-metal-04",
              "foundation",
              "Which joining method melts a filler metal to join two pieces?",
              mcq(["Riveting", "Soldering", "Nailing", "Gluing"], 1),
              "Soldering",
              [
                "Soldering uses a melted filler metal to join parts.",
                "Recall joining methods.",
              ],
            ),
            q1(
              "pts9a-metal-05",
              "foundation",
              "Why is metal finished after joining?",
              mcq(
                [
                  "To make it heavier",
                  "To protect it from rust and improve appearance",
                  "To make it bendable",
                  "To make it magnetic",
                ],
                1,
              ),
              "To protect it from rust and improve appearance",
              [
                "Paint, polish or galvanising stops rust.",
                "Link finishing to protection.",
              ],
            ),
            q1(
              "pts9a-metal-06",
              "foundation",
              "Which process smooths rough edges on cut metal?",
              mcq(["Drilling", "Filing and grinding", "Casting", "Galvanising"], 1),
              "Filing and grinding",
              [
                "Files and grinders remove sharp rough edges.",
                "Recall the finishing-of-edges process.",
              ],
            ),
            q1(
              "pts9a-metal-07",
              "foundation",
              "Rivets are used mainly to —",
              mcq(
                [
                  "measure metal",
                  "join metal sheets permanently",
                  "paint metal",
                  "bend metal",
                ],
                1,
              ),
              "join metal sheets permanently",
              [
                "A rivet is a permanent mechanical fastener.",
                "Recall the purpose of rivets.",
              ],
            ),
            q1(
              "pts9a-metal-08",
              "foundation",
              "Which of these is a temporary fastener for metal?",
              mcq(["Rivet", "Weld bead", "Bolt and nut", "Solder joint"], 2),
              "Bolt and nut",
              [
                "Bolts can be removed; rivets, welds and solder are permanent.",
                "Distinguish temporary from permanent joints.",
              ],
            ),
            q1(
              "pts9a-metal-09",
              "foundation",
              "Galvanising protects metal by —",
              mcq(
                [
                  "painting it thickly",
                  "coating it with zinc",
                  "heating it",
                  "hammering it",
                ],
                1,
              ),
              "coating it with zinc",
              [
                "A zinc coating stops rust reaching the steel.",
                "Recall galvanising.",
              ],
            ),
            q1(
              "pts9a-metal-10",
              "foundation",
              "What tool is used to mark straight lines on metal before cutting?",
              mcq(["Scriber and square", "Paint roller", "Hammer", "Welding mask"], 0),
              "Scriber and square",
              [
                "Scribers and squares mark accurate cutting lines.",
                "Recall marking out tools.",
              ],
            ),
            q1(
              "pts9a-metal-11",
              "standard",
              "Explain why marking out must be done before cutting metal.",
              text(
                "marking out ensures measurements are accurate so the cut pieces fit together correctly; cutting without marks wastes material and causes errors",
                "so pieces are cut to the correct size and fit together",
              ),
              "So pieces are cut to the correct size and fit together",
              [
                "Accurate marks prevent wasted material and bad fits.",
                "Link marking to accuracy.",
              ],
            ),
            q1(
              "pts9a-metal-12",
              "standard",
              "State two differences between welding and riveting.",
              text(
                "welding melts and fuses the metal while riveting joins with a mechanical pin; welding needs equipment and skill while riveting is simpler",
                "welding fuses metal; riveting uses pins and needs no heat",
              ),
              "Welding fuses metal with heat; riveting joins with pins",
              [
                "Compare the joining mechanism of each method.",
                "Give any two valid differences.",
              ],
            ),
            q1(
              "pts9a-metal-13",
              "standard",
              "A welder joins two steel bars. Which stage of metalworking does this belong to?",
              mcq(["Marking out", "Joining", "Finishing", "Felling"], 1),
              "Joining",
              [
                "Welding is a method of joining metal parts.",
                "Match the process to its stage.",
              ],
            ),
            q1(
              "pts9a-metal-14",
              "standard",
              "Why is mild steel preferred over copper for structural gates?",
              text(
                "mild steel is stronger and cheaper than copper, and it welds easily; copper is softer and more expensive",
                "steel is stronger and cheaper and easier to weld",
              ),
              "Mild steel is stronger, cheaper and easier to weld",
              [
                "Compare strength, cost and workability of the metals.",
                "Reason from material properties.",
              ],
            ),
            q1(
              "pts9a-metal-15",
              "standard",
              "Describe what happens during the filing and grinding stage.",
              text(
                "files and grinders remove sharp edges and rough surfaces left after cutting, shaping the metal smoothly",
                "rough edges and burrs are smoothed off",
              ),
              "Rough edges and burrs are smoothed off",
              [
                "Filing and grinding prepare edges for safe handling and finishing.",
                "Recall the edge-finishing process.",
              ],
            ),
            q1(
              "pts9a-metal-16",
              "advanced",
              "A student cuts a metal sheet before marking the measurements. Explain the likely problem.",
              text(
                "the pieces will probably be the wrong size or shape and may not fit together, wasting material",
                "pieces may not fit together and material is wasted",
              ),
              "Pieces may be wrong sizes and may not fit; material is wasted",
              [
                "Skipping marking out leads to inaccurate cuts.",
                "Infer the consequence of wrong order.",
              ],
            ),
            q1(
              "pts9a-metal-17",
              "standard",
              "Name two tools used for marking out on metal.",
              text(
                "scriber and punch; also square and centre punch",
                "scriber, punch, square, marking gauge",
              ),
              "Scriber, punch and square",
              [
                "Marking tools include scribers, punches and squares.",
                "Give any two correct tools.",
              ],
            ),
            q1(
              "pts9a-metal-18",
              "standard",
              "Why is a vice used when bending metal?",
              text(
                "the vice clamps the metal firmly so it can be bent accurately without slipping",
                "to hold the metal firmly while bending",
              ),
              "To hold the metal firmly while bending",
              [
                "Clamping prevents the metal moving during bending.",
                "Link tool to function.",
              ],
            ),
            q1(
              "pts9a-metal-19",
              "advanced",
              "A metal bucket begins to rust after one rainy season. Explain two ways the manufacturer could have prevented this.",
              text(
                "apply a protective coating such as galvanising or paint; use a rust-resistant metal or alloy",
                "galvanise or paint the metal; use stainless or alloy steel",
              ),
              "Galvanising or painting the metal, or using a rust-resistant alloy",
              [
                "Barriers like zinc or paint stop water and air reaching steel.",
                "Give any two valid prevention methods.",
              ],
            ),
            q1(
              "pts9a-metal-20",
              "advanced",
              "Compare soldering and welding for joining thin metal sheets in a school workshop. Which is safer and why?",
              text(
                "soldering is safer for thin sheets because it uses lower heat; welding can burn through thin metal and needs more skill and protection",
                "soldering; lower heat is safer for thin metal",
              ),
              "Soldering is safer for thin sheets because it uses lower heat",
              [
                "Weigh heat intensity and skill required for each method.",
                "Justify the choice.",
              ],
            ),
            q1(
              "pts9a-metal-21",
              "advanced",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Filing", "Finishing", "Sawing", "Drilling"], 1),
              "Finishing",
              [
                "Finishing with paint or galvanising protects metal from rust.",
                "Match the process to its purpose.",
              ],
              table(
                ["Process", "Purpose"],
                [
                  ["Marking out", "Measure before cutting"],
                  ["Joining", "Fix parts together"],
                  ["?", "Protect from rust"],
                ],
              ),
            ),
            bq({
              key: "pts9a-metal-22",
              difficulty: "standard",
              prompt:
                "A class is making a metal tray. State two correct joining methods and one finishing method they could use.",
              answer: text(
                "joining: rivets or soldering or welding or bolts; finishing: painting or polishing or galvanising",
                "any two join methods plus any one finish method",
              ),
              finalAnswer:
                "Any two of rivets, soldering, welding, bolts; plus painting, polishing or galvanising",
              steps: [
                ["Name two joining methods", "Rivets, soldering, welding or bolts.", "M1"],
                ["Name one finishing method", "Painting, polishing or galvanising.", "A1"],
              ],
              notes: ["Accept any correct examples from the metalworking table."],
            }),
            bq({
              key: "pts9a-metal-23",
              difficulty: "advanced",
              prompt:
                "Explain why a metal product that skips the marking out stage often fails quality inspection.",
              answer: text(
                "without accurate marks the pieces are cut to wrong sizes so they do not fit or align, and the product fails dimension and fit checks",
                "wrong sizes mean parts do not fit and inspection fails",
              ),
              finalAnswer:
                "Pieces cut without marks are the wrong size, so parts do not fit and inspection fails",
              steps: [
                ["Explain the role of marking out", "It sets accurate dimensions for cutting.", "M1"],
                ["Link to inspection failure", "Wrong sizes cause failed dimension and fit checks.", "A1"],
              ],
            }),
            bq({
              key: "pts9a-metal-24",
              difficulty: "standard",
              prompt:
                "Give the correct order of metalworking stages for making a metal bracket: joining, marking out, finishing, cutting.",
              answer: text(
                "marking out, cutting, joining, finishing",
                "marking out then cutting then joining then finishing",
              ),
              finalAnswer: "Marking out → cutting → joining → finishing",
              steps: [
                ["Place marking out first", "Measurements come before any cutting.", "M1"],
                ["Order the remaining stages", "Cut, then join, then finish.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "wood-and-plastic-processing",
          title: "Wood and plastic processing",
          summary:
            "Describe timber processing stages and methods of joining and forming plastics.",
          lesson: {
            objectives: [
              "Describe the stages of processing timber",
              "Explain why timber is seasoned",
              "Name methods of joining and forming plastics",
            ],
            explanation: [
              "Timber processing starts with felling trees and sawing logs into boards at the sawmill. The boards are then seasoned — dried slowly so moisture leaves the wood. Unseasoned wood warps, cracks and rots; seasoning makes it stable for furniture and construction.",
              "After seasoning, wood may be preserved with chemicals against insects and decay, then machined — planed, sanded and shaped to size — and finished with varnish, paint or polish. Each stage improves the wood's usefulness and lifespan.",
              "Plastics are processed differently. Parts are joined by adhesive bonding or heat welding, where hot plastic melts and fuses. For mass production, molten plastic is injection moulded or blow moulded into shapes, and heated sheets are thermoformed over moulds to make trays and cups.",
            ],
            keyFacts: [
              {
                title: "Seasoning",
                statement: "Slowly drying timber so it does not warp or rot.",
              },
              {
                title: "Preservation",
                statement: "Chemicals protect wood from insects and decay.",
              },
              {
                title: "Plastic joining",
                statement: "Adhesive bonding and heat welding join plastic parts.",
              },
              {
                title: "Plastic forming",
                statement: "Injection moulding, blow moulding and thermoforming shape plastics.",
              },
            ],
            workedExample: {
              problem:
                "Why does a carpenter buy seasoned timber instead of freshly sawn wood for a table?",
              steps: [
                "Fresh wood contains much moisture.",
                "As it dries it warps and cracks; seasoned wood is stable and lasts longer.",
              ],
              answer: "Seasoned wood is stable, does not warp and lasts longer",
            },
            commonMistakes: [
              "Thinking plastic cannot be joined — adhesives and heat welding work well",
              "Using unseasoned wood for furniture — it warps and cracks",
              "Confusing thermoforming (shaping sheets) with injection moulding (molten plastic)",
            ],
            realLifeLink:
              "Kenyan timber yards sell seasoned boards for furniture, while jua kali artisans join plastic containers with adhesives and heat.",
            diagrams: [woodTable, plasticTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Seasoning",
              statement:
                "The controlled drying of timber to remove moisture.",
            },
            {
              kind: "principle",
              title: "Timber processing order",
              statement:
                "Fell and saw, season, preserve, machine, then finish.",
            },
            {
              kind: "property",
              title: "Plastics",
              statement:
                "Plastics can be joined by bonding or welding and formed by moulding.",
            },
          ],
          questions: [
            q1(
              "pts9a-mat-01",
              "foundation",
              "What is seasoning of timber?",
              mcq(
                [
                  "Painting the wood",
                  "Slowly drying wood to remove moisture",
                  "Cutting wood into planks",
                  "Soaking wood in water",
                ],
                1,
              ),
              "Slowly drying wood to remove moisture",
              [
                "Seasoning removes moisture so wood is stable.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts9a-mat-02",
              "foundation",
              "What happens to unseasoned wood when it dries?",
              mcq(
                ["It becomes stronger", "It warps and cracks", "It turns to plastic", "It floats"],
                1,
              ),
              "It warps and cracks",
              [
                "Uneven drying causes warping and cracking.",
                "Recall the problem of unseasoned wood.",
              ],
            ),
            q1(
              "pts9a-mat-03",
              "foundation",
              "Which chemical treatment protects wood from insects?",
              mcq(["Seasoning", "Preservation treatment", "Polishing", "Sanding"], 1),
              "Preservation treatment",
              [
                "Preservatives stop insects and decay attacking wood.",
                "Match treatment to purpose.",
              ],
            ),
            q1(
              "pts9a-mat-04",
              "foundation",
              "Which method joins two plastic parts using melted plastic?",
              mcq(
                ["Adhesive bonding", "Heat welding", "Nailing", "Stapling"],
                1,
              ),
              "Heat welding",
              [
                "Heat welding melts and fuses the plastic joint.",
                "Recall plastic joining methods.",
              ],
            ),
            q1(
              "pts9a-mat-05",
              "foundation",
              "Bottles and containers are mainly made by —",
              mcq(
                ["Injection moulding", "Blow moulding", "Thermoforming", "Casting in sand"],
                1,
              ),
              "Blow moulding",
              [
                "Blow moulding inflates molten plastic inside a mould to make hollow containers.",
                "Match method to product.",
              ],
            ),
            q1(
              "pts9a-mat-06",
              "foundation",
              "Which forming method shapes a heated plastic sheet over a mould?",
              mcq(
                ["Injection moulding", "Thermoforming", "Blow moulding", "Extrusion"],
                1,
              ),
              "Thermoforming",
              [
                "Thermoforming uses a heated plastic sheet over a mould.",
                "Recall the forming method.",
              ],
            ),
            q1(
              "pts9a-mat-07",
              "foundation",
              "Logs are first cut into boards by —",
              mcq(["Planing", "Sawing at the sawmill", "Varnishing", "Seasoning"], 1),
              "Sawing at the sawmill",
              [
                "Logs are sawn into boards before further processing.",
                "Recall the first timber stage.",
              ],
            ),
            q1(
              "pts9a-mat-08",
              "foundation",
              "Which finish protects wood from moisture and insects?",
              mcq(["Sanding", "Varnish", "Sawing", "Seasoning"], 1),
              "Varnish",
              [
                "Varnish seals wood against moisture and pests.",
                "Recall wood finishes.",
              ],
            ),
            q1(
              "pts9a-mat-09",
              "foundation",
              "Small plastic parts are mass-produced by forcing molten plastic into a mould. This is —",
              mcq(
                ["blow moulding", "injection moulding", "thermoforming", "adhesive bonding"],
                1,
              ),
              "injection moulding",
              [
                "Injection moulding forces molten plastic into a mould.",
                "Match method to description.",
              ],
            ),
            q1(
              "pts9a-mat-10",
              "foundation",
              "Which material is most likely to be used for a waterproof bucket?",
              mcq(["Seasoned wood", "Plastic", "Cardboard", "Paper"], 1),
              "Plastic",
              [
                "Plastic is waterproof and light for containers.",
                "Reason from material properties.",
              ],
            ),
            q1(
              "pts9a-mat-11",
              "standard",
              "Explain why timber must be seasoned before it is used for furniture.",
              text(
                "seasoned wood has stable moisture content so it will not warp or crack after the furniture is made",
                "so the wood stays stable and does not warp or crack",
              ),
              "So the wood stays stable and does not warp or crack",
              [
                "Moisture changes cause warping in unfinished wood.",
                "Link seasoning to stability.",
              ],
            ),
            q1(
              "pts9a-mat-12",
              "standard",
              "State the correct order of timber processing stages.",
              text(
                "felling and sawing, seasoning, preservation, machining, finishing",
                "sawing, seasoning, preserving, machining, finishing",
              ),
              "Sawing, seasoning, preservation, machining, finishing",
              [
                "Logs are sawn, dried, preserved, shaped and finished.",
                "Recall the timber processing order.",
              ],
            ),
            q1(
              "pts9a-mat-13",
              "advanced",
              "A carpenter notices his new table top has warped. Give one likely cause.",
              text(
                "the wood was probably unseasoned or got wet, causing uneven moisture and warping",
                "unseasoned wood or water damage caused warping",
              ),
              "Unseasoned wood or water damage caused the warping",
              [
                "Warpage comes from uneven moisture in the wood.",
                "Apply the seasoning concept.",
              ],
            ),
            q1(
              "pts9a-mat-14",
              "standard",
              "Compare adhesive bonding and heat welding for joining plastic pipes.",
              text(
                "adhesive bonding uses glue and is easy for small repairs; heat welding melts the plastic for a stronger fused joint",
                "glue is simpler; heat welding gives a stronger fused joint",
              ),
              "Glue is simpler; heat welding gives a stronger fused joint",
              [
                "Compare ease and strength of the two methods.",
                "Give a valid comparison.",
              ],
            ),
            q1(
              "pts9a-mat-15",
              "standard",
              "Why is plastic preferred over wood for a bucket used to carry water?",
              text(
                "plastic does not absorb water, does not rot and is light; wood would swell, rot and leak",
                "plastic is waterproof, rot-proof and light",
              ),
              "Plastic is waterproof, rot-proof and light",
              [
                "Match material properties to the use.",
                "Reason from properties.",
              ],
            ),
            q1(
              "pts9a-mat-16",
              "standard",
              "What is the purpose of the preservation stage in timber processing?",
              text(
                "chemicals protect the wood from insects, fungi and decay so it lasts longer",
                "to protect wood from insects and decay",
              ),
              "To protect wood from insects and decay",
              [
                "Preservation extends the life of timber.",
                "Recall the preservation stage.",
              ],
            ),
            q1(
              "pts9a-mat-17",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Felling", "Seasoning", "Polishing", "Moulding"], 1),
              "Seasoning",
              [
                "Seasoning dries timber so it does not warp.",
                "Match stage to purpose.",
              ],
              table(
                ["Stage", "Purpose"],
                [
                  ["Sawing", "Cut logs into boards"],
                  ["?", "Remove moisture so wood is stable"],
                  ["Finishing", "Paint or varnish the surface"],
                ],
              ),
            ),
            q1(
              "pts9a-mat-18",
              "standard",
              "A factory makes thousands of identical plastic cups. Which forming method is most suitable and why?",
              text(
                "injection or thermoforming moulding, because it produces identical shapes quickly and cheaply at large scale",
                "moulding methods; fast and cheap for mass production",
              ),
              "Moulding methods — fast and cheap for mass production",
              [
                "Moulding is efficient for large identical runs.",
                "Justify the choice.",
              ],
            ),
            q1(
              "pts9a-mat-19",
              "advanced",
              "A school wants a notice board that lasts outdoors. Recommend a material and finishing, with reasons.",
              text(
                "treated or seasoned wood or plastic with a weatherproof paint or varnish, because it resists rain, rot and sun",
                "weather-resistant material with protective finish",
              ),
              "Weather-resistant material (treated wood or plastic) with protective finish",
              [
                "Choose a material suited to outdoor exposure.",
                "Give material and finish with reasons.",
              ],
            ),
            q1(
              "pts9a-mat-20",
              "advanced",
              "Explain why blow moulding cannot easily make a solid plastic block.",
              text(
                "blow moulding inflates air inside molten plastic to make hollow shapes; a solid block needs injection moulding or another solid forming method",
                "it makes hollow shapes by blowing air; solid needs injection moulding",
              ),
              "It makes hollow shapes by blowing air; solid parts need injection moulding",
              [
                "Understand what blow moulding physically does.",
                "Contrast hollow and solid forming.",
              ],
            ),
            q1(
              "pts9a-mat-21",
              "advanced",
              "A furniture maker mixes seasoned and unseasoned boards in one table. Predict two problems and explain why.",
              text(
                "the unseasoned parts will shrink and warp while seasoned parts stay stable, so the table joints loosen and the top twists",
                "uneven moisture causes warping and loose joints",
              ),
              "Uneven moisture causes warping and loose joints",
              [
                "Different moisture contents shrink at different rates.",
                "Predict consequences of mixing wood states.",
              ],
            ),
            bq({
              key: "pts9a-mat-22",
              difficulty: "standard",
              prompt:
                "State two methods of joining plastic and one method of forming plastic products.",
              answer: text(
                "joining: adhesive bonding or heat welding; forming: injection moulding or blow moulding or thermoforming",
                "any two join methods plus any one forming method",
              ),
              finalAnswer:
                "Any two of adhesive bonding, heat welding; plus any one forming method",
              steps: [
                ["Name two joining methods", "Adhesive bonding or heat welding.", "M1"],
                ["Name one forming method", "Injection, blow moulding or thermoforming.", "A1"],
              ],
            }),
            bq({
              key: "pts9a-mat-23",
              difficulty: "standard",
              prompt:
                "Describe the effect of skipping the seasoning stage on a wooden door.",
              answer: text(
                "the door will shrink, warp or crack as it dries after installation, so it may not fit its frame",
                "door warps or cracks and may not fit the frame",
              ),
              finalAnswer: "The door warps or cracks and may not fit the frame",
              steps: [
                ["State what happens to unseasoned wood", "It shrinks, warps or cracks while drying.", "M1"],
                ["Give the practical consequence", "The door may not fit its frame.", "A1"],
              ],
            }),
            bq({
              key: "pts9a-mat-24",
              difficulty: "advanced",
              prompt:
                "A company wants to make 10 000 identical water bottles cheaply. Which plastic forming method should it choose and why?",
              answer: text(
                "blow moulding — it produces hollow bottles quickly and cheaply at large scale with consistent quality",
                "blow moulding; fast, cheap and consistent for mass production",
              ),
              finalAnswer:
                "Blow moulding — fast, cheap and consistent for mass production of hollow bottles",
              steps: [
                ["Identify the product type", "Hollow plastic bottles.", "M1"],
                ["Choose and justify", "Blow moulding suits hollow mass-produced containers.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "tools-and-production-processes",
      title: "Tools and Production Processes",
      description:
        "Use power tools safely and follow the ordered stages of a production process.",
      concepts: [
        makeConcept({
          slug: "power-tools-and-safe-use",
          title: "Power tools and safe use",
          summary:
            "Identify common power tools and describe safe operating procedures.",
          lesson: {
            objectives: [
              "Name common power tools and their uses",
              "Describe safety procedures before, during and after using power tools",
              "Explain why personal protective equipment is necessary",
            ],
            explanation: [
              "Power tools use electrical, battery or fuel energy to do work faster than hand tools. Common ones are the power drill, jigsaw or circular saw, angle grinder, belt sander and heat gun. Each has a specific job: drilling holes, cutting, grinding, smoothing or heating.",
              "Before use, inspect the tool, cable and guard; clamp the work; wear personal protective equipment such as goggles, gloves and ear protection; and clear the area. During use, start slowly, keep hands away from moving parts and never force the tool.",
              "After use, switch off and unplug the tool, let it cool, clean it and store it properly. Most workshop accidents — cuts, eye injuries, electric shocks — happen when safety steps are skipped or the tool is misused.",
            ],
            keyFacts: [
              {
                title: "Power tools",
                statement:
                  "Drill, saw, grinder, sander and heat gun powered by electricity, battery or fuel.",
              },
              {
                title: "Before use",
                statement:
                  "Inspect tool and cable, clamp work, wear PPE, clear area.",
              },
              {
                title: "PPE",
                statement: "Goggles, gloves, ear protection and masks protect the user.",
              },
              {
                title: "After use",
                statement: "Switch off, unplug, cool, clean and store the tool.",
              },
            ],
            workedExample: {
              problem:
                "Otieno is about to drill holes in a metal sheet with a power drill. List three safety steps he must take first.",
              steps: [
                "Inspect the drill, cable and chuck for damage.",
                "Clamp the sheet, wear goggles and gloves, and keep the area clear.",
              ],
              answer:
                "Inspect the tool, clamp the work and wear PPE",
            },
            commonMistakes: [
              "Removing the blade guard — it prevents hand injuries",
              "Using a damaged cable — risk of electric shock",
              "Forcing a tool through material — causes kickback and breakage",
            ],
            realLifeLink:
              "Kenyan carpentry and metal workshops rely on power drills, saws and grinders, and accidents there are common when safety gear is skipped.",
            diagrams: [powerToolsTable, safetyFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Power tool",
              statement:
                "A tool driven by electrical, battery or fuel energy to do work.",
            },
            {
              kind: "principle",
              title: "Safe sequence",
              statement:
                "Inspect, prepare, operate, switch off and store — in that order.",
            },
            {
              kind: "principle",
              title: "PPE",
              statement:
                "Personal protective equipment must be worn whenever power tools are used.",
            },
          ],
          questions: [
            q1(
              "pts9a-tool-01",
              "foundation",
              "Which power tool is used to drill holes and drive screws?",
              mcq(
                ["Angle grinder", "Power drill", "Heat gun", "Belt sander"],
                1,
              ),
              "Power drill",
              [
                "A power drill drills holes and drives screws.",
                "Match tool to function.",
              ],
            ),
            q1(
              "pts9a-tool-02",
              "foundation",
              "What does an angle grinder do?",
              mcq(
                ["Drills holes", "Cuts and grinds metal", "Smooths wood only", "Measures angles"],
                1,
              ),
              "Cuts and grinds metal",
              [
                "An angle grinder cuts and grinds with a spinning disc.",
                "Recall the tool's function.",
              ],
            ),
            q1(
              "pts9a-tool-03",
              "foundation",
              "Which safety gear protects the eyes when using power tools?",
              mcq(["Gloves", "Safety goggles", "Ear muffs only", "Apron"], 1),
              "Safety goggles",
              [
                "Goggles protect eyes from flying particles.",
                "Match PPE to hazard.",
              ],
            ),
            q1(
              "pts9a-tool-04",
              "foundation",
              "Before using a power tool, the work should be —",
              mcq(
                ["held by hand loosely", "clamped firmly", "painted first", "dropped"],
                1,
              ),
              "clamped firmly",
              [
                "Clamping stops the work moving during cutting or drilling.",
                "Recall the preparation step.",
              ],
            ),
            q1(
              "pts9a-tool-05",
              "foundation",
              "Why should a damaged power tool cable never be used?",
              mcq(
                [
                  "It makes the tool slower",
                  "It can cause electric shock or fire",
                  "It makes the tool heavier",
                  "It improves accuracy",
                ],
                1,
              ),
              "It can cause electric shock or fire",
              [
                "Damaged cables expose live wires.",
                "Link hazard to consequence.",
              ],
            ),
            q1(
              "pts9a-tool-06",
              "foundation",
              "A jigsaw or circular saw is mainly used to —",
              mcq(
                ["drill holes",
                  "cut wood, metal or plastic",
                  "grind metal",
                  "polish surfaces"],
                1,
              ),
              "cut wood, metal or plastic",
              [
                "Saws cut materials with toothed or spinning blades.",
                "Recall the saw's function.",
              ],
            ),
            q1(
              "pts9a-tool-07",
              "foundation",
              "What should be done with a power tool after use?",
              mcq(
                [
                  "Leave it running",
                  "Switch off, unplug, clean and store it",
                  "Throw it away",
                  "Hide it under the bench",
                ],
                1,
              ),
              "Switch off, unplug, clean and store it",
              [
                "Tools are switched off, unplugged and stored safely.",
                "Recall the after-use steps.",
              ],
            ),
            q1(
              "pts9a-tool-08",
              "foundation",
              "Which PPE protects ears from loud power tools?",
              mcq(["Safety goggles", "Ear muffs or ear plugs", "Gloves", "Apron"], 1),
              "Ear muffs or ear plugs",
              [
                "Ear protection prevents hearing damage from noise.",
                "Match PPE to hazard.",
              ],
            ),
            q1(
              "pts9a-tool-09",
              "foundation",
              "The guard on a power saw is there to —",
              mcq(
                [
                  "make the saw heavier",
                  "protect the user's hands from the blade",
                  "cut faster",
                  "hold the work",
                ],
                1,
              ),
              "protect the user's hands from the blade",
              [
                "Guards prevent contact with moving blades.",
                "Recall the guard's purpose.",
              ],
            ),
            q1(
              "pts9a-tool-10",
              "foundation",
              "A heat gun is used to —",
              mcq(
                [
                  "drill holes",
                  "soften paint or plastic with heat",
                  "cut metal",
                  "polish wood",
                ],
                1,
              ),
              "soften paint or plastic with heat",
              [
                "A heat gun emits hot air for stripping and shaping.",
                "Recall the heat gun's use.",
              ],
            ),
            q1(
              "pts9a-tool-11",
              "standard",
              "List three safety checks to make before switching on a power drill.",
              text(
                "inspect the tool, cable and chuck; clamp the work; wear goggles and gloves and clear the area",
                "check tool condition, secure work, wear PPE",
              ),
              "Inspect the tool, clamp the work and wear PPE",
              [
                "Cover inspection, preparation and protection.",
                "Give any three valid checks.",
              ],
            ),
            q1(
              "pts9a-tool-12",
              "standard",
              "Explain why the work must be clamped when using a circular saw.",
              text(
                "clamping prevents the material slipping or moving, which could cause kickback, an uneven cut or injury",
                "to stop the work slipping and causing kickback or injury",
              ),
              "To stop the work slipping and causing kickback or injury",
              [
                "A moving workpiece is a major cause of saw accidents.",
                "Reason from the hazard.",
              ],
            ),
            q1(
              "pts9a-tool-13",
              "advanced",
              "A student removes the blade guard from a circular saw to see the cut better. Explain the danger.",
              text(
                "the guard prevents hands and fingers touching the spinning blade; removing it greatly increases the risk of serious cuts",
                "removing the guard risks severe hand injuries from the blade",
              ),
              "Removing the guard risks severe hand injuries from the blade",
              [
                "Guards are safety-critical and must never be removed.",
                "Evaluate the unsafe action.",
              ],
            ),
            q1(
              "pts9a-tool-14",
              "standard",
              "State two PPE items needed when grinding metal with an angle grinder.",
              text(
                "safety goggles or face shield and gloves; also ear protection and dust mask",
                "goggles/face shield, gloves, ear protection, dust mask",
              ),
              "Goggles or face shield, gloves and ear protection",
              [
                "Grinding throws sparks and noise and creates dust.",
                "Give any two appropriate PPE items.",
              ],
            ),
            q1(
              "pts9a-tool-15",
              "standard",
              "Why should a power tool never be forced through material?",
              text(
                "forcing overloads the motor and can cause kickback, broken blades or loss of control leading to injury",
                "forcing causes kickback, breakage and loss of control",
              ),
              "Forcing causes kickback, breakage and loss of control",
              [
                "Tools work best at their designed speed and load.",
                "Explain the mechanical reason.",
              ],
            ),
            q1(
              "pts9a-tool-16",
              "standard",
              "A belt sander leaves deep scratches on wood. Suggest a correct technique.",
              text(
                "use light pressure and move the sander with the grain of the wood, letting the tool do the work",
                "light pressure and move with the grain",
              ),
              "Use light pressure and move with the grain of the wood",
              [
                "Pressure and direction control the finish quality.",
                "Apply tool technique knowledge.",
              ],
            ),
            q1(
              "pts9a-tool-17",
              "standard",
              "What is the correct way to hold or guide a power drill while it is running?",
              text(
                "hold it firmly with both hands, keep fingers away from the chuck, and start slowly letting the drill do the work",
                "hold firmly, keep hands clear of the chuck, start slowly",
              ),
              "Hold firmly with both hands, keep fingers clear and start slowly",
              [
                "Control and clearance prevent slips and injuries.",
                "Describe correct handling.",
              ],
            ),
            q1(
              "pts9a-tool-18",
              "standard",
              "Study the flow. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Operate the tool at full speed immediately",
                  "Inspect the tool and cable before starting",
                  "Remove the guard for better vision",
                  "Use the tool with wet hands",
                ],
                1,
              ),
              "Inspect the tool and cable before starting",
              [
                "Inspection is the first safety step before use.",
                "Check the safe-use sequence.",
              ],
              safetyFlow,
            ),
            q1(
              "pts9a-tool-19",
              "advanced",
              "A worker suffers a deep cut from a circular saw. Identify two safety failures that could have prevented it.",
              text(
                "failure to clamp the work so it slipped; failure to wear gloves or keep hands away from the blade",
                "unclamped work or hands too close to the blade",
              ),
              "Unclamped work or hands too close to the blade",
              [
                "Slip and blade contact are the main cut hazards.",
                "Link failures to the injury.",
              ],
            ),
            q1(
              "pts9a-tool-20",
              "advanced",
              "Compare using a hand drill and a power drill for making 50 holes in wood. Give one advantage and one disadvantage of the power drill.",
              text(
                "advantage: much faster and less effort; disadvantage: needs power, safety precautions and can cause injury if misused",
                "faster and easier but needs safety care and power",
              ),
              "Power drill is faster and easier but needs safety care and power",
              [
                "Weigh speed against safety and setup requirements.",
                "Give one valid advantage and disadvantage.",
              ],
            ),
            q1(
              "pts9a-tool-21",
              "advanced",
              "Explain why a workshop rule may ban the use of a grinder without a guard even though the cut is faster without it.",
              text(
                "the guard prevents serious injury from the spinning disc; speed is not worth the risk of losing fingers or worse",
                "safety outweighs speed; guard prevents serious injury",
              ),
              "Safety outweighs speed; the guard prevents serious injury",
              [
                "Evaluate risk against benefit.",
                "Justify the safety rule.",
              ],
            ),
            bq({
              key: "pts9a-tool-22",
              difficulty: "standard",
              prompt:
                "State three personal protective equipment items a student should wear when using a power drill.",
              answer: text(
                "safety goggles, gloves and ear protection; also dust mask or apron",
                "goggles, gloves, ear protection",
              ),
              finalAnswer: "Safety goggles, gloves and ear protection",
              steps: [
                ["Name three PPE items", "Any three of goggles, gloves, ear protection, mask.", "B1"],
              ],
            }),
            bq({
              key: "pts9a-tool-23",
              difficulty: "standard",
              prompt:
                "Describe what a student should do if a power tool starts sparking or smoking during use.",
              answer: text(
                "switch off and unplug it immediately, let it cool, inspect for damage and report it; do not use it again until checked",
                "switch off, unplug, inspect and report",
              ),
              finalAnswer: "Switch off and unplug, inspect for damage and report it",
              steps: [
                ["Give the immediate action", "Switch off and unplug the tool.", "M1"],
                ["Give the follow-up", "Inspect, let cool and report; do not reuse.", "A1"],
              ],
            }),
            bq({
              key: "pts9a-tool-24",
              difficulty: "advanced",
              prompt:
                "Design a short safety checklist for using an angle grinder on a metal gate in a school workshop.",
              answer: text(
                "inspect tool and disc; clamp the gate; wear goggles, gloves, ear protection and mask; cut steadily without forcing; switch off and store safely",
                "inspect, clamp, wear PPE, cut steadily, store safely",
              ),
              finalAnswer:
                "Inspect, clamp, wear PPE, cut steadily, then switch off and store",
              steps: [
                ["List preparation steps", "Inspect tool, clamp work, wear PPE.", "M1"],
                ["List operation and finish steps", "Cut steadily, then switch off and store.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "production-process-and-finishing",
          title: "The production process and finishing",
          summary:
            "Describe the ordered stages of producing an object and common finishing methods.",
          lesson: {
            objectives: [
              "List the stages of a production process",
              "Explain the role of marking out and inspection",
              "Describe common finishing methods",
            ],
            explanation: [
              "A production process turns raw material into a finished product through ordered stages: material selection, marking out, cutting and shaping, joining, finishing and inspection. Each stage builds on the previous one, so errors early on affect the final product.",
              "Marking out ensures accurate sizes before cutting. Cutting and shaping form the parts; joining fixes them together with nails, glue, rivets or welds. Finishing — sanding, painting, polishing, varnishing or galvanising — protects and improves the surface.",
              "Inspection checks the product against the drawing or plan: dimensions, surface finish, fit of parts, function and safety. Good products pass; defective ones are corrected or rejected. Finishing and inspection together determine the quality of what reaches the customer.",
            ],
            keyFacts: [
              {
                title: "Production stages",
                statement:
                  "Select material, mark out, cut and shape, join, finish, inspect.",
              },
              {
                title: "Marking out",
                statement: "Transfers measurements from the plan onto the material.",
              },
              {
                title: "Finishing",
                statement: "Sanding, painting, polishing, varnish or galvanising.",
              },
              {
                title: "Inspection",
                statement: "Checks dimensions, finish, fit, function and safety.",
              },
            ],
            workedExample: {
              problem:
                "Describe the production process for making a wooden desk.",
              steps: [
                "Select seasoned wood, mark out sizes, cut and shape parts, join with nails or glue, sand, varnish and inspect.",
              ],
              answer:
                "Select, mark out, cut and shape, join, finish, inspect",
            },
            commonMistakes: [
              "Skipping inspection — defective products reach customers",
              "Finishing before all joints are complete — finishing gets damaged",
              "Marking out sloppily — every later stage inherits the error",
            ],
            realLifeLink:
              "Kenyan furniture workshops and jua kali producers follow these stages to turn timber and metal into sellable products.",
            diagrams: [prodFlow, finishTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Production process",
              statement:
                "The ordered stages that transform raw material into a finished product.",
            },
            {
              kind: "principle",
              title: "Order matters",
              statement:
                "Each stage depends on the accuracy of the stages before it.",
            },
            {
              kind: "principle",
              title: "Inspection",
              statement:
                "Every product should be checked against the standard before release.",
            },
          ],
          questions: [
            q1(
              "pts9a-prod-01",
              "foundation",
              "Which is the first stage of a production process?",
              mcq(
                ["Inspection", "Material selection", "Painting", "Selling"],
                1,
              ),
              "Material selection",
              [
                "Production begins by choosing the right material.",
                "Check the production flow.",
              ],
            ),
            q1(
              "pts9a-prod-02",
              "foundation",
              "What is marking out in production?",
              mcq(
                [
                  "Painting the product",
                  "Transferring measurements onto the material",
                  "Selling the product",
                  "Packing the product",
                ],
                1,
              ),
              "Transferring measurements onto the material",
              [
                "Marking out copies dimensions from plan to material.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts9a-prod-03",
              "foundation",
              "Which stage fixes the cut parts together?",
              mcq(["Finishing", "Joining", "Marking out", "Selection"], 1),
              "Joining",
              [
                "Joining uses nails, glue, rivets or welds to fix parts.",
                "Match stage to function.",
              ],
            ),
            q1(
              "pts9a-prod-04",
              "foundation",
              "Sanding, painting and varnishing are examples of —",
              mcq(["cutting", "finishing", "marking out", "inspection"], 1),
              "finishing",
              [
                "Finishing prepares and protects the product's surface.",
                "Recall finishing methods.",
              ],
            ),
            q1(
              "pts9a-prod-05",
              "foundation",
              "The final stage of production before release is —",
              mcq(["Marking out", "Inspection", "Cutting", "Selection"], 1),
              "Inspection",
              [
                "Inspection checks quality before the product is released.",
                "Recall the last stage.",
              ],
            ),
            q1(
              "pts9a-prod-06",
              "foundation",
              "Galvanising is a finishing method that —",
              mcq(
                [
                  "cuts metal",
                  "coats metal with zinc to stop rust",
                  "drills holes",
                  "joins wood",
                ],
                1,
              ),
              "coats metal with zinc to stop rust",
              [
                "Galvanising protects metal from corrosion.",
                "Recall the finishing method.",
              ],
            ),
            q1(
              "pts9a-prod-07",
              "foundation",
              "Which material would you select for a wooden chair frame?",
              mcq(["Seasoned hardwood", "Wet fresh timber", "Cardboard", "Cloth"], 0),
              "Seasoned hardwood",
              [
                "Seasoned hardwood is strong and stable for furniture.",
                "Match material to use.",
              ],
            ),
            q1(
              "pts9a-prod-08",
              "foundation",
              "Varnish is applied to wood mainly to —",
              mcq(
                ["make it heavier", "seal and protect the surface", "sharpen it", "join it"],
                1,
              ),
              "seal and protect the surface",
              [
                "Varnish seals wood against moisture and wear.",
                "Recall the purpose of varnish.",
              ],
            ),
            q1(
              "pts9a-prod-09",
              "foundation",
              "How many main stages does a typical production process have?",
              num(6),
              "6",
              [
                "Selection, marking out, cutting/shaping, joining, finishing, inspection.",
                "Count the stages in the production flow.",
              ],
            ),
            q1(
              "pts9a-prod-10",
              "foundation",
              "Polishing gives a metal product a —",
              mcq(["rough surface", "shiny smooth surface", "sticky surface", "rusty surface"], 1),
              "shiny smooth surface",
              [
                "Polishing makes surfaces smooth and shiny.",
                "Recall the effect of polishing.",
              ],
            ),
            q1(
              "pts9a-prod-11",
              "standard",
              "Explain why marking out must happen before cutting in production.",
              text(
                "marking out transfers accurate dimensions so parts are cut to the correct size and fit together",
                "so parts are cut to correct size and fit",
              ),
              "So parts are cut to the correct size and fit together",
              [
                "Accurate marks prevent wasted material and bad fits.",
                "Link marking to accuracy.",
              ],
            ),
            q1(
              "pts9a-prod-12",
              "standard",
              "State the correct order of the production stages.",
              text(
                "material selection, marking out, cutting and shaping, joining, finishing, inspection",
                "select, mark out, cut and shape, join, finish, inspect",
              ),
              "Select, mark out, cut and shape, join, finish, inspect",
              [
                "Each stage builds on the one before it.",
                "Recall the production sequence.",
              ],
            ),
            q1(
              "pts9a-prod-13",
              "advanced",
              "A product is painted before its loose joints are fixed. Explain the problem.",
              text(
                "fixing joints after finishing damages the paint and leaves gaps, so finishing should come after all joining is complete",
                "joint work damages the finish; finish only after joining",
              ),
              "Joint work damages the finish; finishing should follow joining",
              [
                "Finishing is the last physical stage before inspection.",
                "Apply stage ordering.",
              ],
            ),
            q1(
              "pts9a-prod-14",
              "standard",
              "What checks are made during the inspection stage?",
              text(
                "dimensions against the drawing, surface finish, fit of parts, function and safety",
                "size, finish, fit, function and safety",
              ),
              "Dimensions, surface finish, fit, function and safety",
              [
                "Inspection covers physical and functional quality.",
                "List the inspection checks.",
              ],
            ),
            q1(
              "pts9a-prod-15",
              "standard",
              "Why is inspection important in a production process?",
              text(
                "it catches defects before products reach customers, protecting the producer's reputation and the buyer",
                "it catches defects before products reach customers",
              ),
              "It catches defects before products reach customers",
              [
                "Quality control prevents faulty products being sold.",
                "Explain the purpose of inspection.",
              ],
            ),
            q1(
              "pts9a-prod-16",
              "standard",
              "A chair wobbles because one leg is shorter. At which stage should this defect have been caught?",
              mcq(["Material selection", "Marking out", "Inspection", "Selling"], 2),
              "Inspection",
              [
                "A dimension or fit fault is detected at inspection.",
                "Match defect to detection stage.",
              ],
            ),
            q1(
              "pts9a-prod-17",
              "standard",
              "Study the flow. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Selling the product",
                  "Inspection",
                  "Buying material",
                  "Advertising",
                ],
                1,
              ),
              "Inspection",
              [
                "Inspection is the final stage before release.",
                "Check the production flow.",
              ],
              prodFlow,
            ),
            q1(
              "pts9a-prod-18",
              "standard",
              "Explain the difference between joining and finishing.",
              text(
                "joining fixes separate parts together permanently; finishing improves and protects the assembled product's surface",
                "joining fixes parts; finishing improves the surface",
              ),
              "Joining fixes parts together; finishing improves the surface",
              [
                "Compare the purpose of the two stages.",
                "Give a valid distinction.",
              ],
            ),
            q1(
              "pts9a-prod-19",
              "advanced",
              "A batch of 100 wooden spoons has rough edges. Identify the stage where the fault occurred and one correction.",
              text(
                "the fault is in finishing — sanding was skipped or done poorly; re-sand and re-finish the spoons",
                "finishing stage; sand and finish properly",
              ),
              "Finishing stage — sand and finish the spoons properly",
              [
                "Rough edges point to an incomplete finishing stage.",
                "Trace fault to stage and correct.",
              ],
            ),
            q1(
              "pts9a-prod-20",
              "advanced",
              "A producer skips inspection to save time and money. Evaluate this decision.",
              text(
                "it is risky — defective products reach customers, causing returns, complaints and loss of reputation, which costs more than inspection",
                "risky; defects reach customers and damage reputation",
              ),
              "Risky — defects reach customers and damage reputation",
              [
                "Weigh short-term savings against long-term quality costs.",
                "Evaluate the decision.",
              ],
            ),
            q1(
              "pts9a-prod-21",
              "advanced",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Sawing", "Varnishing", "Joining", "Marking out"], 1),
              "Varnishing",
              [
                "Varnish seals wood against moisture.",
                "Match method to purpose.",
              ],
              table(
                ["Finishing method", "Main purpose"],
                [
                  ["Sanding", "Smooth rough surfaces"],
                  ["Painting", "Protect and colour"],
                  ["?", "Seal wood against moisture"],
                ],
              ),
            ),
            bq({
              key: "pts9a-prod-22",
              difficulty: "standard",
              prompt:
                "List three checks performed during the inspection stage of production.",
              answer: text(
                "dimension check against drawing, surface finish check, fit and function check; also safety check",
                "size, finish, fit, function or safety",
              ),
              finalAnswer:
                "Any three of dimension, surface finish, fit, function and safety checks",
              steps: [
                ["Name three inspection checks", "Any three valid checks.", "B1"],
              ],
            }),
            bq({
              key: "pts9a-prod-23",
              difficulty: "advanced",
              prompt:
                "Explain why finishing is done after joining and not before, using the example of a painted wooden table.",
              answer: text(
                "if parts are joined after painting, the joint work scratches and damages the paint; finishing last gives a clean complete surface",
                "joining after painting damages the finish",
              ),
              finalAnswer:
                "Joining after painting damages the finish, so finishing comes last",
              steps: [
                ["Explain stage order", "Physical assembly must finish before surface treatment.", "M1"],
                ["Give the consequence", "Late joining damages the paint and finish.", "A1"],
              ],
            }),
            bq({
              key: "pts9a-prod-24",
              difficulty: "standard",
              prompt:
                "Give the correct production order for making a metal gate: finishing, marking out, cutting and shaping, joining, inspection, material selection.",
              answer: text(
                "material selection, marking out, cutting and shaping, joining, finishing, inspection",
                "select, mark out, cut and shape, join, finish, inspect",
              ),
              finalAnswer:
                "Select, mark out, cut and shape, join, finish, inspect",
              steps: [
                ["Place the first two stages", "Select material then mark out.", "M1"],
                ["Order the rest", "Cut and shape, join, finish, inspect.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "energy-and-quality",
      title: "Energy and Quality in Production",
      description:
        "Explain how energy runs machines and how quality control ensures good products.",
      concepts: [
        makeConcept({
          slug: "energy-in-machines",
          title: "Energy sources for machines",
          summary:
            "Identify energy sources used by machines and describe energy conversion in production.",
          lesson: {
            objectives: [
              "Identify energy sources used by machines",
              "Describe how machines convert energy into useful work",
              "Explain energy losses in machines",
            ],
            explanation: [
              "Machines need energy to do work. Common sources are mains electricity, batteries (chemical energy), fuel such as petrol or diesel, muscle power and solar panels. Each source suits different machines: drills and grinders use electricity or batteries; generators and pumps may use fuel; hand tools use muscle.",
              "Machines convert energy into useful forms — usually mechanical energy for moving parts — through motors, engines or mechanisms. An electric drill converts electrical energy into rotary motion; a generator converts mechanical energy into electrical energy.",
              "No machine uses all the energy it receives: some is lost as heat, sound and friction. Efficient machines waste less energy, last longer and cost less to run. Understanding energy conversion helps choose the right machine and power source for a job.",
            ],
            keyFacts: [
              {
                title: "Energy sources",
                statement: "Electricity, batteries, fuel, muscle power and solar.",
              },
              {
                title: "Conversion",
                statement: "Machines convert energy into useful work, usually motion.",
              },
              {
                title: "Energy losses",
                statement: "Some energy is lost as heat, sound and friction.",
              },
              {
                title: "Efficiency",
                statement: "Efficient machines waste less energy and cost less.",
              },
            ],
            workedExample: {
              problem:
                "A cordless drill is used to assemble furniture. What is the energy source and what useful work does it do?",
              steps: [
                "The drill runs on a battery — chemical energy.",
                "It converts that to rotary motion that drives screws — mechanical work.",
              ],
              answer: "Battery chemical energy converted to mechanical work",
            },
            commonMistakes: [
              "Thinking machines create energy — they only convert it",
              "Believing all input energy becomes useful work — much is lost as heat",
              "Choosing a fuel machine indoors where fumes are dangerous",
            ],
            realLifeLink:
              "Kenyan workshops use electric and battery tools for precision work and fuel generators for sites without mains power.",
            diagrams: [energyTable, energyFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Energy conversion",
              statement:
                "Machines change energy from one form to useful work.",
            },
            {
              kind: "principle",
              title: "Conservation of energy",
              statement:
                "Energy is never created or destroyed — only converted, with some lost as waste.",
            },
            {
              kind: "property",
              title: "Losses",
              statement:
                "Heat, sound and friction are the main energy losses in machines.",
            },
          ],
          questions: [
            q1(
              "pts9a-energy-01",
              "foundation",
              "A battery-powered drill gets its energy from —",
              mcq(
                ["mains electricity", "chemical energy in the battery", "solar panels", "muscle power"],
                1,
              ),
              "chemical energy in the battery",
              [
                "Batteries store chemical energy converted to electrical energy.",
                "Match source to tool.",
              ],
            ),
            q1(
              "pts9a-energy-02",
              "foundation",
              "What does an electric drill convert electrical energy into?",
              mcq(
                ["heat only", "rotary mechanical motion", "light only", "sound only"],
                1,
              ),
              "rotary mechanical motion",
              [
                "The motor turns electrical energy into spinning motion.",
                "Recall energy conversion.",
              ],
            ),
            q1(
              "pts9a-energy-03",
              "foundation",
              "A generator at a building site most likely runs on —",
              mcq(["battery", "petrol or diesel fuel", "muscle power", "wind only"], 1),
              "petrol or diesel fuel",
              [
                "Generators commonly burn fuel to produce electricity.",
                "Match source to machine.",
              ],
            ),
            q1(
              "pts9a-energy-04",
              "foundation",
              "Which of these is a renewable energy source?",
              mcq(["Petrol", "Diesel", "Solar energy", "Coal"], 2),
              "Solar energy",
              [
                "Solar energy is renewable; fuels are non-renewable.",
                "Classify the energy sources.",
              ],
            ),
            q1(
              "pts9a-energy-05",
              "foundation",
              "Where does most of the lost energy in a machine go?",
              mcq(
                ["into the product", "wasted as heat, sound and friction", "back into the battery", "into the air as light"],
                1,
              ),
              "wasted as heat, sound and friction",
              [
                "Machines lose energy as heat, sound and friction.",
                "Recall energy losses.",
              ],
            ),
            q1(
              "pts9a-energy-06",
              "foundation",
              "A manual water pump uses —",
              mcq(["electrical energy", "muscle power", "fuel", "solar energy"], 1),
              "muscle power",
              [
                "Manual tools are driven by human muscle energy.",
                "Match source to tool.",
              ],
            ),
            q1(
              "pts9a-energy-07",
              "foundation",
              "A solar-powered lamp converts —",
              mcq(
                ["chemical energy to light", "light energy to electrical then light", "fuel to motion", "muscle to heat"],
                1,
              ),
              "light energy to electrical then light",
              [
                "Solar panels convert sunlight to electricity which lights the lamp.",
                "Trace the energy conversions.",
              ],
            ),
            q1(
              "pts9a-energy-08",
              "foundation",
              "Which machine converts mechanical energy into electrical energy?",
              mcq(
                ["Electric drill", "Generator", "Battery torch", "Solar panel"],
                1,
              ),
              "Generator",
              [
                "A generator turns motion into electricity.",
                "Match conversion direction.",
              ],
            ),
            q1(
              "pts9a-energy-09",
              "foundation",
              "An electric sander smooths wood by converting electrical energy into —",
              mcq(["sound", "mechanical motion", "chemical energy", "light"], 1),
              "mechanical motion",
              [
                "The motor turns electricity into moving parts that sand.",
                "Recall energy conversion.",
              ],
            ),
            q1(
              "pts9a-energy-10",
              "foundation",
              "Machines never use 100% of their input energy because —",
              mcq(
                [
                  "they are broken",
                  "some energy is always lost as heat, sound and friction",
                  "energy is destroyed",
                  "batteries leak",
                ],
                1,
              ),
              "some energy is always lost as heat, sound and friction",
              [
                "Energy losses are unavoidable in real machines.",
                "Recall why efficiency is below 100%.",
              ],
            ),
            q1(
              "pts9a-energy-11",
              "standard",
              "Trace the energy conversions in a petrol-powered water pump.",
              text(
                "chemical energy in fuel is released by burning, converted to mechanical energy that drives the pump, doing work lifting water",
                "fuel chemical energy to mechanical energy for pumping",
              ),
              "Fuel chemical energy converted to mechanical energy for pumping",
              [
                "Identify the source and the useful output.",
                "Describe the conversion chain.",
              ],
            ),
            q1(
              "pts9a-energy-12",
              "standard",
              "Explain the difference between energy and work in a machine.",
              text(
                "energy is the capacity to do work; the machine converts input energy into useful work like motion, with some lost as waste",
                "energy is the input; work is the useful output of the machine",
              ),
              "Energy is the input; work is the useful output",
              [
                "Distinguish the input from the useful result.",
                "Give a valid distinction.",
              ],
            ),
            q1(
              "pts9a-energy-13",
              "standard",
              "Why is a battery drill more convenient than a mains drill on a remote site?",
              text(
                "batteries need no mains supply or cables, so the drill works anywhere; mains drills need electricity nearby",
                "no mains power needed; works anywhere",
              ),
              "It needs no mains power or cables, so it works anywhere",
              [
                "Portability comes from the independent power source.",
                "Reason from the energy source.",
              ],
            ),
            q1(
              "pts9a-energy-14",
              "standard",
              "An old machine uses more fuel for the same work as a new one. Explain why in terms of energy.",
              text(
                "the old machine loses more energy as heat and friction, so it is less efficient and needs more fuel",
                "old machine loses more energy as heat so needs more fuel",
              ),
              "The old machine loses more energy as heat, so it is less efficient",
              [
                "Efficiency determines fuel consumption.",
                "Link losses to fuel use.",
              ],
            ),
            q1(
              "pts9a-energy-15",
              "standard",
              "State two safety reasons for not using a fuel generator indoors.",
              text(
                "burning fuel produces poisonous carbon monoxide fumes and fire risk in enclosed spaces",
                "carbon monoxide fumes and fire risk indoors",
              ),
              "Poisonous fumes and fire risk in enclosed spaces",
              [
                "Fuel combustion produces dangerous exhaust gases.",
                "Give two valid safety reasons.",
              ],
            ),
            q1(
              "pts9a-energy-16",
              "standard",
              "What is meant by an efficient machine?",
              text(
                "a machine that wastes less energy as heat and sound and converts more input into useful work",
                "one that wastes less energy and does more useful work",
              ),
              "A machine that wastes less energy and does more useful work",
              [
                "Efficiency is the ratio of useful work to energy input.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts9a-energy-17",
              "standard",
              "Study the flow. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Energy source",
                  "Conversion",
                  "?",
                  "Waste heat and noise",
                ],
                2,
              ),
              "Useful work",
              [
                "After conversion the machine does useful work.",
                "Check the energy flow order.",
              ],
              energyFlow,
            ),
            q1(
              "pts9a-energy-18",
              "advanced",
              "A workshop has no mains electricity. Suggest two suitable power sources for its machines.",
              text(
                "a fuel generator for high-power tools; batteries or solar panels for smaller tools and lighting",
                "fuel generator and batteries or solar",
              ),
              "Fuel generator and batteries or solar panels",
              [
                "Off-grid sites need independent energy sources.",
                "Give two suitable alternatives.",
              ],
            ),
            q1(
              "pts9a-energy-19",
              "advanced",
              "A diesel generator powers a workshop. Trace the full energy chain from fuel to a working drill.",
              text(
                "diesel chemical energy burns to release heat and motion, driving the generator which converts mechanical energy to electricity, which powers the drill motor to drill",
                "fuel to generator electricity to drill motion",
              ),
              "Fuel chemical energy → generator electricity → drill motion",
              [
                "Identify each conversion in the chain.",
                "Trace all stages of conversion.",
              ],
            ),
            q1(
              "pts9a-energy-20",
              "advanced",
              "Explain why a hand saw might still be chosen over a power saw for a small job despite being slower.",
              text(
                "no energy source needed, no noise, safer for small cuts and zero energy cost — convenience can outweigh speed",
                "no power needed, quieter, safer and cheaper for small jobs",
              ),
              "No power needed, quieter, safer and cheaper for small jobs",
              [
                "Evaluate when manual tools are more suitable.",
                "Weigh advantages against speed.",
              ],
            ),
            q1(
              "pts9a-energy-21",
              "advanced",
              "A solar lamp in a rural home stores energy during the day. Describe the energy conversions involved.",
              text(
                "sunlight (light energy) is converted by the solar panel to electrical energy, stored in a battery as chemical energy, then released as electrical energy to light the lamp",
                "light to electrical stored as chemical then back to light",
              ),
              "Light to electrical, stored as chemical, then released as light",
              [
                "Trace daylight charging and night-time use.",
                "Describe all conversions.",
              ],
            ),
            bq({
              key: "pts9a-energy-22",
              difficulty: "standard",
              prompt:
                "State three sources of energy used to power machines in a workshop.",
              answer: text(
                "mains electricity, batteries and fuel (petrol or diesel); also muscle power or solar",
                "electricity, battery, fuel",
              ),
              finalAnswer: "Electricity, batteries and fuel",
              steps: [
                ["Name three energy sources", "Any three valid sources.", "B1"],
              ],
            }),
            bq({
              key: "pts9a-energy-23",
              difficulty: "standard",
              prompt:
                "Explain what happens to the energy input of a machine that is not converted into useful work.",
              answer: text(
                "it is lost mainly as heat, sound and friction, making the machine less efficient and wasting fuel or electricity",
                "lost as heat, sound and friction",
              ),
              finalAnswer: "It is lost as heat, sound and friction",
              steps: [
                ["Identify where energy goes", "Heat, sound and friction.", "M1"],
                ["State the consequence", "Lower efficiency and wasted energy.", "A1"],
              ],
            }),
            bq({
              key: "pts9a-energy-24",
              difficulty: "advanced",
              prompt:
                "A farmer must choose between a hand pump and a fuel pump for irrigation. Give two factors that would favour the hand pump and one that would favour the fuel pump.",
              answer: text(
                "hand pump: no fuel cost, no fumes, simpler maintenance; fuel pump: much higher water output and less effort for large farms",
                "hand pump is cheap and safe; fuel pump gives more power",
              ),
              finalAnswer:
                "Hand pump: no fuel cost and no fumes; fuel pump: much greater output",
              steps: [
                ["Give two factors for hand pump", "Cost, safety or simplicity.", "M1"],
                ["Give one factor for fuel pump", "Greater power or output.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "quality-control-and-inspection",
          title: "Quality control and inspection",
          summary:
            "Describe inspection checks, common defects and the quality control cycle.",
          lesson: {
            objectives: [
              "Explain the purpose of quality control",
              "Describe common inspection checks",
              "Identify common product defects and their causes",
            ],
            explanation: [
              "Quality control ensures products meet the required standard before they reach customers. Inspection is the checking stage where products are compared against the drawing, plan or specification. Without it, defective goods are sold, damaging both buyer and producer.",
              "Common checks include dimension checks with rulers, calipers and gauges; visual checks for surface finish and defects; fit checks by trial assembly; function checks by testing the product; and safety checks for sharp edges or loose parts.",
              "Common defects include wrong dimensions, poor surface finish, misaligned joints and parts that do not function. Defects usually trace back to a specific stage — bad marking out causes wrong sizes, rushed finishing causes rough surfaces. The quality cycle runs: inspect, accept good products, reject defective ones, correct the fault, then inspect again.",
            ],
            keyFacts: [
              {
                title: "Quality control",
                statement: "Ensuring products meet the required standard.",
              },
              {
                title: "Inspection checks",
                statement: "Dimensions, surface finish, fit, function and safety.",
              },
              {
                title: "Defects",
                statement: "Wrong sizes, rough surfaces, misaligned joints, faulty function.",
              },
              {
                title: "Quality cycle",
                statement: "Inspect, accept, reject, correct, inspect again.",
              },
            ],
            workedExample: {
              problem:
                "A batch of metal brackets fails inspection because holes are in the wrong places. What likely caused this?",
              steps: [
                "Hole positions come from marking out.",
                "Incorrect marking out measurements caused the defect.",
              ],
              answer: "Incorrect marking out measurements",
            },
            commonMistakes: [
              "Inspecting only appearance and ignoring dimensions and function",
              "Rejecting products without recording why — the cause is never found",
              "Assuming one good product means the whole batch is good",
            ],
            realLifeLink:
              "Kenyan factories and workshops inspect products before sale; rejected items are corrected or scrapped to protect their reputation.",
            diagrams: [qcTable, qcRing],
          },
          principles: [
            {
              kind: "definition",
              title: "Quality control",
              statement:
                "The process of checking products against a standard before release.",
            },
            {
              kind: "principle",
              title: "Inspection coverage",
              statement:
                "Check dimensions, finish, fit, function and safety.",
            },
            {
              kind: "principle",
              title: "Feedback",
              statement:
                "Rejected products feed back into correction until quality is met.",
            },
          ],
          questions: [
            q1(
              "pts9a-qc-01",
              "foundation",
              "What is quality control?",
              mcq(
                [
                  "Selling products quickly",
                  "Checking products meet the required standard",
                  "Making products cheaply",
                  "Advertising products",
                ],
                1,
              ),
              "Checking products meet the required standard",
              [
                "Quality control compares products to the standard.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts9a-qc-02",
              "foundation",
              "Which tool checks whether a hole matches the required size?",
              mcq(["Paint brush", "Calipers or gauge", "Hammer", "Saw"], 1),
              "Calipers or gauge",
              [
                "Calipers and gauges measure dimensions precisely.",
                "Match tool to check.",
              ],
            ),
            q1(
              "pts9a-qc-03",
              "foundation",
              "A rough, scratched surface is an example of a defect in —",
              mcq(["dimensions", "surface finish", "function", "safety"], 1),
              "surface finish",
              [
                "Surface finish covers smoothness and appearance.",
                "Classify the defect.",
              ],
            ),
            q1(
              "pts9a-qc-04",
              "foundation",
              "Trial assembly during inspection checks —",
              mcq(
                [
                  "the colour",
                  "whether parts fit together correctly",
                  "the price",
                  "the smell",
                ],
                1,
              ),
              "whether parts fit together correctly",
              [
                "Fit checks verify parts assemble as designed.",
                "Recall the fit check.",
              ],
            ),
            q1(
              "pts9a-qc-05",
              "foundation",
              "A product that does not work as intended fails the —",
              mcq(["dimension check", "function check", "visual check", "packaging check"], 1),
              "function check",
              [
                "Function checks test whether the product works.",
                "Match check to defect.",
              ],
            ),
            q1(
              "pts9a-qc-06",
              "foundation",
              "Sharp unfinished edges on a product are a —",
              mcq(
                [
                  "finishing fault and safety hazard",
                  "dimension fault only",
                  "colour fault",
                  "price fault",
                ],
                0,
              ),
              "finishing fault and safety hazard",
              [
                "Sharp edges show poor finishing and can injure users.",
                "Classify the defect.",
              ],
            ),
            q1(
              "pts9a-qc-07",
              "foundation",
              "In the quality cycle, defective products are —",
              mcq(
                [
                  "sold at a discount",
                  "rejected, corrected and inspected again",
                  "hidden in stock",
                  "painted over",
                ],
                1,
              ),
              "rejected, corrected and inspected again",
              [
                "Rejected products go back for correction then re-inspection.",
                "Recall the quality cycle.",
              ],
            ),
            q1(
              "pts9a-qc-08",
              "foundation",
              "Which check uses the eyes to find surface defects?",
              mcq(["Function check", "Visual check", "Dimension check", "Fit check"], 1),
              "Visual check",
              [
                "Visual checks spot scratches, colour faults and defects.",
                "Match check to method.",
              ],
            ),
            q1(
              "pts9a-qc-09",
              "foundation",
              "A safety check looks for —",
              mcq(
                [
                  "the brand name",
                  "hazards like sharp edges and loose parts",
                  "the price",
                  "the colour only",
                ],
                1,
              ),
              "hazards like sharp edges and loose parts",
              [
                "Safety checks find hazards that could injure users.",
                "Recall the safety check.",
              ],
            ),
            q1(
              "pts9a-qc-10",
              "foundation",
              "Why do producers inspect products before selling them?",
              mcq(
                [
                  "to make them heavier",
                  "to catch defects before customers receive them",
                  "to increase the price",
                  "to avoid cleaning them",
                ],
                1,
              ),
              "to catch defects before customers receive them",
              [
                "Inspection prevents faulty goods reaching buyers.",
                "Recall the purpose.",
              ],
            ),
            q1(
              "pts9a-qc-11",
              "standard",
              "A batch of doors has warping. Trace the likely stage where the fault began.",
              text(
                "the fault likely began at material selection or seasoning — unseasoned or wet timber warps; marking or cutting could also contribute if done badly",
                "unseasoned wood at material selection or seasoning stage",
              ),
              "Unseasoned wood at material selection or seasoning stage",
              [
                "Warping traces back to moisture in the timber.",
                "Trace the defect to its origin.",
              ],
            ),
            q1(
              "pts9a-qc-12",
              "advanced",
              "Explain why inspection should not rely on checking only one product from a batch.",
              text(
                "defects may affect only some products, so checking a sample or the whole batch catches faults a single check would miss",
                "defects may affect only some products in the batch",
              ),
              "Defects may affect only some products in the batch",
              [
                "Sampling or full checks cover the whole batch.",
                "Reason about batch inspection.",
              ],
            ),
            q1(
              "pts9a-qc-13",
              "standard",
              "A chair leg is 2 cm shorter than the drawing specifies. Which check detects this and what is it called?",
              text(
                "a dimension check using a ruler or calipers detects it; it is a dimension defect",
                "dimension check; dimension defect",
              ),
              "Dimension check — a dimension defect",
              [
                "Size deviations are found by measuring against the drawing.",
                "Identify check and defect type.",
              ],
            ),
            q1(
              "pts9a-qc-14",
              "standard",
              "Describe the quality control cycle.",
              text(
                "inspect the product, accept good ones, reject defective ones, correct the faults, then inspect again until quality is met",
                "inspect, accept, reject, correct, inspect again",
              ),
              "Inspect, accept, reject, correct, inspect again",
              [
                "The cycle repeats until products meet the standard.",
                "Recall the cycle stages.",
              ],
            ),
            q1(
              "pts9a-qc-15",
              "standard",
              "Why is it important to record why a product was rejected during inspection?",
              text(
                "records show which stage or process caused the defect so it can be corrected at the source",
                "so the cause of the defect can be found and fixed",
              ),
              "So the cause of the defect can be found and fixed",
              [
                "Documentation turns rejection into process improvement.",
                "Explain the purpose of records.",
              ],
            ),
            q1(
              "pts9a-qc-16",
              "standard",
              "Study the ring. Which of the following completes the cell marked ?",
              mcq(
                ["Inspect", "Accept", "?", "Correct"],
                2,
              ),
              "Reject",
              [
                "After inspection, defective products are rejected.",
                "Check the quality cycle order.",
              ],
              qcRing,
            ),
            q1(
              "pts9a-qc-17",
              "standard",
              "A metal gate squeaks when opened. Which inspection check would most likely find this fault?",
              mcq(
                ["Dimension check", "Function check", "Colour check", "Weight check"],
                1,
              ),
              "Function check",
              [
                "Testing how the gate operates is a function check.",
                "Match fault to check.",
              ],
            ),
            q1(
              "pts9a-qc-18",
              "standard",
              "Give two consequences for a producer who sells defective products regularly.",
              text(
                "customers complain and return goods; the producer's reputation falls and sales drop",
                "complaints and loss of reputation",
              ),
              "Complaints, returns and loss of reputation",
              [
                "Poor quality damages trust and business.",
                "Give two valid consequences.",
              ],
            ),
            q1(
              "pts9a-qc-19",
              "advanced",
              "A factory finds that 30% of its plastic cups have uneven rims. Propose a systematic approach to find and fix the cause.",
              text(
                "record the defect at inspection, trace it to the forming stage, check mould temperature and material batch, then adjust the process and re-inspect",
                "record defect, trace to forming stage, adjust process, re-inspect",
              ),
              "Record the defect, trace it to the forming stage, adjust and re-inspect",
              [
                "Systematic quality control links defects to process causes.",
                "Propose a structured investigation.",
              ],
            ),
            q1(
              "pts9a-qc-20",
              "advanced",
              "Evaluate: 'Inspection at the end of production is enough; there is no need to check during the process.'",
              text(
                "false — defects introduced early are hard to fix at the end; checking at each stage catches faults early and saves material and time",
                "false; early checks catch faults before they compound",
              ),
              "False — checking at each stage catches faults early",
              [
                "End-only inspection misses root causes and wastes material.",
                "Evaluate the claim.",
              ],
            ),
            q1(
              "pts9a-qc-21",
              "advanced",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Visual check", "Function check", "Safety check", "Colour check"], 1),
              "Function check",
              [
                "Function checks verify the product works.",
                "Match check to purpose.",
              ],
              table(
                ["Check", "Purpose"],
                [
                  ["Dimension check", "Verify sizes match the drawing"],
                  ["Fit check", "Verify parts assemble correctly"],
                  ["?", "Verify the product works as intended"],
                ],
              ),
            ),
            bq({
              key: "pts9a-qc-22",
              difficulty: "standard",
              prompt:
                "List four types of inspection checks used in production.",
              answer: text(
                "dimension check, visual check, fit check, function check; also safety check",
                "size, visual, fit, function or safety",
              ),
              finalAnswer:
                "Any four of dimension, visual, fit, function and safety checks",
              steps: [
                ["Name four inspection checks", "Any four valid checks.", "B1"],
              ],
            }),
            bq({
              key: "pts9a-qc-23",
              difficulty: "standard",
              prompt:
                "A batch of wooden spoons is rejected because edges are rough. Identify the stage responsible and one way to correct it.",
              answer: text(
                "the finishing stage — sanding was incomplete; re-sand the spoons and apply finish properly",
                "finishing; re-sand and finish properly",
              ),
              finalAnswer: "Finishing stage — re-sand and finish the spoons",
              steps: [
                ["Identify the responsible stage", "Rough edges mean finishing was incomplete.", "M1"],
                ["Give a correction", "Re-sand and apply finish properly.", "A1"],
              ],
            }),
            bq({
              key: "pts9a-qc-24",
              difficulty: "advanced",
              prompt:
                "Explain how the quality control cycle improves a production process over time.",
              answer: text(
                "each rejection is traced to its cause and corrected at the source, so fewer defects occur in later batches — quality improves continuously",
                "defects are traced and corrected at source so later batches improve",
              ),
              finalAnswer:
                "Defects are traced and corrected at source, so later batches improve",
              steps: [
                ["Explain the feedback role", "Rejections feed back to correct the process.", "M1"],
                ["State the long-term benefit", "Later batches have fewer defects.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
