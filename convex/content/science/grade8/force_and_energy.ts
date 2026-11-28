import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { IMG, flow, img, makeConcept, s, sim, table, vq } from "../_helpers.ts";

/* Grade 8 Integrated Science, Strand 3: Force and Energy.
 * Sub-strands: transformation of energy, pressure. Use g = 10 N/kg throughout. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string, tolerance?: number): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
  ...(tolerance !== undefined ? { tolerance } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/** Frozen solid-pressure diagram for questions that ask the learner to find the pressure. */
const solidQ = (force: number, area: number) =>
  sim(
    { kind: "pressure", mode: "solid", force, area, hideResult: true },
    { interactive: false },
  );

/** Frozen liquid-pressure diagram for questions that ask the learner to find the pressure. */
const liquidQ = (depth: number, density: number) =>
  sim(
    { kind: "pressure", mode: "liquid", depth, density, hideResult: true },
    { interactive: false },
  );

const sourcesPhoto = img(
  IMG.energySources,
  "A solar panel on a house roof with a wind turbine and a hydro dam in the distance",
  "Solar, wind and hydro are renewable sources of energy.",
);

/* ------------------------------------------------------------------ */
/* Transformation of energy                                            */
/* ------------------------------------------------------------------ */

const hydroFlow = flow(
  "Energy changes in a hydroelectric power station",
  [
    [
      "Water stored in dam",
      "Water held high up behind the dam wall has gravitational potential energy because of its height.",
    ],
    [
      "Water rushes down pipes",
      "As the water falls through large pipes, its potential energy changes to kinetic energy.",
    ],
    [
      "Turbine spins",
      "The fast-moving water pushes the turbine blades, so the kinetic energy of the water becomes kinetic energy of the turbine.",
    ],
    [
      "Generator makes electricity",
      "The turbine turns a generator, which changes kinetic energy into electrical energy.",
    ],
    [
      "Power lines carry electricity",
      "Electrical energy travels along cables to homes and industries, where it changes to light, heat and sound.",
    ],
  ],
  {
    caption:
      "Energy changes at a hydroelectric station such as Kindaruma on the Tana River.",
  },
);

const energyForms = makeConcept({
  slug: "forms-and-transformations-of-energy",
  title: "Forms and transformations of energy",
  summary:
    "Name the forms of energy, describe energy changes in everyday devices and state the law of conservation of energy.",
  lesson: {
    objectives: [
      "Identify chemical, electrical, light, heat, sound, kinetic, potential and nuclear energy",
      "Describe the energy changes in devices such as a torch, radio, charcoal jiko, solar panel and bicycle dynamo",
      "State the law of conservation of energy and use it to find unknown energy values",
    ],
    explanation: [
      "Energy is the ability to do work. It is measured in joules (J). Energy exists in different forms. Chemical energy is stored in food, charcoal, firewood and batteries. Electrical energy is carried by moving charges in a circuit. Light, heat and sound energy are given out by a bulb, a fire and a drum. Kinetic energy is the energy of moving objects, and potential energy is stored energy, for example in water held behind a dam or a stretched spring. Nuclear energy is stored in the nucleus of atoms and powers the Sun.",
      "Energy cannot be seen, but we notice it when it changes from one form to another. This is called energy transformation. In a torch, chemical energy in the cells changes to electrical energy and then to light and heat energy. In a radio, electrical energy changes to sound energy. In a charcoal jiko, chemical energy in the charcoal changes to heat and light energy. A solar panel changes light energy to electrical energy, and a bicycle dynamo changes kinetic energy to electrical energy, which lights the lamp.",
      "A hydroelectric power station shows a whole chain of changes: gravitational potential energy of the stored water becomes kinetic energy of falling water, then kinetic energy of the turbine, and finally electrical energy from the generator. A car engine changes the chemical energy in petrol or diesel into heat energy and then into kinetic energy that moves the car, with some lost as sound and heat.",
      "The law of conservation of energy states that energy cannot be created or destroyed. It can only change from one form to another. The total energy before a change equals the total energy after it. When a radio seems to 'lose' energy, the missing part has simply changed to heat that spreads into the air, which is not useful to us.",
    ],
    keyFacts: [
      {
        title: "Unit of energy",
        statement: "Energy is measured in joules (J).",
      },
      {
        title: "Torch",
        statement:
          "Chemical energy to electrical energy to light and heat energy.",
      },
      {
        title: "Law of conservation",
        statement:
          "Energy cannot be created or destroyed; it only changes form, so total energy stays the same.",
      },
    ],
    workedExample: {
      problem:
        "A lamp takes in 60 J of electrical energy each second. It gives out 6 J as light. Find the energy given out as heat and name the law you used.",
      steps: [
        "Total energy in = 60 J. By conservation, total energy out must also be 60 J.",
        "Heat = total - light = 60 - 6 = 54 J.",
        "The law used is the law of conservation of energy.",
      ],
      answer: "54 J as heat; law of conservation of energy",
    },
    commonMistakes: [
      "Saying energy is 'used up'; it only changes into other forms, often heat that spreads out",
      "Writing 'electricity' for a torch's first energy source; the cells store chemical energy",
      "Mixing up potential energy (stored) and kinetic energy (moving)",
    ],
    realLifeLink:
      "A bicycle dynamo on a boda boda lights the lamp only while the wheel turns. Kenyan homes use the same ideas with solar panels, jikos and electric lights every day.",
    diagrams: [
      hydroFlow,
      sim(
        { kind: "circuit", cells: 2, bulbs: 1, arrangement: "series" },
        {
          caption:
            "Chemical energy in the cells changes to electrical energy, then to light and heat in the bulb.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "law",
      title: "Law of conservation of energy",
      statement:
        "Energy cannot be created or destroyed. It can only change from one form to another.",
    },
    {
      kind: "definition",
      title: "Energy transformation",
      statement: "The change of energy from one form to another.",
    },
  ],
  questions: [
    vq({
      key: "sci8-energy-1",
      difficulty: "foundation",
      prompt:
        "A torch has two cells and one bulb, as in the circuit shown. Which energy changes take place when the torch is switched on?",
      diagram: sim(
        {
          kind: "circuit",
          cells: 2,
          bulbs: 1,
          arrangement: "series",
          hideResult: true,
        },
        { interactive: false },
      ),
      answer: mcq(
        [
          "Electrical to chemical to light",
          "Chemical to electrical to light and heat",
          "Light to electrical to heat",
          "Heat to chemical to sound",
        ],
        1,
      ),
      finalAnswer: "Chemical to electrical to light and heat",
      steps: [
        s(
          "Cells store chemical energy",
          "A battery stores energy in chemicals.",
          "B1",
        ),
        s(
          "Current flows, then the bulb glows",
          "Chemical becomes electrical, then light and heat.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-energy-2",
      difficulty: "foundation",
      prompt:
        "Study the flow chart for a hydroelectric power station. What happens at the step marked ?",
      diagram: flow("Hydroelectric power station", [
        ["Water stored in dam"],
        ["Water rushes down pipes"],
        ["?"],
        ["Generator makes electricity"],
      ]),
      answer: mcq(
        [
          "Water is heated by the Sun",
          "Moving water turns the turbine",
          "Wind blows the generator",
          "Petrol is burnt",
        ],
        1,
      ),
      finalAnswer: "Moving water turns the turbine",
      steps: [
        s(
          "Falling water has kinetic energy",
          "It pushes the turbine blades.",
          "M1",
        ),
        s(
          "The spinning turbine drives the generator",
          "This step comes before the generator.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-energy-3",
      difficulty: "standard",
      prompt:
        "Name the energy change that takes place in a solar panel on a roof, like the one in the photo.",
      diagram: sourcesPhoto,
      answer: text(
        "light to electrical",
        "light energy to electrical energy",
        "solar to electrical",
        "light energy into electrical energy",
        "light to electricity",
      ),
      finalAnswer: "Light energy to electrical energy",
      steps: [
        s("Sunlight falls on the panel", "The input is light energy.", "B1"),
        s(
          "The panel produces current",
          "The output is electrical energy.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-energy-4",
      difficulty: "standard",
      prompt:
        "Complete the table. What energy change (the cell marked ?) takes place in a bicycle dynamo?",
      diagram: table(
        ["Device", "Energy change"],
        [
          ["Radio", "Electrical to sound"],
          ["Charcoal jiko", "Chemical to heat and light"],
          ["Bicycle dynamo", "?"],
        ],
      ),
      answer: mcq(
        [
          "Chemical to electrical",
          "Kinetic to electrical",
          "Electrical to kinetic",
          "Light to electrical",
        ],
        1,
      ),
      finalAnswer: "Kinetic to electrical",
      steps: [
        s(
          "The turning wheel has kinetic energy",
          "The dynamo is driven by the moving wheel.",
          "M1",
        ),
        s(
          "The dynamo produces electricity",
          "Kinetic energy becomes electrical energy.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-energy-5",
      difficulty: "standard",
      prompt:
        "A stone has 80 J of gravitational potential energy at the top of a cliff. Ignoring air resistance, how much kinetic energy does it have just before it hits the ground?",
      answer: num(80, "J"),
      finalAnswer: "80 J",
      steps: [
        s(
          "Energy is conserved",
          "Total energy stays the same during the fall.",
          "M1",
        ),
        s(
          "Potential energy lost = kinetic energy gained = 80 J",
          "All the potential energy becomes kinetic.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-energy-6",
      difficulty: "advanced",
      prompt:
        "A radio takes in 20 J of electrical energy every second. It gives out 12 J as sound energy and the rest as heat. How much heat energy, in joules, does it give out each second?",
      answer: num(8, "J"),
      finalAnswer: "8 J",
      steps: [
        s(
          "Energy out = energy in = 20 J",
          "Law of conservation of energy.",
          "M1",
        ),
        s("$20-12=8$ J", "Heat is the energy that is not sound.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */

const biogasFlow = flow(
  "Making biogas from cow dung",
  [
    [
      "Mix dung and water",
      "Fresh cow dung is mixed with an equal amount of water and put into a digester tank.",
    ],
    [
      "Bacteria break it down",
      "With no air present, bacteria slowly decompose the waste and release gas.",
    ],
    [
      "Biogas collects",
      "The gas, mostly methane, rises and collects in the dome at the top of the digester.",
    ],
    [
      "Gas piped to cooker",
      "A pipe carries the gas to a cooker or lamp, where it burns and releases heat and light.",
    ],
    [
      "Slurry used as manure",
      "The leftover slurry is a rich fertiliser that farmers spread on their shambas.",
    ],
  ],
  { caption: "Biogas is a renewable fuel made from animal and plant waste." },
);

const sourcesEfficiency = makeConcept({
  slug: "energy-sources-efficiency-and-saving",
  title: "Energy sources, efficiency and saving energy",
  summary:
    "Classify energy sources as renewable or non-renewable, calculate efficiency and describe ways of saving energy.",
  lesson: {
    objectives: [
      "Give examples of renewable and non-renewable energy sources in Kenya",
      "Calculate efficiency using useful output divided by input times 100%",
      "Suggest ways of saving energy at home and school",
    ],
    explanation: [
      "A renewable energy source is replaced naturally, so it does not run out. Kenya has plenty: solar energy from the Sun, wind energy at the Lake Turkana Wind Power project, geothermal energy from hot rocks at Olkaria near Naivasha, hydro energy from dams on the Tana River, and biogas from animal dung. Non-renewable sources, such as petrol, diesel, coal and kerosene, take millions of years to form and will run out one day.",
      "Fossil fuels also give off carbon dioxide when they burn, which adds to global warming. Renewable sources are usually cleaner, but each has limits. Solar panels need sunshine, wind turbines need steady wind, and dams can flood farmland and fail in a drought. Geothermal power works day and night, which is why it gives Kenya a large share of its electricity.",
      "No machine changes all its input energy into useful energy. Some is always wasted, usually as heat. Efficiency tells us how good a device is at this. Efficiency = (useful energy output ÷ total energy input) × 100%. For example, a jiko that gives 600 J of useful heat from 2000 J of charcoal energy has an efficiency of 30%. Efficiency can never be more than 100%.",
      "We can save energy by switching off lights and appliances not in use, using energy-saving bulbs, using efficient jikos, insulating buildings, using solar water heaters, and walking or cycling for short trips. Saving energy lowers bills, protects forests and reduces pollution.",
    ],
    keyFacts: [
      {
        title: "Renewable",
        statement:
          "Solar, wind, geothermal, hydro, biogas and biomass are replaced naturally.",
      },
      {
        title: "Non-renewable",
        statement: "Petrol, diesel, coal and kerosene will run out.",
      },
      {
        title: "Efficiency",
        statement: "Efficiency = (useful output ÷ input) × 100%.",
      },
    ],
    workedExample: {
      problem:
        "A charcoal jiko receives 2000 J of chemical energy. 600 J heats the food. Calculate its efficiency.",
      steps: [
        "Efficiency = useful output ÷ input × 100%.",
        "$\\frac{600}{2000}\\times100=30$",
        "The remaining 1400 J is wasted as heat to the surroundings.",
      ],
      answer: "30%",
    },
    commonMistakes: [
      "Dividing input by output instead of output by input, giving a value above 100%",
      "Forgetting to multiply by 100 to write the answer as a percentage",
      "Thinking biogas or biomass can never run out of anything; they are renewable only if waste and trees are replaced",
    ],
    realLifeLink:
      "Kenya makes most of its electricity from geothermal at Olkaria, hydro and wind from Lake Turkana, so most of the power in your home socket is renewable.",
    diagrams: [sourcesPhoto, biogasFlow],
  },
  principles: [
    {
      kind: "formula",
      title: "Efficiency",
      statement:
        "Efficiency $=\\frac{\\text{useful output}}{\\text{input}}\\times100\\%$.",
    },
    {
      kind: "definition",
      title: "Renewable source",
      statement:
        "An energy source that is replaced naturally and does not run out.",
    },
  ],
  questions: [
    vq({
      key: "sci8-source-1",
      difficulty: "foundation",
      prompt:
        "The picture shows renewable energy sources. Which of these choices is a non-renewable source?",
      diagram: sourcesPhoto,
      answer: mcq(
        ["Solar energy", "Wind energy", "Diesel", "Flowing water"],
        2,
      ),
      finalAnswer: "Diesel",
      steps: [
        s(
          "Solar, wind and water are replaced naturally",
          "They are renewable.",
          "B1",
        ),
        s(
          "Diesel is a fossil fuel",
          "It takes millions of years to form.",
          "A1",
        ),
      ],
      notes: [
        "Diesel is not in the picture; it is the non-renewable option among the choices.",
      ],
    }),
    vq({
      key: "sci8-source-2",
      difficulty: "foundation",
      prompt:
        "Study the table. Which type of source is geothermal energy at Olkaria (the cell marked ?)?",
      diagram: table(
        ["Source", "Kenyan example", "Type"],
        [
          ["Wind", "Lake Turkana", "Renewable"],
          ["Geothermal", "Olkaria", "?"],
          ["Fossil fuel", "Petrol and diesel", "Non-renewable"],
        ],
      ),
      answer: mcq(["Non-renewable", "Renewable", "Nuclear", "Neither"], 1),
      finalAnswer: "Renewable",
      steps: [
        s(
          "Heat from inside the Earth is constantly produced",
          "It does not run out in human time.",
          "M1",
        ),
        s("Geothermal is renewable", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci8-source-3",
      difficulty: "standard",
      prompt:
        "A motor takes in 500 J of electrical energy and gives out 400 J of useful kinetic energy. Calculate its efficiency in per cent.",
      answer: num(80, "%"),
      finalAnswer: "80%",
      steps: [
        s(
          "Efficiency $=\\frac{\\text{useful output}}{\\text{input}}\\times100$",
          "Write the formula.",
          "M1",
        ),
        s("$\\frac{400}{500}\\times100=80$", "Substitute and calculate.", "A1"),
      ],
    }),
    vq({
      key: "sci8-source-4",
      difficulty: "standard",
      prompt:
        "Study the flow chart for making biogas. What happens at the step marked ?",
      diagram: flow("Making biogas", [
        ["Mix dung and water"],
        ["Bacteria break it down"],
        ["?"],
        ["Gas piped to cooker"],
      ]),
      answer: mcq(
        [
          "Biogas collects in the dome",
          "Petrol is added",
          "The mixture is boiled dry",
          "Sunlight turns the dung to gas",
        ],
        0,
      ),
      finalAnswer: "Biogas collects in the dome",
      steps: [
        s("Bacteria release methane gas", "The gas rises as it forms.", "M1"),
        s(
          "It collects before being piped away",
          "This step comes between decay and the pipe.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-source-5",
      difficulty: "standard",
      prompt:
        "A charcoal jiko receives 2000 J of energy from the burning charcoal. Only 600 J heats the food. What is the efficiency of the jiko?",
      answer: num(30, "%"),
      finalAnswer: "30%",
      steps: [
        s(
          "Efficiency $=\\frac{600}{2000}\\times100$",
          "Useful output divided by input.",
          "M1",
        ),
        s("$=30$%", "Calculate.", "A1"),
      ],
    }),
    vq({
      key: "sci8-source-6",
      difficulty: "advanced",
      prompt:
        "A machine is 75% efficient and gives out 150 J of useful energy. How much energy, in joules, was put into it?",
      answer: num(200, "J"),
      finalAnswer: "200 J (50 J is wasted)",
      steps: [
        s(
          "$75=\\frac{150}{\\text{input}}\\times100$",
          "Substitute into the efficiency formula.",
          "M1",
        ),
        s(
          "$\\text{input}=\\frac{150\\times100}{75}=200$ J",
          "Rearrange and calculate.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Pressure                                                            */
/* ------------------------------------------------------------------ */

const pressureSteps = flow(
  "Calculating pressure on a solid surface",
  [
    [
      "Find the force",
      "Write down the force pressing on the surface in newtons (N). For a person or object resting on the ground, this is its weight.",
    ],
    [
      "Find the area in m²",
      "Measure the area in contact with the surface. Change cm² to m² by dividing by 10 000.",
    ],
    [
      "Divide force by area",
      "Use P = F ÷ A. A larger force raises the pressure and a larger area lowers it.",
    ],
    ["State the unit", "Give the answer in pascals (Pa), where 1 Pa = 1 N/m²."],
  ],
  { caption: "Follow these steps for every pressure question." },
);

const solidPressure = makeConcept({
  slug: "pressure-in-solids",
  title: "Pressure in solids",
  summary:
    "Define pressure, use P = F ÷ A and explain why knives are sharp and tractor tyres are wide.",
  lesson: {
    objectives: [
      "Define pressure and state its unit, the pascal (Pa)",
      "Calculate pressure, force or area using $P=\\frac{F}{A}$",
      "Explain everyday examples where pressure is made large or small",
    ],
    explanation: [
      "Pressure is the force acting on each unit area of a surface. It tells us how concentrated a force is. The formula is $P=\\frac{F}{A}$, where $F$ is the force in newtons (N) and $A$ is the area in square metres (m²). The unit of pressure is the pascal (Pa), and 1 Pa = 1 N/m².",
      "For the same force, a smaller area gives a larger pressure. That is why a sharp knife cuts easily: the edge has a tiny area, so the pressure is very large. A nail is pointed so it can sink into wood, and a needle and a panga are sharp for the same reason. Pressure becomes greater too if the force increases while the area stays the same.",
      "For the same force, a larger area gives a smaller pressure. A tractor has wide tyres so its heavy weight spreads over a big area and it does not sink into soft soil. A camel's wide, flat feet stop it sinking into sand. Heavy school bags have wide straps for the same reason. A woman in thin high heels presses much harder on the floor than a person in flat shoes, though they weigh the same.",
      "To use the formula, make sure the area is in m². Convert from cm² by dividing by 10 000, because 1 m² = 100 cm × 100 cm = 10 000 cm². Rearranged, the formula gives $F=P\\times A$ and $A=\\frac{F}{P}$.",
    ],
    keyFacts: [
      {
        title: "Pressure formula",
        statement:
          "$P=\\frac{F}{A}$, with $P$ in pascals, $F$ in newtons and $A$ in m².",
      },
      {
        title: "Small area",
        statement: "Small area means large pressure (knife, nail, needle).",
      },
      {
        title: "Large area",
        statement:
          "Large area means small pressure (wide tyres, camel feet, snow shoes).",
      },
    ],
    workedExample: {
      problem:
        "A block weighing 600 N rests on a sponge with a contact area of 0.03 m². Find the pressure on the sponge.",
      diagram: solidQ(600, 0.03),
      steps: ["$P=\\frac{F}{A}$", "$P=\\frac{600}{0.03}=20\\,000$ Pa"],
      answer: "20 000 Pa",
    },
    commonMistakes: [
      "Using area in cm² without converting to m²",
      "Saying a sharp knife has more force; the force is the same, the area is smaller",
      "Writing the unit as N or N/m instead of Pa or N/m²",
    ],
    realLifeLink:
      "A farmer's tractor with wide tyres can work in a muddy shamba without sinking, while a person in stilettos sinks easily into soft soil.",
    diagrams: [
      sim(
        { kind: "pressure", mode: "solid", force: 600, area: 0.03 },
        {
          caption:
            "Increase the force or shrink the area and watch the pressure rise.",
        },
      ),
      pressureSteps,
    ],
  },
  principles: [
    { kind: "formula", title: "Pressure", statement: "$P=\\frac{F}{A}$." },
    {
      kind: "definition",
      title: "Pascal",
      statement:
        "1 pascal is a pressure of 1 newton on each square metre: 1 Pa = 1 N/m².",
    },
  ],
  questions: [
    vq({
      key: "sci8-press-1",
      difficulty: "foundation",
      prompt:
        "A block exerts a force of 600 N on a sponge over an area of 0.03 m², as shown. Find the pressure on the sponge.",
      diagram: solidQ(600, 0.03),
      answer: num(20000, "Pa"),
      finalAnswer: "20 000 Pa",
      steps: [
        s("$P=\\frac{F}{A}$", "Write the formula.", "M1"),
        s(
          "$P=\\frac{600}{0.03}=20\\,000$ Pa",
          "Substitute with the unit.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-press-2",
      difficulty: "foundation",
      prompt:
        "Why does a sharp knife cut better than a blunt knife when the same force is applied?",
      answer: mcq(
        [
          "Its edge has a small area, so the pressure is large",
          "Its edge has a large area, so the pressure is large",
          "It has less weight",
          "It reduces the force",
        ],
        0,
      ),
      finalAnswer: "Its edge has a small area, so the pressure is large",
      steps: [
        s(
          "Same force, smaller area",
          "$P=\\frac{F}{A}$, so smaller $A$ gives larger $P$.",
          "M1",
        ),
        s("Larger pressure cuts the food", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci8-press-3",
      difficulty: "standard",
      prompt:
        "A tractor weighs 30 000 N. Its four wide tyres touch the ground over a total area of 1.5 m². Calculate the pressure it exerts on the ground.",
      answer: num(20000, "Pa"),
      finalAnswer: "20 000 Pa",
      steps: [
        s("$P=\\frac{F}{A}$", "Weight is the force.", "M1"),
        s("$P=\\frac{30\\,000}{1.5}=20\\,000$ Pa", "Substitute.", "A1"),
      ],
    }),
    vq({
      key: "sci8-press-4",
      difficulty: "standard",
      prompt:
        "A boy weighs 500 N. The area of one foot is 0.02 m². Find the pressure he exerts on the ground when he stands on one foot.",
      answer: num(25000, "Pa"),
      finalAnswer: "25 000 Pa (twice the pressure of standing on two feet)",
      steps: [
        s(
          "$P=\\frac{F}{A}$ with $A=0.02$ m²",
          "Only one foot touches the ground.",
          "M1",
        ),
        s("$P=\\frac{500}{0.02}=25\\,000$ Pa", "Calculate.", "A1"),
      ],
    }),
    vq({
      key: "sci8-press-5",
      difficulty: "standard",
      prompt:
        "Study the flow chart for finding pressure. What is done at the step marked ?",
      diagram: flow("Calculating pressure", [
        ["Find the force"],
        ["Find the area in m²"],
        ["?"],
        ["State the unit in Pa"],
      ]),
      answer: mcq(
        [
          "Multiply force by area",
          "Divide area by force",
          "Divide force by area",
          "Add force and area",
        ],
        2,
      ),
      finalAnswer: "Divide force by area",
      steps: [
        s("Pressure is force on each unit area", "$P=\\frac{F}{A}$.", "M1"),
        s("Divide force by area", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci8-press-6",
      difficulty: "advanced",
      prompt:
        "A woman weighing 500 N stands on one stiletto heel of area 2 cm². Change the area to m², then find the pressure under the heel in pascals.",
      answer: num(2500000, "Pa"),
      finalAnswer: "2 500 000 Pa",
      steps: [
        s(
          "$2\\text{ cm}^2=\\frac{2}{10\\,000}=0.0002$ m²",
          "Convert cm² to m².",
          "B1",
        ),
        s("$P=\\frac{500}{0.0002}$", "Substitute into $P=\\frac{F}{A}$.", "M1"),
        s("$P=2\\,500\\,000$ Pa", "Calculate.", "A1"),
      ],
      notes: [
        "This is far larger than the pressure under a tractor tyre, which is why stilettos damage floors.",
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */

const crushingCanFlow = flow(
  "Crushing-can experiment",
  [
    [
      "Heat water in the can",
      "A little water is boiled in an open metal can until steam fills the can.",
    ],
    [
      "Steam drives out air",
      "The steam pushes most of the air out of the can, so the can is now mostly full of steam.",
    ],
    [
      "Seal and cool",
      "The can is quickly sealed with a stopper (or turned upside down in cold water) and cooled.",
    ],
    [
      "Steam condenses",
      "The steam changes back to water droplets, which take up very little space.",
    ],
    [
      "Pressure inside drops",
      "Very little gas is left inside, so the pressure inside is much lower than outside.",
    ],
    [
      "Air pressure crushes the can",
      "The higher atmospheric pressure outside pushes on the can walls and crushes it.",
    ],
  ],
  { caption: "This experiment shows that atmospheric pressure is large." },
);

const brakeFlow = flow(
  "How a hydraulic brake works",
  [
    [
      "Driver presses pedal",
      "The driver's foot pushes a small piston in the master cylinder.",
    ],
    [
      "Pressure passes through fluid",
      "The brake fluid cannot be squashed, so the pressure is transmitted equally in all directions through the fluid.",
    ],
    [
      "Large pistons are pushed",
      "The same pressure acts on the larger pistons at each wheel, giving a much bigger force.",
    ],
    [
      "Brake pads grip",
      "The pistons push pads against the wheel, and friction slows the vehicle.",
    ],
  ],
  { caption: "A hydraulic system multiplies force using a liquid." },
);

const liquidPressure = makeConcept({
  slug: "pressure-in-liquids-and-air",
  title: "Pressure in liquids and air",
  summary:
    "Use P = h × ρ × g for liquids, explain atmospheric pressure and describe simple hydraulic machines.",
  lesson: {
    objectives: [
      "State that liquid pressure increases with depth, acts in all directions and depends on density",
      "Calculate liquid pressure using $P=h\\rho g$ with $g=10$ N/kg",
      "Explain atmospheric pressure using a crushing can, a drinking straw and a syringe",
      "Describe how hydraulic brakes and lifts work",
    ],
    explanation: [
      "A liquid has weight, so it presses on the container and on anything in it. Liquid pressure increases with depth, acts in all directions and is the same at the same depth. It also depends on the density of the liquid: for the same depth, mercury (very dense) gives more pressure than water. If holes are made at different heights in a tall can of water, the lowest jet shoots out furthest. This is why dam walls are thicker at the base, and why water tanks are raised high on towers so water flows fast from taps.",
      "Liquid pressure is calculated using $P=h\\rho g$, where $h$ is depth in metres, $\\rho$ (rho) is density in kg/m³ and $g=10$ N/kg. Water has density 1000 kg/m³, oil about 800 kg/m³ and mercury 13 600 kg/m³. At 5 m under water, $P=5\\times1000\\times10=50\\,000$ Pa.",
      "The air around the Earth also has weight, and it produces atmospheric pressure of about 100 000 Pa at sea level. We do not feel it because the fluids inside our bodies push outwards equally. Atmospheric pressure makes a drinking straw work: sucking removes air from the straw, and the higher pressure on the drink's surface pushes liquid up. It also holds rubber suckers on smooth walls and fills a syringe when the plunger is drawn out. In the crushing can experiment, lower pressure inside lets the pressure outside crush the can.",
      "A liquid cannot be squashed, and pressure applied to it is passed on equally in all directions. A hydraulic machine uses this. A small force on a small piston creates a pressure $P=\\frac{F}{A}$ that acts on a large piston, giving a large force $F=P\\times A$. This is how hydraulic brakes stop a matatu and how a garage lift raises a car.",
    ],
    keyFacts: [
      {
        title: "Liquid pressure",
        statement:
          "$P=h\\rho g$ with $g=10$ N/kg; pressure increases with depth and density.",
      },
      {
        title: "Atmospheric pressure",
        statement:
          "About 100 000 Pa at sea level; it supports straws, suckers and syringes.",
      },
      {
        title: "Hydraulics",
        statement:
          "Pressure is passed equally through a liquid, so a small force on a small piston gives a large force on a large piston.",
      },
    ],
    workedExample: {
      problem:
        "A diver is 6 m below the surface of Lake Victoria (water density 1000 kg/m³). Find the pressure due to the water.",
      diagram: liquidQ(6, 1000),
      steps: ["$P=h\\rho g$", "$P=6\\times1000\\times10=60\\,000$ Pa"],
      answer: "60 000 Pa",
    },
    commonMistakes: [
      "Forgetting to multiply by $g=10$ N/kg",
      "Saying liquid pressure depends on the shape or width of the container; it depends on depth and density",
      "Thinking a straw 'sucks' the drink up; air pressure pushes it up",
    ],
    realLifeLink:
      "Water towers in Kenyan towns stand high so that water reaches taps with enough pressure, and garages in Nairobi use hydraulic jacks to lift vehicles.",
    diagrams: [
      sim(
        { kind: "pressure", mode: "liquid", depth: 5, density: 1000 },
        {
          caption:
            "Change the depth and the liquid and watch the jets and the pressure.",
        },
      ),
      crushingCanFlow,
      brakeFlow,
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Liquid pressure",
      statement: "$P=h\\rho g$, with $g=10$ N/kg.",
    },
    {
      kind: "property",
      title: "Liquid pressure",
      statement:
        "Increases with depth, acts in all directions and is equal at the same depth.",
    },
    {
      kind: "principle",
      title: "Hydraulic machines",
      statement:
        "Pressure applied to a liquid is transmitted equally through it, so $\\frac{F_1}{A_1}=\\frac{F_2}{A_2}$.",
    },
  ],
  questions: [
    vq({
      key: "sci8-liquid-1",
      difficulty: "foundation",
      prompt:
        "Find the pressure due to water (density 1000 kg/m³) at a depth of 5 m, as shown. Use $g=10$ N/kg.",
      diagram: liquidQ(5, 1000),
      answer: num(50000, "Pa"),
      finalAnswer: "50 000 Pa",
      steps: [
        s("$P=h\\rho g$", "Write the formula.", "M1"),
        s(
          "$P=5\\times1000\\times10=50\\,000$ Pa",
          "Substitute with the unit.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-liquid-2",
      difficulty: "foundation",
      prompt: "The wall of a dam is thicker at the base than at the top. Why?",
      answer: mcq(
        [
          "Water pressure increases with depth",
          "Water pressure is the same everywhere",
          "The water is hotter at the base",
          "Thick walls make water lighter",
        ],
        0,
      ),
      finalAnswer: "Water pressure increases with depth",
      steps: [
        s("$P=h\\rho g$", "Pressure depends on depth $h$.", "M1"),
        s(
          "The base is deepest, so it feels the greatest pressure",
          "It needs the strongest wall.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-liquid-3",
      difficulty: "standard",
      prompt:
        "A water tank stands on a tower so the water surface is 8 m above a tap. Find the water pressure at the tap (density of water 1000 kg/m³, $g=10$ N/kg).",
      diagram: liquidQ(8, 1000),
      answer: num(80000, "Pa"),
      finalAnswer: "80 000 Pa",
      steps: [
        s("$P=h\\rho g$", "Write the formula.", "M1"),
        s("$P=8\\times1000\\times10=80\\,000$ Pa", "Substitute.", "A1"),
      ],
    }),
    vq({
      key: "sci8-liquid-4",
      difficulty: "standard",
      prompt:
        "Study the flow chart for the crushing can experiment. What happens at the step marked ?",
      diagram: flow("Crushing-can experiment", [
        ["Heat water in the can"],
        ["Steam drives out air"],
        ["Seal and cool"],
        ["?"],
        ["Pressure inside drops"],
        ["Air pressure crushes the can"],
      ]),
      answer: mcq(
        [
          "The steam condenses into water",
          "More air enters the can",
          "The can melts",
          "The water freezes at once",
        ],
        0,
      ),
      finalAnswer: "The steam condenses into water",
      steps: [
        s(
          "Cooling turns steam back to water",
          "Condensation takes up very little space.",
          "M1",
        ),
        s(
          "Pressure inside falls",
          "This lets atmospheric pressure crush the can.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-liquid-5",
      difficulty: "standard",
      prompt: "What makes a drink rise up a drinking straw when you suck?",
      answer: mcq(
        [
          "Suction pulls the liquid with a force",
          "Atmospheric pressure on the drink pushes it up",
          "Gravity pulls it upwards",
          "The straw heats the drink",
        ],
        1,
      ),
      finalAnswer: "Atmospheric pressure on the drink pushes it up",
      steps: [
        s(
          "Sucking removes air from the straw",
          "Pressure inside the straw falls.",
          "M1",
        ),
        s(
          "Higher atmospheric pressure on the drink pushes it up",
          "Conclusion.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-liquid-6",
      difficulty: "advanced",
      prompt:
        "In a hydraulic lift, a force of 100 N is applied to a small piston of area 0.002 m². The large piston has an area of 0.04 m². Find the force on the large piston.",
      answer: num(2000, "N"),
      finalAnswer: "2000 N",
      steps: [
        s(
          "Pressure $=\\frac{F}{A}=\\frac{100}{0.002}=50\\,000$ Pa",
          "Find the pressure in the liquid.",
          "M1",
        ),
        s(
          "Pressure is the same on the large piston",
          "Liquids transmit pressure equally.",
          "M1",
        ),
        s(
          "$F=P\\times A=50\\,000\\times0.04=2000$ N",
          "Force on the large piston.",
          "A1",
        ),
      ],
    }),
  ],
});

export const forceAndEnergy8: StrandSeed = {
  slug: "force-and-energy",
  title: "Force and Energy",
  subStrands: [
    {
      slug: "transformation-of-energy",
      title: "Transformation of energy",
      description:
        "Forms of energy, energy changes in devices, conservation of energy, renewable and non-renewable sources, efficiency and saving energy.",
      concepts: [energyForms, sourcesEfficiency],
    },
    {
      slug: "pressure",
      title: "Pressure",
      description:
        "Pressure in solids, liquids and air, the pressure formulas and applications such as hydraulic brakes.",
      concepts: [solidPressure, liquidPressure],
    },
  ],
};
