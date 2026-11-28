import {
  bq,
  flow,
  makeConcept,
  mcq,
  num,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 9 Pre-Technical Studies (Junior School) — expansion strand B.
 * New strand: Tools, Materials and Workshop Safety.
 * Question keys are prefixed "pts9b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const toolsTable = table(
  ["Hand tool", "What it is used for", "Example of work"],
  [
    ["Saw", "Cuts wood and other soft materials", "Cutting timber to length"],
    ["Hammer", "Drives nails and shapes metal", "Nailing wood, light metal work"],
    ["Chisel", "Cuts and shapes wood or stone by hand", "Carving joints, cleaning mortar"],
    ["Screwdriver", "Turns screws to fasten or remove parts", "Assembling furniture"],
    ["Pliers", "Grips, bends and cuts wire and small parts", "Cutting wire, holding small objects"],
    ["Spanner / wrench", "Grips and turns nuts and bolts", "Tightening fixings on machines"],
  ],
  "Common hand tools and their uses",
);

const measureTable = table(
  ["Instrument", "What it measures or checks", "Typical use"],
  [
    ["Rule / ruler", "Length and width", "Marking and checking straight lines"],
    ["Tape measure", "Long distances", "Measuring timber, walls, plots"],
    ["Try square", "Right angles (90 degrees)", "Checking corners of frames"],
    ["Marking gauge", "Lines parallel to an edge", "Marking wood for cutting"],
    ["Spirit level", "Horizontal and vertical surfaces", "Checking shelves and foundations"],
    ["Protractor", "Angles", "Measuring angles on drawings and joints"],
  ],
  "Measuring and marking instruments",
);

const materialTable = table(
  ["Material", "Class", "Key properties"],
  [
    ["Oak", "Hardwood", "Hard, strong, durable; used for furniture and flooring"],
    ["Pine", "Softwood", "Light, easy to work, cheap; used for doors and frames"],
    ["Mild steel", "Ferrous metal", "Strong, magnetic, rusts; used for construction"],
    ["Aluminium", "Non-ferrous metal", "Light, does not rust, good conductor; used for windows and cans"],
    ["PVC", "Thermoplastic", "Light, waterproof, flexible; used for pipes and fittings"],
    ["Glass", "Inorganic material", "Hard, transparent, brittle; used for windows"],
  ],
  "Common materials and their properties",
);

const processFlow = flow(
  "Stages of making a product",
  [
    ["Marking out", "Draw lines and shapes on the material before cutting."],
    ["Cutting", "Remove material with a saw, shears or machine."],
    ["Joining", "Fix parts together by nailing, screwing, gluing or welding."],
    ["Forming", "Bend or shape the material without removing it."],
    ["Finishing", "Sand, paint or polish to protect and improve the look."],
    ["Testing", "Check the product works and meets the specification."],
  ],
  { caption: "Most products pass through these stages during manufacture." },
);

const ppeTable = table(
  ["Safety item", "Protects against", "When it is needed"],
  [
    ["Safety goggles", "Flying particles and splashes", "Sawing, drilling, grinding, soldering"],
    ["Ear muffs / plugs", "Loud noise damaging hearing", "Using noisy machines like drills"],
    ["Dust mask / respirator", "Breathing in dust and fumes", "Sanding, cutting, welding"],
    ["Safety boots", "Falling objects and sharp tools", "Any workshop floor work"],
    ["Apron / overalls", "Cuts, burns and dirt", "Working near tools and machines"],
    ["Gloves", "Cuts, heat and chemicals", "Handling sharp or hot materials"],
  ],
  "Personal protective equipment (PPE)",
);

const careFlow = ring(
  "Routine care cycle for hand tools",
  [
    ["Inspect", "Check for damage, loose parts or worn edges before use."],
    ["Use correctly", "Apply the tool only for its intended purpose."],
    ["Clean", "Wipe off dust, oil and dirt after every use."],
    ["Sharpen", "Keep blades and cutting edges sharp and safe."],
    ["Oil", "Lubricate moving parts to prevent rust and stiffness."],
    ["Store", "Hang tools neatly in a dry, safe place."],
  ],
  { caption: "Follow the cycle after every use to keep tools reliable." },
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Hand Tools and Measurement                           */
/* ------------------------------------------------------------------ */

export const preTechnicalStudies9ExpandB: StrandSeed = {
  slug: "tools-materials-and-safety",
  title: "Tools, Materials and Workshop Safety",
  subStrands: [
    {
      slug: "hand-tools-and-measurement",
      title: "Hand Tools and Measurement",
      description:
        "Identify common hand tools, measuring instruments and marking techniques used in technical work.",
      concepts: [
        makeConcept({
          slug: "hand-tools-for-cutting-and-joining",
          title: "Hand tools for cutting and joining",
          summary:
            "Describe saws, hammers, chisels, screwdrivers, pliers and spanners and their uses.",
          lesson: {
            objectives: [
              "Name common hand tools used in technical workshops",
              "Match each tool to the work it performs",
              "Explain how to use tools safely and correctly",
            ],
            explanation: [
              "A hand tool is a tool powered by hand rather than electricity or an engine. They are essential in workshops, construction sites and homes. Each tool is designed for a specific task, and using the right tool makes work easier, safer and more accurate.",
              "Cutting tools remove material: saws cut wood and soft materials, chisels shape wood and stone by hand, and shears cut sheet metal and plastic. Joining tools fasten parts together: hammers drive nails, screwdrivers turn screws, and spanners turn nuts and bolts.",
              "Gripping tools like pliers hold, bend and cut wire and small parts. Spanners and wrenches grip hexagonal nuts and bolts so they can be tightened or loosened. A drill can drill holes and drive screws quickly.",
              "Tools must be kept sharp, clean and undamaged. A blunt saw or chisel is dangerous because it slips easily. Always use a tool for its intended purpose and store tools properly after use so they last longer.",
            ],
            keyFacts: [
              { title: "Hand tool", statement: "A tool powered by hand, not by electricity or an engine." },
              { title: "Saw", statement: "Cuts wood and soft materials to length." },
              { title: "Chisel", statement: "Cuts and shapes wood or stone by hand." },
              { title: "Hammer", statement: "Drives nails and shapes metal." },
              { title: "Pliers", statement: "Grips, bends and cuts wire and small parts." },
            ],
            workedExample: {
              problem:
                "A carpenter needs to cut a piece of timber to the right length and then join two pieces with screws. Which tools should he use?",
              steps: [
                "Use a saw to cut the timber to length.",
                "Use a screwdriver (or drill) to drive the screws.",
              ],
              answer: "Saw for cutting, screwdriver or drill for joining",
            },
            commonMistakes: [
              "Using a tool for the wrong job, for example a screwdriver as a chisel",
              "Using blunt or damaged tools that can slip and cause injury",
              "Leaving tools lying around instead of storing them safely",
            ],
            realLifeLink:
              "Kenyan carpenters, masons and mechanics rely on hand tools every day — a jua kali artisan keeps a hammer, saw, chisel, pliers and spanners in his toolbox.",
            diagrams: [toolsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Hand tool",
              statement: "A tool powered by hand for cutting, shaping, gripping or joining materials.",
            },
            {
              kind: "property",
              title: "Correct use",
              statement: "Each tool is designed for one kind of work; using it wrongly damages the tool and risks injury.",
            },
            {
              kind: "principle",
              title: "Tool condition",
              statement: "Sharp, clean and undamaged tools are safer and more accurate.",
            },
          ],
          questions: [
            q1(
              "pts9b-tools-01",
              "foundation",
              "Which hand tool is used to cut wood to length?",
              mcq(["Hammer", "Saw", "Screwdriver", "Spanner"], 1),
              "Saw",
              ["A saw has teeth that cut wood and soft materials."],
            ),
            q1(
              "pts9b-tools-02",
              "foundation",
              "A hammer is mainly used to:",
              mcq(
                ["Cut wood", "Drive nails and shape metal", "Measure length", "Turn screws"],
                1,
              ),
              "Drive nails and shape metal",
              ["A hammer delivers blows to drive nails and shape metal."],
            ),
            q1(
              "pts9b-tools-03",
              "foundation",
              "Which tool would you use to turn a screw in a piece of wood?",
              mcq(["Chisel", "Saw", "Screwdriver", "Pliers"], 2),
              "Screwdriver",
              ["A screwdriver turns screws."],
            ),
            q1(
              "pts9b-tools-04",
              "foundation",
              "Pliers are mainly used to:",
              mcq(
                ["Grip, bend and cut wire", "Measure angles", "Drive nails", "Cut timber"],
                0,
              ),
              "Grip, bend and cut wire",
              ["Pliers grip, bend and cut wire and small parts."],
            ),
            q1(
              "pts9b-tools-05",
              "standard",
              "A carpenter needs to shape the edge of a wooden door. Which tool is most suitable and why?",
              text(["a chisel — it cuts and shapes wood by hand with controlled strokes"]),
              "Chisel — it cuts and shapes wood by hand",
              ["Chisel cuts and shapes wood or stone by hand.", "Identify tool and justify."],
            ),
            q1(
              "pts9b-tools-06",
              "standard",
              "State two uses of a spanner (wrench) in a workshop.",
              text([
                "turning nuts and bolts; tightening or loosening fixings on machines",
                "tightening and loosening nuts and bolts",
              ]),
              "Turning and tightening or loosening nuts and bolts",
              ["A spanner grips hexagonal nuts and bolts.", "Name two actions."],
            ),
            q1(
              "pts9b-tools-07",
              "standard",
              "Why should a blunt saw be sharpened before use?",
              text([
                "a blunt saw requires more force, is tiring and can slip, causing injury",
                "blunt tools slip easily and can injure the user; sharpening makes cutting safe and easy",
              ]),
              "A blunt saw is dangerous because it slips easily and needs more force",
              ["Blunt tools slip and need more force.", "Explain the safety risk."],
            ),
            q1(
              "pts9b-tools-08",
              "standard",
              "Which tool is used to cut sheet metal into shape?",
              mcq(
                ["Wood saw", "Tin snips / shears", "Hammer", "Try square"],
                1,
              ),
              "Tin snips / shears",
              ["Shears cut sheet metal and thin materials."],
            ),
            q1(
              "pts9b-tools-09",
              "advanced",
              "A student uses a screwdriver handle as a chisel to remove old paint. Explain two problems with this.",
              text([
                "the screwdriver is not designed for prying so it can bend or snap and injure the user; it may also damage the material being worked on",
                "wrong tool for the job risks injury and damages the tool",
              ]),
              "Wrong tool risks injury to the user and damages the screwdriver",
              ["Tool not designed for the task.", "Risk of injury and damage."],
            ),
            q1(
              "pts9b-tools-10",
              "advanced",
              "Explain why it is safer to cut towards yourself with a chisel than away from your body when carving wood.",
              text([
                "the hand holding the chisel is protected behind the blade; if the chisel slips it moves away from fingers and body",
                "cutting towards the holding hand keeps fingers out of the path of a slip",
              ]),
              "The holding hand stays behind the blade so a slip cannot hit it",
              ["Identify the hand position.", "Explain slip protection."],
            ),
            bq({
              key: "pts9b-tools-11",
              difficulty: "foundation",
              prompt: "Match each tool to its use: hammer, saw, screwdriver.",
              answer: text([
                "hammer drives nails; saw cuts wood; screwdriver turns screws",
              ]),
              finalAnswer: "Hammer drives nails, saw cuts wood, screwdriver turns screws",
              steps: [
                ["Match each tool correctly.", "One mark per correct match.", "M1"],
                ["All three correct.", "Award full marks.", "A1"],
              ],
              notes: ["Accept correct pairs in any order."],
            }),
            bq({
              key: "pts9b-tools-12",
              difficulty: "standard",
              prompt: "State two safety rules when using hand tools in a workshop.",
              answer: text([
                "use the right tool for the job; keep tools sharp and undamaged; store tools safely; wear eye protection",
              ]),
              finalAnswer: "e.g. Use the correct tool and keep tools sharp and stored safely",
              steps: [
                ["Name one safety rule.", "Any valid rule.", "B1"],
                ["Name a second rule.", "Any valid rule.", "B1"],
              ],
            }),
            q1(
              "pts9b-tools-13",
              "foundation",
              "Which of the following is a cutting tool?",
              mcq(["Spanner", "Chisel", "Pliers", "Spirit level"], 1),
              "Chisel",
              ["A chisel cuts and shapes wood or stone."],
            ),
            q1(
              "pts9b-tools-14",
              "standard",
              "A jua kali artisan must join two metal sheets with bolts. Which two tools are needed?",
              text(["a spanner to turn the nuts and bolts; possibly a screwdriver for slotted bolts"], ),
              "Spanner (and screwdriver if slotted bolts are used)",
              ["Identify the fastening method.", "Choose matching tools."],
            ),
            q1(
              "pts9b-tools-15",
              "foundation",
              "What is a hand tool?",
              mcq(
                [
                  "A tool powered by electricity",
                  "A tool powered by hand",
                  "A tool powered by an engine",
                  "A tool that only measures",
                ],
                1,
              ),
              "A tool powered by hand",
              ["Hand tools are powered by hand, not electricity or engines."],
            ),
            q1(
              "pts9b-tools-16",
              "standard",
              "Explain why tools should not be left lying on the floor after use.",
              text([
                "they can cause tripping accidents and get damaged; storing them safely keeps the workshop tidy and the tools reliable",
                "tripping hazard and tools can be lost or damaged",
              ]),
              "Left tools cause tripping accidents and can be damaged or lost",
              ["Identify the hazard.", "Explain the consequence."],
            ),
            q1(
              "pts9b-tools-17",
              "advanced",
              "A drill is both a cutting and a joining tool. Explain how it performs each function.",
              text([
                "its rotating bit removes material to make holes and can also drive screws for joining parts",
                "bit drills holes (cutting) and drives screws (joining)",
              ]),
              "The bit cuts holes and drives screws for joining",
              ["Describe the cutting function.", "Describe the joining function."],
            ),
            q1(
              "pts9b-tools-18",
              "foundation",
              "Which tool grips and bends wire?",
              mcq(["Saw", "Pliers", "Hammer", "Try square"], 1),
              "Pliers",
              ["Pliers grip, bend and cut wire."],
            ),
            q1(
              "pts9b-tools-19",
              "standard",
              "State one reason a chisel should have a sharp, undamaged edge.",
              text([
                "a sharp edge cuts cleanly and needs less force; a damaged edge can slip and cause injury",
                "sharp edge cuts cleanly and is safer",
              ]),
              "A sharp edge cuts cleanly, needs less force and is safer",
              ["Sharp tools need less force.", "Explain safety benefit."],
            ),
            q1(
              "pts9b-tools-20",
              "advanced",
              "Compare the hammer and the mallet. When would a mallet be preferred?",
              text([
                "a hammer has a hard metal head for driving nails and shaping; a mallet has a soft head (wood or rubber) that does not damage the work, preferred for assembling wood joints or tapping parts without marks",
                "mallet has a soft head so it will not damage delicate work",
              ]),
              "A mallet's soft head protects the workpiece from damage",
              ["Compare head materials.", "Give when mallet is preferred."],
            ),
            q1(
              "pts9b-tools-21",
              "foundation",
              "Which tool would you use to tighten a nut on a bicycle wheel?",
              mcq(["Saw", "Spanner", "Chisel", "Marking gauge"], 1),
              "Spanner",
              ["A spanner grips and turns nuts and bolts."],
            ),
            q1(
              "pts9b-tools-22",
              "standard",
              "A student damages a screwdriver by using it to pry open a tin. State two things that could go wrong.",
              text([
                "the tip can twist or snap causing injury; the handle can crack and the screwdriver becomes useless",
                "injury from breaking tool and damage to the tool",
              ]),
              "The tool can break and injure the user and be rendered useless",
              ["Identify breakage risk.", "Identify injury and damage."],
            ),
            q1(
              "pts9b-tools-23",
              "advanced",
              "Explain why a workshop should provide the correct tool for each job rather than asking workers to improvise with whatever is available.",
              text([
                "the correct tool is safer, more accurate and faster; improvising with wrong tools risks injury, damages materials and wastes time",
                "correct tools are safer, more accurate and efficient",
              ]),
              "Correct tools are safer, more accurate and more efficient",
              ["Safety argument.", "Accuracy and efficiency argument."],
            ),
          ],
        }),
        makeConcept({
          slug: "measuring-instruments-and-marking",
          title: "Measuring instruments and marking",
          summary:
            "Describe rulers, tape measures, try squares, spirit levels, marking gauges and protractors.",
          lesson: {
            objectives: [
              "Name measuring and marking instruments used in technical work",
              "Match each instrument to what it measures or checks",
              "Explain the role of accurate measurement and marking out",
            ],
            explanation: [
              "Measurement is the foundation of all technical work. Before cutting or joining, a worker must know exactly what size the product should be. Measuring instruments give accurate readings so that parts fit together correctly.",
              "A rule or ruler measures length and width in millimetres or centimetres. A tape measure measures long distances, such as walls, timber and plots of land. A protractor measures angles in degrees, used on drawings and joints.",
              "Checking instruments verify accuracy: a try square checks whether corners are exactly 90 degrees, a spirit level checks whether a surface is horizontal or vertical, and a marking gauge marks lines parallel to an edge on wood. A pair of calipers measures the thickness of thin materials and the diameter of small objects.",
              "Marking out means transferring the design from the drawing onto the material using pencils, marking gauges and squares before cutting. Accurate marking out prevents waste of material and ensures the final product matches the plan.",
            ],
            keyFacts: [
              { title: "Tape measure", statement: "Measures long distances such as walls and timber." },
              { title: "Try square", statement: "Checks whether corners are 90 degrees." },
              { title: "Spirit level", statement: "Checks horizontal and vertical surfaces." },
              { title: "Marking gauge", statement: "Marks lines parallel to an edge." },
              { title: "Protractor", statement: "Measures angles in degrees." },
            ],
            workedExample: {
              problem:
                "A carpenter wants to check that a wooden frame has square corners before gluing it. Which instrument should he use?",
              steps: [
                "Square corners are 90 degrees.",
                "A try square checks right angles.",
              ],
              answer: "Try square",
            },
            commonMistakes: [
              "Measuring from the wrong end of a rule — start at the zero mark",
              "Using a worn or damaged tape that gives wrong readings",
              "Skipping marking out and cutting freehand, wasting material",
            ],
            realLifeLink:
              "Kenyan builders use spirit levels to check walls and foundations and tape measures to measure rooms before buying materials.",
            diagrams: [measureTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Measurement",
              statement: "Comparing a quantity with a standard unit to get an accurate value.",
            },
            {
              kind: "property",
              title: "Checking instruments",
              statement: "Try squares, levels and gauges verify that work is accurate and square.",
            },
            {
              kind: "principle",
              title: "Marking out",
              statement: "Lines and shapes are drawn on material before cutting so the product matches the plan.",
            },
          ],
          questions: [
            q1(
              "pts9b-measure-01",
              "foundation",
              "Which instrument measures long distances such as walls and plots?",
              mcq(["Rule", "Tape measure", "Try square", "Protractor"], 1),
              "Tape measure",
              ["A tape measure measures long distances."],
            ),
            q1(
              "pts9b-measure-02",
              "foundation",
              "A try square is used to check:",
              mcq(
                ["Whether corners are 90 degrees", "Long distances", "Angles over 90 degrees", "Weight"],
                0,
              ),
              "Whether corners are 90 degrees",
              ["A try square checks right angles."],
            ),
            q1(
              "pts9b-measure-03",
              "foundation",
              "Which instrument checks whether a shelf is horizontal?",
              mcq(
                ["Protractor", "Spirit level", "Marking gauge", "Calipers"],
                1,
              ),
              "Spirit level",
              ["A spirit level checks horizontal and vertical surfaces."],
            ),
            q1(
              "pts9b-measure-04",
              "foundation",
              "A protractor measures:",
              mcq(["Length", "Angles", "Weight", "Temperature"], 1),
              "Angles",
              ["A protractor measures angles in degrees."],
            ),
            q1(
              "pts9b-measure-05",
              "standard",
              "Explain what marking out means and why it is done before cutting.",
              text([
                "marking out is drawing lines and shapes on the material following the plan; it prevents mistakes and waste when cutting",
                "transferring the design to the material before cutting so parts are accurate",
              ]),
              "Marking out transfers the plan onto the material to guide accurate cutting",
              ["Define marking out.", "Explain why before cutting."],
            ),
            q1(
              "pts9b-measure-06",
              "standard",
              "A worker measures a board as 1.2 m using a tape. Convert this to centimetres.",
              num(120, "cm"),
              "120 cm",
              ["1 m = 100 cm, so 1.2 m = 120 cm.", "Convert units correctly."],
            ),
            q1(
              "pts9b-measure-07",
              "standard",
              "Which instrument marks a line parallel to the edge of a piece of wood?",
              mcq(
                ["Spirit level", "Marking gauge", "Protractor", "Tape measure"],
                1,
              ),
              "Marking gauge",
              ["A marking gauge marks lines parallel to an edge."],
            ),
            q1(
              "pts9b-measure-08",
              "standard",
              "Why should measurements always start from the zero mark on a rule?",
              text([
                "starting from zero gives accurate readings; starting from another point adds an error to every measurement",
                "zero gives true length; other points add error",
              ]),
              "Starting at zero gives true measurements without error",
              ["Explain zero reference.", "Explain the error."],
            ),
            q1(
              "pts9b-measure-09",
              "advanced",
              "A spirit level shows a bubble off-centre on a shelf. What does this tell the worker and what should be done?",
              text([
                "the shelf is not level (tilted); the worker must adjust the supports or shims until the bubble sits centred between the lines",
                "shelf is tilted; adjust supports until the bubble is centred",
              ]),
              "The shelf is tilted; adjust it until the bubble is centred",
              ["Interpret the bubble position.", "State the correction."],
            ),
            q1(
              "pts9b-measure-10",
              "advanced",
              "Explain why two measurements of the same object can differ and how to reduce this problem.",
              text([
                "parallax error (reading from an angle), worn instruments or careless alignment cause differences; read at eye level, check instrument condition and repeat measurements",
                "reading angle, worn tools and carelessness cause errors; read carefully and repeat",
              ]),
              "Parallax, worn instruments and carelessness cause differences; read carefully and repeat",
              ["Name causes of error.", "Give ways to reduce it."],
            ),
            bq({
              key: "pts9b-measure-11",
              difficulty: "foundation",
              prompt: "Name two instruments used to check squareness and levelness.",
              answer: text(["try square and spirit level"]),
              finalAnswer: "Try square and spirit level",
              steps: [
                ["Name one instrument.", "Any valid instrument.", "B1"],
                ["Name a second.", "Any valid instrument.", "B1"],
              ],
            }),
            q1(
              "pts9b-measure-12",
              "foundation",
              "Which unit is most common for measuring length in technical drawings?",
              mcq(["Metre", "Millimetre", "Kilogram", "Litre"], 1),
              "Millimetre",
              ["Technical drawings usually use millimetres."],
            ),
            q1(
              "pts9b-measure-13",
              "standard",
              "A marking gauge is set to 5 mm from the edge of a plank. What will it do?",
              text([
                "it will scribe a line 5 mm away from the edge, parallel to the edge, for guiding a cut or joint",
                "marks a line 5 mm from the edge parallel to the edge",
              ]),
              "It marks a line 5 mm from the edge, parallel to the edge",
              ["Understand gauge setting.", "Describe the line produced."],
            ),
            q1(
              "pts9b-measure-14",
              "standard",
              "State two reasons why accurate measurement matters in manufacturing.",
              text([
                "parts must fit together correctly; mistakes waste expensive material and time",
                "correct fit of parts and avoiding waste of material",
              ]),
              "Parts must fit correctly and material waste is avoided",
              ["Fit reason.", "Waste/time reason."],
            ),
            q1(
              "pts9b-measure-15",
              "advanced",
              "A carpenter cuts a shelf 50 cm long but needs 60 cm. Explain two consequences of this measurement error.",
              text([
                "the shelf will be too short to fit its supports or span; the worker must cut a new piece wasting the first one and losing time",
                "shelf too short and material wasted",
              ]),
              "The shelf will be too short and the cut piece is wasted",
              ["Fit consequence.", "Waste consequence."],
            ),
            q1(
              "pts9b-measure-16",
              "foundation",
              "A ruler measures in which unit?",
              mcq(["Kilograms", "Millimetres or centimetres", "Litres", "Watts"], 1),
              "Millimetres or centimetres",
              ["Rulers measure length in mm or cm."],
            ),
            q1(
              "pts9b-measure-17",
              "standard",
              "Explain why a try square is more reliable than the eye for checking a 90 degree corner.",
              text([
                "the eye cannot judge angles precisely; the try square has fixed blades set exactly at 90 degrees so the check is accurate",
                "fixed blades at 90 degrees give accurate check",
              ]),
              "Its fixed blades are set exactly at 90 degrees",
              ["Eye limitation.", "Square advantage."],
            ),
            q1(
              "pts9b-measure-18",
              "advanced",
              "A drawing shows a part 120 mm long. A student measures it as 12 cm on a rule. Is this correct? Explain.",
              text([
                "yes — 12 cm equals 120 mm because 1 cm = 10 mm; both measurements describe the same length",
                "correct; 12 cm = 120 mm",
              ]),
              "Correct — 12 cm equals 120 mm",
              ["Convert units.", "Compare values."],
            ),
            q1(
              "pts9b-measure-19",
              "foundation",
              "Which instrument measures the thickness of a thin sheet of metal?",
              mcq(
                ["Tape measure", "Calipers", "Protractor", "Marking gauge"],
                1,
              ),
              "Calipers",
              ["Calipers measure thickness and small diameters."],
            ),
            q1(
              "pts9b-measure-20",
              "standard",
              "State two pieces of information a good marking-out should include.",
              text([
                "accurate dimensions from the drawing and clear cutting lines; also any joinery or hole positions",
                "dimensions, cutting lines, joinery details",
              ]),
              "Dimensions, cutting lines and joinery details",
              ["Dimension info.", "Line/joint info."],
            ),
            q1(
              "pts9b-measure-21",
              "advanced",
              "A spirit level gives a different result when rotated 180 degrees on the same surface. What does this suggest and what should be done?",
              text([
                "the level may be inaccurate or the surface uneven; check the instrument on a known flat surface and re-level or replace it if faulty",
                "level may be faulty; test it on a known flat surface",
              ]),
              "The level may be inaccurate; test it on a known flat surface",
              ["Interpret the inconsistency.", "Suggest verification."],
            ),
            q1(
              "pts9b-measure-22",
              "foundation",
              "What is the first step before cutting any material?",
              mcq(
                ["Marking out and measuring", "Painting", "Welding", "Polishing"],
                0,
              ),
              "Marking out and measuring",
              ["Measure and mark before cutting."],
            ),
            q1(
              "pts9b-measure-23",
              "standard",
              "Explain why a worker should check instruments before starting a job.",
              text([
                "damaged or inaccurate instruments give wrong readings; checking them first prevents costly mistakes in the finished product",
                "inaccurate tools cause errors; check before use",
              ]),
              "Damaged instruments give wrong readings and cause costly errors",
              ["Fault consequence.", "Prevention."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "materials-and-manufacturing",
      title: "Materials and Manufacturing",
      description:
        "Classify common materials by properties and describe the main stages of manufacturing a product.",
      concepts: [
        makeConcept({
          slug: "common-materials-and-properties",
          title: "Common materials and their properties",
          summary:
            "Describe wood, metals, plastics, glass and ceramics and match materials to uses.",
          lesson: {
            objectives: [
              "Classify materials as wood, metal, plastic or other",
              "Describe properties such as hardness, strength, conductivity and corrosion resistance",
              "Select suitable materials for given products",
            ],
            explanation: [
              "Materials are chosen for products based on their properties — hardness, strength, flexibility, conductivity, corrosion resistance and appearance. A good material performs its job safely, lasts long and is affordable.",
              "Wood is classified as hardwood (oak, mahogany) or softwood (pine, cypress). Hardwoods are strong and durable for furniture and flooring; softwoods are light and easy to work for doors, frames and formwork. Metals are ferrous (iron and steel, magnetic, can rust) or non-ferrous (aluminium, copper, brass — lighter and rust-resistant).",
              "Plastics are synthetic materials that are light, waterproof and easy to mould — used for pipes, buckets, bottles and electrical insulation. Glass is hard, transparent and brittle, used for windows and containers. Ceramics (clay, bricks, tiles) are hard and heat-resistant but brittle.",
              "Each property matters: a cooking pot needs heat resistance and non-reactivity, an electrical wire needs conductivity, a raincoat needs waterproofing, and a bridge needs strength and toughness. Engineers always match material properties to the job required.",
            ],
            keyFacts: [
              { title: "Hardwood", statement: "Strong durable wood such as oak; used for furniture and flooring." },
              { title: "Softwood", statement: "Light easy-to-work wood such as pine; used for doors and frames." },
              { title: "Ferrous metal", statement: "Iron-based metals that are magnetic and can rust, e.g. steel." },
              { title: "Non-ferrous metal", statement: "Metals like aluminium and copper that resist rusting." },
              { title: "Thermoplastic", statement: "A plastic that softens when heated, e.g. PVC." },
            ],
            workedExample: {
              problem:
                "A manufacturer needs a material for water pipes that will not rust and is light. Suggest a suitable material and justify your choice.",
              steps: [
                "Rust resistance and light weight are needed.",
                "PVC plastic or aluminium are non-rusting and light.",
              ],
              answer: "PVC or aluminium — non-rusting, light and waterproof",
            },
            commonMistakes: [
              "Choosing material by looks alone without checking properties",
              "Thinking all metals rust — non-ferrous metals resist corrosion",
              "Using brittle materials like glass where toughness is needed",
            ],
            realLifeLink:
              "Kenyan manufacturers choose mabati (corrugated iron) for roofs, PVC for water pipes and aluminium for window frames based on these properties.",
            diagrams: [materialTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Material property",
              statement: "A characteristic such as hardness, strength or conductivity that determines how a material behaves.",
            },
            {
              kind: "property",
              title: "Material classes",
              statement: "Materials are grouped as wood, metal, plastic, ceramic and glass.",
            },
            {
              kind: "principle",
              title: "Fit for purpose",
              statement: "The best material is the one whose properties match the product's requirements.",
            },
          ],
          questions: [
            q1(
              "pts9b-mat-01",
              "foundation",
              "Which of the following is a hardwood?",
              mcq(["Pine", "Oak", "Cypress", "Balsa"], 1),
              "Oak",
              ["Oak is a hardwood; pine and cypress are softwoods."],
            ),
            q1(
              "pts9b-mat-02",
              "foundation",
              "Steel is classified as which type of metal?",
              mcq(
                ["Non-ferrous", "Ferrous", "Plastic", "Ceramic"],
                1,
              ),
              "Ferrous",
              ["Steel contains iron and is ferrous."],
            ),
            q1(
              "pts9b-mat-03",
              "foundation",
              "Which material is used for making water pipes because it is waterproof and does not rust?",
              mcq(["Mild steel", "PVC", "Cast iron", "Copper sheet"], 1),
              "PVC",
              ["PVC is waterproof and rust-resistant."],
            ),
            q1(
              "pts9b-mat-04",
              "foundation",
              "Glass is best described as:",
              mcq(
                ["Soft and flexible", "Hard, transparent and brittle", "Light and rust-proof metal", "A type of wood"],
                1,
              ),
              "Hard, transparent and brittle",
              ["Glass is hard, transparent and brittle."],
            ),
            q1(
              "pts9b-mat-05",
              "standard",
              "Explain why aluminium is preferred over mild steel for window frames in coastal areas.",
              text([
                "aluminium does not rust while steel corrodes in salty coastal air; aluminium is also lighter",
                "aluminium resists rust and is lighter than steel",
              ]),
              "Aluminium resists rusting and is lighter than steel",
              ["Corrosion resistance.", "Weight advantage."],
            ),
            q1(
              "pts9b-mat-06",
              "standard",
              "State two properties of plastics that make them useful for household items.",
              text([
                "light weight and waterproof; also easy to mould into shapes and do not rot",
                "light, waterproof and easy to shape",
              ]),
              "Light, waterproof and easy to mould",
              ["Name two properties."],
            ),
            q1(
              "pts9b-mat-07",
              "standard",
              "Why is oak chosen for making strong furniture while pine is chosen for door frames?",
              text([
                "oak is a hardwood — hard, strong and durable, ideal for furniture; pine is a softwood — light and easy to work, suitable for frames",
                "oak is stronger for furniture; pine is lighter and easier for frames",
              ]),
              "Oak's strength suits furniture; pine's lightness suits frames",
              ["Compare hardness/strength.", "Match to use."],
            ),
            q1(
              "pts9b-mat-08",
              "standard",
              "A pot for cooking must withstand high heat. Which property is most important when selecting its material?",
              mcq(
                ["Transparency", "Heat resistance", "Flexibility", "Light weight"],
                1,
              ),
              "Heat resistance",
              ["Cookware needs materials that withstand heat."],
            ),
            q1(
              "pts9b-mat-09",
              "advanced",
              "A bridge cable must be strong and flexible. Explain why steel is chosen over aluminium for this purpose.",
              text([
                "steel has higher tensile strength and toughness, so it can carry heavy loads and resist repeated stress without breaking; aluminium is lighter but weaker for this load",
                "steel is stronger and tougher for carrying heavy loads",
              ]),
              "Steel's higher strength and toughness suit heavy loading",
              ["Compare strength.", "Compare toughness."],
            ),
            q1(
              "pts9b-mat-10",
              "advanced",
              "A student suggests making a hammer head from glass because glass is hard. Explain why this is a bad choice.",
              text([
                "glass is hard but brittle — it shatters under impact instead of deforming; a hammer head needs toughness and strength, so steel or iron is used",
                "glass is brittle and shatters on impact; needs toughness",
              ]),
              "Glass is brittle and shatters under impact; toughness is needed",
              ["Identify brittleness.", "State the required property."],
            ),
            bq({
              key: "pts9b-mat-11",
              difficulty: "foundation",
              prompt: "Classify these materials: oak, aluminium, PVC, brick.",
              answer: text([
                "oak — wood; aluminium — metal; PVC — plastic; brick — ceramic",
              ]),
              finalAnswer: "Oak wood, aluminium metal, PVC plastic, brick ceramic",
              steps: [
                ["Classify each material correctly.", "One mark per correct class.", "M1"],
                ["All four correct.", "Award full marks.", "A1"],
              ],
              notes: ["Accept 'non-ferrous metal' for aluminium."],
            }),
            q1(
              "pts9b-mat-12",
              "foundation",
              "Which of the following materials conducts electricity well?",
              mcq(["Rubber", "Copper", "PVC", "Wood"], 1),
              "Copper",
              ["Copper is a good electrical conductor; the others insulate."],
            ),
            q1(
              "pts9b-mat-13",
              "standard",
              "Explain the difference between a ferrous and a non-ferrous metal.",
              text([
                "ferrous metals contain iron and are magnetic and can rust; non-ferrous metals do not contain iron, are usually non-magnetic and resist rusting",
                "ferrous contain iron and rust; non-ferrous do not and resist rust",
              ]),
              "Ferrous metals contain iron and rust; non-ferrous do not and resist rust",
              ["Ferrous definition.", "Non-ferrous definition."],
            ),
            q1(
              "pts9b-mat-14",
              "standard",
              "State two properties of ceramics (bricks and tiles) that suit building construction.",
              text([
                "hardness and durability; also fire resistance and low cost",
                "hard, durable, fire-resistant and cheap",
              ]),
              "Hard, durable, fire-resistant and inexpensive",
              ["Name two properties."],
            ),
            q1(
              "pts9b-mat-15",
              "advanced",
              "Why are thermoplastics like PVC used for water pipes instead of metals like copper?",
              text([
                "PVC is cheaper, does not corrode, is light and easy to join by solvent welding; copper is more expensive and harder to install though it conducts heat better",
                "PVC is cheaper, rust-proof and easy to join",
              ]),
              "PVC is cheaper, corrosion-proof and easy to install",
              ["Cost advantage.", "Corrosion and installation advantage."],
            ),
            q1(
              "pts9b-mat-16",
              "foundation",
              "Which material is magnetic?",
              mcq(["Aluminium", "Mild steel", "PVC", "Glass"], 1),
              "Mild steel",
              ["Ferrous metals like steel are magnetic."],
            ),
            q1(
              "pts9b-mat-17",
              "standard",
              "Explain why 'fit for purpose' is the best rule when choosing a material.",
              text([
                "a material must have the properties the product needs; using the wrong material causes failure, waste and danger regardless of cost",
                "material must match the job required of the product",
              ]),
              "The material must match the requirements of the product",
              ["Define fit for purpose.", "Explain consequence of wrong choice."],
            ),
            q1(
              "pts9b-mat-18",
              "advanced",
              "Compare hardwood and softwood for making a garden bench that stays outdoors all year.",
              text([
                "hardwood like teak resists rot and weather better for outdoor use; softwood like pine needs treatment and may rot if unprotected",
                "hardwood resists rot and weather better outdoors",
              ]),
              "Hardwood resists rot and weather better for outdoor use",
              ["Compare durability.", "Relate to outdoor use."],
            ),
            q1(
              "pts9b-mat-19",
              "foundation",
              "Which property describes a material's ability to resist breaking under impact?",
              mcq(["Hardness", "Toughness", "Transparency", "Conductivity"], 1),
              "Toughness",
              ["Toughness is resistance to breaking under impact."],
            ),
            q1(
              "pts9b-mat-20",
              "standard",
              "State two reasons why mild steel is widely used in construction.",
              text([
                "it is strong, cheap and easy to shape; also widely available and can be reinforced with concrete",
                "strong, cheap, available and easy to work",
              ]),
              "Strong, cheap, available and easy to work",
              ["Name two advantages."],
            ),
            q1(
              "pts9b-mat-21",
              "advanced",
              "A raincoat is made of PVC-coated fabric. Explain how two properties of the material help it do its job.",
              text([
                "waterproofing keeps rain out and flexibility lets it move with the body; the coating also adds strength",
                "waterproof keeps rain out; flexible for movement",
              ]),
              "Waterproofing keeps rain out; flexibility allows movement",
              ["Waterproof property.", "Flexibility property."],
            ),
            q1(
              "pts9b-mat-22",
              "foundation",
              "Which material is used for making bricks and roof tiles?",
              mcq(["Aluminium", "Clay (ceramic)", "PVC", "Copper"], 1),
              "Clay (ceramic)",
              ["Bricks and tiles are made from fired clay."],
            ),
            q1(
              "pts9b-mat-23",
              "standard",
              "A worker must choose between glass and acrylic (a plastic) for a school window. State one advantage acrylic has over glass.",
              text([
                "acrylic is lighter and does not shatter dangerously; it is also easier to cut and shape",
                "lighter, safer and easier to work than glass",
              ]),
              "Acrylic is lighter, safer and easier to shape than glass",
              ["Safety advantage.", "Workability advantage."],
            ),
          ],
        }),
        makeConcept({
          slug: "manufacturing-processes",
          title: "Manufacturing processes",
          summary:
            "Describe marking out, cutting, joining, forming and finishing in making products.",
          lesson: {
            objectives: [
              "List the main stages of manufacturing a product",
              "Describe cutting, joining, forming and finishing processes",
              "Choose suitable joining and finishing methods for different materials",
            ],
            explanation: [
              "Manufacturing is the process of turning raw materials into finished products. It follows stages: understanding the need, designing, marking out, cutting, joining, forming, finishing and testing. Each stage adds value to the material.",
              "Marking out transfers the design onto the material before any cutting. Cutting removes material using saws, shears, lasers or machines. Joining fixes parts together — by nails and screws for wood, welding and soldering for metals, and adhesives for plastics.",
              "Forming shapes material without removing it — bending sheet metal, folding, rolling or moulding plastics. Finishing improves appearance and protects the product: sanding smooths surfaces, painting adds colour and protection, oiling prevents rust, and polishing gives shine.",
              "The order matters: cutting before joining, forming before finishing, and testing at the end. Skipping marking out causes errors; poor finishing lets products rust or wear quickly. A well-made product is accurate, safe, durable and attractive.",
            ],
            keyFacts: [
              { title: "Marking out", statement: "Drawing the design on material before cutting." },
              { title: "Joining", statement: "Fixing parts by nails, screws, welding, soldering or glue." },
              { title: "Forming", statement: "Shaping material without removing it, e.g. bending." },
              { title: "Finishing", statement: "Sanding, painting, oiling and polishing to protect and improve." },
              { title: "Testing", statement: "Checking the finished product works and meets the specification." },
            ],
            workedExample: {
              problem:
                "A student makes a wooden stool. List the stages he should follow from timber to finished stool.",
              steps: [
                "Measure and mark out the timber pieces.",
                "Cut, join (nail/screw), sand and finish with paint or varnish.",
              ],
              answer: "Mark out, cut, join, sand and finish",
            },
            commonMistakes: [
              "Cutting before marking out — the part will be wrong size",
              "Joining before checking parts fit — mistakes are hard to undo",
              "Skipping finishing — the product rusts, scratches or looks unfinished",
            ],
            realLifeLink:
              "Kenyan furniture workshops follow these stages: timber is marked, sawn, joined, sanded and painted before a chair or table leaves the workshop.",
            diagrams: [processFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Manufacturing",
              statement: "The process of converting raw materials into finished products.",
            },
            {
              kind: "property",
              title: "Process stages",
              statement: "Marking out, cutting, joining, forming, finishing and testing.",
            },
            {
              kind: "principle",
              title: "Sequence",
              statement: "Each stage must be completed correctly before moving to the next.",
            },
          ],
          questions: [
            q1(
              "pts9b-proc-01",
              "foundation",
              "What is the first stage in manufacturing before cutting begins?",
              mcq(["Painting", "Marking out", "Testing", "Selling"], 1),
              "Marking out",
              ["Marking out transfers the design to the material first."],
            ),
            q1(
              "pts9b-proc-02",
              "foundation",
              "Which process joins two pieces of metal using heat?",
              mcq(["Nailing", "Gluing", "Welding", "Sanding"], 2),
              "Welding",
              ["Welding joins metals using heat."],
            ),
            q1(
              "pts9b-proc-03",
              "foundation",
              "Sanding and painting are examples of which stage?",
              mcq(["Marking out", "Finishing", "Cutting", "Forming"], 1),
              "Finishing",
              ["Sanding and painting are finishing processes."],
            ),
            q1(
              "pts9b-proc-04",
              "foundation",
              "Bending a sheet of metal into a curve is an example of:",
              mcq(["Cutting", "Forming", "Joining", "Testing"], 1),
              "Forming",
              ["Forming shapes material without removing it."],
            ),
            q1(
              "pts9b-proc-05",
              "standard",
              "Explain why marking out must be done before cutting.",
              text([
                "marking out transfers the design onto the material; without it the worker cannot know where to cut and material is wasted",
                "it guides accurate cutting; skipping it wastes material",
              ]),
              "Marking out guides where to cut; without it material is wasted",
              ["Purpose of marking.", "Consequence of skipping."],
            ),
            q1(
              "pts9b-proc-06",
              "standard",
              "State two methods of joining wood and two methods of joining metal.",
              text([
                "wood: nails and screws or glue; metal: welding and soldering or bolts",
                "wood nailing/screwing/gluing; metal welding/soldering/bolting",
              ]),
              "Wood: nails, screws, glue; metal: welding, soldering, bolts",
              ["Wood methods.", "Metal methods."],
            ),
            q1(
              "pts9b-proc-07",
              "standard",
              "Why is finishing important even after a product is already joined and shaped?",
              text([
                "finishing protects the product from rust and wear and improves its appearance; unfinished products degrade quickly",
                "it protects from rust/wear and improves appearance",
              ]),
              "Finishing protects the product and improves its appearance",
              ["Protection reason.", "Appearance reason."],
            ),
            q1(
              "pts9b-proc-08",
              "standard",
              "A student wants to make a metal gate. Choose the correct order of processes and justify it.",
              text([
                "mark out, cut the bars, join by welding, then sand and paint — this order ensures accurate parts are made before permanent joining and protected at the end",
                "mark out, cut, weld/join, then finish",
              ]),
              "Mark out, cut, join (weld), then finish",
              ["Give correct sequence.", "Justify the order."],
            ),
            q1(
              "pts9b-proc-09",
              "advanced",
              "Explain why testing is the final stage of manufacturing and what could happen if it is skipped.",
              text([
                "testing confirms the product works and meets the specification; skipping it can let faulty products reach customers, causing accidents, returns and loss of reputation",
                "testing catches faults; skipping it lets defective products reach users",
              ]),
              "Testing confirms quality; skipping it allows defective products to be sold",
              ["Purpose of testing.", "Risk of skipping."],
            ),
            q1(
              "pts9b-proc-10",
              "advanced",
              "Compare gluing and welding for joining plastic and metal parts. When would each be preferred?",
              text([
                "gluing is preferred for plastics and non-load joints — clean, no heat needed; welding is preferred for metals needing strong permanent joints — strong but needs equipment and skill",
                "glue for plastics/simple joints; welding for strong metal joints",
              ]),
              "Glue suits plastics and simple joints; welding suits strong metal joints",
              ["Glue advantages.", "Welding advantages."],
            ),
            bq({
              key: "pts9b-proc-11",
              difficulty: "foundation",
              prompt: "List the four main stages of making a wooden chair in order.",
              answer: text([
                "marking out, cutting, joining, finishing",
                "mark out, cut, join, finish",
              ]),
              finalAnswer: "Marking out, cutting, joining, finishing",
              steps: [
                ["Give stages in correct order.", "One mark per stage.", "M1"],
                ["Order is correct.", "Award method mark.", "A1"],
              ],
            }),
            q1(
              "pts9b-proc-12",
              "foundation",
              "Which finishing process removes roughness from wood?",
              mcq(["Welding", "Sanding", "Marking out", "Cutting"], 1),
              "Sanding",
              ["Sanding smooths surfaces."],
            ),
            q1(
              "pts9b-proc-13",
              "standard",
              "Explain the difference between cutting and forming.",
              text([
                "cutting removes material (sawing, shearing); forming reshapes material without removing it (bending, folding, rolling)",
                "cutting removes material; forming reshapes without removing",
              ]),
              "Cutting removes material; forming reshapes without removing it",
              ["Define cutting.", "Define forming."],
            ),
            q1(
              "pts9b-proc-14",
              "standard",
              "State two reasons why a product might need a coat of paint or oil after manufacture.",
              text([
                "protection from rust and moisture; also improved appearance and sometimes colour coding",
                "rust/m wear protection and better appearance",
              ]),
              "Protection from rust and moisture plus improved appearance",
              ["Protection reason.", "Appearance reason."],
            ),
            q1(
              "pts9b-proc-15",
              "advanced",
              "A metal spoon bends when used. Explain whether this is forming or failure, and what property it shows.",
              text([
                "the spoon deformed (formed) permanently under load — this shows ductility, the ability to be drawn or bent without breaking; mild steel is chosen for cutlery partly for this reason",
                "permanent bending shows ductility",
              ]),
              "Permanent bending shows the metal's ductility",
              ["Identify deformation.", "Name the property."],
            ),
            q1(
              "pts9b-proc-16",
              "foundation",
              "Which process removes material to shape a product?",
              mcq(["Forming", "Cutting", "Finishing", "Testing"], 1),
              "Cutting",
              ["Cutting removes material."],
            ),
            q1(
              "pts9b-proc-17",
              "standard",
              "A carpenter joins two boards with glue instead of nails. State one advantage and one disadvantage of this choice.",
              text([
                "advantage: clean joint, no holes or marks; disadvantage: glue may fail under heavy load or moisture and needs clamping time",
                "clean joint but may fail under load",
              ]),
              "Clean joint but weaker under load or moisture",
              ["Advantage.", "Disadvantage."],
            ),
            q1(
              "pts9b-proc-18",
              "advanced",
              "Why do manufacturers sometimes choose welding over bolting for permanent structures?",
              text([
                "welding creates a continuous strong joint with no holes or protruding bolts; it is rigid and weatherproof though it needs skilled labour",
                "welding gives strong rigid joints without bolts but needs skill",
              ]),
              "Welding gives strong, rigid, weatherproof joints without bolts",
              ["Strength/rigidity.", "Skill requirement."],
            ),
            q1(
              "pts9b-proc-19",
              "foundation",
              "Which of these is a joining method?",
              mcq(["Sanding", "Soldering", "Marking out", "Polishing"], 1),
              "Soldering",
              ["Soldering joins metals with a low-melting alloy."],
            ),
            q1(
              "pts9b-proc-20",
              "standard",
              "Explain why rough surfaces are sanded before painting.",
              text([
                "sanding smooths the surface so paint adheres evenly and the finish looks professional; painting over rough wood gives a poor result",
                "smooth surface makes paint stick evenly and look better",
              ]),
              "Sanding gives a smooth surface for even paint adhesion",
              ["Surface preparation.", "Appearance result."],
            ),
            q1(
              "pts9b-proc-21",
              "advanced",
              "A factory makes plastic buckets by injecting molten plastic into moulds. Which manufacturing stages are being combined or replaced?",
              text([
                "marking out and cutting are unnecessary for moulded parts; forming (moulding) replaces them, followed by finishing and testing",
                "moulding replaces marking/cutting; finishing and testing remain",
              ]),
              "Moulding replaces marking out and cutting; finishing and testing remain",
              ["Identify replaced stages.", "Identify remaining stages."],
            ),
            q1(
              "pts9b-proc-22",
              "foundation",
              "What does 'forming' mean in manufacturing?",
              mcq(
                ["Removing material", "Shaping material without removing it", "Joining parts", "Painting"],
                1,
              ),
              "Shaping material without removing it",
              ["Forming reshapes without material removal."],
            ),
            q1(
              "pts9b-proc-23",
              "standard",
              "State two quality checks a worker should do on a finished wooden table before selling it.",
              text([
                "check joints are tight and surface is smooth; also check stability and that dimensions match the plan",
                "tight joints, smooth finish, stability, correct size",
              ]),
              "Check joints, finish, stability and dimensions",
              ["Name two checks."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "workshop-safety-and-tool-care",
      title: "Workshop Safety and Tool Care",
      description:
        "Apply workshop safety rules and PPE, and describe how to maintain and store tools correctly.",
      concepts: [
        makeConcept({
          slug: "workshop-safety-and-ppe",
          title: "Workshop safety rules and PPE",
          summary:
            "Describe personal protective equipment and basic safety rules for workshops.",
          lesson: {
            objectives: [
              "Identify personal protective equipment (PPE) and its purpose",
              "State workshop safety rules",
              "Explain why safety rules exist",
            ],
            explanation: [
              "Workshops are places where sharp tools, hot materials, loud machines, dust and chemicals are used. Accidents happen when people are careless or unprotected. Safety rules and PPE exist to prevent injuries.",
              "Personal protective equipment shields the body: safety goggles protect eyes from flying particles, ear protection guards hearing from loud machines, dust masks prevent breathing in dust and fumes, safety boots protect feet from heavy objects, aprons protect clothes and skin, and gloves protect hands from cuts and heat.",
              "Basic safety rules include: always wear appropriate PPE; never run in the workshop; keep the floor clear of offcuts and spills; use tools only for their purpose; switch off and unplug machines before adjustment; never touch hot surfaces; and report injuries and hazards immediately.",
              "Materials should be clamped or held securely before cutting so they cannot move. First aid must be available and everyone should know where the fire extinguisher and first aid kit are kept. A safe worker protects themselves and everyone around them.",
            ],
            keyFacts: [
              { title: "PPE", statement: "Personal protective equipment worn to prevent injury." },
              { title: "Goggles", statement: "Protect eyes from flying particles and splashes." },
              { title: "Ear protection", statement: "Guards hearing from loud machines." },
              { title: "Dust mask", statement: "Prevents breathing in dust and fumes." },
              { title: "Safe practice", statement: "Secure materials, switch off machines and keep the floor clear." },
            ],
            workedExample: {
              problem:
                "A student is about to use a power drill in the workshop. List the PPE he should wear and one safety rule he must follow.",
              steps: [
                "Wear goggles, ear protection and a dust mask for drilling.",
                "Clamp the material securely and keep hands clear of the bit.",
              ],
              answer: "Goggles, ear protection, dust mask; clamp material securely",
            },
            commonMistakes: [
              "Skipping PPE because a task seems quick",
              "Running or playing in the workshop",
              "Leaving machines plugged in while adjusting or cleaning them",
            ],
            realLifeLink:
              "Kenyan technical training institutes and jua kali workshops enforce safety rules and provide PPE to protect trainees and workers.",
            diagrams: [ppeTable],
          },
          principles: [
            {
              kind: "definition",
              title: "PPE",
              statement: "Personal protective equipment worn to prevent injury in the workshop.",
            },
            {
              kind: "principle",
              title: "Prevention",
              statement: "Most workshop accidents can be prevented by rules, PPE and attention.",
            },
            {
              kind: "principle",
              title: "Shared responsibility",
              statement: "Everyone in a workshop must follow safety rules to protect themselves and others.",
            },
          ],
          questions: [
            q1(
              "pts9b-safe-01",
              "foundation",
              "Which PPE protects the eyes from flying particles?",
              mcq(
                ["Safety goggles", "Ear muffs", "Dust mask", "Apron"],
                0,
              ),
              "Safety goggles",
              ["Goggles protect the eyes."],
            ),
            q1(
              "pts9b-safe-02",
              "foundation",
              "What does PPE stand for?",
              mcq(
                [
                  "Personal protective equipment",
                  "Public prevention equipment",
                  "Power plant equipment",
                  "Portable product equipment",
                ],
                0,
              ),
              "Personal protective equipment",
              ["PPE = personal protective equipment."],
            ),
            q1(
              "pts9b-safe-03",
              "foundation",
              "Which PPE protects hearing from loud machines?",
              mcq(["Goggles", "Ear muffs or plugs", "Gloves", "Boots"], 1),
              "Ear muffs or plugs",
              ["Ear protection guards against noise."],
            ),
            q1(
              "pts9b-safe-04",
              "foundation",
              "Why should materials be clamped before cutting?",
              mcq(
                [
                  "To make cutting faster",
                  "To prevent the material slipping and causing injury",
                  "To make the cut straighter only",
                  "To save material",
                ],
                1,
              ),
              "To prevent slipping and injury",
              ["Clamping keeps material stable and safe."],
            ),
            q1(
              "pts9b-safe-05",
              "standard",
              "State two safety rules that apply to all workshop users.",
              text([
                "wear appropriate PPE; never run in the workshop; keep floor clear; use tools correctly",
                "wear PPE and keep the workshop tidy",
              ]),
              "Wear PPE and keep the floor clear / no running",
              ["Name two rules."],
            ),
            q1(
              "pts9b-safe-06",
              "standard",
              "Explain why a dust mask is needed when sanding wood.",
              text([
                "sanding produces fine dust that can be breathed in and damage the lungs; the mask filters it out",
                "dust can harm lungs; mask filters it",
              ]),
              "Sanding dust can damage lungs; the mask filters it",
              ["Hazard identified.", "Protection explained."],
            ),
            q1(
              "pts9b-safe-07",
              "standard",
              "What should you do before adjusting or cleaning a power machine?",
              text([
                "switch it off and unplug it from the power supply so it cannot start accidentally",
                "switch off and unplug",
              ]),
              "Switch off and unplug the machine",
              ["Electrical safety rule."],
            ),
            q1(
              "pts9b-safe-08",
              "standard",
              "State two hazards found in a typical workshop.",
              text([
                "sharp tools and exposed blades; also hot surfaces, loud noise, dust, chemicals and trailing cables",
                "sharp tools and hot surfaces / dust and noise",
              ]),
              "Sharp tools, hot surfaces, dust, noise and chemicals",
              ["Name two hazards."],
            ),
            q1(
              "pts9b-safe-09",
              "advanced",
              "A student argues that goggles slow him down and skips them when 'just quickly' cutting a small piece. Evaluate this argument.",
              text([
                "the risk is not worth it — a single flying splinter can permanently damage an eye; PPE must be worn every time regardless of how quick the task seems",
                "unsafe; eye injuries can be permanent even in quick tasks",
              ]),
              "Skipping PPE is unsafe — eye injuries can be permanent even in quick tasks",
              ["Evaluate the claim.", "State the correct practice."],
            ),
            q1(
              "pts9b-safe-10",
              "advanced",
              "Explain why safety rules must be followed by everyone, not just beginners.",
              text([
                "experts can also make mistakes or be affected by others' carelessness; consistent rules protect everyone and prevent accidents regardless of skill level",
                "even experts err; rules protect everyone",
              ]),
              "Rules protect everyone because even experts can err",
              ["Why rules exist.", "Why they apply to all."],
            ),
            bq({
              key: "pts9b-safe-11",
              difficulty: "foundation",
              prompt: "Match the PPE to what it protects: goggles, ear muffs, dust mask.",
              answer: text([
                "goggles — eyes; ear muffs — hearing; dust mask — lungs/breathing",
              ]),
              finalAnswer: "Goggles eyes, ear muffs hearing, dust mask breathing",
              steps: [
                ["Match each item correctly.", "One mark per match.", "M1"],
                ["All correct.", "Award full marks.", "A1"],
              ],
            }),
            q1(
              "pts9b-safe-12",
              "foundation",
              "Which safety footwear is recommended in a workshop?",
              mcq(
                ["Sandals", "Safety boots", "Canvas shoes", "Flip flops"],
                1,
              ),
              "Safety boots",
              ["Safety boots protect feet from heavy objects."],
            ),
            q1(
              "pts9b-safe-13",
              "standard",
              "Explain what to do if you see a hazard, such as a broken tool or spilled oil, in the workshop.",
              text([
                "report it to the teacher or supervisor immediately and keep clear of the danger until it is fixed; do not ignore it",
                "report it immediately and avoid the hazard",
              ]),
              "Report it immediately and stay clear until fixed",
              ["Action taken.", "Why report."],
            ),
            q1(
              "pts9b-safe-14",
              "standard",
              "State two things that must be done before using a power tool like a drill.",
              text([
                "inspect the tool for damage; wear PPE and secure the workpiece; ensure cable is clear",
                "inspect tool, wear PPE, secure workpiece",
              ]),
              "Inspect tool, wear PPE and secure the workpiece",
              ["Name two precautions."],
            ),
            q1(
              "pts9b-safe-15",
              "advanced",
              "Why is a first aid kit kept in every workshop? Give two examples of injuries it treats.",
              text([
                "workshops have sharp tools and machines so injuries are likely; a first aid kit treats cuts, burns, eye splashes and minor wounds before professional help arrives",
                "injuries are likely; kit treats cuts, burns and splashes",
              ]),
              "Injuries are likely; the kit treats cuts, burns and splashes",
              ["Why kit needed.", "Examples treated."],
            ),
            q1(
              "pts9b-safe-16",
              "foundation",
              "What should you never do in a workshop?",
              mcq(
                [
                  "Wear goggles",
                  "Run or play",
                  "Clamp materials",
                  "Switch off machines",
                ],
                1,
              ),
              "Run or play",
              ["Running and playing cause accidents."],
            ),
            q1(
              "pts9b-safe-17",
              "standard",
              "Explain why hot surfaces should never be touched, even briefly.",
              text([
                "skin burns instantly on contact and the injury is painful and slow to heal; always use tongs or gloves for hot objects",
                "instant burns; use tongs or gloves",
              ]),
              "Contact causes instant burns; use tongs or gloves",
              ["Hazard.", "Safe method."],
            ),
            q1(
              "pts9b-safe-18",
              "advanced",
              "A welding area produces bright light, fumes and sparks. List three safety measures needed there.",
              text([
                "welding goggles/helmet for eyes, respirator for fumes, fire-resistant clothing and a clear area free of flammables for sparks",
                "eye protection, respirator, no flammables nearby",
              ]),
              "Eye protection, respirator and removal of flammables",
              ["Name three measures."],
            ),
            q1(
              "pts9b-safe-19",
              "foundation",
              "Which item protects hands from cuts when handling sharp materials?",
              mcq(["Apron", "Gloves", "Goggles", "Ear plugs"], 1),
              "Gloves",
              ["Gloves protect hands from cuts and heat."],
            ),
            q1(
              "pts9b-safe-20",
              "standard",
              "Explain why the workshop floor should be kept clear of offcuts and spills.",
              text([
                "offcuts and spills cause tripping accidents and can damage tools; a clean floor keeps movement safe",
                "tripping hazards and tool damage; clean floor is safer",
              ]),
              "Offcuts and spills cause tripping accidents",
              ["Hazard type.", "Consequence."],
            ),
            q1(
              "pts9b-safe-21",
              "advanced",
              "A workshop has one extinguisher but no one knows how to use it. Explain two problems this creates.",
              text([
                "in a fire emergency people cannot respond effectively so the fire may spread; training is needed so everyone knows extinguisher types and the PASS technique",
                "fire cannot be controlled; staff need training",
              ]),
              "Fire cannot be controlled effectively without training",
              ["Emergency impact.", "Training need."],
            ),
            q1(
              "pts9b-safe-22",
              "foundation",
              "Safety goggles protect which part of the body?",
              mcq(["Ears", "Eyes", "Hands", "Feet"], 1),
              "Eyes",
              ["Goggles protect the eyes."],
            ),
            q1(
              "pts9b-safe-23",
              "standard",
              "Explain the importance of reporting a small injury immediately in a workshop.",
              text([
                "small cuts can become infected; reporting gets prompt treatment and also alerts others to hazards that caused the injury",
                "prevents infection and warns of hazards",
              ]),
              "Prompt treatment prevents infection; reporting warns of hazards",
              ["Health reason.", "Safety reason."],
            ),
          ],
        }),
        makeConcept({
          slug: "tool-maintenance-and-storage",
          title: "Tool maintenance and storage",
          summary:
            "Describe cleaning, sharpening, oiling, inspecting and storing hand tools correctly.",
          lesson: {
            objectives: [
              "Explain why tools need regular care",
              "Describe cleaning, sharpening, oiling and inspection routines",
              "State correct storage practices for hand tools",
            ],
            explanation: [
              "Tools are investments. A well-maintained tool is safer, more accurate and lasts much longer. Neglect leads to rust, blunt edges, loose parts and sudden failure that can injure the user.",
              "After every use, tools should be wiped clean of dust, oil and dirt. Cutting tools like saws and chisels must be sharpened regularly — a blunt blade needs more force and slips easily. Moving parts such as pliers' joints and spanners' adjusting parts should be oiled to prevent rust and stiffness.",
              "Before each use, inspect tools for cracks, loose handles, bent parts or damaged edges. Damaged tools must be repaired or replaced — never used when unsafe. Handles should be tight and free of splinters.",
              "Storage keeps tools safe and ready: hang tools on a tool board or place them in a dry toolbox; keep edges protected; store sharp tools separately; and keep the storage area clean and organised so tools can be found quickly and do not fall or get damaged.",
            ],
            keyFacts: [
              { title: "Clean", statement: "Wipe tools after use to remove dust, oil and dirt." },
              { title: "Sharpen", statement: "Keep saw teeth and chisel edges sharp and safe." },
              { title: "Oil", statement: "Lubricate moving parts to prevent rust and stiffness." },
              { title: "Inspect", statement: "Check for damage before every use." },
              { title: "Store", statement: "Keep tools dry, organised and protected from damage." },
            ],
            workedExample: {
              problem:
                "A saw has become difficult to push through wood and the teeth look dull. What maintenance does it need?",
              steps: [
                "Dull teeth need sharpening.",
                "Clean and oil the saw before storing it dry.",
              ],
              answer: "Sharpen the teeth, then clean, oil and store dry",
            },
            commonMistakes: [
              "Leaving tools dirty or wet — this causes rust",
              "Using damaged tools instead of repairing or replacing them",
              "Throwing tools into a drawer where edges get damaged",
            ],
            realLifeLink:
              "Kenyan carpenters and technicians oil their tools regularly and store them on wall racks to keep them sharp and ready for the next job.",
            diagrams: [careFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Tool maintenance",
              statement: "Regular cleaning, sharpening, oiling, inspection and proper storage of tools.",
            },
            {
              kind: "principle",
              title: "Prevention",
              statement: "Regular care prevents rust, wear and sudden tool failure.",
            },
            {
              kind: "property",
              title: "Safe storage",
              statement: "Tools stored dry, organised and protected last longer and stay safe.",
            },
          ],
          questions: [
            q1(
              "pts9b-care-01",
              "foundation",
              "Why should tools be cleaned after use?",
              mcq(
                [
                  "To make them look nice only",
                  "To remove dust and dirt that cause rust and wear",
                  "To make them heavier",
                  "Cleaning is not necessary",
                ],
                1,
              ),
              "To remove dust and dirt that cause rust and wear",
              ["Dirt and moisture cause rust."],
            ),
            q1(
              "pts9b-care-02",
              "foundation",
              "Which tools need regular sharpening?",
              mcq(
                ["Spirit level", "Saw and chisel", "Tape measure", "Try square"],
                1,
              ),
              "Saw and chisel",
              ["Cutting tools need sharp edges."],
            ),
            q1(
              "pts9b-care-03",
              "foundation",
              "Moving parts of tools such as pliers' joints should be:",
              mcq(
                ["Painted", "Oiled", "Wrapped in cloth", "Left dry"],
                1,
              ),
              "Oiled",
              ["Oil prevents rust and stiffness."],
            ),
            q1(
              "pts9b-care-04",
              "foundation",
              "Where should hand tools be stored?",
              mcq(
                [
                  "On the workshop floor",
                  "In a dry toolbox or on a tool board",
                  "In a pile in a corner",
                  "Outside in the rain",
                ],
                1,
              ),
              "In a dry toolbox or on a tool board",
              ["Dry organised storage protects tools."],
            ),
            q1(
              "pts9b-care-05",
              "standard",
              "Explain why a blunt saw is more dangerous than a sharp one.",
              text([
                "a blunt saw needs more force and can slip off the wood suddenly, causing the user's hand to hit the blade; a sharp saw cuts easily and predictably",
                "blunt saw slips easily and needs more force; sharp cuts safely",
              ]),
              "A blunt saw slips easily and needs more force",
              ["Slip hazard.", "Force requirement."],
            ),
            q1(
              "pts9b-care-06",
              "standard",
              "State two checks to make on a tool before using it.",
              text([
                "check for cracks, bends or damage; also check handles are tight and cutting edges are sharp and undamaged",
                "inspect for damage and check handles/edges",
              ]),
              "Check for damage and ensure handles and edges are sound",
              ["Name two checks."],
            ),
            q1(
              "pts9b-care-07",
              "standard",
              "Why should tools never be stored in a damp place?",
              text([
                "moisture causes rust which weakens tools, makes them hard to use and can cause them to fail during work",
                "damp causes rust and tool failure",
              ]),
              "Moisture causes rust and tool failure",
              ["Rust mechanism.", "Consequence."],
            ),
            q1(
              "pts9b-care-08",
              "standard",
              "A hammer handle is loose. Explain why this tool should not be used until repaired.",
              text([
                "the head can fly off during a swing and injure the user or others; the handle must be tightened or replaced first",
                "head can fly off and cause injury",
              ]),
              "A loose head can fly off and injure someone",
              ["Hazard described.", "Action required."],
            ),
            q1(
              "pts9b-care-09",
              "advanced",
              "Explain the routine care cycle a workshop should follow for hand tools and why order matters.",
              text([
                "inspect before use to catch damage, use correctly to avoid abuse, then clean, sharpen, oil and store — each step prepares the tool for the next use and prevents rust and wear",
                "inspect, use, clean, sharpen, oil, store in sequence",
              ]),
              "Inspect, use correctly, clean, sharpen, oil and store",
              ["Give the sequence.", "Explain why it matters."],
            ),
            q1(
              "pts9b-care-10",
              "advanced",
              "Compare the cost of regular maintenance with the cost of replacing tools frequently. Which is better for a workshop and why?",
              text([
                "regular maintenance is cheaper — cleaning, oiling and sharpening cost little and make tools last years; neglect forces frequent replacement which costs far more",
                "maintenance is cheaper and extends tool life",
              ]),
              "Maintenance is cheaper and extends tool life",
              ["Compare costs.", "Conclusion."],
            ),
            bq({
              key: "pts9b-care-11",
              difficulty: "foundation",
              prompt: "List three routine care tasks for hand tools after use.",
              answer: text([
                "clean, oil and store; also sharpen cutting tools",
                "cleaning, oiling, sharpening, storing",
              ]),
              finalAnswer: "Clean, sharpen/oil and store properly",
              steps: [
                ["Name one care task.", "Any valid task.", "B1"],
                ["Name two more.", "Any valid tasks.", "B1"],
                ["Name a third.", "Any valid task.", "B1"],
              ],
            }),
            q1(
              "pts9b-care-12",
              "foundation",
              "What removes rust from simple hand tools?",
              mcq(
                ["Oiling regularly and keeping tools dry", "Leaving them wet", "Painting with water paint", "Nothing"],
                0,
              ),
              "Oiling regularly and keeping tools dry",
              ["Oil and dryness prevent rust."],
            ),
            q1(
              "pts9b-care-13",
              "standard",
              "Explain why sharp tools are safer than blunt tools.",
              text([
                "sharp tools cut cleanly with controlled force; blunt tools need excessive force, slip easily and can cause accidents",
                "sharp tools need less force and do not slip",
              ]),
              "Sharp tools need less force and do not slip",
              ["Control of force.", "Slip prevention."],
            ),
            q1(
              "pts9b-care-14",
              "standard",
              "State two reasons for storing each type of tool separately or in order.",
              text([
                "prevents edges being damaged by other tools and makes tools easy to find; also keeps the workshop organised and safe",
                "protects edges and makes tools easy to find",
              ]),
              "Protects tools and makes them easy to find",
              ["Protection.", "Organisation."],
            ),
            q1(
              "pts9b-care-15",
              "advanced",
              "A workshop stores all tools in one deep drawer. Explain three problems this causes and suggest a better system.",
              text([
                "tools get damaged when jumbled, edges dull on other tools, and finding tools wastes time; better to hang tools on a labelled board or use a divided toolbox",
                "damage, dulling and time wasted; use wall racks or divided storage",
              ]),
              "Damage, dulling and wasted time; use organised racks or divided storage",
              ["Name problems.", "Suggest solution."],
            ),
            q1(
              "pts9b-care-16",
              "foundation",
              "Before storing a saw, you should:",
              mcq(
                ["Leave it wet", "Clean and dry it, then store it safely", "Throw it in a drawer with chisels", "Oil the wood handle only"],
                1,
              ),
              "Clean and dry it, then store it safely",
              ["Clean dry storage prevents rust."],
            ),
            q1(
              "pts9b-care-17",
              "standard",
              "Explain why wooden tool handles should be checked for splinters.",
              text([
                "splinters can cause cuts and infections when gripped; smooth sanded handles give a secure safe grip",
                "splinters cause cuts; smooth handles are safe",
              ]),
              "Splinters cause cuts; smooth handles give safe grip",
              ["Hazard.", "Correct condition."],
            ),
            q1(
              "pts9b-care-18",
              "advanced",
              "Explain why oiling moving parts prevents stiffness and rust at the same time.",
              text([
                "oil forms a thin film that reduces friction between moving parts so they move freely, and it excludes air and moisture that cause rust",
                "oil reduces friction and seals out moisture/air",
              ]),
              "Oil reduces friction and excludes air and moisture",
              ["Friction reduction.", "Rust prevention."],
            ),
            q1(
              "pts9b-care-19",
              "foundation",
              "A damaged tool should be:",
              mcq(
                ["Used anyway to save money", "Repaired or replaced before use", "Hidden from the teacher", "Shared with others"],
                1,
              ),
              "Repaired or replaced before use",
              ["Damaged tools are unsafe."],
            ),
            q1(
              "pts9b-care-20",
              "standard",
              "State two benefits of keeping a tool board or labelled storage system.",
              text([
                "tools are easy to find saving time and tools are protected from damage; also shows who has which tool",
                "easy to find and protected from damage",
              ]),
              "Easy to find and protected from damage",
              ["Name two benefits."],
            ),
            q1(
              "pts9b-care-21",
              "advanced",
              "Explain why regular sharpening schedule matters more than waiting until a tool fails completely.",
              text([
                "a tool that is allowed to become completely dull requires heavy grinding to restore, wearing it out faster and risking breakage; regular light sharpening keeps edges good and tools lasting longer",
                "regular sharpening preserves tools; waiting causes heavy wear and breakage",
              ]),
              "Regular sharpening preserves the tool and avoids breakage",
              ["Gradual vs total wear.", "Tool life."],
            ),
            q1(
              "pts9b-care-22",
              "foundation",
              "Which action prevents rust on metal tools?",
              mcq(
                ["Leaving them in water", "Oiling and storing dry", "Storing in a damp shed", "Painting with water paint"],
                1,
              ),
              "Oiling and storing dry",
              ["Oil and dryness prevent rust."],
            ),
            q1(
              "pts9b-care-23",
              "standard",
              "Explain why a tool should be inspected before each use rather than only occasionally.",
              text([
                "damage can happen at any time — a handle may loosen or an edge chip during previous use; checking every time prevents using an unsafe tool",
                "damage can occur any time; checking every use prevents accidents",
              ]),
              "Damage can happen at any time; inspection prevents accidents",
              ["Why frequent checks.", "Safety benefit."],
            ),
          ],
        }),
      ],
    },
  ],
};
