import { bq, flow, makeConcept, mcq, q1, table } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";

/* Free-text answer helper (same shape as the bulk `text`, variadic). */
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* KICD Grade 6 Pre-Technical Studies (Upper Primary) — expansion strand B.
 * New strand: Energy and Electricity, Mechanisms and Structures,
 * Manufacturing and Technology Careers.
 * Question keys are prefixed "pts6b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const mainsTable = table(
  ["Part", "What it does", "Why it matters"],
  [
    ["Mains supply", "Brings electricity from the power station to homes", "Powers lights, TVs and appliances"],
    ["Three-pin plug", "Connects an appliance to the socket", "Live, neutral and earth wires carry current safely"],
    ["Fuse", "A thin wire that melts when current is too high", "Cuts off power before wires overheat"],
    ["Switch", "Opens or closes the circuit", "Controls when the appliance works"],
    ["Circuit breaker / RCD", "Automatically cuts power on faults", "Protects people from electric shock"],
  ],
  "Parts of a home electricity supply",
);

const energySourceTable = table(
  ["Energy source", "Type", "Example use"],
  [
    ["Solar", "Renewable", "Solar panels and solar water heaters"],
    ["Wind", "Renewable", "Wind turbines generating electricity"],
    ["Hydro (water)", "Renewable", "Dams and small hydro schemes"],
    ["Biogas", "Renewable", "Gas from animal and plant waste"],
    ["Charcoal and firewood", "Non-renewable (in practice)", "Cooking fuel"],
    ["Kerosene and LPG", "Non-renewable", "Cooking and lighting"],
  ],
  "Energy sources: renewable and non-renewable",
);

const gearFlow = flow(
  "How gears work",
  [
    ["Gear wheel", "A toothed wheel that meshes with another gear."],
    ["Teeth", "Catch each other so one gear turns the next."],
    ["Opposite turning", "Meshing gears turn in opposite directions."],
    ["Speed change", "A big gear turning a small gear makes it spin faster."],
  ],
  { caption: "Gears transfer motion and change speed or direction." },
);

const mechanismTable = table(
  ["Mechanism", "What it does", "Example"],
  [
    ["Gear", "Toothed wheel that transfers motion and changes speed", "Bicycle gears, clock, drill"],
    ["Linkage", "Bars joined together to pass on motion", "Scissors, bicycle pedals, excavator arm"],
    ["Cam", "A shaped wheel that pushes a follower up and down", "Engine valves, sewing machine"],
    ["Belt and pulley", "A belt over wheels transfers motion", "Fan belt, washing machine drum"],
    ["Ratchet", "Allows motion in one direction only", "Socket spanner, windlass, bicycle freewheel"],
  ],
  "Common mechanisms and their uses",
);

const structureTable = table(
  ["Design feature", "What it does", "Example"],
  [
    ["Wide base", "Lowers the centre of gravity", "Wide-legged chair, tower footings"],
    ["Triangle", "Strong shape that resists sideways forces", "Roof trusses, tower supports"],
    ["Even load spread", "Shares weight so no part is overloaded", "Foundation footing wider than walls"],
    ["Strong material", "Resists compression, tension and bending", "Steel, concrete, timber"],
    ["Low centre of gravity", "Makes a structure harder to topple", "Heavy base, light top"],
  ],
  "Design features of stable structures",
);

const forcesTable = table(
  ["Force", "What it does to a part", "Example"],
  [
    ["Compression", "Squashes or pushes together", "Top of a pillar under a roof"],
    ["Tension", "Stretches or pulls apart", "Rope holding a load, cable"],
    ["Shear", "Slides one part past another", "Scissors cutting, bolted joint"],
    ["Bending", "Curves a part", "Beam carrying a load in the middle"],
  ],
  "Forces acting on structures",
);

const processTable = table(
  ["Process", "What it means", "Example"],
  [
    ["Marking out", "Drawing the design on the material", "Pencil lines on wood before cutting"],
    ["Cutting", "Removing material to shape it", "Sawing wood, shearing metal"],
    ["Joining", "Fixing parts together", "Nailing, gluing, welding, soldering"],
    ["Forming", "Bending or shaping without removing material", "Bending sheet metal, folding"],
    ["Finishing", "Smoothing and protecting the product", "Sanding, painting, polishing"],
  ],
  "Main manufacturing processes",
);

const careerTable = table(
  ["Career", "What the person does", "Typical tools or materials"],
  [
    ["Electrician", "Installs and repairs wiring and appliances", "Wire strippers, testers, insulating tape"],
    ["Carpenter / joiner", "Builds and repairs wooden structures and furniture", "Saw, hammer, chisel, plane"],
    ["Welder / fabricator", "Joins metal using heat", "Welding machine, electrodes, grinder"],
    ["Plumber", "Installs and repairs water pipes and fittings", "Pipe wrenches, cutters, sealant"],
    ["Technician", "Maintains and repairs machines and equipment", "Spanners, multimeter, lubricants"],
    ["Drafter / designer", "Draws plans and designs for making", "Drawing board, pencil, computer"],
  ],
  "Technology careers and what they use",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Energy and Electricity                                */
/* ------------------------------------------------------------------ */

export const preTechnicalStudies6ExpandB: StrandSeed = {
  slug: "energy-electricity-and-technology",
  title: "Energy, Electricity and Technology",
  subStrands: [
    {
      slug: "energy-and-electricity",
      title: "Energy and Electricity",
      description:
        "Explore home electricity supply and safety, and energy sources and ways of conserving energy.",
      concepts: [
        makeConcept({
          slug: "electricity-in-the-home",
          title: "Electricity in the home",
          summary:
            "Describe how mains electricity reaches appliances and explain the safety devices and practices used at home.",
          lesson: {
            objectives: [
              "Explain how mains electricity reaches a home appliance",
              "Describe the role of the plug, fuse and switch",
              "State safety rules for using electricity at home",
            ],
            explanation: [
              "In Kenya, electricity is supplied to homes by the Kenya Power and Lighting Company (KPLC) through wires from a power station. The supply is called mains electricity and is much more powerful than batteries, so it needs safety devices.",
              "A three-pin plug connects an appliance to a socket. It carries three wires: live (carries the current in), neutral (carries it back) and earth (a safety wire). The fuse inside the plug is a thin wire that melts if too much current flows, cutting off the supply before wires overheat. A switch opens or closes the circuit on purpose.",
              "Modern homes also use circuit breakers or RCDs (residual current devices) that cut power instantly if current leaks, protecting people from shock. Fuses and breakers must be the correct rating — too high and they will not protect; too low and they blow for no reason.",
              "Safety rules: never touch sockets or switches with wet hands, keep appliances away from water, do not overload sockets with many plugs in one extension, switch off before cleaning or repairing, and ask an adult or licensed electrician for wiring work. Damaged plugs and frayed cords must be replaced, not taped over.",
            ],
            keyFacts: [
              {
                title: "Mains supply",
                statement:
                  "Electricity supplied to homes by KPLC from a power station; much stronger than batteries.",
              },
              {
                title: "Three-pin plug",
                statement:
                  "Carries live, neutral and earth wires to connect an appliance safely.",
              },
              {
                title: "Fuse",
                statement:
                  "A thin wire that melts and cuts the circuit when current is too high.",
              },
              {
                title: "Safety rule",
                statement:
                  "Keep appliances away from water and never touch live parts.",
              },
            ],
            workedExample: {
              problem:
                "Wanjiru's iron has a three-pin plug. What does each pin connect, and what protects the circuit if the iron develops a fault?",
              steps: [
                "Live, neutral and earth wires connect through the plug.",
                "The fuse melts or the RCD/circuit breaker cuts power on a fault.",
              ],
              answer: "Live, neutral and earth wires; fuse and RCD protect",
            },
            commonMistakes: [
              "Thinking mains electricity is the same as battery electricity",
              "Forgetting that the earth wire is a safety wire, not a power wire",
              "Believing fuses are only for big factories",
            ],
            realLifeLink:
              "Every Kenyan home uses mains electricity for lighting, cooking, TV and phones, and KPLC technicians maintain the supply lines.",
            diagrams: [mainsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Mains electricity",
              statement:
                "The high-voltage supply from the power station to homes and businesses.",
            },
            {
              kind: "principle",
              title: "Protection devices",
              statement:
                "Fuses and circuit breakers/RCDs cut power when current is unsafe.",
            },
            {
              kind: "principle",
              title: "Electricity and water",
              statement:
                "Water conducts electricity, so appliances must stay dry and away from water.",
            },
          ],
          questions: [
            q1(
              "pts6b-eh-01",
              "foundation",
              "In Kenya, the company that supplies electricity to most homes is —",
              mcq(
                ["Kenya Airways", "Kenya Power and Lighting Company (KPLC)", "Kenya Ports Authority", "Kenya Railways"],
                1,
              ),
              "Kenya Power and Lighting Company (KPLC)",
              [
                "KPLC supplies mains electricity to homes.",
                "Recall the electricity supplier.",
              ],
            ),
            q1(
              "pts6b-eh-02",
              "foundation",
              "Mains electricity is supplied to homes through —",
              mcq(["batteries", "wires from the power station", "solar panels only", "petrol generators only"], 1),
              "wires from the power station",
              [
                "Mains comes through wires connected to the grid.",
                "Recall how mains reaches homes.",
              ],
            ),
            q1(
              "pts6b-eh-03",
              "foundation",
              "A three-pin plug has three wires. They are called —",
              mcq(["red, black and green", "live, neutral and earth", "hot, cold and ground", "plus, minus and signal"], 1),
              "live, neutral and earth",
              [
                "Live carries current in, neutral returns it, earth is safety.",
                "Name the three wires.",
              ],
              mainsTable,
            ),
            q1(
              "pts6b-eh-04",
              "foundation",
              "What is the job of the fuse inside a plug?",
              mcq(
                [
                  "To make the appliance brighter",
                  "To cut off the supply when too much current flows",
                  "To change AC to DC",
                  "To store electricity",
                ],
                1,
              ),
              "To cut off the supply when too much current flows",
              [
                "The fuse wire melts when current is too high.",
                "Recall the fuse's job.",
              ],
            ),
            q1(
              "pts6b-eh-05",
              "foundation",
              "The earth wire in a plug is mainly a —",
              mcq(["power wire", "safety wire", "decorative wire", "radio wire"], 1),
              "safety wire",
              [
                "Earth carries fault current safely to ground.",
                "Match wire to function.",
              ],
            ),
            q1(
              "pts6b-eh-06",
              "foundation",
              "Why must appliances be kept away from water?",
              mcq(
                [
                  "Water makes appliances heavy",
                  "Water conducts electricity and can cause shock",
                  "Water makes lights brighter",
                  "Appliances cannot get wet from splashing only",
                ],
                1,
              ),
              "Water conducts electricity and can cause shock",
              [
                "Water is a conductor — danger of electric shock.",
                "Recall the hazard.",
              ],
            ),
            q1(
              "pts6b-eh-07",
              "foundation",
              "Before cleaning or repairing an appliance you should first —",
              mcq(
                ["unplug it and switch it off",
                  "put water on it",
                  "remove the fuse only",
                  "ask a child to hold it"],
                0,
              ),
              "unplug it and switch it off",
              [
                "Live appliances can shock during cleaning or repair.",
                "Recall safe practice.",
              ],
            ),
            q1(
              "pts6b-eh-08",
              "foundation",
              "Which of these is a mains-powered appliance?",
              mcq(["A torch with batteries", "A television plugged into the wall", "A radio with dry cells", "A solar calculator"], 1),
              "A television plugged into the wall",
              [
                "Mains appliances plug into sockets.",
                "Spot the mains appliance.",
              ],
            ),
            q1(
              "pts6b-eh-09",
              "standard",
              "Explain why mains electricity needs safety devices while batteries in a torch do not worry us as much.",
              text(
                "mains voltage is much higher and can kill; batteries give a small safe voltage",
                "mains is high voltage and dangerous; battery voltage is low",
              ),
              "Mains is high voltage and dangerous; batteries are low voltage",
              [
                "Compare the danger of the two supplies.",
                "Reason about voltage and risk.",
              ],
            ),
            q1(
              "pts6b-eh-10",
              "standard",
              "A fuse blows in a plug. What does this tell you and what should you do?",
              text(
                "too much current flowed — find the cause, do not just replace it with a bigger fuse, and ask an adult",
                "current was too high; check the appliance and wiring before replacing",
              ),
              "Too much current flowed — find the cause before replacing",
              [
                "A blown fuse signals an overload or fault.",
                "Interpret the blown fuse.",
              ],
            ),
            q1(
              "pts6b-eh-11",
              "standard",
              "Describe the path electricity takes from the power station to a light bulb in a house.",
              text(
                "power station — transmission wires — house wiring — switch — bulb — back through neutral",
                "station, wires, wiring, switch, bulb, neutral return",
              ),
              "Station → wires → house wiring → switch → bulb → neutral",
              [
                "Trace the supply path through the circuit.",
                "Describe the route in order.",
              ],
            ),
            q1(
              "pts6b-eh-12",
              "standard",
              "Why is it dangerous to plug many appliances into one extension socket?",
              text(
                "the total current can exceed what the socket and wiring can carry, overheating them and starting a fire",
                "overloading the socket can overheat wires and cause a fire",
              ),
              "Overloading can overheat wires and cause a fire",
              [
                "Too many appliances draw too much current.",
                "Reason about overload risk.",
              ],
            ),
            q1(
              "pts6b-eh-13",
              "standard",
              "What is the difference between a fuse and a circuit breaker?",
              text(
                "a fuse is a thin wire that melts once and must be replaced; a circuit breaker is a switch that trips and can be reset",
                "fuse melts and is replaced; breaker trips and resets",
              ),
              "A fuse melts and is replaced; a circuit breaker trips and resets",
              [
                "Compare the two protection devices.",
                "Distinguish fuse from breaker.",
              ],
            ),
            q1(
              "pts6b-eh-14",
              "standard",
              "A student finds a plug with a frayed cord. What should be done and why?",
              text(
                "stop using it and replace the cord or plug — exposed wires can cause shock or fire",
                "replace it; frayed wires expose live conductors",
              ),
              "Stop using it and replace it — exposed wires are dangerous",
              [
                "Damaged insulation exposes live parts.",
                "Identify the hazard and action.",
              ],
            ),
            q1(
              "pts6b-eh-15",
              "standard",
              "Why does a switch have to break the circuit completely to turn an appliance off?",
              text(
                "so no current flows to the appliance, making it safe and stopping it working",
                "it opens the circuit so current stops flowing",
              ),
              "It opens the circuit so current stops",
              [
                "Open circuit = no current.",
                "Link switch action to circuit.",
              ],
            ),
            bq({
              key: "pts6b-eh-16",
              difficulty: "advanced",
              prompt:
                "Design a checklist of four safety rules a family should follow in a kitchen that uses electric cooking appliances.",
              answer: text(
                "keep appliances away from water; never use wet hands; do not overload sockets; switch off and unplug before cleaning",
                "dry hands, no water nearby, no overloads, switch off before cleaning",
              ),
              finalAnswer: "Four correct kitchen electrical safety rules",
              steps: [
                [
                  "Name the safety rules",
                  "Keep away from water, dry hands, no overloads, switch off before cleaning.",
                  "M1",
                ],
                [
                  "Give kitchen-specific reasons",
                  "Each rule prevents shock, overload or injury in a wet kitchen.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for four rules and 1 mark for kitchen-appropriate reasons.",
              ],
            }),
            q1(
              "pts6b-eh-17",
              "standard",
              "An RCD (residual current device) is fitted in a modern house. What does it protect against that a fuse does not?",
              text(
                "it detects small leakage currents and cuts power fast, protecting people from shock even when the fuse rating is not exceeded",
                "it cuts power quickly on leakage, preventing shock",
              ),
              "It cuts power quickly on current leakage, preventing shock",
              [
                "RCDs respond to tiny imbalances that fuses ignore.",
                "Compare protection roles.",
              ],
            ),
            q1(
              "pts6b-eh-18",
              "standard",
              "Why are three-pin plugs safer than two-pin plugs?",
              text(
                "the third earth pin provides a safe path for fault current, reducing shock and fire risk",
                "the earth pin gives a safety path for faults",
              ),
              "The earth pin gives a safe path for fault current",
              [
                "Earthing protects against faults.",
                "Explain the safety advantage.",
              ],
            ),
            q1(
              "pts6b-eh-19",
              "advanced",
              "A home's lights dim whenever the iron is switched on. Suggest two possible causes and a solution for each.",
              text(
                "the supply may be overloaded or the wiring/connection weak — reduce simultaneous use or ask an electrician to check",
                "overload or poor wiring/connection — reduce load or get it checked",
              ),
              "Overload or weak wiring/connection",
              [
                "Dim lights suggest voltage drop from high demand or poor connections.",
                "Give two plausible causes with solutions.",
              ],
            ),
            q1(
              "pts6b-eh-20",
              "advanced",
              "Explain why it is safer to switch off the whole circuit at the mains before changing a light bulb, rather than just flipping the wall switch.",
              text(
                "switching off at the mains isolates the circuit completely, removing any chance of live voltage reaching the bulb holder or hands",
                "mains isolation removes all voltage from the circuit for safe work",
              ),
              "Mains isolation removes all voltage for safe work",
              [
                "Full isolation is the strongest safety measure.",
                "Reason about complete disconnection.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "energy-sources-and-conservation",
          title: "Energy sources and conservation",
          summary:
            "Classify renewable and non-renewable energy sources and describe practical ways to save energy at home and school.",
          lesson: {
            objectives: [
              "Classify energy sources as renewable or non-renewable",
              "Give examples of each type used in Kenya",
              "Describe ways to conserve energy",
            ],
            explanation: [
              "Energy comes in many forms: heat, light, sound, movement and electricity. We get energy from sources such as the sun, wind, water, fuels like charcoal and kerosene, and the electricity grid.",
              "Renewable sources are those that nature replaces and will not run out on a human timescale: solar, wind, hydro (water) and biogas made from animal and plant waste. Non-renewable sources like charcoal, firewood, kerosene, diesel and coal take millions of years to form, so they can run out.",
              "In Kenya, solar power is growing fast because the country gets plenty of sunshine. Wind turbines generate electricity in windy areas, small hydro schemes use river water, and biogas digesters turn farm waste into cooking gas. Charcoal and firewood are still widely used for cooking but they are costly in money, health and forests.",
              "Energy conservation means using less energy for the same result. It saves money, reduces pollution and protects supplies. Examples: switching off lights and appliances when not in use, using energy-saving bulbs, insulating roofs, covering pots while cooking, using pressure cookers, fixing leaking taps to save hot water, and choosing efficient appliances. At school, turning off lights in empty classrooms and using solar lamps for reading are simple conservation measures.",
            ],
            keyFacts: [
              {
                title: "Renewable",
                statement:
                  "Sources nature replaces: solar, wind, hydro, biogas.",
              },
              {
                title: "Non-renewable",
                statement:
                  "Sources that can run out: charcoal, kerosene, diesel, coal.",
              },
              {
                title: "Kenyan renewables",
                statement:
                  "Solar, wind, small hydro and biogas are used in Kenya.",
              },
              {
                title: "Conservation",
                statement:
                  "Using less energy for the same job saves money and protects supplies.",
              },
            ],
            workedExample: {
              problem:
                "A school wants to cut its electricity bill. Suggest three ways and explain how each saves energy.",
              steps: [
                "Turn off lights and appliances when unused.",
                "Use energy-saving bulbs and efficient appliances.",
              ],
              answer: "Switch off unused lights, use energy-saving bulbs, use efficient appliances",
            },
            commonMistakes: [
              "Thinking firewood is renewable because trees grow back quickly",
              "Believing conservation means using no energy at all",
              "Thinking all electricity comes from burning fuel",
            ],
            realLifeLink:
              "Kenyan homes increasingly use solar panels and solar water heaters, and biogas digesters turn manure into cooking gas on farms.",
            diagrams: [energySourceTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Renewable energy",
              statement:
                "Energy from sources that are naturally replaced and will not run out.",
            },
            {
              kind: "definition",
              title: "Non-renewable energy",
              statement:
                "Energy from fuels formed over millions of years that can be exhausted.",
            },
            {
              kind: "principle",
              title: "Conservation",
              statement:
                "Using energy wisely — same result with less waste — saves money and resources.",
            },
          ],
          questions: [
            q1(
              "pts6b-ec-01",
              "foundation",
              "Which of these is a renewable energy source?",
              mcq(["Charcoal", "Solar energy", "Kerosene", "Diesel"], 1),
              "Solar energy",
              [
                "Solar energy is replaced daily by the sun.",
                "Spot the renewable source.",
              ],
            ),
            q1(
              "pts6b-ec-02",
              "foundation",
              "Which of these is a non-renewable energy source?",
              mcq(["Wind", "Biogas", "Firewood", "Kerosene"], 3),
              "Kerosene",
              [
                "Kerosene is a fossil fuel that can run out.",
                "Spot the non-renewable source.",
              ],
            ),
            q1(
              "pts6b-ec-03",
              "foundation",
              "Energy conservation means —",
              mcq(
                [
                  "using energy wastefully",
                  "using less energy for the same result",
                  "using only solar energy",
                  "making more electricity",
                ],
                1,
              ),
              "using less energy for the same result",
              [
                "Conservation is efficient, not zero use.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts6b-ec-04",
              "foundation",
              "Biogas is made from —",
              mcq(
                ["coal and oil",
                  "animal and plant waste",
                  "plastic and metal",
                  "sunlight only"],
                1,
              ),
              "animal and plant waste",
              [
                "Microbes break down waste to produce biogas.",
                "Recall biogas feedstock.",
              ],
            ),
            q1(
              "pts6b-ec-05",
              "foundation",
              "Which appliance wastes the most energy if left on all day?",
              mcq(
                ["A phone charger with nothing attached",
                  "An iron left plugged in",
                  "A solar lamp in daylight",
                  "A switched-off TV"],
                1,
              ),
              "An iron left plugged in",
              [
                "An iron draws significant current even without clothes.",
                "Identify the biggest energy user.",
              ],
            ),
            q1(
              "pts6b-ec-06",
              "foundation",
              "Wind turbines generate electricity by —",
              mcq(
                [
                  "burning wind",
                  "wind turning blades that spin a generator",
                  "storing water",
                  "using sunlight directly",
                ],
                1,
              ),
              "wind turning blades that spin a generator",
              [
                "Moving air spins the blades which drive a generator.",
                "Describe the mechanism.",
              ],
            ),
            q1(
              "pts6b-ec-07",
              "foundation",
              "Which of these is a good energy-saving practice?",
              mcq(
                ["Leaving all lights on in an empty room",
                  "Switching off lights when leaving a room",
                  "Keeping the fridge door open",
                  "Boiling water twice"],
                1,
              ),
              "Switching off lights when leaving a room",
              [
                "Unused lights waste energy.",
                "Spot the saving habit.",
              ],
            ),
            q1(
              "pts6b-ec-08",
              "foundation",
              "Charcoal and firewood are used for cooking in many Kenyan homes, but they are considered costly mainly because —",
              mcq(
                [
                  "they are too expensive to buy",
                  "they cause deforestation, smoke-related illness and their supply can run out",
                  "they do not produce heat",
                  "they cannot be lit",
                ],
                1,
              ),
              "they cause deforestation, illness and can run out",
              [
                "Fuelwood use harms forests and health.",
                "Reason about the costs.",
              ],
            ),
            q1(
              "pts6b-ec-09",
              "standard",
              "Classify these sources as renewable or non-renewable: solar, kerosene, wind, diesel.",
              text(
                "renewable: solar and wind; non-renewable: kerosene and diesel",
                "solar, wind renewable; kerosene, diesel non-renewable",
              ),
              "Solar and wind renewable; kerosene and diesel non-renewable",
              [
                "Sort each source correctly.",
                "Apply the classification.",
              ],
            ),
            q1(
              "pts6b-ec-10",
              "standard",
              "Why is solar energy especially suitable for Kenya?",
              text(
                "Kenya lies near the equator and gets strong sunshine almost every day, making solar panels and water heaters effective",
                "Kenya has plenty of sunshine all year",
              ),
              "Kenya gets strong sunshine almost every day",
              [
                "Link climate to solar suitability.",
                "Reason about Kenya's advantage.",
              ],
            ),
            q1(
              "pts6b-ec-11",
              "standard",
              "Explain how a biogas digester turns farm waste into useful energy.",
              text(
                "microbes break down animal and plant waste in the absence of air, producing gas that can be burnt for cooking",
                "waste is fermented by microbes to produce combustible gas",
              ),
              "Microbes break down waste to produce combustible gas",
              [
                "Describe the digestion process and output.",
                "Explain the technology.",
              ],
            ),
            q1(
              "pts6b-ec-12",
              "standard",
              "Compare charcoal and biogas as cooking fuels in terms of cost and health.",
              text(
                "charcoal is cheap to buy but produces smoke and harms forests; biogas is cleaner and renewable but needs a digester to set up",
                "charcoal cheap but smoky; biogas clean but needs setup",
              ),
              "Charcoal is cheap but smoky; biogas is clean but needs a digester",
              [
                "Give one correct comparison point for each.",
                "Weigh the two fuels.",
              ],
            ),
            bq({
              key: "pts6b-ec-13",
              difficulty: "standard",
              prompt: "Name four ways to conserve energy at home.",
              answer: text(
                "switch off unused lights and appliances; use energy-saving bulbs; cover pots while cooking; fix leaks and insulate",
                "any four correct conservation practices",
              ),
              finalAnswer: "Any four correct conservation practices",
              steps: [
                [
                  "Name conservation practices",
                  "Switching off, efficient bulbs, covering pots, insulating, fixing leaks.",
                  "M1",
                ],
                [
                  "Each practice saves energy",
                  "Each reduces wasted electricity, heat or fuel.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for four practices and 1 mark for correctness.",
              ],
            }),
            q1(
              "pts6b-ec-14",
              "standard",
              "A family gets electricity bills that are too high. Suggest three changes that would reduce the bill without changing their lifestyle much.",
              text(
                "use energy-saving bulbs, switch off appliances at the socket, and use appliances efficiently like full loads in the washing machine",
                "energy-saving bulbs, switch off at socket, efficient appliance use",
              ),
              "Energy-saving bulbs, switching off at socket, efficient use",
              [
                "Link saving habits to lower bills.",
                "Apply conservation to a scenario.",
              ],
            ),
            q1(
              "pts6b-ec-15",
              "standard",
              "Why are hydro and wind power called renewable?",
              text(
                "they use water flow and wind which nature keeps supplying as long as weather and water cycles continue",
                "water and wind are naturally replaced and do not run out",
              ),
              "Water and wind are naturally replaced",
              [
                "Link the source to its endless supply.",
                "Explain renewability.",
              ],
            ),
            q1(
              "pts6b-ec-16",
              "standard",
              "A school in a windy coastal area wants to generate electricity. Suggest a suitable renewable source and explain why.",
              text(
                "wind power — the area has strong steady winds so turbines can spin consistently to generate electricity",
                "wind turbines because the coast is windy",
              ),
              "Wind power because the coastal area is windy",
              [
                "Match the source to the local condition.",
                "Choose a suitable renewable.",
              ],
            ),
            q1(
              "pts6b-ec-17",
              "advanced",
              "Is charcoal truly 'renewable' if trees are planted after cutting? Explain your answer.",
              text(
                "it depends — if trees are replanted and forests managed it can be sustainable, but current charcoal production usually outpaces regrowth and causes deforestation",
                "only if forests are managed and replanted; otherwise it is not truly renewable",
              ),
              "Only if forests are managed and replanted",
              [
                "Discuss sustainability vs the label.",
                "Evaluate the claim critically.",
              ],
            ),
            q1(
              "pts6b-ec-18",
              "advanced",
              "Design an energy plan for a rural Kenyan school that currently uses kerosene lamps and a charcoal stove. Include two changes and explain each benefit.",
              text(
                "install solar panels or solar lamps for lighting — free sunshine, no fumes; use a biogas digester or efficient stove for cooking — less smoke, renewable fuel",
                "solar for lighting and biogas or efficient cooking for fuel",
              ),
              "Solar lighting and biogas or efficient cooking",
              [
                "Propose renewable replacements for both uses.",
                "Design a practical energy plan.",
              ],
            ),
            q1(
              "pts6b-ec-19",
              "advanced",
              "Explain why switching from charcoal to LPG for cooking can benefit both health and the environment, and give one disadvantage.",
              text(
                "LPG burns cleanly with little smoke so less indoor air pollution and less deforestation; disadvantage is it needs cylinders and money to refill",
                "cleaner burning and less deforestation; but needs cylinders and money",
              ),
              "Cleaner burning and less deforestation; needs cylinders and money",
              [
                "Give benefits and a fair disadvantage.",
                "Evaluate the fuel switch.",
              ],
            ),
            q1(
              "pts6b-ec-20",
              "advanced",
              "A village has a river, strong sun and cow manure. Rank three suitable renewable energy options for it and justify your ranking.",
              text(
                "small hydro first (river gives steady power), solar second (strong sun, cheap to start), biogas third (manure available but needs digesters)",
                "hydro, solar, biogas with reasons",
              ),
              "Hydro, solar, then biogas — justified by resources",
              [
                "Match options to available resources.",
                "Rank with justification.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "mechanisms-and-structures",
      title: "Mechanisms and Structures",
      description:
        "Explore gears, linkages and other mechanisms, and the design principles that make structures strong and stable.",
      concepts: [
        makeConcept({
          slug: "gears-linkages-and-mechanisms",
          title: "Gears, linkages and mechanisms",
          summary:
            "Identify gears, linkages, cams, belts and ratchets and explain how they change motion, speed and direction.",
          lesson: {
            objectives: [
              "Define a mechanism and name common types",
              "Explain how gears mesh and change speed and direction",
              "Describe linkages, cams, belts and ratchets with examples",
            ],
            explanation: [
              "A mechanism is a system of parts that work together to do a job — to move, lift, cut or control something. Machines are built from mechanisms such as gears, linkages, cams, belts and ratchets.",
              "Gears are toothed wheels. When two gears mesh (their teeth catch), one turns the other. Meshing gears always turn in opposite directions. A small gear driving a big gear makes the big gear turn slower but with more force; a big gear driving a small gear makes the small gear spin faster.",
              "A linkage is a set of bars joined together that passes motion from one place to another — scissors, bicycle pedals and excavator arms are linkages. A cam is a shaped wheel that pushes a follower up and down in a repeated motion, used in engines and sewing machines. A belt and pulley transfers motion between shafts that are not directly connected, like a fan belt. A ratchet allows motion in one direction only, as in a socket spanner or bicycle freewheel.",
              "Choosing the right mechanism depends on the job: gears give precise speed change, linkages give complex motion, belts are cheap and quiet over distance, cams give repeated up-and-down motion, and ratchets prevent backward movement.",
            ],
            keyFacts: [
              {
                title: "Mechanism",
                statement:
                  "A system of parts working together to do a job.",
              },
              {
                title: "Gears",
                statement:
                  "Meshing gears turn in opposite directions; size changes speed and force.",
              },
              {
                title: "Linkage",
                statement:
                  "Bars joined to pass motion — scissors, pedals, excavator arms.",
              },
              {
                title: "Ratchet",
                statement:
                  "Allows motion in one direction only — socket spanner, freewheel.",
              },
            ],
            workedExample: {
              problem:
                "A bicycle has a small gear at the pedals and a larger gear at the back wheel. Which way does the rear gear turn when the pedal gear turns clockwise, and is the rear wheel faster or slower than the pedals?",
              steps: [
                "Meshing gears turn in opposite directions, so the rear gear turns anticlockwise.",
                "The bigger gear turns slower but with more force.",
              ],
              answer: "Anticlockwise and slower",
            },
            commonMistakes: [
              "Thinking meshing gears turn the same direction — they turn opposite",
              "Confusing a linkage with a single lever",
              "Thinking belts change speed the same way gears do",
            ],
            realLifeLink:
              "Bicycles, cars, clocks, drills and excavators all rely on gears and linkages to turn engine power into useful motion.",
            diagrams: [gearFlow, mechanismTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Mechanism",
              statement:
                "Parts arranged to work together and transmit or transform motion.",
            },
            {
              kind: "principle",
              title: "Gear meshing",
              statement:
                "Meshing gears rotate in opposite directions; smaller driving larger is slower but stronger.",
            },
            {
              kind: "principle",
              title: "Choose the mechanism for the job",
              statement:
                "Different mechanisms give different motion: rotation, up-down, one-way or over distance.",
            },
          ],
          questions: [
            q1(
              "pts6b-me-01",
              "foundation",
              "A gear is —",
              mcq(
                ["a toothed wheel that meshes with another gear",
                  "a smooth wheel that slides on a track",
                  "a type of spring",
                  "a flat belt only"],
                0,
              ),
              "a toothed wheel that meshes with another gear",
              [
                "Gears have teeth that catch each other.",
                "Recall the gear definition.",
              ],
            ),
            q1(
              "pts6b-me-02",
              "foundation",
              "When two gears mesh, they turn in —",
              mcq(["the same direction", "opposite directions", "random directions", "only one turns"], 1),
              "opposite directions",
              [
                "Teeth pushing against each other reverse the rotation.",
                "Recall gear direction.",
              ],
            ),
            q1(
              "pts6b-me-03",
              "foundation",
              "A linkage is —",
              mcq(
                ["a single rigid bar",
                  "bars joined together to pass on motion",
                  "a type of gear",
                  "an electrical wire"],
                1,
              ),
              "bars joined together to pass on motion",
              [
                "Linkages join bars to transfer motion.",
                "Recall the linkage definition.",
              ],
            ),
            q1(
              "pts6b-me-04",
              "foundation",
              "Scissors are an example of —",
              mcq(["a gear", "a linkage", "a cam", "a ratchet"], 1),
              "a linkage",
              [
                "Two blades pivoted together pass motion — a linkage.",
                "Identify the mechanism.",
              ],
            ),
            q1(
              "pts6b-me-05",
              "foundation",
              "A cam is used to —",
              mcq(
                ["lift heavy loads with ropes",
                  "push a follower up and down in repeated motion",
                  "store electricity",
                  "cut metal"],
                1,
              ),
              "push a follower up and down in repeated motion",
              [
                "Cams convert rotation into repeated linear motion.",
                "Recall the cam's job.",
              ],
            ),
            q1(
              "pts6b-me-06",
              "foundation",
              "A socket spanner uses a —",
              mcq(["gear", "ratchet", "belt", "cam"], 1),
              "ratchet",
              [
                "A ratchet lets the spanner turn one way only for tightening.",
                "Identify the mechanism.",
              ],
            ),
            q1(
              "pts6b-me-07",
              "foundation",
              "A fan belt transfers motion using —",
              mcq(["meshing teeth", "a belt over pulleys", "linkage bars", "a ratchet"], 1),
              "a belt over pulleys",
              [
                "Belts run over pulleys to transfer motion.",
                "Recall belt drive.",
              ],
            ),
            q1(
              "pts6b-me-08",
              "foundation",
              "Which everyday object uses gears?",
              mcq(["A kite", "A bicycle gear system", "A paper boat", "A balloon"], 1),
              "A bicycle gear system",
              [
                "Bicycles use gears to change speed and effort.",
                "Spot the geared object.",
              ],
            ),
            q1(
              "pts6b-me-09",
              "standard",
              "Explain why two meshing gears cannot turn in the same direction.",
              text(
                "the teeth push against each other; as one gear's tooth pushes the next gear's tooth, the contact forces the next gear to turn the opposite way",
                "teeth interlock so one gear's motion reverses the other's",
              ),
              "Teeth interlock so one gear's motion reverses the other's",
              [
                "Explain the tooth interaction.",
                "Reason about gear direction.",
              ],
            ),
            q1(
              "pts6b-me-10",
              "standard",
              "A large gear drives a small gear. How does the small gear's speed compare with the large gear's?",
              mcq(
                ["It turns slower", "It turns faster", "It turns at the same speed", "It stops"],
                1,
              ),
              "It turns faster",
              [
                "A big gear turning a small gear speeds it up.",
                "Apply the gear size rule.",
              ],
            ),
            bq({
              key: "pts6b-me-11",
              difficulty: "standard",
              prompt: "Give three examples of linkages in everyday machines.",
              answer: text(
                "scissors, bicycle pedals, excavator arm, car windscreen wipers",
                "any three correct linkage examples",
              ),
              finalAnswer: "Any three correct linkage examples",
              steps: [
                [
                  "Name three linkage examples",
                  "Scissors, bicycle pedals, excavator arm, wipers.",
                  "M1",
                ],
                [
                  "Each is a joined-bar mechanism",
                  "Each passes motion through linked bars.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for three examples and 1 mark for correct identification.",
              ],
            }),
            q1(
              "pts6b-me-12",
              "standard",
              "Why would an engineer choose gears rather than a belt to connect two shafts that must stay precisely timed?",
              text(
                "gears mesh directly so the shafts turn at exact fixed ratios with no slipping; a belt can slip and stretch",
                "gears give precise fixed ratios without slipping",
              ),
              "Gears give precise fixed ratios without slipping",
              [
                "Compare precision of gears vs belts.",
                "Reason about the design choice.",
              ],
            ),
            q1(
              "pts6b-me-13",
              "standard",
              "What is the advantage of a ratchet mechanism on a bicycle freewheel?",
              text(
                "it lets the wheel spin forward freely while pedalling but stops it driving the pedals backwards, so you can coast",
                "it allows coasting without the pedals being driven backwards",
              ),
              "It lets the wheel spin freely while coasting without driving the pedals",
              [
                "Explain the one-way action.",
                "Link ratchet to function.",
              ],
            ),
            q1(
              "pts6b-me-14",
              "standard",
              "A sewing machine needle moves up and down repeatedly as the wheel turns. Which mechanism produces this motion?",
              mcq(["Gear pair", "Cam", "Ratchet", "Belt"], 1),
              "Cam",
              [
                "A cam's shape pushes the follower up and down.",
                "Identify the mechanism.",
              ],
            ),
            q1(
              "pts6b-me-15",
              "standard",
              "State two advantages of using a belt drive over direct meshing gears.",
              text(
                "belts are cheaper, quieter and can connect shafts far apart; but they can slip",
                "cheap, quiet, works over distance",
              ),
              "Cheap, quiet and works over long distances",
              [
                "List two correct belt advantages.",
                "Compare drive types.",
              ],
            ),
            q1(
              "pts6b-me-16",
              "advanced",
              "Gear A has 40 teeth and drives gear B with 10 teeth. If gear A turns at 60 rpm, estimate the speed of gear B and explain your reasoning.",
              text(
                "about 240 rpm — the small gear turns faster than the big one, roughly in proportion to the teeth ratio (40 ÷ 10 = 4, so 60 × 4)",
                "240 rpm — smaller gear turns faster by the teeth ratio",
              ),
              "About 240 rpm",
              [
                "Use the teeth ratio to estimate speed change.",
                "Calculate and explain.",
              ],
            ),
            q1(
              "pts6b-me-17",
              "advanced",
              "An excavator arm needs to lift heavy loads and fold in a controlled way. Would a simple gear pair or a linkage system be more suitable? Explain.",
              text(
                "a linkage system — it can fold the arm through several positions while carrying load; gears alone only give rotation",
                "linkage — it gives complex folding motion under load",
              ),
              "A linkage system, because it gives complex folding motion",
              [
                "Match mechanism to required motion.",
                "Justify the choice.",
              ],
            ),
            q1(
              "pts6b-me-18",
              "advanced",
              "A machine must lift a bucket 2 cm per revolution of a wheel, repeatedly. Which mechanism fits best and why?",
              text(
                "a cam — its shaped profile converts rotation into repeated up-and-down motion of the follower",
                "a cam, because it gives repeated linear motion",
              ),
              "A cam, because it gives repeated up-and-down motion",
              [
                "Match repeated linear motion to cam.",
                "Choose and justify.",
              ],
            ),
            q1(
              "pts6b-me-19",
              "standard",
              "In a clock, the hour hand moves much slower than the minute hand. Explain how gears make this possible.",
              text(
                "different sized gears turn at different speeds — the gear driving the hour hand is larger or ratioed so it rotates slower",
                "gear ratios make the hour hand turn slower than the minute hand",
              ),
              "Gear ratios make the hour hand turn slower",
              [
                "Link gear size ratio to speed.",
                "Explain the clock mechanism.",
              ],
            ),
            q1(
              "pts6b-me-20",
              "advanced",
              "Two shafts must stay perfectly synchronised but are far apart. A belt keeps slipping. Suggest a better mechanism and explain.",
              text(
                "use meshing gears (possibly with an idler gear) — teeth cannot slip so the shafts keep exact timing; or a toothed timing belt",
                "meshing gears or a toothed belt — no slipping, exact timing",
              ),
              "Meshing gears or a toothed belt — no slipping",
              [
                "Diagnose the slipping problem.",
                "Propose a slip-free drive.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "structural-design-and-stability",
          title: "Structural design and stability",
          summary:
            "Explain how base width, centre of gravity, triangles and strong materials make structures stable and safe.",
          lesson: {
            objectives: [
              "Define stability and explain what makes a structure stable",
              "Describe how triangles strengthen structures",
              "Name forces acting on structures and suitable materials",
            ],
            explanation: [
              "A structure is anything built to carry loads — buildings, bridges, towers, chairs and even a table. Stability means a structure resists toppling or collapsing under loads and forces like wind and earthquakes.",
              "Two ideas make structures stable. First, a wide base lowers the structure's centre of gravity — the point where its weight seems to act — so it is harder to tip. Second, a low, heavy bottom with a light top keeps the centre of gravity low. A narrow, tall structure topples easily.",
              "Triangles are the strongest shape in structures. A square frame can collapse into a parallelogram by sliding, but a triangle cannot change shape without bending its sides — so roof trusses, towers and bridges use triangles everywhere.",
              "Materials must resist the forces acting on them: compression (squashing, like the top of a pillar), tension (pulling apart, like cables), shear (sliding, like scissors) and bending (curving beams). Concrete and steel are strong in compression and tension; timber is strong for many loads but weaker when wet; bricks carry compression well. Good design also spreads loads evenly — a foundation footing wider than the walls stops the building sinking or cracking.",
            ],
            keyFacts: [
              {
                title: "Stability",
                statement:
                  "A structure resists toppling under load; wide base and low centre of gravity help.",
              },
              {
                title: "Triangles",
                statement:
                  "The strongest shape — they resist sideways forces without deforming.",
              },
              {
                title: "Centre of gravity",
                statement:
                  "The point where weight seems to act; lower is more stable.",
              },
              {
                title: "Forces",
                statement:
                  "Compression, tension, shear and bending act on structural parts.",
              },
            ],
            workedExample: {
              problem:
                "Why are roof trusses built with triangles rather than squares?",
              steps: [
                "A square frame can collapse by sliding into a parallelogram.",
                "A triangle cannot change shape without bending its sides, so it resists wind and weight.",
              ],
              answer: "Triangles resist deformation and are stronger",
            },
            commonMistakes: [
              "Thinking taller structures are always stronger — they need wider bases",
              "Believing any shape is equally strong — triangles resist racking",
              "Choosing material without considering the force acting on it",
            ],
            realLifeLink:
              "Kenyan builders use triangular roof trusses, wide foundations and reinforced concrete to make houses survive wind and storms.",
            diagrams: [structureTable, forcesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Stability",
              statement:
                "The ability of a structure to resist overturning under loads.",
            },
            {
              kind: "principle",
              title: "Low centre of gravity",
              statement:
                "Keeping weight low and the base wide makes structures harder to topple.",
            },
            {
              kind: "principle",
              title: "Triangles",
              statement:
                "Triangles are rigid shapes that resist sideways forces, unlike squares.",
            },
          ],
          questions: [
            q1(
              "pts6b-sd-01",
              "foundation",
              "Stability of a structure means —",
              mcq(
                ["it is very tall",
                  "it resists toppling or collapsing under loads",
                  "it is made of steel only",
                  "it costs a lot of money"],
                1,
              ),
              "it resists toppling or collapsing under loads",
              [
                "Stability is about resisting overturning.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts6b-sd-02",
              "foundation",
              "A wide base makes a structure more stable because —",
              mcq(
                ["it looks nicer",
                  "it lowers the centre of gravity so it is harder to tip",
                  "it uses less material",
                  "it is lighter"],
                1,
              ),
              "it lowers the centre of gravity so it is harder to tip",
              [
                "Wide bases lower and spread the weight.",
                "Link base width to stability.",
              ],
            ),
            q1(
              "pts6b-sd-03",
              "foundation",
              "The centre of gravity of an object is —",
              mcq(
                ["the heaviest point",
                  "the point where its weight seems to act",
                  "the centre of its base",
                  "the top of the structure"],
                1,
              ),
              "the point where its weight seems to act",
              [
                "Centre of gravity is the balance point of weight.",
                "Recall the term.",
              ],
            ),
            q1(
              "pts6b-sd-04",
              "foundation",
              "Which shape is strongest for building frameworks?",
              mcq(["Square", "Triangle", "Circle", "Rectangle"], 1),
              "Triangle",
              [
                "Triangles cannot deform without bending their sides.",
                "Spot the rigid shape.",
              ],
              structureTable,
            ),
            q1(
              "pts6b-sd-05",
              "foundation",
              "Compression is a force that —",
              mcq(
                ["stretches a part",
                  "squashes or pushes parts together",
                  "slides parts past each other",
                  "twists a part"],
                1,
              ),
              "squashes or pushes parts together",
              [
                "Compression squeezes material.",
                "Recall the force type.",
              ],
              forcesTable,
            ),
            q1(
              "pts6b-sd-06",
              "foundation",
              "Tension is a force that —",
              mcq(
                ["squashes",
                  "pulls or stretches a part apart",
                  "bends",
                  "shears"],
                1,
              ),
              "pulls or stretches a part apart",
              [
                "Tension pulls material apart, like a rope under load.",
                "Recall the force type.",
              ],
            ),
            q1(
              "pts6b-sd-07",
              "foundation",
              "Roof trusses in Kenyan houses are built with triangles mainly because —",
              mcq(
                ["triangles are cheap",
                  "triangles resist wind and weight without collapsing",
                  "triangles use less timber always",
                  "builders like the shape"],
                1,
              ),
              "triangles resist wind and weight without collapsing",
              [
                "Triangles give rigid strength.",
                "Link shape to strength.",
              ],
            ),
            q1(
              "pts6b-sd-08",
              "foundation",
              "A structure is more likely to topple in strong wind if it is —",
              mcq(
                ["low and wide",
                  "tall and narrow",
                  "made of concrete",
                  "well anchored"],
                1,
              ),
              "tall and narrow",
              [
                "High centre of gravity and small base = easy to tip.",
                "Apply stability principles.",
              ],
            ),
            q1(
              "pts6b-sd-09",
              "standard",
              "Explain why a foundation footing is made wider than the walls it supports.",
              text(
                "it spreads the building's load over more ground so the pressure on the soil is less and the building does not sink or crack",
                "it spreads the load so the soil is not overloaded",
              ),
              "It spreads the load so the soil is not overloaded",
              [
                "Link footing size to load spreading.",
                "Explain the design feature.",
              ],
            ),
            q1(
              "pts6b-sd-10",
              "standard",
              "A square frame made of rods collapses when pushed sideways, but a triangular frame does not. Explain why.",
              text(
                "the square's joints can slide into a parallelogram; a triangle's fixed angles stop it changing shape without bending",
                "triangles are rigid; squares can rack into parallelograms",
              ),
              "Triangles are rigid; squares can deform into parallelograms",
              [
                "Explain rigidity of triangles.",
                "Compare the two frames.",
              ],
            ),
            q1(
              "pts6b-sd-11",
              "standard",
              "Why is steel reinforced with concrete in modern buildings?",
              text(
                "concrete is strong in compression but weak in tension; steel adds tensile strength so the structure resists both forces",
                "steel adds tensile strength that concrete lacks",
              ),
              "Steel adds tensile strength that concrete lacks",
              [
                "Combine materials to cover all forces.",
                "Explain reinforced concrete.",
              ],
            ),
            q1(
              "pts6b-sd-12",
              "standard",
              "A water tank is mounted high on legs. Suggest two design changes that would make it safer.",
              text(
                "widen and strengthen the legs/base and lower the tank closer to the ground or add braces",
                "wider base and braces, or mount it lower",
              ),
              "Wider base with braces, or mount it lower",
              [
                "Apply stability principles to the tank.",
                "Suggest two valid improvements.",
              ],
            ),
            q1(
              "pts6b-sd-13",
              "standard",
              "Which material is most suitable for a bridge cable that must resist being pulled apart?",
              mcq(["Concrete", "Steel cable", "Brick", "Mud"], 1),
              "Steel cable",
              [
                "Cables work in tension; steel is very strong in tension.",
                "Match material to force.",
              ],
            ),
            q1(
              "pts6b-sd-14",
              "standard",
              "Why are the pillars of a building usually wider at the bottom than at the top?",
              text(
                "they carry the greatest load at the bottom and wider sections resist compression and bending better",
                "bottom carries more load; wider sections are stronger",
              ),
              "Bottom carries the most load and wider sections are stronger",
              [
                "Link load path to section size.",
                "Explain tapered pillars.",
              ],
            ),
            q1(
              "pts6b-sd-15",
              "standard",
              "Shear force acts when —",
              text(
                "one part of a material slides past another, like scissors cutting or a bolt joint under sideways load",
                "parts slide past each other",
              ),
              "Parts slide past each other",
              [
                "Recall the shear definition.",
                "Give a correct example.",
              ],
              forcesTable,
            ),
            bq({
              key: "pts6b-sd-16",
              difficulty: "advanced",
              prompt:
                "A student builds a tower of cards and it collapses when she breathes near it. Suggest three design improvements and explain each.",
              answer: text(
                "widen the base, lower the centre of gravity by putting heavy cards at the bottom, and add bracing or triangles for rigidity",
                "wide base, low heavy bottom, triangular bracing",
              ),
              finalAnswer: "Wide base, low heavy bottom, triangular bracing",
              steps: [
                [
                  "Suggest stability improvements",
                  "Widen base, lower centre of gravity, add bracing.",
                  "M1",
                ],
                [
                  "Explain each improvement",
                  "Wide base resists tipping; low CoG is harder to topple; triangles add rigidity.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for three improvements and 1 mark for explanations.",
              ],
            }),
            q1(
              "pts6b-sd-17",
              "advanced",
              "Why do tall buildings in windy cities often have a wide base and a tapered top? Explain using centre of gravity.",
              text(
                "a wide base lowers and widens support while tapering reduces the top-heavy effect, keeping the centre of gravity low and making overturning harder",
                "wide base and taper keep the centre of gravity low and resist tipping",
              ),
              "They keep the centre of gravity low and resist tipping",
              [
                "Reason about height, weight and stability.",
                "Explain the design strategy.",
              ],
            ),
            q1(
              "pts6b-sd-18",
              "standard",
              "A bridge deck bends in the middle under heavy lorries. Which force is acting and what could strengthen it?",
              text(
                "bending force — add beams or trusses underneath to carry the load and resist bending",
                "bending; add supporting beams or trusses",
              ),
              "Bending force — add beams or trusses underneath",
              [
                "Identify the force and a valid fix.",
                "Diagnose and improve.",
              ],
            ),
            q1(
              "pts6b-sd-19",
              "advanced",
              "Compare brick and timber for building a store in a termite-prone area. Which would you choose and why?",
              text(
                "brick or concrete block — it resists termites and moisture better than timber, which pests and rot can destroy",
                "brick/concrete — resistant to termites and rot",
              ),
              "Brick or concrete block — resistant to termites and rot",
              [
                "Weigh material properties against the threat.",
                "Choose with justification.",
              ],
            ),
            q1(
              "pts6b-sd-20",
              "advanced",
              "Explain why a suspension bridge uses cables in tension while its towers work mainly in compression.",
              text(
                "cables hang and pull, so they work in tension which steel handles well; towers are squeezed by cable forces pushing down, which concrete/steel resist in compression",
                "cables pull (tension), towers are squeezed (compression)",
              ),
              "Cables work in tension; towers work in compression",
              [
                "Match each part to its force type.",
                "Explain the structure's force flow.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "making-and-technology-careers",
      title: "Making and Technology Careers",
      description:
        "Explore manufacturing processes used to make products and the technology careers available to students.",
      concepts: [
        makeConcept({
          slug: "manufacturing-processes",
          title: "Manufacturing processes",
          summary:
            "Describe marking out, cutting, joining, forming, finishing and quality control in making products.",
          lesson: {
            objectives: [
              "Define manufacturing and name its main processes",
              "Describe cutting, joining, forming and finishing",
              "Explain why quality control matters",
            ],
            explanation: [
              "Manufacturing is the process of turning raw materials into useful products. A carpenter turns timber into furniture, a metalworker turns sheet metal into buckets, and a baker turns flour into bread — all follow similar processes.",
              "The main processes are: marking out (drawing the design on the material), cutting (removing material to shape it with saws or shears), joining (fixing parts together with nails, glue, rivets, welding or soldering), forming (shaping material without removing it — bending sheet metal or folding), and finishing (sanding, painting or polishing to protect and improve the product). Casting pours liquid material into a mould, and moulding shapes plastic or other material in a mould.",
              "Each product is made in a sensible sequence: mark out, cut, join, form, finish. Doing them out of order wastes material — for example, painting before joining would mark the joint.",
              "Quality control checks that products meet the design: right size, no defects, strong joints. Good quality control builds customer trust, reduces waste and prevents faulty products reaching the market. Safety is also part of manufacturing — sharp tools, heat and machines all need care.",
            ],
            keyFacts: [
              {
                title: "Manufacturing",
                statement:
                  "Turning raw materials into useful products.",
              },
              {
                title: "Process sequence",
                statement:
                  "Mark out, cut, join, form, finish — in that order.",
              },
              {
                title: "Joining methods",
                statement:
                  "Nails, glue, rivets, welding and soldering fix parts together.",
              },
              {
                title: "Quality control",
                statement:
                  "Checking products meet the design before they reach customers.",
              },
            ],
            workedExample: {
              problem:
                "A student is making a wooden box. Put these steps in order: joining the sides, marking out the panels, finishing with varnish, cutting the wood.",
              steps: [
                "Mark out first, then cut, then join, then finish.",
              ],
              answer: "Mark out, cut, join, finish",
            },
            commonMistakes: [
              "Finishing (painting) before joining — joints get marked and paint is wasted",
              "Skipping marking out — cuts end up wrong",
              "Confusing forming (bending) with cutting (removing material)",
            ],
            realLifeLink:
              "Jua Kali workshops across Kenya turn scrap metal into tools, doors and furniture using these same processes.",
            diagrams: [processTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Manufacturing",
              statement:
                "The process of converting raw materials into finished products.",
            },
            {
              kind: "principle",
              title: "Process order",
              statement:
                "Mark out, cut, join, form, finish — order matters to save material and get quality.",
            },
            {
              kind: "principle",
              title: "Quality control",
              statement:
                "Checking size, strength and finish ensures products are safe and acceptable.",
            },
          ],
          questions: [
            q1(
              "pts6b-mp-01",
              "foundation",
              "Manufacturing means —",
              mcq(
                ["selling products",
                  "turning raw materials into useful products",
                  "drawing designs only",
                  "repairing broken machines"],
                1,
              ),
              "turning raw materials into useful products",
              [
                "Manufacturing converts materials into products.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts6b-mp-02",
              "foundation",
              "Marking out is —",
              mcq(
                ["the final painting step",
                  "drawing the design on the material before cutting",
                  "joining two parts",
                  "testing the finished product"],
                1,
              ),
              "drawing the design on the material before cutting",
              [
                "Marking out guides the cutting.",
                "Recall the process.",
              ],
              processTable,
            ),
            q1(
              "pts6b-mp-03",
              "foundation",
              "Which of these is a joining method?",
              mcq(["Sanding", "Welding", "Casting", "Marking out"], 1),
              "Welding",
              [
                "Welding joins metal parts with heat.",
                "Spot the joining method.",
              ],
            ),
            q1(
              "pts6b-mp-04",
              "foundation",
              "Forming a material means —",
              mcq(
                ["cutting it into pieces",
                  "shaping it without removing material, like bending",
                  "painting it",
                  "throwing it away"],
                1,
              ),
              "shaping it without removing material, like bending",
              [
                "Forming bends or shapes; cutting removes.",
                "Distinguish forming from cutting.",
              ],
            ),
            q1(
              "pts6b-mp-05",
              "foundation",
              "Sanding and painting a wooden table are examples of —",
              mcq(["marking out", "finishing", "casting", "joining"], 1),
              "finishing",
              [
                "Finishing smooths and protects the product.",
                "Identify the process.",
              ],
            ),
            q1(
              "pts6b-mp-06",
              "foundation",
              "Casting is a process where —",
              mcq(
                ["metal is hammered flat",
                  "liquid material is poured into a mould",
                  "parts are nailed together",
                  "wood is sawed"],
                1,
              ),
              "liquid material is poured into a mould",
              [
                "Casting uses a mould and liquid material.",
                "Recall casting.",
              ],
            ),
            q1(
              "pts6b-mp-07",
              "foundation",
              "Quality control in manufacturing means —",
              mcq(
                ["making products quickly",
                  "checking products meet the design before selling",
                  "hiring more workers",
                  "using expensive materials"],
                1,
              ),
              "checking products meet the design before selling",
              [
                "QC checks size, strength and finish.",
                "Recall quality control.",
              ],
            ),
            q1(
              "pts6b-mp-08",
              "foundation",
              "A carpenter building a chair would cut the wood using a —",
              mcq(["hammer", "saw", "brush", "mould"], 1),
              "saw",
              [
                "Saws cut wood to size.",
                "Match tool to process.",
              ],
            ),
            q1(
              "pts6b-mp-09",
              "standard",
              "Put these steps in the correct order for making a wooden stool: joining the legs, marking out the wood, finishing with paint, cutting the pieces.",
              text(
                "marking out, cutting, joining, finishing",
                "mark out, cut, join, finish",
              ),
              "Marking out, cutting, joining, finishing",
              [
                "Follow the standard process sequence.",
                "Order the steps correctly.",
              ],
            ),
            q1(
              "pts6b-mp-10",
              "standard",
              "Explain why marking out must be done before cutting.",
              text(
                "it shows exactly where to cut so the pieces are the right size and shape; cutting without it wastes material",
                "it guides the cuts so sizes are correct and waste is avoided",
              ),
              "It guides the cuts so sizes are correct and waste is avoided",
              [
                "Link marking out to accuracy.",
                "Explain the reason.",
              ],
            ),
            q1(
              "pts6b-mp-11",
              "standard",
              "Why is it better to join parts before the finishing stage?",
              text(
                "finishing (paint, polish) should be last so joints and marks are covered neatly and the surface is protected at the end",
                "finishing last gives a neat complete product and protects the surface",
              ),
              "Finishing last gives a neat product and protects the surface",
              [
                "Reason about process order.",
                "Explain sequencing.",
              ],
            ),
            q1(
              "pts6b-mp-12",
              "standard",
              "Compare welding and soldering as joining methods for metal.",
              text(
                "welding melts the base metal itself to join strongly; soldering joins with a lower-melting filler metal and is used for delicate work like electronics",
                "welding melts the parts; soldering uses a filler metal at lower heat",
              ),
              "Welding melts the parts; soldering uses filler at lower heat",
              [
                "Give one correct difference for each.",
                "Compare joining methods.",
              ],
            ),
            q1(
              "pts6b-mp-13",
              "standard",
              "A bucket maker bends sheet metal into shape without cutting it away. Which process is this and what is it called?",
              mcq(["Cutting", "Forming", "Marking out", "Casting"], 1),
              "Forming",
              [
                "Bending without removing material is forming.",
                "Identify the process.",
              ],
            ),
            q1(
              "pts6b-mp-14",
              "standard",
              "A batch of mugs has cracked handles. What does quality control do to prevent this reaching customers?",
              text(
                "it checks each product against the design — cracked handles are rejected before sale",
                "defective products are rejected during inspection",
              ),
              "Defective products are rejected during inspection",
              [
                "Link QC to defect removal.",
                "Explain the control step.",
              ],
            ),
            q1(
              "pts6b-mp-15",
              "standard",
              "Why do manufacturers keep records of each production step?",
              text(
                "so problems can be traced to the stage that caused them and quality and costs can be checked",
                "to trace defects and check quality and cost",
              ),
              "To trace defects and check quality and cost",
              [
                "Reason about record keeping.",
                "Explain its purpose.",
              ],
            ),
            bq({
              key: "pts6b-mp-16",
              difficulty: "advanced",
              prompt:
                "A school wants to make simple metal plant stands to sell. List the manufacturing steps from raw sheet metal to finished product.",
              answer: text(
                "mark out the design on the sheet, cut the pieces, bend/form them to shape, join if needed, finish by sanding and painting, then quality check",
                "mark out, cut, form, join, finish, check",
              ),
              finalAnswer: "Mark out, cut, form, join, finish, check",
              steps: [
                [
                  "List the process steps in order",
                  "Mark out, cut, form, join, finish, quality check.",
                  "M1",
                ],
                [
                  "Correct sequence and inclusion of QC",
                  "Order matters; finishing and checking come last.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any correct sequence that ends with finishing and quality check.",
              ],
            }),
            q1(
              "pts6b-mp-17",
              "advanced",
              "A welder joins two metal sheets but the joint is weak and cracks. Suggest two possible mistakes and how to fix them.",
              text(
                "the metal may not have been cleaned before welding or the heat/weld was wrong — clean surfaces and use correct technique and settings",
                "dirty surfaces or wrong weld technique/settings",
              ),
              "Dirty surfaces or wrong weld technique",
              [
                "Diagnose welding defects.",
                "Give causes and fixes.",
              ],
            ),
            q1(
              "pts6b-mp-18",
              "advanced",
              "Compare making plastic buckets by injection moulding with making them by joining sheet metal. State one advantage of each.",
              text(
                "injection moulding makes many identical buckets fast and cheaply; sheet metal joining is flexible for different designs and repairs",
                "moulding is fast for identical products; sheet metal is flexible",
              ),
              "Moulding is fast for identical products; sheet metal is flexible",
              [
                "Give one correct advantage each.",
                "Compare processes fairly.",
              ],
            ),
            q1(
              "pts6b-mp-19",
              "advanced",
              "Why is safety equipment (goggles, gloves, apron) considered part of the manufacturing process rather than optional?",
              text(
                "processes involve sharp tools, heat and chemicals; protection prevents injury and keeps workers able to work safely and consistently",
                "it prevents injury from tools, heat and chemicals",
              ),
              "It prevents injury from tools, heat and chemicals",
              [
                "Link safety gear to process hazards.",
                "Justify safety equipment.",
              ],
            ),
            q1(
              "pts6b-mp-20",
              "advanced",
              "Design a simple quality checklist for a carpenter making door frames: list four things to check before delivery.",
              text(
                "correct size and square shape, joints tight and strong, smooth sanded surface, clean even finish — plus no cracks or splits",
                "size, joints, finish, no defects",
              ),
              "Four correct quality checks for door frames",
              [
                "List four relevant checks.",
                "Apply QC to a product.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "technology-careers",
          title: "Technology careers",
          summary:
            "Identify technology careers, the skills they need and the training paths available to students.",
          lesson: {
            objectives: [
              "Name common technology careers",
              "Describe the work and tools of each career",
              "Explain skills needed and training routes",
            ],
            explanation: [
              "Technology careers are jobs that use technical skills to design, make, install, maintain or repair things. They are vital to Kenya's economy — every building, machine, vehicle and appliance depends on skilled workers.",
              "Common careers include the electrician (installs and repairs wiring and appliances), carpenter or joiner (builds and repairs wooden structures and furniture), welder or metal fabricator (joins metal using heat), plumber (installs and repairs water pipes and fittings), technician (maintains and repairs machines and equipment), mechanic (repairs vehicles and engines), and drafter or designer (draws plans and designs).",
              "Each career needs a mix of knowledge and practical skill: an electrician must understand circuits and safety; a welder needs steady hands and knowledge of metals; a technician needs to diagnose faults with tools like multimeters and spanners. All need patience, attention to detail and a commitment to safety.",
              "Students can train through TVET colleges and institutes offering courses in electrical installation, carpentry, plumbing, welding, motor vehicle technology and engineering. Apprenticeships under experienced workers also teach skills. With good grades in science and mathematics plus practical ability, students can reach these careers — and many start small businesses in Jua Kali workshops.",
            ],
            keyFacts: [
              {
                title: "Technology careers",
                statement:
                  "Jobs using technical skills to make, install, maintain or repair things.",
              },
              {
                title: "Examples",
                statement:
                  "Electrician, carpenter, welder, plumber, technician, mechanic, drafter.",
              },
              {
                title: "Skills needed",
                statement:
                  "Technical knowledge, practical skill, safety awareness, patience.",
              },
              {
                title: "Training routes",
                statement:
                  "TVET colleges, apprenticeships and on-the-job training.",
              },
            ],
            workedExample: {
              problem:
                "A student enjoys fixing bicycles and wants a related career. Suggest two career paths and the training needed.",
              steps: [
                "Motor vehicle or motorcycle technician fits — trains at a TVET college or apprenticeships.",
                "Alternatively, a mechanic or self-employment in bicycle repair.",
              ],
              answer: "Motorcycle technician via TVET college or apprenticeship",
            },
            commonMistakes: [
              "Thinking technology careers are only for people who are 'good at maths' — practical skill matters most",
              "Believing you need university for all technical jobs — TVET colleges train these trades",
              "Ignoring safety skills which every trade requires",
            ],
            realLifeLink:
              "TVET colleges across Kenya train electricians, welders, plumbers and technicians, and many graduates run their own Jua Kali workshops.",
            diagrams: [careerTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Technology career",
              statement:
                "A job that uses technical skills to design, make, install, maintain or repair products.",
            },
            {
              kind: "principle",
              title: "Skills plus knowledge",
              statement:
                "Careers need both theoretical understanding and hands-on practical skill.",
            },
            {
              kind: "principle",
              title: "Multiple routes",
              statement:
                "TVET colleges, apprenticeships and work experience all lead to these careers.",
            },
          ],
          questions: [
            q1(
              "pts6b-tc-01",
              "foundation",
              "A technology career is —",
              mcq(
                ["any office job",
                  "a job using technical skills to make, install, maintain or repair things",
                  "only teaching",
                  "only farming"],
                1,
              ),
              "a job using technical skills to make, install, maintain or repair things",
              [
                "Technology careers use practical technical skills.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts6b-tc-02",
              "foundation",
              "An electrician's main job is to —",
              mcq(
                ["repair cars",
                  "install and repair wiring and electrical appliances",
                  "grow crops",
                  "teach mathematics"],
                1,
              ),
              "install and repair wiring and electrical appliances",
              [
                "Electricians work on electrical systems.",
                "Match career to work.",
              ],
              careerTable,
            ),
            q1(
              "pts6b-tc-03",
              "foundation",
              "A welder joins metal using —",
              mcq(["glue only", "heat", "water", "wind"], 1),
              "heat",
              [
                "Welding melts metal edges to fuse them.",
                "Recall the process.",
              ],
            ),
            q1(
              "pts6b-tc-04",
              "foundation",
              "A plumber works mainly with —",
              mcq(["electrical wires", "water pipes and fittings", "wooden furniture", "farm tools"], 1),
              "water pipes and fittings",
              [
                "Plumbers install and repair water systems.",
                "Match career to work.",
              ],
            ),
            q1(
              "pts6b-tc-05",
              "foundation",
              "A drafter or designer produces —",
              mcq(["finished buildings", "drawings and plans", "raw materials", "food"], 1),
              "drawings and plans",
              [
                "Drafters make the plans others build from.",
                "Recall the output.",
              ],
            ),
            q1(
              "pts6b-tc-06",
              "foundation",
              "Which tool would a technician most likely use to test an electrical fault?",
              mcq(["A hoe", "A multimeter", "A cooking spoon", "A pencil"], 1),
              "A multimeter",
              [
                "Multimeters measure voltage, current and continuity.",
                "Match tool to career.",
              ],
            ),
            q1(
              "pts6b-tc-07",
              "foundation",
              "TVET colleges in Kenya train students in —",
              mcq(
                ["only medicine",
                  "technical trades like carpentry, welding and electrical work",
                  "only law",
                  "only sports"],
                1,
              ),
              "technical trades like carpentry, welding and electrical work",
              [
                "TVET = technical and vocational education and training.",
                "Recall the training route.",
              ],
            ),
            q1(
              "pts6b-tc-08",
              "foundation",
              "An apprenticeship is —",
              mcq(
                ["a university degree",
                  "learning a trade by working under an experienced person",
                  "a type of exam",
                  "a holiday job only"],
                1,
              ),
              "learning a trade by working under an experienced person",
              [
                "Apprentices learn on the job with a master.",
                "Recall the term.",
              ],
            ),
            q1(
              "pts6b-tc-09",
              "standard",
              "Match these careers to their main tools: carpenter and electrician.",
              text(
                "carpenter — saw, hammer, chisel; electrician — wire strippers, tester, insulating tape",
                "carpenter uses wood tools; electrician uses testing and wiring tools",
              ),
              "Carpenter — saw/hammer/chisel; electrician — testers/wiring tools",
              [
                "Match each career to typical tools.",
                "Apply career knowledge.",
              ],
            ),
            q1(
              "pts6b-tc-10",
              "standard",
              "Why is safety training important for every technology career?",
              text(
                "these jobs involve sharp tools, heat, electricity and heavy machines; safety knowledge prevents serious injury",
                "tools, heat and electricity can injure; safety prevents accidents",
              ),
              "Safety prevents injury from tools, heat and electricity",
              [
                "Link hazards to safety training.",
                "Explain its importance.",
              ],
            ),
            bq({
              key: "pts6b-tc-11",
              difficulty: "standard",
              prompt:
                "A student wants to become an electrician. List two things they should do now to prepare.",
              answer: text(
                "do well in science and mathematics, learn safety rules, and seek apprenticeship or TVET college training",
                "study science/maths and seek training or apprenticeship",
              ),
              finalAnswer: "Study science and maths, learn safety, seek training",
              steps: [
                [
                  "Give preparation steps",
                  "Science/maths, safety awareness, training or apprenticeship.",
                  "M1",
                ],
                [
                  "Steps are relevant to the career",
                  "Each supports becoming an electrician.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for two valid steps and 1 mark for relevance.",
              ],
            }),
            q1(
              "pts6b-tc-12",
              "standard",
              "Compare working as an employee in a company and running your own Jua Kali workshop. Give one advantage of each.",
              text(
                "employment gives steady income and training; self-employment gives independence and higher earning potential but needs capital and risk",
                "employment is steady; self-employment is independent but risky",
              ),
              "Employment is steady; self-employment is independent but risky",
              [
                "Give one correct advantage for each path.",
                "Compare career options.",
              ],
            ),
            q1(
              "pts6b-tc-13",
              "standard",
              "Why do technology careers need both book knowledge and practical skill?",
              text(
                "book knowledge explains the theory — circuits, forces, materials — while practical skill is needed to actually do the work safely and correctly",
                "theory explains why; practice does the job",
              ),
              "Theory explains the work; practice performs it",
              [
                "Distinguish theory from practice.",
                "Explain dual requirement.",
              ],
            ),
            q1(
              "pts6b-tc-14",
              "standard",
              "A mechanic repairs engines. What is one daily safety practice they must follow?",
              text(
                "wear protective gear, keep the workspace clean and never touch hot parts without protection",
                "wear protection and avoid hot or moving parts",
              ),
              "Wear protective gear and avoid hot or moving parts",
              [
                "Give one correct workshop safety practice.",
                "Apply safety to a career.",
              ],
            ),
            q1(
              "pts6b-tc-15",
              "advanced",
              "A student is good with hands but weak in theory subjects. Suggest three technology careers that suit them and explain why.",
              text(
                "carpentry, welding or mechanics — these rely heavily on practical skill and can be learned through apprenticeship and TVET with less theory",
                "carpentry, welding, mechanics — practical trades",
              ),
              "Carpentry, welding or mechanics — practical trades",
              [
                "Match careers to the student's strength.",
                "Give three valid options.",
              ],
            ),
            q1(
              "pts6b-tc-16",
              "advanced",
              "Explain why a drafter must understand structures and manufacturing even though they mainly draw.",
              text(
                "their drawings guide makers; wrong or impossible designs waste money and can be dangerous, so they must know what can actually be built",
                "drawings must be buildable and safe; knowledge prevents errors",
              ),
              "Drawings must be buildable and safe; knowledge prevents errors",
              [
                "Link drafting to real construction.",
                "Reason about the knowledge needed.",
              ],
            ),
            q1(
              "pts6b-tc-17",
              "standard",
              "Which career would be most suitable for someone who enjoys solving puzzles and diagnosing why machines fail?",
              mcq(
                ["A farmer",
                  "A technician or mechanic",
                  "A journalist",
                  "A tailor"],
                1,
              ),
              "A technician or mechanic",
              [
                "Diagnosing faults is the technician's core skill.",
                "Match interest to career.",
              ],
            ),
            q1(
              "pts6b-tc-18",
              "advanced",
              "Plan a pathway for a Form 3 student who wants to become a welder: include education, training and first steps after qualifying.",
              text(
                "pass KCSE with science subjects, enrol in a TVET welding course or apprenticeship, then start in a workshop or open a small business",
                "KCSE science, TVET welding training, then workshop or business",
              ),
              "KCSE science, TVET welding training, then work or business",
              [
                "Lay out education, training and employment.",
                "Design a career pathway.",
              ],
            ),
            q1(
              "pts6b-tc-19",
              "standard",
              "Why are technology careers important to Kenya's economy?",
              text(
                "they build, maintain and repair infrastructure, machinery and services that every sector — homes, farms, industry — depends on",
                "they maintain the infrastructure and machines the economy needs",
              ),
              "They maintain the infrastructure and machines the economy needs",
              [
                "Connect careers to economic function.",
                "Explain their importance.",
              ],
            ),
            q1(
              "pts6b-tc-20",
              "advanced",
              "A young woman wants to enter a 'male-dominated' trade like welding. Argue why she should pursue it, citing skills rather than gender.",
              text(
                "welding depends on skill, safety awareness and practice — anyone who trains properly can succeed; employers need skilled welders regardless of gender",
                "skill and training matter, not gender",
              ),
              "Skill and training matter, not gender",
              [
                "Base the argument on merit and need.",
                "Address the concern fairly.",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
