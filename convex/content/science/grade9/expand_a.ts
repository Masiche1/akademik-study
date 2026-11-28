import type { StrandSeed } from "../../types.ts";
import {
  IMG,
  bq,
  flow,
  img,
  makeConcept,
  mcq,
  net,
  num,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import { waterCycle, waterCycleMissing } from "../cycles.ts";

/* ------------------------------------------------------------------ */
/* Strand 4 (extension): Heat and the Environment.                     */
/* KICD Grade 9 Integrated Science topics not covered by the three     */
/* existing strands: heat and temperature, heat transfer, water and    */
/* waste management, and air pollution with the greenhouse effect.     */
/* ------------------------------------------------------------------ */

/* ================================================================== */
/* Sub-strand 1: Heat and Temperature                                  */
/* ================================================================== */

const heatImg = img(
  IMG.heatTransfer,
  "Heat travelling by conduction, convection and radiation",
  "The three ways heat moves from a hot body to a cold one.",
);

const heatBasics = makeConcept({
  slug: "heat-temperature-and-expansion",
  title: "Heat, temperature and expansion",
  summary:
    "Distinguish heat from temperature, use units and conversions, apply Q = mcΔT and explain thermal expansion.",
  lesson: {
    objectives: [
      "Distinguish heat (energy in transit) from temperature (average kinetic energy of particles)",
      "Use the Celsius, kelvin and Fahrenheit scales and convert between them",
      "Calculate heat energy with $Q=mc\\Delta T$",
      "Explain thermal expansion of solids, liquids and gases with examples",
    ],
    explanation: [
      "Heat is energy that flows from a hotter body to a colder body because of the temperature difference. It is measured in joules (J). Temperature is a measure of how hot or cold a body is — it measures the average kinetic energy of the particles in the body. Two bodies at the same temperature do not exchange heat.",
      "Temperature is measured with a thermometer. The Celsius scale fixes 0 °C at the freezing point of water and 100 °C at its boiling point. The kelvin scale is the SI scale: 0 K is absolute zero. To convert, $K = °C + 273$ and $°C = K - 273$. The Fahrenheit scale is used mainly in some countries; water freezes at 32 °F and boils at 212 °F.",
      "The heat energy needed to raise the temperature of a body is $Q = mc\\Delta T$, where $m$ is mass in kilograms, $c$ is the specific heat capacity in J/kg °C, and $\\Delta T$ is the temperature change. Specific heat capacity is the heat needed to raise 1 kg of a substance by 1 °C. Water has a very high value, about 4200 J/kg °C, so it needs a lot of energy to warm up and releases a lot when it cools.",
      "When a substance is heated its particles gain energy and move further apart, so it expands. Solids expand least, liquids more, and gases most. This explains gaps in railway tracks, sagging telephone wires in hot weather, the liquid rising in a thermometer and cracks that appear in roads in the sun.",
    ],
    keyFacts: [
      {
        title: "Heat vs temperature",
        statement:
          "Heat is energy in transit (joules); temperature is average particle kinetic energy (°C or K).",
      },
      {
        title: "Kelvin conversion",
        statement: "$K = °C + 273$; $°C = K - 273$.",
      },
      {
        title: "Heat energy",
        statement: "$Q = mc\\Delta T$; water $c = 4200$ J/kg °C.",
      },
      {
        title: "Expansion",
        statement: "Gases expand most, then liquids, then solids.",
      },
    ],
    workedExample: {
      problem:
        "How much heat is needed to raise the temperature of 0.5 kg of water by 20 °C? (c of water = 4200 J/kg °C)",
      steps: [
        "$Q = mc\\Delta T$",
        "$Q = 0.5 \\times 4200 \\times 20$",
        "$Q = 42\\,000$ J",
      ],
      answer: "42 000 J",
    },
    commonMistakes: [
      "Saying heat and temperature are the same thing",
      "Forgetting to add 273 when converting °C to kelvin",
      "Using grams instead of kilograms in $Q=mc\\Delta T$, which gives an answer 1000 times too small",
    ],
    realLifeLink:
      "Water is used to cool car engines because its high specific heat capacity lets it absorb a lot of heat without warming much. KSh 250 for a bag of ice shows how much energy it takes to melt ice into water.",
    diagrams: [
      heatImg,
      table(
        ["Substance", "c (J/kg °C)"],
        [
          ["Water", "4200"],
          ["Ice", "2100"],
          ["Aluminium", "900"],
          ["Iron", "450"],
          ["Copper", "400"],
        ],
        "Specific heat capacities of common substances",
      ),
    ],
  },
  principles: [
    { kind: "formula", title: "Heat energy", statement: "$Q=mc\\Delta T$." },
    {
      kind: "definition",
      title: "Heat",
      statement: "Energy in transit due to a temperature difference.",
    },
    {
      kind: "convention",
      title: "Temperature scales",
      statement: "$K=°C+273$; absolute zero is 0 K = -273 °C.",
    },
  ],
  questions: [
    q1(
      "is9a-heat-01",
      "foundation",
      "Heat can best be described as:",
      mcq(
        [
          "A measure of how hot a body is",
          "Energy that flows from a hotter body to a colder body",
          "The average speed of particles in a substance",
          "The amount of matter in a body",
        ],
        1,
      ),
      "Energy that flows from a hotter body to a colder body",
      [
        "Heat flows because of a temperature difference.",
        "Recall the definition of heat.",
      ],
    ),
    q1(
      "is9a-heat-02",
      "foundation",
      "The SI unit of temperature is:",
      mcq(["Celsius, °C", "Fahrenheit, °F", "Kelvin, K", "Joule, J"], 2),
      "Kelvin (K)",
      ["Kelvin is the SI temperature scale.", "Recall SI units."],
    ),
    q1(
      "is9a-heat-03",
      "foundation",
      "Which instrument is used to measure temperature?",
      text(["thermometer", "a thermometer", "clinical thermometer"]),
      "Thermometer",
      ["A thermometer measures temperature.", "Name the instrument."],
    ),
    q1(
      "is9a-heat-04",
      "foundation",
      "Heat energy is measured in:",
      mcq(["Joules, J", "Metres, m", "Kilograms, kg", "Seconds, s"], 0),
      "Joules (J)",
      [
        "Heat is a form of energy measured in joules.",
        "Recall the unit of energy.",
      ],
    ),
    q1(
      "is9a-heat-05",
      "foundation",
      "Convert 37 °C to kelvin.",
      num(310, "K"),
      "310 K",
      ["K = °C + 273 = 37 + 273 = 310.", "Add 273 to the Celsius value."],
    ),
    q1(
      "is9a-heat-06",
      "foundation",
      "When heated by the same amount, which state of matter expands the most?",
      mcq(["Solid", "Liquid", "Gas", "All expand equally"], 2),
      "Gas",
      [
        "Gas particles are far apart and move freely, so gases expand most.",
        "Compare particle spacing in the three states.",
      ],
    ),
    q1(
      "is9a-heat-07",
      "foundation",
      "Gaps are left between railway tracks mainly because:",
      mcq(
        [
          "Rails are weak and bend easily",
          "Rails expand when heated by the sun",
          "Trains need space to stop",
          "Rails contract when they get hot",
        ],
        1,
      ),
      "Rails expand when heated by the sun",
      [
        "Metals expand on heating, so gaps allow expansion without bending the track.",
        "Link gaps to thermal expansion.",
      ],
    ),
    q1(
      "is9a-heat-08",
      "foundation",
      "The specific heat capacity of a substance is:",
      mcq(
        [
          "The heat needed to raise 1 kg of it by 1 °C",
          "The total heat in a body",
          "The temperature of a body",
          "The mass of a body",
        ],
        0,
      ),
      "The heat needed to raise 1 kg of the substance by 1 °C",
      [
        "Specific heat capacity is defined per kilogram per degree.",
        "Recall the definition.",
      ],
    ),
    q1(
      "is9a-heat-09",
      "foundation",
      "How much heat is needed to raise 1 kg of water by 10 °C? (c of water = 4200 J/kg °C)",
      num(42000, "J"),
      "42 000 J",
      ["Q = mcΔT = 1 × 4200 × 10 = 42 000 J.", "Apply the heat formula."],
    ),
    q1(
      "is9a-heat-10",
      "foundation",
      "Which substance needs the most heat to raise the same mass by the same temperature?",
      mcq(["Copper", "Iron", "Water", "Aluminium"], 2),
      "Water",
      [
        "Water has the highest specific heat capacity of the four.",
        "Compare specific heat capacities.",
      ],
    ),
    q1(
      "is9a-heat-11",
      "foundation",
      "Which of these is a good conductor of heat?",
      mcq(["Wood", "Plastic", "Copper", "Wool"], 2),
      "Copper",
      [
        "Metals such as copper conduct heat well.",
        "Recall conductors vs insulators.",
      ],
    ),
    q1(
      "is9a-heat-12",
      "foundation",
      "Saucepan handles are made of plastic or wood mainly because these materials are:",
      mcq(
        [
          "Good conductors of heat",
          "Bad conductors of heat (insulators)",
          "Very heavy",
          "Transparent",
        ],
        1,
      ),
      "Bad conductors of heat (insulators)",
      [
        "Insulators stop heat reaching the hand.",
        "Link handle material to insulation.",
      ],
    ),
    q1(
      "is9a-heat-13",
      "standard",
      "Which statement correctly distinguishes heat from temperature?",
      mcq(
        [
          "Heat and temperature are the same thing",
          "Heat is energy in transit; temperature is the average kinetic energy of particles",
          "Temperature is measured in joules",
          "Heat cannot exist without mass",
        ],
        1,
      ),
      "Heat is energy in transit; temperature is the average kinetic energy of particles",
      [
        "Heat is energy; temperature measures particle motion.",
        "Distinguish the two quantities.",
      ],
    ),
    q1(
      "is9a-heat-15",
      "standard",
      "The liquid in a thermometer rises when heated because:",
      mcq(
        [
          "The liquid boils",
          "The liquid expands more than the glass tube",
          "The glass tube shrinks",
          "The liquid turns into gas",
        ],
        1,
      ),
      "The liquid expands more than the glass tube",
      [
        "Liquids expand more than solids for the same temperature rise.",
        "Explain why the column rises.",
      ],
    ),
    q1(
      "is9a-heat-16",
      "standard",
      "Calculate the heat needed to raise the temperature of 0.5 kg of iron by 60 °C. (c of iron = 450 J/kg °C)",
      num(13500, "J"),
      "13 500 J",
      [
        "Q = mcΔT = 0.5 × 450 × 60 = 13 500 J.",
        "Apply the formula with mass in kg.",
      ],
    ),
    q1(
      "is9a-heat-17",
      "standard",
      "A bi-metallic strip bends towards the metal that:",
      mcq(
        [
          "Expands the most on heating",
          "Expands the least on heating",
          "Is the heaviest",
          "Conducts heat fastest",
        ],
        1,
      ),
      "Expands the least on heating",
      [
        "The metal that expands less becomes the shorter, outer side of the bend.",
        "Understand how a bimetallic strip works.",
      ],
    ),
    q1(
      "is9a-heat-18",
      "standard",
      "When a liquid changes to a gas on heating, the process is called:",
      mcq(["Condensation", "Freezing", "Boiling or evaporation", "Melting"], 2),
      "Boiling or evaporation",
      [
        "Liquid to gas is evaporation (slow) or boiling (throughout the liquid).",
        "Recall change of state names.",
      ],
    ),
    q1(
      "is9a-heat-20",
      "standard",
      "Saucepans are usually made of aluminium or copper mainly because these metals:",
      mcq(
        [
          "Are poor conductors of heat",
          "Are good conductors and spread heat evenly",
          "Do not expand when heated",
          "Are very light",
        ],
        1,
      ),
      "Are good conductors and spread heat evenly",
      [
        "Good conductors transfer heat quickly through the pan.",
        "Link metal choice to conductivity.",
      ],
    ),
    bq({
      key: "is9a-heat-22",
      difficulty: "standard",
      prompt:
        "From the table of specific heat capacities, which substance absorbs the most heat for the same mass and temperature rise?",
      diagram: table(
        ["Substance", "c (J/kg °C)"],
        [
          ["Copper", "400"],
          ["Iron", "450"],
          ["Aluminium", "900"],
          ["Water", "4200"],
        ],
        "Specific heat capacities",
      ),
      answer: mcq(["Copper", "Iron", "Aluminium", "Water"], 3),
      finalAnswer: "Water",
      steps: [
        [
          "Q = mcΔT, so for the same m and ΔT the largest Q comes from the largest c.",
          "Identify the relationship.",
          "M1",
        ],
        [
          "Water has c = 4200 J/kg °C, the largest value in the table.",
          "Read the table.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9a-heat-23",
      "standard",
      "Temperature is a measure of:",
      mcq(
        [
          "The total heat in a body",
          "The average kinetic energy of the particles",
          "The mass of a body",
          "The volume of a body",
        ],
        1,
      ),
      "The average kinetic energy of the particles",
      [
        "Higher temperature means faster average particle motion.",
        "Recall the particle model.",
      ],
    ),
    q1(
      "is9a-heat-25",
      "standard",
      "0 °C is equal to:",
      num(273, "K"),
      "273 K",
      ["K = °C + 273, so 0 °C = 273 K.", "Apply the conversion."],
    ),
    q1(
      "is9a-heat-26",
      "standard",
      "Convert 80 °C to kelvin.",
      num(353, "K"),
      "353 K",
      ["K = 80 + 273 = 353.", "Add 273."],
    ),
    q1(
      "is9a-heat-27",
      "standard",
      "Heat always flows:",
      mcq(
        [
          "From cold to hot",
          "From hot to cold",
          "Only through metals",
          "Only in liquids",
        ],
        1,
      ),
      "From hot to cold",
      [
        "Heat flows down the temperature gradient.",
        "Recall the direction of heat flow.",
      ],
    ),
    q1(
      "is9a-heat-28",
      "standard",
      "Name the instrument used to measure the temperature of a patient's body.",
      text(["clinical thermometer", "thermometer", "mercury thermometer"]),
      "Clinical thermometer",
      [
        "A clinical thermometer measures body temperature.",
        "Name the instrument.",
      ],
    ),
    q1(
      "is9a-heat-31",
      "advanced",
      "Calculate the heat needed to raise 2 kg of water from 15 °C to 65 °C. (c of water = 4200 J/kg °C)",
      num(420000, "J"),
      "420 000 J",
      [
        "ΔT = 65 - 15 = 50 °C; Q = 2 × 4200 × 50 = 420 000 J.",
        "Find ΔT first, then apply Q = mcΔT.",
      ],
    ),
    bq({
      key: "is9a-heat-32",
      difficulty: "advanced",
      prompt:
        "Equal masses of iron (c = 450 J/kg °C) and water (c = 4200 J/kg °C) receive the same amount of heat. Which one shows the greater temperature rise, and why?",
      answer: text([
        "iron",
        "lower specific heat capacity",
        "iron warms faster",
      ]),
      finalAnswer: "Iron, because its specific heat capacity is lower",
      steps: [
        [
          "From Q = mcΔT, ΔT = Q / (mc); for the same Q and m, ΔT depends only on c.",
          "Rearrange the formula.",
          "M1",
        ],
        [
          "Iron has the smaller c, so its temperature rise is larger.",
          "Compare the specific heat capacities.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9a-heat-33",
      "advanced",
      "Two bodies are at the same temperature. One has twice the mass of the other. Which contains more internal energy?",
      mcq(
        [
          "They are equal",
          "The larger body",
          "The smaller body",
          "Cannot be compared",
        ],
        1,
      ),
      "The larger body",
      [
        "Internal energy grows with the number of particles, i.e. mass.",
        "Relate internal energy to mass.",
      ],
    ),
    q1(
      "is9a-heat-34",
      "advanced",
      "Calculate the heat needed to raise 0.25 kg of copper by 100 °C. (c of copper = 400 J/kg °C)",
      num(10000, "J"),
      "10 000 J",
      ["Q = 0.25 × 400 × 100 = 10 000 J.", "Apply Q = mcΔT."],
    ),
    q1(
      "is9a-heat-35",
      "advanced",
      "A block of copper and a block of iron have the same mass. Which statement is correct?",
      mcq(
        [
          "Copper has the higher specific heat capacity",
          "Iron has the higher specific heat capacity",
          "They have the same specific heat capacity",
          "Specific heat capacity does not depend on the substance",
        ],
        1,
      ),
      "Iron has the higher specific heat capacity (450 vs 400 J/kg °C)",
      [
        "Compare c values: iron 450, copper 400 J/kg °C.",
        "Recall or compare the table values.",
      ],
    ),
    bq({
      key: "is9a-heat-36",
      difficulty: "advanced",
      prompt:
        "Explain why water is used as a coolant in car engines and in hot-water bottles.",
      answer: text([
        "high specific heat capacity",
        "absorbs a lot of heat",
        "keeps engine cool / stays warm",
      ]),
      finalAnswer:
        "Water's high specific heat capacity lets it absorb and release large amounts of heat",
      steps: [
        [
          "Water has a very high specific heat capacity (4200 J/kg °C).",
          "State the relevant property.",
          "B1",
        ],
        [
          "In the engine it absorbs heat without warming much, keeping the engine cool.",
          "Explain the engine use.",
          "A1",
        ],
        [
          "In a hot-water bottle it releases heat slowly, staying warm for a long time.",
          "Explain the bottle use.",
          "A1",
        ],
      ],
    }),
  ],
});

const heatTransfer = makeConcept({
  slug: "conduction-convection-and-radiation",
  title: "Conduction, convection and radiation",
  summary:
    "Identify the three modes of heat transfer, explain how each works and analyse the vacuum flask.",
  lesson: {
    objectives: [
      "Name and define the three modes of heat transfer",
      "Give examples and state the medium needed for each mode",
      "Explain how a vacuum flask (thermos) reduces heat loss",
      "Explain natural convection currents such as sea breezes",
    ],
    explanation: [
      "There are three ways heat moves: conduction, convection and radiation. Conduction is the transfer of heat through a material without the material moving — particles pass energy to neighbouring particles by collision. It happens mainly in solids, and metals are the best conductors because their free electrons carry energy quickly.",
      "Convection is the transfer of heat by the movement of the heated fluid itself. When water or air is heated it expands, becomes less dense and rises; cooler, denser fluid sinks to take its place, forming a convection current. This is how heat spreads in liquids and gases. Radiation is the transfer of heat by infrared waves. It needs no medium and travels through a vacuum — it is how the Sun's heat reaches the Earth.",
      "A vacuum flask reduces all three modes: the double-walled glass has a vacuum between the walls, which stops conduction and convection; the silvered surfaces reflect radiation; and the stopper is made of an insulator.",
      "Convection also explains sea and land breezes. In daytime the land heats faster than the sea, so warm air over the land rises and cooler sea air moves in — a sea breeze. At night the sea is warmer than the land, so the pattern reverses into a land breeze.",
    ],
    keyFacts: [
      {
        title: "Conduction",
        statement:
          "Heat through a material without movement of the material; best in metals.",
      },
      {
        title: "Convection",
        statement: "Heat by movement of heated fluid; cannot occur in solids.",
      },
      {
        title: "Radiation",
        statement:
          "Heat as infrared waves; needs no medium, travels through vacuum.",
      },
      {
        title: "Vacuum flask",
        statement:
          "Vacuum stops conduction and convection; silvering reflects radiation.",
      },
    ],
    workedExample: {
      problem:
        "A metal spoon left in hot soup becomes hot while its wooden handle stays cool. Explain.",
      steps: [
        "Heat from the soup enters the metal spoon by conduction.",
        "Metals are good conductors, so energy passes quickly along the spoon.",
        "Wood is a poor conductor (insulator), so little heat reaches the handle.",
      ],
      answer:
        "Conduction carries heat along the metal spoon; wood insulates the handle",
    },
    commonMistakes: [
      "Thinking convection can happen in solids",
      "Saying radiation needs air to travel through",
      "Thinking the vacuum in a flask conducts heat",
    ],
    realLifeLink:
      "A solar cooker, a car radiator, a thermos flask and a sea breeze all depend on understanding the three modes of heat transfer.",
    diagrams: [
      heatImg,
      flow(
        "How a vacuum flask keeps drinks hot or cold",
        [
          [
            "Double walls with vacuum",
            "There is almost no air or material between the two glass walls, so heat cannot pass by conduction or convection.",
          ],
          [
            "Silvered surfaces",
            "The shiny inner surfaces reflect infrared radiation back into the drink instead of letting it escape.",
          ],
          [
            "Insulating stopper",
            "The cork or plastic stopper is a bad conductor, reducing conduction through the top.",
          ],
          [
            "Result",
            "Heat loss by all three modes is reduced, so the drink stays hot (or cold) for hours.",
          ],
        ],
        {
          caption:
            "Each part of the flask is designed to block one or more modes of heat transfer.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Conduction",
      statement: "Heat transfer through a material by particle collisions.",
    },
    {
      kind: "definition",
      title: "Convection",
      statement: "Heat transfer by movement of the heated fluid.",
    },
    {
      kind: "definition",
      title: "Radiation",
      statement: "Heat transfer by infrared waves; needs no medium.",
    },
  ],
  questions: [
    q1(
      "is9a-tran-01",
      "foundation",
      "Which of these is NOT a mode of heat transfer?",
      mcq(["Conduction", "Convection", "Radiation", "Evaporation"], 3),
      "Evaporation",
      [
        "Evaporation is a change of state, not a mode of heat transfer.",
        "List the three modes.",
      ],
    ),
    q1(
      "is9a-tran-02",
      "foundation",
      "Conduction of heat occurs mainly in:",
      mcq(["Gases", "Liquids", "Solids", "Vacuum"], 2),
      "Solids",
      [
        "Particles in solids are close and pass energy by collisions.",
        "Compare particle arrangement.",
      ],
    ),
    q1(
      "is9a-tran-03",
      "foundation",
      "Convection of heat occurs in:",
      mcq(
        ["Solids only", "Fluids (liquids and gases)", "Vacuum", "Metals only"],
        1,
      ),
      "Fluids (liquids and gases)",
      [
        "Fluids can flow, forming convection currents.",
        "Recall where convection happens.",
      ],
    ),
    q1(
      "is9a-tran-04",
      "foundation",
      "Radiation of heat:",
      mcq(
        [
          "Needs a material medium",
          "Travels only through solids",
          "Needs no medium and travels through vacuum",
          "Occurs only in metals",
        ],
        2,
      ),
      "Needs no medium and travels through vacuum",
      [
        "Infrared waves are electromagnetic waves.",
        "Recall the nature of radiation.",
      ],
    ),
    q1(
      "is9a-tran-05",
      "foundation",
      "A metal spoon placed in hot soup becomes hot because heat is transferred by:",
      mcq(["Radiation", "Convection", "Conduction", "Evaporation"], 2),
      "Conduction",
      ["Heat moves along the solid metal by conduction.", "Identify the mode."],
    ),
    q1(
      "is9a-tran-06",
      "foundation",
      "The inner wall of a vacuum flask is silvered mainly to:",
      mcq(
        [
          "Absorb radiation",
          "Reflect radiation",
          "Conduct heat faster",
          "Let heat escape",
        ],
        1,
      ),
      "Reflect radiation",
      [
        "Shiny surfaces reflect infrared radiation back into the drink.",
        "Understand the flask design.",
      ],
    ),
    q1(
      "is9a-tran-07",
      "foundation",
      "Which is the best conductor of heat?",
      mcq(["Wood", "Aluminium", "Plastic", "Air"], 1),
      "Aluminium",
      [
        "Metals are good conductors; aluminium is used in cooking pots.",
        "Compare materials.",
      ],
    ),
    q1(
      "is9a-tran-08",
      "foundation",
      "Warm air rising above a radiator is an example of:",
      text(["convection", "convection current"]),
      "Convection",
      ["Heated fluid moves — that is convection.", "Name the mode."],
    ),
    q1(
      "is9a-tran-09",
      "foundation",
      "On a hot day at the coast, the breeze usually blows:",
      mcq(
        [
          "From the land towards the sea",
          "From the sea towards the land",
          "Only upwards",
          "Only downwards",
        ],
        1,
      ),
      "From the sea towards the land (sea breeze)",
      [
        "Land heats faster, warm air rises, cool sea air moves in.",
        "Explain the sea breeze.",
      ],
    ),
    q1(
      "is9a-tran-10",
      "foundation",
      "Heat travels fastest through a:",
      mcq(["Wooden spoon", "Metal spoon", "Plastic ruler", "Rubber band"], 1),
      "Metal spoon",
      ["Metals are the best conductors of heat.", "Compare materials."],
    ),
    q1(
      "is9a-tran-11",
      "foundation",
      "You can feel the heat from a fire without touching it mainly because heat reaches you by:",
      mcq(
        [
          "Conduction",
          "Convection",
          "Radiation",
          "Conduction and convection only",
        ],
        2,
      ),
      "Radiation",
      [
        "Infrared radiation travels through air without contact.",
        "Identify the mode.",
      ],
    ),
    q1(
      "is9a-tran-12",
      "foundation",
      "Woollen clothes keep us warm mainly because:",
      mcq(
        [
          "Wool generates heat",
          "Trapped air between fibres is a poor conductor",
          "Wool reflects all radiation",
          "Wool is a metal",
        ],
        1,
      ),
      "Trapped air is a poor conductor of heat",
      [
        "Air is an insulator; fibres trap it to slow heat loss.",
        "Explain insulation.",
      ],
    ),
    bq({
      key: "is9a-tran-13",
      difficulty: "standard",
      prompt:
        "Identify the mode of heat transfer in each: (a) a hot iron pressing clothes, (b) water boiling in a pot, (c) the Sun warming the Earth.",
      answer: text([
        "conduction, convection, radiation",
        "conduction convection radiation",
      ]),
      finalAnswer: "(a) conduction, (b) convection, (c) radiation",
      steps: [
        [
          "Iron to cloth: solid-to-solid transfer with no bulk movement — conduction.",
          "Match mode to process a.",
          "A1",
        ],
        [
          "Boiling water: heated water circulates — convection.",
          "Match mode to process b.",
          "A1",
        ],
        [
          "Sun to Earth through space — radiation.",
          "Match mode to process c.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9a-tran-14",
      "standard",
      "The vacuum between the walls of a thermos flask reduces heat loss by:",
      mcq(
        [
          "Conduction only",
          "Convection only",
          "Both conduction and convection",
          "Radiation only",
        ],
        2,
      ),
      "Both conduction and convection",
      [
        "No matter means no particle conduction and no fluid convection.",
        "Recall vacuum properties.",
      ],
    ),
    q1(
      "is9a-tran-15",
      "standard",
      "Which surface absorbs heat radiation best?",
      mcq(
        ["Shiny white", "Dull black", "Shiny silver", "Transparent glass"],
        1,
      ),
      "Dull black",
      [
        "Dull dark surfaces are good absorbers (and emitters) of radiation.",
        "Compare surfaces.",
      ],
    ),
    q1(
      "is9a-tran-16",
      "standard",
      "Which surface is the best reflector of heat radiation?",
      mcq(["Dull black", "Dull grey", "Shiny silver", "Rough brown"], 2),
      "Shiny silver",
      [
        "Shiny light-coloured surfaces reflect radiation well.",
        "Compare surfaces.",
      ],
    ),
    q1(
      "is9a-tran-17",
      "standard",
      "Electric heaters are often placed near the floor because warm air:",
      mcq(
        [
          "Sinks and stays at the floor",
          "Rises by convection and spreads through the room",
          "Cannot move",
          "Only moves by radiation",
        ],
        1,
      ),
      "Rises by convection and spreads through the room",
      [
        "Heated air expands, becomes less dense and rises.",
        "Explain heater placement.",
      ],
    ),
    bq({
      key: "is9a-tran-18",
      difficulty: "standard",
      prompt:
        "State three features of a vacuum flask and the mode of heat transfer each one reduces.",
      answer: text([
        "vacuum between walls conduction convection",
        "silvered walls radiation",
        "insulating stopper conduction",
      ]),
      finalAnswer:
        "Vacuum walls (conduction/convection), silvered surfaces (radiation), insulating stopper (conduction)",
      steps: [
        [
          "Vacuum between double walls stops conduction and convection.",
          "Feature 1 and its modes.",
          "A1",
        ],
        [
          "Silvered surfaces reflect infrared radiation.",
          "Feature 2 and its mode.",
          "A1",
        ],
        [
          "Insulating stopper reduces conduction through the top.",
          "Feature 3 and its mode.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9a-tran-20",
      "standard",
      "Desert nights become very cold quickly mainly because the ground loses heat by:",
      mcq(["Conduction only", "Radiation", "Convection only", "Reflection"], 1),
      "Radiation",
      [
        "The ground radiates heat to the cold night sky.",
        "Identify the loss mode.",
      ],
    ),
    bq({
      key: "is9a-tran-22",
      difficulty: "standard",
      prompt: "Compare conduction and convection in two ways.",
      answer: text([
        "conduction no movement of material convection movement",
        "conduction mainly solids convection fluids",
      ]),
      finalAnswer:
        "Conduction: no bulk movement, best in solids; convection: heated fluid moves, occurs in fluids",
      steps: [
        [
          "Conduction passes energy through a material without the material moving.",
          "Define conduction.",
          "B1",
        ],
        [
          "Convection transfers heat by the movement of the heated fluid, which occurs in liquids and gases.",
          "Define convection and give its medium.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9a-tran-23",
      "standard",
      "Which material is the best heat insulator?",
      mcq(["Copper", "Fur", "Aluminium", "Steel"], 1),
      "Fur",
      [
        "Fur traps air, a poor conductor, so it insulates well.",
        "Identify the insulator.",
      ],
    ),
    q1(
      "is9a-tran-25",
      "standard",
      "In an open fire, the smoke and hot air rising carry heat upwards by:",
      mcq(["Conduction", "Convection", "Radiation only", "Reflection"], 1),
      "Convection",
      [
        "Hot gases expand, rise and carry heat with them.",
        "Identify the mode.",
      ],
    ),
    q1(
      "is9a-tran-27",
      "standard",
      "Radiators are often painted black or dark in colour because dark surfaces:",
      mcq(
        [
          "Reflect radiation",
          "Absorb and emit radiation better",
          "Are better conductors",
          "Do not conduct heat",
        ],
        1,
      ),
      "Absorb and emit radiation better",
      [
        "Dull dark surfaces radiate heat efficiently.",
        "Link colour to radiation.",
      ],
    ),
    bq({
      key: "is9a-tran-28",
      difficulty: "standard",
      prompt: "Explain how a sea breeze forms on a hot day.",
      answer: text([
        "land heats faster",
        "warm air rises",
        "cool sea air moves in",
      ]),
      finalAnswer:
        "Land heats faster, warm air rises and cool sea air blows in",
      steps: [
        [
          "Land heats faster than the sea in daytime.",
          "Compare heating of land and sea.",
          "B1",
        ],
        [
          "Warm air over the land expands, becomes less dense and rises.",
          "Explain the rising air.",
          "M1",
        ],
        [
          "Cooler, denser air from the sea moves in to replace it — a sea breeze.",
          "Complete the current.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9a-tran-31",
      "advanced",
      "Which combination of flask features would give the BEST insulation?",
      mcq(
        [
          "Single wall, silvered outside, metal stopper",
          "Double walls with vacuum, silvered inside surfaces, insulating stopper",
          "Double walls with air, black inner surfaces, metal stopper",
          "Single wall, black inside, cork stopper",
        ],
        1,
      ),
      "Vacuum double walls, silvered inside surfaces and an insulating stopper",
      [
        "Each feature must block one or more modes of heat transfer.",
        "Evaluate the design as a whole.",
      ],
    ),
    bq({
      key: "is9a-tran-32",
      difficulty: "advanced",
      prompt:
        "A metal rail and a wooden rail are left in the same place on a cold morning. The metal rail feels colder than the wood. Explain.",
      answer: text([
        "metal conducts heat away faster",
        "wood is an insulator",
        "same temperature",
      ]),
      finalAnswer:
        "Both are at the same temperature, but metal conducts heat away from the hand faster",
      steps: [
        [
          "Both rails are at the same temperature as the surroundings.",
          "State that temperature is equal.",
          "B1",
        ],
        [
          "Metal is a good conductor, so it draws heat from your hand quickly, making it feel colder.",
          "Explain conduction from skin.",
          "A1",
        ],
        [
          "Wood is a poor conductor (insulator), so little heat leaves the hand.",
          "Contrast with wood.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9a-tran-33",
      "advanced",
      "The fins on a car engine radiator are designed to:",
      mcq(
        [
          "Block radiation completely",
          "Increase surface area for heat loss by convection and radiation",
          "Make the engine heavier",
          "Stop air from entering",
        ],
        1,
      ),
      "Increase surface area for heat loss",
      [
        "Larger surface lets more heat escape to the air.",
        "Relate fins to heat transfer.",
      ],
    ),
    bq({
      key: "is9a-tran-34",
      difficulty: "advanced",
      prompt:
        "Describe how you would design a flask to keep a drink hot for the longest time, naming each part and its function.",
      answer: text([
        "vacuum between walls",
        "silvered surfaces",
        "insulating lid or stopper",
      ]),
      finalAnswer:
        "Double walls with vacuum, silvered inner surfaces and an insulating stopper/lid",
      steps: [
        [
          "Double glass walls with a vacuum between them stop conduction and convection.",
          "Design feature 1.",
          "M1",
        ],
        [
          "Silvered inner surfaces reflect infrared radiation.",
          "Design feature 2.",
          "M1",
        ],
        [
          "An insulating stopper or lid reduces conduction through the opening.",
          "Design feature 3.",
          "A1",
        ],
      ],
      notes: [
        "Award marks for any three correct design features with their functions.",
      ],
    }),
    q1(
      "is9a-tran-35",
      "advanced",
      "Two identical pieces of cloth, one black and one white, are left in the sun. Which warms faster and why?",
      mcq(
        [
          "The white cloth, because it reflects more heat",
          "The black cloth, because dark surfaces absorb radiation better",
          "Both warm at the same rate",
          "The white cloth, because it conducts heat better",
        ],
        1,
      ),
      "The black cloth, because dark surfaces absorb radiation better",
      [
        "Absorption of radiation depends on surface colour.",
        "Apply surface properties.",
      ],
    ),
    bq({
      key: "is9a-tran-36",
      difficulty: "advanced",
      prompt:
        "Explain why it is better to place a heater at floor level and insulate the ceiling of a room, in terms of convection and radiation.",
      answer: text([
        "heated air rises by convection",
        "warm air collects near ceiling",
        "insulation reduces radiation loss",
      ]),
      finalAnswer:
        "Heated air rises by convection to warm the room; ceiling insulation reduces radiated heat loss",
      steps: [
        [
          "Air heated at floor level expands, becomes less dense and rises, spreading warmth through the room.",
          "Explain convection in a room.",
          "M1",
        ],
        [
          "Warm air collects near the ceiling, so insulating it reduces heat loss by radiation and conduction.",
          "Explain the ceiling insulation.",
          "A1",
        ],
      ],
    }),
  ],
});

/* ================================================================== */
/* Sub-strand 2: Environmental Management                               */
/* ================================================================== */

const wasteImg = img(
  IMG.solidWaste,
  "Solid waste being sorted for recycling",
  "Reduce, reuse and recycle are the three Rs of waste management.",
);
const waterImg = img(
  IMG.waterConservation,
  "Rainwater harvesting and water conservation",
  "Collecting and saving water for dry seasons.",
);

const waterWaste = makeConcept({
  slug: "water-conservation-and-waste-management",
  title: "Water conservation and waste management",
  summary:
    "Apply the 3Rs, describe composting and waste disposal methods, and explain ways to conserve water.",
  lesson: {
    objectives: [
      "Apply the three Rs: reduce, reuse and recycle",
      "Describe composting and common methods of solid waste disposal",
      "Explain the effects of water pollution and ways to conserve water",
      "Propose practical waste management strategies for a school or community",
    ],
    explanation: [
      "Waste management starts with the three Rs. Reduce means using less of a product so less waste is produced. Reuse means using an item again, such as a bottle or a shopping bag. Recycle means turning waste materials into new products, such as paper, glass or metal. Reducing at the source is the most effective step because it stops waste before it is created.",
      "Organic waste such as food scraps and garden waste can be composted: it is piled up, kept moist and turned, and bacteria and fungi break it down into manure. This improves soil and reduces the waste sent to dumps. Other disposal methods are sanitary landfills (waste buried in lined pits), incineration (burning waste, which reduces volume but can pollute the air) and biogas plants, where bacteria break down organic waste to produce gas for cooking and lighting.",
      "Water is a limited resource, especially in arid and semi-arid parts of Kenya. Conservation methods include fixing leaking taps and pipes, harvesting rainwater in tanks and dams, planting trees and grass to reduce run-off, using drip irrigation, and reusing grey water for watering plants. Polluted water carries diseases such as cholera and typhoid, harms fish and other aquatic life, and makes water unsafe for drinking, washing and irrigation.",
      "Eutrophication is one serious effect of water pollution: fertilisers and sewage add nutrients such as nitrates and phosphates to lakes and rivers, causing algae to grow explosively. When the algae die, decomposers use up the oxygen in the water, killing fish.",
    ],
    keyFacts: [
      {
        title: "Three Rs",
        statement:
          "Reduce (use less), reuse (use again), recycle (make new products).",
      },
      {
        title: "Composting",
        statement: "Microbes break down organic waste into manure for soil.",
      },
      {
        title: "Water conservation",
        statement:
          "Fix leaks, harvest rainwater, plant trees, reuse grey water.",
      },
      {
        title: "Eutrophication",
        statement:
          "Excess nutrients cause algal blooms that deoxygenate water and kill fish.",
      },
    ],
    workedExample: {
      problem:
        "A school produces a lot of paper and plastic waste each term. Suggest two ways to manage it.",
      steps: [
        "Reduce: print on both sides and avoid unnecessary photocopies.",
        "Recycle: collect paper and plastic in separate bins and sell or send them to a recycling plant.",
      ],
      answer: "Reduce paper use and recycle paper and plastic",
    },
    commonMistakes: [
      "Thinking recycling is the most important step — reducing at source comes first",
      "Believing all waste decomposes quickly — plastics take hundreds of years",
      "Thinking polluted water only harms humans — it also kills aquatic life",
    ],
    realLifeLink:
      "Kenyan counties run programmes to plant trees, harvest rainwater and run biogas digesters on farms and in schools. Markets in Nairobi sort plastic, paper and metal for recycling.",
    diagrams: [waterCycle, waterCycleMissing, wasteImg, waterImg],
  },
  principles: [
    {
      kind: "definition",
      title: "Three Rs",
      statement: "Reduce, reuse, recycle — in that order of priority.",
    },
    {
      kind: "definition",
      title: "Compost",
      statement: "Manure produced by microbial breakdown of organic waste.",
    },
    {
      kind: "definition",
      title: "Eutrophication",
      statement:
        "Nutrient enrichment causing algal blooms and oxygen depletion.",
    },
  ],
  questions: [
    q1(
      "is9a-waste-01",
      "foundation",
      "The three Rs of waste management are:",
      mcq(
        [
          "Read, react, recycle",
          "Reduce, reuse, recycle",
          "Repair, renew, reuse",
          "Reduce, recycle, remove",
        ],
        1,
      ),
      "Reduce, reuse, recycle",
      ["The three Rs are reduce, reuse and recycle.", "Recall the phrase."],
    ),
    q1(
      "is9a-waste-02",
      "foundation",
      '"Reduce" in waste management means:',
      mcq(
        [
          "Use more products",
          "Use less so less waste is produced",
          "Burn the waste",
          "Bury the waste",
        ],
        1,
      ),
      "Use less so less waste is produced",
      ["Reducing at source stops waste before it exists.", "Define reduce."],
    ),
    q1(
      "is9a-waste-03",
      "foundation",
      "Which of these is an example of REUSE?",
      mcq(
        [
          "Melting bottles to make new ones",
          "Refilling a water bottle many times",
          "Composting food scraps",
          "Throwing paper in a bin",
        ],
        1,
      ),
      "Refilling a water bottle many times",
      [
        "Using the same item again is reuse.",
        "Distinguish reuse from recycle.",
      ],
    ),
    q1(
      "is9a-waste-04",
      "foundation",
      "Which is an example of RECYCLE?",
      mcq(
        [
          "Composting leaves",
          "Turning waste paper into new paper",
          "Using a bag twice",
          "Fixing a leaking tap",
        ],
        1,
      ),
      "Turning waste paper into new paper",
      [
        "Making a new product from waste material is recycling.",
        "Distinguish recycle from reuse.",
      ],
    ),
    q1(
      "is9a-waste-05",
      "foundation",
      "Which of these is a good way to conserve water?",
      mcq(
        [
          "Leaving taps running",
          "Harvesting rainwater",
          "Washing cars daily with a hose",
          "Pouring used water away",
        ],
        1,
      ),
      "Harvesting rainwater",
      [
        "Rainwater harvesting saves piped water.",
        "Recall conservation methods.",
      ],
    ),
    q1(
      "is9a-waste-06",
      "foundation",
      "Composting uses:",
      mcq(
        [
          "Plastic waste",
          "Organic waste such as food scraps and leaves",
          "Metal waste",
          "Glass waste",
        ],
        1,
      ),
      "Organic waste such as food scraps and leaves",
      [
        "Microbes decompose organic matter into manure.",
        "Recall what composting uses.",
      ],
    ),
    q1(
      "is9a-waste-07",
      "foundation",
      "Which of these is a common source of water pollution?",
      mcq(
        [
          "Rainwater",
          "Sewage and factory effluent",
          "Boiled water",
          "Distilled water",
        ],
        1,
      ),
      "Sewage and factory effluent",
      [
        "Untreated waste water enters rivers and lakes.",
        "Name pollution sources.",
      ],
    ),
    q1(
      "is9a-waste-08",
      "foundation",
      "Food scraps and grass clippings are examples of:",
      mcq(
        [
          "Non-biodegradable waste",
          "Biodegradable waste",
          "Hazardous waste",
          "Industrial waste",
        ],
        1,
      ),
      "Biodegradable waste",
      ["Microbes can break them down naturally.", "Classify the waste."],
    ),
    q1(
      "is9a-waste-09",
      "foundation",
      "Name the process of turning organic waste into manure for gardens.",
      text(["composting", "compost"]),
      "Composting",
      [
        "Composting is decomposition of organic waste into manure.",
        "Name the process.",
      ],
    ),
    q1(
      "is9a-waste-10",
      "foundation",
      "Rainwater harvesting means:",
      mcq(
        [
          "Boiling rainwater",
          "Collecting and storing rainwater for later use",
          "Letting rainwater evaporate",
          "Buying water from rivers",
        ],
        1,
      ),
      "Collecting and storing rainwater for later use",
      [
        "Harvesting stores rain in tanks or dams.",
        "Define rainwater harvesting.",
      ],
    ),
    q1(
      "is9a-waste-11",
      "foundation",
      "Plastic bottles are a problem in the environment mainly because they:",
      mcq(
        [
          "Decompose in one week",
          "Are non-biodegradable and take hundreds of years to break down",
          "Dissolve in water instantly",
          "Are easily recycled everywhere",
        ],
        1,
      ),
      "Are non-biodegradable and take hundreds of years to break down",
      [
        "Plastics persist in the environment for a very long time.",
        "Recall plastic properties.",
      ],
    ),
    q1(
      "is9a-waste-12",
      "foundation",
      "Planting trees and grass helps conserve water mainly because they:",
      mcq(
        [
          "Use up all the water",
          "Reduce run-off and help rainwater soak into the soil",
          "Block all rivers",
          "Make rain fall less often",
        ],
        1,
      ),
      "Reduce run-off and help rainwater soak into the soil",
      [
        "Vegetation increases infiltration and reduces erosion.",
        "Link vegetation to water conservation.",
      ],
    ),
    bq({
      key: "is9a-waste-13",
      difficulty: "standard",
      prompt: "State three ways in which water can be conserved.",
      answer: text([
        "fix leaking taps",
        "harvest rainwater",
        "plant trees",
        "reuse grey water",
        "use drip irrigation",
      ]),
      finalAnswer:
        "e.g. fixing leaks, harvesting rainwater and reusing grey water",
      steps: [
        ["Identify the need to save water.", "State the purpose.", "B1"],
        [
          "Any three valid methods.",
          "Award 1 mark per correct method, max 3.",
          "A1 A1 A1",
        ],
      ],
      notes: [
        "Accept fixing leaks, rainwater harvesting, planting trees, reusing grey water, drip irrigation, metering.",
      ],
    }),
    q1(
      "is9a-waste-14",
      "standard",
      "Drinking water contaminated by sewage can cause diseases such as:",
      mcq(
        [
          "Malaria and dengue",
          "Cholera and typhoid",
          "Anaemia and rickets",
          "Asthma and bronchitis",
        ],
        1,
      ),
      "Cholera and typhoid",
      [
        "Waterborne diseases spread through contaminated water.",
        "Link pollution to disease.",
      ],
    ),
    q1(
      "is9a-waste-15",
      "standard",
      "Biogas is produced when:",
      mcq(
        [
          "Plastic is burned",
          "Bacteria break down organic waste in the absence of air",
          "Rainwater evaporates",
          "Metals rust",
        ],
        1,
      ),
      "Bacteria break down organic waste without air",
      [
        "Anaerobic digestion of organic matter releases methane gas.",
        "Describe biogas production.",
      ],
    ),
    q1(
      "is9a-waste-16",
      "standard",
      "A sanitary landfill is:",
      mcq(
        [
          "A place where waste is burned",
          "A lined pit where waste is buried safely",
          "A machine that sorts waste",
          "A tank for rainwater",
        ],
        1,
      ),
      "A lined pit where waste is buried safely",
      [
        "Landfills isolate waste from soil and water.",
        "Define sanitary landfill.",
      ],
    ),
    q1(
      "is9a-waste-17",
      "standard",
      "Incineration of waste means:",
      mcq(
        [
          "Burying waste underground",
          "Burning waste at high temperature",
          "Composting waste",
          "Recycling waste",
        ],
        1,
      ),
      "Burning waste at high temperature",
      [
        "Incineration reduces waste volume by burning it.",
        "Define incineration.",
      ],
    ),
    bq({
      key: "is9a-waste-18",
      difficulty: "standard",
      prompt: "Describe how compost is made from kitchen and garden waste.",
      answer: text([
        "organic waste piled",
        "kept moist and turned",
        "bacteria decompose into manure",
      ]),
      finalAnswer:
        "Organic waste is piled, kept moist and turned so microbes decompose it into manure",
      steps: [
        [
          "Collect organic waste such as food scraps and leaves into a heap or bin.",
          "Collect the waste.",
          "B1",
        ],
        [
          "Keep it moist and turn it regularly to supply air and mix the material.",
          "Maintain the heap.",
          "M1",
        ],
        [
          "Bacteria and fungi decompose the waste into dark, crumbly manure called compost.",
          "Describe the decomposition result.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9a-waste-20",
      "standard",
      "Which of these materials can be recycled?",
      mcq(
        ["Banana peels", "Glass bottles", "Leftover food", "Used tissues"],
        1,
      ),
      "Glass bottles",
      [
        "Glass can be melted and remoulded into new products.",
        "Identify recyclable material.",
      ],
    ),
    q1(
      "is9a-waste-22",
      "standard",
      "Sorting waste at home is important mainly because it:",
      mcq(
        [
          "Makes bins heavier",
          "Allows recyclable and organic waste to be handled separately",
          "Stops all pollution",
          "Is required by law only",
        ],
        1,
      ),
      "Allows recyclable and organic waste to be handled separately",
      [
        "Separation makes recycling and composting possible.",
        "Explain sorting.",
      ],
    ),
    bq({
      key: "is9a-waste-23",
      difficulty: "standard",
      prompt: "State two advantages of recycling waste materials.",
      answer: text([
        "saves raw materials",
        "reduces pollution",
        "saves energy",
        "reduces landfill space",
      ]),
      finalAnswer: "e.g. it saves raw materials and reduces pollution",
      steps: [
        ["Identify what recycling does.", "Define recycling.", "B1"],
        [
          "Any two valid advantages.",
          "Award 1 mark per advantage, max 2.",
          "A1 A1",
        ],
      ],
      notes: [
        "Accept saving raw materials, saving energy, reducing pollution, reducing landfill space.",
      ],
    }),
    q1(
      "is9a-waste-25",
      "standard",
      "Deforestation can reduce the amount of water reaching underground stores because:",
      mcq(
        [
          "Trees drink all the rain",
          "Without tree cover, rain runs off quickly instead of soaking in",
          "Roots block rivers",
          "Leaves stop rain forming",
        ],
        1,
      ),
      "Without tree cover, rain runs off quickly instead of soaking in",
      [
        "Vegetation slows run-off and increases infiltration.",
        "Link deforestation to groundwater.",
      ],
    ),
    q1(
      "is9a-waste-26",
      "standard",
      "Name two methods of disposing of solid waste.",
      text([
        "incineration and landfill",
        "burning and burying",
        "composting and incineration",
        "landfill and composting",
      ]),
      "e.g. incineration and sanitary landfill",
      [
        "Solid waste is burned (incineration) or buried (landfill) or composted.",
        "Name disposal methods.",
      ],
    ),
    bq({
      key: "is9a-waste-28",
      difficulty: "standard",
      prompt: 'Distinguish between "reduce" and "recycle" in waste management.',
      answer: text([
        "reduce use less at source",
        "recycle make new products from waste",
      ]),
      finalAnswer:
        "Reduce means using less so less waste is made; recycle means turning waste into new products",
      steps: [
        [
          "Reduce means using less of a product so less waste is produced.",
          "Define reduce.",
          "B1",
        ],
        [
          "Recycle means processing waste material into new products.",
          "Define recycle.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "is9a-waste-31",
      difficulty: "advanced",
      prompt:
        "A secondary school produces large amounts of paper, plastic and food waste. Suggest three strategies to manage this waste sustainably.",
      answer: text([
        "reduce paper use",
        "recycle plastic and paper",
        "compost food waste",
      ]),
      finalAnswer:
        "e.g. reduce printing, recycle paper/plastic and compost food waste",
      steps: [
        [
          "Reduce: print on both sides, use digital materials and minimise packaging.",
          "Reduction strategy.",
          "M1",
        ],
        [
          "Recycle: collect paper and plastic separately for recycling.",
          "Recycling strategy.",
          "M1",
        ],
        [
          "Compost: compost food scraps for the school garden.",
          "Organic waste strategy.",
          "A1",
        ],
      ],
      notes: [
        "Accept any three sensible strategies matched to the waste types.",
      ],
    }),
    q1(
      "is9a-waste-32",
      "advanced",
      "Eutrophication of a lake is caused mainly by:",
      mcq(
        [
          "Too little sunlight",
          "Excess nutrients such as nitrates and phosphates from fertilisers and sewage",
          "Too many fish",
          "Cold water",
        ],
        1,
      ),
      "Excess nutrients from fertilisers and sewage",
      [
        "Nutrient enrichment triggers algal blooms that deplete oxygen.",
        "Recall the cause of eutrophication.",
      ],
    ),
    bq({
      key: "is9a-waste-33",
      difficulty: "advanced",
      prompt:
        "Explain how improperly disposed waste can contaminate groundwater.",
      answer: text([
        "waste leaches into soil",
        "rainwater carries contaminants down",
        "reaches boreholes and wells",
      ]),
      finalAnswer:
        "Rainwater percolates through dumped waste, dissolving contaminants that reach groundwater",
      steps: [
        [
          "Uncovered dumps contain chemicals, pathogens and decomposing waste.",
          "Identify the hazard source.",
          "B1",
        ],
        [
          "Rainwater soaks through the waste (infiltration) and dissolves harmful substances.",
          "Describe leaching.",
          "M1",
        ],
        [
          "The contaminated water reaches groundwater and can pollute boreholes and wells.",
          "Complete the pathway.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9a-waste-34",
      "advanced",
      "Composting is considered environmentally friendly because it:",
      mcq(
        [
          "Burns waste cleanly",
          "Turns organic waste into useful manure while reducing landfill load",
          "Uses lots of plastic",
          "Pollutes groundwater",
        ],
        1,
      ),
      "Turns organic waste into useful manure while reducing landfill load",
      [
        "Composting recycles nutrients and avoids dumping.",
        "Evaluate composting benefits.",
      ],
    ),
    bq({
      key: "is9a-waste-35",
      difficulty: "advanced",
      prompt:
        "Design a simple waste management plan for a market in a Kenyan town.",
      answer: text([
        "bins for different waste",
        "collection schedule",
        "recycling and composting",
      ]),
      finalAnswer:
        "Provide labelled bins, regular collection, and recycling/composting points",
      steps: [
        [
          "Place separate, labelled bins for recyclable, organic and other waste.",
          "Collection point design.",
          "M1",
        ],
        [
          "Arrange regular collection and transport to a disposal site or recycling plant.",
          "Collection and transport.",
          "M1",
        ],
        [
          "Set up composting for organic waste and a recycling point for plastics, paper and metal.",
          "Processing at source.",
          "A1",
        ],
      ],
      notes: [
        "Award marks for bins, collection, recycling or composting elements.",
      ],
    }),
    q1(
      "is9a-waste-36",
      "advanced",
      "Which waste management strategy gives the greatest long-term environmental benefit?",
      mcq(
        [
          "Building more landfills",
          "Reducing waste at the source",
          "Burning all waste openly",
          "Dumping waste in rivers",
        ],
        1,
      ),
      "Reducing waste at the source",
      [
        "Prevention avoids all downstream pollution problems.",
        "Evaluate strategies by long-term impact.",
      ],
    ),
  ],
});

const airGreenhouse = makeConcept({
  slug: "air-pollution-and-greenhouse-effect",
  title: "Air pollution and the greenhouse effect",
  summary:
    "Identify air pollutants and their effects, explain the greenhouse effect and global warming, and propose solutions.",
  lesson: {
    objectives: [
      "Name the main air pollutants and their sources",
      "Explain the natural and enhanced greenhouse effect",
      "Distinguish the greenhouse effect from ozone depletion",
      "Propose measures to reduce air pollution and greenhouse gas emissions",
    ],
    explanation: [
      "Air pollution comes mainly from burning fossil fuels (petrol, diesel, coal, firewood and charcoal), industrial emissions and dust. Important pollutants include carbon monoxide (CO), which is produced by incomplete burning and binds to haemoglobin in blood; sulphur dioxide (SO2) and nitrogen oxides, which dissolve in rain to form acid rain; and particulate matter (smoke and dust), which irritates and damages the lungs.",
      "The greenhouse effect is natural: gases such as carbon dioxide, methane and water vapour in the atmosphere allow sunlight to reach the Earth but trap some of the heat the Earth radiates back. This keeps the Earth warm enough for life. The problem is the ENHANCED greenhouse effect: burning fossil fuels, cutting down forests and some farming practices add extra greenhouse gases, so more heat is trapped, the average global temperature rises (global warming) and climate patterns change.",
      "Ozone depletion is a different problem. The ozone layer high in the atmosphere absorbs harmful ultraviolet (UV) radiation from the Sun. Chemicals called CFCs (used in old refrigerators, aerosols and solvents) destroy ozone, letting more UV reach the Earth, which can damage skin and eyes and harm crops. The ozone hole is mainly over Antarctica.",
      "Solutions include planting trees (they absorb carbon dioxide), using clean energy such as solar and wind power, improving vehicle engines and using catalytic converters, burning less charcoal and firewood, and international agreements such as the Paris Agreement on climate change.",
    ],
    keyFacts: [
      {
        title: "Main pollutants",
        statement: "CO, SO2, nitrogen oxides and particulate matter.",
      },
      {
        title: "Greenhouse gases",
        statement:
          "Carbon dioxide, methane, water vapour, nitrous oxide and CFCs.",
      },
      {
        title: "Greenhouse effect vs ozone",
        statement:
          "Greenhouse effect traps heat; ozone layer blocks UV radiation.",
      },
      {
        title: "Global warming",
        statement:
          "Enhanced greenhouse effect raises average global temperatures.",
      },
    ],
    workedExample: {
      problem:
        "Explain why burning charcoal indoors is dangerous in terms of air pollution.",
      steps: [
        "Incomplete burning of charcoal releases carbon monoxide.",
        "Carbon monoxide binds to haemoglobin and reduces oxygen carriage in blood.",
        "In a closed room the gas builds up and can cause poisoning or death.",
      ],
      answer:
        "Charcoal smoke releases carbon monoxide, which poisons the blood",
    },
    commonMistakes: [
      "Thinking the greenhouse effect is entirely bad — it is natural and necessary",
      "Confusing global warming with ozone depletion",
      "Thinking oxygen is a greenhouse gas",
    ],
    realLifeLink:
      "Nairobi's matatus and boda bodas, factory chimneys in Industrial Area, and charcoal jikos in homes all add to air pollution. Tree-planting campaigns such as the national tree planting drive fight global warming.",
    diagrams: [
      net(
        "The enhanced greenhouse effect",
        [
          ["sun", "Sunlight", 0.5, 0, "sun", "process"],
          ["earth", "Earth's surface", 0.5, 0.55, "globe"],
          ["ghg", "Greenhouse gases", 0.5, 0.25, "cloud"],
          ["heat", "Trapped heat", 0.5, 0.85, "flame", "result"],
        ],
        [
          ["sun", "earth", "Sunlight reaches Earth"],
          ["earth", "ghg", "Heat radiated back"],
          ["ghg", "heat", "Some heat trapped"],
          ["ghg", "earth", "Some heat returns"],
        ],
        [
          [
            "Sunlight passes through the atmosphere to warm the Earth's surface.",
            "Incoming energy.",
          ],
          [
            "The warmed surface radiates heat back towards space.",
            "Outgoing energy.",
          ],
          [
            "Greenhouse gases absorb and re-radiate some of this heat back to Earth.",
            "The trapping step.",
          ],
          [
            "More greenhouse gases mean more trapped heat and a warmer planet.",
            "The enhanced effect.",
          ],
        ],
        {
          caption:
            "Without the natural greenhouse effect the Earth would be too cold for life.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Greenhouse effect",
      statement: "Atmospheric gases trap heat radiated by the Earth.",
    },
    {
      kind: "definition",
      title: "Global warming",
      statement:
        "Rise in average global temperature due to enhanced greenhouse effect.",
    },
    {
      kind: "law",
      title: "Acid rain",
      statement: "SO2 and nitrogen oxides dissolve in rainwater to form acids.",
    },
  ],
  questions: [
    q1(
      "is9a-air-01",
      "foundation",
      "Which of these is a greenhouse gas?",
      mcq(["Oxygen", "Nitrogen", "Carbon dioxide", "Argon"], 2),
      "Carbon dioxide",
      ["CO2 is a major greenhouse gas.", "Recall greenhouse gases."],
    ),
    q1(
      "is9a-air-02",
      "foundation",
      "The main source of extra carbon dioxide in the atmosphere is:",
      mcq(
        [
          "Photosynthesis",
          "Burning fossil fuels and deforestation",
          "Rainfall",
          "Oceans freezing",
        ],
        1,
      ),
      "Burning fossil fuels and deforestation",
      ["Combustion and tree loss add CO2 to the air.", "Identify CO2 sources."],
    ),
    q1(
      "is9a-air-03",
      "foundation",
      "The greenhouse effect is best described as:",
      mcq(
        [
          "Pollution from factories",
          "Atmospheric gases trapping heat radiated by the Earth",
          "Damage to the ozone layer",
          "The heating of the Sun",
        ],
        1,
      ),
      "Atmospheric gases trapping heat radiated by the Earth",
      ["Greenhouse gases absorb outgoing heat.", "Define the effect."],
    ),
    q1(
      "is9a-air-04",
      "foundation",
      "The natural greenhouse effect is important because it:",
      mcq(
        [
          "Causes hurricanes",
          "Keeps the Earth warm enough for life",
          "Creates oxygen",
          "Blocks all sunlight",
        ],
        1,
      ),
      "Keeps the Earth warm enough for life",
      ["Without it the Earth would be too cold.", "Explain its role."],
    ),
    q1(
      "is9a-air-05",
      "foundation",
      "Carbon monoxide is produced mainly by:",
      mcq(
        [
          "Complete burning of fuel",
          "Incomplete burning of fuel such as charcoal and petrol",
          "Photosynthesis",
          "Rainfall",
        ],
        1,
      ),
      "Incomplete burning of fuel",
      ["Limited oxygen during burning produces CO.", "Identify the source."],
    ),
    q1(
      "is9a-air-06",
      "foundation",
      "Carbon monoxide is dangerous because it:",
      mcq(
        [
          "Smells strongly",
          "Binds to haemoglobin and reduces oxygen carriage in blood",
          "Is a greenhouse gas",
          "Freezes the lungs",
        ],
        1,
      ),
      "Binds to haemoglobin and reduces oxygen carriage in blood",
      ["CO prevents blood carrying oxygen properly.", "Explain CO toxicity."],
    ),
    q1(
      "is9a-air-07",
      "foundation",
      "The ozone layer protects life on Earth by absorbing:",
      mcq(
        [
          "Infrared heat",
          "Ultraviolet (UV) radiation",
          "Radio waves",
          "Visible light only",
        ],
        1,
      ),
      "Ultraviolet (UV) radiation",
      ["Ozone absorbs harmful UV rays.", "State the ozone layer's role."],
    ),
    q1(
      "is9a-air-08",
      "foundation",
      "Which chemical damages the ozone layer?",
      mcq(
        ["Oxygen", "CFCs (chlorofluorocarbons)", "Nitrogen", "Water vapour"],
        1,
      ),
      "CFCs (chlorofluorocarbons)",
      [
        "CFCs from aerosols and refrigerants destroy ozone.",
        "Identify the culprit.",
      ],
    ),
    q1(
      "is9a-air-09",
      "foundation",
      "Trees help reduce global warming because they:",
      mcq(
        [
          "Release more carbon dioxide",
          "Absorb carbon dioxide during photosynthesis",
          "Produce methane",
          "Block the Sun completely",
        ],
        1,
      ),
      "Absorb carbon dioxide during photosynthesis",
      ["Plants take in CO2 to make food.", "Link trees to CO2 removal."],
    ),
    q1(
      "is9a-air-10",
      "foundation",
      "Methane, a greenhouse gas, is produced mainly by:",
      mcq(
        [
          "Burning petrol only",
          "Decomposition of organic waste and digestive processes of livestock",
          "Photosynthesis",
          "The ozone layer",
        ],
        1,
      ),
      "Decomposition of waste and livestock digestion",
      [
        "Microbes breaking down waste release methane.",
        "Identify methane sources.",
      ],
    ),
    q1(
      "is9a-air-11",
      "foundation",
      "Global warming refers to:",
      mcq(
        [
          "Damage to the ozone layer",
          "A rise in the average global temperature",
          "Increase in rainfall everywhere",
          "Cooling of the oceans",
        ],
        1,
      ),
      "A rise in the average global temperature",
      [
        "Enhanced greenhouse effect warms the planet.",
        "Define global warming.",
      ],
    ),
    q1(
      "is9a-air-12",
      "foundation",
      "Acid rain is formed when which gases dissolve in rainwater?",
      mcq(
        [
          "Oxygen and nitrogen",
          "Sulphur dioxide and nitrogen oxides",
          "Carbon dioxide and methane",
          "Helium and neon",
        ],
        1,
      ),
      "Sulphur dioxide and nitrogen oxides",
      ["SO2 and NOx form acids in rain.", "Identify the gases."],
    ),
    bq({
      key: "is9a-air-13",
      difficulty: "standard",
      prompt: "List three greenhouse gases and give one source of each.",
      answer: text([
        "carbon dioxide burning fuels",
        "methane waste decomposition",
        "water vapour evaporation",
        "nitrous oxide fertilisers",
        "CFCs aerosols",
      ]),
      finalAnswer:
        "e.g. CO2 from burning fuels, methane from waste decomposition, water vapour from evaporation",
      steps: [
        ["Name any three greenhouse gases.", "Recall greenhouse gases.", "A1"],
        [
          "Give a correct source for each gas named.",
          "Award 1 mark per gas with its source.",
          "A1",
        ],
      ],
      notes: [
        "Pairs must match: CO2-fossil fuels, methane-waste/livestock, water vapour-evaporation, nitrous oxide-fertiliser, CFCs-refrigerants.",
      ],
    }),
    q1(
      "is9a-air-14",
      "standard",
      'The "enhanced" greenhouse effect occurs when:',
      mcq(
        [
          "The Sun becomes hotter",
          "Human activities add extra greenhouse gases to the atmosphere",
          "The ozone layer thickens",
          "Rainfall decreases",
        ],
        1,
      ),
      "Human activities add extra greenhouse gases",
      [
        "Extra CO2, methane and other gases trap more heat.",
        "Distinguish natural vs enhanced.",
      ],
    ),
    q1(
      "is9a-air-15",
      "standard",
      "Acid rain can damage:",
      mcq(
        [
          "Only buildings",
          "Forests, lakes, buildings and human health",
          "Only crops",
          "Nothing",
        ],
        1,
      ),
      "Forests, lakes, buildings and human health",
      [
        "Acid rain harms many parts of the environment.",
        "State effects of acid rain.",
      ],
    ),
    q1(
      "is9a-air-16",
      "standard",
      "Long-term exposure to air polluted with particulates mainly affects the:",
      mcq(["Bones", "Lungs and breathing system", "Teeth", "Hair"], 1),
      "Lungs and breathing system",
      [
        "Particulates irritate and damage lung tissue.",
        "Link pollution to health.",
      ],
    ),
    bq({
      key: "is9a-air-17",
      difficulty: "standard",
      prompt: "Explain how the greenhouse effect keeps the Earth warm.",
      answer: text([
        "sunlight reaches earth",
        "earth radiates heat back",
        "greenhouse gases trap some heat",
      ]),
      finalAnswer:
        "Sunlight warms Earth; Earth radiates heat; greenhouse gases trap some of it",
      steps: [
        [
          "Sunlight passes through the atmosphere and warms the Earth's surface.",
          "Incoming energy.",
          "B1",
        ],
        [
          "The warmed surface radiates heat back towards space as infrared waves.",
          "Outgoing energy.",
          "M1",
        ],
        [
          "Greenhouse gases absorb some of this heat and re-radiate it back to Earth.",
          "Trapping mechanism.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9a-air-19",
      "standard",
      "Which action helps reduce air pollution and global warming?",
      mcq(
        [
          "Burning more charcoal",
          "Planting trees and using clean energy",
          "Cutting all forests",
          "Using older diesel vehicles",
        ],
        1,
      ),
      "Planting trees and using clean energy",
      [
        "Trees absorb CO2; solar and wind power avoid emissions.",
        "Identify solutions.",
      ],
    ),
    q1(
      "is9a-air-21",
      "standard",
      "Name the international agreement aimed at limiting climate change.",
      text(["Paris Agreement", "the Paris Agreement", "Paris accord"]),
      "Paris Agreement",
      [
        "The Paris Agreement commits countries to reduce emissions.",
        "Name the agreement.",
      ],
    ),
    bq({
      key: "is9a-air-22",
      difficulty: "standard",
      prompt: "Distinguish between the greenhouse effect and ozone depletion.",
      answer: text([
        "greenhouse traps heat",
        "ozone blocks UV",
        "different gases different problems",
      ]),
      finalAnswer:
        "Greenhouse effect traps heat (CO2, methane); ozone depletion lets UV through (CFCs)",
      steps: [
        [
          "The greenhouse effect involves gases such as CO2 trapping heat radiated by Earth.",
          "Define the greenhouse effect.",
          "B1",
        ],
        [
          "Ozone depletion involves CFCs destroying the ozone layer that blocks UV radiation.",
          "Define ozone depletion.",
          "A1",
        ],
        [
          "They are caused by different gases and have different effects.",
          "Give a key difference.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9a-air-23",
      "standard",
      "Which air pollutant is most directly linked to acid rain?",
      mcq(["Carbon monoxide", "Sulphur dioxide", "Oxygen", "Methane"], 1),
      "Sulphur dioxide",
      [
        "SO2 dissolves in rainwater to form sulphuric acid.",
        "Link pollutant to acid rain.",
      ],
    ),
    q1(
      "is9a-air-25",
      "standard",
      "CFCs are being phased out mainly because they:",
      mcq(
        [
          "Cause global warming only",
          "Destroy the ozone layer",
          "Are too expensive",
          "Are flammable",
        ],
        1,
      ),
      "Destroy the ozone layer",
      [
        "CFCs break down ozone high in the atmosphere.",
        "Recall why CFCs are banned.",
      ],
    ),
    bq({
      key: "is9a-air-26",
      difficulty: "standard",
      prompt:
        "Explain how deforestation contributes to the enhanced greenhouse effect.",
      answer: text([
        "trees absorb carbon dioxide",
        "cutting trees reduces absorption",
        "more CO2 stays in air",
      ]),
      finalAnswer:
        "Fewer trees means less CO2 is absorbed, so more remains in the atmosphere",
      steps: [
        [
          "Trees absorb carbon dioxide during photosynthesis.",
          "State the role of trees.",
          "B1",
        ],
        [
          "Cutting forests reduces the number of trees absorbing CO2.",
          "Link deforestation to CO2.",
          "M1",
        ],
        [
          "More CO2 remains in the air, enhancing the greenhouse effect.",
          "Complete the chain.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9a-air-28",
      "standard",
      "Water vapour is:",
      mcq(
        [
          "Not a greenhouse gas",
          "A greenhouse gas",
          "A pollutant only",
          "Ozone",
        ],
        1,
      ),
      "A greenhouse gas",
      [
        "Water vapour is the most abundant natural greenhouse gas.",
        "Recall the gas list.",
      ],
    ),
    bq({
      key: "is9a-air-31",
      difficulty: "advanced",
      prompt:
        "A town relies heavily on charcoal cooking and old diesel vehicles. Propose three strategies to reduce its contribution to global warming.",
      answer: text([
        "use clean energy",
        "improve engines or use electric vehicles",
        "plant trees",
        "use energy saving stoves",
      ]),
      finalAnswer:
        "e.g. switch to clean energy, improve vehicle engines and plant trees",
      steps: [
        [
          "Identify the emission sources: charcoal burning and vehicle exhaust.",
          "Analyse the problem.",
          "B1",
        ],
        [
          "Any three sensible mitigation strategies.",
          "Award 1 mark per strategy, max 3.",
          "A1 A1 A1",
        ],
      ],
      notes: [
        "Accept clean/renewable energy, efficient stoves, vehicle maintenance, public transport, tree planting, reduced charcoal use.",
      ],
    }),
    q1(
      "is9a-air-32",
      "advanced",
      "Melting polar ice can make global warming worse because:",
      mcq(
        [
          "Ice reflects sunlight and its loss means more heat is absorbed",
          "Ice produces greenhouse gases",
          "Sea level falls",
          "Oceans freeze",
        ],
        0,
      ),
      "Ice reflects sunlight; losing it means more heat is absorbed",
      [
        "Bright ice reflects radiation; dark sea absorbs more heat — a feedback loop.",
        "Reason about the feedback effect.",
      ],
    ),
    bq({
      key: "is9a-air-33",
      difficulty: "advanced",
      prompt:
        "Distinguish clearly between the natural greenhouse effect and the enhanced greenhouse effect.",
      answer: text([
        "natural keeps earth warm",
        "enhanced caused by human activities",
        "enhanced leads to global warming",
      ]),
      finalAnswer:
        "Natural effect is necessary and balanced; enhanced effect adds gases via human activity, causing warming",
      steps: [
        [
          "The natural greenhouse effect is caused by naturally occurring gases and keeps Earth at a liveable temperature.",
          "Describe the natural effect.",
          "B1",
        ],
        [
          "The enhanced effect results from human activities adding extra greenhouse gases such as CO2 and methane.",
          "Describe the enhanced effect.",
          "M1",
        ],
        [
          "The enhanced effect traps more heat and causes global warming.",
          "State the consequence.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9a-air-34",
      "advanced",
      "The main cause of the ozone hole over Antarctica is:",
      mcq(
        ["Carbon dioxide", "Chlorofluorocarbons (CFCs)", "Methane", "Oxygen"],
        1,
      ),
      "Chlorofluorocarbons (CFCs)",
      [
        "CFCs release chlorine that destroys ozone molecules.",
        "Identify the cause.",
      ],
    ),
    bq({
      key: "is9a-air-35",
      difficulty: "advanced",
      prompt: "Explain the formation and two effects of acid rain.",
      answer: text([
        "SO2 and NOx dissolve in rain",
        "damages forests and buildings",
        "harms aquatic life and health",
      ]),
      finalAnswer:
        "SO2 and nitrogen oxides dissolve in rain to form acids that damage forests, lakes and buildings",
      steps: [
        [
          "Sulphur dioxide and nitrogen oxides from burning fuels dissolve in rainwater to form acids.",
          "Formation of acid rain.",
          "M1",
        ],
        [
          "Any two effects: damaged leaves/forests, corroded buildings, harmed fish, respiratory problems.",
          "Award 1 mark per effect, max 2.",
          "A1 A1",
        ],
      ],
    }),
    q1(
      "is9a-air-36",
      "advanced",
      "The most effective long-term solution to transport-related air pollution is to:",
      mcq(
        [
          "Ban all vehicles permanently",
          "Shift to cleaner fuels and electric or efficient vehicles",
          "Build more roads",
          "Increase fuel prices only",
        ],
        1,
      ),
      "Shift to cleaner fuels and electric or efficient vehicles",
      [
        "Cleaner engines and fuels cut emissions at the source.",
        "Evaluate long-term solutions.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */

export const integratedScience9ExpandA: StrandSeed = {
  slug: "heat-and-environment",
  title: "Heat and the Environment",
  subStrands: [
    {
      slug: "heat-and-temperature",
      title: "Heat and Temperature",
      description:
        "Heat versus temperature, temperature scales, heat calculations, thermal expansion, and the three modes of heat transfer.",
      concepts: [heatBasics, heatTransfer],
    },
    {
      slug: "environmental-management",
      title: "Environmental Management",
      description:
        "Water conservation and waste management, air pollution, the greenhouse effect and global warming.",
      concepts: [waterWaste, airGreenhouse],
    },
  ],
};
