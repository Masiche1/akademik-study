import {
  bq,
  flow,
  makeConcept,
  mcq,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 4 Pre-Technical Studies (Upper Primary) — second expansion
 * strand. Covers energy sources (renewable and non-renewable), simple
 * machines (levers, pulleys, inclined planes, wheels and axles) and
 * workshop safety. Avoids topics already covered in expand_a.ts
 * (measuring, drawing instruments, building materials, simple
 * structures). Question keys are prefixed "pts4b-" to stay globally
 * unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const energyTable = table(
  ["Energy source", "Type", "Example of use"],
  [
    ["Sun (solar)", "Renewable", "Solar panels, drying food, water heaters"],
    ["Wind", "Renewable", "Windmills, wind turbines for electricity"],
    ["Water (hydro)", "Renewable", "Hydroelectric power stations like Masinga"],
    ["Wood and charcoal", "Non-renewable (biomass)", "Cooking and heating"],
    ["Diesel and petrol", "Non-renewable (fossil)", "Generators and vehicles"],
  ],
  "Renewable and non-renewable energy sources",
);

const homeEnergyTable = table(
  ["Job", "Energy source often used", "Why it is chosen"],
  [
    ["Cooking", "Charcoal, firewood, LPG, biogas or electricity", "Gives heat to cook food"],
    ["Lighting", "Electricity, solar lamps or candles", "Provides light after dark"],
    ["Refrigerating food", "Electricity or gas", "Keeps food fresh for longer"],
    ["Charging phones", "Electricity or solar chargers", "Stores energy for later use"],
  ],
  "Energy we use at home and why",
);

const machineTable = table(
  ["Simple machine", "What it does", "Example"],
  [
    ["Lever", "Lifts or moves loads with a bar that turns on a point", "Crowbar, seesaw, bottle opener"],
    ["Pulley", "Lifts loads using a wheel and rope", "Well pulley, flagpole hoist"],
    ["Inclined plane", "Makes lifting easier by spreading it over a longer distance", "Ramp, staircase"],
    ["Wheel and axle", "Rolls or turns loads easily", "Wheelbarrow, steering wheel"],
    ["Screw", "Turns a force into a strong hold", "Screws, jar lids, taps"],
  ],
  "Simple machines and examples",
);

const safetyFlow = flow(
  "Steps for working safely in a workshop",
  [
    ["Ask permission", "Use tools only when a teacher or adult allows it."],
    ["Wear protection", "Put on goggles, gloves and closed shoes where needed."],
    ["Use tools correctly", "Hold and move tools the way they are meant to be used."],
    ["Tidy up", "Clean tools, switch off machines and put everything away."],
  ],
  { caption: "Safe habits prevent injuries in the workshop." },
);

const safetyTable = table(
  ["Hazard", "Risk", "Safe action"],
  [
    ["Sharp tools", "Cuts to fingers and hands", "Hold blades away from the body, cut slowly"],
    ["Power tools", "Electric shock and cuts", "Keep hands dry, use with an adult"],
    ["Hot surfaces and glue", "Burns", "Wait for things to cool, use glue carefully"],
    ["Sawdust and dust", "Breathing problems and eye irritation", "Wear goggles and a mask"],
  ],
  "Workshop hazards and how to stay safe",
);

/* ------------------------------------------------------------------ */
/* Strand: Energy, Machines and Workshop Safety                        */
/* ------------------------------------------------------------------ */

export const pts4ExpandB: StrandSeed = {
  slug: "energy-machines-workshop-safety",
  title: "Energy, Machines and Workshop Safety",
  subStrands: [
    {
      slug: "energy-sources",
      title: "Energy Sources",
      description:
        "Identify renewable and non-renewable energy sources and match everyday jobs to suitable energy sources in Kenyan homes and schools.",
      concepts: [
        makeConcept({
          slug: "renewable-and-non-renewable-energy",
          title: "Renewable and non-renewable energy",
          summary:
            "Distinguish energy sources that will run out, such as wood and fuel, from those that will not, such as sun, wind and water.",
          lesson: {
            objectives: [
              "Define energy and identify common energy sources",
              "Classify sources as renewable or non-renewable",
              "Give examples of renewable and non-renewable energy in Kenya",
            ],
            explanation: [
              "Energy is the ability to do work. It makes things move, cook, light rooms, cool fridges and charge phones. We get energy from many sources: the sun, wind, water, wood, charcoal, diesel, petrol and electricity.",
              "Renewable energy comes from sources that nature replaces and will not run out. The sun shines every day, wind keeps blowing and rivers keep flowing. Solar panels, windmills and hydroelectric power stations use these sources. Solar lamps are common in Kenyan homes that have no grid electricity.",
              "Non-renewable energy comes from sources that take millions of years to form and can run out. Coal, oil and natural gas are fossil fuels. Wood, charcoal and biomass fuels are also limited because trees grow slowly. Kenya's Masinga Dam on the Tana River generates hydroelectric power, a clean renewable source.",
              "It is wise to use renewable energy where we can because non-renewable sources are limited and burning fuels like charcoal and diesel produces smoke and gases that pollute the air and warm the climate.",
            ],
            keyFacts: [
              { title: "Energy", statement: "The ability to do work — to move, heat, light or power things." },
              { title: "Renewable energy", statement: "Energy from sources that do not run out, like sun, wind and water." },
              { title: "Non-renewable energy", statement: "Energy from limited sources, like wood, charcoal, oil and coal." },
              { title: "Solar energy", statement: "Energy from the sun, used in panels and solar lamps." },
              { title: "Hydropower", statement: "Electricity made from the energy of moving water." },
            ],
            workedExample: {
              problem:
                "A village uses a small windmill to pump water and also cooks with charcoal. Which source is renewable and which is non-renewable?",
              steps: [
                "Wind is renewable because it will not run out.",
                "Charcoal comes from wood, which is limited, so it is non-renewable.",
              ],
              answer: "Wind is renewable; charcoal is non-renewable",
            },
            commonMistakes: [
              "Thinking all natural sources are renewable — wood and charcoal are limited",
              "Confusing electricity (a form of energy) with its source",
              "Believing hydroelectric power will run out like fuel",
            ],
            realLifeLink:
              "Kenya uses solar panels and solar lanterns in many rural homes, while Masinga Dam provides hydroelectric power to towns.",
            diagrams: [energyTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Energy",
              statement: "The ability to do work — to move, heat, light or power things.",
            },
            {
              kind: "definition",
              title: "Renewable energy",
              statement: "Energy from sources that are replaced naturally and will not run out.",
            },
            {
              kind: "definition",
              title: "Non-renewable energy",
              statement: "Energy from limited sources such as fossil fuels and biomass that can run out.",
            },
            {
              kind: "principle",
              title: "Prefer clean sources",
              statement: "Where possible, use renewable energy because it is clean and will not run out.",
            },
          ],
          questions: [
            q1(
              "pts4b-renew-01",
              "foundation",
              "What is energy?",
              mcq(
                [
                  "The ability to do work",
                  "A type of food",
                  "A building material",
                  "A drawing tool",
                ],
                0,
              ),
              "The ability to do work",
              ["Energy lets things move, heat, light or power up.", "Recall the definition of energy."],
            ),
            q1(
              "pts4b-renew-02",
              "foundation",
              "Which of these is a renewable energy source?",
              mcq(
                ["Diesel", "Sunlight", "Coal", "Charcoal"],
                1,
              ),
              "Sunlight",
              ["The sun will shine for billions of years, so it is renewable.", "Identify the renewable source."],
            ),
            q1(
              "pts4b-renew-03",
              "foundation",
              "Which of these is a non-renewable energy source?",
              mcq(
                ["Wind", "Water in a river", "Charcoal", "Sunlight"],
                2,
              ),
              "Charcoal",
              ["Charcoal comes from trees and can run out, so it is non-renewable.", "Identify the non-renewable source."],
            ),
            q1(
              "pts4b-renew-04",
              "foundation",
              "Solar panels make electricity from",
              mcq(
                ["The wind", "The sun", "Burning wood", "Moving water"],
                1,
              ),
              "The sun",
              ["Solar means 'from the sun'.", "Recall what solar panels use."],
            ),
            q1(
              "pts4b-renew-05",
              "foundation",
              "Hydroelectric power is made using the energy of",
              mcq(
                ["Sunlight", "Moving water", "Burning coal", "The wind"],
                1,
              ),
              "Moving water",
              ["Hydro means 'water'.", "Recall the source of hydroelectric power."],
            ),
            q1(
              "pts4b-renew-06",
              "foundation",
              "A windmill uses which energy source?",
              mcq(
                ["Water", "Sun", "Wind", "Diesel"],
                2,
              ),
              "Wind",
              ["Windmills are turned by moving air.", "Match the machine to its energy source."],
            ),
            q1(
              "pts4b-renew-07",
              "foundation",
              "Which energy source cannot run out?",
              mcq(
                ["Petrol", "Natural gas", "Solar energy", "Charcoal"],
                2,
              ),
              "Solar energy",
              ["Solar energy is renewable.", "Choose the renewable source."],
            ),
            q1(
              "pts4b-renew-08",
              "foundation",
              "Fossil fuels such as coal, oil and natural gas are",
              mcq(
                ["Renewable", "Non-renewable", "Free", "Made from sunlight"],
                1,
              ),
              "Non-renewable",
              ["Fossil fuels took millions of years to form and can run out.", "Classify fossil fuels."],
            ),
            q1(
              "pts4b-renew-09",
              "foundation",
              "In Kenya, Masinga Dam produces electricity using",
              mcq(
                ["Wind", "The sun", "Water from the Tana River", "Coal"],
                2,
              ),
              "Water from the Tana River",
              ["Masinga is a hydroelectric power station.", "Recall the Kenyan example."],
            ),
            q1(
              "pts4b-renew-10",
              "foundation",
              "A solar lantern in a rural home gets its energy from",
              mcq(
                ["The sun", "A battery of petrol", "Burning charcoal", "The wind"],
                0,
              ),
              "The sun",
              ["Solar lanterns store sunlight as energy.", "Identify the energy source."],
            ),
            q1(
              "pts4b-renew-11",
              "standard",
              "Classify each source as renewable or non-renewable: wood, wind, diesel, river water.",
              text([
                "renewable: wind, river water; non-renewable: wood, diesel",
                "wind and river water are renewable; wood and diesel are not",
              ]),
              "Renewable: wind and river water; non-renewable: wood and diesel",
              ["Check each source: does nature replace it quickly?", "Classify all four."],
            ),
            q1(
              "pts4b-renew-12",
              "standard",
              "Why is it important to use renewable energy sources?",
              mcq(
                [
                  "They are always more expensive",
                  "They will not run out and cause less pollution",
                  "They need no machines at all",
                  "They only work at night",
                ],
                1,
              ),
              "They will not run out and cause less pollution",
              ["Renewables are sustainable and cleaner.", "Explain the advantage."],
            ),
            q1(
              "pts4b-renew-13",
              "standard",
              "Which group contains only renewable energy sources?",
              mcq(
                [
                  "Coal, oil, natural gas",
                  "Sun, wind and water",
                  "Charcoal, wood, diesel",
                  "Petrol, kerosene, firewood",
                ],
                1,
              ),
              "Sun, wind and water",
              ["Sun, wind and water are all renewable.", "Check each group."],
            ),
            q1(
              "pts4b-renew-14",
              "advanced",
              "Biomass fuels such as wood and charcoal are called non-renewable because",
              mcq(
                [
                  "They are made by animals",
                  "Trees take a long time to grow back after being cut",
                  "They are always wet",
                  "They cannot be burned",
                ],
                1,
              ),
              "Trees take a long time to grow back after being cut",
              ["If trees are cut faster than they grow, the fuel runs out.", "Reason about renewability."],
            ),
            q1(
              "pts4b-renew-15",
              "standard",
              "A generator in a shopping centre runs on diesel. What kind of energy source is diesel?",
              mcq(
                ["Renewable", "Non-renewable fossil fuel", "Solar energy", "Hydroelectric"],
                1,
              ),
              "Non-renewable fossil fuel",
              ["Diesel is refined from crude oil, a fossil fuel.", "Classify diesel."],
            ),
            bq({
              key: "pts4b-renew-16",
              difficulty: "standard",
              prompt:
                "Study the table. Which energy source is used by a windmill?",
              diagram: table(
                ["Energy source", "Used by"],
                [
                  ["Sunlight", "Solar panel"],
                  ["?", "Windmill"],
                  ["Moving water", "Turbine"],
                ],
              ),
              answer: mcq(
                ["Diesel", "Wind", "Coal", "Charcoal"],
                1,
              ),
              finalAnswer: "Wind",
              steps: [
                ["A windmill is turned by moving air", "Match source to machine.", "B1"],
              ],
            }),
            q1(
              "pts4b-renew-17",
              "standard",
              "What is a hydroelectric power station?",
              mcq(
                [
                  "A station that burns coal to make power",
                  "A station that makes electricity from the energy of falling or moving water",
                  "A station that uses wind only",
                  "A place where petrol is sold",
                ],
                1,
              ),
              "A station that makes electricity from the energy of falling or moving water",
              ["Hydro means water; electric means electricity.", "Recall the definition."],
            ),
            q1(
              "pts4b-renew-18",
              "standard",
              "Which is an advantage of solar energy over charcoal for cooking?",
              mcq(
                [
                  "It burns faster",
                  "It produces no smoke or ash and will not run out",
                  "It needs no sunlight",
                  "It is always free to set up",
                ],
                1,
              ),
              "It produces no smoke or ash and will not run out",
              ["Solar cooking uses sunlight; it is clean and renewable.", "Compare the two sources."],
            ),
            bq({
              key: "pts4b-renew-19",
              difficulty: "standard",
              prompt:
                "Name two renewable and two non-renewable energy sources used in Kenya.",
              answer: {
                type: "text",
                accepted: [
                  "renewable: solar, wind, hydro; non-renewable: charcoal, wood, diesel",
                ],
              },
              finalAnswer: "Any two renewable (sun, wind, water) and two non-renewable (charcoal, diesel, wood)",
              steps: [
                ["Name two renewable sources", "E.g. solar and hydroelectric.", "B1"],
                ["Name two non-renewable sources", "E.g. charcoal and diesel.", "B1"],
              ],
              notes: ["Accept any two from each group."],
            }),
            q1(
              "pts4b-renew-20",
              "standard",
              "Burning charcoal and diesel produces gases that",
              mcq(
                [
                  "Make the air cleaner",
                  "Pollute the air and can harm our health and climate",
                  "Create more sunlight",
                  "Help plants grow faster",
                ],
                1,
              ),
              "Pollute the air and can harm our health and climate",
              ["Smoke and fumes from burning fuels are pollutants.", "Recall the effect of burning fuels."],
            ),
            q1(
              "pts4b-renew-21",
              "advanced",
              "A school wants to light classrooms after dark without buying fuel. Which renewable source is most practical?",
              mcq(
                ["Diesel generator", "Solar lamps or panels", "Charcoal stove", "Kerosene lamp"],
                1,
              ),
              "Solar lamps or panels",
              ["Solar lamps store sunlight and need no fuel.", "Choose the renewable option."],
            ),
            bq({
              key: "pts4b-renew-22",
              difficulty: "standard",
              prompt:
                "Explain the difference between renewable and non-renewable energy in your own words.",
              answer: {
                type: "text",
                accepted: [
                  "renewable sources like sun and wind will not run out; non-renewable like charcoal and diesel can run out",
                  "renewable energy is replaced naturally; non-renewable is limited and can finish",
                ],
              },
              finalAnswer:
                "Renewable energy will not run out; non-renewable energy is limited and can run out",
              steps: [
                ["Define renewable", "Sources that do not run out, like sun, wind, water.", "M1"],
                ["Define non-renewable", "Limited sources like charcoal, diesel, coal.", "A1"],
              ],
            }),
            q1(
              "pts4b-renew-23",
              "advanced",
              "A family currently cooks with firewood every day. Suggest two renewable alternatives and explain one benefit of switching.",
              text([
                "solar cookers or biogas and LPG is cleaner; benefit: less smoke, trees saved",
                "solar cooker or biogas; cleaner air and less deforestation",
              ]),
              "e.g. Solar cooker or biogas — cleaner, less smoke, saves trees",
              [
                "Name two renewable options and one correct benefit.",
                "Compare with firewood.",
              ],
            ),
            bq({
              key: "pts4b-renew-24",
              difficulty: "advanced",
              prompt:
                "Compare the use of wood fuel and biogas for cooking in a Kenyan home. Which is better and why?",
              answer: {
                type: "text",
                accepted: [
                  "biogas is better because it is cleaner, renewable and produced from animal and plant waste; wood causes smoke and deforestation",
                  "biogas — renewable, clean, no smoke; wood pollutes and uses trees",
                ],
              },
              finalAnswer:
                "Biogas is better — it is renewable and clean, while wood causes smoke and uses up trees",
              steps: [
                ["Compare the sources", "Wood is limited and smoky; biogas is renewable.", "M1"],
                ["Conclude with a reason", "Biogas is cleaner and sustainable.", "A1"],
              ],
              notes: ["Accept LPG or solar cooking if justified as cleaner alternatives."],
            }),
            bq({
              key: "pts4b-renew-25",
              difficulty: "advanced",
              prompt:
                "If Kenya wants more electricity without polluting the air, which two energy sources should it expand and why?",
              answer: {
                type: "text",
                accepted: [
                  "solar and wind (or hydro) — renewable, abundant and clean",
                  "solar energy and hydropower — clean and will not run out",
                ],
              },
              finalAnswer: "e.g. Solar and wind/hydro — renewable, abundant and clean",
              steps: [
                ["Name two clean renewable sources", "Solar, wind, hydro.", "M1"],
                ["Give the reason", "They are renewable, abundant and non-polluting.", "A1"],
              ],
              notes: ["Accept any two renewable sources with correct reasoning."],
            }),
          ],
        }),
        makeConcept({
          slug: "energy-we-use-every-day",
          title: "Energy we use every day",
          summary:
            "Match everyday jobs — cooking, lighting, refrigerating and charging — to suitable energy sources in homes and schools.",
          lesson: {
            objectives: [
              "List everyday uses of energy at home and school",
              "Match jobs to suitable energy sources",
              "Explain why different jobs need different sources",
            ],
            explanation: [
              "Energy is used all day long. We cook food, light rooms, watch television, charge phones and keep food fresh in a fridge. Each job needs the right kind of energy: cooking needs heat, lighting needs light energy, and a fridge needs energy to run a compressor.",
              "Cooking uses heat energy. In many Kenyan homes this comes from charcoal, firewood, LPG gas, biogas or electricity. Solar cookers use the sun's heat. Lighting uses electricity, solar lamps or candles after dark. A refrigerator runs on electricity to keep food cold.",
              "Electricity is special because one source can do many jobs — lighting, heating, cooling and powering machines. Many Kenyan homes now use solar panels or solar home systems because grid electricity may not reach their area.",
              "Choosing the right energy for each job matters. A candle gives light but cannot cook. A solar panel gives electricity but needs sunlight. Matching source to job makes work efficient and safe.",
            ],
            keyFacts: [
              { title: "Heat energy", statement: "Energy that makes things hot — used for cooking." },
              { title: "Electrical energy", statement: "Energy that powers lights, fridges, phones and machines." },
              { title: "Light energy", statement: "Energy that lets us see — from lamps, candles or the sun." },
              { title: "LPG", statement: "Liquefied petroleum gas used for cooking in many homes." },
              { title: "Solar home system", statement: "Panels and batteries that give electricity where there is no grid." },
            ],
            workedExample: {
              problem:
                "Aisha's family has a fridge, a phone charger and lights in their house. What energy source runs all three?",
              steps: [
                "Fridges, chargers and lights all run on electricity.",
                "This electricity may come from the grid or a solar home system.",
              ],
              answer: "Electricity (from the grid or solar panels)",
            },
            commonMistakes: [
              "Thinking one energy source suits every job",
              "Confusing light energy with electrical energy",
              "Forgetting that solar systems still need batteries to work at night",
            ],
            realLifeLink:
              "Solar home systems are spreading across rural Kenya, giving families light, phone charging and TV without grid electricity.",
            diagrams: [homeEnergyTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Forms of energy",
              statement: "Heat, light, electrical, sound and movement energy all do different jobs.",
            },
            {
              kind: "principle",
              title: "Match source to job",
              statement: "Cooking needs heat; lights need light energy; machines need electricity.",
            },
            {
              kind: "principle",
              title: "Electricity is versatile",
              statement: "Electrical energy can light, heat, cool and power many devices.",
            },
          ],
          questions: [
            q1(
              "pts4b-home-01",
              "foundation",
              "Which form of energy cooks food?",
              mcq(
                ["Sound energy", "Heat energy", "Light energy only", "Cold energy"],
                1,
              ),
              "Heat energy",
              ["Cooking needs heat.", "Identify the energy form."],
            ),
            q1(
              "pts4b-home-02",
              "foundation",
              "What powers most electric lights in a house?",
              mcq(
                ["Charcoal", "Electricity", "Wind", "Water"],
                1,
              ),
              "Electricity",
              ["Lights run on electrical energy.", "Recall what powers lights."],
            ),
            q1(
              "pts4b-home-03",
              "foundation",
              "A refrigerator keeps food fresh by",
              mcq(
                ["Heating it", "Cooling it using electricity", "Drying it in the sun", "Freezing it solid"],
                1,
              ),
              "Cooling it using electricity",
              ["Fridges use electricity to keep food cold.", "Recall how a fridge works."],
            ),
            q1(
              "pts4b-home-04",
              "foundation",
              "LPG is used for",
              mcq(
                ["Lighting candles", "Cooking gas in many homes", "Charging phones", "Welding"],
                1,
              ),
              "Cooking gas in many homes",
              ["LPG is liquefied petroleum gas for cooking.", "Recall the use of LPG."],
            ),
            q1(
              "pts4b-home-05",
              "foundation",
              "A solar home system gives a family electricity using",
              mcq(
                ["Coal", "Panels that capture sunlight", "A diesel generator", "Kerosene"],
                1,
              ),
              "Panels that capture sunlight",
              ["Solar panels turn sunlight into electricity.", "Recall how solar systems work."],
            ),
            q1(
              "pts4b-home-06",
              "foundation",
              "Which job needs light energy after dark?",
              mcq(
                ["Reading a book", "Welding steel", "Pumping water uphill", "Grinding maize"],
                0,
              ),
              "Reading a book",
              ["Reading needs light to see.", "Match job to energy form."],
            ),
            q1(
              "pts4b-home-07",
              "foundation",
              "Biogas is produced from",
              mcq(
                ["Sunlight", "Animal and plant waste", "Coal", "Petrol"],
                1,
              ),
              "Animal and plant waste",
              ["Biogas digesters turn waste into cooking gas.", "Recall the source of biogas."],
            ),
            q1(
              "pts4b-home-08",
              "foundation",
              "Kerosene lamps give light by",
              mcq(
                ["Burning fuel", "Using sunlight", "Using batteries only", "Using water"],
                0,
              ),
              "Burning fuel",
              ["Kerosene lamps burn fuel to give light.", "Recall how they work."],
            ),
            q1(
              "pts4b-home-09",
              "foundation",
              "Electricity can be used to",
              mcq(
                ["Only light lamps", "Light, heat, cool and power machines", "Only cook food", "Make rain"],
                1,
              ),
              "Light, heat, cool and power machines",
              ["Electricity is versatile.", "Recall the uses of electricity."],
            ),
            q1(
              "pts4b-home-10",
              "foundation",
              "A phone charger needs which form of energy?",
              mcq(
                ["Heat only", "Electrical energy", "Sound energy", "Wind energy"],
                1,
              ),
              "Electrical energy",
              ["Chargers run on electricity.", "Identify the energy form."],
            ),
            q1(
              "pts4b-home-11",
              "standard",
              "Match the job to the best energy source: keeping food fresh in a fridge.",
              mcq(
                [
                  "Charcoal fire",
                  "Electricity or gas",
                  "Sunlight only",
                  "Wind",
                ],
                1,
              ),
              "Electricity or gas",
              ["Fridges need a steady power source that can cool.", "Match job to source."],
            ),
            q1(
              "pts4b-home-12",
              "standard",
              "Why is electricity called a versatile form of energy?",
              mcq(
                [
                  "Because it is always cheap",
                  "Because it can do many jobs — light, heat, cool and power machines",
                  "Because it comes only from the sun",
                  "Because it cannot be stored",
                ],
                1,
              ),
              "Because it can do many jobs — light, heat, cool and power machines",
              ["One source, many uses.", "Explain versatility."],
            ),
            q1(
              "pts4b-home-13",
              "advanced",
              "A family in a rural area has no grid electricity. Which two jobs can solar home systems still provide?",
              mcq(
                [
                  "Cooking ugali and welding",
                  "Lighting, phone charging and small appliances",
                  "Grinding maize and pumping water far uphill",
                  "Running a large fridge all day",
                ],
                1,
              ),
              "Lighting, phone charging and small appliances",
              ["Solar home systems suit lights and small devices.", "Reason about what solar can power."],
            ),
            q1(
              "pts4b-home-14",
              "standard",
              "Why do solar lamps need batteries?",
              mcq(
                [
                  "To make them heavier",
                  "To store sunlight energy for use at night",
                  "To charge them with petrol",
                  "To stop them getting wet",
                ],
                1,
              ),
              "To store sunlight energy for use at night",
              ["Batteries store energy until needed.", "Recall the role of batteries."],
            ),
            q1(
              "pts4b-home-15",
              "standard",
              "Which cooking method uses the sun's energy directly?",
              mcq(
                ["Charcoal stove", "Solar cooker", "Kerosene stove", "Gas cooker"],
                1,
              ),
              "Solar cooker",
              ["Solar cookers trap sunlight as heat.", "Identify the solar option."],
            ),
            q1(
              "pts4b-home-16",
              "standard",
              "What does a biogas digester do?",
              mcq(
                [
                  "Burns petrol to make gas",
                  "Turns animal and plant waste into cooking gas",
                  "Stores sunlight in batteries",
                  "Pumps water from rivers",
                ],
                1,
              ),
              "Turns animal and plant waste into cooking gas",
              ["Digesters produce biogas from waste.", "Recall the digester's job."],
            ),
            bq({
              key: "pts4b-home-17",
              difficulty: "standard",
              prompt:
                "Study the table. Which energy source runs a refrigerator?",
              diagram: table(
                ["Job", "Energy needed"],
                [
                  ["Cooking", "Heat"],
                  ["Lighting", "Light"],
                  ["Refrigerating", "?"],
                ],
              ),
              answer: mcq(
                ["Heat from a fire", "Electricity", "Wind", "Sunlight only"],
                1,
              ),
              finalAnswer: "Electricity",
              steps: [
                ["Fridges run on electrical energy", "Match job to energy.", "B1"],
              ],
            }),
            q1(
              "pts4b-home-18",
              "standard",
              "Which is an advantage of biogas over firewood for cooking?",
              mcq(
                [
                  "It produces thick smoke",
                  "It is cleaner, renewable and made from waste",
                  "It needs no waste at all",
                  "It burns only at night",
                ],
                1,
              ),
              "It is cleaner, renewable and made from waste",
              ["Biogas burns cleanly and uses waste.", "Compare the sources."],
            ),
            bq({
              key: "pts4b-home-19",
              difficulty: "standard",
              prompt:
                "Name two jobs at home and the energy source or form each one needs.",
              answer: {
                type: "text",
                accepted: [
                  "cooking needs heat (charcoal, gas or solar); lighting needs electricity or lamps; fridge needs electricity",
                ],
              },
              finalAnswer: "Any two jobs with correct energy forms",
              steps: [
                ["Name the first job and its energy", "E.g. cooking needs heat.", "B1"],
                ["Name the second job and its energy", "E.g. lighting needs electricity.", "B1"],
              ],
              notes: ["Accept any two correct job–energy pairs."],
            }),
            q1(
              "pts4b-home-20",
              "advanced",
              "Why should a fridge not be plugged into a weak solar system without a battery backup?",
              mcq(
                [
                  "Fridges need steady power; batteries keep them running at night",
                  "Fridges only work in daylight",
                  "Batteries make fridges heavier",
                  "Solar panels cannot power any appliances",
                ],
                0,
              ),
              "Fridges need steady power; batteries keep them running at night",
              ["Solar panels produce power only in daylight; batteries store it.", "Reason about solar systems."],
            ),
            q1(
              "pts4b-home-21",
              "standard",
              "Which is the best energy source for a school computer lab?",
              mcq(
                [
                  "A charcoal stove",
                  "Electricity from the grid or solar",
                  "A candle",
                  "A kerosene lamp",
                ],
                1,
              ),
              "Electricity from the grid or solar",
              ["Computers need electrical energy.", "Match source to job."],
            ),
            q1(
              "pts4b-home-22",
              "standard",
              "What form of energy does a moving bicycle have?",
              mcq(
                ["Heat energy", "Movement (kinetic) energy", "Light energy", "Sound energy only"],
                1,
              ),
              "Movement (kinetic) energy",
              ["Moving things have movement energy.", "Identify the energy form."],
            ),
            bq({
              key: "pts4b-home-23",
              difficulty: "advanced",
              prompt:
                "A family must choose one energy source for both cooking and lighting at home. Compare charcoal and solar power for this choice.",
              answer: {
                type: "text",
                accepted: [
                  "solar is better for lighting but cannot easily cook large meals; charcoal cooks well but gives smoke; ideal is solar for light and gas/biogas for cooking",
                  "charcoal cooks but is smoky and limited; solar lights cleanly but needs equipment",
                ],
              },
              finalAnswer:
                "e.g. Solar for clean lighting and gas or biogas for cooking is best",
              steps: [
                ["Compare charcoal", "Good for cooking heat, but smoky and non-renewable.", "M1"],
                ["Compare solar", "Clean lighting, renewable, but cooking needs special cookers.", "A1"],
              ],
              notes: ["Accept reasoned comparison with a sensible conclusion."],
            }),
            q1(
              "pts4b-home-24",
              "advanced",
              "Why do many Kenyan homes use a mix of energy sources (for example charcoal, LPG and solar) rather than just one?",
              mcq(
                [
                  "Because mixing is always cheaper",
                  "Because different jobs need different forms of energy and no single source does everything",
                  "Because solar panels cannot make electricity",
                  "Because laws require it",
                ],
                1,
              ),
              "Because different jobs need different forms of energy and no single source does everything",
              ["Cooking, lighting and appliances need different energies.", "Reason about mixed use."],
            ),
            bq({
              key: "pts4b-home-25",
              difficulty: "advanced",
              prompt:
                "Design an energy plan for a small rural school with no grid electricity. Name the jobs and the source for each.",
              answer: {
                type: "text",
                accepted: [
                  "solar panels for lights and computers with batteries; biogas or LPG for cooking; solar water heater for hot water",
                  "solar home system for lighting and charging; biogas or gas for cooking",
                ],
              },
              finalAnswer:
                "e.g. Solar with batteries for lights and computers, biogas or LPG for cooking",
              steps: [
                ["Plan for lighting and appliances", "Solar panels with batteries.", "M1"],
                ["Plan for cooking", "Biogas or LPG.", "A1"],
              ],
              notes: ["Accept any sensible mix of renewable and clean sources."],
            }),
          ],
        }),
      ],
    },
    {
      slug: "simple-machines",
      title: "Simple Machines",
      description:
        "Understand how levers, pulleys, inclined planes, wheels and axles make work easier, and identify them in everyday tools.",
      concepts: [
        makeConcept({
          slug: "levers-and-pulleys",
          title: "Levers and pulleys",
          summary:
            "Explain how levers and pulleys make lifting and moving loads easier, and identify them in tools such as crowbars, seesaws and well pulleys.",
          lesson: {
            objectives: [
              "Define a machine and a simple machine",
              "Explain how a lever makes work easier",
              "Explain how a pulley lifts loads",
              "Identify levers and pulleys in everyday tools",
            ],
            explanation: [
              "A machine is anything that helps us do work more easily. Simple machines are basic machines with few or no moving parts. They do not create energy — they only make the force we apply work better.",
              "A lever is a rigid bar that turns on a fixed point called a fulcrum. When you push one end of the bar, the other end lifts a heavy load. A crowbar lifts heavy stones, a seesaw balances two people, and a bottle opener lifts bottle tops. The longer the bar on your side of the fulcrum, the easier the lift.",
              "A pulley is a wheel with a groove that a rope runs over. Pulling down on one end of the rope lifts a load on the other end. The pulley at a village well lifts the bucket of water, and flagpoles use pulleys to raise flags. A fixed pulley changes the direction of the pull; a movable pulley also makes lifting easier.",
              "Both levers and pulleys trade distance or direction for easier force. With a lever you push a long distance to lift a short distance. With a pulley you pull a longer length of rope to lift a heavy load with less effort.",
            ],
            keyFacts: [
              { title: "Machine", statement: "Anything that helps us do work more easily." },
              { title: "Simple machine", statement: "A basic machine such as a lever or pulley." },
              { title: "Fulcrum", statement: "The fixed point on which a lever turns." },
              { title: "Lever", statement: "A bar that turns on a fulcrum to lift loads." },
              { title: "Pulley", statement: "A grooved wheel that lifts loads with a rope." },
            ],
            workedExample: {
              problem:
                "A student lifts a heavy rock with a crowbar. Why is the crowbar easier than lifting the rock by hand?",
              steps: [
                "The crowbar is a lever that turns on a fulcrum (a stone or the ground).",
                "The long bar lets a small push lift the heavy rock.",
              ],
              answer: "The crowbar is a lever that multiplies the student's force",
            },
            commonMistakes: [
              "Thinking simple machines create energy — they only make force work better",
              "Confusing a pulley with a wheel — a pulley has a groove for a rope",
              "Thinking the fulcrum is the load — it is the fixed turning point",
            ],
            realLifeLink:
              "Well pulleys lift water buckets in Kenyan villages, and seesaws and bottle openers are levers used every day.",
            diagrams: [machineTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Simple machine",
              statement: "A basic machine that makes work easier by changing the size or direction of a force.",
            },
            {
              kind: "definition",
              title: "Lever and fulcrum",
              statement: "A lever is a bar turning on a fixed point called the fulcrum.",
            },
            {
              kind: "definition",
              title: "Pulley",
              statement: "A grooved wheel that a rope runs over to lift loads.",
            },
            {
              kind: "principle",
              title: "Trade-off",
              statement: "Simple machines trade more distance or direction for less force.",
            },
          ],
          questions: [
            q1(
              "pts4b-lever-01",
              "foundation",
              "What is a machine?",
              mcq(
                [
                  "Something that creates energy",
                  "Anything that helps us do work more easily",
                  "Only a computer",
                  "A type of food",
                ],
                1,
              ),
              "Anything that helps us do work more easily",
              ["Machines make work easier but do not create energy.", "Recall the definition."],
            ),
            q1(
              "pts4b-lever-02",
              "foundation",
              "A lever is",
              mcq(
                [
                  "A rope over a wheel",
                  "A rigid bar that turns on a fixed point called a fulcrum",
                  "A sloping road",
                  "A kind of screw",
                ],
                1,
              ),
              "A rigid bar that turns on a fixed point called a fulcrum",
              ["Levers turn on a fulcrum.", "Recall the definition."],
            ),
            q1(
              "pts4b-lever-03",
              "foundation",
              "The fulcrum of a lever is",
              mcq(
                [
                  "The heavy load",
                  "The fixed point the lever turns on",
                  "The person pushing",
                  "The rope of a pulley",
                ],
                1,
              ),
              "The fixed point the lever turns on",
              ["The fulcrum is the pivot point.", "Recall the fulcrum's role."],
            ),
            q1(
              "pts4b-lever-04",
              "foundation",
              "Which of these is a lever?",
              mcq(
                ["A seesaw", "A pulley", "A ramp", "A screw"],
                0,
              ),
              "A seesaw",
              ["A seesaw is a bar turning on a fulcrum.", "Identify the lever."],
            ),
            q1(
              "pts4b-lever-05",
              "foundation",
              "A pulley is",
              mcq(
                [
                  "A sloping surface",
                  "A grooved wheel that a rope runs over",
                  "A bar on a pivot",
                  "A spiral thread",
                ],
                1,
              ),
              "A grooved wheel that a rope runs over",
              ["Pulleys have a groove for the rope.", "Recall the definition."],
            ),
            q1(
              "pts4b-lever-06",
              "foundation",
              "Which tool is used to lift heavy stones by turning on a fulcrum?",
              mcq(
                ["A bottle opener", "A crowbar", "A flagpole", "A wheelbarrow"],
                1,
              ),
              "A crowbar",
              ["A crowbar is a lever used to prise stones.", "Match tool to machine."],
            ),
            q1(
              "pts4b-lever-07",
              "foundation",
              "A well pulley is used to",
              mcq(
                [
                  "Grind maize",
                  "Lift the water bucket from the well",
                  "Measure depth",
                  "Pump air",
                ],
                1,
              ),
              "Lift the water bucket from the well",
              ["Pulleys lift loads with a rope.", "Recall the pulley's job."],
            ),
            q1(
              "pts4b-lever-08",
              "foundation",
              "Simple machines make work easier by",
              mcq(
                [
                  "Creating more energy",
                  "Changing the size or direction of the force we apply",
                  "Removing all weight",
                  "Making tools heavier",
                ],
                1,
              ),
              "Changing the size or direction of the force we apply",
              ["Machines help forces work better; they do not create energy.", "Recall the principle."],
            ),
            q1(
              "pts4b-lever-09",
              "foundation",
              "A bottle opener works like",
              mcq(
                ["A pulley", "A lever", "An inclined plane", "A wheel"],
                1,
              ),
              "A lever",
              ["Bottle openers turn on a fulcrum to lift caps.", "Identify the machine type."],
            ),
            q1(
              "pts4b-lever-10",
              "foundation",
              "When you pull down on a pulley rope, the load on the other end",
              mcq(
                ["Moves sideways", "Goes up", "Disappears", "Gets heavier"],
                1,
              ),
              "Goes up",
              ["The rope lifts the load as you pull.", "Predict the motion."],
            ),
            q1(
              "pts4b-lever-11",
              "standard",
              "Why does a longer crowbar make lifting a rock easier?",
              mcq(
                [
                  "Because it is heavier",
                  "Because a longer bar gives more turning power for the same push",
                  "Because it has a fulcrum in the middle always",
                  "Because rocks like long bars",
                ],
                1,
              ),
              "Because a longer bar gives more turning power for the same push",
              ["Longer lever arms multiply force.", "Reason about lever mechanics."],
            ),
            q1(
              "pts4b-lever-12",
              "standard",
              "A flag on a school flagpole is raised using",
              mcq(
                ["A seesaw", "A pulley system", "An inclined plane", "A screw"],
                1,
              ),
              "A pulley system",
              ["Flagpoles use pulleys and ropes to raise flags.", "Identify the machine."],
            ),
            q1(
              "pts4b-lever-13",
              "standard",
              "What is the difference between a fixed pulley and a movable pulley?",
              mcq(
                [
                  "A fixed pulley stays in one place; a movable pulley lifts with the load",
                  "There is no difference",
                  "A fixed pulley uses no rope",
                  "A movable pulley only works on flags",
                ],
                0,
              ),
              "A fixed pulley stays in one place; a movable pulley lifts with the load",
              ["Fixed pulleys change direction; movable ones also reduce effort.", "Compare the two types."],
            ),
            q1(
              "pts4b-lever-14",
              "standard",
              "Which of these is NOT a simple machine?",
              mcq(
                ["A lever", "A pulley", "A bicycle computer", "An inclined plane"],
                2,
              ),
              "A bicycle computer",
              ["Computers are complex devices, not simple machines.", "Eliminate the non-simple machine."],
            ),
            bq({
              key: "pts4b-lever-15",
              difficulty: "standard",
              prompt:
                "Study the table. Which simple machine lifts loads using a rope over a wheel?",
              diagram: table(
                ["Machine", "How it works"],
                [
                  ["Lever", "Bar turns on a fulcrum"],
                  ["?", "Rope runs over a grooved wheel"],
                  ["Inclined plane", "Sloping surface"],
                ],
              ),
              answer: mcq(
                ["Pulley", "Screw", "Wheel and axle", "Wedge"],
                0,
              ),
              finalAnswer: "Pulley",
              steps: [
                ["Match the description to the machine", "Rope over a wheel is a pulley.", "B1"],
              ],
            }),
            q1(
              "pts4b-lever-16",
              "standard",
              "A seesaw has two children of equal weight sitting at equal distances. What will happen?",
              mcq(
                ["One side will sink", "The seesaw will balance level", "Both will fall off", "The fulcrum will break"],
                1,
              ),
              "The seesaw will balance level",
              ["Equal weights at equal distances balance.", "Apply lever balance."],
            ),
            q1(
              "pts4b-lever-17",
              "standard",
              "Why do we use a pulley to raise a flag instead of climbing the pole each time?",
              mcq(
                [
                  "To make the flag heavier",
                  "To pull the flag up with less effort and from the ground",
                  "Because ropes are colourful",
                  "To make the pole shorter",
                ],
                1,
              ),
              "To pull the flag up with less effort and from the ground",
              ["Pulleys make lifting easier and safer.", "Reason about the pulley's advantage."],
            ),
            bq({
              key: "pts4b-lever-18",
              difficulty: "standard",
              prompt:
                "Name two everyday tools that are levers and state what each is used for.",
              answer: {
                type: "text",
                accepted: [
                  "crowbar lifts stones; seesaw balances loads; bottle opener lifts caps; wheelbarrow lifts loads",
                ],
              },
              finalAnswer: "Any two levers with correct uses",
              steps: [
                ["Name the first lever and its use", "E.g. crowbar lifts stones.", "B1"],
                ["Name the second lever and its use", "E.g. bottle opener lifts caps.", "B1"],
              ],
              notes: ["Accept crowbar, seesaw, bottle opener, wheelbarrow, scissors."],
            }),
            q1(
              "pts4b-lever-19",
              "advanced",
              "A pulley lets you pull DOWN on a rope to lift a load UP. What advantage does this give?",
              mcq(
                [
                  "You can use your body weight to help pull",
                  "The load becomes weightless",
                  "The rope becomes shorter",
                  "You need no force at all",
                ],
                0,
              ),
              "You can use your body weight to help pull",
              ["Pulling down uses your weight and is easier.", "Reason about direction change."],
            ),
            q1(
              "pts4b-lever-20",
              "standard",
              "Which simple machine would you use to lift a heavy sack of maize to a raised platform with least effort?",
              mcq(
                [
                  "A bottle opener",
                  "A pulley or lever system",
                  "A protractor",
                  "A measuring jug",
                ],
                1,
              ),
              "A pulley or lever system",
              ["Pulleys and levers lift heavy loads with less effort.", "Choose the machine."],
            ),
            bq({
              key: "pts4b-lever-21",
              difficulty: "standard",
              prompt:
                "Describe how a well pulley helps a person draw water from a deep well.",
              answer: {
                type: "text",
                accepted: [
                  "the rope runs over the pulley wheel; pulling the rope down lifts the bucket of water up",
                  "pulley changes the direction of the pull so you pull down to lift the bucket",
                ],
              },
              finalAnswer: "Pulling the rope down lifts the bucket up over the pulley",
              steps: [
                ["Describe the rope over the wheel", "Rope runs over the pulley.", "M1"],
                ["Explain the lifting", "Pulling down lifts the bucket up.", "A1"],
              ],
            }),
            q1(
              "pts4b-lever-22",
              "advanced",
              "Simple machines are said to 'make work easier'. This means they",
              mcq(
                [
                  "Reduce the amount of work done",
                  "Let a smaller force move a heavier load, though over a longer distance",
                  "Create energy from nothing",
                  "Remove the need for effort entirely",
                ],
                1,
              ),
              "Let a smaller force move a heavier load, though over a longer distance",
              ["Machines trade distance for force.", "Clarify what 'easier' means."],
            ),
            bq({
              key: "pts4b-lever-23",
              difficulty: "advanced",
              prompt:
                "Compare a lever and a pulley. What job does each do better?",
              answer: {
                type: "text",
                accepted: [
                  "a lever lifts or pries loads turning on a fulcrum; a pulley lifts loads vertically using a rope over a wheel",
                  "lever for prying and balancing; pulley for lifting with a rope",
                ],
              },
              finalAnswer:
                "Levers pry and balance loads on a fulcrum; pulleys lift loads with a rope over a wheel",
              steps: [
                ["Describe the lever's job", "Turns on a fulcrum to lift or pry.", "M1"],
                ["Describe the pulley's job", "Lifts loads with a rope over a wheel.", "A1"],
              ],
            }),
            bq({
              key: "pts4b-lever-24",
              difficulty: "advanced",
              prompt:
                "You need to lift a heavy drum of water onto a raised platform. Explain how a pulley system would help and why pulling down is useful.",
              answer: {
                type: "text",
                accepted: [
                  "the pulley lifts the drum with a rope; pulling down uses your body weight so less muscle force is needed",
                  "pulley changes direction of pull; you pull down with your weight",
                ],
              },
              finalAnswer:
                "The pulley lifts the drum while pulling down lets you use body weight",
              steps: [
                ["Explain the pulley's role", "Lifts the load with less force.", "M1"],
                ["Explain pulling down", "Uses body weight for easier pull.", "A1"],
              ],
            }),
            bq({
              key: "pts4b-lever-25",
              difficulty: "advanced",
              prompt:
                "A seesaw has a heavy adult on one side and a light child on the other. How could the seesaw be made to balance? Explain using what you know about levers.",
              answer: {
                type: "text",
                accepted: [
                  "move the fulcrum closer to the adult or let the child sit farther from the fulcrum — the heavier load needs a shorter arm",
                  "adjust distances: heavier load needs shorter distance from fulcrum",
                ],
              },
              finalAnswer:
                "Move the fulcrum closer to the adult or move the child farther out to balance the torques",
              steps: [
                ["State the principle", "Heavier loads need shorter lever arms.", "M1"],
                ["Apply the solution", "Move fulcrum toward adult or child farther out.", "A1"],
              ],
              notes: ["Accept 'heavier side needs shorter arm' with a valid adjustment."],
            }),
          ],
        }),
        makeConcept({
          slug: "inclined-planes-wheels-screws",
          title: "Inclined planes, wheels and screws",
          summary:
            "Identify inclined planes, wheels and axles, and screws as simple machines and explain how they make work easier.",
          lesson: {
            objectives: [
              "Identify inclined planes and explain how ramps help",
              "Identify wheel and axle systems",
              "Explain how a screw works as an inclined plane wrapped around a rod",
            ],
            explanation: [
              "An inclined plane is a sloping surface. Lifting a heavy load straight up is hard, but pushing it up a gentle slope is much easier. The slope lets you push over a longer distance with less force. Stairs, ramps for wheelchairs, loading ramps for lorries and slides are all inclined planes.",
              "A wheel and axle is a wheel fixed to a rod (the axle) that turns together. Rolling is much easier than dragging or carrying because the wheel reduces friction. A wheelbarrow, bicycle, steering wheel and door knob are wheel and axle systems. Turning a small force on the wheel moves a larger load.",
              "A screw is an inclined plane wrapped around a rod. The spiral thread lets a turning force hold things together or lift loads. Screws hold wood together, jar lids seal jars, and taps let water flow. Turning a screw moves it forward slowly but with great holding power.",
              "All simple machines share one idea: they trade one kind of effort for another — more distance for less force, or turning for pushing — so the same job becomes easier.",
            ],
            keyFacts: [
              { title: "Inclined plane", statement: "A sloping surface that makes lifting easier." },
              { title: "Wheel and axle", statement: "A wheel fixed to a rod that turns together." },
              { title: "Screw", statement: "An inclined plane wrapped around a rod." },
              { title: "Friction", statement: "The force that resists sliding; wheels reduce it." },
              { title: "Ramp", statement: "An inclined plane used to load heavy things." },
            ],
            workedExample: {
              problem:
                "Why is it easier to push a heavy drum up a ramp than to lift it straight onto a truck?",
              steps: [
                "The ramp is an inclined plane.",
                "Pushing up the slope uses less force over a longer distance.",
              ],
              answer: "The ramp is an inclined plane that spreads the lifting over a longer distance",
            },
            commonMistakes: [
              "Thinking a ramp does the work for free — you still do the same work over more distance",
              "Confusing a wheel with a pulley — a pulley has a rope groove",
              "Forgetting that a screw is a wrapped inclined plane",
            ],
            realLifeLink:
              "Loading ramps at markets and bus stages, wheelbarrows on farms and screws in furniture are all simple machines at work in Kenya.",
            diagrams: [machineTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Inclined plane",
              statement: "A sloping surface that makes lifting easier by spreading it over distance.",
            },
            {
              kind: "definition",
              title: "Wheel and axle",
              statement: "A wheel fixed to a rod that turns together to roll or lift loads.",
            },
            {
              kind: "definition",
              title: "Screw",
              statement: "An inclined plane wrapped around a rod, used to hold or lift.",
            },
            {
              kind: "principle",
              title: "Trade distance for force",
              statement: "Simple machines trade longer distance or turning for less force.",
            },
          ],
          questions: [
            q1(
              "pts4b-plane-01",
              "foundation",
              "An inclined plane is",
              mcq(
                [
                  "A vertical wall",
                  "A sloping surface that makes lifting easier",
                  "A rope over a wheel",
                  "A bar on a pivot",
                ],
                1,
              ),
              "A sloping surface that makes lifting easier",
              ["Inclined planes are ramps and slopes.", "Recall the definition."],
            ),
            q1(
              "pts4b-plane-02",
              "foundation",
              "Which of these is an inclined plane?",
              mcq(
                ["A seesaw", "A staircase", "A pulley", "A screw"],
                1,
              ),
              "A staircase",
              ["Stairs are sloping surfaces like ramps.", "Identify the inclined plane."],
            ),
            q1(
              "pts4b-plane-03",
              "foundation",
              "A wheel and axle is",
              mcq(
                [
                  "A wheel with a rope groove",
                  "A wheel fixed to a rod that turns together",
                  "A sloping road",
                  "A spiral nail",
                ],
                1,
              ),
              "A wheel fixed to a rod that turns together",
              ["The wheel and axle turn together.", "Recall the definition."],
            ),
            q1(
              "pts4b-plane-04",
              "foundation",
              "Which of these uses a wheel and axle?",
              mcq(
                ["A well pulley", "A wheelbarrow", "A bottle opener", "A ramp"],
                1,
              ),
              "A wheelbarrow",
              ["A wheelbarrow's wheel turns on an axle.", "Identify the machine."],
            ),
            q1(
              "pts4b-plane-05",
              "foundation",
              "A screw is",
              mcq(
                [
                  "A straight nail",
                  "An inclined plane wrapped around a rod",
                  "A kind of wheel",
                  "A flat ramp",
                ],
                1,
              ),
              "An inclined plane wrapped around a rod",
              ["Screws are wrapped inclined planes.", "Recall the definition."],
            ),
            q1(
              "pts4b-plane-06",
              "foundation",
              "Why is it easier to push a load up a ramp than to lift it straight up?",
              mcq(
                [
                  "The ramp makes the load lighter",
                  "The ramp spreads the lifting over a longer distance with less force",
                  "The ramp removes all friction",
                  "The ramp creates energy",
                ],
                1,
              ),
              "The ramp spreads the lifting over a longer distance with less force",
              ["Inclined planes trade distance for force.", "Explain the advantage."],
            ),
            q1(
              "pts4b-plane-07",
              "foundation",
              "A wheelbarrow makes lifting easier mainly because",
              mcq(
                [
                  "It has a wheel that rolls instead of dragging",
                  "It is always empty",
                  "It uses a rope",
                  "It is made of wood",
                ],
                0,
              ),
              "It has a wheel that rolls instead of dragging",
              ["Wheels reduce friction by rolling.", "Recall the wheel's advantage."],
            ),
            q1(
              "pts4b-plane-08",
              "foundation",
              "Screws are used to",
              mcq(
                [
                  "Measure length",
                  "Hold things together or lift loads",
                  "Draw circles",
                  "Measure angles",
                ],
                1,
              ),
              "Hold things together or lift loads",
              ["Screws grip and join materials.", "Recall the screw's job."],
            ),
            q1(
              "pts4b-plane-09",
              "foundation",
              "Which is a simple machine?",
              mcq(
                ["A computer", "An inclined plane", "A battery", "A mirror"],
                1,
              ),
              "An inclined plane",
              ["Inclined planes are simple machines.", "Identify the machine."],
            ),
            q1(
              "pts4b-plane-10",
              "foundation",
              "A door knob works as",
              mcq(
                ["A lever", "A wheel and axle", "A pulley", "An inclined plane"],
                1,
              ),
              "A wheel and axle",
              ["The knob is a wheel turning on an axle.", "Identify the machine type."],
            ),
            q1(
              "pts4b-plane-11",
              "standard",
              "A loading ramp for a lorry is an example of",
              mcq(
                ["A pulley", "An inclined plane", "A lever", "A screw"],
                1,
              ),
              "An inclined plane",
              ["Ramps are inclined planes.", "Classify the ramp."],
            ),
            q1(
              "pts4b-plane-12",
              "standard",
              "Why does a bicycle move more easily than dragging a heavy box on the ground?",
              mcq(
                [
                  "The bicycle is lighter",
                  "Wheels roll and reduce friction compared with sliding",
                  "Bicycles have no wheels",
                  "Boxes are too heavy for roads",
                ],
                1,
              ),
              "Wheels roll and reduce friction compared with sliding",
              ["Rolling has less friction than sliding.", "Compare wheel vs sliding."],
            ),
            q1(
              "pts4b-plane-13",
              "standard",
              "How is a screw like an inclined plane?",
              mcq(
                [
                  "It is flat and wide",
                  "Its thread is an inclined plane wrapped around a rod",
                  "It uses a rope",
                  "It turns on a fulcrum",
                ],
                1,
              ),
              "Its thread is an inclined plane wrapped around a rod",
              ["The spiral thread is a wrapped slope.", "Explain the connection."],
            ),
            q1(
              "pts4b-plane-14",
              "advanced",
              "A gentle ramp is easier to push a load up than a steep ramp because",
              mcq(
                [
                  "It is shorter",
                  "It spreads the same lift over a longer distance",
                  "It is made of metal",
                  "It has no slope at all",
                ],
                1,
              ),
              "It spreads the same lift over a longer distance",
              ["Gentler slopes need less force.", "Reason about slope steepness."],
            ),
            q1(
              "pts4b-plane-15",
              "standard",
              "Which of these is NOT a simple machine?",
              mcq(
                ["A screw", "A wheelbarrow", "A television", "A staircase"],
                2,
              ),
              "A television",
              ["Televisions are complex electronic devices.", "Eliminate the non-machine."],
            ),
            bq({
              key: "pts4b-plane-16",
              difficulty: "standard",
              prompt:
                "Study the table. Which simple machine is a sloping surface used to move heavy loads?",
              diagram: table(
                ["Machine", "Description"],
                [
                  ["Lever", "Bar on a fulcrum"],
                  ["?", "Sloping surface"],
                  ["Pulley", "Rope over a wheel"],
                ],
              ),
              answer: mcq(
                ["Screw", "Inclined plane", "Wheel and axle", "Wedge"],
                1,
              ),
              finalAnswer: "Inclined plane",
              steps: [
                ["Match description to machine", "A sloping surface is an inclined plane.", "B1"],
              ],
            }),
            q1(
              "pts4b-plane-17",
              "standard",
              "What is friction?",
              mcq(
                [
                  "A type of fuel",
                  "The force that resists sliding between surfaces",
                  "A drawing instrument",
                  "A kind of energy",
                ],
                1,
              ),
              "The force that resists sliding between surfaces",
              ["Friction opposes sliding motion.", "Recall the definition."],
            ),
            q1(
              "pts4b-plane-18",
              "standard",
              "A jar lid is easy to open because its thread works like",
              mcq(
                ["A wheel", "A screw — an inclined plane that converts turning into grip",
                  "A pulley", "A lever"],
                1,
              ),
              "A screw — an inclined plane that converts turning into grip",
              ["Jar threads are screw threads.", "Identify the machine."],
            ),
            bq({
              key: "pts4b-plane-19",
              difficulty: "standard",
              prompt:
                "Name two examples of inclined planes and one example of a wheel and axle system.",
              answer: {
                type: "text",
                accepted: [
                  "ramp or stairs or slide; wheelbarrow or bicycle or door knob",
                ],
              },
              finalAnswer: "Any two inclined planes and one wheel and axle",
              steps: [
                ["Name two inclined planes", "Ramp, stairs, slide, loading ramp.", "B1"],
                ["Name one wheel and axle", "Wheelbarrow, bicycle, steering wheel, door knob.", "B1"],
              ],
              notes: ["Accept any correct examples."],
            }),
            q1(
              "pts4b-plane-20",
              "standard",
              "Why do builders use ramps instead of lifting heavy materials straight up?",
              mcq(
                [
                  "Ramps are more beautiful",
                  "Ramps are inclined planes that need less force",
                  "Ramps are shorter than lifting",
                  "Ramps need no workers",
                ],
                1,
              ),
              "Ramps are inclined planes that need less force",
              ["Inclined planes reduce the force needed.", "Reason about ramps."],
            ),
            q1(
              "pts4b-plane-21",
              "standard",
              "A steering wheel is large to make turning easier. It works as",
              mcq(
                ["A pulley", "A wheel and axle", "A lever", "An inclined plane"],
                1,
              ),
              "A wheel and axle",
              ["The steering wheel turns an axle.", "Identify the machine."],
            ),
            q1(
              "pts4b-plane-22",
              "advanced",
              "Which statement about simple machines is TRUE?",
              mcq(
                [
                  "They create energy out of nothing",
                  "They trade distance or turning for less force",
                  "They always make work slower",
                  "They can only lift objects straight up",
                ],
                1,
              ),
              "They trade distance or turning for less force",
              ["Simple machines trade effort types.", "Evaluate the statements."],
            ),
            bq({
              key: "pts4b-plane-23",
              difficulty: "advanced",
              prompt:
                "Compare an inclined plane and a wheel and axle. How does each make work easier?",
              answer: {
                type: "text",
                accepted: [
                  "inclined plane spreads lifting over a longer distance with less force; wheel and axle rolls to reduce friction",
                  "ramp trades distance for force; wheels reduce friction by rolling",
                ],
              },
              finalAnswer:
                "Inclined planes spread force over distance; wheels reduce friction by rolling",
              steps: [
                ["Explain the inclined plane", "More distance, less force.", "M1"],
                ["Explain the wheel and axle", "Rolling reduces friction.", "A1"],
              ],
            }),
            bq({
              key: "pts4b-plane-24",
              difficulty: "advanced",
              prompt:
                "A shopkeeper must move heavy sacks from a truck onto a raised platform. Design a solution using two simple machines and justify each.",
              answer: {
                type: "text",
                accepted: [
                  "use a ramp (inclined plane) to roll sacks up with less force; use a pulley or lever to lift sacks onto the platform",
                  "inclined plane for pushing up; pulley or lever for lifting",
                ],
              },
              finalAnswer:
                "e.g. A ramp (inclined plane) to push sacks up and a pulley to lift them",
              steps: [
                ["Choose and justify first machine", "Ramp/inclined plane for less force.", "M1"],
                ["Choose and justify second machine", "Pulley or lever for lifting.", "A1"],
              ],
              notes: ["Accept any two suitable machines with reasons."],
            }),
            bq({
              key: "pts4b-plane-25",
              difficulty: "advanced",
              prompt:
                "Explain why a screw holds wood together better than simply pushing a nail through. Use the idea of an inclined plane in your answer.",
              answer: {
                type: "text",
                accepted: [
                  "the screw's thread is an inclined plane; turning it drives the screw forward with great gripping force",
                  "screw thread converts turning into forward grip, holding parts tightly",
                ],
              },
              finalAnswer:
                "The screw's inclined thread converts turning into a strong gripping force",
              steps: [
                ["Identify the thread as an inclined plane", "Wrapped slope around a rod.", "M1"],
                ["Explain the gripping action", "Turning drives it in with strong hold.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "workshop-safety",
      title: "Workshop Safety",
      description:
        "Follow safety rules in workshops and homes, wear protective equipment, handle sharp tools carefully and deal with injuries.",
      concepts: [
        makeConcept({
          slug: "safe-workshop-practices",
          title: "Working safely in a workshop",
          summary:
            "Apply safety rules, wear protective equipment and handle tools correctly to prevent injuries in workshops and homes.",
          lesson: {
            objectives: [
              "List workshop safety rules",
              "Identify protective equipment and when to wear it",
              "Describe safe handling of sharp tools",
              "Know what to do if someone is injured",
            ],
            explanation: [
              "A workshop has tools and machines that can injure us, so safety rules must always be followed. First, work only when a teacher or adult gives permission and supervision. Never play with tools or run in the workshop.",
              "Protective equipment keeps us safe. Goggles protect eyes from flying particles and sawdust. Gloves protect hands from sharp edges and splinters. Closed shoes protect feet from dropped tools. Long hair should be tied back so it does not get caught in machines.",
              "Sharp tools like knives, saws and chisels must be handled carefully: cut away from the body, cut slowly, keep fingers clear of the blade, and pass tools to others handle-first, not blade-first. Power tools like drills should only be used with an adult and dry hands.",
              "If someone is injured, tell an adult immediately. For cuts, apply clean pressure to stop bleeding. For burns, cool the area with clean water. Never try to treat serious injuries yourself — get help from a teacher, parent or clinic.",
            ],
            keyFacts: [
              { title: "Permission", statement: "Always use tools only when an adult allows it." },
              { title: "Goggles", statement: "Eye protection against flying particles and dust." },
              { title: "Gloves", statement: "Hand protection from sharp edges and splinters." },
              { title: "Safe cutting", statement: "Cut away from the body and keep fingers clear." },
              { title: "First aid", statement: "Tell an adult at once if someone is hurt." },
            ],
            workedExample: {
              problem:
                "Juma is about to saw a piece of wood in the workshop. What should he do before starting?",
              steps: [
                "Ask the teacher for permission and check the saw is safe.",
                "Put on goggles and gloves, then saw slowly with fingers clear of the blade.",
              ],
              answer: "Get permission, wear goggles and gloves, and saw carefully away from the body",
            },
            commonMistakes: [
              "Running or playing in the workshop",
              "Passing sharp tools blade-first to others",
              "Using power tools with wet hands or without an adult",
              "Ignoring small cuts instead of telling an adult",
            ],
            realLifeLink:
              "Carpenters, welders and mechanics wear goggles, gloves and boots every day to protect themselves at work.",
            diagrams: [safetyFlow, safetyTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Permission first",
              statement: "Use tools and machines only with adult permission and supervision.",
            },
            {
              kind: "principle",
              title: "Protect yourself",
              statement: "Wear goggles, gloves and closed shoes when working with tools.",
            },
            {
              kind: "principle",
              title: "Handle sharp tools safely",
              statement: "Cut away from the body and pass tools handle-first.",
            },
            {
              kind: "principle",
              title: "Report injuries",
              statement: "Tell an adult immediately if someone is hurt.",
            },
          ],
          questions: [
            q1(
              "pts4b-safe-01",
              "foundation",
              "Before using tools in a workshop, you should always",
              mcq(
                [
                  "Ask permission from a teacher or adult",
                  "Start immediately",
                  "Invite friends to watch",
                  "Turn off the lights",
                ],
                0,
              ),
              "Ask permission from a teacher or adult",
              ["Permission and supervision come first.", "Recall the first safety rule."],
            ),
            q1(
              "pts4b-safe-02",
              "foundation",
              "Goggles in a workshop protect your",
              mcq(
                ["Hands", "Eyes", "Ears", "Feet"],
                1,
              ),
              "Eyes",
              ["Goggles shield eyes from particles.", "Identify what goggles protect."],
            ),
            q1(
              "pts4b-safe-03",
              "foundation",
              "Gloves protect your hands from",
              mcq(
                [
                  "Hot drinks only",
                  "Sharp edges, splinters and cuts",
                  "Noise",
                  "Sunshine",
                ],
                1,
              ),
              "Sharp edges, splinters and cuts",
              ["Gloves shield hands from sharp things.", "Recall the purpose of gloves."],
            ),
            q1(
              "pts4b-safe-04",
              "foundation",
              "When cutting with a knife or saw, you should cut",
              mcq(
                [
                  "Towards your body",
                  "Away from your body",
                  "In circles",
                  "As fast as possible",
                ],
                1,
              ),
              "Away from your body",
              ["Cutting away from the body prevents injury.", "Recall safe cutting."],
            ),
            q1(
              "pts4b-safe-05",
              "foundation",
              "Why should long hair be tied back in a workshop?",
              mcq(
                [
                  "To look smart only",
                  "So it does not get caught in machines",
                  "To keep it dry",
                  "So tools can see it",
                ],
                1,
              ),
              "So it does not get caught in machines",
              ["Loose hair is a machine hazard.", "Reason about hair safety."],
            ),
            q1(
              "pts4b-safe-06",
              "foundation",
              "Power tools like drills should be used",
              mcq(
                [
                  "By anyone at any time",
                  "Only with an adult and dry hands",
                  "With wet hands for grip",
                  "While running",
                ],
                1,
              ),
              "Only with an adult and dry hands",
              ["Power tools need supervision and dry hands.", "Recall power tool safety."],
            ),
            q1(
              "pts4b-safe-07",
              "foundation",
              "If someone cuts their finger in the workshop, you should",
              mcq(
                [
                  "Ignore it",
                  "Tell an adult immediately",
                  "Put soil on it",
                  "Continue working",
                ],
                1,
              ),
              "Tell an adult immediately",
              ["Adults give first aid for injuries.", "Recall the first aid rule."],
            ),
            q1(
              "pts4b-safe-08",
              "foundation",
              "Closed shoes in a workshop protect your",
              mcq(
                ["Head", "Feet", "Eyes", "Ears"],
                1,
              ),
              "Feet",
              ["Closed shoes protect feet from dropped tools.", "Identify the protection."],
            ),
            q1(
              "pts4b-safe-09",
              "foundation",
              "Running and playing in a workshop is",
              mcq(
                ["Encouraged", "Dangerous and not allowed", "Good exercise", "Required"],
                1,
              ),
              "Dangerous and not allowed",
              ["Workshops are for careful work, not play.", "Recall the rule."],
            ),
            q1(
              "pts4b-safe-10",
              "foundation",
              "You should pass a sharp tool to someone",
              mcq(
                [
                  "Blade-first",
                  "Handle-first",
                  "Over your head",
                  "While running",
                ],
                1,
              ),
              "Handle-first",
              ["Handle-first passing keeps the blade away from hands.", "Recall safe passing."],
            ),
            q1(
              "pts4b-safe-11",
              "advanced",
              "Why is it dangerous to use a power drill with wet hands?",
              mcq(
                [
                  "Water makes drills heavier",
                  "Water can cause electric shock",
                  "Wet hands grip better so it is unsafe",
                  "Drills do not work when wet",
                ],
                1,
              ),
              "Water can cause electric shock",
              ["Water conducts electricity; wet hands risk shock.", "Reason about electrical safety."],
            ),
            q1(
              "pts4b-safe-12",
              "standard",
              "What should you do with tools after finishing work in the workshop?",
              mcq(
                [
                  "Leave them on the bench",
                  "Clean them, switch off machines and put them away safely",
                  "Hide them under papers",
                  "Give them to friends",
                ],
                1,
              ),
              "Clean them, switch off machines and put them away safely",
              ["Tidy up protects tools and people.", "Recall the tidy-up step."],
            ),
            q1(
              "pts4b-safe-13",
              "standard",
              "Which pair of protective equipment protects eyes and hands respectively?",
              mcq(
                [
                  "Gloves and goggles",
                  "Goggles and gloves",
                  "Boots and helmet",
                  "Mask and apron",
                ],
                1,
              ),
              "Goggles and gloves",
              ["Goggles for eyes, gloves for hands.", "Match equipment to body part."],
            ),
            q1(
              "pts4b-safe-14",
              "standard",
              "A saw blade has a loose or cracked part. What should you do?",
              mcq(
                [
                  "Use it carefully anyway",
                  "Tell the teacher or adult and do not use it",
                  "Sharpen it yourself",
                  "Hide it",
                ],
                1,
              ),
              "Tell the teacher or adult and do not use it",
              ["Damaged tools are dangerous and need adult attention.", "Apply the damaged-tool rule."],
            ),
            q1(
              "pts4b-safe-15",
              "standard",
              "Why should you keep fingers clear of a saw blade while cutting?",
              mcq(
                [
                  "So the cut is straighter",
                  "To avoid serious cuts",
                  "To make the saw sharper",
                  "So the wood does not burn",
                ],
                1,
              ),
              "To avoid serious cuts",
              ["Fingers near blades cause injuries.", "Reason about blade safety."],
            ),
            q1(
              "pts4b-safe-16",
              "advanced",
              "Sawdust and dust in the workshop can harm your",
              mcq(
                ["Stomach", "Lungs and eyes", "Hair only", "Nails"],
                1,
              ),
              "Lungs and eyes",
              ["Dust irritates lungs and eyes; goggles and masks help.", "Identify the hazard."],
            ),
            bq({
              key: "pts4b-safe-17",
              difficulty: "standard",
              prompt:
                "Study the table. Which action keeps you safe when using a sharp tool?",
              diagram: table(
                ["Action", "Safe or unsafe?"],
                [
                  ["Cut away from the body", "?"],
                  ["Run with the tool", "Unsafe"],
                  ["Wear gloves", "Safe"],
                ],
              ),
              answer: mcq(
                ["Unsafe", "Safe", "Dangerous", "Not allowed"],
                1,
              ),
              finalAnswer: "Safe",
              steps: [
                ["Cutting away from the body is a safe practice", "Recall safe cutting rules.", "B1"],
              ],
            }),
            q1(
              "pts4b-safe-18",
              "standard",
              "Why should hot glue or heated surfaces be handled with care?",
              mcq(
                [
                  "They taste nice",
                  "They can cause serious burns",
                  "They make tools dirty",
                  "They smell bad only",
                ],
                1,
              ),
              "They can cause serious burns",
              ["Hot surfaces and glue burn skin.", "Recall the burn hazard."],
            ),
            bq({
              key: "pts4b-safe-19",
              difficulty: "standard",
              prompt:
                "State three safety rules for working in a workshop.",
              answer: {
                type: "text",
                accepted: [
                  "ask permission; wear goggles and gloves; handle sharp tools carefully; keep the area tidy",
                ],
              },
              finalAnswer: "Any three correct safety rules",
              steps: [
                ["Give one safety rule", "E.g. ask permission.", "B1"],
                ["Give a second rule", "E.g. wear goggles.", "B1"],
                ["Give a third rule", "E.g. cut away from the body.", "A1"],
              ],
              notes: ["Accept any three valid workshop safety rules."],
            }),
            q1(
              "pts4b-safe-20",
              "standard",
              "What is the safest way to hand a chisel to a friend?",
              mcq(
                [
                  "Blade-first with the point outward",
                  "Handle-first so the blade points away",
                  "Toss it to them",
                  "Point it at their face",
                ],
                1,
              ),
              "Handle-first so the blade points away",
              ["Handle-first keeps blades away from hands.", "Apply safe passing."],
            ),
            q1(
              "pts4b-safe-21",
              "standard",
              "A classmate gets a small cut while sawing. The best first action is to",
              mcq(
                [
                  "Put soil on the cut",
                  "Tell the teacher or adult right away",
                  "Keep sawing",
                  "Cover it with paper",
                ],
                1,
              ),
              "Tell the teacher or adult right away",
              ["Adults handle first aid for cuts.", "Recall the injury rule."],
            ),
            bq({
              key: "pts4b-safe-22",
              difficulty: "standard",
              prompt:
                "Explain why wearing goggles is important when a classmate is sawing wood.",
              answer: {
                type: "text",
                accepted: [
                  "sawing throws off sawdust and wood chips that can injure the eyes",
                  "goggles protect eyes from flying particles and dust",
                ],
              },
              finalAnswer: "Goggles protect the eyes from flying sawdust and wood chips",
              steps: [
                ["Identify the hazard", "Flying sawdust and chips.", "M1"],
                ["Link to goggles", "Goggles shield the eyes.", "A1"],
              ],
            }),
            q1(
              "pts4b-safe-23",
              "standard",
              "Before starting any workshop activity, the correct order is",
              mcq(
                [
                  "Work first, ask permission later",
                  "Ask permission, check tools, wear protection, then work",
                  "Wear protection only",
                  "Clean up first",
                ],
                1,
              ),
              "Ask permission, check tools, wear protection, then work",
              ["Permission, checks and protection come before work.", "Order the safety steps."],
            ),
            bq({
              key: "pts4b-safe-24",
              difficulty: "advanced",
              prompt:
                "A student wants to use a power drill alone in the workshop. List three reasons this is unsafe and what they should do instead.",
              answer: {
                type: "text",
                accepted: [
                  "no adult supervision; risk of electric shock; risk of injury from the drill; should ask an adult to supervise",
                  "unsupervised power tool use is dangerous; get permission and supervision",
                ],
              },
              finalAnswer:
                "Unsafe without permission or supervision; must ask an adult to be present",
              steps: [
                ["Give a safety reason", "No adult supervision or electric shock risk.", "M1"],
                ["State the correct action", "Ask for permission and adult supervision.", "A1"],
              ],
              notes: ["Accept any two valid safety reasons plus the correct action."],
            }),
            bq({
              key: "pts4b-safe-25",
              difficulty: "advanced",
              prompt:
                "Compare using a hand saw and a power saw for cutting wood. Give one safety advantage and one risk of the power saw.",
              answer: {
                type: "text",
                accepted: [
                  "hand saw is slower and safer for beginners; power saw is faster but riskier — needs adult supervision and protection",
                  "power saw faster but more dangerous; hand saw safer with less risk",
                ],
              },
              finalAnswer:
                "Power saws are faster but riskier; hand saws are safer for beginners",
              steps: [
                ["Compare speed and safety", "Power saw faster; hand saw safer.", "M1"],
                ["State a risk and precaution", "Power saw needs supervision and goggles.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
