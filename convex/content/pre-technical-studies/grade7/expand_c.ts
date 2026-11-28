import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, table, text } from "../../_bulk.ts";

/* KICD Grade 7 Pre-Technical Studies.
 * Strand: Production and Energy Systems — sources of energy, simple
 * machines, electrical circuits, tool maintenance, measurement and
 * food preservation. New sub-strands only; safety, hand tools and
 * material properties are covered in other strands. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const energyTable = table(
  ["Source", "Type", "Examples in Kenya", "Uses"],
  [
    [
      "Sunlight",
      "Renewable",
      "Solar panels, solar dryers",
      "Lighting, heating, drying crops",
    ],
    [
      "Wind",
      "Renewable",
      "Wind pumps at boreholes",
      "Pumping water, generating electricity",
    ],
    [
      "Water",
      "Renewable",
      "River turbines, water wheels",
      "Generating electricity, milling grain",
    ],
    [
      "Wood and charcoal",
      "Renewable (if replanted)",
      "Firewood, charcoal jikos",
      "Cooking, heating",
    ],
    [
      "Coal and oil",
      "Non-renewable",
      "Thermal power stations",
      "Electricity, fuel for machines",
    ],
    [
      "Biogas",
      "Renewable",
      "Biogas digesters on farms",
      "Cooking, lighting",
    ],
  ],
  "Energy sources and their uses",
);

const machinesTable = table(
  ["Machine", "Example found at home or school", "What it makes easier"],
  [
    ["Lever", "Seesaw, bottle opener", "Lifting or moving heavy loads"],
    ["Pulley", "Flag pole, well bucket", "Raising loads upward"],
    ["Inclined plane", "Ramp, knife blade", "Raising loads with less effort"],
    ["Wedge", "Axe, doorstop", "Splitting or holding things apart"],
    ["Screw", "Screwdriver bit, jar lid", "Holding parts together tightly"],
    [
      "Wheel and axle",
      "Steering wheel, wheelbarrow",
      "Rolling or turning heavy loads",
    ],
  ],
  "The six simple machines",
);

const circuitsTable = table(
  ["Part", "Job in the circuit", "Example"],
  [
    [
      "Cell or battery",
      "Supplies the energy (voltage)",
      "Dry cell, car battery",
    ],
    [
      "Conductor",
      "Lets current pass through",
      "Copper wire, metal",
    ],
    [
      "Insulator",
      "Stops current from flowing",
      "Plastic, rubber, dry wood",
    ],
    ["Switch", "Opens or closes the circuit", "On/off switch, torch switch"],
    [
      "Bulb or load",
      "Uses the energy to do work",
      "Torch bulb, motor, heater",
    ],
  ],
  "Parts of an electrical circuit",
);

const maintenanceTable = table(
  ["Tool or equipment", "Care task", "Why it matters"],
  [
    [
      "Wooden handles",
      "Sand and oil regularly",
      "Prevents splinters and cracking",
    ],
    ["Blades and bits", "Sharpen or replace when blunt", "Cuts safely and accurately"],
    ["Moving parts", "Oil or grease moving joints", "Stops rust and reduces friction"],
    [
      "Metal surfaces",
      "Clean and apply rust inhibitor",
      "Prevents corrosion and pitting",
    ],
    [
      "Storage",
      "Return tools to racks, dry and covered",
      "Keeps tools findable and protected",
    ],
  ],
  "Maintaining tools and equipment",
);

const measurementTable = table(
  ["Tool", "Unit it reads best", "Use"],
  [
    ["Ruler", "Millimetres and centimetres", "Short straight measurements"],
    ["Measuring tape", "Metres and centimetres", "Long distances"],
    [
      "Marking gauge",
      "Parallel lines at a set distance",
      "Marking lines for joints and cuts",
    ],
    ["Try square", "Right angles", "Checking corners are square"],
    [
      "Spirit level",
      "Horizontal and vertical",
      "Checking surfaces are level or plumb",
    ],
  ],
  "Measuring and marking tools",
);

const preservationTable = table(
  ["Method", "How it works", "Examples of foods preserved"],
  [
    [
      "Drying",
      "Removes water so microbes cannot grow",
      "Dried maize, fish, mangoes",
    ],
    [
      "Smoking",
      "Smoke dries and adds chemicals that stop microbes",
      "Smoked fish, meat",
    ],
    [
      "Canning",
      "Sealed container stops microbes entering",
      "Canned beans, fruits, milk",
    ],
    [
      "Freezing",
      "Cold stops microbial growth",
      "Frozen vegetables, meat",
    ],
    [
      "Salting and sugaring",
      "High salt or sugar draws water out of food",
      "Salted fish, jam",
    ],
    [
      "Fermentation",
      "Beneficial microbes change the food",
      "Sour milk, cheese, uji kept longer",
    ],
  ],
  "Methods of food preservation",
);

/* ================================================================== */
/* Strand                                                              */
/* ================================================================== */

export const preTechnical7ExpandC: StrandSeed = {
  slug: "production-and-energy-systems",
  title: "Production and Energy Systems",
  subStrands: [
    {
      slug: "energy-and-simple-machines",
      title: "Energy and Simple Machines",
      description:
        "Identify sources of energy, describe simple machines and understand basic electrical circuits.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "sources-of-energy",
          title: "Sources of energy",
          summary:
            "Classify energy sources as renewable or non-renewable and describe their uses in Kenya.",
          lesson: {
            objectives: [
              "Define energy and name its common sources",
              "Distinguish renewable from non-renewable sources",
              "Describe how energy sources are used in Kenya",
            ],
            explanation: [
              "Energy is the ability to do work. Everything that moves, heats, lights or powers a machine needs energy. Energy comes in forms such as heat, light, sound, electrical and mechanical energy, and it can be stored or converted from one form to another.",
              "Sources of energy are either renewable — naturally replaced within a human lifetime — or non-renewable — used up faster than they form. Renewable sources include sunlight, wind, water, wood (if replanted), biogas and geothermal heat. Non-renewable sources include coal, oil and natural gas.",
              "Kenya uses many of these sources. Solar panels power homes and boreholes in sunny areas; wind pumps draw water; hydroelectric plants on rivers generate electricity; charcoal and firewood still cook most meals; biogas digesters on farms turn animal waste into cooking gas; and geothermal plants in the Rift Valley generate clean electricity.",
              "Renewable energy is better for the environment because it does not run out and produces little pollution, but it can be unreliable — the sun sets and the wind stops. Non-renewable energy is concentrated and reliable but pollutes and will eventually run out. Using less energy and choosing renewables helps Kenya's future.",
            ],
            keyFacts: [
              {
                title: "Energy",
                statement: "The ability to do work; exists in forms such as heat, light, sound and electricity.",
              },
              {
                title: "Renewable",
                statement: "Naturally replaced, e.g. sunlight, wind, water, biogas.",
              },
              {
                title: "Non-renewable",
                statement: "Used up faster than formed, e.g. coal, oil, natural gas.",
              },
              {
                title: "Kenya",
                statement: "Uses solar, wind, hydro, geothermal, biomass and fossil fuels.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Nakuru wants electricity for her borehole pump. Suggest two renewable energy options and give one advantage of each.",
              steps: [
                "Solar panels use sunlight — free fuel, works in sunny Nakuru.",
                "Wind or small hydro turbines can also generate power near water.",
                "Both are renewable, so no fuel cost once installed.",
              ],
              answer:
                "Solar panels (sunlight is free and Nakuru is sunny) and wind or hydro turbines (renewable, low running cost)",
            },
            commonMistakes: [
              "Calling wood and charcoal renewable without noting forests must be replanted",
              "Thinking non-renewable means 'bad' — it means it runs out",
              "Forgetting that energy is converted between forms, e.g. chemical to electrical",
            ],
            realLifeLink:
              "Kenya's geothermal power at Olkaria and the Turkana wind farm are among Africa's largest renewable projects, reducing dependence on imported oil.",
            diagrams: [energyTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Energy",
              statement: "The ability to do work; it exists in many forms and can be converted.",
            },
            {
              kind: "definition",
              title: "Renewable source",
              statement: "A source naturally replaced within a human lifetime.",
            },
            {
              kind: "definition",
              title: "Non-renewable source",
              statement: "A source used up faster than it is formed, such as fossil fuels.",
            },
            {
              kind: "principle",
              title: "Energy conversion",
              statement: "Energy changes form: chemical to electrical, solar to heat, etc.",
            },
          ],
          questions: [
            q1(
              "pts7c-energy-01",
              "foundation",
              "What is energy?",
              mcq(
                [
                  "The weight of an object",
                  "The ability to do work",
                  "A type of machine",
                  "A unit of measurement",
                ],
                1,
              ),
              "The ability to do work",
              ["Energy is the ability to do work.", "Recall the definition of energy."],
            ),
            q1(
              "pts7c-energy-02",
              "foundation",
              "Which of the following is a renewable energy source?",
              mcq(
                ["Coal", "Natural gas", "Sunlight", "Petrol"],
                2,
              ),
              "Sunlight",
              ["Sunlight is naturally replaced and never runs out.", "Identify a renewable source."],
            ),
            q1(
              "pts7c-energy-03",
              "foundation",
              "Coal, oil and natural gas are examples of ____ energy sources.",
              mcq(
                ["renewable", "non-renewable", "clean", "solar"],
                1,
              ),
              "non-renewable",
              ["Fossil fuels are used up faster than they form.", "Recall the definition."],
            ),
            q1(
              "pts7c-energy-04",
              "foundation",
              "A solar panel on a roof mainly converts sunlight into ____ energy.",
              mcq(
                ["sound", "electrical", "muscle", "nuclear"],
                1,
              ),
              "electrical",
              ["Solar panels convert light energy into electrical energy.", "Recall energy conversion."],
            ),
            q1(
              "pts7c-energy-05",
              "foundation",
              "Biogas is produced mainly from ____ on farms.",
              mcq(
                ["animal waste and plant matter", "plastic bottles", "metal scraps", "glass"],
                0,
              ),
              "animal waste and plant matter",
              ["Biogas digesters break down organic waste into gas.", "Recall what biogas uses."],
            ),
            q1(
              "pts7c-energy-06",
              "foundation",
              "Which form of energy does a burning jiko produce that we use for cooking?",
              mcq(
                ["light only", "heat", "sound only", "magnetism"],
                1,
              ),
              "heat",
              ["Fire releases heat energy used for cooking.", "Identify the useful energy form."],
            ),
            q1(
              "pts7c-energy-07",
              "foundation",
              "Which energy source is used at Olkaria in the Rift Valley?",
              mcq(
                ["coal", "geothermal heat", "diesel", "petrol"],
                1,
              ),
              "geothermal heat",
              ["Olkaria uses hot rocks underground to generate electricity.", "Recall Kenya's geothermal plants."],
            ),
            q1(
              "pts7c-energy-08",
              "foundation",
              "Which source of energy cannot be replaced once it is used up?",
              mcq(
                ["Wind", "Sunlight", "Oil", "Biogas"],
                2,
              ),
              "Oil",
              ["Oil is non-renewable; wind, sun and biogas are renewable.", "Match source to type."],
            ),
            q1(
              "pts7c-energy-09",
              "foundation",
              "Energy that comes from moving water in rivers is called ____ energy.",
              mcq(
                ["solar", "hydro", "wind", "nuclear"],
                1,
              ),
              "hydro",
              ["Hydro means water; hydroelectric plants use river water.", "Recall the term."],
            ),
            q1(
              "pts7c-energy-10",
              "foundation",
              "A battery stores energy in ____ form.",
              mcq(
                ["electrical", "chemical", "sound", "light"],
                1,
              ),
              "chemical",
              ["Batteries hold chemical energy released as electricity.", "Recall energy storage."],
            ),
            q1(
              "pts7c-energy-11",
              "standard",
              "Explain why solar energy is called a renewable source.",
              text([
                "the sun is naturally replaced and will not run out within a human lifetime",
                "sunlight keeps arriving whether we use it or not",
              ]),
              "The sun naturally replaces itself, so sunlight will not run out",
              ["Define renewable: naturally replaced.", "Apply the definition to sunlight."],
            ),
            q1(
              "pts7c-energy-12",
              "standard",
              "State two advantages of using biogas in a rural home.",
              text([
                "it is made from animal waste and plant matter which are cheap and available; it reduces dependence on firewood and charcoal",
                "cheap fuel from waste, reduces deforestation",
              ]),
              "Cheap fuel made from farm waste and reduces cutting of trees",
              ["Identify source and benefits.", "Give two valid advantages."],
            ),
            q1(
              "pts7c-energy-13",
              "standard",
              "A school wants to save money on lighting. Explain why installing solar panels helps.",
              text([
                "sunlight is free so after installation there is no fuel cost; solar power reduces the electricity bill and works well in sunny Kenya",
                "free sunlight reduces electricity bills",
              ]),
              "Free sunlight means no fuel cost after installation, lowering bills",
              ["Link free fuel to savings.", "Mention sunny Kenyan climate."],
            ),
            q1(
              "pts7c-energy-14",
              "standard",
              "Distinguish between renewable and non-renewable energy sources and give two examples of each.",
              text([
                "renewable: replaced naturally (sun, wind, water); non-renewable: used up (coal, oil)",
                "renewable like sunlight and wind; non-renewable like coal and petrol",
              ]),
              "Renewable sources are replaced naturally (sun, wind); non-renewable run out (coal, oil)",
              ["Give definition of each.", "Provide two examples per category."],
            ),
            q1(
              "pts7c-energy-15",
              "standard",
              "Why is charcoal considered a problem for the environment even though wood is renewable?",
              text([
                "making charcoal destroys forests faster than trees grow back and the smoke pollutes the air",
                "deforestation and air pollution from smoke",
              ]),
              "Charcoal production causes deforestation and smoke pollution",
              ["Explain harvesting rate vs regrowth.", "Add pollution point."],
            ),
            q1(
              "pts7c-energy-16",
              "standard",
              "A generator converts chemical energy from diesel into electrical energy. Name the energy conversion and one disadvantage of using a generator daily.",
              text([
                "chemical to electrical; it is expensive to fuel and produces smoke and noise pollution",
                "chemical to electrical; costly fuel and pollution",
              ]),
              "Chemical to electrical; costly fuel and air pollution",
              ["Identify conversion.", "State one disadvantage."],
            ),
            q1(
              "pts7c-energy-17",
              "standard",
              "Compare solar energy and firewood as cooking fuels.",
              text([
                "firewood is cheap but causes deforestation and smoke; solar cookers use free sunlight with no smoke but need sunny weather and take longer",
                "firewood cheap but polluting; solar free and clean but weather-dependent",
              ]),
              "Firewood is cheap but pollutes and destroys forests; solar is free and clean but needs sunshine",
              ["Give advantage and disadvantage of each.", "Balanced comparison."],
            ),
            bq({
              key: "pts7c-energy-18",
              difficulty: "standard",
              prompt:
                "A village has no electricity. Recommend two renewable energy sources for lighting and cooking, and explain why each is suitable.",
              answer: text([
                "biogas for cooking — made from animal and crop waste available on farms; solar panels for lighting — free sunlight, no fuel cost",
                "biogas for cooking and solar for lighting",
              ]),
              finalAnswer:
                "Biogas for cooking (uses farm waste) and solar panels for lighting (free sunlight)",
              steps: [
                ["Choose two renewable sources", "List biogas, solar, wind or hydro.", "M1"],
                ["Match each to a use with reasons", "Cooking needs heat; lighting needs electricity; both fit.", "A1"],
              ],
              notes: ["Accept hydro or wind where justified."],
            }),
            bq({
              key: "pts7c-energy-19",
              difficulty: "standard",
              prompt:
                "Classify each source as renewable (R) or non-renewable (N): coal, wind, solar, petrol, biogas, natural gas.",
              answer: text([
                "coal N, wind R, solar R, petrol N, biogas R, natural gas N",
                "N,R,R,N,R,N",
              ]),
              finalAnswer: "Coal N, wind R, solar R, petrol N, biogas R, natural gas N",
              steps: [
                ["Apply the definition to each source", "Renewable = naturally replaced.", "M1"],
                ["Correctly classify all six", "Coal, petrol, natural gas are fossil fuels (N).", "A1"],
              ],
            }),
            q1(
              "pts7c-energy-20",
              "standard",
              "Why do engineers prefer renewable energy for remote areas like northern Kenya?",
              text([
                "there are no fuel stations or power lines so renewable sources like solar work locally without imported fuel",
                "no fuel delivery needed; sunlight is available locally",
              ]),
              "Renewables need no fuel transport or grid connection, suiting remote areas",
              ["Link remote location to supply problems.", "Explain local resource use."],
            ),
            q1(
              "pts7c-energy-21",
              "advanced",
              "A Kenyan farmer wants to replace kerosene lamps and a diesel generator with renewable energy. Evaluate whether solar power alone can meet her needs, giving two reasons for and one limitation.",
              text([
                "yes for lighting: solar is free and Kenya is sunny; but limitation: no sun at night or on cloudy days so batteries or backup are needed",
                "solar suits lighting in sunny Kenya but needs storage for night",
              ]),
              "Solar is suitable for lighting given sunshine, but needs batteries for night/cloudy periods",
              ["Weigh advantages.", "Identify one genuine limitation."],
            ),
            q1(
              "pts7c-energy-22",
              "advanced",
              "Explain the difference between energy and power, using an example from the workshop.",
              text([
                "energy is the total ability to do work while power is the rate of using energy; a generator stores energy but a powerful one delivers it quickly",
                "energy = total work capacity; power = rate of doing work",
              ]),
              "Energy is the capacity to do work; power is the rate at which energy is used",
              ["Define each term.", "Give a workshop example."],
            ),
            bq({
              key: "pts7c-energy-23",
              difficulty: "advanced",
              prompt:
                "A town is choosing between building a diesel power station and expanding solar farms. Discuss two benefits and two drawbacks of each option for the town.",
              answer: text([
                "diesel: reliable day and night but expensive fuel and pollutes; solar: free fuel and clean but needs batteries for night and weather dependence",
                "diesel reliable but costly and polluting; solar clean and free-fuelled but intermittent",
              ]),
              finalAnswer:
                "Diesel is reliable but costly and polluting; solar is clean and cheap to run but needs storage for interruptions",
              steps: [
                ["Give two points for diesel", "Reliability vs fuel cost and pollution.", "M1"],
                ["Give two points for solar", "Free fuel, clean vs storage and weather.", "A1"],
              ],
              notes: ["Accept any balanced two-point discussion."],
            }),
            q1(
              "pts7c-energy-24",
              "advanced",
              "Suggest three ways a Kenyan household can conserve energy and explain the benefit of each.",
              text([
                "switch off unused lights and appliances — saves electricity; use energy-saving bulbs — use less power; service machines regularly — run efficiently and use less fuel",
                "turn off unused appliances, use efficient bulbs, maintain machines",
              ]),
              "Switch off unused appliances, use energy-saving bulbs and maintain machines to save energy",
              ["Give three valid ways.", "Link each to a saving."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "simple-machines",
          title: "Simple machines",
          summary:
            "Identify the six simple machines, give examples and explain how they make work easier.",
          lesson: {
            objectives: [
              "Name the six simple machines",
              "Give examples of each machine in daily life",
              "Explain how simple machines make work easier",
            ],
            explanation: [
              "A simple machine is a device that changes the direction or size of a force so that work can be done with less effort. No machine removes the work needed — it only makes it easier to apply.",
              "The six simple machines are the lever, pulley, inclined plane, wedge, screw and wheel and axle. A lever is a bar that pivots on a fulcrum, like a seesaw or bottle opener. A pulley is a wheel with a rope that lifts loads upward, like a flag pole. An inclined plane is a sloping surface, like a ramp or a knife blade. A wedge is two inclined planes joined, like an axe or doorstop. A screw is an inclined plane wrapped around a rod, like a screw or a jar lid. A wheel and axle is a wheel fixed to a rod, like a steering wheel or wheelbarrow.",
              "All simple machines trade force for distance or change its direction. A ramp lets you push a heavy box up with less force over a longer distance — same work, less effort. A pulley changes an upward pull into a downward pull, so you can use your body weight. The mechanical advantage is the number of times a machine multiplies the force applied.",
              "Complex machines combine simple machines. A bicycle uses wheels and axles, levers in the brakes and gears. A car jack is a screw, a crane uses pulleys and levers, and a knife combines a wedge with a lever.",
            ],
            keyFacts: [
              {
                title: "Simple machine",
                statement: "A device that makes work easier by changing force or its direction.",
              },
              {
                title: "Lever",
                statement: "Bar pivoting on a fulcrum; e.g. seesaw, bottle opener.",
              },
              {
                title: "Pulley",
                statement: "Wheel with rope that lifts loads; e.g. flag pole, well.",
              },
              {
                title: "Inclined plane",
                statement: "Sloping surface; e.g. ramp, knife blade.",
              },
              {
                title: "Wheel and axle",
                statement: "Wheel fixed to a rod; e.g. steering wheel, wheelbarrow.",
              },
            ],
            workedExample: {
              problem:
                "A builder needs to move a heavy drum onto a lorry. Suggest two simple machines and explain how each helps.",
              steps: [
                "Use an inclined plane (a ramp) — pushes the drum up with less force over a longer distance.",
                "Use a pulley on the lorry to lift the drum — changes the pull direction.",
                "A wheelbarrow (wheel and axle) can carry part of the load.",
              ],
              answer:
                "A ramp (inclined plane) to roll the drum up with less force, and a pulley to lift it onto the lorry",
            },
            commonMistakes: [
              "Thinking a machine reduces the total work — it only reduces the effort or changes direction",
              "Calling every machine 'simple' — compound machines combine several simple ones",
              "Confusing a wedge with an inclined plane — a wedge is two planes joined to split",
            ],
            realLifeLink:
              "Kenyan jua kali mechanics rely on jacks (screws), pulleys and levers daily, and rural families use ramps, wheelbarrows and well pulleys to move heavy loads.",
            diagrams: [machinesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Simple machine",
              statement: "A device that makes work easier by changing the size or direction of a force.",
            },
            {
              kind: "principle",
              title: "Force-distance trade-off",
              statement: "Machines reduce effort by increasing distance; work stays the same.",
            },
            {
              kind: "definition",
              title: "Mechanical advantage",
              statement: "The number of times a machine multiplies the applied force.",
            },
            {
              kind: "principle",
              title: "Compound machines",
              statement: "Complex machines combine two or more simple machines.",
            },
          ],
          questions: [
            q1(
              "pts7c-mach-01",
              "foundation",
              "Which of the following is NOT one of the six simple machines?",
              mcq(
                ["Lever", "Pulley", "Battery", "Wedge"],
                2,
              ),
              "Battery",
              ["The six are lever, pulley, inclined plane, wedge, screw and wheel and axle.", "Recall the list."],
            ),
            q1(
              "pts7c-mach-02",
              "foundation",
              "A bottle opener is an example of a ____.",
              mcq(
                ["pulley", "lever", "wedge", "inclined plane"],
                1,
              ),
              "lever",
              ["It pivots on a fulcrum to lift the bottle cap.", "Match example to machine."],
            ),
            q1(
              "pts7c-mach-03",
              "foundation",
              "The ramp used to load goods onto a lorry is an example of a(n) ____.",
              mcq(
                ["inclined plane", "screw", "pulley", "wedge"],
                0,
              ),
              "inclined plane",
              ["A sloping surface is an inclined plane.", "Identify the machine."],
            ),
            q1(
              "pts7c-mach-04",
              "foundation",
              "A flag pole uses a ____ to raise the flag.",
              mcq(
                ["screw", "wheel and axle", "pulley", "wedge"],
                2,
              ),
              "pulley",
              ["A pulley on the pole lifts the flag with a rope.", "Match example to machine."],
            ),
            q1(
              "pts7c-mach-05",
              "foundation",
              "An axe blade is an example of a ____.",
              mcq(
                ["lever", "wedge", "pulley", "screw"],
                1,
              ),
              "wedge",
              ["The axe splits wood — two inclined planes joined.", "Identify the machine."],
            ),
            q1(
              "pts7c-mach-06",
              "foundation",
              "A steering wheel is an example of a wheel and ____.",
              mcq(
                ["pulley", "axle", "lever", "plane"],
                1,
              ),
              "axle",
              ["The wheel turns the axle that steers the car.", "Complete the name."],
            ),
            q1(
              "pts7c-mach-07",
              "foundation",
              "A screw is actually an inclined plane wrapped around a ____.",
              mcq(
                ["rope", "rod", "wheel", "fulcrum"],
                1,
              ),
              "rod",
              ["The inclined plane winds around the screw's central rod.", "Recall the screw's structure."],
            ),
            q1(
              "pts7c-mach-08",
              "foundation",
              "Which simple machine helps you turn a stiff jar lid open?",
              mcq(
                ["wedge", "screw", "inclined plane", "pulley"],
                1,
              ),
              "screw",
              ["The lid's threads act like a screw.", "Apply knowledge to the example."],
            ),
            q1(
              "pts7c-mach-09",
              "foundation",
              "A seesaw is a type of ____.",
              mcq(
                ["lever", "pulley", "inclined plane", "wheel and axle"],
                0,
              ),
              "lever",
              ["It is a bar pivoting on a fulcrum.", "Identify the machine."],
            ),
            q1(
              "pts7c-mach-10",
              "foundation",
              "Simple machines make work easier by ____.",
              mcq(
                ["removing all effort", "changing the size or direction of a force", "creating energy", "making objects lighter"],
                1,
              ),
              "changing the size or direction of a force",
              ["Machines never remove work; they change force or direction.", "Recall the principle."],
            ),
            q1(
              "pts7c-mach-11",
              "standard",
              "Explain how a pulley makes lifting easier, using the flag pole as an example.",
              text([
                "the pulley changes a downward pull into an upward lift; the rope lets you pull down using your body weight",
                "it changes the direction of force so pulling down lifts the flag",
              ]),
              "The pulley changes force direction so you pull down to lift the flag",
              ["Explain direction change.", "Mention body weight advantage."],
            ),
            q1(
              "pts7c-mach-12",
              "standard",
              "A wheelbarrow is a compound machine. Name the simple machines it contains.",
              text([
                "wheel and axle plus a lever",
                "wheel and axle and lever",
              ]),
              "Wheel and axle and a lever",
              ["Wheel and axle for the wheel; lever for the handles.", "Identify both parts."],
            ),
            q1(
              "pts7c-mach-13",
              "standard",
              "Why is a longer ramp easier to use than a short steep one for the same load?",
              text([
                "the same work is spread over a longer distance so less force is needed at each push",
                "more distance means less force needed",
              ]),
              "Work is spread over longer distance, so less force is needed",
              ["Apply the force-distance trade-off.", "Relate to ramp length."],
            ),
            q1(
              "pts7c-mach-14",
              "standard",
              "Classify each item: seesaw, flag pole, axe, knife, screw, wheelbarrow.",
              text([
                "seesaw lever; flag pole pulley; axe wedge; knife wedge (with lever); screw screw; wheelbarrow wheel and axle with lever",
                "lever, pulley, wedge, wedge, screw, wheel and axle",
              ]),
              "Seesaw lever, flag pole pulley, axe wedge, knife wedge, screw screw, wheelbarrow wheel and axle",
              ["Name the machine for each item.", "Accept knife as wedge or wedge with lever."],
            ),
            q1(
              "pts7c-mach-15",
              "standard",
              "What is the fulcrum of a lever and why does its position matter?",
              text([
                "the fulcrum is the fixed point the lever pivots on; closer to the load it gives more mechanical advantage",
                "pivot point; position changes how much force is needed",
              ]),
              "The fulcrum is the pivot point; its position changes the force needed",
              ["Define fulcrum.", "Explain position effect."],
            ),
            q1(
              "pts7c-mach-16",
              "standard",
              "A knife is described as a compound machine. Which simple machines does it combine?",
              text([
                "a wedge (the blade) and a lever (the handle)",
                "wedge and lever",
              ]),
              "Wedge and lever",
              ["Blade splits like a wedge; handle acts as a lever.", "Name both machines."],
            ),
            bq({
              key: "pts7c-mach-17",
              difficulty: "standard",
              prompt:
                "Name the simple machine in each case: (a) a doorstop, (b) a well bucket rope, (c) a car jack, (d) a nut on a bolt.",
              answer: text([
                "a wedge; b pulley; c screw; d screw",
                "wedge, pulley, screw, screw",
              ]),
              finalAnswer: "Doorstop wedge, well rope pulley, car jack screw, nut screw",
              steps: [
                ["Identify each machine", "Doorstop splits apart (wedge); well lifts (pulley); jack and nut use inclined plane threads (screw).", "M1"],
                ["Give all four answers", "Accept 'inclined plane' reasoning for screw cases.", "A1"],
              ],
            }),
            bq({
              key: "pts7c-mach-18",
              difficulty: "standard",
              prompt:
                "A student claims 'machines create energy'. Use the idea of work and force to explain why this is wrong.",
              answer: text([
                "machines never create energy; they only change the size or direction of a force so the same work needs less effort",
                "machines change force direction/size; they do not create energy",
              ]),
              finalAnswer:
                "Machines only change force or its direction; they cannot create energy",
              steps: [
                ["State what machines do", "Change force size or direction.", "M1"],
                ["State what they cannot do", "They cannot create energy or remove work.", "A1"],
              ],
            }),
            q1(
              "pts7c-mach-19",
              "standard",
              "Give two examples of a wheel and axle found in a Kenyan home or farm.",
              text([
                "wheelbarrow wheel, steering wheel, grinding stone on an axle, door handle",
                "wheelbarrow and steering wheel",
              ]),
              "e.g. wheelbarrow and steering wheel",
              ["Recall examples.", "Accept any two valid examples."],
            ),
            q1(
              "pts7c-mach-20",
              "standard",
              "Why does a longer screw hold things together more tightly than a short one?",
              text([
                "the longer inclined plane wraps more times so it presses the parts together with greater force",
                "more thread turns give more holding force",
              ]),
              "More thread turns increase the force pressing parts together",
              ["Apply inclined-plane idea to threads.", "Relate turns to holding force."],
            ),
            q1(
              "pts7c-mach-21",
              "advanced",
              "A farmer must lift 50 kg bags onto a store platform 1.5 m high. Compare using (a) lifting by hand, (b) a pulley system and (c) a ramp. Recommend one option with reasons.",
              text([
                "a ramp is easiest: spread force over distance so less effort; a pulley helps direction but still needs strong pull; lifting by hand is hardest",
                "ramp recommended for less effort over distance",
              ]),
              "A ramp — least effort for the same work",
              ["Compare effort in each method.", "Recommend with reasons."],
            ),
            bq({
              key: "pts7c-mach-22",
              difficulty: "advanced",
              prompt:
                "A bicycle is called a compound machine. Identify at least three simple machines in a bicycle and explain the role of each.",
              answer: text([
                "wheel and axle for the wheels; lever for brakes and pedals; screw for bolts; gear teeth act as levers or inclined planes",
                "wheels and axles, levers in brakes/pedals, screws in bolts",
              ]),
              finalAnswer:
                "Wheel and axle (wheels), lever (brakes/pedals), screw (bolts)",
              steps: [
                ["Identify at least three simple machines", "Wheels and axles, levers, screws, gears.", "M1"],
                ["Explain the role of each", "Rolling, braking/pedalling force, holding parts.", "A1"],
              ],
              notes: ["Accept gears described as modified levers or inclined planes."],
            }),
            q1(
              "pts7c-mach-23",
              "advanced",
              "Calculate the effort needed conceptually: a 200 N load is raised 1 m with a ramp 5 m long. Explain why the push force is less than 200 N even though the work is the same.",
              text([
                "work = force x distance stays the same; over 5 m the force needed is about 40 N instead of 200 N",
                "longer distance lowers force; about 40 N",
              ]),
              "Force drops to roughly 40 N because the same work spreads over 5 m",
              ["State work stays constant.", "Estimate force over longer distance."],
            ),
            q1(
              "pts7c-mach-24",
              "advanced",
              "Design a simple machine system to help a school fetch water from a deep well. Name the machine(s) and describe how they reduce effort.",
              text([
                "a pulley on the well head lets students pull down using body weight to lift the bucket; a lever can help raise heavy containers",
                "pulley to lift bucket with body weight",
              ]),
              "A pulley lets users pull down with body weight to lift the bucket",
              ["Choose suitable machine(s).", "Explain effort reduction."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "basic-electrical-circuits",
          title: "Basic electrical circuits",
          summary:
            "Describe the parts of a circuit, distinguish conductors and insulators, and explain safe circuit use.",
          lesson: {
            objectives: [
              "Name the parts of an electrical circuit",
              "Distinguish conductors from insulators",
              "Explain series and parallel connections and circuit safety",
            ],
            explanation: [
              "An electrical circuit is a complete closed path that lets electric current flow. It needs an energy source (a cell or battery), a load that uses the energy (a bulb or motor), connecting wires and usually a switch. If the path is broken anywhere, current stops and the circuit is open.",
              "Materials are either conductors — which let current pass — or insulators — which block it. Metals such as copper and aluminium are excellent conductors, which is why wires use copper. Plastics, rubber, glass and dry wood are insulators; wire coverings and plug casings are made of them to prevent shocks.",
              "In a series circuit the parts are joined one after another on a single path. If one bulb blows, all bulbs go out because the path is broken. In a parallel circuit each load has its own branch path, so other bulbs keep working when one fails — this is why homes are wired in parallel.",
              "Safety is essential. Never touch sockets or bare wires, keep hands dry, switch off before repairing, and report damaged cords or plugs. Overloaded sockets overheat and cause fires. A fuse or circuit breaker cuts the current when it becomes dangerously high.",
            ],
            keyFacts: [
              {
                title: "Circuit",
                statement: "A closed path that lets electric current flow.",
              },
              {
                title: "Conductor",
                statement: "Lets current pass; e.g. copper, aluminium.",
              },
              {
                title: "Insulator",
                statement: "Blocks current; e.g. plastic, rubber, glass.",
              },
              {
                title: "Series",
                statement: "One path; all loads fail if one breaks.",
              },
              {
                title: "Parallel",
                statement: "Separate branches; loads work independently.",
              },
            ],
            workedExample: {
              problem:
                "A torch has a cell, a switch, a bulb and wires. The bulb does not light. List three possible faults and how to check each.",
              steps: [
                "Check the switch is closed (on).",
                "Check the cell still has charge; replace if flat.",
                "Check wires are connected and the bulb is not blown.",
              ],
              answer:
                "Switch off, flat cell or blown bulb — check each part of the circuit path",
            },
            commonMistakes: [
              "Thinking current is 'used up' by the bulb — it flows around the whole circuit",
              "Using metal objects to poke sockets — causes severe shocks",
              "Assuming series and parallel are the same — they behave differently",
            ],
            realLifeLink:
              "Kenya Power wires homes in parallel so one faulty appliance does not cut power to the whole house; KPLC also installs fuses and prepaid meters for safety.",
            diagrams: [circuitsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Circuit",
              statement: "A closed conducting path through which electric current flows.",
            },
            {
              kind: "definition",
              title: "Conductor / insulator",
              statement: "Conductors allow current; insulators block it.",
            },
            {
              kind: "principle",
              title: "Circuit completeness",
              statement: "Current flows only in a complete closed path.",
            },
            {
              kind: "principle",
              title: "Electrical safety",
              statement: "Keep hands dry, never touch live parts, switch off before repair.",
            },
          ],
          questions: [
            q1(
              "pts7c-circ-01",
              "foundation",
              "Which part of a circuit supplies the energy?",
              mcq(
                ["The bulb", "The switch", "The cell or battery", "The wire"],
                2,
              ),
              "The cell or battery",
              ["The source supplies voltage to the circuit.", "Recall the parts."],
            ),
            q1(
              "pts7c-circ-02",
              "foundation",
              "Which material is a conductor of electricity?",
              mcq(
                ["Plastic", "Rubber", "Copper", "Glass"],
                2,
              ),
              "Copper",
              ["Metals conduct; plastic, rubber and glass insulate.", "Identify the conductor."],
            ),
            q1(
              "pts7c-circ-03",
              "foundation",
              "Which material is an insulator?",
              mcq(
                ["Aluminium", "Iron", "Rubber", "Copper"],
                2,
              ),
              "Rubber",
              ["Rubber blocks current and is used for insulation.", "Identify the insulator."],
            ),
            q1(
              "pts7c-circ-04",
              "foundation",
              "Electric current flows only when the circuit is ____.",
              mcq(
                ["open", "closed", "broken", "short"],
                1,
              ),
              "closed",
              ["A complete path is needed for current.", "Recall the completeness rule."],
            ),
            q1(
              "pts7c-circ-05",
              "foundation",
              "What does a switch do in a circuit?",
              mcq(
                ["Stores energy", "Opens or closes the circuit", "Measures voltage", "Insulates wires"],
                1,
              ),
              "Opens or closes the circuit",
              ["A switch completes or breaks the path.", "Recall the switch's role."],
            ),
            q1(
              "pts7c-circ-06",
              "foundation",
              "Why are electrical wires covered with plastic?",
              mcq(
                ["To make them colourful", "Plastic insulates and prevents electric shock", "To make them heavier", "To carry more current"],
                1,
              ),
              "Plastic insulates and prevents electric shock",
              ["Plastic is an insulator protecting users.", "Explain the covering."],
            ),
            q1(
              "pts7c-circ-07",
              "foundation",
              "In a series circuit with two bulbs, if one bulb blows the other bulb ____.",
              mcq(
                ["keeps glowing brighter", "goes out", "stays the same", "explodes"],
                1,
              ),
              "goes out",
              ["The path is broken for all loads in series.", "Apply series behaviour."],
            ),
            q1(
              "pts7c-circ-08",
              "foundation",
              "In a parallel circuit, if one bulb blows the other bulbs ____.",
              mcq(
                ["all go out", "keep working", "get brighter", "get dimmer"],
                1,
              ),
              "keep working",
              ["Each branch is independent in parallel.", "Apply parallel behaviour."],
            ),
            q1(
              "pts7c-circ-09",
              "foundation",
              "Which is a safe practice when using electricity?",
              mcq(
                ["Touch a socket with wet hands", "Switch off before repairing a plug", "Put metal in a socket", "Overload a socket with many appliances"],
                1,
              ),
              "Switch off before repairing a plug",
              ["Dry hands and switching off prevent shocks.", "Pick the safe option."],
            ),
            q1(
              "pts7c-circ-10",
              "foundation",
              "Homes are wired in parallel mainly because ____.",
              mcq(
                ["it uses less wire", "each appliance works independently even if another fails", "it is cheaper to install", "bulbs look brighter"],
                1,
              ),
              "each appliance works independently even if another fails",
              ["Parallel gives independent branches.", "Recall the reason."],
            ),
            q1(
              "pts7c-circ-11",
              "standard",
              "Explain why a torch bulb does not light when the switch is open.",
              text([
                "an open switch breaks the closed path so current cannot flow around the circuit",
                "the circuit is incomplete so no current flows",
              ]),
              "The open switch breaks the path so current cannot flow",
              ["Link switch state to path completeness.", "State result."],
            ),
            q1(
              "pts7c-circ-12",
              "standard",
              "A learner tests materials with a circuit: pencil lead lights the bulb, a rubber eraser does not. Explain the results.",
              text([
                "pencil lead contains graphite which conducts; the rubber eraser is an insulator blocking current",
                "graphite conducts, rubber insulates",
              ]),
              "Graphite in pencil lead conducts; rubber is an insulator",
              ["Identify conductor in pencil.", "Identify insulator in eraser."],
            ),
            q1(
              "pts7c-circ-13",
              "standard",
              "Compare series and parallel circuits in two ways.",
              text([
                "series has one path and all loads fail together; parallel has branches and loads work independently",
                "series single path, shared failure; parallel branches, independent",
              ]),
              "Series: one path, all fail together; parallel: branches, loads independent",
              ["Compare path structure.", "Compare failure behaviour."],
            ),
            q1(
              "pts7c-circ-14",
              "standard",
              "Why must electrical appliances not be used with wet hands?",
              text([
                "water conducts electricity so wet hands can carry current into the body causing shock",
                "water conducts electricity causing shock",
              ]),
              "Water conducts electricity, so wet hands risk electric shock",
              ["Link water to conductivity.", "State shock risk."],
            ),
            q1(
              "pts7c-circ-15",
              "standard",
              "Describe the role of a fuse in a domestic circuit.",
              text([
                "the fuse melts and breaks the circuit when current becomes too high, preventing overheating and fire",
                "it cuts current when it is dangerously high",
              ]),
              "A fuse breaks the circuit when current is too high, preventing fire",
              ["State trigger condition.", "State purpose."],
            ),
            q1(
              "pts7c-circ-16",
              "standard",
              "A battery, bulb and wires are connected but the bulb stays off. Suggest three checks to find the fault.",
              text([
                "check the switch is closed; check the battery still has charge; check wires are connected and bulb not blown",
                "check switch, battery charge and connections",
              ]),
              "Check the switch, battery charge and wire/bulb connections",
              ["List three valid checks.", "Cover path components."],
            ),
            bq({
              key: "pts7c-circ-17",
              difficulty: "standard",
              prompt:
                "A school wants to wire classrooms so one faulty bulb does not darken the whole room. Recommend series or parallel wiring and justify your choice.",
              answer: text([
                "parallel: each bulb has its own branch so if one blows the others keep working",
                "parallel because loads work independently",
              ]),
              finalAnswer: "Parallel — each bulb works independently",
              steps: [
                ["Choose the wiring type", "Parallel is needed for independent operation.", "M1"],
                ["Justify the choice", "Series would extinguish all bulbs on one failure.", "A1"],
              ],
            }),
            bq({
              key: "pts7c-circ-18",
              difficulty: "standard",
              prompt:
                "Classify each material as conductor (C) or insulator (I): copper wire, plastic coating, aluminium foil, rubber glove, iron nail, glass rod.",
              answer: text([
                "copper C, plastic I, aluminium C, rubber I, iron C, glass I",
                "C,I,C,I,C,I",
              ]),
              finalAnswer: "Copper C, plastic I, aluminium C, rubber I, iron C, glass I",
              steps: [
                ["Apply conductor/insulator knowledge", "Metals conduct; plastics, rubber, glass insulate.", "M1"],
                ["Classify all six", "C, I, C, I, C, I.", "A1"],
              ],
            }),
            q1(
              "pts7c-circ-19",
              "standard",
              "Why is it dangerous to poke a metal key into a socket?",
              text([
                "the key is a conductor that completes a circuit directly to the hand, causing severe electric shock",
                "metal conducts current into the body",
              ]),
              "The metal key conducts current into the body causing shock",
              ["Link metal to conductivity.", "State shock danger."],
            ),
            q1(
              "pts7c-circ-20",
              "standard",
              "What happens to the current if a wire in a circuit becomes loose?",
              text([
                "the path breaks so current stops and devices using that circuit stop working",
                "current stops because the circuit is open",
              ]),
              "Current stops because the circuit becomes open",
              ["Link loose wire to broken path.", "State effect."],
            ),
            q1(
              "pts7c-circ-21",
              "advanced",
              "A torch bulb is dim when new batteries are connected in series with a second set of batteries added wrongly. Explain why adding batteries can change brightness and what happens if too many are added.",
              text([
                "batteries in series raise voltage making the bulb brighter up to its rating; too many can overheat and blow the bulb",
                "more series cells raise voltage; excess burns out the bulb",
              ]),
              "More cells raise voltage and brightness; excess voltage can blow the bulb",
              ["Explain voltage-bulb link.", "State overvoltage risk."],
            ),
            q1(
              "pts7c-circ-22",
              "advanced",
              "A mini circuit has two bulbs. Draw or describe a parallel connection and explain why it is better for a headlamp with two bulbs.",
              text([
                "connect each bulb across the same two points so each has its own branch; if one fails the other still works",
                "parallel branches; independent operation",
              ]),
              "Parallel branches so each bulb works independently",
              ["Describe branch connections.", "Give the advantage."],
            ),
            bq({
              key: "pts7c-circ-23",
              difficulty: "advanced",
              prompt:
                "During a storm, a home's lights flicker and a socket sparks. List three safety actions and two possible causes.",
              answer: text([
                "safety: switch off at the mains, keep people away from wet areas, report to an electrician; causes: water ingress, loose connections, overload",
                "switch off mains, stay dry and clear, call electrician; causes water, loose wires, overload",
              ]),
              finalAnswer:
                "Switch off mains, avoid wet contact, call an electrician; causes include water ingress, loose connections and overload",
              steps: [
                ["List three safety actions", "Isolate power, keep clear, get expert help.", "M1"],
                ["List two causes", "Water, loose connections, overload, storm damage.", "A1"],
              ],
            }),
            q1(
              "pts7c-circ-24",
              "advanced",
              "A school lab has only one bulb for a demonstration circuit and it keeps blowing. Suggest two ways to make the circuit more reliable and explain each.",
              text([
                "use a higher-rated bulb matching the battery voltage; add a resistor to limit current, or use a fuse to protect the bulb",
                "match bulb rating or limit current with resistor/fuse",
              ]),
              "Match the bulb rating or limit current with a resistor/fuse",
              ["Give two valid reliability measures.", "Explain the mechanism."],
            ),
          ],
        }),
      ],
    },
    /* ================================================================== */
    {
      slug: "care-measurement-and-preservation",
      title: "Care, Measurement and Preservation",
      description:
        "Maintain tools and equipment, measure and mark out accurately, and preserve food safely.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "maintaining-tools-and-equipment",
          title: "Maintaining tools and equipment",
          summary:
            "Describe routine care for hand tools and workshop equipment so they last and work safely.",
          lesson: {
            objectives: [
              "Explain why tool maintenance matters",
              "Describe care tasks for different tool parts",
              "Store tools correctly after use",
            ],
            explanation: [
              "Tools and equipment are investments. A well-maintained tool is safer, more accurate and lasts longer; a neglected one becomes dangerous — loose hammer heads, cracked handles and blunt blades cause most workshop injuries.",
              "Wooden handles need regular sanding and oiling to prevent splinters, cracks and rot. Blades, chisels and drill bits must be kept sharp — a blunt tool needs more force and slips more easily. Moving parts such as hinges, gears and saw mechanisms need oil or grease to reduce friction and stop rust.",
              "Metal parts need protection from rust. Clean tools after use — sawdust and metal filings hold moisture — then wipe dry and apply a rust inhibitor or light oil. Wooden parts should stay dry and away from damp floors. Cutting edges should never be left where they can knock against other tools.",
              "Storage completes maintenance. Return each tool to its marked place on a rack or in a box, handles up and blades covered. Keep the workshop dry and ventilated. Before each use, inspect the tool: check handles for cracks, heads for looseness and blades for damage. Report damaged tools — never use them.",
            ],
            keyFacts: [
              {
                title: "Inspect",
                statement: "Check handles, heads and blades before every use.",
              },
              {
                title: "Clean",
                statement: "Remove dirt, dust and moisture after use.",
              },
              {
                title: "Sharpen",
                statement: "Keep blades and bits sharp for safe, accurate work.",
              },
              {
                title: "Oil",
                statement: "Lubricate moving parts and protect metal from rust.",
              },
              {
                title: "Store",
                statement: "Return tools to racks or boxes, dry and protected.",
              },
            ],
            workedExample: {
              problem:
                "A school workshop's chisels are blunt and the saw blades are rusty. List the maintenance tasks needed and explain why each matters.",
              steps: [
                "Sharpen chisels — blunt tools slip and cause injury.",
                "Clean and oil saw blades — removes rust and prevents corrosion.",
                "Check handles for cracks and store tools properly.",
              ],
              answer:
                "Sharpen chisels, clean and oil saw blades, inspect handles and store tools in racks",
            },
            commonMistakes: [
              "Using a tool with a loose or cracked handle — it can break mid-use",
              "Leaving tools on the floor or bench — they get damaged and cause trips",
              "Assuming oil makes tools slippery to use — oil is for moving parts and rust protection only",
            ],
            realLifeLink:
              "Kenyan carpenters and jua kali mechanics sharpen and oil tools daily — a well-oiled jembe lasts seasons while a neglected one rusts in weeks.",
            diagrams: [maintenanceTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Inspect-use-store",
              statement: "Check tools before use, clean after use and store them properly.",
            },
            {
              kind: "property",
              title: "Rust",
              statement: "Iron and steel corrode when exposed to moisture and air.",
            },
            {
              kind: "principle",
              title: "Sharpness",
              statement: "Sharp tools are safer and more accurate than blunt ones.",
            },
            {
              kind: "principle",
              title: "Lubrication",
              statement: "Oil reduces friction on moving parts and protects metal.",
            },
          ],
          questions: [
            q1(
              "pts7c-maint-01",
              "foundation",
              "Which part of a hammer should be checked for tightness before use?",
              mcq(
                ["The handle colour", "The head", "The grip tape", "The weight label"],
                1,
              ),
              "The head",
              ["A loose head can fly off during use.", "Recall inspection points."],
            ),
            q1(
              "pts7c-maint-02",
              "foundation",
              "Wooden tool handles should be maintained by ____.",
              mcq(
                ["painting them bright colours", "sanding and oiling", "soaking in water", "wrapping in cloth"],
                1,
              ),
              "sanding and oiling",
              ["Sanding removes splinters; oil prevents cracking.", "Recall handle care."],
            ),
            q1(
              "pts7c-maint-03",
              "foundation",
              "Why should saw blades be cleaned after cutting wood?",
              mcq(
                ["To make them colourful", "Sawdust and moisture cause rust", "To make them heavier", "To slow them down"],
                1,
              ),
              "Sawdust and moisture cause rust",
              ["Residue holds moisture leading to corrosion.", "Explain the reason."],
            ),
            q1(
              "pts7c-maint-04",
              "foundation",
              "Moving parts of machines need ____ to reduce friction.",
              mcq(
                ["paint", "oil or grease", "water", "sand"],
                1,
              ),
              "oil or grease",
              ["Lubrication reduces friction and wear.", "Recall lubrication."],
            ),
            q1(
              "pts7c-maint-05",
              "foundation",
              "Where should tools be stored after use?",
              mcq(
                ["On the floor", "Loose on the bench", "On racks or in boxes", "Under the bed"],
                2,
              ),
              "On racks or in boxes",
              ["Proper storage protects tools and prevents accidents.", "Recall storage rule."],
            ),
            q1(
              "pts7c-maint-06",
              "foundation",
              "A chisel with a cracked handle should be ____.",
              mcq(
                ["used carefully", "repaired or replaced before use", "thrown away immediately", "used only for soft wood"],
                1,
              ),
              "repaired or replaced before use",
              ["Damaged tools are unsafe and must not be used.", "Apply safety rule."],
            ),
            q1(
              "pts7c-maint-07",
              "foundation",
              "What causes metal tools to rust?",
              mcq(
                ["too much sunlight", "exposure to moisture and air", "being too sharp", "storing in racks"],
                1,
              ),
              "exposure to moisture and air",
              ["Rust is corrosion from moisture and oxygen.", "Recall rust cause."],
            ),
            q1(
              "pts7c-maint-08",
              "foundation",
              "Before using any tool, a maker should first ____.",
              mcq(
                ["clean the floor", "inspect it for damage", "oil the whole workshop", "sharpen all tools"],
                1,
              ),
              "inspect it for damage",
              ["Inspection catches cracks and loose parts.", "Recall first step."],
            ),
            q1(
              "pts7c-maint-09",
              "foundation",
              "Blades and drill bits should be kept ____ for safe and accurate work.",
              mcq(
                ["blunt", "sharp", "dirty", "oily"],
                1,
              ),
              "sharp",
              ["Sharp tools cut cleanly and are less likely to slip.", "Recall sharpness."],
            ),
            q1(
              "pts7c-maint-10",
              "foundation",
              "The workshop should be kept ____ to prevent tool damage and accidents.",
              mcq(
                ["dark and damp", "clean, dry and organised", "crowded and wet", "hot and stuffy"],
                1,
              ),
              "clean, dry and organised",
              ["Dry conditions prevent rust; organisation prevents trips.", "Recall environment care."],
            ),
            q1(
              "pts7c-maint-11",
              "standard",
              "Explain why a loose hammer head is dangerous and how to prevent it.",
              text([
                "the head can fly off during a strike injuring people; check tightness before use and never use a hammer with a loose head",
                "loose head flies off; inspect and do not use if loose",
              ]),
              "A loose head can detach and cause injury; inspect before use and do not use if loose",
              ["State the danger.", "State prevention."],
            ),
            q1(
              "pts7c-maint-12",
              "standard",
              "Describe the correct way to clean and store a hand saw after use.",
              text([
                "wipe off sawdust, dry the blade, oil lightly to prevent rust, and hang or place it in a rack with the teeth protected",
                "clean, dry, oil and store in a rack",
              ]),
              "Wipe clean, dry, oil the blade and store in a protected rack",
              ["List cleaning steps.", "State storage."],
            ),
            q1(
              "pts7c-maint-13",
              "standard",
              "Why is it important to sharpen chisels regularly?",
              text([
                "blunt chisels need more force and slip easily causing injury; sharp chisels cut accurately with controlled force",
                "sharp chisels are safer and cut accurately",
              ]),
              "Sharp chisels cut accurately with less force and are safer than blunt ones",
              ["Link bluntness to danger.", "State benefit of sharpness."],
            ),
            q1(
              "pts7c-maint-14",
              "standard",
              "A jembe's metal blade is rusting. Suggest two maintenance actions and explain each.",
              text([
                "clean off soil and dry the blade to remove moisture; apply oil or a rust inhibitor to protect the metal",
                "clean, dry and oil the blade",
              ]),
              "Clean and dry the blade, then oil it to prevent rust",
              ["Give two actions.", "Explain each."],
            ),
            q1(
              "pts7c-maint-15",
              "standard",
              "Compare the care needed for wooden and metal parts of a tool.",
              text([
                "wood needs sanding and oiling to prevent splinters and cracks; metal needs cleaning and rust protection from moisture",
                "wood: sand and oil; metal: clean and rust-proof",
              ]),
              "Wood needs sanding and oiling; metal needs cleaning and rust protection",
              ["Give wood care.", "Give metal care."],
            ),
            q1(
              "pts7c-maint-16",
              "standard",
              "Explain why tools should never be left loose on the workshop floor.",
              text([
                "they can be damaged by moisture and knocks, cause trips and falls, and become unfindable; proper storage keeps them safe and ready",
                "floor storage causes damage, trips and loss",
              ]),
              "Floor storage causes damage, trips and lost tools",
              ["List two risks.", "State the correct alternative."],
            ),
            bq({
              key: "pts7c-maint-17",
              difficulty: "standard",
              prompt:
                "A workshop has rusty saw blades, loose hammer heads and splintered wooden handles. List the maintenance action needed for each problem and why it matters.",
              answer: text([
                "rusty blades: clean and oil to stop rust; loose heads: tighten or replace for safety; splintered handles: sand and oil or replace to prevent injury",
                "oil blades, tighten heads, repair handles",
              ]),
              finalAnswer:
                "Clean and oil rusty blades, tighten loose heads, repair splintered handles",
              steps: [
                ["Match action to each problem", "Rust needs cleaning/oiling; loose heads need tightening; handles need sanding or repair.", "M1"],
                ["Explain why each matters", "Safety, accuracy and tool life.", "A1"],
              ],
            }),
            bq({
              key: "pts7c-maint-18",
              difficulty: "standard",
              prompt:
                "Design a simple daily tool-care routine for a school workshop. Include at least four tasks and state when each should be done.",
              answer: text([
                "before use: inspect tools; after use: clean and return to racks; weekly: oil moving parts and check for rust; monthly: sharpen blades",
                "inspect before use, clean after use, oil weekly, sharpen monthly",
              ]),
              finalAnswer:
                "Inspect before use, clean and store after use, oil weekly, sharpen monthly",
              steps: [
                ["List at least four tasks with timing", "Inspection, cleaning, lubrication, sharpening.", "M1"],
                ["Assign sensible frequency to each", "Daily/weekly/monthly as appropriate.", "A1"],
              ],
            }),
            q1(
              "pts7c-maint-19",
              "standard",
              "Why should cutting tools never be stored with their edges exposed?",
              text([
                "exposed edges can knock against other tools and dull or damage them; they also injure people reaching for tools",
                "edges get damaged and can cut people",
              ]),
              "Exposed edges get damaged and can injure people",
              ["State damage risk.", "State injury risk."],
            ),
            q1(
              "pts7c-maint-20",
              "standard",
              "A bicycle chain is stiff and squeaky. What maintenance does it need and why?",
              text([
                "clean the chain and apply lubricant to reduce friction; a clean oiled chain runs smoothly and lasts longer",
                "clean and oil the chain",
              ]),
              "Clean and lubricate the chain to reduce friction and wear",
              ["Identify needed action.", "Explain benefit."],
            ),
            q1(
              "pts7c-maint-21",
              "advanced",
              "Explain the relationship between tool maintenance and workshop safety, giving three examples.",
              text([
                "sharp tools need less force so slip less; inspected handles prevent breakage injuries; clean dry tools prevent rust-related failures and electrical faults",
                "sharp tools slip less, inspected handles prevent breakage, clean tools prevent failures",
              ]),
              "Maintenance prevents slip, breakage and failure injuries",
              ["Link each maintenance task to a hazard.", "Give three examples."],
            ),
            q1(
              "pts7c-maint-22",
              "advanced",
              "A school wants to reduce tool replacement costs. Propose a maintenance schedule for hand tools and justify how each task saves money.",
              text([
                "daily cleaning prevents rust; weekly oiling reduces wear; monthly sharpening extends blade life; proper storage prevents loss and damage",
                "clean daily, oil weekly, sharpen monthly, store properly",
              ]),
              "Clean daily, oil weekly, sharpen monthly and store properly to extend tool life",
              ["Give schedule.", "Link each to cost saving."],
            ),
            bq({
              key: "pts7c-maint-23",
              difficulty: "advanced",
              prompt:
                "Compare hand tools and power tools in terms of maintenance needs. Which requires more care and why?",
              answer: text([
                "power tools need more care: electrical safety checks, cord inspection and motor servicing; hand tools need cleaning, sharpening and rust protection but are simpler",
                "power tools need more care due to electrical and moving parts",
              ]),
              finalAnswer: "Power tools need more maintenance for electrical and mechanical safety",
              steps: [
                ["Compare maintenance demands", "Power tools have motors, cords and more parts.", "M1"],
                ["Conclude with justification", "More complex systems need more care.", "A1"],
              ],
            }),
            q1(
              "pts7c-maint-24",
              "advanced",
              "A rusted panga is brought to the workshop. Describe how you would restore it to safe working condition.",
              text([
                "clean off rust with a wire brush, sharpen the blade on a stone, oil the metal to prevent re-rusting, and check the handle is sound",
                "wire-brush rust, sharpen blade, oil metal, check handle",
              ]),
              "Remove rust, sharpen the blade, oil against corrosion and check the handle",
              ["List restoration steps in order.", "Cover cleaning, sharpening, protection and handle."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "measurement-and-marking-out",
          title: "Measurement and marking out",
          summary:
            "Use standard units and measuring tools to measure accurately and mark out work before cutting.",
          lesson: {
            objectives: [
              "State the standard units of length and their symbols",
              "Choose the right measuring tool for a task",
              "Explain why accurate marking out prevents waste",
            ],
            explanation: [
              "Measurement is the foundation of all technical work. Length is measured in millimetres (mm), centimetres (cm) and metres (m): 1 cm = 10 mm and 1 m = 100 cm. Accurate measurement means work fits together correctly and materials are not wasted.",
              "Different tools suit different jobs. A ruler measures short straight lengths precisely. A measuring tape measures longer distances flexibly. A marking gauge draws lines parallel to an edge at a set distance — essential for joints and grooves. A try square checks and marks right angles. A spirit level checks horizontal and vertical surfaces. Calipers measure small precise dimensions and thicknesses.",
              "Marking out means transferring measurements onto material before cutting. Mark clearly with a sharp pencil or marking knife, use a square for right angles, and always measure twice before cutting once. A vague or wrong mark wastes expensive material and ruins the product.",
              "Accuracy requires technique: read instruments at eye level to avoid parallax error, keep tools clean and undamaged, measure from a common edge, and check measurements against the plan. In production, templates and jigs hold parts in position so repeated pieces are identical.",
            ],
            keyFacts: [
              {
                title: "Units",
                statement: "1 cm = 10 mm; 1 m = 100 cm.",
              },
              {
                title: "Ruler",
                statement: "Short precise measurements.",
              },
              {
                title: "Measuring tape",
                statement: "Long flexible distances.",
              },
              {
                title: "Marking gauge",
                statement: "Parallel lines at set distance.",
              },
              {
                title: "Parallax",
                statement: "Reading error from viewing at an angle; avoid by eye-level reading.",
              },
            ],
            workedExample: {
              problem:
                "A learner must cut a wooden shelf exactly 45 cm long. Describe the steps to measure and mark it accurately.",
              steps: [
                "Place the ruler or tape at the board edge; read at eye level.",
                "Mark 45 cm clearly with a sharp pencil.",
                "Check the mark against the plan before cutting.",
              ],
              answer:
                "Measure 45 cm at eye level, mark clearly and check before cutting",
            },
            commonMistakes: [
              "Reading a ruler from the side — parallax error gives wrong measurements",
              "Using a worn or bent tape — inaccurate readings",
              "Cutting before double-checking the mark — wasted material",
            ],
            realLifeLink:
              "Kenyan carpenters mark out furniture with rulers, squares and marking gauges; a 2 mm error in a door means it will not fit the frame.",
            diagrams: [measurementTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Measurement",
              statement: "Comparing a quantity with a standard unit.",
            },
            {
              kind: "convention",
              title: "Units",
              statement: "Length uses millimetres, centimetres and metres (1 cm = 10 mm, 1 m = 100 cm).",
            },
            {
              kind: "principle",
              title: "Measure twice, cut once",
              statement: "Always verify measurements before cutting material.",
            },
            {
              kind: "principle",
              title: "Eye-level reading",
              statement: "Read instruments at eye level to avoid parallax error.",
            },
          ],
          questions: [
            q1(
              "pts7c-meas-01",
              "foundation",
              "How many millimetres are in 1 centimetre?",
              num(10, "mm"),
              "10 mm",
              ["1 cm = 10 mm.", "Recall unit conversion."],
            ),
            q1(
              "pts7c-meas-02",
              "foundation",
              "How many centimetres are in 1 metre?",
              num(100, "cm"),
              "100 cm",
              ["1 m = 100 cm.", "Recall unit conversion."],
            ),
            q1(
              "pts7c-meas-03",
              "foundation",
              "Which tool is best for measuring a short straight length like 15 cm?",
              mcq(
                ["Measuring tape", "Ruler", "Spirit level", "Marking gauge"],
                1,
              ),
              "Ruler",
              ["Rulers suit short precise measurements.", "Choose the right tool."],
            ),
            q1(
              "pts7c-meas-04",
              "foundation",
              "Which tool measures long distances flexibly, like the length of a classroom?",
              mcq(
                ["Ruler", "Try square", "Measuring tape", "Marking gauge"],
                2,
              ),
              "Measuring tape",
              ["Tapes extend for long distances.", "Choose the right tool."],
            ),
            q1(
              "pts7c-meas-05",
              "foundation",
              "A marking gauge is used to ____.",
              mcq(
                ["measure weight", "draw lines parallel to an edge", "cut wood", "check levels"],
                1,
              ),
              "draw lines parallel to an edge",
              ["It scribes lines at a set distance.", "Recall the gauge's use."],
            ),
            q1(
              "pts7c-meas-06",
              "foundation",
              "A try square checks whether an angle is ____.",
              mcq(
                ["45 degrees", "90 degrees (right angle)", "180 degrees", "30 degrees"],
                1,
              ),
              "90 degrees (right angle)",
              ["A square checks right angles.", "Recall the tool's purpose."],
            ),
            q1(
              "pts7c-meas-07",
              "foundation",
              "What does a spirit level check?",
              mcq(
                ["Weight", "Horizontal and vertical surfaces", "Temperature", "Volume"],
                1,
              ),
              "Horizontal and vertical surfaces",
              ["Levels show if surfaces are level or plumb.", "Recall the tool's use."],
            ),
            q1(
              "pts7c-meas-08",
              "foundation",
              "Why should a ruler be read at eye level?",
              mcq(
                ["It looks nicer", "To avoid parallax error", "To save time", "To measure faster"],
                1,
              ),
              "To avoid parallax error",
              ["Side viewing shifts the apparent position.", "Recall the technique."],
            ),
            q1(
              "pts7c-meas-09",
              "foundation",
              "The phrase 'measure twice, cut once' means ____.",
              mcq(
                ["cut the material in half", "check measurements carefully before cutting", "use two rulers", "measure in metres only"],
                1,
              ),
              "check measurements carefully before cutting",
              ["Double-checking prevents wasted material.", "Recall the rule."],
            ),
            q1(
              "pts7c-meas-10",
              "foundation",
              "Which unit is smallest for measuring length?",
              mcq(
                ["Metre", "Centimetre", "Millimetre", "Kilometre"],
                2,
              ),
              "Millimetre",
              ["mm < cm < m.", "Order the units."],
            ),
            q1(
              "pts7c-meas-11",
              "standard",
              "A board is 2.5 m long. Convert this to centimetres.",
              num(250, "cm"),
              "250 cm",
              ["2.5 m x 100 = 250 cm.", "Apply the conversion."],
            ),
            q1(
              "pts7c-meas-12",
              "standard",
              "Explain what parallax error is and how to avoid it when measuring.",
              text([
                "parallax error is a wrong reading from viewing the scale at an angle; read at eye level directly above the mark",
                "angle viewing causes error; read at eye level",
              ]),
              "Viewing at an angle shifts the apparent mark; read at eye level",
              ["Define parallax.", "State the fix."],
            ),
            q1(
              "pts7c-meas-13",
              "standard",
              "A carpenter needs to mark a line 3 cm from the edge of a board along its length. Which tool is ideal and why?",
              text([
                "a marking gauge — it draws a line parallel to the edge at a set distance",
                "marking gauge for parallel lines",
              ]),
              "A marking gauge draws a parallel line at the set distance",
              ["Match tool to task.", "Explain the reason."],
            ),
            q1(
              "pts7c-meas-14",
              "standard",
              "A learner measures a table as 120 cm with a tape. State this in metres.",
              num(1.2, "m"),
              "1.2 m",
              ["120 cm / 100 = 1.2 m.", "Apply the conversion."],
            ),
            q1(
              "pts7c-meas-15",
              "standard",
              "Why are templates and jigs used in production instead of marking out each piece by hand?",
              text([
                "they hold parts in the same position so every piece is identical and marking errors are reduced",
                "templates ensure identical, accurate repeated pieces",
              ]),
              "Templates ensure identical accurate pieces and reduce marking errors",
              ["Explain consistency benefit.", "Mention error reduction."],
            ),
            q1(
              "pts7c-meas-16",
              "standard",
              "Describe the correct technique for measuring a length with a ruler.",
              text([
                "place the zero end at one edge, keep the ruler flat, read the scale at eye level and note the nearest millimetre",
                "align zero, keep flat, read at eye level",
              ]),
              "Align zero, keep flat and read at eye level",
              ["List positioning steps.", "Include eye-level reading."],
            ),
            bq({
              key: "pts7c-meas-17",
              difficulty: "standard",
              prompt:
                "Match each task to the best tool: (a) measure 3 m of fabric, (b) check a door corner is square, (c) draw a line 5 mm from a board edge, (d) check if a shelf is level.",
              answer: text([
                "a measuring tape; b try square; c marking gauge; d spirit level",
                "tape, square, gauge, level",
              ]),
              finalAnswer: "Tape, try square, marking gauge, spirit level",
              steps: [
                ["Match each task to a tool", "Long distance = tape; right angle = square; offset line = gauge; level = spirit level.", "M1"],
                ["Give all four matches", "Correct tool for each task.", "A1"],
              ],
            }),
            bq({
              key: "pts7c-meas-18",
              difficulty: "standard",
              prompt:
                "A student cut a piece of wood 2 cm too short because she misread the ruler. Explain two ways she could have avoided the mistake.",
              answer: text([
                "read the ruler at eye level to avoid parallax error; measure twice and check against the plan before cutting",
                "eye-level reading and double-checking",
              ]),
              finalAnswer: "Read at eye level and verify the measurement before cutting",
              steps: [
                ["Identify first prevention", "Eye-level reading avoids parallax.", "M1"],
                ["Identify second prevention", "Double-check or re-measure before cutting.", "A1"],
              ],
            }),
            q1(
              "pts7c-meas-19",
              "standard",
              "A drawer must be exactly 45 cm wide to fit its frame. What are the consequences of a 2 mm error and how can it be caught?",
              text([
                "the drawer will not fit or will be loose; caught by measuring carefully, checking twice and test-fitting before final cutting",
                "drawer won't fit; double-check and test-fit",
              ]),
              "A 2 mm error prevents proper fit; catch it by careful double measurement and test-fitting",
              ["State consequence.", "State detection method."],
            ),
            q1(
              "pts7c-meas-20",
              "standard",
              "Why do technical drawings use standard units instead of vague terms like 'a bit long'?",
              text([
                "standard units give exact, reproducible measurements so anyone can make the same product correctly",
                "units give exact repeatable measurements",
              ]),
              "Standard units give exact repeatable measurements",
              ["Explain precision benefit.", "Mention reproducibility."],
            ),
            q1(
              "pts7c-meas-21",
              "advanced",
              "A furniture maker cuts ten identical chair legs. Explain how templates or a marking gauge improve quality compared to freehand measuring.",
              text([
                "templates hold each leg in the same position so all ten are identical; freehand measuring introduces small errors that accumulate",
                "templates ensure identical pieces; freehand has inconsistent errors",
              ]),
              "Templates produce identical pieces; freehand measurement varies",
              ["Explain consistency.", "Contrast with freehand error."],
            ),
            q1(
              "pts7c-meas-22",
              "advanced",
              "Calculate: a door frame needs two side pieces each 2.05 m and a top piece 0.9 m. Find the total length of timber needed in centimetres.",
              num(500, "cm"),
              "500 cm",
              ["2 x 2.05 m + 0.9 m = 5.0 m = 500 cm.", "Add lengths then convert."],
            ),
            bq({
              key: "pts7c-meas-23",
              difficulty: "advanced",
              prompt:
                "A workshop buys timber in 2.4 m lengths. A design needs five pieces of 45 cm each. Determine how many full lengths are needed and explain your working.",
              answer: text([
                "five x 45 cm = 225 cm = 2.25 m; one 2.4 m length is enough with 15 cm spare",
                "one length; 2.25 m needed, 15 cm spare",
              ]),
              finalAnswer: "One 2.4 m length (needs 2.25 m, 15 cm spare)",
              steps: [
                ["Calculate total needed", "5 x 45 cm = 225 cm = 2.25 m.", "M1"],
                ["Compare with stock length", "2.4 m > 2.25 m so one length suffices.", "A1"],
              ],
            }),
            q1(
              "pts7c-meas-24",
              "advanced",
              "Discuss why accurate measurement is a safety issue as well as a quality issue in technical work.",
              text([
                "wrong measurements can cause parts to fail under load, misaligned cuts can cause slips with sharp tools, and poor fits can make structures unsafe",
                "errors cause weak parts, slips and unsafe structures",
              ]),
              "Measurement errors weaken structures and cause unsafe working conditions",
              ["Link measurement to structural safety.", "Link to tool handling risk."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "food-preservation-techniques",
          title: "Food preservation techniques",
          summary:
            "Describe methods of preserving food — drying, smoking, canning, freezing, salting and fermentation — and their principles.",
          lesson: {
            objectives: [
              "Explain why food must be preserved",
              "Describe common preservation methods and their principles",
              "Choose a suitable preservation method for a given food",
            ],
            explanation: [
              "Food spoils because microbes — bacteria, moulds and yeasts — grow on it, especially in warm, moist conditions. Preservation slows or stops microbial growth, or uses chemicals and processes that make food unsafe for microbes, so food lasts longer without refrigeration.",
              "Drying removes water; microbes need moisture to grow. Maize, fish and mangoes are sun-dried in Kenya. Smoking combines drying with smoke chemicals that inhibit microbes — smoked fish and meat are common. Salting and sugaring draw water out of food by osmosis, preserving fish and making jam.",
              "Canning seals food in airtight containers after heating, stopping microbes entering — canned beans and milk are examples. Freezing slows microbial growth to almost zero — frozen vegetables and meat keep for months. Fermentation uses beneficial microbes to change food — sour milk, cheese and fermented porridge keep longer and gain new flavours.",
              "Choosing a method depends on the food, available equipment and storage conditions. Drying suits grains and fruits in sunny climates; smoking suits fish and meat; canning suits liquids and sauces; freezing suits perishables where power exists; fermentation suits milk and grains. Preservation also reduces food waste and supports food security.",
            ],
            keyFacts: [
              {
                title: "Spoilage",
                statement: "Microbes grow on food, especially when warm and moist.",
              },
              {
                title: "Drying",
                statement: "Removes water so microbes cannot grow.",
              },
              {
                title: "Smoking",
                statement: "Dries food and adds antimicrobial smoke.",
              },
              {
                title: "Canning",
                statement: "Airtight sealed container stops microbes entering.",
              },
              {
                title: "Fermentation",
                statement: "Beneficial microbes change food and inhibit spoilage.",
              },
            ],
            workedExample: {
              problem:
                "A Lake Victoria fish trader wants to keep fish for two weeks without refrigeration. Recommend a method and explain why it works.",
              steps: [
                "Smoking or salting removes water and adds chemicals that stop microbes.",
                "Both methods need no electricity and suit fish.",
              ],
              answer:
                "Smoking or salting — removes moisture and inhibits microbial growth",
            },
            commonMistakes: [
              "Thinking freezing kills microbes — it only slows them; spoiled food stays spoiled",
              "Leaving dried food uncovered — it reabsorbs moisture and spoils",
              "Believing all preserved food is safe — improper canning can grow dangerous bacteria",
            ],
            realLifeLink:
              "Kenyan mothers sun-dry maize and mangoes, smoke tilapia from Lake Victoria, and ferment milk into mursik — traditional preservation that cuts food waste.",
            diagrams: [preservationTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Food preservation",
              statement: "Methods that slow or stop microbial growth so food lasts longer.",
            },
            {
              kind: "principle",
              title: "Water activity",
              statement: "Microbes need moisture; drying and salting reduce available water.",
            },
            {
              kind: "principle",
              title: "Barrier protection",
              statement: "Sealed containers and airtight packaging keep microbes out.",
            },
            {
              kind: "principle",
              title: "Temperature control",
              statement: "Freezing and chilling slow microbial growth.",
            },
          ],
          questions: [
            q1(
              "pts7c-food-01",
              "foundation",
              "Food spoils mainly because of the growth of ____.",
              mcq(
                ["insects only", "microbes such as bacteria and moulds", "sunlight", "oxygen alone"],
                1,
              ),
              "microbes such as bacteria and moulds",
              ["Microbes decompose food.", "Recall the cause."],
            ),
            q1(
              "pts7c-food-02",
              "foundation",
              "Which preservation method removes water from food?",
              mcq(
                ["Canning", "Freezing", "Drying", "Fermentation"],
                2,
              ),
              "Drying",
              ["Drying removes moisture so microbes cannot grow.", "Identify the method."],
            ),
            q1(
              "pts7c-food-03",
              "foundation",
              "Smoked fish is preserved by ____.",
              mcq(
                ["adding lots of sugar", "drying plus smoke chemicals that stop microbes", "freezing solid", "boiling in oil"],
                1,
              ),
              "drying plus smoke chemicals that stop microbes",
              ["Smoke dries and adds antimicrobial compounds.", "Explain smoking."],
            ),
            q1(
              "pts7c-food-04",
              "foundation",
              "Food sealed in an airtight can is protected by ____.",
              mcq(
                ["keeping it warm", "stopping microbes from entering", "adding colour", "making it heavier"],
                1,
              ),
              "stopping microbes from entering",
              ["The seal is a barrier to microbes.", "Recall canning principle."],
            ),
            q1(
              "pts7c-food-05",
              "foundation",
              "Which method preserves food by cooling it to very low temperatures?",
              mcq(
                ["Drying", "Smoking", "Freezing", "Salting"],
                2,
              ),
              "Freezing",
              ["Freezing slows microbial growth to almost zero.", "Identify the method."],
            ),
            q1(
              "pts7c-food-06",
              "foundation",
              "Salt preserves fish by ____.",
              mcq(
                ["adding flavour only", "drawing water out of the fish", "killing all microbes instantly", "making it colder"],
                1,
              ),
              "drawing water out of the fish",
              ["Salt draws water out by osmosis, denying microbes moisture.", "Explain salting."],
            ),
            q1(
              "pts7c-food-07",
              "foundation",
              "Sour milk and cheese are examples of ____.",
              mcq(
                ["drying", "fermentation", "smoking", "canning"],
                1,
              ),
              "fermentation",
              ["Beneficial microbes change milk into sour milk and cheese.", "Identify the process."],
            ),
            q1(
              "pts7c-food-08",
              "foundation",
              "Why is preservation important in Kenya?",
              mcq(
                ["To make food taste better only", "To reduce food waste and make food last longer", "To increase food price", "To use less water"],
                1,
              ),
              "To reduce food waste and make food last longer",
              ["Preservation extends shelf life and cuts waste.", "Recall the benefit."],
            ),
            q1(
              "pts7c-food-09",
              "foundation",
              "Sun-dried mangoes are preserved mainly by ____.",
              mcq(
                ["removing water", "adding salt", "freezing", "sealing in cans"],
                0,
              ),
              "removing water",
              ["Drying removes moisture so microbes cannot grow.", "Identify the principle."],
            ),
            q1(
              "pts7c-food-10",
              "foundation",
              "Microbes grow best in conditions that are ____.",
              mcq(
                ["cold and dry", "warm and moist", "dark and empty", "sealed and frozen"],
                1,
              ),
              "warm and moist",
              ["Warmth and moisture favour microbial growth.", "Recall growth conditions."],
            ),
            q1(
              "pts7c-food-11",
              "standard",
              "Explain why dried maize keeps longer than fresh maize.",
              text([
                "drying removes water so microbes cannot grow and spoil it; fresh maize is moist and warm favouring spoilage",
                "less water means microbes cannot grow",
              ]),
              "Drying removes the moisture microbes need to grow",
              ["Link water removal to microbial growth.", "Contrast with fresh maize."],
            ),
            q1(
              "pts7c-food-12",
              "standard",
              "Compare drying and smoking as preservation methods.",
              text([
                "both remove moisture; smoking also adds chemicals from smoke that further inhibit microbes and adds flavour",
                "drying removes water; smoking adds antimicrobial smoke",
              ]),
              "Both remove moisture; smoking adds extra antimicrobial chemicals",
              ["State shared principle.", "State smoking's extra."],
            ),
            q1(
              "pts7c-food-13",
              "standard",
              "A farmer has fresh milk and no refrigerator. Suggest a preservation method and explain why it suits milk.",
              text([
                "fermentation into sour milk or ghee — beneficial microbes preserve it and it keeps without refrigeration",
                "ferment the milk",
              ]),
              "Fermentation — preserves milk without refrigeration",
              ["Choose method.", "Link to no-power condition."],
            ),
            q1(
              "pts7c-food-14",
              "standard",
              "Why should dried food be stored in sealed containers?",
              text([
                "to keep out moisture and microbes that would cause spoilage; uncovered dried food reabsorbs moisture and can grow mould",
                "sealed storage keeps out moisture and microbes",
              ]),
              "Sealed containers keep out moisture and microbes",
              ["Explain barrier function.", "Mention re-absorption risk."],
            ),
            q1(
              "pts7c-food-15",
              "standard",
              "Describe how canning preserves food.",
              text([
                "food is heated and sealed in an airtight container; the seal stops microbes entering while heating kills existing ones",
                "heat kills microbes and the seal keeps them out",
              ]),
              "Heating kills microbes and airtight sealing prevents recontamination",
              ["Explain heat step.", "Explain seal step."],
            ),
            q1(
              "pts7c-food-16",
              "standard",
              "What is a disadvantage of freezing as a preservation method in rural Kenya?",
              text([
                "it needs electricity or a freezer which many rural areas lack; it also only slows microbes rather than killing them",
                "needs power/electricity and only slows microbes",
              ]),
              "Requires electricity/freezer which may be unavailable; only slows microbes",
              ["State infrastructure need.", "State limitation."],
            ),
            bq({
              key: "pts7c-food-17",
              difficulty: "standard",
              prompt:
                "A fish trader at Lake Victoria wants to preserve fish for sale over two weeks without electricity. Recommend two methods and explain the principle behind each.",
              answer: text([
                "smoking — dries fish and smoke chemicals inhibit microbes; salting — draws water out by osmosis so microbes cannot grow",
                "smoking and salting, both remove moisture",
              ]),
              finalAnswer: "Smoking and salting — both remove moisture to stop microbes",
              steps: [
                ["Choose two suitable methods", "Smoking, salting or drying fit no-power conditions.", "M1"],
                ["Explain the principle of each", "Moisture removal and microbial inhibition.", "A1"],
              ],
            }),
            bq({
              key: "pts7c-food-18",
              difficulty: "standard",
              prompt:
                "Match each preserved food to its method: (a) jam, (b) frozen peas, (c) smoked sausage, (d) canned beans.",
              answer: text([
                "jam sugaring/preserving with sugar; frozen peas freezing; smoked sausage smoking; canned beans canning",
                "sugar, freezing, smoking, canning",
              ]),
              finalAnswer: "Jam sugaring, frozen peas freezing, sausage smoking, beans canning",
              steps: [
                ["Identify the method for each food", "Sugar preserves jam; cold preserves peas; smoke preserves sausage; sealed can preserves beans.", "M1"],
                ["Give all four matches", "Correct pairing for each.", "A1"],
              ],
            }),
            q1(
              "pts7c-food-19",
              "standard",
              "Why is fermentation considered both preservation and improvement of food?",
              text([
                "beneficial microbes change the food's flavour and texture while producing acids that prevent spoilage",
                "microbes improve flavour while acids prevent spoilage",
              ]),
              "Microbes improve flavour and texture while acids prevent spoilage",
              ["State preservation role.", "State improvement role."],
            ),
            q1(
              "pts7c-food-20",
              "standard",
              "Explain why food spoils faster in hot weather.",
              text([
                "heat speeds up microbial growth so bacteria and moulds multiply faster in warm conditions",
                "warmth accelerates microbial growth",
              ]),
              "Warmth accelerates microbial growth causing faster spoilage",
              ["Link temperature to microbial activity.", "Apply to hot weather."],
            ),
            q1(
              "pts7c-food-21",
              "advanced",
              "A school garden harvests tomatoes in large quantities. Compare drying, canning and freezing for preserving them, and recommend one for a school without electricity.",
              text([
                "freezing needs electricity so unavailable; canning needs sealed jars and heat; drying tomatoes in the sun needs only sunshine — recommend sun drying",
                "sun drying recommended — no electricity needed",
              ]),
              "Sun drying — requires no electricity or special equipment",
              ["Compare methods against constraints.", "Recommend with justification."],
            ),
            q1(
              "pts7c-food-22",
              "advanced",
              "Explain how osmosis helps preserve food with salt or sugar.",
              text([
                "salt or sugar draws water out of food cells by osmosis; the lower water content means microbes cannot grow",
                "salt/sugar draws water out so microbes lack moisture",
              ]),
              "Salt/sugar draws water out by osmosis, denying microbes moisture",
              ["Define osmosis in this context.", "Link water loss to preservation."],
            ),
            bq({
              key: "pts7c-food-23",
              difficulty: "advanced",
              prompt:
                "A family wants to preserve milk for a week in a village with no electricity. Design a preservation plan using fermentation and explain the science behind it.",
              answer: text([
                "ferment the milk into sour milk or churn into ghee; beneficial bacteria produce lactic acid which lowers pH and stops spoilage microbes",
                "ferment to sour milk or ghee; lactic acid prevents spoilage",
              ]),
              finalAnswer:
                "Ferment milk into sour milk/ghee; lactic acid prevents spoilage microbes",
              steps: [
                ["Choose a suitable method", "Fermentation needs no electricity.", "M1"],
                ["Explain the science", "Beneficial microbes produce acid that inhibits spoilage.", "A1"],
              ],
            }),
            q1(
              "pts7c-food-24",
              "advanced",
              "Discuss the advantages and disadvantages of traditional preservation methods (drying, smoking, salting) compared to modern refrigeration.",
              text([
                "traditional methods need no electricity and suit rural areas but take longer and may lose nutrients; refrigeration is fast and preserves texture but needs power and equipment",
                "traditional free and rural-suitable but slow; refrigeration fast but needs power",
              ]),
              "Traditional methods are cheap and rural-friendly but slower; refrigeration is faster but needs power",
              ["Give two points for each approach.", "Balanced comparison."],
            ),
          ],
        }),
      ],
    },
  ],
};
